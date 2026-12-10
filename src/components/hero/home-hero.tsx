"use client";

import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { memo, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { BookCallButton } from "@/components/booking/book-call-button";
import { RingIcon } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { HOME_HERO } from "@/content/home";
import type { HeroImageSets } from "@/content/hero-images";
import { useMotionPreference } from "@/lib/motion";
import { useResolvedTheme } from "@/lib/use-theme";

/**
 * The Home hero (build document, section 6, moment 1), built from the
 * founders' "hero - 1.md" (scroll-morph hero), kept to its layout and timing.
 * Photo cards scatter in, line up and close into a circle around a short line,
 * then, as the visitor scrolls, open into an arc along the bottom while the
 * headline, supporting line and buttons fade in above it.
 *
 * Changes from the original, each for usability or honesty:
 * - Scrolling drives the morph through a sticky section, not by capturing the
 *   wheel, so the page never gets stuck and keyboard, scrollbar and touch
 *   scrolling all work.
 * - The cards use Blue Oasis's own hero photos (day or night set) instead of
 *   stock images, and their backs show the ring O instead of "View Details"
 *   (the cards don't link anywhere).
 * - With reduced motion or Pause, the finished arc is shown still.
 * - Brand colours (build document, section 5) following the site theme: the page
 *   ground (white by day, Deep Navy at night) with a faint glow in the heading
 *   colour (Oasis Blue water by day, white moonlight at night).
 * - The layout is measured so nothing overlaps (founders, 28 November 2026):
 *   the opening line is sized to fit inside the ring, "Scroll to explore" sits
 *   below it, and the arc is placed under the headline and buttons (with
 *   smaller cards on short screens).
 * - A ripple as the cards close into the ring (founders, 28 November 2026): two
 *   rings of water spread out from it, once.
 * - A ripple ending (founders, 28 November 2026; the brand idea "The ripple"):
 *   over the last stretch of scrolling the cards sink into rings of water that
 *   spread from the arc, and the glow fades into the page colour, so the hero
 *   flows into the next section without an edge.
 */

export type AnimationPhase = "scatter" | "line" | "circle" | "bottom-strip";

type Target = { x: number; y: number; rotation: number; scale: number; opacity: number };

const IMG_WIDTH = 60;
const IMG_HEIGHT = 85;
const TOTAL_IMAGES = 20;
/** Virtual scroll range: the original component's 3000, plus 600 for the ripple ending. */
const MAX_SCROLL = 3600;
const SHUFFLE_END = 3000;
/** Page scroll (px) that plays the whole virtual range (2000 px per 3000, as before). */
const TRACK = 2400;
/** The ripple rings: when each starts within the ending (0–1). */
const RINGS = [0, 0.2, 0.4];

const lerp = (start: number, end: number, t: number) => start * (1 - t) + end * t;
const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);
/** Rounded so the server and the browser write the same transform (no hydration mismatch). */
const round1 = (v: number) => Math.round(v * 10) / 10;

/** Hero glow over the page ground, rising from the bottom edge in the heading colour. */
const HERO_GLOW: CSSProperties = {
  background: "radial-gradient(130% 70% at 50% 100%, color-mix(in srgb, var(--color-heading) 10%, transparent), transparent 70%)",
};

/** When the cards close into the ring, two rings of water spread out from it, once. */
function RingRipple({ size }: { size: number }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {[0.9, 1.4].map((delay) => (
        <motion.div
          key={delay}
          className="absolute rounded-full border-[1.5px] border-heading"
          style={{ width: size, height: size }}
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 2.1, opacity: [0, 0.5, 0] }}
          transition={{ delay, duration: 2.4, ease: [0.22, 1, 0.36, 1], opacity: { delay, duration: 2.4, times: [0, 0.08, 1] } }}
        />
      ))}
    </div>
  );
}

/** One ripple ring: grows from the arc and fades as the ending plays. */
function Ripple({
  progress,
  delay,
  x,
  y,
  width,
  height,
}: {
  progress: MotionValue<number>;
  delay: number;
  x: number;
  y: number;
  width: number;
  height: number;
}) {
  const p = useTransform(progress, [delay, delay + 0.6], [0, 1], { clamp: true });
  const scale = useTransform(p, [0, 1], [0.04, 1]);
  const opacity = useTransform(p, [0, 0.02, 1], [0, 0.55, 0]);
  return (
    <motion.div
      className="absolute rounded-[50%] border-[1.5px] border-heading"
      style={{ left: x, top: y, width, height, x: "-50%", y: "-50%", scale, opacity }}
    />
  );
}

