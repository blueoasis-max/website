import { CAL_BOOKING_QUESTIONS } from "@/lib/cal-questions";
import { lagosTimestamp } from "@/lib/integrations/google-sheet";

/** The Cal.com webhook events the lead log records, and how each is labelled. */
export const LOGGED_BOOKING_EVENTS: Record<string, string> = {
  BOOKING_CREATED: "Booked",
  BOOKING_RESCHEDULED: "Rescheduled",
  BOOKING_CANCELLED: "Cancelled",
};

const MAX_CELL = 2000;
// Shown in their own columns already, or not useful in the lead log.
const SKIPPED_RESPONSES = new Set(["name", "email"]);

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
export type CalPayload = {
  uid?: string;
  startTime?: string;
  attendees?: Attendee[];
  /** Booking-form answers, keyed by the question's identifier in Cal.com. */
  responses?: Record<string, { label?: string; value?: unknown } | undefined>;
  metadata?: Record<string, unknown>;
  additionalNotes?: string;
  cancellationReason?: string;
};

/**
 * One "Bookings" row for the lead log. Every column is always present (empty
 * when there's no answer), so the sheet's columns stay in the same order no
 * matter which questions the first booking answered. The booking questions
 * appear under their Cal.com identifiers (`CAL_BOOKING_QUESTIONS`).
 */
export function bookingRow(trigger: string, createdAt: string | undefined, p: CalPayload): Record<string, string> {
  const attendee = p.attendees?.[0] ?? {};
  const responses = p.responses ?? {};
  const row: Record<string, string> = {
    "Received (Lagos time)": lagosTimestamp(createdAt ?? new Date()),
    Event: LOGGED_BOOKING_EVENTS[trigger] ?? trigger,
    "Call time (Lagos time)": p.startTime ? lagosTimestamp(p.startTime) : "",
    Name: cell(attendee.name ?? responses.name?.value),
    Email: cell(attendee.email ?? responses.email?.value),
    "Visitor time zone": cell(attendee.timeZone),
  };
  for (const id of CAL_BOOKING_QUESTIONS) row[id] = cell(responses[id]?.value);
  if (!row.notes) row.notes = cell(p.additionalNotes);

  // Any other answer (a question added in Cal.com later, rescheduling reasons…)
  // still reaches the sheet, under its identifier, in a column added at the end.
  const known = new Set<string>(CAL_BOOKING_QUESTIONS);
  const extra: Record<string, string> = {};
  for (const [id, response] of Object.entries(responses)) {
    if (known.has(id) || SKIPPED_RESPONSES.has(id)) continue;
    const value = cell(response?.value);
    if (value) extra[id] = value;
  }

  return {
    ...row,
    "Booked from (website)": cell(p.metadata?.source),
    "Package (website)": cell(p.metadata?.package),
    "Cancellation reason": cell(p.cancellationReason),
    "Booking ID": cell(p.uid),
    ...extra,
  };
}
