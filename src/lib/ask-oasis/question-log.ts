import { appendLeadRow, lagosTimestamp } from "@/lib/integrations/google-sheet";

/**
 * Logs each question visitors ask Ask Oasis, anonymised, to the "Questions"
 * tab of the Google Sheet lead log, so the founders can see what people ask
 * most (build document, section 8.2). No IP address, conversation ID or reply
 * is stored; email addresses and phone numbers are replaced. Names typed into
 * a question can't be detected reliably, so treat the tab as personal data
 * (privacy policy: Ask Oasis transcripts). Best effort: never throws, and does
 * nothing until the sheet is configured.
 */

const EMAIL = /[\w.+-]+@[\w-]+(\.[\w-]+)+/g;
// 7 or more digits, allowing spaces, dots, dashes, brackets and a leading +.
const PHONE = /\+?\d[\d\s().-]{5,}\d/g;

export function anonymise(text: string): string {
  return text.replace(EMAIL, "[email]").replace(PHONE, (m) => (m.replace(/\D/g, "").length >= 7 ? "[number]" : m)).slice(0, 600);
}

export async function logQuestion(question: string, details: { page: string; currency: string; turn: number }) {
  try {
    await appendLeadRow("question", {
      "Asked (Lagos time)": lagosTimestamp(),
      Question: anonymise(question),
      Page: details.page,
      Currency: details.currency,
      "Question number in conversation": String(details.turn),
    });
  } catch {}
}
