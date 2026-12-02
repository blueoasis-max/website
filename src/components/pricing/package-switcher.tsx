"use client";

import { ArrowUpRightIcon, CheckIcon } from "lucide-react";
import { animate, motion, type Variants } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { BookCallButton } from "@/components/booking/book-call-button";
import { bookingName, PRICING, type Package, type Service } from "@/content/pricing";
import { useMotionPreference } from "@/lib/motion";
import { toneClass, toneFor } from "@/lib/tones";

/** The founders' "price component.md" (Pricing 7): the card rises in with a soft blur when a tier is chosen. */
const animVariant: Variants = {
  initial: { opacity: 0, y: 14, filter: "blur(2px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring", damping: 22, stiffness: 320 } },
};
const PILL_SPRING = { type: "spring", damping: 30, stiffness: 380 } as const;
/** Growth is chosen first, as in the component. */
const DEFAULT_TIER = "Growth";

const dollars = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

/**
 * The big price. The HTML always holds the exact final amount (crawlable, and what screen readers read);
 * when a visitor switches tiers with motion allowed, the digits count from the previous tier's price to
 * this one in about half a second.
 */
function CountingPrice({ amount, from, run }: { amount: number; from: number | null; run: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!run || from === null || from === amount) {
      el.textContent = dollars(amount);
      return;
    }
    const controls = animate(from, amount, {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        el.textContent = dollars(v);
      },
      onComplete: () => {
        el.textContent = dollars(amount);
      },
    });
    return () => {
      controls.stop();
      el.textContent = dollars(amount);
    };
  }, [amount, from, run]);
  return (
    <span ref={ref} className="bo-grad-text bo-p7-display text-6xl font-bold tracking-tight tabular-nums">
      {dollars(amount)}
    </span>
  );
}

/** A tick in the service's gradient, with a deep navy check (4.8:1 or more on every gradient). */
function Tick() {
  return (
    <span aria-hidden="true" className="bo-grad-fill mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full">
      <CheckIcon className="size-3 text-[#071226]" strokeWidth={3} />
    </span>
  );
}

function Disclosure({ summary, items }: { summary: string; items: string[] }) {
  return (
    <details className="group border-t border-[var(--p7-border)] py-2">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-[var(--p7-fg)] [&::-webkit-details-marker]:hidden">
        {summary}
        <span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-[var(--p7-muted)] text-base leading-none transition-transform group-open:rotate-45">
          +
        </span>
      </summary>
      <ul className="mt-1 mb-2 space-y-1.5 text-sm leading-relaxed text-[var(--p7-mfg)]">
        {items.map((i) => (
          <li key={i} className="flex gap-2">
            <span aria-hidden="true">–</span>
            {i}
          </li>
        ))}
      </ul>
    </details>
  );
}

/**
 * The framed card shared by every package and the Custom panel: Pricing 7's muted outer frame and white
 * inner card, with layered shadows, a soft glow in the service's colour behind it, and (with a mouse) a
 * faint spotlight that follows the pointer.
 */
export function P7Card({ tone, children, labelledBy, wide = false }: { tone: string; children: ReactNode; labelledBy: string; wide?: boolean }) {
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div className={`${tone} relative`}>
      <div aria-hidden="true" className="bo-p7-glow bo-grad-fill pointer-events-none absolute inset-x-4 top-12 -bottom-4 rounded-[3rem]" />
      <div className="relative rounded-[2rem] bg-[var(--p7-muted)] p-1">
        <article
          aria-labelledby={labelledBy}
          onPointerMove={onPointerMove}
          className={`bo-p7-card bo-p7-spot grid grid-cols-1 items-start gap-6 rounded-3xl bg-[var(--p7-card)] p-6 sm:p-8 md:gap-8 ${wide ? "md:grid-cols-[1.4fr_auto_1fr]" : "md:grid-cols-[1.25fr_auto_1fr]"}`}
        >
          {children}
        </article>
      </div>
    </div>
  );
}

/** The card's call to action (the component's FancyButton was not supplied; this is the site's booking button). */
export function FancyBook({ source, packageName }: { source: string; packageName: string }) {
  return (
    <BookCallButton source={source} packageName={packageName} className="bo-fancy w-full">
      {PRICING.cta}
      <ArrowUpRightIcon aria-hidden="true" className="bo-fancy-arrow size-4" />
    </BookCallButton>
  );
}

/**
 * One service's Starter, Growth and Premium packages as the founders' Pricing 7 switcher: a pill toggle
 * and one large card for the chosen package. The white pill slides between tiers, the card rises in and
 * the price counts to its new amount (all still with reduced motion or paused animations). Every tier
 * stays in the HTML, hidden when not chosen, so every price can be crawled. The toggle is an accessible
 * tab list (arrow keys, Home, End).
 */
