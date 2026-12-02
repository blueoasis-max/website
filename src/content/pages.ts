// Page-level copy (Blue_Oasis_Website_Build.md, section 7). Services and packages come from the founders'
// Blue_Oasis_Services_and_Packages.md (1 December 2026) via services.json; supporting lines restate it.

export const SERVICES_PAGE = {
  metaDescription:
    "AI automation, content and social media, video editing, YouTube channel management and web design from Blue Oasis, with clear packages in US dollars.",
  eyebrow: "Services",
  title: "Automation, content, video, YouTube and web — working as one.",
  jumpLinks: [
    { href: "#services", label: "Our services" },
    { href: "#lead-follow-up", label: "AI lead follow-up" },
    { href: "#custom-projects", label: "Custom projects" },
    { href: "#getting-started", label: "Getting started" },
  ],
  servicesHeading: "Our services",
  switcherHint: "Choose a service to see what it does and what it costs.",
  seePackages: "See packages and what's included",
  channelsHeading: "Channels",
  customHeading: "Custom solutions and strategic projects",
  gettingStartedHeading: "Getting started",
  growthCheck:
    "Not sure which service fits? Our 60-second Growth check is coming soon — for now, book a free strategy call and we'll recommend one.",
  growthCheckLive: "Not sure which service fits? Answer five quick questions and Ask Oasis will recommend one package.",
  growthCheckButton: "Take the 60-second Growth check",
} as const;

export const PRICING_PAGE = {
  metaDescription:
    "Packages and prices in US dollars for AI automation, content and social media, video editing, YouTube channels and web design. Every package starts with a free strategy call.",
  eyebrow: "Pricing",
  title: "Start where you are. Scale as you grow.",
  intro:
    "Every package starts with a free strategy call — there's no online checkout. We'll learn about your business, recommend what fits, and confirm the scope before any work begins.",
  questionChips: ["setup-fee", "third-party-costs", "content-vs-video", "get-started"],
  packagesBadge: "Pricing",
  packagesHeading: "Packages and prices",
  packagesIntro: "Choose a service, then a package: Starter, Growth or Premium. See what each one includes, what it doesn't, and the add-ons.",
  packagesHelp: "Not sure which package is right? We're happy to help.",
  packagesHelpLink: "Talk to our team",
  summaryHeading: "Every price at a glance",
  howWeWorkHeading: "How we work",
  howWeWorkIntro: "The basics that apply to every package. Your proposal or service agreement sets out the details.",
  faqHeading: "Questions, answered",
} as const;
