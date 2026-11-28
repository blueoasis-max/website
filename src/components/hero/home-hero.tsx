"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { BookCallButton } from "@/components/booking/book-call-button";
import { RingIcon } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { HOME_HERO } from "@/content/home";
import type { HeroImageSets } from "@/content/hero-images";
import { useMotionPreference } from "@/lib/motion";
import { useResolvedTheme } from "@/lib/use-theme";

/**
 * The Home hero (build document, section 6, moment 1), built from the
 * founders' "hero - 1.md" (scroll-morph hero), kept to its layout, colours and
 * timing. Photo cards scatter in, line up and close into a circle around a
 * short line, then, as the visitor scrolls, open into an arc along the bottom
 * while the headline, supporting line and buttons fade in above it.
 *
 * Changes from the original, each for usability or honesty:
 * - Scrolling drives the morph through a sticky section, not by capturing the
 *   wheel, so the page never gets stuck and keyboard, scrollbar and touch
 *   scrolling all work.
 * - The cards use Blue Oasis's own hero photos (day or night set) instead of
 *   stock images, and their backs show the ring O instead of "View Details"
 *   (the cards don't link anywhere).
 * - With reduced motion or Pause, the finished arc is shown still.
 * - Colours follow the site theme (Blue_Oasis_Colours.md, 28 November 2026): the
 *   founders' approved palette replaces the component's own greys.
 */

export type AnimationPhase = "scatter" | "line" | "circle" | "bottom-strip";

type Target = { x: number; y: number; rotation: number; scale: number; opacity: number };

const IMG_WIDTH = 60;
const IMG_HEIGHT = 85;
const TOTAL_IMAGES = 20;
/** Virtual scroll range of the original component. */
const MAX_SCROLL = 3000;
/** Page scroll (px) that plays the whole virtual range. */
const TRACK = 2000;

const lerp = (start: number, end: number, t: number) => start * (1 - t) + end * t;

/**
 * Hero background (Blue_Oasis_Colours.md, section 4): the page ground with a soft glow
 * rising from the bottom edge — blue water by day, a tangerine glow at dusk, a faint
 * ember in early night and Sky Blue moonlight at night. Values come from the theme
 * (--hero-base, --hero-glow, --hero-glow-amt; STAGE_PALETTES in src/lib/lagos-time.ts).
 */
const HERO_BACKGROUND: CSSProperties = {
  background:
    "radial-gradient(130% 70% at 50% 100%, color-mix(in srgb, var(--hero-glow) calc(var(--hero-glow-amt) * 100%), transparent), transparent 70%), var(--hero-base)",
};