/**
 * One photo card. Its position is a plain CSS transform, so the browser moves it on the
 * compositor (Blue Oasis, for speed on phones; the original animated each card in
 * JavaScript). During the intro the cards glide between scatter, line and circle on a
 * CSS transition with a little overshoot, like the original spring; once the visitor
 * scrolls, they follow the scroll-smoothed arc directly. Hovering flips a card to its
 * ring-O back.
 */
const FlipCard = memo(function FlipCard({
  src,
  x,
  y,
  rotation,
  scale,
  opacity,
  mode,
}: {
  src: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  opacity: number;
  /** glide: intro transitions; follow: tracks the scroll; still: no motion at all. */
  mode: "glide" | "follow" | "still";
}) {
  return (
    <div
      className="group absolute"
      style={{
        width: IMG_WIDTH,
        height: IMG_HEIGHT,
        transformStyle: "preserve-3d",
        perspective: "1000px",
        transform: `translate3d(${round1(x)}px, ${round1(y)}px, 0) rotate(${round1(rotation)}deg) scale(${Math.round(scale * 1000) / 1000})`,
        opacity,
        transition:
          mode === "glide"
            ? "transform 1.7s cubic-bezier(0.22, 1.25, 0.36, 1), opacity 1s ease"
            : mode === "follow"
              ? "opacity 0.4s ease"
              : "none",
      }}
    >
      <div
        className={`relative h-full w-full ${mode === "still" ? "" : "transition-transform duration-[600ms] ease-[cubic-bezier(0.34,1.4,0.64,1)] group-hover:[transform:rotateY(180deg)]"}`}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front face */}
        <div className="absolute inset-0 h-full w-full overflow-hidden rounded-xl bg-gray-200 shadow-lg" style={{ backfaceVisibility: "hidden" }}>
          <Image src={src} alt="" width={216} height={306} sizes="216px" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-transparent" />
        </div>
        {/* Back face */}
        <div
          className="absolute inset-0 flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-navy p-4 shadow-lg"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <RingIcon title={null} className="w-5 text-[#6FA8FF]" />
        </div>
      </div>
    </div>
  );
});

type Props = {
  images: HeroImageSets;
};

