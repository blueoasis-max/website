"use client";

import { useRef, type KeyboardEvent } from "react";
import { BookCallButton } from "@/components/booking/book-call-button";
import { TextLink } from "@/components/ui/text-link";
import { SERVICES_PAGE as copy } from "@/content/pages";
import { CUSTOM, formatPackagePrice, SERVICE_TABS, SERVICES } from "@/content/pricing";
import { servicePageForId } from "@/content/service-pages";
import { toneClass, toneFor } from "@/lib/tones";
import { useHashTab } from "@/lib/use-hash-tab";
import { ServiceIllustration, type Area } from "./service-illustration";

const IDS = SERVICE_TABS.map((s) => s.id);

/**
 * Services switcher (build document, section 6, motion moment 4): accessible tabs for the six services
 * (founders' catalogue, 1 December 2026); one line-drawn illustration changes state to match. Each tab
 * has its own address (/services#video …) so Home can link straight to it.
 */
export function ServicesSwitcher() {
  const [active, choose] = useHashTab(IDS, "services");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = SERVICE_TABS[active];
  const service = SERVICES.find((s) => s.id === tab.id);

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
    <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-14">
      <div>
        <div role="tablist" aria-label="Services" className="flex flex-wrap gap-2">
          {SERVICE_TABS.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`service-tab-${s.id}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls="service-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => choose(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`${toneClass(toneFor(s.id))} min-h-11 rounded-full border border-line px-4 text-sm font-semibold text-heading bo-tab`}
            >
              {s.shortName}
            </button>
          ))}
        </div>

        <div id="service-panel" role="tabpanel" aria-labelledby={`service-tab-${tab.id}`} tabIndex={0} className="mt-8 rounded-brand">
          <h3 className="font-heading text-2xl font-semibold text-heading">{tab.name}</h3>
          <p className="mt-3 text-lg leading-relaxed">{tab.outcome}</p>
          {service?.note ? <p className="mt-2 text-muted">{service.note}</p> : null}

          {service ? (
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {service.packages.map((p) => (
                <div key={p.id} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
                  <dt>
                    <span className="block font-semibold text-heading">{p.tier}</span>
                    <span className="block text-sm text-muted">
                      {formatPackagePrice(p)}
                      {p.setupFee ? " + setup" : ""}
                    </span>
                  </dt>
                  <dd className="leading-relaxed">{p.bestFor}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <div className="mt-6 border-y border-line py-4">
              <p className="font-semibold text-heading">{CUSTOM.price}</p>
              <p className="mt-1 leading-relaxed">{CUSTOM.quoteNote}</p>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <BookCallButton source={`services-${tab.id}`} packageName={tab.name}>
              Book a call to get started
            </BookCallButton>
            <TextLink href={`/pricing#${tab.id}`}>{copy.seePackages}</TextLink>
            {servicePageForId(tab.id) ? (
              <TextLink href={`/services/${servicePageForId(tab.id)!.slug}`}>More about {tab.shortName.toLowerCase()}</TextLink>
            ) : null}
          </div>
        </div>
      </div>

      <ServiceIllustration area={tab.id as Area} label={tab.name} />
    </div>
  );
}
