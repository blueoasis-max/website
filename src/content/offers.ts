// Channels for AI Automation & Business Systems (Blue_Oasis_Website_Build.md, section 4). The services,
// packages and prices themselves live in services.json (src/content/pricing.ts).

export const AUTOMATION_CHANNELS = {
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
} as const;

/** Open to every industry. Never present Blue Oasis as hospitality-only. */
export const AUTOMATION_FIT =
  "Works for businesses in every industry — from clinics, shops and estate agents to hotels, restaurants and professional services.";
