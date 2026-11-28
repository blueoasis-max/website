import Anthropic from "@anthropic-ai/sdk";
import { after } from "next/server";
import { z } from "zod";
import { askOasisApiKey, askOasisEffort, askOasisModel } from "@/lib/ask-oasis/config";
import { buildSystemPrompt, TOOLS } from "@/lib/ask-oasis/prompt";
import {
  askRequestSchema,
  HANDOFF_CHANNELS,
  type AskAction,
  type AskErrorCode,
  type AskStreamEvent,
} from "@/lib/ask-oasis/protocol";
import { logQuestion } from "@/lib/ask-oasis/question-log";
import { findPackage, PACKAGE_IDS } from "@/lib/packages";

/**
 * Ask Oasis (build document, section 8.2). The browser sends the conversation
 * so far as plain text; this route asks Claude for the next reply and streams
 * it back as newline-delimited JSON (see AskStreamEvent): text as it is
 * written, then any buttons the reply asked for. The API key stays here on the
 * server. Without ANTHROPIC_API_KEY the route answers 503 and the site shows
 * its written answers instead.
 */

const MAX_BODY = 64 * 1024;
// Replies are short; the cap also bounds what one request can cost.
const MAX_TOKENS = 3000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 30;
// Best effort: per server instance. Set a spend limit in the Anthropic Console as the real cap.
const recent = new Map<string, number[]>();

let systemPrompt: string | null = null;
let client: { key: string; sdk: Anthropic } | null = null;

function rateLimited(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > RATE_MAX;
}

function fail(code: AskErrorCode, status: number) {
  return Response.json({ t: "error", v: code } satisfies AskStreamEvent, { status });
}

/** How earlier buttons appear in the history, so the model knows what the visitor saw. */
function actionNote(a: AskAction): string {
  if (a.type === "show_package") return `[Shown: ${findPackage(a.packageId)?.name ?? a.packageId} package card with a booking button]`;
  if (a.type === "open_booking") return "[Shown: booking calendar]";
  return `[Shown: ${a.channel} handoff options]`;
}

const toolInputs = {
  show_package: z.object({ package_id: z.enum(PACKAGE_IDS) }),
  open_booking: z.object({ package_id: z.enum(PACKAGE_IDS).nullable() }),
  handoff: z.object({
    channel: z.enum(HANDOFF_CHANNELS),
    name: z.string().trim().min(1).max(120),
    contact: z.string().trim().min(3).max(160),
    summary: z.string().trim().min(1).max(800),
  }),
};

function toAction(name: string, input: unknown): AskAction | null {
  if (name === "show_package") {
    const r = toolInputs.show_package.safeParse(input);
    return r.success ? { type: "show_package", packageId: r.data.package_id } : null;
  }
  if (name === "open_booking") {
    const r = toolInputs.open_booking.safeParse(input);
    return r.success ? { type: "open_booking", packageId: r.data.package_id } : null;
  }
  if (name === "handoff") {
    const r = toolInputs.handoff.safeParse(input);
    return r.success ? { type: "handoff", ...r.data } : null;
  }
  return null;
}

export async function POST(request: Request) {
  const key = askOasisApiKey();
  if (!key) return fail("not_configured", 503);

  // Only this website's pages may use the assistant.
  const origin = request.headers.get("origin");
  if (origin) {
    let sameHost = false;
    try {
      sameHost = new URL(origin).host === request.headers.get("host");
    } catch {}
    if (!sameHost) return fail("invalid", 403);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY) return fail("invalid", 413);
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return fail("invalid", 400);
  }
  const parsed = askRequestSchema.safeParse(json);
  if (!parsed.success) return fail("invalid", 400);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return fail("rate_limited", 429);

  const { messages: turns, currency, page } = parsed.data;
  const question = turns.at(-1)!.text;
  const turnNumber = turns.filter((m) => m.role === "user").length;
  after(() => logQuestion(question, { page, currency, turn: turnNumber }));

  const messages: Anthropic.Beta.BetaMessageParam[] = turns.map((m) =>
    m.role === "user"
      ? { role: "user", content: m.text }
      : { role: "assistant", content: [m.text.trim(), ...m.actions.map(actionNote)].filter(Boolean).join("\n") || "[No reply]" },
  );
  // Per-visitor details travel as a system message after the question, so the cached instructions stay identical.
  messages.push({
    role: "system",
    content: `Website note (not from the visitor): the visitor's currency is ${currency === "NGN" ? "NGN (Nigerian naira)" : "USD (US dollars)"}, and they are on the ${page} page.`,
  });

  systemPrompt ??= buildSystemPrompt();
  if (client?.key !== key) client = { key, sdk: new Anthropic({ apiKey: key, maxRetries: 1, timeout: 60_000 }) };
  const sdk = client.sdk;
  const model = askOasisModel();
  const effort = askOasisEffort();

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (e: AskStreamEvent) => {
        try {
          controller.enqueue(encoder.encode(`${JSON.stringify(e)}\n`));
        } catch {}
      };
      let sentText = false;
      try {
        const stream = sdk.beta.messages.stream(
          {
            model,
            max_tokens: MAX_TOKENS,
            // If a safety classifier declines, Anthropic re-runs the request on its recommended fallback model.
            betas: ["server-side-fallback-2026-07-01"],
            fallbacks: "default",
            output_config: { effort },
            system: [{ type: "text", text: systemPrompt!, cache_control: { type: "ephemeral" } }],
            tools: TOOLS,
            messages,
          },
          { signal: request.signal },
        );

        for await (const event of stream) {
          if (event.type === "content_block_start" && event.content_block.type === "fallback") {
            // The first model stopped part-way; its partial text is discarded.
            send({ t: "reset" });
            sentText = false;
          } else if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            send({ t: "text", v: event.delta.text });
            sentText = true;
          }
        }

        const message = await stream.finalMessage();
        const u = message.usage;
        console.info(
          `Ask Oasis: ${message.model}, stop ${message.stop_reason}, tokens in ${u.input_tokens} + cache read ${u.cache_read_input_tokens ?? 0} + cache write ${u.cache_creation_input_tokens ?? 0}, out ${u.output_tokens}`,
        );

        if (message.stop_reason === "refusal") {
          send({ t: "reset" });
          send({ t: "error", v: "refused" });
          return;
        }
        const truncated = message.stop_reason === "max_tokens";
        if (!truncated) {
          // Only blocks after the last fallback boundary come from the model that finished the reply.
          const lastFallback = message.content.findLastIndex((b) => b.type === "fallback");
          for (const block of message.content.slice(lastFallback + 1)) {
            if (block.type !== "tool_use") continue;
            const action = toAction(block.name, block.input);
            if (action) send({ t: "action", v: action });
            else console.warn(`Ask Oasis: ignored invalid ${block.name} input.`);
          }
        }
        send({ t: "done", truncated });
      } catch (err) {
        if (request.signal.aborted) return;
        if (err instanceof Anthropic.APIError) {
          console.error(`Ask Oasis: Anthropic API error ${err.status ?? "(no status)"}: ${err.message.slice(0, 200)}`);
          send({ t: "error", v: err.status === 429 ? "rate_limited" : "unavailable" });
        } else if (sentText) {
          // A malformed button request or a dropped connection after the text: keep the reply, skip the button.
          console.error("Ask Oasis: stream ended early:", err instanceof Error ? err.message : err);
          send({ t: "done" });
        } else {
          console.error("Ask Oasis: request failed:", err instanceof Error ? err.message : err);
          send({ t: "error", v: "unavailable" });
        }
      } finally {
        try {
          controller.close();
        } catch {}
      }
    },
  });

  return new Response(body, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
