// Site-wide content from Blue_Oasis_Website_Build.md (sections 2, 7, 8.4 and 9).

import { WORK_IN_NAV } from "./clients";

/** "Work" joins the navigation once at least three clients are shown (src/content/clients.json). */
export const NAV: readonly { href: string; label: string }[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  ...(WORK_IN_NAV ? [{ href: "/work", label: "Work" }] : []),
  { href: "/pricing", label: "Pricing" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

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
 * Messaging numbers for Ask Oasis handoffs, in international format without
 * spaces (e.g. "2348000000000"). Until a number is set, the handoff offers
 * email and a free strategy call instead.
 */
export const MESSAGING: { whatsapp: string | null; sms: string | null } = {
  whatsapp: null, // [[TBD: WhatsApp number (Nigeria)]]
  sms: null, // [[TBD: SMS number (US)]]
};

/**
 * Social profiles. Each entry appears in the footer only once it has a URL.
 * Handles are open items in the build document (section 9).
 */
export const SOCIALS: { label: string; href: string | null }[] = [
  { label: "LinkedIn", href: null }, // [[TBD: LinkedIn page URL — "Blue Oasis"]]
  { label: "Instagram", href: null }, // [[TBD: Instagram handle]]
  { label: "TikTok", href: null }, // [[TBD: TikTok handle]]
];

/**
 * The closing call to action in the site footer, on every page. The headline is
 * an approved option (build document, section 5); the second line is the accent.
 */
export const FOOTER_CTA = {
  headingLines: ["Strategy first.", "Results always."],
  accentLine: 1,
  body: "Likes don't pay the bills. We focus on the leads and sales that do, and show you the numbers every month.",
  secondary: "See pricing",
} as const;

export const POSITIONING_LINE = "We don't operate as content managers. We operate as growth architects.";

export const CTA = {
  primary: "Book a free strategy call",
  short: "Book a call",
} as const;

/**
 * Lagos status line (section 8.4). During working hours: the studio message.
 * Outside them the night message needs Ask Oasis live (it opens the assistant),
 * so until then the line shows the current Lagos time.
 */
export const STATUS = {
  /** Monday to Friday, 9:00–17:00 Lagos time (decided). Days: 0 = Sunday … 6 = Saturday. */
  workingHours: { days: [1, 2, 3, 4, 5], start: 9 * 60, end: 17 * 60 } as {
    days: readonly number[];
    start: number;
    end: number;
  } | null,
  /** Set to true once Ask Oasis is configured and tested. */
  askOasisLive: false,
  inStudio: "We're in the studio in Lagos right now.",
  outOfHours: "It's night in Lagos — our AI is still answering. Ask Oasis anything.",
} as const;
