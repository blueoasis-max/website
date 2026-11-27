"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { HeroImage } from "@/content/hero-images";

/*
 * Two rails of cards travel from a vanishing point toward the viewer.
 * Perspective does most of the work: as a card's z grows it gets bigger and
 * its screen x sweeps outward by the same factor.
 *
 * - Depth is authored as apparent size (each card a constant ratio bigger than
 *   the one behind), so neighbouring cards stay overlapped at both ends.
 * - The rails open early and then hold (`fan` > 1), giving one bend instead of
 *   a straight cone.
 * - A card is born slightly across the axis, so the centre is always covered
 *   and new cards need no fade-in.
 *
 * All lengths are `cqw` (percent of the corridor's width), so the shape keeps
 * its proportions at any size. Lowering `cards` or raising `exitHeight` opens
 * visible gaps near the frame edge.
 */
const PATH = {
  perspective: 30,
  cardWidth: 18,
  cardHeight: 25,
  cardRadius: 0.6,
  birthHeight: 2.6,
  exitHeight: 46,
  railBirth: -11,
  railExit: 44,
  fan: 3.3,
  turnBirth: 6,
  turnExit: 28,
  stops: 24,
};

function keyframes(dir: 1 | -1, name: string) {
  const p = PATH;
  const steps: string[] = [];
  for (let s = 0; s <= p.stops; s++) {
    const u = s / p.stops;
    const scale = (p.birthHeight / p.cardHeight) * Math.pow(p.exitHeight / p.birthHeight, u);
    const z = p.perspective * (1 - 1 / scale);
    const rail = p.railExit - (p.railExit - p.railBirth) * Math.pow(1 - u, p.fan);
    const turn = p.turnBirth + (p.turnExit - p.turnBirth) * u;
    steps.push(
      `${(u * 100).toFixed(2)}%{transform:translate3d(${(dir * rail).toFixed(2)}cqw,0,${z.toFixed(2)}cqw) rotateY(${(-dir * turn).toFixed(2)}deg)}`,
    );
  }
  return `@keyframes ${name}{${steps.join("")}}`;
}

const RAILS = ["bo-rail-r", "bo-rail-l"] as const;

function subscribeHeroSet(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-hero-set"] });
  return () => mo.disconnect();
}

const readHeroSet = () => document.documentElement.dataset.heroSet ?? "day";
const CORRIDOR_CSS = keyframes(1, RAILS[0]) + keyframes(-1, RAILS[1]);

type Props = {
  /** One image sequence per set; only the set matching `data-hero-set` on <html> is rendered. */
  sets: Record<string, HeroImage[]>;
  /** Cards per rail. @default 9 */
  cards?: number;
  /** Seconds for one card to travel the corridor. @default 34 */
  speed?: number;
  /** Rendered at the vanishing point, above the cards. */
  source?: ReactNode;
  className?: string;
};

/**
 * Decorative (aria-hidden). The vertical position of the vanishing point comes
 * from the `--axis` CSS variable on this element or an ancestor (default 55%).
 * Animation pauses when off-screen, when the visitor pauses animations, and
 * freezes as a still composition under prefers-reduced-motion.
 */
export function ImageCorridor({ sets, cards = 9, speed = 34, source, className = "" }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const activeSet = useSyncExternalStore(subscribeHeroSet, readHeroSet, () => null);
  const [ready, setReady] = useState(false);

  // Cards mount once the browser is idle after hydration, so the headline, text
  // and buttons paint and become interactive first. Only the set on show is
  // rendered (the theme picks it on <html data-hero-set>).
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    const id = idle(() => setReady(true), { timeout: 1500 });
    return () => cancel(id);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      el.dataset.inview = entry.isIntersecting ? "true" : "false";
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const shown = ready && activeSet && sets[activeSet] ? { [activeSet]: sets[activeSet] } : {};
  const p = PATH;
  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={`bo-corridor pointer-events-none relative overflow-hidden [container-type:inline-size] ${className}`}
    >
      <style>{CORRIDOR_CSS}</style>
      <div
        className="absolute inset-0"
        style={{ perspective: `${p.perspective}cqw`, perspectiveOrigin: "50% var(--axis, 55%)" }}
      >
        {Object.entries(shown).map(([setName, images]) => (
        <div key={setName} data-set={setName} className="bo-corridor-set absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
          {RAILS.map((rail) =>
            Array.from({ length: cards }, (_, i) => {
              const img = images.length ? images[i % images.length] : null;
              return (
                <div
                  key={`${rail}-${i}`}
                  className="bo-corridor-card absolute overflow-hidden bg-[rgb(var(--hero-deep))]"
                  style={{
                    left: "50%",
                    top: "var(--axis, 55%)",
                    width: `${p.cardWidth}cqw`,
                    height: `${p.cardHeight}cqw`,
                    marginLeft: `${-p.cardWidth / 2}cqw`,
                    marginTop: `${-p.cardHeight / 2}cqw`,
                    borderRadius: `${p.cardRadius}cqw`,
                    animationName: rail,
                    animationDuration: `${speed}s`,
                    animationTimingFunction: "linear",
                    animationIterationCount: "infinite",
                    animationDelay: `${-(i * speed) / cards}s`,
                    backfaceVisibility: "hidden",
                  }}
                >
                  {img ? (
                    <Image
                      src={img.src}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 45vw, 34vw"
                      draggable={false}
                      className="object-cover"
                    />
                  ) : null}
                  <span className="absolute inset-0 bg-[rgb(var(--hero-base)/0.14)] ring-1 ring-white/15 ring-inset" />
                </div>
              );
            }),
          )}
        </div>
        ))}
      </div>
      {source ? (
        <div className="absolute left-1/2 top-[var(--axis,55%)] -translate-x-1/2 -translate-y-1/2">{source}</div>
      ) : null}
    </div>
  );
}
