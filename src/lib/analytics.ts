import { GA_MEASUREMENT_ID } from "./public-config";

/**
 * Analytics events from the build document (section 10). Sent to Google
 * Analytics 4 only when NEXT_PUBLIC_GA_MEASUREMENT_ID is set AND the visitor
 * has accepted analytics cookies; otherwise every call is silently dropped.
 * Never send personal details or what a visitor typed (e.g. form answers).
 */
export type AnalyticsEvent =
  | "booking_opened"
  | "booking_completed"
  | "enquiry_sent"
  | "cta_click"
  | "theme_switch"
  | "growth_check_completed";

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

let active = false;
let scriptAdded = false;

/** Loads GA4 (once) and turns measurement on. Called only after the visitor accepts. */
export function enableAnalytics() {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined") return;
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      // gtag.js expects the arguments object itself.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  if (!scriptAdded) {
    scriptAdded = true;
    // Consent Mode: everything denied by default; analytics granted by the visitor's choice.
    window.gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
    });
    window.gtag("consent", "update", { analytics_storage: "granted" });
    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID);
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    document.head.appendChild(s);
  } else {
    window.gtag("consent", "update", { analytics_storage: "granted" });
  }
  active = true;
}

/** Stops measurement straight away and removes Google Analytics cookies. */
export function disableAnalytics() {
  active = false;
  if (!GA_MEASUREMENT_ID || typeof window === "undefined") return;
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
  window.gtag?.("consent", "update", { analytics_storage: "denied" });
  const host = location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const name of document.cookie.split(";").map((c) => c.split("=")[0].trim())) {
    if (name !== "_ga" && !name.startsWith("_ga_") && name !== "_gid") continue;
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
}

/**
 * GA4 reads event parameters named source, medium, campaign, term, content and
 * campaign_id as traffic-source (campaign) data, so sending { source: "hero" }
 * overwrites where the visitor really came from (it showed up as "hero / (not set)").
 * Any such key is renamed here (source becomes cta_location, others get a cta_ prefix).
 */
const RESERVED_PARAMS = new Set(["source", "medium", "campaign", "term", "content", "campaign_id"]);

export function track(event: AnalyticsEvent, props: Record<string, string | number | boolean> = {}) {
  if (!active || typeof window === "undefined" || !window.gtag) return;
  const safe: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(props)) {
    if (!RESERVED_PARAMS.has(key)) safe[key] = value;
    else safe[key === "source" ? "cta_location" : `cta_${key}`] = value;
  }
  window.gtag("event", event, safe);
}
