// Past clients and work, from the founders' client pack (Blue_Oasis_Clients.md; the case files are in
// docs/clients/case-files/). Edit src/content/clients.json, not this file.
//
// Ground rules (build document): never invent results, quotes or client names. A client appears only when
// the founders set `show: true`; its logo only when `permission` is "confirmed". Results and testimonials
// appear only when filled in (and, for quotes, `approved: true`).

import data from "./clients.json";

export type ClientImage = { src: string; alt: string };
export type ClientResult = { metric: string; before: string; after: string; period: string; source: string };
export type ClientTestimonial = { quote: string; name: string; role: string; approved: boolean };

export type Client = {
  id: string;
  name: string;
  industry: string;
  location: string;
  logo: string | null;
  logoNeedsReplacement?: boolean;
  services: string[];
  about: string;
  problem: string[];
  whatWeDid: string[];
  delivered: string[];
  achieved: string[];
  gallery: ClientImage[];
  results: ClientResult[];
  testimonial: ClientTestimonial | null;
  /** Not shown publicly: "Blue Oasis", "Eddyliz Printz", "TheBrownSage", "Freelance" or "TBC". */
  workDoneUnder: string;
  /** Set only by the founders. */
  delivered_confirmed: boolean;
  permission: "pending" | "confirmed" | "declined";
  show: boolean;
};

export const ALL_CLIENTS = data as Client[];

/** Founders' working notes ("[[TBD]]", "(Confirm …)") never reach a public page. */
const isNote = (line: string) => /\[\[TBD|\(Confirm\b/i.test(line);
export const publicLines = (lines: readonly string[]) => lines.filter((l) => !isNote(l));

/** Clients the founders have switched on. */
export const SHOWN_CLIENTS = ALL_CLIENTS.filter((c) => c.show);

/**
 * The logo loop: shown clients whose logo (or name) they agreed to show. The private preview
 * (`preview`) shows every client and logo so the founders can review them before asking.
 */
export const loopClients = (clients: readonly Client[], preview = false) =>
  preview ? [...clients] : clients.filter((c) => c.permission === "confirmed");

/** A real logo only with permission (or in the private preview); otherwise a text wordmark tile. */
export const logoFor = (c: Client, preview = false) => ((preview || c.permission === "confirmed") && c.logo ? c.logo : null);

export const confirmedResults = (c: Client) => c.results.filter((r) => r.metric && r.after && r.source);
export const approvedTestimonial = (c: Client) => (c.testimonial?.approved && c.testimonial.quote ? c.testimonial : null);

/** The Work page joins the navigation and sitemap once at least three clients are shown. */
export const WORK_IN_NAV = SHOWN_CLIENTS.length >= 3;

/** Testimonials stay hidden until at least three real, approved quotes exist. */
export const TESTIMONIALS = SHOWN_CLIENTS.flatMap((c) => {
  const t = approvedTestimonial(c);
  return t ? [{ client: c, ...t }] : [];
});
export const SHOW_TESTIMONIALS = TESTIMONIALS.length >= 3;

/** Filters on the Work page; each maps the services listed in clients.json. */
export const WORK_FILTERS = [
  { id: "all", label: "All", match: [] as string[] },
  { id: "brand", label: "Brand identity", match: ["Brand identity", "Brand naming", "Brand messaging", "Print and stationery", "Vehicle livery"] },
  { id: "profiles", label: "Company profiles & decks", match: ["Company profile", "Organisation profile", "Business proposal", "Pitch deck", "Print design"] },
  { id: "websites", label: "Websites", match: ["Website", "Landing page", "Online booking", "SEO"] },
  { id: "social", label: "Social media", match: ["Social media design", "Social media marketing", "Content strategy", "Influencer & UGC"] },
  { id: "campaigns", label: "Campaigns", match: ["Campaign strategy", "Marketing strategy", "Paid ads", "Digital strategy"] },
  { id: "motion", label: "Motion & video", match: ["Motion & video", "Motion ads", "Creative direction"] },
] as const;

export type WorkFilterId = (typeof WORK_FILTERS)[number]["id"];

export function matchesFilter(c: Client, filter: WorkFilterId) {
  if (filter === "all") return true;
  const f = WORK_FILTERS.find((x) => x.id === filter);
  return !!f && c.services.some((s) => (f.match as readonly string[]).includes(s));
}

export const WORK_COPY = {
  eyebrow: "Work",
  title: "Brands our team has worked with",
  intro: "A selection of brands our team has worked with.",
  loopLabel: "Brands our team has worked with",
  empty: "Our work will appear here once our clients have agreed to be shown.",
  snapshot: {
    about: "About",
    problem: "The problem",
    whatWeDid: "What we did",
    delivered: "What we delivered",
    achieved: "What we achieved",
    results: "Results",
    testimonial: "What they said",
    gallery: "Gallery",
    open: "Open the project page",
    close: "Close",
    cta: "Book a free strategy call",
  },
  testimonialsTitle: "What clients say",
  previewNote:
    "Private preview: every client is shown here, including hidden ones. Nothing on this page is public until a client is switched on in src/content/clients.json.",
} as const;
