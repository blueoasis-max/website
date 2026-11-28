"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { AskBar } from "@/components/ask-oasis/ask-bar";
import { BookCallButton } from "@/components/booking/book-call-button";
import { RingIcon } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { HERO_CHIPS } from "@/content/ask-oasis";
import { HOME_HERO } from "@/content/home";
import type { HeroImageSets } from "@/content/hero-images";
import { STAGE_PALETTES, type Stage } from "@/lib/lagos-time";
import { useMotionPreference } from "@/lib/motion";
import { heroCssVars } from "@/lib/theme";
import { useResolvedTheme } from "@/lib/use-theme";
import { ImageCorridor } from "./image-corridor";
import { RippleField } from "./ripple-field";

export type HeroVariant = "combined" | "ripple" | "stream";

const CARDS = 9;
const SPEED = 34;

type Props = {
  images: HeroImageSets;
  variant?: HeroVariant;
  /** Fixes the Lagos time stage (for previews). Follows the site theme when omitted. */
  stage?: Stage;
};

const STAGE_SET: Record<Stage, "day" | "night"> = { dawn: "day", day: "day", dusk: "night", night: "night" };

export function HomeHero({ images, variant = "combined", stage }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const sourceRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const askRef = useRef<HTMLDivElement>(null);
  const theme = useResolvedTheme();
  const palette = stage ? STAGE_PALETTES[stage] : (theme?.hero ?? STAGE_PALETTES.day);
  const { motionAllowed } = useMotionPreference();

  // Normally the hero inherits its colours and photo set from <html> (set by
  // the theme). A fixed preview stage overrides both locally.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const vars = heroCssVars(STAGE_PALETTES[stage ?? "day"]);
    for (const [k, v] of Object.entries(vars)) {
      if (stage) el.style.setProperty(k, v);
      else el.style.removeProperty(k);
    }
    if (stage) document.documentElement.dataset.heroSet = STAGE_SET[stage];
    else if (theme) document.documentElement.dataset.heroSet = theme.family === "light" ? "day" : "night";
  }, [stage, theme]);

  // On large screens the corridor sits behind the hero. Its vanishing point is
  // placed below the text (cards grow with width, hence the width term) so no
  // card ever passes behind the headline or buttons, at any viewport height.
  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const ask = askRef.current;
    if (!section || !content || !ask || variant === "ripple") return;
    const wide = window.matchMedia("(min-width: 1024px)");
    const update = () => {
      if (!wide.matches) return section.style.removeProperty("--axis");
      const s = section.getBoundingClientRect();
      const below = content.getBoundingClientRect().bottom - s.top + s.width * 0.085;
      const limit = ask.getBoundingClientRect().top - s.top - 12;
      section.style.setProperty("--axis", `${Math.round(Math.min(below, limit))}px`);
    };
    const ro = new ResizeObserver(update);
    ro.observe(section);
    ro.observe(content);
    wide.addEventListener("change", update);
    update();
    return () => {
      ro.disconnect();
      wide.removeEventListener("change", update);
    };
  }, [variant]);

  const showRipple = variant !== "stream";
  const showStream = variant !== "ripple";
  const copy = HOME_HERO;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="bo-hero relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[rgb(var(--hero-base))] text-white [--focus-ring:#fff] lg:h-[100svh] lg:max-h-[1000px] lg:min-h-[680px] lg:[--axis:72%] lg:has-[[data-ask-answer]]:h-auto lg:has-[[data-ask-answer]]:max-h-none"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(120%_80%_at_50%_100%,rgb(var(--hero-light)/0.18),transparent_60%),radial-gradient(90%_70%_at_50%_0%,rgb(var(--hero-deep)),transparent_70%)]"
      />
      {showRipple ? (
        <RippleField
          palette={palette}
          animate={motionAllowed}
          hostRef={sectionRef}
          sourceRef={showStream ? sourceRef : undefined}
          sourceEvery={showStream ? SPEED / CARDS : 0}
          className="absolute inset-0 -z-10"
        />
      ) : null}

      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-4 pt-28 text-center sm:px-8 lg:pt-[clamp(6.5rem,13vh,10rem)]"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-[-10%] -top-10 bottom-[-4rem] -z-10 bg-[radial-gradient(closest-side,rgb(var(--hero-deep)/0.55),transparent)]"
        />
        <p className="font-heading text-xs font-medium uppercase tracking-[0.22em] text-white sm:text-sm">
          {copy.eyebrow}
        </p>
        <h1
          id="hero-title"
          className="mt-5 max-w-[18ch] text-balance font-heading text-[2rem] leading-[1.1] font-bold sm:text-5xl lg:text-[3.5rem]"
        >
          {copy.headlineLines.map((line, i) => (
            <span key={line} className="bo-reveal-line" style={{ "--i": i } as CSSProperties}>
              <span>{line}</span>
            </span>
          ))}
        </h1>
        <p className="mt-5 max-w-[38rem] text-lg leading-relaxed text-white sm:text-xl">{copy.sub}</p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <BookCallButton source="hero" variant="primaryOnDark">
            {copy.primaryCta.label}
          </BookCallButton>
          <ButtonLink href={copy.secondaryCta.href} variant="secondaryOnDark" data-cta="hero-see-pricing">
            {copy.secondaryCta.label}
          </ButtonLink>
        </div>
      </div>

      {showStream ? (
        <ImageCorridor
          sets={images}
          cards={CARDS}
          speed={SPEED}
          className="bo-hero-corridor -mx-[25%] mt-4 h-[78vw] max-h-[420px] min-h-[260px] w-[150%] max-lg:[--axis:50%] lg:absolute lg:inset-0 lg:mx-0 lg:mt-0 lg:h-auto lg:max-h-none lg:w-full"
          source={
            <div ref={sourceRef} className="relative grid place-items-center">
              <RingIcon title={null} className="w-[clamp(20px,3.2cqw,46px)] text-white drop-shadow-[0_0_18px_rgb(var(--hero-light)/0.55)]" />
            </div>
          }
        />
      ) : null}

      <div ref={askRef} className="relative z-10 mx-auto mt-auto w-full max-w-3xl px-4 pt-6 pb-6 sm:px-8 lg:pb-8">
        <AskBar tone="hero" source="hero" chips={HERO_CHIPS} fallback={<AskOasisComingSoon />} />
      </div>
    </section>
  );
}

/** The ask bar until Ask Oasis is configured: visibly not live yet. */
function AskOasisComingSoon() {
  const copy = HOME_HERO;
  return (
    <div className="flex items-center gap-3 rounded-brand border border-white/20 bg-[rgb(var(--hero-deep)/0.82)] p-2 pl-4">
      <RingIcon title={null} className="size-5 shrink-0 text-white" />
      <label htmlFor="ask-oasis-hero" className="sr-only">
        {copy.askOasis.label}
      </label>
      <input
        id="ask-oasis-hero"
        type="text"
        disabled
        placeholder={copy.askOasis.placeholder}
        className="min-w-0 flex-1 bg-transparent py-2 text-base text-white placeholder:text-mist disabled:cursor-not-allowed"
      />
      <span className="shrink-0 rounded-[6px] bg-white/12 px-3 py-2 text-sm font-semibold text-white">
        <span className="sr-only">{copy.askOasis.label}: </span>
        {copy.askOasis.status}
      </span>
    </div>
  );
}
