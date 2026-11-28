import { RevealList } from "@/components/motion/reveal-list";
import { Eyebrow, Heading, Section } from "@/components/ui/layout";
import { VALUES } from "@/content/company";
import { HOME_SECTIONS } from "@/content/home";
import type { CSSProperties } from "react";
import { toneClass, toneFor } from "@/lib/tones";

/**
 * The five values spell OASIS, echoing the logo's wide geometric capitals.
 * When the strip scrolls into view, the tiles rise in one after another, each
 * letter lifts out of a mask and a short rule draws under it, so the word
 * OASIS spells itself out (founders' request, 28 November 2026).
 */
export function ValuesSection() {
  const copy = HOME_SECTIONS.values;
  return (
    <Section tone="alt" labelledBy="values-title">
      <Eyebrow>{copy.eyebrow}</Eyebrow>
      <Heading id="values-title" className="mt-4">
        {copy.heading}
      </Heading>
      <RevealList className="mt-12 grid gap-px overflow-hidden rounded-brand border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
        {VALUES.map((v, i) => (
          <li
            key={`${v.letter}-${i}`}
            className={`bo-rv ${toneClass(toneFor(undefined, i))} flex gap-5 bg-surface p-6 sm:block sm:p-7`}
            style={{ "--i": i } as CSSProperties}
          >
            <span aria-hidden="true" className="block w-10 shrink-0 sm:w-auto">
              <span className="bo-letter-mask">
                <span className="bo-letter bo-grad-text font-heading text-4xl font-bold leading-none sm:text-5xl">{v.letter}</span>
              </span>
              <span className="bo-letter-rule bo-grad-fill mt-3 block h-1 w-8 rounded-full" />
            </span>
            <div>
              <h3 className="font-heading text-lg font-semibold text-heading sm:mt-5">{v.name}</h3>
              <p className="mt-2 leading-relaxed">{v.meaning}</p>
            </div>
          </li>
        ))}
      </RevealList>
    </Section>
  );
}
