// Site-wide content from Blue_Oasis_Website_Build.md (sections 2, 7, 8.4 and 9).

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
] as const;

export const LEGAL_NAV = [
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms" },
] as const;

export const CONTACT = {
  /** The only public email. The backup address must never appear on the site. */
  email: "blueoasis@blueoasis.me",
  location: "Lagos, Nigeria",
} as const;

/**
 * Social profiles. Each entry appears in the footer only once it has a URL.
 * Handles are open items in the build document (section 9).
 */
export const SOCIALS: { label: string; href: string | null }[] = [
  { label: "LinkedIn", href: null }, // [[TBD: LinkedIn page URL — "Blue Oasis"]]
  { label: "Instagram", href: null }, // [[TBD: Instagram handle]]
  { label: "TikTok", href: null }, // [[TBD: TikTok handle]]
];

export const POSITIONING_LINE = "We don't operate as content managers. We operate as growth architects.";

export const CTA = {
  primary: "Book a free strategy call",
  short: "Book a call",
} as const;

/**
 * Lagos status line (section 8.4). The studio/night messages stay off until the
 * facts behind them exist: confirmed working hours, and Ask Oasis actually live.
 * Until then the line shows the current Lagos time only.
 */
export const STATUS = {
  /** [[TBD: confirm working hours]] — minutes of the Lagos day, e.g. { start: 9 * 60, end: 18 * 60 }. */
  workingHours: null as { start: number; end: number } | null,
  /** Set to true once Ask Oasis is configured and tested. */
  askOasisLive: false,
  inStudio: "We're in the studio in Lagos right now.",
  outOfHours: "It's night in Lagos — our AI is still answering. Ask Oasis anything.",
} as const;
