export type SendResult = "ok" | "not_configured" | "failed";

export type EmailMessage = {
  to: string[];
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
};

/** Resend's shared test sender. It can only deliver to the email the Resend account was created with. */
const TEST_SENDER = "Blue Oasis website <onboarding@resend.dev>";

export function resendConfigured() {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

/** True once a sender on the verified blueoasis.me domain is set, so mail can go to any visitor. */
export function canEmailVisitors() {
  return resendConfigured() && Boolean(process.env.CONTACT_FROM_EMAIL?.trim());
}

/**
 * Sends one email through Resend's HTTP API (no SDK needed). Server-side only:
 * the API key never reaches the browser. Never throws.
 */
export async function sendEmail(msg: EmailMessage): Promise<SendResult> {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) return "not_configured";
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL?.trim() || TEST_SENDER,
        to: msg.to,
        subject: msg.subject,
        text: msg.text,
        html: msg.html,
        ...(msg.replyTo ? { reply_to: msg.replyTo } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return "ok";
    console.error(`Resend rejected an email (HTTP ${res.status}):`, (await res.text()).slice(0, 300));
    return "failed";
  } catch (err) {
    console.error("Resend request failed:", err instanceof Error ? err.message : err);
    return "failed";
  }
}

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
