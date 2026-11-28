export type SheetResult = "ok" | "not_configured" | "failed";
export type LeadType = "enquiry" | "booking" | "question";

/**
 * Appends one row to the Google Sheet lead log, through the Apps Script web app
 * in `integrations/google-sheet-apps-script.gs`. Rows are objects keyed by
 * column heading; the script adds any missing headings and writes the row to
 * the "Enquiries" or "Bookings" tab. Server-side only. Never throws.
 */
export async function appendLeadRow(type: LeadType, row: Record<string, string>): Promise<SheetResult> {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL?.trim();
  const secret = process.env.GOOGLE_SHEET_WEBHOOK_SECRET?.trim();
  if (!url || !secret) return "not_configured";
  if (!url.startsWith("https://")) {
    console.error("GOOGLE_SHEET_WEBHOOK_URL must start with https://");
    return "failed";
  }
  try {
    // Apps Script answers with a redirect to the script's output; fetch follows it.
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, type, row }),
      redirect: "follow",
      signal: AbortSignal.timeout(15_000),
    });
    const text = await res.text();
    let ok = false;
    try {
      ok = JSON.parse(text)?.ok === true;
    } catch {}
    if (ok) return "ok";
    console.error(`Google Sheet webhook did not confirm the row (HTTP ${res.status}):`, text.slice(0, 300));
    return "failed";
  } catch (err) {
    console.error("Google Sheet webhook request failed:", err instanceof Error ? err.message : err);
    return "failed";
  }
}

/** "28 Nov 2026, 14:05" in Lagos time, for sheet rows and emails. */
export function lagosTimestamp(date: Date | string = new Date()) {
  const d = typeof date === "string" ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) return String(date);
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(d);
}
