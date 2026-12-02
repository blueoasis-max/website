"use client";

import { useRef, type KeyboardEvent } from "react";
import { CUSTOM, SERVICE_TABS, SERVICES } from "@/content/pricing";
import { toneClass, toneFor } from "@/lib/tones";
import { useHashTab } from "@/lib/use-hash-tab";
import { FancyBook, P7Card, PackageSwitcher } from "./package-switcher";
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

/** Custom projects in the same Pricing 7 card: what we can scope and how it works, then the quote. */
function CustomPanel({ source }: { source: string }) {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <P7Card tone={toneClass(toneFor(CUSTOM.id))} labelledBy="pkg-custom" wide>
        <div className="flex flex-col gap-6 md:sticky md:top-28 md:order-3">
          <div className="flex flex-col gap-2">
            <h4 id="pkg-custom" className="bo-p7-display text-2xl font-semibold tracking-tight text-[var(--p7-fg)]">
              {CUSTOM.shortName} projects
            </h4>
            <p className="text-sm leading-relaxed text-[var(--p7-mfg)]">{CUSTOM.quoteNote}</p>
          </div>
          <p data-price className="bo-p7-display text-4xl font-bold tracking-tight lg:text-5xl">
            <span className="bo-grad-text">{CUSTOM.price}</span>
          </p>
          <FancyBook source={source} packageName={CUSTOM.name} />
        </div>

        <div aria-hidden="true" className="hidden w-px self-stretch bg-[var(--p7-border)] md:order-2 md:block" />

        <div className="flex flex-col gap-6 md:order-1">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--p7-mfg)] uppercase">Projects we can scope for you</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {CUSTOM.examples.map((e) => (
                <li key={e} className="rounded-full border border-[var(--p7-border)] px-3 py-1 text-sm text-[var(--p7-fg)]">
                  {e}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--p7-mfg)] uppercase">How custom projects work</p>
            <ol className="mt-3 space-y-4">
              {CUSTOM.steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2rem_1fr] gap-3">
                  <span aria-hidden="true" className="bo-grad-fill grid size-8 place-items-center rounded-full text-sm font-bold text-[#071226]">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-[var(--p7-fg)]">{s.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--p7-mfg)]">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </P7Card>
    </div>
  );
}

/**
 * Every service's packages (founders, 1 December 2026), one tab per service, each with its own address
 * (/pricing#automation …) so Home, Services and Ask Oasis can link straight to it. Inside each service,
 * the founders' Pricing 7 switcher (2 December 2026) shows one package at a time. Every panel stays in the
 * HTML (hidden when not chosen), so all prices are readable by search engines.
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
    <div className="bo-p7">
      <div role="tablist" aria-label="Services" className="flex flex-wrap justify-center gap-2">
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
            className={`${toneClass(toneFor(s.id))} min-h-11 rounded-full border border-line bg-surface px-4 text-sm font-semibold text-heading bo-tab`}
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
            className="mt-12 rounded-brand"
          >
            <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
              <h3 className="bo-p7-display text-2xl font-bold tracking-tight text-balance text-heading sm:text-3xl">{s.name}</h3>
              <p className="mt-3 text-lg leading-relaxed">{s.outcome}</p>
              {service?.note ? <p className="mt-2 text-muted">{service.note}</p> : null}
              <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2">
                {(PROMPTS[s.id] ?? []).map((q) => (
                  <QuestionLink key={q} id={q} />
                ))}
              </div>
            </div>
            <div className="mt-10">
              {service ? <PackageSwitcher service={service} source={source} /> : <CustomPanel source={source} />}
            </div>
          </div>
        );
      })}
    </div>
  );
}
