"use client";

import { Maximize2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ASK_OASIS, type AskChip } from "@/content/ask-oasis";
import { useAskOasis } from "./ask-oasis-provider";
import { CHAT_FOOTER, CHAT_THREAD, CHAT_WINDOW, ChatHeader, ChatThread, Composer } from "./chat-ui";

type Props = {
  /** Analytics source for questions asked here. */
  source: string;
  chips: AskChip[];
  /** Shown instead when Ask Oasis isn't configured. */
  fallback: ReactNode;
  className?: string;
};

/**
 * Ask Oasis on the page, as a chat window: the greeting and suggested questions,
 * the conversation in bubbles (one conversation per visit, shared with the chat
 * panel), and a message box at the bottom. "Continue in chat" opens the larger
 * panel for longer conversations.
 */
export function AskBar({ source, chips, fallback, className = "" }: Props) {
  const { enabled, messages, busy, send, openPanel } = useAskOasis();
  const [text, setText] = useState("");
  const inputId = useId();
  const noticeId = useId();
  const threadRef = useRef<HTMLDivElement>(null);

  // Keep the newest message in view inside the window (never scrolls the page).
  const last = messages.at(-1);
  useEffect(() => {
    const el = threadRef.current;
    if (el && messages.length) el.scrollTop = el.scrollHeight;
  }, [messages.length, last?.text, last?.actions.length, last?.status]);

  if (!enabled) return <>{fallback}</>;

  const submit = (value: string) => {
    if (!value.trim() || busy) return;
    send(value, { source });
    setText("");
  };

  const canContinue = messages.length > 0 && last?.status !== "streaming";

  return (
    <div className={className}>
      <div className={CHAT_WINDOW}>
        <ChatHeader
          action={
            canContinue ? (
              <button
                type="button"
                onClick={() => openPanel(source)}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white/15 px-3.5 text-sm font-semibold text-white ring-1 ring-white/35 hover:bg-white/25"
              >
                <Maximize2 aria-hidden="true" className="size-4" />
                {ASK_OASIS.continueInChat}
              </button>
            ) : null
          }
        />
        <div ref={threadRef} className={`max-h-[26rem] overflow-y-auto ${CHAT_THREAD}`}>
          <ChatThread messages={messages} chips={chips} busy={busy} onChip={submit} inPanel={false} />
        </div>
        <div className={CHAT_FOOTER}>
          <Composer
            id={inputId}
            label={`${ASK_OASIS.name} (${ASK_OASIS.aiLabel})`}
            value={text}
            onChange={setText}
            onSubmit={submit}
            busy={busy}
            placeholder={ASK_OASIS.placeholder}
            describedBy={noticeId}
          />
        </div>
      </div>
      <p id={noticeId} className="mt-2 px-1 text-xs text-muted">
        {ASK_OASIS.aiLabel}. {ASK_OASIS.notice}{" "}
        <Link href="/privacy" className="underline underline-offset-2">
          {ASK_OASIS.privacyLink}
        </Link>
      </p>
    </div>
  );
}
