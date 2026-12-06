import { z } from "zod";
import { addAuditContact } from "@/lib/integrations/brevo";

/**
 * AI Growth Audit sign-up (public/audit/index.html). Validates the visitor's
 * answers and passes them to Brevo, which sends the 5-email follow-up.
 */

const text = (max: number) => z.string().trim().max(max);

const auditSchema = z.object({
  firstName: z.string().trim().min(1).max(60),
  email: z.string().trim().max(254).pipe(z.email()),
  consent: z.literal(true),
  segment: z.enum(["salon", "clinic", "shortlet", "restaurant", "trades", "other"]),
  businessType: text(80),
  score: z.number().int().min(0).max(100),
  band: text(60),
  fixes: z.array(text(160)).length(3),
  source: text(300).optional(),
});

export async function POST(request: Request) {
  let data: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 8_000) return Response.json({ ok: false, error: "too_large" }, { status: 413 });
    data = JSON.parse(raw);
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = auditSchema.safeParse(data);
  if (!parsed.success) return Response.json({ ok: false, error: "invalid" }, { status: 400 });

  const a = parsed.data;
  const result = await addAuditContact({
    email: a.email,
    firstName: a.firstName,
    businessType: a.businessType,
    score: a.score,
    band: a.band,
    fixes: a.fixes,
    source: a.source,
  });

  if (result === "ok") return Response.json({ ok: true });
  if (result === "not_configured") return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
}
