/**
 * The booking questions on the Cal.com "Free strategy call" event, by their
 * identifier in Cal.com (Event type → Advanced → Booking questions). These must
 * match Cal.com exactly: the website pre-fills `package`, and the lead log uses
 * the identifiers as its column headings, in this order.
 *
 * If a question is added or renamed in Cal.com, update this list and
 * SETUP-INTEGRATIONS.md (step 3.5) to match.
 */
export const CAL_BOOKING_QUESTIONS = [
  "business_name",
  "industry",
  "team_size",
  "country",
  "main_goal",
  "budget",
  "package",
  "whatsapp",
  // Cal.com's built-in "Additional notes" field.
  "notes",
] as const;

export type CalBookingQuestion = (typeof CAL_BOOKING_QUESTIONS)[number];

/** The question the website pre-fills when a visitor books from a package card. */
export const CAL_PACKAGE_QUESTION: CalBookingQuestion = "package";
