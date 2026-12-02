"use client";

import { ArrowUp } from "lucide-react";
import type { ReactNode, RefObject } from "react";
import { RingIcon } from "@/components/brand/logo";
import { ASK_OASIS, type AskChip } from "@/content/ask-oasis";
import { LIMITS } from "@/lib/ask-oasis/protocol";
import { AssistantReply } from "./assistant-reply";
import type { ChatMessage } from "./ask-oasis-provider";

/**
 * The chat building blocks shared by the inline Ask Oasis window (Home, Pricing)
 * and the chat panel. Built on the founders' "ai chat 2.md" (founders, 2 December 2026):
 * a dark charcoal chat with soft glass pill chips, and its message box (a label chip,
 * the text area, a bottom bar of chips and a round send button) inside a slow
 * travelling "border beam" in button.md's colours. The component's "Agent" and "Auto"
 * menus have no job here, so the bottom bar holds real actions instead. Dark in every
 * theme; colours and the beam in globals.css (.bo-chat, .bo-beam).
 */

/** The dark window round the inline chat (Home, Pricing). */
export const CHAT_WINDOW =
  "bo-chat overflow-hidden rounded-[28px] bg-[var(--chat-stage)] text-left text-[var(--chat-ink)] shadow-[0_30px_70px_-30px_rgb(0_0_0/0.6),inset_0_0_0_1px_var(--chat-edge)]";

/** The conversation area. */
export const CHAT_THREAD = "px-4 py-5 sm:px-5";

/** The message box area. */
export const CHAT_FOOTER = "px-2.5 pb-2.5 sm:px-3 sm:pb-3";

/** The glass pill from the component (rounded, a faint white fill and edge). */
export const CHAT_CHIP = "bo-chat-chip rounded-full text-xs font-medium text-[var(--chat-chip-ink)]";

export function AssistantAvatar({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`bo-chat-chip grid size-8 shrink-0 place-items-center rounded-full text-[var(--chat-chip-ink)] ${className}`}
    >
      <RingIcon title={null} className="size-4" />
    </span>
  );
}

/** The chat panel's title row: avatar, name, "AI assistant", and actions. */
export function ChatHeader({ titleId, action, as: Title = "p" }: { titleId?: string; action?: ReactNode; as?: "p" | "h2" }) {
  return (
    <div className="flex items-center gap-3 border-b border-[var(--chat-edge)] px-4 py-3">
      <AssistantAvatar className="size-9" />
      <div className="min-w-0 flex-1">
        <Title id={titleId} className="font-heading text-base leading-tight font-semibold text-white">
          {ASK_OASIS.name}
        </Title>
        <p className="text-xs text-[var(--chat-muted)]">{ASK_OASIS.aiLabel}</p>
      </div>
      {action ? <div className="flex shrink-0 items-center gap-1.5">{action}</div> : null}
    </div>
  );
}

/** A message from the assistant, on the left with the avatar. */
export function AssistantBubble({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex items-end gap-2 ${className}`}>
      <AssistantAvatar />
      <div className="bo-chat-bubble min-w-0 max-w-[85%] rounded-[20px] rounded-bl-md px-4 py-2.5 text-sm leading-relaxed">
        {children}
      </div>
    </div>
  );
}

/** A message from the visitor, on the right. */
export function VisitorBubble({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[85%] rounded-[20px] rounded-br-md bg-[var(--chat-me)] px-4 py-2.5 text-sm leading-relaxed text-white">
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
                className={`${CHAT_CHIP} inline-flex min-h-9 items-center px-3.5 py-1.5 text-left text-[13px] disabled:cursor-not-allowed disabled:opacity-60`}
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

/**
 * The message box, after the component: a label chip, the text area, then a bottom
 * bar with optional actions on the left and the round send button on the right, all
 * inside the travelling border beam. Enter sends; Shift+Enter adds a line.
 */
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
  tools,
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
  /** Chips on the left of the bottom bar. */
  tools?: ReactNode;
}) {
  const ready = !disabled && !busy && value.trim().length > 0;
  return (
    <div className="bo-beam">
      <span aria-hidden="true" className="bo-beam-glow">
        <span className="bo-beam-ring" />
      </span>
      <span aria-hidden="true" className="bo-beam-ring" />
      <form
        className="bo-composer bo-chat-input relative flex min-h-[8.5rem] flex-col rounded-[20px] px-2 pt-2 pb-2"
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit(value);
        }}
      >
        <span aria-hidden="true" className={`${CHAT_CHIP} inline-flex h-6 w-fit items-center gap-1.5 px-2`}>
          <RingIcon title={null} className="size-3.5" />
          {ASK_OASIS.name} · {ASK_OASIS.aiLabel}
        </span>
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
          className="max-h-32 min-h-11 w-full resize-none bg-transparent px-1.5 pt-3 pb-1 text-[15px] leading-6 text-[var(--chat-ink)] outline-none placeholder:text-[var(--chat-placeholder)] disabled:cursor-not-allowed"
        />
        <div className="mt-auto flex items-center gap-2 pt-2">
          {tools}
          {disabled ? (
            <span aria-hidden="true" className={`${CHAT_CHIP} ml-auto grid size-9 place-items-center opacity-60`}>
              <ArrowUp className="size-4" strokeWidth={2} />
            </span>
          ) : (
            <button
              type="submit"
              disabled={!ready}
              data-ready={ready || undefined}
              className={`${CHAT_CHIP} bo-chat-send ml-auto grid size-9 place-items-center disabled:cursor-not-allowed`}
            >
              <ArrowUp aria-hidden="true" className="size-4" strokeWidth={2.25} />
              <span className="sr-only">{busy ? ASK_OASIS.sending : ASK_OASIS.send}</span>
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

/** The chat window before Ask Oasis is configured: visibly not live yet ("Coming soon" in the bottom bar). */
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
          tools={
            <span className={`${CHAT_CHIP} inline-flex h-7 items-center px-3`}>
              <span className="sr-only">{label}: </span>
              {status}
            </span>
          }
        />
      </div>
    </div>
  );
}
