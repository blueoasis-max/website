"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useMotionPreference } from "@/lib/motion";

type Phase = "idle" | "covering" | "clearing";

const COVER_MS = 380;
const CLEAR_MS = 450;
const MAX_WAIT_MS = 4000;

/** Same-site page links that should get the ripple (not anchors, new tabs, downloads or opted-out buttons). */
function rippleTarget(e: MouseEvent): { href: string; x: number; y: number } | null {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const a = (e.target as Element | null)?.closest?.("a");
  if (!a || a.hasAttribute("download") || a.dataset.noRipple !== undefined) return null;
  if (a.target && a.target !== "_self") return null;
  const url = new URL(a.href, window.location.href);
  if (url.origin !== window.location.origin) return null;
  if (url.pathname === window.location.pathname) return null; // same page, including #anchors
  return { href: url.pathname + url.search + url.hash, x: e.clientX, y: e.clientY };
}

/**
 * Ripple page transition (build document, section 6, motion moment 3): a
 * single Oasis Blue circle grows from the clicked link, the next page loads
 * beneath it, then it clears. Off for reduced motion and paused animations
 * (pages change instantly); browser back/forward is never delayed.
 */
export function RippleTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const { motionAllowed } = useMotionPreference();
  const [phase, setPhase] = useState<Phase>("idle");
  const [origin, setOrigin] = useState({ x: 0, y: 0, r: 0 });
  const flow = useRef({ busy: false, covered: false, arrived: false, from: "" });
  const timers = useRef<number[]>([]);

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  const clear = useCallback(() => {
    if (!flow.current.busy) return;
    flow.current.busy = false;
    setPhase("clearing");
    later(() => setPhase("idle"), CLEAR_MS);
  }, [later]);

  useEffect(() => {
    if (!motionAllowed) return;
    const onClick = (e: MouseEvent) => {
      const t = rippleTarget(e);
      if (!t || flow.current.busy) return;
      e.preventDefault();
      const r = Math.hypot(Math.max(t.x, window.innerWidth - t.x), Math.max(t.y, window.innerHeight - t.y));
      flow.current = { busy: true, covered: false, arrived: false, from: window.location.pathname };
      setOrigin({ x: t.x, y: t.y, r });
      setPhase("covering");
      router.push(t.href);
      later(() => {
        flow.current.covered = true;
        if (flow.current.arrived) clear();
      }, COVER_MS);
      later(clear, MAX_WAIT_MS);
    };
    // Capture phase, so this runs before next/link handles the click (Link skips
    // its own navigation when the default is already prevented). Buttons with
    // their own behaviour, like the booking buttons, opt out with data-no-ripple.
    window.addEventListener("click", onClick, { capture: true });
    return () => window.removeEventListener("click", onClick, { capture: true });
  }, [motionAllowed, router, later, clear]);

  useEffect(() => {
    if (!flow.current.busy || pathname === flow.current.from) return;
    flow.current.arrived = true;
    if (flow.current.covered) later(clear, 0);
  }, [pathname, later, clear]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  if (phase === "idle") return null;
  const size = origin.r * 2;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] overflow-hidden">
      <div
        className={`bo-ripple absolute rounded-full bg-[rgb(var(--hero-base))] ${phase === "clearing" ? "bo-ripple-clear" : ""}`}
        style={{ left: origin.x - origin.r, top: origin.y - origin.r, width: size, height: size }}
      />
    </div>
  );
}
