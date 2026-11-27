// Questions and answers for the pricing page, Ask Oasis chips and FAQPage schema.
// Answers come only from Blue_Oasis_Website_Build.md (sections 3, 4 and 7).

export type Faq = { id: string; question: string; answer: string };

export const PRICING_FAQS: Faq[] = [
  {
    id: "outside-nigeria",
    question: "Do you work with businesses outside Nigeria?",
    answer:
      "Yes. We work with businesses in the US, UK, Canada, Australia and more. Calls can be scheduled in US mornings — Lagos is 6 hours ahead of the US East Coast.",
  },
  {
    id: "care-plan",
    question: "What does the Care plan include?",
    answer:
      "Upkeep and monitoring of your AI replies and follow-ups, 1 email campaign a month, 2 static posts a month and a monthly report. Extras are available from the rate card.",
  },
  {
    id: "messaging-fees",
    question: "Who pays WhatsApp and SMS fees?",
    answer: "You do, at cost: Meta's WhatsApp fees in Nigeria, and SMS fees in the US.",
  },
  {
    id: "extras",
    question: "Can I add extras?",
    answer: "Yes. Care plan clients can add extras from the rate card, such as extra posts, short videos or email campaigns.",
  },
  {
    id: "contracts",
    question: "Are there long contracts?",
    // [[TBD: confirm contract terms for Nigerian clients]] — answer stays neutral until confirmed.
    answer:
      "US and international clients are billed monthly by card, with no long contracts. For clients in Nigeria, we'll go through the terms with you on your free strategy call.",
  },
  {
    id: "get-started",
    question: "How do we get started?",
    answer:
      "Book a free strategy call. We learn about your business and recommend a package. After the call we invoice you, then onboarding begins: strategic alignment, asset integration, performance benchmarking and execution scheduling.",
  },
];
