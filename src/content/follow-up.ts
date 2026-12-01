// AI-powered lead follow-up automation (Services page; founders' copy, 1 December 2026, evergreen version of
// their December post: the seasonal lines and hashtags are left off so the page stays accurate all year).
// The four steps live in services.json (automation.howItWorks) so Ask Oasis explains the same sequence.
// The phone script is a generic, clearly fictional example: no real business, customer or prices, and the
// offer shown is an example, not a Blue Oasis offer.

export const FOLLOW_UP = {
  eyebrow: "AI-powered lead follow-up automation",
  heading: "How many potential customers will your business forget to follow up with?",
  story: [
    "A customer makes an enquiry, asks about your pricing, shows interest, and says, “I'll get back to you.”",
    "Three days pass. Your team gets busy. The customer gets forgotten.",
    "And just like that, a potential sale slips through the cracks.",
  ],
  bridge: "At Blue Oasis, we're helping businesses solve this with AI-Powered Lead Follow-Up Automation. Here's how it works:",
  closing: "Whether you're selling products, offering services, or managing shortlet bookings, every enquiry deserves a follow-up.",
  goal: "The goal is simple: Stop losing potential customers because nobody remembered to follow up.",
  system: "Your business needs more than leads. It needs a system that helps turn those leads into customers.",
  disclaimer: "Illustrative example with a fictional business. The offer shown is an example.",
  replay: "Play again",
  phoneTitle: "Your business",
  phoneSubtitle: "AI follow-up",
  notesTitle: "Lead notes",
  /** What the phone shows at each step (0 Capture, 1 Understand, 2 Follow up, 3 Re-engage). */
  script: [
    { step: 0, kind: "event", text: "New enquiry · WhatsApp" },
    { step: 0, kind: "customer", text: "Hi, is the 2-bedroom free this weekend? How much is it?" },
    { step: 0, kind: "ai", text: "Hi! Yes, the 2-bedroom is free this weekend. I've sent you the rates for Friday to Sunday." },
    { step: 0, kind: "customer", text: "Thanks, I'll get back to you." },
    {
      step: 1,
      kind: "notes",
      text: "Lead notes",
      notes: [
        ["Wants", "2-bedroom, this weekend"],
        ["Budget", "Asked about price"],
        ["Question", "Is parking included?"],
        ["Status", "Thinking it over"],
      ],
    },
    { step: 2, kind: "event", text: "3 days quiet" },
    { step: 2, kind: "ai", text: "Hi! Still thinking about the weekend? Parking is included, and the 2-bedroom is still free.", meta: "Automatic follow-up" },
    { step: 3, kind: "event", text: "New offer approved by the business" },
    { step: 3, kind: "ai", text: "Good news: this month, stays of 2 nights or more get 10% off. Shall I hold it for you?" },
    { step: 3, kind: "customer", text: "Yes please!" },
    { step: 3, kind: "event", text: "Lead re-engaged · handed to your team" },
  ],
} as const;
