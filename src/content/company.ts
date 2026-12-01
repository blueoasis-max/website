// Company facts and approved copy from Blue_Oasis_Website_Build.md (sections 2, 3 and 5).
// Do not add claims that are not in the build document.

export const COMPANY = {
  name: "Blue Oasis",
  descriptor: "Growth & Automations",
  tagline: "Strategic Digital Growth. Executive-Level Positioning. Scalable Revenue Systems.",
  whatWeAre:
    "A Lagos-based strategic digital growth firm. We combine data-driven marketing, AI and automation with premium visual storytelling, and we measure success in leads and revenue, not likes.",
  positioning: "We don't operate as content managers. We operate as growth architects.",
  headquarters: "Lagos, Nigeria",
  markets: "Nigeria and international — the United States, the UK, Canada and Australia",
  experience:
    "6+ years of combined expertise in data marketing, business strategy, performance analytics and cross-market brand development",
  experienceShort: "6+ years of combined expertise",
  difference:
    "Most small businesses either post without a plan or pay an agency for content that never turns into sales. Blue Oasis starts with strategy and data, then builds the automation, content, video and web experiences that turn attention into paying customers — and introduces tools most small businesses have never used (AI, analytics, CRM, WhatsApp/SMS automation) in a practical way.",
  valueProposition:
    "For small business owners who are online but not growing, Blue Oasis is the strategic growth partner that brings data, AI and premium creative together to turn attention into revenue. Unlike content agencies that measure likes, we measure leads and sales — and show the numbers every month.",
  mission:
    "To help small businesses grow by putting the tools big companies use — AI, data-driven marketing and smart automation — within their reach, and making those tools work for them.",
  vision:
    "To equip more than 1,000 small businesses with AI, data marketing and modern technology systems they would not otherwise have used, and to see each one grow because of it.",
} as const;

/** Names and titles only — no bios or photos unless the founders supply them. */
export const FOUNDERS = [
  { name: "Wisdom Olotu", title: "Founder" },
  { name: "Faith Sinachi", title: "Creative Director" },
] as const;

export const VALUES = [
  { letter: "O", name: "On time", meaning: "We deliver when we say we will. A missed week is lost growth for our clients." },
  {
    letter: "A",
    name: "Analytics over guesswork",
    meaning: "Decisions based on audience behaviour, benchmarks and results, not hunches.",
  },
  { letter: "S", name: "Strategy first", meaning: "We plan before we post. Every piece of work ties back to a business goal." },
  {
    letter: "I",
    name: "In the open",
    meaning: "Clients always know what we're doing, why, what it costs and what it's producing.",
  },
  { letter: "S", name: "Shared growth", meaning: "Our clients' growth is the measure of our work." },
] as const;

export const VALUES_SHORT = "On time. Analytics-led. Strategy first. In the open. Shared growth.";

export const DIFFERENTIATORS = [
  {
    title: "Strategy before execution",
    body: "Positioning and market clarity before content. Execution without strategy creates noise; strategy creates leverage.",
  },
  {
    title: "Data-backed decisions",
    body: "Audience analytics, competitor benchmarking and performance metrics, not guesswork.",
  },
  { title: "Visual authority", body: "Premium content that raises perception and attracts higher-value clients." },
  { title: "Revenue-focused systems", body: "Visibility connected to funnels, offer positioning and conversion." },
  { title: "International perspective", body: "Global standards, cross-border audiences and competition." },
] as const;

export const AUDIENCE = {
  primary:
    "Owner-led small businesses with 2–10 people, in any industry, in Nigeria or abroad — where the owner makes the decisions.",
  primarySignals: [
    "Online, but posting without a strategy",
    "Little or no use of data, ads, funnels, CRM or AI",
    "Want more customers, steady leads and a credible, premium brand — with less time spent on marketing",
  ],
  secondary:
    "Established companies that need broader automation systems, higher-volume content and video, or custom projects.",
  /** US visitors' main worry is time zones; no response-time guarantee until the founders confirm one. */
  international: [
    "Calls scheduled in US mornings (Lagos is 6 hours ahead of the US East Coast)",
    "Prices in US dollars; monthly packages billed in advance",
    "Clear scope and terms in writing before any work starts",
  ],
} as const;
