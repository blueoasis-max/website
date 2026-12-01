// A stand-in for the Anthropic Messages API, for tests only. The Ask Oasis test
// server points ANTHROPIC_BASE_URL here, so tests never call Anthropic or spend
// money. It streams Server-Sent Events in the Messages API format, choosing a
// reply from keywords in the visitor's last message, and remembers the last
// request so tests can check what the website sent.
//
// Usage: node tests/mock-anthropic.mjs <port>

import { createServer } from "node:http";

const port = Number(process.argv[2] || 3299);
let last = null;

function sse(res, events) {
  res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache" });
  for (const e of events) res.write(`event: ${e.type}\ndata: ${JSON.stringify(e)}\n\n`);
  res.end();
}

function reply(model, blocks, stopReason = "end_turn") {
  const events = [
    {
      type: "message_start",
      message: {
        id: "msg_mock",
        type: "message",
        role: "assistant",
        model,
        content: [],
        stop_reason: null,
        stop_sequence: null,
        usage: { input_tokens: 120, output_tokens: 1, cache_read_input_tokens: 4000, cache_creation_input_tokens: 0 },
      },
    },
  ];
  blocks.forEach((b, index) => {
    if (b.type === "thinking") {
      events.push({ type: "content_block_start", index, content_block: { type: "thinking", thinking: "", signature: "" } });
      events.push({ type: "content_block_delta", index, delta: { type: "signature_delta", signature: "mock-signature" } });
    } else if (b.type === "text") {
      events.push({ type: "content_block_start", index, content_block: { type: "text", text: "" } });
      for (const part of b.text.match(/.{1,12}/gs) ?? []) {
        events.push({ type: "content_block_delta", index, delta: { type: "text_delta", text: part } });
      }
    } else if (b.type === "tool_use") {
      events.push({ type: "content_block_start", index, content_block: { type: "tool_use", id: `toolu_${index}`, name: b.name, input: {} } });
      events.push({ type: "content_block_delta", index, delta: { type: "input_json_delta", partial_json: JSON.stringify(b.input) } });
    } else if (b.type === "fallback") {
      events.push({
        type: "content_block_start",
        index,
        content_block: { type: "fallback", from: { model }, to: { model: "claude-opus-4-8" } },
      });
    }
    events.push({ type: "content_block_stop", index });
  });
  events.push({ type: "message_delta", delta: { stop_reason: stopReason, stop_sequence: null }, usage: { output_tokens: 40 } });
  events.push({ type: "message_stop" });
  return events;
}

const thinking = { type: "thinking" };
const text = (t) => ({ type: "text", text: t });
const tool = (name, input) => ({ type: "tool_use", name, input });

function scenario(question) {
  const q = question.toLowerCase();
  if (q.includes("error-test")) return { status: 500 };
  if (q.includes("refuse-test")) return { blocks: [], stop: "refusal" };
  if (q.includes("fallback-test")) return { blocks: [text("Partial words "), { type: "fallback" }, text("Clean answer.")] };
  if (q.includes("website"))
    return { blocks: [thinking, text("A single-page website starts with Web Design Starter."), tool("show_package", { package_id: "web-starter" })], stop: "tool_use" };
  if (q.includes("whatsapp"))
    return {
      blocks: [
        text("Thanks, Ada. I'll pass this to the team."),
        tool("handoff", { channel: "whatsapp", name: "Ada", contact: "ada@example.com", summary: "Wants AI automation for a salon in Lagos." }),
      ],
      stop: "tool_use",
    };
  if (q.includes("book") || q.includes("call"))
    return { blocks: [text("Happy to set that up."), tool("open_booking", { package_id: null })], stop: "tool_use" };
  if (q.includes("bad-tool"))
    return { blocks: [text("Here you go."), tool("show_package", { package_id: "not-a-package" })], stop: "tool_use" };
  if (q.includes("growth check")) return { blocks: [thinking, text("Let's start. What type of business do you run?")] };
  return { blocks: [thinking, text("Blue Oasis is a Lagos-based strategic digital growth firm.")] };
}

createServer((req, res) => {
  if (req.method === "GET" && req.url === "/health") return res.end("ok");
  if (req.method === "GET" && req.url === "/__last") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(last));
  }
  if (req.method === "POST" && req.url?.startsWith("/v1/messages")) {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => {
      const body = JSON.parse(raw);
      // SDK 1.x sends the API key as a bearer token; older versions used x-api-key.
      const bearer = /^Bearer (.+)$/.exec(req.headers.authorization ?? "")?.[1];
      last = { apiKey: bearer ?? req.headers["x-api-key"] ?? null, beta: req.headers["anthropic-beta"] ?? null, body };
      const lastUser = [...body.messages].reverse().find((m) => m.role === "user");
      const question = typeof lastUser?.content === "string" ? lastUser.content : "";
      const s = scenario(question);
      if (s.status) {
        res.writeHead(s.status, { "Content-Type": "application/json", "x-should-retry": "false" });
        return res.end(JSON.stringify({ type: "error", error: { type: "api_error", message: "Mock failure" } }));
      }
      sse(res, reply(body.model, s.blocks, s.stop));
    });
    return;
  }
  res.writeHead(404).end();
}).listen(port, "127.0.0.1", () => console.log(`Mock Anthropic API on http://127.0.0.1:${port}`));
