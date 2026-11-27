export type Currency = "NGN" | "USD";

export const CURRENCY_STORAGE_KEY = "bo:currency";
export const COUNTRY_COOKIE = "bo-country";

/**
 * Which currency to show (build document, section 7 — Pricing):
 * 1. the visitor's own NGN/USD choice, saved on this device;
 * 2. their country from the host's geo header (set as a cookie by src/proxy.ts);
 * 3. otherwise a Nigerian browser locale or the Lagos time zone suggests NGN;
 * 4. everyone else sees USD.
 *
 * Serialised into the inline <head> script, so it must stay self-contained.
 */
export function detectCurrency(
  stored: string | null,
  country: string | null,
  languages: readonly string[],
  timeZone: string,
): Currency {
  if (stored === "NGN" || stored === "USD") return stored;
  if (country) return country === "NG" ? "NGN" : "USD";
  if (languages.some((l) => /-NG$/i.test(l)) || timeZone === "Africa/Lagos") return "NGN";
  return "USD";
}

/** Runs in <head> before first paint so prices open in the right currency. */
export const currencyScript = `(function(){try{var s=null;try{s=localStorage.getItem("${CURRENCY_STORAGE_KEY}")}catch(e){}var m=document.cookie.match(/(?:^|; )${COUNTRY_COOKIE}=([A-Z]{2})/);var tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}document.documentElement.dataset.currency=(${detectCurrency.toString()})(s,m?m[1]:null,navigator.languages||[navigator.language],tz)}catch(e){}})();`;
