// Insights (blog). The build document says to start with zero published posts —
// never add placeholder or invented articles. Add real posts here when the
// founders supply them (an article page template is in
// src/components/insights/article-layout.tsx).

export type InsightPost = {
  slug: string;
  title: string;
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

export const POSTS: InsightPost[] = [];
