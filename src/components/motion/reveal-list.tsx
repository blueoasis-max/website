"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useMotionPreference } from "@/lib/motion";

type Props = {
  className?: string;
  children: ReactNode;
  /** Share of the list that must be on screen before it plays. */
  threshold?: number;
};

/**
 * An ordered list that plays its entrance once, when it scrolls into view.
 * The animation itself is CSS (globals.css, "Reveal lists"), keyed off
 * data-reveal: "armed" hides the items, "shown" plays them in. Without
 * JavaScript, with reduced motion or with animations paused, the attribute is
 * absent and everything simply shows.
 */
export function RevealList({ className, children, threshold = 0.25 }: Props) {
  const ref = useRef<HTMLOListElement>(null);
  const { motionAllowed } = useMotionPreference();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !motionAllowed || shown) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [motionAllowed, shown, threshold]);

  return (
    <ol ref={ref} className={className} data-reveal={motionAllowed ? (shown ? "shown" : "armed") : undefined}>
      {children}
    </ol>
  );
}
