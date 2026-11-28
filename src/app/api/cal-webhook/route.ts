import { createHmac, timingSafeEqual } from "node:crypto";
import { bookingRow, LOGGED_BOOKING_EVENTS, type CalPayload } from "@/lib/integrations/cal-booking";
import { appendLeadRow } from "@/lib/integrations/google-sheet";

/**
 * Cal.com webhook: logs each booking in the Google Sheet lead log ("Bookings"
 * tab). Cal.com itself emails the booking to the founders' calendar address.
 * Requests are accepted only with a valid X-Cal-Signature-256 made with
 * CAL_WEBHOOK_SECRET (set the same secret in Cal.com → Settings → Developer →
 * Webhooks). The row's columns are set in src/lib/integrations/cal-booking.ts.
 */

const MAX_BODY = 256 * 1024;

function validSignature(raw: string, header: string, secret: string) {
  const given = header.trim().replace(/^sha256=/, "");
  if (!given) return false;
  const digest = createHmac("sha256", secret).update(raw, "utf8").digest();
  // Cal.com's docs don't say which encoding the header uses, so accept hex or base64.
  return [digest.toString("hex"), digest.toString("base64")].some((expected) => {
    const a = Buffer.from(expected);
    const b = Buffer.from(given);
    return a.length === b.length && timingSafeEqual(a, b);
  });
}

export async function POST(request: Request) {
  const secret = process.env.CAL_WEBHOOK_SECRET?.trim();
  if (!secret) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });

  const raw = await request.text();
  if (raw.length > MAX_BODY) return Response.json({ ok: false, error: "too_large" }, { status: 413 });
  if (!validSignature(raw, request.headers.get("x-cal-signature-256") ?? "", secret)) {
    return Response.json({ ok: false, error: "invalid_signature" }, { status: 401 });
  }

  let body: { triggerEvent?: string; createdAt?: string; payload?: CalPayload };
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const trigger = body.triggerEvent ?? "";
  // Pings and other events are acknowledged and ignored.
  if (!LOGGED_BOOKING_EVENTS[trigger] || !body.payload) return Response.json({ ok: true, logged: false });

  const result = await appendLeadRow("booking", bookingRow(trigger, body.createdAt, body.payload));
  if (result === "ok") return Response.json({ ok: true, logged: true });
  // Not configured: acknowledge so Cal.com doesn't keep retrying. Failed: let it retry.
  if (result === "not_configured") return Response.json({ ok: true, logged: false }, { status: 202 });
  return Response.json({ ok: false, error: "sheet_failed" }, { status: 502 });
}
