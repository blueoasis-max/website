"use client";

import { useLayoutEffect } from "react";
import { applyMotionAttribute, useMotionPreference } from "@/lib/motion";

type Props = {
  className?: string;
  /** Icon only (label kept for screen readers and as a tooltip). */
  compact?: boolean;
};

export function PauseToggle({ className = "", compact = false }: Props) {
  const { paused, setPaused } = useMotionPreference();
  const label = paused ? "Play animations" : "Pause animations";

  // React's dev-mode remount clears attributes the inline <head> script set on
  // <html>; re-apply from the stored preference. No-op in production.
  useLayoutEffect(() => {
    applyMotionAttribute(paused);
  }, [paused]);

  return (
    <button
      type="button"
      onClick={() => setPaused(!paused)}
      title={compact ? label : undefined}
      className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-brand px-3 text-sm font-semibold ${className}`}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4" fill="currentColor">
        {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" />}
      </svg>
      <span className={compact ? "sr-only" : ""}>{label}</span>
    </button>
  );
}
