"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { BookCallButton } from "@/components/booking/book-call-button";
import { PRICING } from "@/content/pricing";
import { Price } from "./price";
import { QuestionLink } from "./question-link";

/** Question prompts shown beside particular packages. */
const PROMPTS: Record<string, string[]> = {
  starter: ["get-started"],
  care: ["care-plan", "messaging-fees"],
  premium: ["extras"],
};

function Check() {
  return (
    <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-btn text-btn-ink">
      <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
      </svg>
    </span>
  );
}

type Props = {
  /** Analytics source for the booking buttons. */
  source?: string;
  /** Set when the section behind is the alternate tone, so the frame still shows. */
  onAlt?: boolean;
};

/**
 * The AI follow-up packages as a switcher (adapted from "price component.md"):
 * tabs for Starter setup, Care plan and Premium, and one card for the chosen
 * package. Every panel is in the HTML, so all prices stay crawlable; the
 * hidden ones are just not shown. Prices come from pricing.json in the
 * visitor's currency. Changing tab fades the card in (not with reduced motion
 * or paused animations).
 */
export function AiPackages({ source = "pricing-card", onAlt = false }: Props) {
  const packages = PRICING.aiPackages;
  const [selected, setSelected] = useState(packages[0].id);
  const [interacted, setInteracted] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();

  const choose = (index: number, focus = false) => {
    setSelected(packages[index].id);
    setInteracted(true);
    if (focus) tabRefs.current[index]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const last = packages.length - 1;
    const next =
      e.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : e.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    choose(next, true);
  };

  return (
    <div className="bo-tabs" data-interacted={interacted || undefined}>
      <div
        role="tablist"
        aria-label="AI follow-up packages"
        className={`mx-auto grid w-full max-w-xl grid-cols-3 gap-1 rounded-full p-1 ${onAlt ? "bg-bg" : "bg-alt"}`}
      >
        {packages.map((pkg, i) => {
          const active = pkg.id === selected;
          return (
            <button
              key={pkg.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${uid}-tab-${pkg.id}`}
              aria-selected={active}
              aria-controls={`${uid}-panel-${pkg.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => choose(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`flex min-h-12 flex-col items-center justify-center rounded-full px-2 py-1.5 text-center leading-tight transition-colors ${
                active ? "bg-surface text-heading shadow-[0_2px_10px_rgb(11_31_63/0.12)]" : "text-muted hover:text-heading"
              }`}
            >
              <span className="text-sm font-semibold">{pkg.name}</span>
              <span className="text-xs">{pkg.billing}</span>
            </button>
          );
        })}
      </div>

      <div className={`mx-auto mt-8 max-w-4xl rounded-[1.75rem] p-1 ${onAlt ? "bg-bg" : "bg-alt"}`}>
        {packages.map((pkg) => {
          const active = pkg.id === selected;
          return (
            <div
              key={pkg.id}
              role="tabpanel"
              id={`${uid}-panel-${pkg.id}`}
              aria-labelledby={`${uid}-tab-${pkg.id}`}
              hidden={!active}
              tabIndex={0}
              className="bo-tab-panel rounded-[1.5rem] bg-surface p-6 shadow-[0_12px_40px_rgb(11_31_63/0.10)] sm:p-8"
            >
              <article
                aria-labelledby={`${uid}-name-${pkg.id}`}
                className="grid items-start gap-8 md:grid-cols-[1.15fr_auto_1fr]"
              >
                <div className="flex flex-col gap-6 md:order-3">
                  <div>
                    <p className="font-heading text-xs font-medium uppercase tracking-[0.2em] text-muted">{pkg.billing}</p>
                    <h3 id={`${uid}-name-${pkg.id}`} className="mt-2 font-heading text-2xl font-semibold text-heading">
                      {pkg.name}
                    </h3>
                  </div>
                  <div>
                    <p className="font-heading text-[2.25rem] leading-tight font-bold text-heading tabular-nums">
                      <Price priced={pkg.price} />
                    </p>
                    {pkg.listPrice ? (
                      <p className="mt-1 text-muted">
                        List price <Price priced={pkg.listPrice} className="line-through" />
                        <span className="sr-only"> (before the founding discount)</span>
                      </p>
                    ) : null}
                    {pkg.priceNote ? <p className="mt-1 text-sm text-muted">{pkg.priceNote}</p> : null}
                  </div>
                  <BookCallButton source={source} packageName={`AI follow-up — ${pkg.name}`} className="w-full">
                    {PRICING.cta}
                  </BookCallButton>
                </div>

                <div aria-hidden="true" className="hidden w-px self-stretch bg-line md:order-2 md:block" />

                <div className="md:order-1">
                  <ul className="space-y-3">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex gap-3">
                        <Check />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {PROMPTS[pkg.id] ? (
                    <div className="mt-6 flex flex-col items-start gap-2">
                      {PROMPTS[pkg.id].map((id) => (
                        <QuestionLink key={id} id={id} />
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
}
