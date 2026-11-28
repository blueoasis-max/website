import { GA_MEASUREMENT_ID } from "./public-config";

/**
 * Runs in <head> before first paint: when analytics is configured and the visitor
 * hasn't chosen yet, it marks <html> so the cookie banner (in the page's HTML) shows
 * straight away instead of waiting for React to start. ConsentManager takes over on
 * hydration. The storage key matches CONSENT_STORAGE_KEY in consent.ts.
 */
export const consentScript = GA_MEASUREMENT_ID
  ? `(function(){var r=document.documentElement;try{var v=localStorage.getItem("bo:consent");if(v!=="granted"&&v!=="denied")r.setAttribute("data-consent-needed","")}catch(e){r.setAttribute("data-consent-needed","")}})();`
  : "";
