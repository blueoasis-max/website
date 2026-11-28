import { CONTACT } from "@/content/site";
import type { Enquiry } from "@/lib/contact-schema";
import { appendLeadRow, lagosTimestamp } from "@/lib/integrations/google-sheet";
import { canEmailVisitors, escapeHtml, sendEmail } from "@/lib/integrations/resend";

export type DeliveryResult = { ok: true } | { ok: false; reason: "not_configured" | "failed" };

const LABELS: [keyof Enquiry, string][] = [
  ["name", "Name"],
  ["email", "Email"],
  ["phone", "Phone/WhatsApp"],
  ["business", "Business"],
  ["industry", "Industry"],
  ["country", "Country"],
  ["teamSize", "Team size"],
  ["goal", "Main goal"],
  ["budget", "Monthly budget"],
  ["callTime", "Preferred call time"],
  ["message", "Message"],
];

/** Where enquiries go. Defaults to the public address in src/content/site.ts. */
function recipient() {
  return process.env.CONTACT_TO_EMAIL?.trim() || CONTACT.email;
}

function notification(e: Enquiry) {
  const rows = LABELS.filter(([k]) => e[k]);
  const subject = `New strategy call request: ${(e.business || e.name).replace(/\s+/g, " ").slice(0, 80)}`;
  const text = [
    `New request from the blueoasis.me contact form (${lagosTimestamp()} Lagos time).`,
    "",
    ...rows.map(([k, label]) => `${label}: ${e[k]}`),
    "",
    "Reply to this email to answer them directly.",
  ].join("\n");
  const html = `<p>New request from the blueoasis.me contact form (${escapeHtml(lagosTimestamp())} Lagos time).</p>
<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
${rows
  .map(
    ([k, label]) =>
      `<tr><th align="left" valign="top" style="color:#3d4f6b;white-space:nowrap">${label}</th><td style="white-space:pre-wrap">${escapeHtml(e[k])}</td></tr>`,
  )
  .join("\n")}
</table>
<p>Reply to this email to answer them directly.</p>`;
  return { to: [recipient()], subject, text, html, replyTo: e.email };
}

function sheetRow(e: Enquiry): Record<string, string> {
  return {
    "Received (Lagos time)": lagosTimestamp(),
    ...Object.fromEntries(LABELS.map(([k, label]) => [label, e[k]])),
    Source: "Contact form",
  };
}

/**
 * The visitor's confirmation. Deliberately generic: it repeats nothing they
 * typed, so the form can't be used to send someone else spam.
 */
function confirmation(e: Enquiry) {
  const text = [
    "Hello,",
    "",
    "Thank you for contacting Blue Oasis. We've received your request for a free strategy call and will reply by email to arrange a time.",
    "",
    "The call is free and there's no obligation.",
    "",
    "Blue Oasis",
    "Lagos, Nigeria",
    "https://blueoasis.me",
  ].join("\n");
  const html = `<p>Hello,</p>
<p>Thank you for contacting Blue Oasis. We've received your request for a free strategy call and will reply by email to arrange a time.</p>
<p>The call is free and there's no obligation.</p>
<p>Blue Oasis<br>Lagos, Nigeria<br><a href="https://blueoasis.me">blueoasis.me</a></p>`;
  return { to: [e.email], subject: "We've received your request — Blue Oasis", text, html, replyTo: recipient() };
}

/**
 * Sends an enquiry to the founders by email (Resend) and logs it in the Google
 * Sheet, in parallel. The visitor is told it was sent if at least one of the two
 * worked; "not_configured" when neither has keys in .env.local (the form then
 * offers a pre-filled email instead). Server-side only.
 */
export async function deliverEnquiry(e: Enquiry): Promise<DeliveryResult> {
  const [mail, sheet] = await Promise.all([sendEmail(notification(e)), appendLeadRow("enquiry", sheetRow(e))]);
  if (mail === "not_configured" && sheet === "not_configured") return { ok: false, reason: "not_configured" };
  if (mail !== "ok" && sheet !== "ok") return { ok: false, reason: "failed" };
  if (mail === "failed" || sheet === "failed") {
    console.error(`Enquiry delivered only partly: email ${mail}, sheet ${sheet}.`);
  }
  return { ok: true };
}

/** Sends the visitor's confirmation (only once a verified blueoasis.me sender is set). */
export async function sendConfirmation(e: Enquiry) {
  if (canEmailVisitors()) await sendEmail(confirmation(e));
}

/** A pre-filled email with the visitor's details, for when online sending is unavailable. */
export function enquiryMailto(e: Enquiry): string {
  const optional: [string, string][] = [
    ["Phone/WhatsApp", e.phone],
    ["Business", e.business],
    ["Industry", e.industry],
    ["Country", e.country],
    ["Team size", e.teamSize],
    ["Main goal", e.goal],
    ["Monthly budget", e.budget],
    ["Preferred call time", e.callTime],
  ];
  const lines = [
    `Name: ${e.name}`,
    `Email: ${e.email}`,
    ...optional.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    "",
    e.message.length > 1200 ? `${e.message.slice(0, 1200)}…` : e.message,
  ];
  const subject = `Free strategy call request — ${e.business || e.name}`;
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}
