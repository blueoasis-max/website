// Ask Oasis interface copy (Blue_Oasis_Website_Build.md, section 8.2). What the
// assistant knows comes from the other content files, via src/lib/ask-oasis/knowledge.ts.

import { GROWTH_CHECK_PROMPT } from "@/lib/ask-oasis/protocol";

export type AskChip = { label: string; question: string };

export const GROWTH_CHECK_CHIP: AskChip = { label: GROWTH_CHECK_PROMPT, question: GROWTH_CHECK_PROMPT };

/** Tap-to-ask chips under the Home hero ask bar (examples from the build document). */
export const HERO_CHIPS: AskChip[] = [
  { label: "How much is a website?", question: "How much is a website?" },
  { label: "Can you edit videos I've already filmed?", question: "Can you edit videos I've already filmed?" },
  { label: "Do you work with US businesses?", question: "Do you work with US businesses?" },
  { label: "How do we get started?", question: "How do we get started?" },
  GROWTH_CHECK_CHIP,
];

export const ASK_OASIS = {
  name: "Ask Oasis",
  aiLabel: "AI assistant",
  placeholder: "Ask anything about growing your business…",
  panelPlaceholder: "Type your question…",
  send: "Ask",
  sending: "Replying…",
  typing: "Ask Oasis is replying…",
  openChat: "Ask Oasis",
  continueInChat: "Continue in chat",
  close: "Close Ask Oasis",
  greeting:
    "Hello, I'm Ask Oasis, Blue Oasis's AI assistant. Ask me about our services, prices or how to get started, or take the 60-second Growth check.",
  notice:
    "Ask Oasis is an AI assistant and can make mistakes. What you type is sent to Anthropic to generate replies, so please don't share sensitive details.",
  privacyLink: "Privacy policy",
  talkToPerson: "Talk to a person",
  personHeading: "Talk to a person",
  personBody: "Book a free 30-minute strategy call, or email us and we'll reply.",
  emailUs: "Email Blue Oasis",
  startOver: "Start a new conversation",
  showTimes: "Show available times",
  turnLimit:
    "We've covered a lot. The best next step is a free strategy call, where the team can answer everything in detail.",
  pricesMayChange: "Prices may change.",
  handoff: {
    whatsapp: "Continue on WhatsApp",
    sms: "Continue by text message",
    email: "Send your request by email",
    notConnected: {
      whatsapp: "WhatsApp isn't connected yet, so the quickest way to reach the team is by email or a free strategy call.",
      sms: "Text messaging isn't connected yet, so the quickest way to reach the team is by email or a free strategy call.",
      email: "Your email app will open with your details and request filled in. Just press send.",
    },
  },
  errors: {
    not_configured: "Ask Oasis isn't switched on yet. You can book a free strategy call or email us instead.",
    rate_limited: "You've sent a lot of messages in a short time. Please wait a few minutes, or book a free strategy call.",
    refused: "I can't help with that one. I'm here for questions about Blue Oasis, or you can book a free strategy call to talk to the team.",
    unavailable: "Sorry, I couldn't reply just now. Please try again, or book a free strategy call.",
    invalid: "Sorry, I couldn't reply just now. Please try again, or book a free strategy call.",
  },
  truncated: "(Reply cut short.)",
} as const;
