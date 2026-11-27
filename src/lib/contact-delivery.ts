import { CONTACT } from "@/content/site";
import type { Enquiry } from "@/lib/contact-schema";

export type DeliveryResult = { ok: true } | { ok: false; reason: "not_configured" | "failed" };

/**
 * Sends an enquiry to the founders (and later the CRM). No email service or
 * CRM has been chosen yet (TODO.md, Phase 10), so this always reports
 * "not_configured" and the form tells the visitor plainly that nothing was
 * sent. When a provider is chosen, implement it here behind its environment
 * variables, keeping the same return contract. Server-side only.
 */
export async function deliverEnquiry(enquiry: Enquiry): Promise<DeliveryResult> {
  void enquiry;
  return { ok: false, reason: "not_configured" };
}

/** A pre-filled email with the visitor's details, for when online sending is unavailable. */
export function enquiryMailto(e: Enquiry): string {
  const optional: [string, string][] = [
    ["Phone/WhatsApp", e.phone],
    ["Business", e.business],
    ["Industry", e.industry],
    ["Country", e.country],
    ["Team size", e.teamSize],
    ["Main goal", e.goal],
    ["Monthly budget", e.budget],
    ["Preferred call time", e.callTime],
  ];
  const lines = [
    `Name: ${e.name}`,
    `Email: ${e.email}`,
    ...optional.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    "",
    e.message.length > 1200 ? `${e.message.slice(0, 1200)}…` : e.message,
  ];
  const subject = `Free strategy call request — ${e.business || e.name}`;
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}
