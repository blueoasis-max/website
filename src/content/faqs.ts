// Questions and answers for the pricing page, its question chips and FAQPage schema. Answers come only from
// the founders' Blue_Oasis_Services_and_Packages.md (1 December 2026) and Blue_Oasis_Website_Build.md.

export type Faq = { id: string; question: string; answer: string };

export const PRICING_FAQS: Faq[] = [
  {
    id: "outside-nigeria",
    question: "Do you work with businesses outside Nigeria?",
    answer:
      "Yes. We work with businesses in the US, UK, Canada, Australia and more, and every price is in US dollars. Calls can be scheduled in US mornings — Lagos is 6 hours ahead of the US East Coast.",
  },
  {
    id: "third-party-costs",
    question: "Who pays for software, messaging, hosting and ads?",
    answer:
      "You do. Software subscriptions, API usage, messaging fees (such as WhatsApp or SMS), domains, hosting, premium licences and advertising spend are paid by you, unless your written proposal says otherwise.",
  },
  {
    id: "setup-fee",
    question: "Is there a setup fee for AI Automation?",
    answer:
      "The Starter package is a one-time fee. Growth and Premium need setup and build work before the monthly service starts, so they have a one-time setup fee, which we confirm on your free strategy call.",
  },
  {
    id: "content-vs-video",
    question: "What's the difference between Content and Video?",
    answer:
      "Content Creation & Social Media plans and creates posts, carousels and a limited number of short videos, and can manage your pages. Video Production & Editing is a dedicated editing service that turns footage you supply into finished videos. The same video isn't counted in both.",
  },
  {
    id: "revisions",
    question: "What counts as a revision?",
    answer:
      "Each package includes the revisions listed in it. A revision is a reasonable change to work already within the agreed brief; a new direction or an extra deliverable is quoted separately, and only goes ahead with your approval.",
  },
  {
    id: "results",
    question: "Do you guarantee results?",
    answer:
      "No package guarantees a specific number of leads, sales, bookings, views, subscribers, followers, search rankings, revenue or monetisation. Results also depend on your offer, market, audience, budget and response times. We work to improve your systems, consistency, customer experience and digital performance, and report on it.",
  },
  {
    id: "billing",
    question: "How does billing work?",
    answer:
      "One-time packages are paid upfront or on an agreed written schedule. Monthly packages are billed in advance. Renewal, cancellation notice and any minimum commitment are set out in your service agreement before your subscription starts.",
  },
  {
    id: "get-started",
    question: "How do we get started?",
    answer:
      "Book a free strategy call. We learn about your business and recommend the service and package that fit. We then confirm the scope, and work starts once you approve it and the first payment is received.",
  },
];
