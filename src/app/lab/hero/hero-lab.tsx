"use client";

import { useState } from "react";
import { HomeHero, type HeroVariant } from "@/components/hero/home-hero";
import type { HeroImageSets } from "@/content/hero-images";
import type { Stage } from "@/lib/lagos-time";

const VARIANTS: { value: HeroVariant; label: string }[] = [
  { value: "combined", label: "Combined" },
  { value: "ripple", label: "Ripple only" },
  { value: "stream", label: "Stream only" },
];

const STAGES: { value: Stage | "live"; label: string }[] = [
  { value: "live", label: "Live (Lagos)" },
  { value: "dawn", label: "Dawn" },
  { value: "day", label: "Day" },
  { value: "dusk", label: "Dusk" },
  { value: "night", label: "Night" },
];

function Choice<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-1 text-xs font-semibold uppercase tracking-wider text-navy/70">{legend}</legend>
      <div className="flex flex-wrap gap-1">
        {options.map((o) => (
          <label
            key={o.value}
            className="cursor-pointer rounded-[6px] border border-primary/30 px-2.5 py-1.5 text-sm has-checked:border-primary has-checked:bg-primary has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-primary"
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="sr-only"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function HeroLab({ images }: { images: HeroImageSets }) {
  const [variant, setVariant] = useState<HeroVariant>("combined");
  const [stage, setStage] = useState<Stage | "live">("live");

  return (
    <>
      <HomeHero
        key={variant}
        images={images}
        variant={variant}
        stage={stage === "live" ? undefined : stage}
      />
      <aside
        aria-label="Hero lab controls"
        className="fixed right-4 bottom-4 z-40 w-[min(22rem,calc(100vw-2rem))] space-y-3 rounded-brand border border-mist bg-white p-4 text-navy shadow-lg"
      >
        <p className="text-sm font-semibold">Hero experiment (not public)</p>
        <Choice legend="Version" name="variant" options={VARIANTS} value={variant} onChange={setVariant} />
        <Choice legend="Time of day" name="stage" options={STAGES} value={stage} onChange={setStage} />
      </aside>
    </>
  );
}
