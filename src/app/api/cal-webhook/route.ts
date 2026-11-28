import { createHmac, timingSafeEqual } from "node:crypto";
import { appendLeadRow, lagosTimestamp } from "@/lib/integrations/google-sheet";

/**
 * Cal.com webhook: logs each booking in the Google Sheet lead log ("Bookings"
 * tab). Cal.com itself emails the booking to the founders' calendar address.
 * Requests are accepted only with a valid X-Cal-Signature-256 made with
 * CAL_WEBHOOK_SECRET (set the same secret in Cal.com → Settings → Developer →
 * Webhooks).
 */

const LOGGED: Record<string, string> = {
  BOOKING_CREATED: "Booked",
  BOOKING_RESCHEDULED: "Rescheduled",
  BOOKING_CANCELLED: "Cancelled",
};
const MAX_BODY = 256 * 1024;
const MAX_CELL = 2000;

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

function cell(value: unknown): string {
  let out: string;
  if (value == null) out = "";
  else if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") out = String(value);
  else if (Array.isArray(value)) out = value.map(cell).filter(Boolean).join(", ");
  else if (typeof value === "object" && "value" in value) out = cell((value as { value: unknown }).value);
  else if (typeof value === "object" && "optionValue" in value) out = cell((value as { optionValue: unknown }).optionValue);
  else out = JSON.stringify(value);
  return out.length > MAX_CELL ? `${out.slice(0, MAX_CELL)}…` : out;
}

type Attendee = { name?: string; email?: string; timeZone?: string };
type Response = { label?: string; value?: unknown };
type CalPayload = {
  uid?: string;
  title?: string;
  startTime?: string;
  status?: string;
  attendees?: Attendee[];
  responses?: Record<string, Response>;
  metadata?: Record<string, unknown>;
  cancellationReason?: string;
};

function bookingRow(trigger: string, createdAt: string | undefined, p: CalPayload): Record<string, string> {
  const attendee = p.attendees?.[0] ?? {};
  const row: Record<string, string> = {
    "Received (Lagos time)": lagosTimestamp(createdAt ?? new Date()),
    Event: LOGGED[trigger],
    "Call time (Lagos time)": p.startTime ? lagosTimestamp(p.startTime) : "",
    Name: cell(attendee.name),
    Email: cell(attendee.email),
    "Visitor time zone": cell(attendee.timeZone),
  };
  // Qualifying questions from the booking form, by their label in Cal.com.
  for (const [key, response] of Object.entries(p.responses ?? {})) {
    if (key === "name" || key === "email") continue;
    const label = cell(response?.label) || key;
    const value = cell(response?.value);
    if (value) row[label] = value;
  }
  row["Booked from (website)"] = cell(p.metadata?.source);
  row["Package (website)"] = cell(p.metadata?.package);
  if (p.cancellationReason) row["Cancellation reason"] = cell(p.cancellationReason);
  row["Booking ID"] = cell(p.uid);
  return row;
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
  if (!LOGGED[trigger] || !body.payload) return Response.json({ ok: true, logged: false });

  const result = await appendLeadRow("booking", bookingRow(trigger, body.createdAt, body.payload));
  if (result === "ok") return Response.json({ ok: true, logged: true });
  // Not configured: acknowledge so Cal.com doesn't keep retrying. Failed: let it retry.
  if (result === "not_configured") return Response.json({ ok: true, logged: false }, { status: 202 });
  return Response.json({ ok: false, error: "sheet_failed" }, { status: 502 });
}
