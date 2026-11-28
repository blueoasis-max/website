"use client";

import { ArrowUpRightIcon, CheckIcon } from "lucide-react";
import { motion, type Variants } from "motion/react";
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { BookCallButton } from "@/components/booking/book-call-button";
import { PRICING, type PriceCell } from "@/content/pricing";
import { useMotionPreference } from "@/lib/motion";
import { toneClass, toneFor } from "@/lib/tones";
import { QuestionLink } from "./question-link";

/** Question prompts shown beside particular packages. */
const PROMPTS: Record<string, string[]> = {
  starter: ["get-started"],
  care: ["care-plan", "messaging-fees"],
  premium: ["extras"],
};

const animVariant: Variants = {
  initial: { opacity: 0, y: 14, filter: "blur(2px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring", damping: 22, stiffness: 320 } },
};

type Props = {
  /** Analytics source for the booking buttons. */
  source?: string;
  /** The centred header above the switcher (badge, heading, intro). */
  header: { id: string; badge: string; title: string; intro: string };
};

/** "$397" and "/month" are set at different sizes, as in the original. */
function BigPrice({ cell }: { cell: PriceCell }) {
  if ("text" in cell) return <span data-price className="bo-grad-text text-3xl font-semibold tracking-tight">{cell.text}</span>;
  return (
    <span data-price className="flex flex-wrap items-baseline gap-1">
      {cell.prefix ? <span className="mr-1 text-lg text-[var(--p7-mfg)]">{cell.prefix}</span> : null}
      <span className="bo-grad-text text-6xl font-semibold tracking-tight tabular-nums">{`$${cell.amount.toLocaleString("en-US")}`}</span>
      {cell.suffix ? <span className="text-lg text-[var(--p7-mfg)]">{cell.suffix}</span> : null}
    </span>
  );
}

/**
 * The AI follow-up packages as a switcher, built from the founders' "price
 * component.md" (Pricing 7) and kept to its layout, neutral colours and motion:
 * a pill toggle for Starter setup, Care plan and Premium, and one card for the
 * chosen package. Every panel is in the HTML, so all prices stay crawlable; the
 * hidden ones are just not shown. Prices come from pricing.json, in US dollars.
 * The toggle is an accessible tab list (arrow keys, Home, End). The card rises
 * in when a tab is chosen (not with reduced motion or paused animations).
 */
export function AiPackages({ source = "pricing-card", header }: Props) {
  const packages = PRICING.aiPackages;
  const [selected, setSelected] = useState(packages[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const { motionAllowed } = useMotionPreference();

  const choose = (index: number, focus = false) => {
    setSelected(packages[index].id);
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
    <div className="bo-p7 mx-auto w-full max-w-3xl">
      <div className="flex flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="inline-flex w-fit items-center rounded-full border border-transparent bg-[var(--p7-muted)] px-2.5 py-0.5 text-xs font-semibold text-[var(--p7-fg)]">
            {header.badge}
          </span>
          <h2 id={header.id} className="text-4xl font-bold tracking-tight text-balance text-[var(--p7-fg)] sm:text-5xl">
            {header.title}
          </h2>
          <p className="max-w-2xl text-lg text-[var(--p7-mfg-page)]">{header.intro}</p>
        </div>

        <div className="flex justify-center">
          <div role="tablist" aria-label="AI follow-up packages" className="flex h-auto items-center justify-center gap-1 rounded-full bg-[var(--p7-muted)] p-1">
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
                  className={`inline-flex min-h-10 items-center justify-center rounded-full border-0 px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors sm:min-w-28 sm:px-6 ${
                    active
                      ? "bg-[var(--p7-card)] text-[var(--p7-fg)]"
                      : "text-[var(--p7-mfg-page)] hover:text-[var(--p7-fg)]"
                  }`}
                >
                  {pkg.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="w-full max-w-2xl">
          {packages.map((pkg) => {
            const active = pkg.id === selected;
            return (
              <motion.div
                key={pkg.id}
                role="tabpanel"
                id={`${uid}-panel-${pkg.id}`}
                aria-labelledby={`${uid}-tab-${pkg.id}`}
                hidden={!active}
                tabIndex={0}
                variants={animVariant}
                initial={false}
                animate={active || !motionAllowed ? "animate" : "initial"}
                transition={motionAllowed ? undefined : { duration: 0 }}
                className="rounded-[2rem] bg-[var(--p7-muted)] p-1"
              >
                <article
                  aria-labelledby={`${uid}-name-${pkg.id}`}
                  className="grid grid-cols-1 items-start gap-6 rounded-3xl bg-[var(--p7-card)] p-8 shadow-[0_24px_48px_-12px_rgb(0_0_0/0.12),0_4px_12px_-2px_rgb(0_0_0/0.05)] md:grid-cols-[1.25fr_auto_1fr]"
                >
                  <div className="flex flex-col gap-6 md:order-3">
                    <div className="flex flex-col gap-2">
                      <h3 id={`${uid}-name-${pkg.id}`} className="text-xl font-medium text-[var(--p7-fg)]">
                        {pkg.name}
                      </h3>
                      {pkg.priceNote ? <p className="text-sm leading-relaxed text-[var(--p7-mfg)]">{pkg.priceNote}</p> : null}
                    </div>

                    <div className={`flex flex-col gap-1 ${toneClass(toneFor(pkg.id))}`}>
                      <BigPrice cell={pkg.price} />
                      {pkg.listPrice && !("text" in pkg.listPrice) ? (
                        <p className="text-sm text-[var(--p7-mfg)]">
                          List price <span className="line-through">{`$${pkg.listPrice.amount.toLocaleString("en-US")}`}</span>
                          <span className="sr-only"> (before the founding discount)</span>
                        </p>
                      ) : null}
                      <p className="text-sm text-[var(--p7-mfg)]">{pkg.billing === "Monthly" ? "billed monthly" : "one-time payment"}</p>
                    </div>

                    <BookCallButton source={source} packageName={`AI follow-up — ${pkg.name}`} className="w-full gap-2">
                      {PRICING.cta}
                      <ArrowUpRightIcon aria-hidden="true" className="size-4" />
                    </BookCallButton>
                  </div>

                  <div aria-hidden="true" className="hidden w-px self-stretch bg-[var(--p7-border)] md:order-2 md:block" />

                  <div className="flex flex-col gap-4 md:order-1">
                    <ul className="flex flex-col gap-3">
                      {pkg.includes.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <span aria-hidden="true" className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--p7-primary)]">
                            <CheckIcon className="size-3 text-[var(--p7-primary-fg)]" />
                          </span>
                          <span className="text-sm text-[var(--p7-mfg)]">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    {PROMPTS[pkg.id] ? (
                      <div className="mt-2 flex flex-col items-start gap-2">
                        {PROMPTS[pkg.id].map((id) => (
                          <QuestionLink key={id} id={id} />
                        ))}
                      </div>
                    ) : null}
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>

        <div className="flex flex-col items-center gap-2 text-center">
          <p className="text-base text-[var(--p7-mfg-page)]">Not sure which plan is right? We&apos;re happy to help.</p>
          <Link
            href="/contact"
            data-cta="ai-packages-talk-to-team"
            className="inline-flex items-center gap-1 text-sm font-medium text-[var(--p7-fg)] underline-offset-4 hover:underline"
          >
            Talk to our team
            <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
