"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { RingIcon } from "@/components/brand/logo";
import { FOLLOW_UP as copy } from "@/content/follow-up";
import { findService } from "@/content/pricing";
import { useMotionPreference } from "@/lib/motion";
import { toneClass, toneFor } from "@/lib/tones";

const STEPS = findService("automation")?.howItWorks ?? [];
const LAST = STEPS.length - 1;
/** Time on each step, and how long the typing dots show before the follow-up message. */
const STEP_MS = 3200;
const TYPING_MS = 1100;
/** Gap between items appearing within one step. */
const STAGGER_MS = 450;
const SLATE = "text-[#3d4f6b]";
/** Each step keeps one of button.md's gradients: 1 blue, 2 orange, 3 green-aqua, 4 pink. */
const stepTone = (step: number) => toneClass(toneFor(undefined, step + 1));

const noop = () => () => {};
/** False during server rendering and hydration, true once the page runs in the browser. */
const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);

type Item = (typeof copy.script)[number];

/**
 * The AI lead follow-up sequence (build document, section 6, motion moment 7): the four steps light up in
 * turn while a phone acts each one out — the enquiry arrives (Capture), the lead notes fill in
 * (Understand), the AI follows up after the lead goes quiet (Follow up), then shares an approved offer
 * (Re-engage). It starts when the phone is half in view, plays once and can be replayed. Before the page is
 * interactive, without JavaScript, with reduced motion or with animations paused, the whole conversation
 * and every step are shown at once; every step is also plain text, so motion never carries information.
 */
