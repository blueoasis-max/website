"use client";

import { ArrowUp } from "lucide-react";
import type { ReactNode, RefObject } from "react";
import { RingIcon } from "@/components/brand/logo";
import { gradientFor } from "@/components/ui/button-link";
import { ASK_OASIS, type AskChip } from "@/content/ask-oasis";
import { LIMITS } from "@/lib/ask-oasis/protocol";
import { AssistantReply } from "./assistant-reply";
import type { ChatMessage } from "./ask-oasis-provider";

/**
 * The chat building blocks shared by the inline Ask Oasis window (Home, Pricing)
 * and the chat panel: the assistant's avatar, message bubbles and the composer.
 * Brand colours (build document, section 5): a white panel (deep blue at
 * night), the visitor's bubbles in Mist Blue on the right, the assistant's on
 * the panel colour with a navy border on the left.
 */

export function AssistantAvatar({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`grid size-8 shrink-0 place-items-center rounded-full bg-alt text-heading ${className}`}>
      <RingIcon title={null} className="size-4" />
    </span>
  );
}

/** The window's title row: avatar, name, "AI assistant", and an optional action. */
export function ChatHeader({ titleId, action, as: Title = "p" }: { titleId?: string; action?: ReactNode; as?: "p" | "h2" }) {
  return (
    <div className="flex items-center gap-3 border-b border-line px-4 py-3">
      <AssistantAvatar className="size-9" />
      <div className="min-w-0 flex-1">
        <Title id={titleId} className="font-heading text-base leading-tight font-semibold text-heading">
          {ASK_OASIS.name}
        </Title>
        <p className="text-xs text-muted">{ASK_OASIS.aiLabel}</p>
      </div>
      {action}
    </div>
  );
}

/** A message from the assistant, on the left with the avatar. */
export function AssistantBubble({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex items-end gap-2 ${className}`}>
      <AssistantAvatar />
      <div className="min-w-0 max-w-[85%] rounded-2xl rounded-bl-md border border-ink/25 bg-surface px-3.5 py-2.5 text-sm leading-relaxed text-ink">
        {children}
      </div>
    </div>
  );
}

/** A message from the visitor, on the right. */
export function VisitorBubble({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[85%] rounded-2xl rounded-br-md bg-alt px-3.5 py-2.5 text-sm leading-relaxed text-ink">
        {children}
      </div>
    </div>
  );
}

/** Greeting, suggested questions (before the first message), then the conversation. */
export function ChatThread({
  messages,
  chips,
  busy,
  onChip,
  inPanel,
}: {
  messages: ChatMessage[];
  chips: AskChip[];
  busy: boolean;
  onChip: (question: string) => void;
  inPanel: boolean;
}) {
  return (
    <div className="space-y-4">
      <AssistantBubble>
        <p>{ASK_OASIS.greeting}</p>
      </AssistantBubble>
      {messages.length === 0 ? (
        <ul className="flex flex-wrap gap-2 pl-10" aria-label="Example questions">
          {chips.map((c) => (
            <li key={c.question}>
              <button
                type="button"
                disabled={busy}
                onClick={() => onChip(c.question)}
                className="inline-flex min-h-10 items-center rounded-full border border-line bg-surface px-4 text-left text-sm font-semibold text-heading hover:bg-alt disabled:cursor-not-allowed disabled:opacity-60"
              >
                {c.label}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <ol className="space-y-4">
        {messages.map((m) => (
          <li key={m.id}>
            {m.role === "user" ? (
              <VisitorBubble>
                <span className="sr-only">You: </span>
                <span className="whitespace-pre-line">{m.text}</span>
              </VisitorBubble>
            ) : (
              <AssistantBubble>
                <span className="sr-only">{ASK_OASIS.name}: </span>
                <AssistantReply message={m} inPanel={inPanel} />
              </AssistantBubble>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The message box with a round send button. Enter sends; Shift+Enter adds a line. */
export function Composer({
  id,
  label,
  value,
  onChange,
  onSubmit,
  busy,
  placeholder,
  describedBy,
  inputRef,
  disabled = false,
  status,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  onSubmit: (v: string) => void;
  busy: boolean;
  placeholder: string;
  describedBy?: string;
  inputRef?: RefObject<HTMLTextAreaElement | null>;
  /** Ask Oasis not configured: the box shows but can't be used. */
  disabled?: boolean;
  /** Shown in place of the send button when disabled. */
  status?: ReactNode;
}) {
  return (
    <form
      className="bo-composer flex items-end gap-2 rounded-[22px] border border-line bg-bg p-1.5 pl-4"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(value);
      }}
    >
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <textarea
        ref={inputRef}
        id={id}
        rows={1}
        value={value}
        disabled={disabled}
        maxLength={LIMITS.questionChars}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            onSubmit(value);
          }
        }}
        placeholder={placeholder}
        aria-describedby={describedBy}
        autoComplete="off"
        enterKeyHint="send"
        className="max-h-32 min-h-10 flex-1 resize-none bg-transparent py-2 text-base text-ink outline-none placeholder:text-muted disabled:cursor-not-allowed"
      />
      {disabled ? (
        status
      ) : (
        <button
          type="submit"
          disabled={busy || !value.trim()}
          className={`bo-btn bo-g-${gradientFor(ASK_OASIS.send)} grid size-10 shrink-0 place-items-center disabled:cursor-not-allowed disabled:opacity-50`}
        >
          <ArrowUp aria-hidden="true" className="size-5" strokeWidth={2.25} />
          <span className="sr-only">{busy ? ASK_OASIS.sending : ASK_OASIS.send}</span>
        </button>
      )}
    </form>
  );
}

/** The chat window before Ask Oasis is configured: visibly not live yet. */
export function ChatComingSoon({
  inputId,
  label,
  placeholder,
  status,
  message,
}: {
  inputId: string;
  label: string;
  placeholder: string;
  status: string;
  message: string;
}) {
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-surface shadow-[0_10px_40px_rgb(11_31_63/0.08)]">
      <ChatHeader />
      <div className="px-4 py-5">
        <AssistantBubble>
          <p>{message}</p>
        </AssistantBubble>
      </div>
      <div className="border-t border-line p-3">
        <Composer
          id={inputId}
          label={label}
          value=""
          onChange={() => {}}
          onSubmit={() => {}}
          busy={false}
          disabled
          placeholder={placeholder}
          status={
            <span className="shrink-0 self-center rounded-full bg-alt px-3 py-2 text-sm font-semibold text-heading">
              <span className="sr-only">{label}: </span>
              {status}
            </span>
          }
        />
      </div>
    </div>
  );
}
