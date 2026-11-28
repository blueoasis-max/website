import { z } from "zod";
import { PACKAGE_IDS } from "@/lib/packages";

/**
 * What the browser and /api/ask-oasis send each other. Shared by both sides;
 * the server validates every request against `askRequestSchema`.
 */

export const LIMITS = {
  /** Longest message a visitor can send. */
  questionChars: 600,
  /** Visitor messages per conversation (one conversation per visit). */
  turns: 20,
  /** Longest assistant reply kept in the history sent back. */
  replyChars: 3000,
} as const;

export const HANDOFF_CHANNELS = ["whatsapp", "sms", "email"] as const;
export type HandoffChannel = (typeof HANDOFF_CHANNELS)[number];

/** A button the assistant shows under its reply. */
export type AskAction =
  | { type: "show_package"; packageId: string }
  | { type: "open_booking"; packageId: string | null }
  | { type: "handoff"; channel: HandoffChannel; name: string; contact: string; summary: string };

const actionSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("show_package"), packageId: z.enum(PACKAGE_IDS) }),
  z.object({ type: z.literal("open_booking"), packageId: z.enum(PACKAGE_IDS).nullable() }),
  z.object({
    type: z.literal("handoff"),
    channel: z.enum(HANDOFF_CHANNELS),
    name: z.string().max(120),
    contact: z.string().max(160),
    summary: z.string().max(800),
  }),
]);

const userTurn = z.object({ role: z.literal("user"), text: z.string().trim().min(1).max(LIMITS.questionChars) });
const assistantTurn = z.object({
  role: z.literal("assistant"),
  text: z.string().max(LIMITS.replyChars),
  actions: z.array(actionSchema).max(4).default([]),
});

export const askRequestSchema = z
  .object({
    messages: z
      .array(z.discriminatedUnion("role", [userTurn, assistantTurn]))
      .min(1)
      .max(LIMITS.turns * 2),
    currency: z.enum(["NGN", "USD"]),
    /** The page the visitor is on, e.g. "/pricing". */
    page: z.string().regex(/^\/[a-z0-9\-/]{0,60}$/).catch("/"),
  })
  .refine(
    (r) => r.messages.every((m, i) => m.role === (i % 2 === 0 ? "user" : "assistant")),
    "Messages must alternate, starting with the visitor.",
  )
  .refine((r) => r.messages.at(-1)?.role === "user", "The last message must be the visitor's.");

export type AskRequest = z.input<typeof askRequestSchema>;
export type AskTurn = AskRequest["messages"][number];

/** Why a reply couldn't be given; the browser shows a matching message. */
export type AskErrorCode = "not_configured" | "rate_limited" | "invalid" | "refused" | "unavailable";

/** One line of the newline-delimited JSON stream the route sends back. */
export type AskStreamEvent =
  | { t: "text"; v: string }
  /** Discard the text so far (the model stopped part-way and another took over). */
  | { t: "reset" }
  | { t: "action"; v: AskAction }
  | { t: "done"; truncated?: boolean }
  | { t: "error"; v: AskErrorCode };

/** Chip and prompt text that starts the guided Growth check. */
export const GROWTH_CHECK_PROMPT = "Not sure which package? Take the 60-second Growth check";
