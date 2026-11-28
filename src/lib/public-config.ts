/**
 * Public (browser-safe) settings from .env.local. Next.js copies NEXT_PUBLIC_*
 * values into the site when it is built, so changing one needs a restart of
 * `npm run dev` or a new build. Every value is optional: when one is missing or
 * malformed the matching feature shows its safe fallback instead.
 */

/** Accepts "username/event" or a full Cal.com link pasted by mistake. */
function calLinkFrom(raw: string | undefined): string {
  if (!raw) return "";
  const path = raw
    .trim()
    .replace(/^https?:\/\/[^/]+\//, "")
    .split(/[?#]/)[0]
    .replace(/^\/+|\/+$/g, "");
  return /^[A-Za-z0-9._-]+(\/[A-Za-z0-9._-]+)*$/.test(path) ? path : "";
}

function originFrom(raw: string | undefined, fallback: string): string {
  try {
    const url = new URL(raw?.trim() || fallback);
    return url.protocol === "https:" ? url.origin : fallback;
  } catch {
    return fallback;
  }
}

/** Cal.com booking link, e.g. "blueoasis/strategy-call". Empty = booking not configured. */
export const CAL_LINK = calLinkFrom(process.env.NEXT_PUBLIC_CAL_LINK);

/** Cal.com instance. Only change this if the account lives somewhere other than cal.com. */
export const CAL_ORIGIN = originFrom(process.env.NEXT_PUBLIC_CAL_ORIGIN, "https://cal.com");

/** Cal.com's embed script: app.<domain> for Cal's hosted instances, the origin itself when self-hosted. */
export const CAL_EMBED_SCRIPT = (() => {
  const { hostname, origin } = new URL(CAL_ORIGIN);
  return /^cal\.(com|eu)$/.test(hostname) ? `https://app.${hostname}/embed/embed.js` : `${origin}/embed/embed.js`;
})();

/** Full booking page, for the "open in a new tab" fallback if the embed can't load. */
export const CAL_PAGE_URL = CAL_LINK ? `${CAL_ORIGIN}/${CAL_LINK}` : "";

/** Google Analytics 4 measurement ID ("G-…"). Empty = no analytics and no cookie banner. */
export const GA_MEASUREMENT_ID = (() => {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim().toUpperCase() ?? "";
  return /^G-[A-Z0-9]{4,}$/.test(id) ? id : "";
})();
