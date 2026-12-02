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
 * and the chat panel: the title bar, message bubbles and the composer.
 * A friendly messenger look (founders, 2 December 2026): an Oasis Blue title bar,
 * a soft blue conversation area, the assistant's white bubbles on the left and
 * the visitor's Oasis Blue bubbles on the right. Colours: .bo-chat in globals.css.
 */

/** The window round the chat (Home, Pricing): rounded and lifted, with the .bo-chat colours. */
export const CHAT_WINDOW =
  "bo-chat overflow-hidden rounded-[28px] bg-[var(--chat-window)] text-left shadow-[0_28px_60px_-24px_rgb(11_31_63/0.4),0_2px_8px_rgb(11_31_63/0.06)] ring-1 ring-[var(--chat-ring)]";

/** The conversation area: the soft blue background. */
export const CHAT_THREAD = "bg-[var(--chat-thread)] px-4 py-5 sm:px-5";

/** The message box area. */
export const CHAT_FOOTER = "bg-[var(--chat-window)] p-3 sm:px-4";

export function AssistantAvatar({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`bo-chat-avatar grid size-8 shrink-0 place-items-center rounded-full text-white ${className}`}>
      <RingIcon title={null} className="size-4" />
    </span>
  );
}

/** Soft ripple rings in the title bar (the brand idea; decoration only, never moves). */
function HeaderRipple() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      className="pointer-events-none absolute -top-24 -left-24 size-64 text-white opacity-[0.12]"
    >
      {[28, 50, 72, 94].map((r) => (
        <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="currentColor" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

/** The title bar: avatar, name, "AI assistant", and optional actions (white on Oasis Blue). */
export function ChatHeader({ titleId, action, as: Title = "p" }: { titleId?: string; action?: ReactNode; as?: "p" | "h2" }) {
  return (
    <div className="bo-chat-head relative flex items-center gap-3 overflow-hidden px-4 py-3.5 sm:px-5">
      <HeaderRipple />
      <span
        aria-hidden="true"
        className="relative grid size-10 shrink-0 place-items-center rounded-full bg-white text-[#004aad] shadow-[0_2px_10px_rgb(0_0_0/0.2)]"
      >
        <RingIcon title={null} className="size-5" />
      </span>
      <div className="relative min-w-0 flex-1">
        <Title id={titleId} className="font-heading text-base leading-tight font-semibold text-white">
          {ASK_OASIS.name}
        </Title>
        <p className="text-xs text-white/85">{ASK_OASIS.aiLabel}</p>
      </div>
      {action ? <div className="relative flex shrink-0 items-center gap-1">{action}</div> : null}
    </div>
  );
}

/** A message from the assistant, on the left with the avatar. */
export function AssistantBubble({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex items-end gap-2 ${className}`}>
      <AssistantAvatar />
      <div className="min-w-0 max-w-[85%] rounded-[20px] rounded-bl-md bg-[var(--chat-bubble)] px-4 py-2.5 text-sm leading-relaxed text-[var(--chat-ink)] shadow-[var(--chat-bubble-shadow)] ring-1 ring-[var(--chat-bubble-ring)]">
        {children}
      </div>
    </div>
  );
}

/** A message from the visitor, on the right. */
export function VisitorBubble({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[85%] rounded-[20px] rounded-br-md bg-[var(--chat-me)] px-4 py-2.5 text-sm leading-relaxed text-white shadow-[0_4px_12px_-4px_rgb(0_74_173/0.45)]">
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
                className="bo-chat-chip inline-flex min-h-10 items-center rounded-full px-4 py-2 text-left text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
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
  /** Ask Oasis not configured: the box shows but can't be used, with a greyed-out send arrow. */
  disabled?: boolean;
}) {
  return (
    <form
      className="bo-composer flex items-end gap-2 rounded-[24px] bg-[var(--chat-field)] p-1.5 pl-4 ring-1 ring-[var(--chat-field-ring)]"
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
        className="max-h-32 min-h-10 min-w-0 flex-1 resize-none bg-transparent py-2 text-base text-[var(--chat-ink)] outline-none placeholder:text-[var(--chat-placeholder)] disabled:cursor-not-allowed"
      />
      {disabled ? (
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--chat-field-ring)] text-[var(--chat-placeholder)]"
        >
          <ArrowUp className="size-5" strokeWidth={2.25} />
        </span>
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

/** The chat window before Ask Oasis is configured: visibly not live yet ("Coming soon" in the title bar). */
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
    <div className={CHAT_WINDOW}>
      <ChatHeader
        action={
          <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-white ring-1 ring-white/35">
            <span className="sr-only">{label}: </span>
            {status}
          </span>
        }
      />
      <div className={CHAT_THREAD}>
        <AssistantBubble>
          <p>{message}</p>
        </AssistantBubble>
      </div>
      <div className={CHAT_FOOTER}>
        <Composer
          id={inputId}
          label={label}
          value=""
          onChange={() => {}}
          onSubmit={() => {}}
          busy={false}
          disabled
          placeholder={placeholder}
        />
      </div>
    </div>
  );
}
