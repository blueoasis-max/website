"use client";

import { useEffect, useRef, useState } from "react";
import { RingIcon } from "@/components/brand/logo";
import { Container, Eyebrow, Heading, Lead } from "@/components/ui/layout";
import { WATCH_IT_WORK as copy } from "@/content/watch-it-work";
import { useMotionPreference } from "@/lib/motion";

const LAST = copy.steps.length - 1;
const TYPING_MS = 900;
const SLATE = "text-[#3d4f6b]";

/**
 * Scroll story: the phone stays in view (CSS sticky) while the step texts
 * scroll past; the step crossing the reading line sets how far the
 * conversation has got. With reduced motion, paused animations or no
 * JavaScript, the whole conversation is shown at once. Every step is also
 * plain text, so motion never carries information on its own.
 */
export function WatchItWork({ id = "watch-it-work", tone = "base" }: { id?: string; tone?: "base" | "alt" }) {
  const { motionAllowed: story } = useMotionPreference();
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [scrolledTo, setScrolledTo] = useState<number | null>(null);
  const [typing, setTyping] = useState(false);
  const reached = useRef(-1);

  useEffect(() => {
    if (!story) return;
    // Desktop reads at the middle of the screen; on phones, below the sticky phone.
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    const timers: number[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const i = Number((e.target as HTMLElement).dataset.step);
          if (i >= 1 && reached.current < 1) {
            setTyping(true);
            timers.push(window.setTimeout(() => setTyping(false), TYPING_MS));
          }
          reached.current = Math.max(reached.current, i);
          setScrolledTo(i);
        }
      },
      { rootMargin: wide ? "-45% 0px -45% 0px" : "-62% 0px -28% 0px" },
    );
    stepRefs.current.forEach((el) => el && io.observe(el));
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [story]);

  const shown = story ? (scrolledTo ?? 0) : LAST;
  const band = tone === "alt" ? "bg-alt" : "bg-bg";

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-16 sm:py-24 ${band}`}>
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <Heading id={`${id}-title`} className="mt-4">
            {copy.heading}
          </Heading>
          <Lead className="mt-5">{copy.intro}</Lead>
        </div>

        {/* The phone is a direct child of the block that also holds the steps, so
            it can stay stuck for the whole story (on phones, where they stack,
            and in the desktop two-column grid). */}
        <div className="mt-12 lg:grid lg:grid-cols-[1fr_minmax(0,24rem)] lg:gap-20">
          <div
            className={`lg:order-2 lg:self-start ${
              story ? `sticky top-20 z-10 -mx-4 px-4 pb-4 lg:top-28 lg:mx-0 lg:bg-transparent lg:px-0 ${band}` : ""
            }`}
          >
            <Phone shown={shown} typing={story && typing && shown >= 1} animate={story} />
          </div>

          <ol className="mt-6 lg:order-1 lg:mt-0">
            {copy.steps.map((s, i) => (
              <li
                key={s.title}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                data-step={i}
                aria-current={story && i === shown ? "step" : undefined}
                className={`border-l-2 py-8 pl-6 transition-colors duration-500 sm:pl-8 ${story ? "min-h-[45vh] lg:min-h-[55vh]" : ""} ${
                  !story || i === shown ? "border-heading" : "border-line"
                }`}
              >
                <p className="font-heading text-sm font-semibold text-muted">Step {i + 1}</p>
                <h3 className="mt-2 font-heading text-xl font-semibold text-heading sm:text-2xl">{s.title}</h3>
                <p className="mt-3 max-w-md text-lg leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-8 text-sm text-muted">{copy.disclaimer}</p>
      </Container>
    </section>
  );
}

function Phone({ shown, typing, animate }: { shown: number; typing: boolean; animate: boolean }) {
  return (
    <figure
      aria-label="Example conversation on a phone"
      className="mx-auto w-full max-w-[22rem] overflow-hidden rounded-[2rem] border-[6px] border-navy bg-white text-navy shadow-xl"
    >
      <div className="flex items-center gap-3 border-b border-sand bg-sand/60 px-4 py-3">
        <span className="grid size-9 place-items-center rounded-full bg-primary text-white">
          <RingIcon title={null} className="size-4" />
        </span>
        <span>
          <span className="block text-sm font-semibold">{copy.phoneTitle}</span>
          <span className={`block text-xs ${SLATE}`}>{copy.phoneSubtitle}</span>
        </span>
      </div>
      <ol
        aria-live={animate ? "polite" : undefined}
        className={`flex flex-col gap-3 p-4 ${animate ? "h-[19rem] justify-end overflow-hidden sm:h-[26rem]" : ""}`}
      >
        {copy.messages.map((m, i) => {
          const visible = m.step < shown || (m.step === shown && !(typing && m.step === 1));
          if (!visible) return null;
          const align = m.from === "customer" ? "items-end" : m.from === "event" ? "items-center" : "items-start";
          return (
            <li key={i} className={`bo-msg flex shrink-0 flex-col ${align}`} data-animate={animate ? "true" : undefined}>
              {m.from === "event" ? (
                <span className="rounded-full bg-sand px-3 py-1.5 text-xs font-semibold text-primary">{m.text}</span>
              ) : (
                <span
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[0.95rem] leading-snug ${
                    m.from === "customer" ? "rounded-br-sm bg-primary text-white" : "rounded-bl-sm bg-sand text-navy"
                  }`}
                >
                  <span className="sr-only">{m.from === "customer" ? "Customer: " : "AI assistant: "}</span>
                  {m.text}
                </span>
              )}
              {"meta" in m && m.meta ? <span className={`mt-1 text-xs ${SLATE}`}>{m.meta}</span> : null}
            </li>
          );
        })}
        {typing ? (
          <li className="flex shrink-0 items-start">
            <span className="sr-only">AI assistant is typing</span>
            <span className="flex gap-1 rounded-2xl rounded-bl-sm bg-sand px-4 py-3.5" aria-hidden="true">
              <span className="bo-dot size-2 rounded-full bg-[#3d4f6b]" />
              <span className="bo-dot size-2 rounded-full bg-[#3d4f6b] [animation-delay:150ms]" />
              <span className="bo-dot size-2 rounded-full bg-[#3d4f6b] [animation-delay:300ms]" />
            </span>
          </li>
        ) : null}
      </ol>
    </figure>
  );
}
