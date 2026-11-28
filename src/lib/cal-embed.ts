"use client";

import { CAL_EMBED_SCRIPT, CAL_ORIGIN } from "./public-config";

type CalFn = (...args: unknown[]) => void;
type CalGlobal = CalFn & { ns: Record<string, CalFn>; loaded?: boolean; q?: unknown[] };

declare global {
  interface Window {
    Cal?: CalGlobal;
  }
}

export type CalEventDetail = { type: string; namespace: string; data: Record<string, unknown> };
type Listener = (detail: CalEventDetail) => void;

const listeners = new Map<string, Set<Listener>>();
const initialised = new Set<string>();

/**
 * Cal.com's official embed loader (the snippet from Cal.com → Embed), lightly
 * typed. Calls made before embed.js arrives are queued and replayed. Nothing
 * from Cal.com loads until a calendar is actually shown.
 */
function calGlobal(): CalGlobal {
  if (window.Cal) return window.Cal;
  const push = (target: { q: unknown[] }, args: IArguments | unknown[]) => target.q.push(args);
  const cal = function (this: unknown) {
    // eslint-disable-next-line prefer-rest-params
    const args = arguments;
    const self = window.Cal!;
    if (!self.loaded) {
      self.ns = {};
      self.q = self.q || [];
      const script = document.createElement("script");
      script.src = CAL_EMBED_SCRIPT;
      script.async = true;
      document.head.appendChild(script);
      self.loaded = true;
    }
    if (args[0] === "init") {
      const api = function () {
        // eslint-disable-next-line prefer-rest-params
        push(api as unknown as { q: unknown[] }, arguments);
      } as CalFn & { q?: unknown[] };
      const namespace = args[1];
      api.q = api.q || [];
      if (typeof namespace === "string") {
        self.ns[namespace] = self.ns[namespace] || api;
        push(self.ns[namespace] as unknown as { q: unknown[] }, args);
        push(self as unknown as { q: unknown[] }, ["initNamespace", namespace]);
      } else push(self as unknown as { q: unknown[] }, args);
      return;
    }
    push(self as unknown as { q: unknown[] }, args);
  } as unknown as CalGlobal;
  window.Cal = cal;
  return cal;
}

/** Initialises a Cal.com namespace once and returns its API. */
export function calNamespace(ns: string): CalFn {
  const cal = calGlobal();
  if (!initialised.has(ns)) {
    initialised.add(ns);
    cal("init", ns, { origin: CAL_ORIGIN });
    // One subscription per namespace, fanned out to whichever calendar is mounted.
    cal.ns[ns]("on", {
      action: "*",
      callback: (e: CustomEvent<CalEventDetail>) => listeners.get(ns)?.forEach((fn) => fn(e.detail)),
    });
  }
  return cal.ns[ns];
}

export function onCalEvent(ns: string, fn: Listener) {
  if (!listeners.has(ns)) listeners.set(ns, new Set());
  listeners.get(ns)!.add(fn);
  return () => listeners.get(ns)?.delete(fn);
}