export function HomeHero({ images }: Props) {
  const { motionAllowed } = useMotionPreference();
  const still = !motionAllowed;
  const theme = useResolvedTheme();
  const set = theme?.family === "dark" ? images.night : images.day;
  const srcs = useMemo(() => Array.from({ length: TOTAL_IMAGES }, (_, i) => set[i % set.length].src), [set]);

  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [introPhase, setIntroPhase] = useState<AnimationPhase>("scatter");
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0, visible: 0 });
  /** Bottom edge of the headline, line and buttons, measured from the top of the stage. */
  const [contentBottom, setContentBottom] = useState(0);

  // The sticky stage sits below the site header.
  useEffect(() => {
    const section = sectionRef.current;
    const header = document.querySelector("header");
    if (!section || !header) return;
    const update = () => section.style.setProperty("--hdr", `${header.offsetHeight}px`);
    const ro = new ResizeObserver(update);
    ro.observe(header);
    update();
    return () => ro.disconnect();
  }, []);

  // --- Stage size, and where the arc content ends ---
  useEffect(() => {
    const el = containerRef.current;
    const content = contentRef.current;
    if (!el || !content) return;
    const measure = () => {
      const header = parseFloat(sectionRef.current?.style.getPropertyValue("--hdr") || "0") || 0;
      // The phone "Book a call" bar covers the bottom of the screen.
      const bar = document.querySelector<HTMLElement>(".bo-book-bar");
      const covered = bar && bar.offsetParent !== null ? bar.offsetHeight : 0;
      setContainerSize({
        width: el.clientWidth,
        height: el.clientHeight,
        visible: Math.min(el.clientHeight, window.innerHeight - header - covered),
      });
      // offsetTop/offsetHeight ignore the fade-in transform.
      setContentBottom(content.offsetTop + content.offsetHeight);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    observer.observe(content);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // --- Virtual scroll, driven by how far the page has scrolled through the section ---
  const virtualScroll = useMotionValue(0);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (still) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const top = section.getBoundingClientRect().top - (parseFloat(section.style.getPropertyValue("--hdr")) || 0);
      const progress = Math.min(Math.max(-top / TRACK, 0), 1);
      virtualScroll.set(progress * MAX_SCROLL);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [still, virtualScroll]);

  // 1. Morph progress: 0 (circle) -> 1 (bottom arc), between virtual scroll 0 and 600.
  const morphProgress = useTransform(virtualScroll, [0, 600], [0, 1]);
  const smoothMorph = useSpring(morphProgress, { stiffness: 40, damping: 20 });
  // 2. Scroll rotation (shuffling) after the morph.
  const scrollRotate = useTransform(virtualScroll, [600, SHUFFLE_END], [0, 360]);
  const smoothScrollRotate = useSpring(scrollRotate, { stiffness: 40, damping: 20 });
  // 3. The ripple ending: 0 -> 1 over the last stretch.
  const endProgress = useTransform(virtualScroll, [SHUFFLE_END, MAX_SCROLL], [0, 1]);
  const smoothEnd = useSpring(endProgress, { stiffness: 40, damping: 20 });
  const glowOpacity = useTransform(smoothEnd, [0, 1], [1, 0]);

  // --- Mouse parallax ---
  const mouseX = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 30, damping: 20 });
  useEffect(() => {
    const container = containerRef.current;
    if (!container || still) {
      mouseX.jump(0);
      return;
    }
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const normalizedX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseX.set(normalizedX * 100);
    };
    container.addEventListener("mousemove", handleMouseMove);
    return () => container.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, still]);

  // --- Intro sequence ---
  useEffect(() => {
    if (still) return;
    const timer1 = setTimeout(() => setIntroPhase("line"), 500);
    const timer2 = setTimeout(() => setIntroPhase("circle"), 2500);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [still]);
  const phase: AnimationPhase = still ? "circle" : introPhase;

  // --- Random scatter positions (fixed per visit) ---
  const scatterPositions = useMemo(
    () =>
      Array.from({ length: TOTAL_IMAGES }, (_, i) => {
        const r = (n: number) => {
          const v = Math.sin((i + 1) * 12.9898 + n * 78.233) * 43758.5453;
          return v - Math.floor(v);
        };
        return {
          x: round1((r(1) - 0.5) * 1500),
          y: round1((r(2) - 0.5) * 1000),
          rotation: round1((r(3) - 0.5) * 180),
          scale: 0.6,
          opacity: 0,
        };
      }),
    [],
  );

  // --- Render loop values ---
  const [morphValue, setMorphValue] = useState(0);
  const [rotateValue, setRotateValue] = useState(0);
  const [parallaxValue, setParallaxValue] = useState(0);
  const [endValue, setEndValue] = useState(0);
  useEffect(() => {
    const a = smoothMorph.on("change", setMorphValue);
    const b = smoothScrollRotate.on("change", setRotateValue);
    const c = smoothMouseX.on("change", setParallaxValue);
    const d = smoothEnd.on("change", setEndValue);
    return () => {
      a();
      b();
      c();
      d();
    };
  }, [smoothMorph, smoothScrollRotate, smoothMouseX, smoothEnd]);
  const morph = still ? 1 : morphValue;
  const rotate = still ? 0 : rotateValue;
  const parallax = still ? 0 : parallaxValue;
  const end = still ? 0 : clamp(endValue, 0, 1);

  // --- Content opacity: fades in once the arc has formed ---
  const contentOpacity = useTransform(smoothMorph, [0.8, 1], [0, 1]);
  const contentY = useTransform(smoothMorph, [0.8, 1], [20, 0]);
  // Keyboard focus inside the headline block shows it at once (no waiting on the fade).
  const [focusInside, setFocusInside] = useState(false);
  const contentShown = morph > 0.6 || focusInside;

  // Cards glide during the intro and follow the scroll once it starts.
  const cardMode: "glide" | "follow" | "still" = still ? "still" : morph > 0.002 || rotate > 0.01 || end > 0 ? "follow" : "glide";

  // --- Layout (measured, so nothing overlaps) ---
  const { width: W, height: H, visible: visibleH } = containerSize;
  const isMobile = W < 768;
  const minDimension = Math.min(W, H);
  // The ring stays inside the visible screen, clear of the scroll hint below it, and
  // the opening line fits inside the ring.
  const clearOfHint = visibleH ? visibleH - 52 - H / 2 - IMG_HEIGHT / 2 : Infinity;
  const circleRadius = Math.max(0, Math.min(minDimension * (isMobile ? 0.37 : 0.35), 350, W / 2 - IMG_HEIGHT / 2 - 8, clearOfHint));
  const innerRadius = Math.max(0, circleRadius - IMG_HEIGHT / 2 - 10);
  const introStyle: CSSProperties = W
    ? { maxWidth: Math.round(innerRadius * 1.6), fontSize: Math.round(clamp(innerRadius * 0.19, 18, 36)) }
    : {};
  // The arc sits under the headline and buttons: its top card starts a gap below
  // them, at the original size where at least 60% of it shows, smaller otherwise.
  // (Before the content is measured, the original placement is used.)
  const gap = isMobile ? 28 : 40;
  const cardTop = contentBottom + gap;
  const fullScale = isMobile ? 1.4 : 1.8;
  const arcScale = contentBottom ? clamp((visibleH - cardTop) / (0.6 * IMG_HEIGHT), 0.8, fullScale) : fullScale;
  const arcApexY = contentBottom ? cardTop + (IMG_HEIGHT * arcScale) / 2 - H / 2 : H * (isMobile ? 0.35 : 0.25);
  // The ripple spreads from the top card, flattened so it never reaches the buttons.
  const rippleY = H / 2 + arcApexY;
  const rippleWidth = W * 1.25;
  const rippleHeight = Math.max(40, Math.min(rippleWidth * 0.3, 2 * (rippleY - contentBottom - 12)));

  // Keyboard users tabbing into the buttons are scrolled to where they show.
  const revealForFocus = () => {
    const section = sectionRef.current;
    if (still || !section || morph >= 0.95) return;
    const top = section.getBoundingClientRect().top + window.scrollY - (parseFloat(section.style.getPropertyValue("--hdr")) || 0);
    window.scrollTo({ top: top + (TRACK * 650) / MAX_SCROLL, behavior: "instant" });
  };

  const copy = HOME_HERO;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative bg-bg [overflow:clip]"
      style={{ height: still ? undefined : `calc(max(100svh - var(--hdr, 0px), 600px) + ${TRACK}px)` }}
    >
      <div
        ref={containerRef}
        className="sticky top-[var(--hdr,0px)] h-[calc(100svh-var(--hdr,0px))] min-h-[600px] w-full overflow-hidden bg-bg"
      >
        {/* The glow (water by day, moonlight at night); it fades into the page colour at the end. */}
        <motion.div aria-hidden="true" className="absolute inset-0" style={{ ...HERO_GLOW, opacity: still ? 1 : glowOpacity }} />

        {/* The ring closes: a ripple spreads from it (played once, with motion allowed). */}
        {!still && phase === "circle" && W ? <RingRipple size={circleRadius * 2 + IMG_HEIGHT} /> : null}

        {/* The ripple ending: rings of water spreading from the arc. */}
        {!still && W ? (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {RINGS.map((delay) => (
              <Ripple key={delay} progress={smoothEnd} delay={delay} x={W / 2} y={rippleY} width={rippleWidth} height={rippleHeight} />
            ))}
          </div>
        ) : null}

        <div className="relative flex h-full w-full flex-col items-center justify-center [perspective:1000px]">
          {/* Intro text (fades out), sized to fit inside the ring */}
          <div className="pointer-events-none absolute top-1/2 z-0 flex -translate-y-1/2 flex-col items-center justify-center px-4 text-center">
            <motion.p
              initial={still ? false : { opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={
                phase === "circle" && morph < 0.5
                  ? { opacity: 1 - morph * 2, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, filter: "blur(10px)" }
              }
              transition={still ? { duration: 0 } : { duration: 1 }}
              style={introStyle}
              className="text-[18px] leading-tight font-medium tracking-tight text-balance text-ink"
            >
              {copy.eyebrow}
            </motion.p>
          </div>

          {/* Scroll hint, below the ring */}
          <motion.p
            aria-hidden="true"
            initial={still ? false : { opacity: 0 }}
            animate={phase === "circle" && morph < 0.5 ? { opacity: 0.5 - morph } : { opacity: 0 }}
            transition={still ? { duration: 0 } : { duration: 1, delay: 0.2 }}
            style={visibleH ? { top: visibleH - 40 } : { bottom: 24 }}
            className="pointer-events-none absolute z-0 text-xs font-bold tracking-[0.2em] text-muted uppercase"
          >
            {copy.scrollHint}
          </motion.p>

          {/* Arc content (fades in) */}
          <motion.div
            ref={contentRef}
            style={{ opacity: still || focusInside ? 1 : contentOpacity, y: still || focusInside ? 0 : contentY }}
            onFocus={() => {
              setFocusInside(true);
              revealForFocus();
            }}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocusInside(false);
            }}
            className="pointer-events-none absolute top-[10%] z-10 flex flex-col items-center justify-center px-4 text-center"
          >
            <h1 id="hero-title" className="mb-4 max-w-[20ch] text-3xl font-semibold tracking-tight text-balance text-heading md:text-5xl">
              {copy.headlineLines.join(" ")}
            </h1>
            <p className="max-w-lg text-sm leading-relaxed text-muted md:text-base">{copy.sub}</p>
            <div className={`mt-6 flex flex-col gap-3 sm:flex-row ${contentShown ? "pointer-events-auto" : ""}`}>
              <BookCallButton source="hero">{copy.primaryCta.label}</BookCallButton>
              <ButtonLink href={copy.secondaryCta.href} prefetch={false} variant="secondary" data-cta="hero-audit">
                {copy.secondaryCta.label}
              </ButtonLink>
            </div>
          </motion.div>

          {/* Cards */}
          <div aria-hidden="true" className="relative flex h-full w-full items-center justify-center">
            {srcs.map((src, i) => {
              let target: Target = { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 };

              if (phase === "scatter") {
                target = scatterPositions[i];
              } else if (phase === "line") {
                const lineSpacing = 70;
                const lineTotalWidth = TOTAL_IMAGES * lineSpacing;
                target = { x: i * lineSpacing - lineTotalWidth / 2, y: 0, rotation: 0, scale: 1, opacity: 1 };
              } else {
                // A. Circle position
                const circleAngle = (i / TOTAL_IMAGES) * 360;
                const circleRad = (circleAngle * Math.PI) / 180;
                const circlePos = {
                  x: Math.cos(circleRad) * circleRadius,
                  y: Math.sin(circleRad) * circleRadius,
                  rotation: circleAngle + 90,
                };

                // B. Bottom arc position ("rainbow" arch, convex up), apex under the content
                const baseRadius = Math.min(W, H * 1.5);
                const arcRadius = baseRadius * (isMobile ? 1.4 : 1.1);
                const arcCenterY = arcApexY + arcRadius;
                const spreadAngle = isMobile ? 100 : 130;
                const startAngle = -90 - spreadAngle / 2;
                const step = spreadAngle / (TOTAL_IMAGES - 1);

                // Scroll shuffle, bounded so the last card stays in view.
                const scrollProgress = Math.min(Math.max(rotate / 360, 0), 1);
                const boundedRotation = -scrollProgress * spreadAngle * 0.8;
                const currentArcAngle = startAngle + i * step + boundedRotation;
                const arcRad = (currentArcAngle * Math.PI) / 180;
                const arcPos = {
                  x: Math.cos(arcRad) * arcRadius + parallax,
                  y: Math.sin(arcRad) * arcRadius + arcCenterY,
                  rotation: currentArcAngle + 90,
                  scale: arcScale,
                };

                // C. Interpolate (morph); D. the ripple ending: the cards sink into the water.
                target = {
                  x: lerp(circlePos.x, arcPos.x, morph),
                  y: lerp(circlePos.y, arcPos.y, morph) + end * 90,
                  rotation: lerp(circlePos.rotation, arcPos.rotation, morph),
                  scale: lerp(1, arcPos.scale, morph) * (1 - end * 0.25),
                  opacity: 1 - end,
                };
              }

              return (
                <FlipCard
                  key={i}
                  src={src}
                  x={target.x}
                  y={target.y}
                  rotation={target.rotation}
                  scale={target.scale}
                  opacity={target.opacity}
                  mode={cardMode}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