export function PackageSwitcher({ service, source }: { service: Service; source: string }) {
  const packages = service.packages;
  const start = Math.max(0, packages.findIndex((p) => p.tier === DEFAULT_TIER));
  const [sel, setSel] = useState<{ index: number; from: number | null }>({ index: start, from: null });
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const { motionAllowed } = useMotionPreference();
  const tone = toneClass(toneFor(service.id));

  const choose = (i: number, focus = false) => {
    setSel((s) => (s.index === i ? s : { index: i, from: packages[s.index].price.amount }));
    if (focus) tabs.current[i]?.focus();
  };
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = packages.length - 1;
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    choose(next, true);
  };

  return (
    <div className="flex flex-col items-center gap-8">
      <div
        role="tablist"
        aria-label={`${service.shortName} packages`}
        className="flex items-center gap-1 rounded-full bg-[var(--p7-muted)] p-1 shadow-[inset_0_1px_2px_rgb(0_0_0/0.06)]"
      >
        {packages.map((p, i) => {
          const active = i === sel.index;
          return (
            <button
              key={p.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tier-${p.id}`}
              aria-selected={active}
              aria-controls={`tierpanel-${p.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => choose(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`relative inline-flex min-h-11 items-center justify-center rounded-full px-4 text-sm font-semibold whitespace-nowrap transition-colors sm:min-w-28 sm:px-6 ${
                active ? "text-[var(--p7-fg)]" : "text-[var(--p7-mfg)] hover:text-[var(--p7-fg)]"
              }`}
            >
              {active ? (
                <motion.span
                  aria-hidden="true"
                  layoutId={`p7-pill-${service.id}`}
                  transition={motionAllowed ? PILL_SPRING : { duration: 0 }}
                  className="absolute inset-0 rounded-full bg-[var(--p7-card)] shadow-[0_1px_2px_rgb(0_0_0/0.08),0_4px_12px_-4px_rgb(0_0_0/0.12)]"
                />
              ) : null}
              <span className="relative">{p.tier}</span>
            </button>
          );
        })}
      </div>

      <div className="w-full max-w-4xl">
        {packages.map((p, i) => {
          const active = i === sel.index;
          return (
            <motion.div
              key={p.id}
              id={`tierpanel-${p.id}`}
              role="tabpanel"
              aria-labelledby={`tier-${p.id}`}
              hidden={!active}
              tabIndex={0}
              variants={animVariant}
              initial={false}
              animate={active || !motionAllowed ? "animate" : "initial"}
              transition={motionAllowed ? undefined : { duration: 0 }}
              className="rounded-[2rem]"
            >
              <PackageCard service={service} pkg={p} tone={tone} source={source} from={active ? sel.from : null} countUp={active && motionAllowed} />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function PackageCard({
  service,
  pkg,
  tone,
  source,
  from,
  countUp,
}: {
  service: Service;
  pkg: Package;
  tone: string;
  source: string;
  from: number | null;
  countUp: boolean;
}) {
  const headingId = `pkg-${pkg.id}`;
  const monthly = pkg.billing === "monthly";
  return (
    <P7Card tone={tone} labelledBy={headingId}>
      <div className="flex flex-col gap-6 md:sticky md:top-28 md:order-3">
        <div className="flex flex-col gap-2">
          <h4 id={headingId} className="bo-p7-display text-2xl font-semibold tracking-tight text-[var(--p7-fg)]">
            {pkg.tier} plan
          </h4>
          <p className="text-sm leading-relaxed text-[var(--p7-mfg)]">
            <span className="font-semibold text-[var(--p7-fg)]">Best for: </span>
            {pkg.bestFor.charAt(0).toLowerCase() + pkg.bestFor.slice(1)}
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <p data-price className="flex flex-wrap items-baseline gap-1">
            <CountingPrice amount={pkg.price.amount} from={from} run={countUp} />
            <span className="text-lg text-[var(--p7-mfg)]">{monthly ? "/month" : "one-time"}</span>
          </p>
          <p className="text-sm text-[var(--p7-mfg)]">{monthly ? "Billed monthly, in advance" : "One-time payment"}</p>
          {pkg.setupFee ? <p className="text-sm text-[var(--p7-mfg)]">{PRICING.setupFeeNote}.</p> : null}
        </div>

        <FancyBook source={source} packageName={bookingName(service, pkg)} />
      </div>

      <div aria-hidden="true" className="hidden w-px self-stretch bg-[var(--p7-border)] md:order-2 md:block" />

      <div className="flex flex-col gap-5 md:order-1">
        <p className="text-xs font-semibold tracking-[0.14em] text-[var(--p7-mfg)] uppercase">What&apos;s included</p>
        <ul className="flex flex-col gap-3">
          {pkg.includes.map((f) => (
            <li key={f} className="flex items-start gap-3">
              <Tick />
              <span className="text-sm leading-relaxed text-[var(--p7-fg)]">{f}</span>
            </li>
          ))}
        </ul>
        <div>
          <Disclosure summary="Not included" items={pkg.notIncluded} />
          <Disclosure summary="Optional add-ons" items={pkg.addOns} />
        </div>
      </div>
    </P7Card>
  );
}
