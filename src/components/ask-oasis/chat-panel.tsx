"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { BookCallButton } from "@/components/booking/book-call-button";
import { RingIcon } from "@/components/brand/logo";
import { ASK_OASIS, HERO_CHIPS } from "@/content/ask-oasis";
import { CONTACT } from "@/content/site";
import { LIMITS } from "@/lib/ask-oasis/protocol";
import { AssistantReply } from "./assistant-reply";
import { useAskOasis } from "./ask-oasis-provider";

/**
 * The Ask Oasis chat panel: the whole conversation, for longer chats. A
 * non-modal dialog on larger screens (the page stays usable beside it), full
 * screen on phones. Escape or the close button closes it.
 */
export default function ChatPanel({ onClose }: { onClose: () => void }) {
  const { messages, busy, send, reset } = useAskOasis();
  const [text, setText] = useState("");
  const [personOpen, setPersonOpen] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const noticeId = useId();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Keep the newest message in view.
  const last = messages.at(-1);
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages.length, last?.text, last?.actions.length, last?.status]);

  const submit = (value: string) => {
    if (!value.trim() || busy) return;
    send(value, { source: "chat" });
    setText("");
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          onClose();
        }
      }}
      className="fixed inset-0 z-40 flex flex-col bg-surface text-ink sm:inset-auto sm:right-4 sm:bottom-4 sm:h-[min(42rem,calc(100dvh-2rem))] sm:w-[26rem] sm:rounded-brand sm:border sm:border-line sm:shadow-[0_12px_40px_rgb(11_31_63/0.28)] lg:right-6 lg:bottom-6"
    >
      <header className="flex items-center gap-3 border-b border-line px-4 py-3">
        <RingIcon title={null} className="size-6 shrink-0 text-heading" />
        <div className="min-w-0 flex-1">
          <h2 id={titleId} className="font-heading text-lg font-semibold text-heading">
            {ASK_OASIS.name}
          </h2>
          <p className="text-xs text-muted">{ASK_OASIS.aiLabel}</p>
        </div>
        <button
          type="button"
          aria-expanded={personOpen}
          onClick={() => setPersonOpen((v) => !v)}
          className="min-h-10 rounded-[6px] px-2 text-sm font-semibold text-link underline underline-offset-4"
        >
          {ASK_OASIS.talkToPerson}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="grid size-10 shrink-0 place-items-center rounded-[6px] text-heading hover:bg-bg"
        >
          <span aria-hidden="true" className="text-2xl leading-none">
            ×
          </span>
          <span className="sr-only">{ASK_OASIS.close}</span>
        </button>
      </header>

      {personOpen ? (
        <section aria-label={ASK_OASIS.personHeading} className="space-y-3 border-b border-line bg-bg px-4 py-3">
          <p className="text-sm">{ASK_OASIS.personBody}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <BookCallButton source="ask-oasis-person" className="min-h-11 px-4 text-sm" />
            <a href={`mailto:${CONTACT.email}`} className="text-sm font-semibold text-link underline underline-offset-4">
              {ASK_OASIS.emailUs}
            </a>
          </div>
        </section>
      ) : null}

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        <div className="rounded-brand bg-bubble p-3 text-sm">
          <p>{ASK_OASIS.greeting}</p>
        </div>
        {messages.length === 0 ? (
          <ul className="flex flex-wrap gap-2" aria-label="Example questions">
            {HERO_CHIPS.map((c) => (
              <li key={c.question}>
                <button
                  type="button"
                  onClick={() => submit(c.question)}
                  className="inline-flex min-h-10 items-center rounded-full border border-line px-4 text-left text-sm font-semibold text-heading hover:bg-bg"
                >
                  {c.label}
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        <ol className="space-y-4">
          {messages.map((m) =>
            m.role === "user" ? (
              <li key={m.id} className="ml-8 rounded-brand bg-bubble px-3 py-2 text-ink">
                <span className="sr-only">You: </span>
                <span className="whitespace-pre-line">{m.text}</span>
              </li>
            ) : (
              <li key={m.id} className="mr-4 rounded-brand border border-ink/25 bg-surface px-3 py-2">
                <span className="sr-only">Ask Oasis: </span>
                <AssistantReply message={m} inPanel />
              </li>
            ),
          )}
        </ol>
        <div ref={endRef} />
      </div>

      <form
        className="border-t border-line px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        onSubmit={(e) => {
          e.preventDefault();
          submit(text);
        }}
      >
        <div className="flex items-end gap-2">
          <label htmlFor={`${titleId}-input`} className="sr-only">
            Your message to {ASK_OASIS.name}
          </label>
          <textarea
            ref={inputRef}
            id={`${titleId}-input`}
            rows={1}
            value={text}
            maxLength={LIMITS.questionChars}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                submit(text);
              }
            }}
            placeholder={ASK_OASIS.panelPlaceholder}
            aria-describedby={noticeId}
            className="max-h-32 min-h-11 flex-1 resize-none rounded-brand border border-line bg-bg px-3 py-2 text-base"
          />
          <button
            type="submit"
            disabled={busy || !text.trim()}
            className="bo-btn bo-btn-primary min-h-11 shrink-0 rounded-brand bg-accent px-4 text-sm font-semibold text-accent-ink disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? ASK_OASIS.sending : ASK_OASIS.send}
          </button>
        </div>
        <p id={noticeId} className="mt-2 text-xs text-muted">
          {ASK_OASIS.notice}{" "}
          <Link href="/privacy" className="underline underline-offset-2">
            {ASK_OASIS.privacyLink}
          </Link>
        </p>
        {messages.length > 0 ? (
          <button
            type="button"
            onClick={reset}
            disabled={busy}
            className="mt-1 text-xs font-semibold text-link underline underline-offset-2 disabled:opacity-60"
          >
            {ASK_OASIS.startOver}
          </button>
        ) : null}
      </form>
    </div>
  );
}