function FlipCard({ src, target, still }: { src: string; target: Target; still: boolean }) {
  return (
    <motion.div
      initial={false}
      animate={{ x: target.x, y: target.y, rotate: target.rotation, scale: target.scale, opacity: target.opacity }}
      transition={still ? { duration: 0 } : { type: "spring", stiffness: 40, damping: 15 }}
      style={{ position: "absolute", width: IMG_WIDTH, height: IMG_HEIGHT, transformStyle: "preserve-3d", perspective: "1000px" }}
      className="group"
    >
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={still ? undefined : { rotateY: 180 }}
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
      </motion.div>
    </motion.div>
  );
}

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
  const [introPhase, setIntroPhase] = useState<AnimationPhase>("scatter");
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });

  // --- Container size ---
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) setContainerSize({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
  const scrollRotate = useTransform(virtualScroll, [600, 3000], [0, 360]);
  const smoothScrollRotate = useSpring(scrollRotate, { stiffness: 40, damping: 20 });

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
        return { x: (r(1) - 0.5) * 1500, y: (r(2) - 0.5) * 1000, rotation: (r(3) - 0.5) * 180, scale: 0.6, opacity: 0 };
      }),
    [],
  );

  // --- Render loop values ---
  const [morphValue, setMorphValue] = useState(0);
  const [rotateValue, setRotateValue] = useState(0);
  const [parallaxValue, setParallaxValue] = useState(0);
  useEffect(() => {
    const a = smoothMorph.on("change", setMorphValue);
    const b = smoothScrollRotate.on("change", setRotateValue);
    const c = smoothMouseX.on("change", setParallaxValue);
    return () => {
      a();
      b();
      c();
    };
  }, [smoothMorph, smoothScrollRotate, smoothMouseX]);
  const morph = still ? 1 : morphValue;
  const rotate = still ? 0 : rotateValue;
  const parallax = still ? 0 : parallaxValue;

  // --- Content opacity: fades in once the arc has formed ---
  const contentOpacity = useTransform(smoothMorph, [0.8, 1], [0, 1]);
  const contentY = useTransform(smoothMorph, [0.8, 1], [20, 0]);
  const contentShown = morph > 0.6;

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
      className="relative bg-[var(--hero-base)] [overflow:clip]"
      style={{ height: still ? undefined : `calc(max(100svh - var(--hdr, 0px), 600px) + ${TRACK}px)` }}
    >
      <div
        ref={containerRef}
        className="sticky top-[var(--hdr,0px)] h-[calc(100svh-var(--hdr,0px))] min-h-[600px] w-full overflow-hidden"
        style={HERO_BACKGROUND}
      >
        <div className="flex h-full w-full flex-col items-center justify-center [perspective:1000px]">
          {/* Intro text (fades out) */}
          <div className="pointer-events-none absolute top-1/2 z-0 flex -translate-y-1/2 flex-col items-center justify-center px-4 text-center">
            <motion.p
              initial={still ? false : { opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={
                phase === "circle" && morph < 0.5
                  ? { opacity: 1 - morph * 2, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, filter: "blur(10px)" }
              }
              transition={still ? { duration: 0 } : { duration: 1 }}
              className="max-w-[11rem] text-2xl font-medium tracking-tight text-balance text-ink md:max-w-none md:text-4xl"
            >
              {copy.eyebrow}
            </motion.p>
            <motion.p
              aria-hidden="true"
              initial={still ? false : { opacity: 0 }}
              animate={phase === "circle" && morph < 0.5 ? { opacity: 0.5 - morph } : { opacity: 0 }}
              transition={still ? { duration: 0 } : { duration: 1, delay: 0.2 }}
              className="mt-4 text-xs font-bold tracking-[0.2em] text-muted uppercase"
            >
              {copy.scrollHint}
            </motion.p>
          </div>

          {/* Arc content (fades in) */}
          <motion.div
            style={{ opacity: still ? 1 : contentOpacity, y: still ? 0 : contentY }}
            onFocus={revealForFocus}
            className="pointer-events-none absolute top-[10%] z-10 flex flex-col items-center justify-center px-4 text-center"
          >
            <h1 id="hero-title" className="mb-4 max-w-[20ch] text-3xl font-semibold tracking-tight text-balance text-heading md:text-5xl">
              {copy.headlineLines.join(" ")}
            </h1>
            <p className="max-w-lg text-sm leading-relaxed text-muted md:text-base">{copy.sub}</p>
            <div className={`mt-6 flex flex-col gap-3 sm:flex-row ${contentShown ? "pointer-events-auto" : ""}`}>
              <BookCallButton source="hero">{copy.primaryCta.label}</BookCallButton>
              <ButtonLink href={copy.secondaryCta.href} variant="secondary" data-cta="hero-see-pricing">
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
                const isMobile = containerSize.width < 768;
                const minDimension = Math.min(containerSize.width, containerSize.height);

                // A. Circle position
                const circleRadius = Math.min(minDimension * 0.35, 350);
                const circleAngle = (i / TOTAL_IMAGES) * 360;
                const circleRad = (circleAngle * Math.PI) / 180;
                const circlePos = {
                  x: Math.cos(circleRad) * circleRadius,
                  y: Math.sin(circleRad) * circleRadius,
                  rotation: circleAngle + 90,
                };

                // B. Bottom arc position ("rainbow" arch, convex up)
                const baseRadius = Math.min(containerSize.width, containerSize.height * 1.5);
                const arcRadius = baseRadius * (isMobile ? 1.4 : 1.1);
                const arcApexY = containerSize.height * (isMobile ? 0.35 : 0.25);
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
                  scale: isMobile ? 1.4 : 1.8,
                };

                // C. Interpolate (morph)
                target = {
                  x: lerp(circlePos.x, arcPos.x, morph),
                  y: lerp(circlePos.y, arcPos.y, morph),
                  rotation: lerp(circlePos.rotation, arcPos.rotation, morph),
                  scale: lerp(1, arcPos.scale, morph),
                  opacity: 1,
                };
              }

              return <FlipCard key={i} src={src} target={target} still={still} />;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
