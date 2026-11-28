"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { track } from "@/lib/analytics";
import {
  GROWTH_CHECK_PROMPT,
  LIMITS,
  type AskAction,
  type AskErrorCode,
  type AskRequest,
  type AskStreamEvent,
} from "@/lib/ask-oasis/protocol";

/**
 * One Ask Oasis conversation per visit, shared by the ask bars, the chat panel
 * and the "?" prompts (build document, section 8.2). It lives in
 * sessionStorage, so it survives page changes and ends when the tab closes.
 */

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  actions: AskAction[];
  /** Where the visitor asked (e.g. "hero", "pricing", "chat"), for showing the answer in the right place. */
  source?: string;
  status: "streaming" | "done" | "error";
  error?: AskErrorCode;
  truncated?: boolean;
  /** A reply written by the site itself rather than the assistant. */
  notice?: "turn_limit";
};

type SendOptions = { source: string; openPanel?: boolean };

type AskOasisContextValue = {
  enabled: boolean;
  messages: ChatMessage[];
  busy: boolean;
  /** Text of the most recently finished reply, for screen-reader announcements. */
  announcement: string;
  send: (text: string, options: SendOptions) => void;
  panelOpen: boolean;
  openPanel: (source: string) => void;
  closePanel: () => void;
  reset: () => void;
};

const STORAGE_KEY = "bo:ask-oasis";
const AskOasisContext = createContext<AskOasisContextValue | null>(null);

export function useAskOasis() {
  const ctx = useContext(AskOasisContext);
  if (!ctx) throw new Error("useAskOasis must be used inside <AskOasisProvider>");
  return ctx;
}

const newId = () => Math.random().toString(36).slice(2, 10);

function load(): ChatMessage[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    const list = raw ? (JSON.parse(raw) as ChatMessage[]) : [];
    return Array.isArray(list) ? list.filter((m) => m.status === "done") : [];
  } catch {
    return [];
  }
}

function save(messages: ChatMessage[]) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.filter((m) => m.status === "done")));
  } catch {}
}

/** The history the server needs: finished question-and-answer pairs only. */
function historyFor(messages: ChatMessage[]): AskRequest["messages"] {
  const out: AskRequest["messages"] = [];
  for (let i = 0; i + 1 < messages.length; i++) {
    const q = messages[i];
    const a = messages[i + 1];
    if (q.role === "user" && a.role === "assistant" && a.status === "done") {
      out.push({ role: "user", text: q.text }, { role: "assistant", text: a.text, actions: a.actions });
      i++;
    }
  }
  return out;
}

// The conversation itself: a tiny store outside React, restored from sessionStorage on first read.
const EMPTY: ChatMessage[] = [];
let conversation: ChatMessage[] | null = null;
const listeners = new Set<() => void>();

function readConversation(): ChatMessage[] {
  conversation ??= load();
  return conversation;
}

