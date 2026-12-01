// "Watch it work" story (Blue_Oasis_Website_Build.md, section 6, motion moment 2).
// A generic, clearly fictional example — no real client names. The reply time is
// illustrative and must stay labelled as an example.

export const WATCH_IT_WORK = {
  eyebrow: "Watch it work",
  heading: "See an enquiry turn into a booking.",
  intro:
    "Here's how AI automation handles a typical enquiry, shown with a hotel booking. It works the same way for businesses in any industry.",
  disclaimer: "Illustrative example with a fictional business. Reply times shown are examples, not a guarantee.",
  phoneTitle: "Your business",
  phoneSubtitle: "AI assistant",
  steps: [
    {
      title: "An enquiry arrives",
      body: "A customer sends a message — on WhatsApp, Instagram, SMS or your website chat — whenever it suits them.",
    },
    {
      title: "The AI replies in seconds",
      body: "An instant, helpful answer while the customer is still interested, written in your voice.",
    },
    {
      title: "It follows up",
      body: "If the customer goes quiet, the AI checks in, so the lead doesn't go cold.",
    },
    {
      title: "The customer books — and you take over",
      body: "The booking is confirmed and handed over to you, with the whole conversation, on rules you control.",
    },
  ],
  messages: [
    { step: 0, from: "customer", text: "Hi, do you have a room this weekend?" },
    {
      step: 1,
      from: "ai",
      text: "Hi! Yes, we have rooms free this weekend. Which night would you like, and for how many guests?",
      meta: "Replied in 4 seconds (example)",
      typing: true,
    },
    { step: 2, from: "ai", text: "Just checking in — shall I hold the room for you?", meta: "Follow-up" },
    { step: 3, from: "customer", text: "Yes please — Saturday, for two." },
    { step: 3, from: "ai", text: "Done! Your room is held for Saturday. I've passed your booking to the team to confirm." },
    { step: 3, from: "event", text: "Booking confirmed · Handed over to the owner" },
  ],
} as const;
