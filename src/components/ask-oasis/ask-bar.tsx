"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { RingIcon } from "@/components/brand/logo";
import { ASK_OASIS, type AskChip } from "@/content/ask-oasis";
import { LIMITS } from "@/lib/ask-oasis/protocol";
import { AssistantReply } from "./assistant-reply";
import { useAskOasis } from "./ask-oasis-provider";

type Props = {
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
export function AskBar({ source, chips, fallback, className = "" }: Props) {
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

  // Colours: Blue_Oasis_Colours.md (section 5, rule 6): a white field (Night Surface at
  // night), sand chips, and the send button in the accent (Tangerine / Ember).
  const field = "border-line bg-surface text-ink";
  const chip = "border-line bg-bubble text-heading hover:bg-surface";
  const notice = "text-muted";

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
          className="min-w-0 flex-1 bg-transparent py-2 text-base outline-none placeholder:text-muted"
        />
        <button
          type="submit"
          disabled={busy || !text.trim()}
          className="bo-btn bo-btn-primary min-h-10 shrink-0 rounded-[6px] bg-accent px-4 text-sm font-semibold text-accent-ink disabled:cursor-not-allowed disabled:opacity-60"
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
        <div data-ask-answer className="mt-4 rounded-brand border border-line bg-bg p-4 text-left text-ink">
          <p className="text-sm font-semibold text-heading">
            <span className="sr-only">You asked: </span>
            {question.text}
          </p>
          <div className="mt-2 rounded-brand border border-ink/25 bg-surface p-3">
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
