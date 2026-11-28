"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { RingIcon } from "@/components/brand/logo";
import { ASK_OASIS, type AskChip } from "@/content/ask-oasis";
import { LIMITS } from "@/lib/ask-oasis/protocol";
import { AssistantReply } from "./assistant-reply";
import { useAskOasis } from "./ask-oasis-provider";

type Props = {
  /** "hero" sits on the dark hero water; "page" follows the site theme. */
  tone: "hero" | "page";
  /** Analytics source, and which bar shows the answer. */
  source: string;
  chips: AskChip[];
  /** Shown instead when Ask Oasis isn't configured. */
  fallback: ReactNode;
  className?: string;
};

/**
 * The Ask Oasis ask bar: type or tap a question and the answer appears right
 * under the bar, with "Continue in chat" for longer conversations.
 */
export function AskBar({ tone, source, chips, fallback, className = "" }: Props) {
  const { enabled, messages, busy, send, openPanel } = useAskOasis();
  const [text, setText] = useState("");
  const inputId = useId();
  const noticeId = useId();

  if (!enabled) return <>{fallback}</>;

  // The latest exchange, if it was asked from this bar.
  const lastQuestionIndex = messages.findLastIndex((m) => m.role === "user");
  const question = lastQuestionIndex >= 0 ? messages[lastQuestionIndex] : null;
  const reply = question ? messages[lastQuestionIndex + 1] : null;
  const showAnswer = question?.source === source && reply;

  const onDark = tone === "hero";
  const field = onDark
    ? "border-white/20 bg-[rgb(var(--hero-deep)/0.82)] text-white"
    : "border-line bg-surface text-ink";
  // On the hero, chips and the notice get a solid backing so photo cards never sit behind white text.
  const chip = onDark
    ? "border-white/30 bg-[rgb(var(--hero-deep)/0.88)] text-white hover:bg-[rgb(var(--hero-deep))]"
    : "border-line text-heading hover:bg-alt";
  const notice = onDark ? "rounded-[6px] bg-[rgb(var(--hero-deep)/0.88)] px-2 py-1 text-mist" : "text-muted";

  const submit = (value: string) => {
    if (!value.trim() || busy) return;
    send(value, { source });
    setText("");
  };

  return (
    <div className={className}>
      <form
        className={`flex items-center gap-3 rounded-brand border p-2 pl-4 ${field}`}
        onSubmit={(e) => {
          e.preventDefault();
          submit(text);
        }}
      >
        <RingIcon title={null} className="size-5 shrink-0" />
        <label htmlFor={inputId} className="sr-only">
          {ASK_OASIS.name} ({ASK_OASIS.aiLabel})
        </label>
        <input
          id={inputId}
          type="text"
          value={text}
          maxLength={LIMITS.questionChars}
          onChange={(e) => setText(e.target.value)}
          placeholder={ASK_OASIS.placeholder}
          aria-describedby={noticeId}
          autoComplete="off"
          enterKeyHint="send"
          className={`min-w-0 flex-1 bg-transparent py-2 text-base outline-none ${onDark ? "placeholder:text-mist" : "placeholder:text-muted"}`}
        />
        <button
          type="submit"
          disabled={busy || !text.trim()}
          className={`bo-btn min-h-10 shrink-0 rounded-[6px] px-4 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60 ${
            onDark ? "bo-btn-primary-on-dark bg-white text-primary" : "bo-btn-primary bg-btn text-btn-ink"
          }`}
        >
          {busy ? ASK_OASIS.sending : ASK_OASIS.send}
        </button>
      </form>

      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Example questions">
        {chips.map((c) => (
          <li key={c.question}>
            <button
              type="button"
              disabled={busy}
              onClick={() => submit(c.question)}
              className={`inline-flex min-h-10 items-center rounded-full border px-4 text-left text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60 ${chip}`}
            >
              {c.label}
            </button>
          </li>
        ))}
      </ul>

      <p id={noticeId} className={`mt-2 w-fit text-xs ${notice}`}>
        {ASK_OASIS.aiLabel}. {ASK_OASIS.notice}{" "}
        <Link href="/privacy" className="underline underline-offset-2">
          {ASK_OASIS.privacyLink}
        </Link>
      </p>

      {showAnswer ? (
        // data-ask-answer lets the hero grow to fit the answer instead of clipping it.
        <div data-ask-answer className="mt-4 rounded-brand border border-line bg-surface p-4 text-left text-ink">
          <p className="text-sm font-semibold text-heading">
            <span className="sr-only">You asked: </span>
            {question.text}
          </p>
          <div className="mt-2">
            <AssistantReply message={reply} inPanel={false} />
          </div>
          {reply.status !== "streaming" ? (
            <button
              type="button"
              onClick={() => openPanel(source)}
              className="mt-3 text-sm font-semibold text-link underline underline-offset-4"
            >
              {ASK_OASIS.continueInChat}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
