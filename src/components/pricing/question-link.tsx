"use client";

import Link from "next/link";
import { useAskOasis } from "@/components/ask-oasis/ask-oasis-provider";
import { PRICING_FAQS } from "@/content/faqs";

/**
 * Small "?" prompt beside relevant content. With Ask Oasis configured it opens
 * the answer in the chat (build document, section 8.2); otherwise, and before
 * JavaScript loads, it jumps to the written answer on the pricing page.
 */
export function QuestionLink({ id, className = "" }: { id: string; className?: string }) {
  const { enabled, busy, send } = useAskOasis();
  const faq = PRICING_FAQS.find((f) => f.id === id);
  if (!faq) return null;
  return (
    <Link
      href={`/pricing#faq-${id}`}
      onClick={(e) => {
        if (!enabled || busy || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        send(faq.question, { source: "question-prompt", openPanel: true });
      }}
      className={`inline-flex items-center gap-2 text-sm font-semibold text-link underline decoration-1 underline-offset-4 hover:decoration-2 ${className}`}
    >
      <span
        aria-hidden="true"
        className="grid size-5 shrink-0 place-items-center rounded-full border border-current text-xs no-underline"
      >
        ?
      </span>
      {faq.question}
    </Link>
  );
}

/** Tap-to-read question chips (stand-in for the Ask Oasis chips until it is live). */
export function QuestionChips({ ids, tone = "theme", className = "" }: { ids: string[]; tone?: "theme" | "onDark"; className?: string }) {
  const chip =
    tone === "onDark"
      ? "border-white/30 text-white hover:bg-white/10"
      : "border-line text-heading hover:bg-alt";
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {ids.map((id) => {
        const faq = PRICING_FAQS.find((f) => f.id === id);
        if (!faq) return null;
        return (
          <li key={id}>
            <Link
              href={`/pricing#faq-${id}`}
              className={`inline-flex min-h-10 items-center rounded-full border px-4 text-sm font-semibold ${chip}`}
            >
              {faq.question}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
