export type BrevoResult = "ok" | "not_configured" | "failed";

export type AuditContact = {
  email: string;
  firstName: string;
  businessType: string;
  score: number;
  band: string;
  fixes: string[];
  source?: string;
};

/**
 * Adds or updates a contact in Brevo and puts them on the AI Growth Audit list
 * (BREVO_LIST_ID). Joining that list starts the 14-day follow-up automation in
 * Brevo. Server-side only: BREVO_API_KEY never reaches the browser. Never throws.
 */
export async function addAuditContact(c: AuditContact): Promise<BrevoResult> {
  const key = process.env.BREVO_API_KEY?.trim();
  const listId = Number(process.env.BREVO_LIST_ID?.trim());
  if (!key || !Number.isInteger(listId) || listId <= 0) return "not_configured";
  try {
    const res = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: { "api-key": key, "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        email: c.email,
        listIds: [listId],
        updateEnabled: true,
        attributes: {
          FIRSTNAME: c.firstName,
          BUSINESS_TYPE: c.businessType,
          AUDIT_SCORE: c.score,
          AUDIT_BAND: c.band,
          FIX_1: c.fixes[0] ?? "",
          FIX_2: c.fixes[1] ?? "",
          FIX_3: c.fixes[2] ?? "",
          AUDIT_SOURCE: c.source ?? "",
        },
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return "ok";
    console.error(`Brevo rejected the audit contact (HTTP ${res.status}):`, (await res.text()).slice(0, 300));
    return "failed";
  } catch (err) {
    console.error("Brevo request failed:", err instanceof Error ? err.message : err);
    return "failed";
  }
}
