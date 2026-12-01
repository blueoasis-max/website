"use client";

import { useRef, type KeyboardEvent } from "react";
import { BookCallButton } from "@/components/booking/book-call-button";
import {
  bookingName,
  CUSTOM,
  formatPrice,
  PRICING,
  SERVICE_TABS,
  SERVICES,
  type Package,
  type Service,
} from "@/content/pricing";
import { toneClass, toneFor } from "@/lib/tones";
import { useHashTab } from "@/lib/use-hash-tab";
import { QuestionLink } from "./question-link";

const IDS = SERVICE_TABS.map((s) => s.id);

/** "?" prompts beside a service's packages (answers in src/content/faqs.ts). */
const PROMPTS: Record<string, string[]> = {
  automation: ["setup-fee", "third-party-costs"],
  content: ["content-vs-video", "third-party-costs"],
  video: ["content-vs-video", "revisions"],
  youtube: ["results"],
  web: ["third-party-costs"],
  custom: ["get-started"],
};

function Tick() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-1 size-4 shrink-0 text-heading" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 8.5 6.5 12 13 4.5" />
    </svg>
  );
}

function Disclosure({ summary, items }: { summary: string; items: string[] }) {
  return (
    <details className="group border-t border-line py-3">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-semibold text-heading [&::-webkit-details-marker]:hidden">
        {summary}
        <span aria-hidden="true" className="text-xl leading-none transition-transform group-open:rotate-45">
          +
        </span>
      </summary>
      <ul className="mt-2 space-y-1.5 text-sm leading-relaxed">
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

function PackageCard({ service, pkg, source }: { service: Service; pkg: Package; source: string }) {
  const headingId = `pkg-${pkg.id}`;
  return (
    <li className={`bo-grad-top ${toneClass(toneFor(pkg.id))} flex flex-col rounded-brand border border-line bg-surface p-6 sm:p-8`}>
      <article aria-labelledby={headingId} className="flex flex-1 flex-col">
        <h4 id={headingId} className="font-heading text-2xl font-semibold text-heading">
          {pkg.tier}
        </h4>
        <p data-price className="mt-4 font-heading leading-tight font-bold text-heading">
          <span className="bo-grad-text text-[2rem]">{formatPrice(pkg.price)}</span>
          <span className="ml-1 text-base font-semibold text-muted">{pkg.billing === "monthly" ? "/month" : "one-time"}</span>
        </p>
        {pkg.setupFee ? <p className="mt-1 text-sm text-muted">{PRICING.setupFeeNote}.</p> : null}
        <p className="mt-4 leading-relaxed">
          <span className="font-semibold text-heading">Best for: </span>
          {pkg.bestFor.charAt(0).toLowerCase() + pkg.bestFor.slice(1)}
        </p>

        <h5 className="mt-6 font-heading text-sm font-semibold uppercase tracking-[0.15em] text-muted">What&apos;s included</h5>
        <ul className="mt-3 space-y-2.5">
          {pkg.includes.map((i) => (
            <li key={i} className="flex gap-3 leading-relaxed">
              <Tick />
              <span>{i}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <Disclosure summary="Not included" items={pkg.notIncluded} />
          <Disclosure summary="Optional add-ons" items={pkg.addOns} />
        </div>

        <div className="mt-auto pt-6">
          <BookCallButton source={source} packageName={bookingName(service, pkg)} className="w-full">
            {PRICING.cta}
          </BookCallButton>
        </div>
      </article>
    </li>
  );
}

function CustomPanel({ source }: { source: string }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
      <div>
        <h4 className="font-heading text-lg font-semibold text-heading">Projects we can scope for you</h4>
        <ul className="mt-4 flex flex-wrap gap-2">
          {CUSTOM.examples.map((e) => (
            <li key={e} className="rounded-full border border-line px-3 py-1 text-sm">
              {e}
            </li>
          ))}
        </ul>
        <div className={`bo-grad-top ${toneClass(toneFor(CUSTOM.id))} mt-8 rounded-brand border border-line bg-surface p-6 sm:p-8`}>
          <p data-price className="font-heading text-[2rem] leading-tight font-bold">
            <span className="bo-grad-text">{CUSTOM.price}</span>
          </p>
          <p className="mt-2 leading-relaxed">{CUSTOM.quoteNote}</p>
          <BookCallButton source={source} packageName={CUSTOM.name} className="mt-6">
            {PRICING.cta}
          </BookCallButton>
        </div>
      </div>
      <div>
        <h4 className="font-heading text-lg font-semibold text-heading">How custom projects work</h4>
        <ol className="mt-4 space-y-4">
          {CUSTOM.steps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[2.25rem_1fr] gap-3">
              <span className="grid size-9 place-items-center rounded-full border-2 border-btn font-heading font-bold text-heading">{i + 1}</span>
              <div>
                <p className="font-semibold text-heading">{s.title}</p>
                <p className="mt-1 leading-relaxed">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/**
 * Every service's packages, one tab per service (founders, 1 December 2026). Each tab has its own address
 * (/pricing#automation …) so Home, Services and Ask Oasis can link straight to it. Every panel stays in
 * the HTML (hidden when not chosen), so all prices are readable by search engines.
 */
export function ServicePackages({ source = "pricing-card" }: { source?: string }) {
  const [active, choose] = useHashTab(IDS, "packages");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const focusTab = (i: number) => {
    const next = (i + IDS.length) % IDS.length;
    choose(next);
    tabs.current[next]?.focus();
  };
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") focusTab(i + 1);
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") focusTab(i - 1);
    else if (e.key === "Home") focusTab(0);
    else if (e.key === "End") focusTab(IDS.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div>
      <div role="tablist" aria-label="Services" className="flex flex-wrap gap-2">
        {SERVICE_TABS.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`tab-${s.id}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`panel-${s.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => choose(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`${toneClass(toneFor(s.id))} min-h-11 rounded-full border border-line px-4 text-sm font-semibold text-heading bo-tab`}
          >
            {s.shortName}
          </button>
        ))}
      </div>

      {SERVICE_TABS.map((s, i) => {
        const service = SERVICES.find((x) => x.id === s.id);
        return (
          <div
            key={s.id}
            id={`panel-${s.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${s.id}`}
            hidden={i !== active}
            tabIndex={0}
            className="mt-10 rounded-brand"
          >
            <h3 className="font-heading text-2xl font-semibold text-heading sm:text-3xl">{s.name}</h3>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed">{s.outcome}</p>
            {service?.note ? <p className="mt-2 max-w-3xl text-muted">{service.note}</p> : null}
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {(PROMPTS[s.id] ?? []).map((q) => (
                <QuestionLink key={q} id={q} />
              ))}
            </div>
            <div className="mt-8">
              {service ? (
                <ul className="grid gap-6 lg:grid-cols-3">
                  {service.packages.map((p) => (
                    <PackageCard key={p.id} service={service} pkg={p} source={source} />
                  ))}
                </ul>
              ) : (
                <CustomPanel source={source} />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
