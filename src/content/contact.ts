// Contact page and booking form copy (Blue_Oasis_Website_Build.md, sections 7, 8.1 and 9).

export const CONTACT_PAGE = {
  metaDescription:
    "Book a free strategy call with Blue Oasis: 30 minutes, no cost, no obligation. We learn about your business and recommend what fits.",
  eyebrow: "Contact",
  title: "Let's talk growth.",
  intro:
    "Book your free strategy call: 30 minutes, no cost, no obligation. We'll learn about your business and recommend the package that fits.",
  bookingHeading: "Book your free strategy call",
  bookingLive:
    "Pick a time that suits you. Times show in your own time zone; the calendar is provided by Cal.com.",
  bookingShow: "Show available times",
  bookingNotLive:
    "Online booking is coming soon. Until then, send us your details below or email us, and we'll arrange a time that suits you.",
  formHeading: "Request your free strategy call",
  formIntro: "Fields marked * are needed so we can reply. Everything else helps us prepare.",
  detailsHeading: "Contact details",
  international: "Outside Nigeria? We schedule calls in US mornings — Lagos is 6 hours ahead of the US East Coast.",
};

/** Team size options from the build document. */
export const TEAM_SIZES = ["1", "2–10", "11–50", "50+"] as const;

export const FORM_FIELDS = {
  name: { label: "Your name", required: true },
  email: { label: "Email", required: true },
  phone: { label: "Phone or WhatsApp", hint: "Include your country code, e.g. +234 or +1." },
  business: { label: "Business name" },
  industry: { label: "Industry", hint: "For example: hospitality, retail, professional services." },
  country: { label: "Country" },
  teamSize: { label: "Team size" },
  goal: { label: "Main goal", hint: "For example: stop missing enquiries, get more leads, or free up time spent on social media." },
  budget: { label: "Monthly budget range", hint: "A rough range is fine, in any currency." },
  message: { label: "Message", required: true },
  callTime: { label: "Preferred call time", hint: "Include your time zone, e.g. weekday mornings, US Eastern." },
} as const;

export const FORM_STATUS = {
  submit: "Send my request",
  reset: "Clear form",
  sending: "Sending…",
  invalid: "Please check the highlighted fields.",
  notConfigured:
    "Thank you — your details look good, but online sending isn't switched on yet, so nothing has been sent. Please send them to us by email instead:",
  notConfiguredButton: "Email my request to Blue Oasis",
  sent: "Thank you — we've received your request and will reply to arrange your free strategy call.",
  rateLimited: "You've sent a few requests in a short time. Please wait a few minutes, or email us directly.",
  error: "Something went wrong and your request wasn't sent. Please try again, or email us directly.",
};
