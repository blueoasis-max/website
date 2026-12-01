// Clients and projects, from the founders' client pack (Blue_Oasis_Clients.md; the case files are in
// docs/clients/case-files/). Edit src/content/clients.json, not this file.
//
// One list, two views:
// - Clients (`isClient: true`): the moving logo strip on Home and the Work page. A logo when there is one,
//   otherwise the client's name as a text tile. Never a made-up logo.
// - Projects (entries with at least one gallery image): the Work slider and project cards. A brand can be
//   both (Astra Energy); The Blue Crimson is a project only.
// Ground rules (build document): never invent results, quotes or client names. Results and testimonials
// appear only when filled in (and, for quotes, `approved: true`). Founders' working notes ("[[TBD]]",
// "(Confirm …)") never reach a public page.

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
  /** The logo was cut from a PDF; replace it with the client's official file when available. */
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
  /** In the client logo strip. False for work that is a project only (The Blue Crimson). */
  isClient: boolean;
};

export const ALL_CLIENTS = data as Client[];

/** Founders' working notes ("[[TBD]]", "(Confirm …)") never reach a public page. */
const isNote = (line: string) => /\[\[TBD|\(Confirm\b/i.test(line);
export const publicLines = (lines: readonly string[]) => lines.filter((l) => !isNote(l));

/** The client logo strip. */
export const CLIENTS = ALL_CLIENTS.filter((c) => c.isClient);

/** Projects: work with pictures (project cards). */
export const PROJECTS = ALL_CLIENTS.filter((c) => c.gallery.length > 0);

/**
 * The Work slider shows only the clients' logo files (founders, 1 December 2026). Its images are built from
 * the logos by scripts/make-logo-slides.mjs into public/clients/slides/<id>.jpg.
 */
export const LOGO_CLIENTS = CLIENTS.filter((c) => c.logo);
export const logoSlide = (c: Client) => `/clients/slides/${c.id}.jpg`;

/** Has a write-up to show (drawer and /work/<id> page). Eddyliz has none yet, so its logo isn't a link. */
export const hasSnapshot = (c: Client) => publicLines(c.whatWeDid).length > 0;

/** Everything with its own page at /work/<id>. */
export const WORK_PAGES = ALL_CLIENTS.filter(hasSnapshot);

export const confirmedResults = (c: Client) => c.results.filter((r) => r.metric && r.after && r.source);
export const approvedTestimonial = (c: Client) => (c.testimonial?.approved && c.testimonial.quote ? c.testimonial : null);

/** Testimonials stay hidden until at least three real, approved quotes exist. */
export const TESTIMONIALS = ALL_CLIENTS.flatMap((c) => {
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
  title: "Our work",
  intro: "The brands we've worked with, and a selection of our projects.",
  clientsTitle: "Brands we've worked with",
  projectsTitle: "Projects",
  loopLabel: "Brands we've worked with",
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
} as const;
