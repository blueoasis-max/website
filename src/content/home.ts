// Homepage copy (Blue_Oasis_Website_Build.md, sections 5 and 7). Headlines use the
// approved options where one fits; facts come from company.ts, offers.ts and stats.ts.

export const HOME_HERO = {
  eyebrow: "Strategic digital growth",
  headlineLines: ["From online presence", "to market authority."],
  sub: "Blue Oasis helps small businesses turn attention into revenue with strategy, data, AI and premium creative.",
  scrollHint: "Scroll to explore",
  primaryCta: { label: "Book a free strategy call", href: "/contact" },
  secondaryCta: { label: "See pricing", href: "/pricing" },
  askOasis: {
    label: "Ask Oasis",
    placeholder: "Ask anything about growing your business…",
    status: "Coming soon",
    comingSoon: "Soon you can ask about our services, prices and how to get started, right here.",
  },
} as const;

export const HOME_SECTIONS = {
  problem: {
    eyebrow: "Why it matters",
    heading: "Missed enquiries and slow replies cost customers.",
    leadStat: "live-person",
    supportingStats: ["five-minutes", "three-percent"],
  },
  offers: {
    eyebrow: "What we offer",
    heading: "Everything you need to grow, measured in leads and revenue.",
    intro:
      "Start with AI follow-up so no enquiry is missed, or bring us in for any part of your growth — strategy, content, ads, funnels and senior advice.",
    servicesHeading: "Growth services",
    servicesNote: "Combined into Foundation, Growth and Scale & Authority monthly plans.",
    addOnsLabel: "One-off projects, priced on request:",
  },
  why: {
    eyebrow: "Why Blue Oasis",
    heading: "Growth architects for ambitious businesses.",
  },
  values: {
    eyebrow: "The OASIS values",
    heading: "How we work with you.",
  },
  who: {
    eyebrow: "Who we help",
    heading: "Owner-led businesses with 2–10 people, in Nigeria and worldwide.",
  },
  proof: {
    eyebrow: "What you can count on",
    items: [
      { figure: "6+ years", label: "of combined expertise in data marketing, strategy, analytics and cross-market brand development" },
      { figure: "Every month", label: "a transparent report — you'll always know what we're doing and what it's producing" },
    ],
  },
} as const;
