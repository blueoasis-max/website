/**
 * Analytics events from the build document (section 10). This is a no-op until
 * a provider (GA4 or Plausible) is chosen and consent handling is in place —
 * nothing is sent anywhere yet.
 */
export type AnalyticsEvent =
  | "booking_opened"
  | "booking_completed"
  | "cta_click"
  | "currency_toggle"
  | "theme_switch"
  | "calculator_used"
  | "ask_oasis_opened"
  | "ask_oasis_question"
  | "ask_oasis_handoff"
  | "growth_check_completed";

export function track(event: AnalyticsEvent, props: Record<string, string | number | boolean> = {}) {
  void event;
  void props;
}
