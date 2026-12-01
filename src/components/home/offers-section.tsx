import Link from "next/link";
import { BookCallButton } from "@/components/booking/book-call-button";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow, Heading, Lead, Section } from "@/components/ui/layout";
import { HOME_SECTIONS } from "@/content/home";
import { CUSTOM, formatPackagePrice, fromPackage, PRICING, SERVICES } from "@/content/pricing";
import { toneClass, toneFor } from "@/lib/tones";

const CARDS = [
  ...SERVICES.map((s) => ({ id: s.id, name: s.name, outcome: s.outcome, from: `From ${formatPackagePrice(fromPackage(s))}` })),
  { id: CUSTOM.id, name: CUSTOM.name, outcome: CUSTOM.outcome, from: CUSTOM.price },
];

/**
 * "What we offer": the six services from the founders' catalogue (1 December 2026), each with its outcome
 * and starting price, linking to its tab on the Services page.
 */
export function OffersSection() {
  const copy = HOME_SECTIONS.offers;

  return (
    <Section tone="alt" labelledBy="offers-title">
      <Eyebrow>{copy.eyebrow}</Eyebrow>
      <Heading id="offers-title" className="mt-4 max-w-[26ch]">
        {copy.heading}
      </Heading>
      <Lead className="mt-5 max-w-2xl">{copy.intro}</Lead>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((c) => (
          <li key={c.id} className={`bo-grad-top ${toneClass(toneFor(c.id))} group relative flex flex-col rounded-brand border border-line bg-surface p-6 transition-shadow hover:shadow-lg sm:p-7`}>
            <h3 className="font-heading text-xl leading-snug font-semibold text-heading">
              <Link href={`/services#${c.id}`} className="after:absolute after:inset-0 after:content-[''] group-hover:underline">
                {c.name}
              </Link>
            </h3>
            <p className="mt-3 flex-1 leading-relaxed">{c.outcome}</p>
            <p className="mt-5 font-heading font-semibold text-heading">{c.from}</p>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
        <BookCallButton source="home-offers">Book a free strategy call</BookCallButton>
        <ButtonLink href="/pricing" variant="secondary" data-cta="home-offers:/pricing">
          See every package
        </ButtonLink>
        <p className="text-sm text-muted">All prices are in US dollars. {PRICING.disclaimer}</p>
      </div>
    </Section>
  );
}