function writeConversation(next: ChatMessage[]) {
  conversation = next;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function currentCurrency(): "NGN" | "USD" {
  return document.documentElement.dataset.currency === "NGN" ? "NGN" : "USD";
}

export function AskOasisProvider({ enabled, children }: { enabled: boolean; children: ReactNode }) {
  const stored = useSyncExternalStore(subscribe, readConversation, () => EMPTY);
  const messages = enabled ? stored : EMPTY;
  const [panelOpen, setPanelOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const abortRef = useRef<AbortController | null>(null);
  const opened = useRef(false);
  const growthDone = useRef(false);

  const commit = useCallback((next: ChatMessage[]) => writeConversation(next), []);

  const patch = useCallback(
    (id: string, change: (m: ChatMessage) => ChatMessage) => {
      commit(readConversation().map((m) => (m.id === id ? change(m) : m)));
    },
    [commit],
  );

  const openPanel = useCallback((source: string) => {
    setPanelOpen(true);
    if (!opened.current) {
      opened.current = true;
      track("ask_oasis_opened", { source });
    }
  }, []);

  const send = useCallback(
    (raw: string, { source, openPanel: open }: SendOptions) => {
      const text = raw.trim().slice(0, LIMITS.questionChars);
      const current = readConversation();
      if (!enabled || !text || current.some((m) => m.status === "streaming")) return;
      if (open) openPanel(source);

      const question: ChatMessage = { id: newId(), role: "user", text, actions: [], source, status: "done" };
      const reply: ChatMessage = { id: newId(), role: "assistant", text: "", actions: [], source, status: "streaming" };
      const history = historyFor(current);

      if (history.length / 2 >= LIMITS.turns) {
        commit([
          ...current,
          question,
          { ...reply, status: "done", notice: "turn_limit", actions: [{ type: "open_booking", packageId: null }] },
        ]);
        return;
      }

      commit([...current, question, reply]);
      track("ask_oasis_question", { source });

      const controller = new AbortController();
      abortRef.current = controller;

      const finish = (change: Partial<ChatMessage>) => {
        patch(reply.id, (m) => ({ ...m, ...change }));
        const done = readConversation().find((m) => m.id === reply.id);
        save(readConversation());
        if (done?.status === "done" && done.text) setAnnouncement(`Ask Oasis: ${done.text}`);
      };

      (async () => {
        try {
          const body: AskRequest = {
            messages: [...history, { role: "user", text }],
            currency: currentCurrency(),
            page: window.location.pathname,
          };
          const res = await fetch("/api/ask-oasis", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
            signal: controller.signal,
          });
          if (!res.ok || !res.body) {
            const err = (await res.json().catch(() => null)) as AskStreamEvent | null;
            finish({ status: "error", error: err?.t === "error" ? err.v : "unavailable" });
            return;
          }
          const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
          let buffer = "";
          let ended = false;
          while (!ended) {
            const { value, done } = await reader.read();
            if (done) break;
            buffer += value;
            let nl: number;
            while ((nl = buffer.indexOf("\n")) >= 0) {
              const line = buffer.slice(0, nl).trim();
              buffer = buffer.slice(nl + 1);
              if (!line) continue;
              let event: AskStreamEvent;
              try {
                event = JSON.parse(line) as AskStreamEvent;
              } catch {
                continue;
              }
              if (event.t === "text") patch(reply.id, (m) => ({ ...m, text: m.text + event.v }));
              else if (event.t === "reset") patch(reply.id, (m) => ({ ...m, text: "", actions: [] }));
              else if (event.t === "action") {
                patch(reply.id, (m) => ({ ...m, actions: [...m.actions, event.v] }));
                if (event.v.type === "handoff") track("ask_oasis_handoff", { channel: event.v.channel });
                if (event.v.type === "show_package" && !growthDone.current) {
                  const inGrowthCheck = readConversation().some((m) => m.role === "user" && m.text === GROWTH_CHECK_PROMPT);
                  if (inGrowthCheck) {
                    growthDone.current = true;
                    track("growth_check_completed", { package: event.v.packageId });
                  }
                }
              } else if (event.t === "done") {
                finish({ status: "done", truncated: event.truncated });
                ended = true;
              } else if (event.t === "error") {
                finish({ status: "error", error: event.v });
                ended = true;
              }
            }
          }
          if (!ended) {
            const m = readConversation().find((x) => x.id === reply.id);
            finish(m?.text ? { status: "done" } : { status: "error", error: "unavailable" });
          }
        } catch {
          if (!controller.signal.aborted) finish({ status: "error", error: "unavailable" });
        } finally {
          if (abortRef.current === controller) abortRef.current = null;
        }
      })();
    },
    [enabled, commit, patch, openPanel],
  );

  const reset = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    growthDone.current = false;
    commit([]);
    save([]);
  }, [commit]);

  const closePanel = useCallback(() => setPanelOpen(false), []);

  // Leaving the page doesn't end the conversation, but a half-written reply is dropped.
  useEffect(() => () => abortRef.current?.abort(), []);

  const value = useMemo<AskOasisContextValue>(
    () => ({
      enabled,
      messages,
      busy: messages.some((m) => m.status === "streaming"),
      announcement,
      send,
      panelOpen,
      openPanel,
      closePanel,
      reset,
    }),
    [enabled, messages, announcement, send, panelOpen, openPanel, closePanel, reset],
  );

  return <AskOasisContext.Provider value={value}>{children}</AskOasisContext.Provider>;
}