export function FollowUpSequence() {
  const { motionAllowed } = useMotionPreference();
  const hydrated = useHydrated();
  const animate = hydrated && motionAllowed;

  const [step, setStep] = useState(-1);
  const [typing, setTyping] = useState(false);
  const phoneRef = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const play = useCallback(() => {
    clearTimers();
    setTyping(false);
    setStep(0);
    for (let i = 1; i <= LAST; i++) {
      timers.current.push(
        window.setTimeout(() => {
          setStep(i);
          if (i === 2) {
            setTyping(true);
            timers.current.push(window.setTimeout(() => setTyping(false), TYPING_MS));
          }
        }, i * STEP_MS),
      );
    }
  }, []);

  useEffect(() => {
    const el = phoneRef.current;
    if (!animate || !el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          io.disconnect();
          play();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimers();
    };
  }, [animate, play]);

  const shown = animate ? step : LAST;
  const finished = animate && step === LAST && !typing;

  const visible = (item: Item) => {
    if (item.step < shown) return true;
    if (item.step !== shown) return false;
    // While the AI is "typing" the follow-up, only the "3 days quiet" marker shows.
    return !(typing && item.step === 2 && item.kind !== "event");
  };
  const delay = (item: Item) => {
    if (!animate || item.step !== shown) return undefined;
    const sameStep = copy.script.filter((s) => s.step === item.step);
    const i = sameStep.indexOf(item);
    // After the typing dots, the follow-up appears at once.
    return { animationDelay: `${(item.step === 2 ? 0 : i) * STAGGER_MS}ms` } as CSSProperties;
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,23rem)] lg:items-start lg:gap-16">
      <figure ref={phoneRef} className="lg:order-2">
        <div
          aria-label="Example AI follow-up conversation on a phone"
          role="group"
          className="mx-auto w-full max-w-[22rem] overflow-hidden rounded-[2rem] border-[6px] border-navy bg-white text-navy shadow-xl"
        >
          <div className="flex items-center gap-3 border-b border-mist bg-mist/60 px-4 py-3">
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
            className={`flex flex-col gap-3 p-4 ${animate ? "h-[27rem] justify-end overflow-hidden" : ""}`}
          >
            {copy.script.map((item, i) => {
              if (!visible(item)) return null;
              const props = { className: "bo-msg flex shrink-0 flex-col", "data-animate": animate ? "true" : undefined, style: delay(item) };
              if (item.kind === "event") {
                return (
                  <li key={i} {...props} className={`${props.className} items-center`}>
                    <span className={`${stepTone(item.step)} bo-grad-fill rounded-full px-3 py-1.5 text-xs font-semibold text-[#071226]`}>{item.text}</span>
                  </li>
                );
              }
              if (item.kind === "notes") {
                return (
                  <li key={i} {...props} className={`${props.className} items-stretch`}>
                    <div className={`${stepTone(item.step)} bo-grad-top rounded-xl border border-mist bg-white p-3 pt-4 text-sm`}>
                      <p className="font-semibold">{copy.notesTitle}</p>
                      <dl className="mt-2 space-y-1">
                        {item.notes.map(([k, v], n) => (
                          <div
                            key={k}
                            className="bo-msg grid grid-cols-[5.5rem_1fr] gap-2"
                            data-animate={animate ? "true" : undefined}
                            style={animate && item.step === shown ? { animationDelay: `${(n + 1) * STAGGER_MS}ms` } : undefined}
                          >
                            <dt className={SLATE}>{k}</dt>
                            <dd className="font-medium">{v}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </li>
                );
              }
              const customer = item.kind === "customer";
              return (
                <li key={i} {...props} className={`${props.className} ${customer ? "items-end" : "items-start"}`}>
                  <span
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[0.95rem] leading-snug ${
                      customer ? "rounded-br-sm bg-primary text-white" : "rounded-bl-sm bg-mist text-navy"
                    }`}
                  >
                    <span className="sr-only">{customer ? "Customer: " : "AI assistant: "}</span>
                    {item.text}
                  </span>
                  {"meta" in item && item.meta ? <span className={`mt-1 text-xs ${SLATE}`}>{item.meta}</span> : null}
                </li>
              );
            })}
            {animate && typing ? (
              <li className="flex shrink-0 items-start">
                <span className="sr-only">AI assistant is typing</span>
                <span className="flex gap-1 rounded-2xl rounded-bl-sm bg-mist px-4 py-3.5" aria-hidden="true">
                  <span className="bo-dot size-2 rounded-full bg-[#3d4f6b]" />
                  <span className="bo-dot size-2 rounded-full bg-[#3d4f6b] [animation-delay:150ms]" />
                  <span className="bo-dot size-2 rounded-full bg-[#3d4f6b] [animation-delay:300ms]" />
                </span>
              </li>
            ) : null}
          </ol>
        </div>
        <figcaption className="mx-auto mt-4 flex max-w-[22rem] flex-wrap items-center justify-between gap-3 text-sm text-muted">
          <span>{copy.disclaimer}</span>
          {finished ? (
            <button
              type="button"
              onClick={play}
              className="inline-flex min-h-11 items-center font-semibold text-link underline decoration-1 underline-offset-4 hover:decoration-2"
            >
              {copy.replay}
            </button>
          ) : null}
        </figcaption>
      </figure>

      <ol className="lg:order-1">
        {STEPS.map((s, i) => {
          const current = animate && i === shown;
          return (
            <li key={s.step} aria-current={current ? "step" : undefined} className={`${stepTone(i)} relative py-5 pl-7 sm:pl-9`}>
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 rounded-full bg-line" />
              <span
                aria-hidden="true"
                className={`bo-grad-fill absolute inset-y-0 left-0 w-1 rounded-full transition-opacity duration-700 ${!animate || i <= shown ? "opacity-100" : "opacity-0"}`}
              />
              <p aria-hidden="true" className="font-heading text-2xl leading-none font-bold">
                <span className="bo-grad-text">{String(i + 1).padStart(2, "0")}</span>
              </p>
              <h3 className="mt-1 font-heading text-xl font-semibold text-heading">{s.step}</h3>
              <p className="mt-2 max-w-md text-lg leading-relaxed">{s.body}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
