// The offers (AI follow-up and the growth services), channels, retainer areas and onboarding steps
// (Blue_Oasis_Website_Build.md, sections 4, 6 and 7). Prices live in pricing.json.

export const AI_FOLLOW_UP = {
  name: "AI follow-up",
  headline: "Never lose an enquiry again.",
  summary:
    "AI that replies to enquiries instantly, follows up with every lead, and hands over to you when it matters.",
  path: "Starter → Care plan → Premium",
  howItWorks: [
    { step: "Instant reply", body: "Every enquiry gets a helpful answer in seconds, day or night." },
    { step: "Follow-up", body: "The AI follows up with every lead, so no one slips through the cracks." },
    { step: "Human handoff", body: "When it matters, it hands the conversation to you — on rules you control." },
  ],
  /** Natural first fit, but open to every industry. Never present Blue Oasis as hospitality-only. */
  firstFit:
    "A natural fit for hotels, short-lets, salons, spas, restaurants and event venues — and open to businesses in every industry.",
  channels: {
    NG: {
      market: "Nigeria",
      list: ["WhatsApp", "Instagram", "Facebook Messenger", "Website chat", "Email"],
      fees: "You pay Meta's WhatsApp fees at cost.",
    },
    US: {
      market: "United States",
      list: ["SMS", "Website chat", "Instagram and Facebook DMs"],
      fees: "You pay SMS fees at cost.",
    },
  },
} as const;

export const GROWTH_RETAINERS = {
  name: "Growth retainers",
  headline: "Strategy, content, ads and systems — working as one.",
  summary:
    "Monthly growth partnerships that run your strategy, content and video, paid ads and funnels as one system — and report the numbers every month.",
} as const;

/** The five retainer areas shown in the Services switcher, in order. */
export const RETAINER_AREAS = [
  {
    id: "strategy",
    label: "Strategy",
    body: "A monthly content strategy blueprint and brand positioning session, with a quarterly market expansion roadmap for brands ready to scale.",
  },
  {
    id: "content",
    label: "Content & video",
    body: "Premium posts and short-form video every month — from 12 posts and 4 videos up to 25+ posts and 12+ videos.",
  },
  {
    id: "ads",
    label: "Paid ads",
    body: "From setup and testing to full management and scaling of your paid advertising.",
  },
  {
    id: "funnels",
    label: "Funnels & lead gen",
    body: "Lead generation campaigns and funnels that turn attention into enquiries — from basic to advanced.",
  },
  {
    id: "advisory",
    label: "Executive advisory",
    body: "Senior advisory for established brands scaling and expanding, included in Scale & Authority.",
  },
] as const;

export const ONBOARDING_STEPS = [
  { title: "Choose a package", body: "On your free strategy call we recommend the package that fits." },
  { title: "Strategic alignment", body: "Goals, audience and positioning." },
  { title: "Asset integration", body: "Brand assets, logins and content." },
  { title: "Performance benchmarking", body: "We record your starting numbers." },
  { title: "Execution scheduling", body: "Your calendar goes live." },
] as const;
