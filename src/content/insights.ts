// Insights (blog). Only real, approved articles go here — never placeholder or
// invented ones. The first three were approved for publication on 5 December 2026.
// Each article's body lives in src/content/articles/<slug>.tsx; pages render at
// /insights/<slug> through src/components/insights/article-layout.tsx.

export type InsightPost = {
  slug: string;
  title: string;
  /** <title> tag (the layout adds " · Blue Oasis"); defaults to `title`. */
  metaTitle?: string;
  summary: string;
  /** ISO date, e.g. "2027-01-15" */
  published: string;
  author: string;
};

export const INSIGHTS_PAGE = {
  metaDescription: "Practical writing from Blue Oasis on AI, data and growth for small businesses.",
  eyebrow: "Insights",
  title: "Making AI and data practical for small businesses.",
  emptyHeading: "Our first articles are on the way.",
  emptyBody:
    "We'll publish practical guides here on AI automation, data-driven marketing and growth for small businesses. In the meantime, the quickest way to get advice for your business is a free strategy call.",
} as const;

export const POSTS: InsightPost[] = [
  {
    slug: "small-business-marketing-agency-uk",
    title: "How to choose a small business marketing agency in the UK",
    metaTitle: "Small Business Marketing Agency UK: How to Choose One",
    summary:
      "Hiring a small business marketing agency in the UK? What a good one does, what to ask, UK email rules to know and how pricing works for small teams.",
    published: "2026-12-22",
    author: "Blue Oasis Team",
  },
  {
    slug: "ai-automation-agency-singapore",
    title: "AI automation agency in Singapore: how small businesses choose the right partner",
    metaTitle: "AI Automation Agency Singapore: A Guide for SMEs",
    summary:
      "Looking for an AI automation agency in Singapore? What to automate first, PSG grant basics, questions to ask and how pricing works for small teams.",
    published: "2026-12-15",
    author: "Blue Oasis Team",
  },
  {
    slug: "ai-automation-agency-dubai",
    title: "Choosing an AI automation agency in Dubai: a practical guide for small businesses",
    metaTitle: "AI Automation Agency Dubai: How SMEs Choose the Right One",
    summary:
      "Looking for an AI automation agency in Dubai? What to automate first, questions to ask, local vs remote teams and how pricing works for UAE SMEs.",
    published: "2026-12-15",
    author: "Blue Oasis Team",
  },
  {
    slug: "ai-consulting-for-small-business",
    title: "AI consulting for small business: what you get, what it costs and how to start",
    metaTitle: "AI Consulting for Small Business: Costs and How to Start",
    summary:
      "What AI consulting for small business includes, how pricing works, what to automate first and how to spot a useful consultant.",
    published: "2026-12-15",
    author: "Blue Oasis Team",
  },
  {
    slug: "how-to-choose-an-ai-automation-agency",
    title: "How to choose an AI automation agency for your small business",
    metaTitle: "How to Choose an AI Automation Agency: A Buyer's Guide",
    summary:
      "Hiring an AI automation agency? What they do, what to automate first, 10 questions to ask, red flags to avoid and how pricing works for small businesses.",
    published: "2026-12-09",
    author: "Blue Oasis Team",
  },
  {
    slug: "ai-tools-for-small-business",
    title: "AI tools for small business: where they actually save time",
    metaTitle: "AI tools for small business: 6 jobs worth handing to AI",
    summary:
      "The most useful AI tools for small business, sorted by the job they do: writing, design, meetings, customer replies, follow-up and connecting your apps, plus what not to hand over.",
    published: "2026-12-05",
    author: "Wisdom Olotu, Founder",
  },
  {
    slug: "small-business-website-cost",
    title: "How much does a small business website cost?",
    metaTitle: "How much does a small business website cost? What you actually pay for",
    summary:
      "What a small business website costs depends on pages, copy, features and who builds it. Here's what drives the price, what's usually extra, and how to budget.",
    published: "2026-12-05",
    author: "Wisdom Olotu, Founder",
  },
  {
    slug: "lead-follow-up-small-business",
    title: "Lead follow-up for small businesses: how to stop losing customers after the first enquiry",
    metaTitle: "Lead follow-up for small businesses: a simple system that works",
    summary:
      "Most small businesses lose customers after the first enquiry, not before it. Here's how to follow up with leads fast and consistently, by hand or with AI automation.",
    published: "2026-12-05",
    author: "Wisdom Olotu, Founder",
  },
];
