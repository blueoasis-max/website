"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { BookCallButton } from "@/components/booking/book-call-button";
import { ASK_OASIS, HERO_CHIPS } from "@/content/ask-oasis";
import { CONTACT } from "@/content/site";
import { useAskOasis } from "./ask-oasis-provider";
import { CHAT_FOOTER, CHAT_THREAD, ChatHeader, ChatThread, Composer } from "./chat-ui";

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
      className="bo-chat fixed inset-0 z-40 flex flex-col overflow-hidden bg-[var(--chat-window)] text-[var(--chat-ink)] sm:inset-auto sm:right-4 sm:bottom-4 sm:h-[min(42rem,calc(100dvh-2rem))] sm:w-[26rem] sm:rounded-[24px] sm:shadow-[0_24px_60px_-12px_rgb(11_31_63/0.45)] sm:ring-1 sm:ring-[var(--chat-ring)] lg:right-6 lg:bottom-6"
    >
      <header>
        <ChatHeader
          as="h2"
          titleId={titleId}
          action={
            <>
              <button
                type="button"
                aria-expanded={personOpen}
                onClick={() => setPersonOpen((v) => !v)}
                className="min-h-10 rounded-full px-3 text-sm font-semibold text-white underline underline-offset-4 hover:bg-white/15"
              >
                {ASK_OASIS.talkToPerson}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="grid size-10 shrink-0 place-items-center rounded-full text-white hover:bg-white/15"
              >
                <span aria-hidden="true" className="text-2xl leading-none">
                  ×
                </span>
                <span className="sr-only">{ASK_OASIS.close}</span>
              </button>
            </>
          }
        />
      </header>

      {personOpen ? (
        <section aria-label={ASK_OASIS.personHeading} className="space-y-3 border-b border-[var(--chat-field-ring)] bg-[var(--chat-window)] px-4 py-3">
          <p className="text-sm">{ASK_OASIS.personBody}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <BookCallButton source="ask-oasis-person" className="min-h-11 px-4 text-sm" />
            <a href={`mailto:${CONTACT.email}`} className="text-sm font-semibold text-link underline underline-offset-4">
              {ASK_OASIS.emailUs}
            </a>
          </div>
        </section>
      ) : null}

      <div className={`flex-1 overflow-y-auto ${CHAT_THREAD}`}>
        <ChatThread messages={messages} chips={HERO_CHIPS} busy={busy} onChip={submit} inPanel />
        <div ref={endRef} />
      </div>

      <div className={`${CHAT_FOOTER} pb-[max(0.75rem,env(safe-area-inset-bottom))]`}>
        <Composer
          id={`${titleId}-input`}
          label={`Your message to ${ASK_OASIS.name}`}
          value={text}
          onChange={setText}
          onSubmit={submit}
          busy={busy}
          placeholder={ASK_OASIS.panelPlaceholder}
          describedBy={noticeId}
          inputRef={inputRef}
        />
        <p id={noticeId} className="mt-2 px-1 text-xs text-[var(--chat-muted)]">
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
            className="mt-1 px-1 text-xs font-semibold text-link underline underline-offset-2 disabled:opacity-60"
          >
            {ASK_OASIS.startOver}
          </button>
        ) : null}
      </div>
    </div>
  );
}
