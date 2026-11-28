"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { PRICING, type RetainerFeatureKey } from "@/content/pricing";
import { RETAINER_AREAS } from "@/content/offers";
import { ServiceIllustration } from "./service-illustration";

type AreaId = (typeof RETAINER_AREAS)[number]["id"];

/** Which retainer features describe each area, per tier (from pricing.json). */
const AREA_FEATURES: Record<AreaId, RetainerFeatureKey[]> = {
  strategy: ["strategy", "strategySessions"],
  content: ["contentAssets", "shortVideos"],
  ads: ["paidAdvertising"],
  funnels: ["funnels"],
  advisory: ["executiveAdvisory"],
};

/**
 * Services switcher (build document, section 6, motion moment 4): accessible
 * tabs for the five retainer areas; one line-drawn illustration changes state
 * to match the selected area.
 */
export function ServicesSwitcher() {
  const id = useId();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const area = RETAINER_AREAS[active];
  const { tiers, featureLabels } = PRICING.retainers;

  const focusTab = (i: number) => {
    const next = (i + RETAINER_AREAS.length) % RETAINER_AREAS.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") focusTab(i + 1);
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") focusTab(i - 1);
    else if (e.key === "Home") focusTab(0);
    else if (e.key === "End") focusTab(RETAINER_AREAS.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start lg:gap-14">
      <div>
        <div role="tablist" aria-label="Growth retainer areas" className="flex flex-wrap gap-2">
          {RETAINER_AREAS.map((a, i) => (
            <button
              key={a.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`${id}-tab-${a.id}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls={`${id}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className="min-h-11 rounded-full border border-line px-4 text-sm font-semibold text-heading aria-selected:border-transparent aria-selected:bg-panel aria-selected:text-panel-ink night:aria-selected:bg-highlight night:aria-selected:text-highlight-ink"
            >
              {a.label}
            </button>
          ))}
        </div>

        <div
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${area.id}`}
          tabIndex={0}
          className="mt-8 rounded-brand"
        >
          <h3 className="font-heading text-2xl font-semibold text-heading">{area.label}</h3>
          <p className="mt-3 text-lg leading-relaxed">{area.body}</p>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {tiers.map((tier) => {
              const values = AREA_FEATURES[area.id]
                .map((k) => (tier.features[k] ? `${featureLabels[k]}: ${tier.features[k]}` : null))
                .filter(Boolean);
              return (
                <div key={tier.id} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
                  <dt className="font-semibold text-heading">{tier.name}</dt>
                  <dd>{values.length ? values.join(" · ") : "Not included"}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>

      <ServiceIllustration area={area.id} label={area.label} />
    </div>
  );
}
