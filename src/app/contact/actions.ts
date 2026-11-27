"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { deliverEnquiry, enquiryMailto } from "@/lib/contact-delivery";
import { ENQUIRY_FIELDS, enquirySchema, type EnquiryField } from "@/lib/contact-schema";

export type EnquiryState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<EnquiryField, string>>; values: Partial<Record<EnquiryField, string>> }
  | { status: "not_configured"; mailto: string }
  | { status: "sent" }
  | { status: "rate_limited" }
  | { status: "error" };

const MIN_FILL_MS = 2500;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
// Best effort: per server instance. A shared store is needed for strict limits.
const recent = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(key, hits);
  return hits.length > MAX_PER_WINDOW;
}

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const values = Object.fromEntries(
    ENQUIRY_FIELDS.map((f) => [f, String(formData.get(f) ?? "")]),
  ) as Record<EnquiryField, string>;

  // Spam checks: a hidden field people never see, and a minimum time to fill
  // the form. Bots get the same response as real visitors so they learn nothing.
  const honeypot = String(formData.get("website") ?? "");
  const startedAt = Number(formData.get("started") ?? 0);
  const looksAutomated = honeypot !== "" || !startedAt || Date.now() - startedAt < MIN_FILL_MS;

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return { status: "rate_limited" };

  const parsed = enquirySchema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors = z.flattenError(parsed.error).fieldErrors as Partial<Record<EnquiryField, string[]>>;
    const errors = Object.fromEntries(
      Object.entries(fieldErrors).map(([k, v]) => [k, v?.[0] ?? "Please check this field."]),
    ) as Partial<Record<EnquiryField, string>>;
    return { status: "invalid", errors, values };
  }

  if (looksAutomated) return { status: "not_configured", mailto: enquiryMailto(parsed.data) };

  try {
    const result = await deliverEnquiry(parsed.data);
    if (result.ok) return { status: "sent" };
    if (result.reason === "not_configured") return { status: "not_configured", mailto: enquiryMailto(parsed.data) };
    return { status: "error" };
  } catch {
    return { status: "error" };
  }
}
