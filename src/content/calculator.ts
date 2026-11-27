// Missed-enquiry calculator copy (Blue_Oasis_Website_Build.md, section 8.3).
// The estimate must never read as a guarantee or as Blue Oasis's results.

export const CALCULATOR = {
  eyebrow: "Missed-enquiry calculator",
  heading: "What could missed enquiries be costing you?",
  intro: "Use your own numbers. Nothing you enter is stored or sent anywhere.",
  missedLabel: "Enquiries missed or answered too late, per week",
  valueLabel: "Average value of a customer",
  currencyLabel: "Currency",
  resultLabel: "Estimated revenue at risk each year",
  emptyResult: "Enter your numbers to see the estimate.",
  assumptions: [
    "Each missed enquiry could have become one customer worth your average value.",
    "Calculated over 52 weeks.",
    "Not every enquiry becomes a customer, so this is the upper limit of what's at risk — an estimate, not a prediction or a result we promise.",
  ],
  cta: "Book a call to stop losing enquiries",
  weeksPerYear: 52,
} as const;
