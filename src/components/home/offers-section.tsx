import { BookCallButton } from "@/components/booking/book-call-button";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow, Heading, Lead, Section } from "@/components/ui/layout";
import { TextLink } from "@/components/ui/text-link";
import { HOME_SECTIONS } from "@/content/home";
import { AI_FOLLOW_UP, GROWTH_RETAINERS, RETAINER_AREAS } from "@/content/offers";
import { PRICING } from "@/content/pricing";
import { toneClass, toneFor } from "@/lib/tones";

function Tick() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-1 size-4 shrink-0 text-heading" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 8.5 6.5 12 13 4.5" />
    </svg>
  );
}

/**
 * Every offer on one screen (founders' request, 28 November 2026): AI follow-up
 * as the lead card, the five growth services beside it, and the one-off
 * projects underneath.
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

      <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-8">
        <article aria-labelledby="offer-ai-title" className="bo-grad-top bo-tone-1 flex flex-col rounded-brand border border-line bg-surface p-6 sm:p-10">
          <p className="font-heading text-xs font-medium uppercase tracking-[0.2em] text-muted">{AI_FOLLOW_UP.name}</p>
          <h3 id="offer-ai-title" className="mt-3 font-heading text-2xl font-semibold leading-tight text-heading sm:text-[1.75rem]">
            {AI_FOLLOW_UP.headline}
          </h3>
          <p className="mt-4 text-lg leading-relaxed">{AI_FOLLOW_UP.summary}</p>
          <ul className="mt-6 space-y-3">
            {AI_FOLLOW_UP.howItWorks.map((s) => (
              <li key={s.step} className="flex gap-3">
                <Tick />
                <span>
                  <strong className="font-semibold text-heading">{s.step}:</strong> {s.body}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-muted">{AI_FOLLOW_UP.firstFit}</p>
          <div className="mt-auto flex flex-wrap gap-3 pt-8">
            <ButtonLink href="/services#ai-follow-up" variant="secondary" data-cta="home-offer:/services#ai-follow-up">
              See how it works
            </ButtonLink>
            <BookCallButton source="home-offer-ai-follow-up" packageName={AI_FOLLOW_UP.name}>
              Book a call to get started
            </BookCallButton>
          </div>
        </article>

        <div aria-labelledby="offer-services-title" role="group" className="bo-grad-top bo-tone-0 rounded-brand border border-line bg-surface p-6 sm:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 id="offer-services-title" className="font-heading text-xs font-medium uppercase tracking-[0.2em] text-muted">
              {copy.servicesHeading}
            </h3>
            <p className="text-sm text-muted">{copy.servicesNote}</p>
          </div>
          <ol className="mt-2 divide-y divide-line">
            {RETAINER_AREAS.map((area, i) => (
              <li key={area.id} className={`${toneClass(toneFor(undefined, i))} grid grid-cols-[2.75rem_1fr] gap-x-3 py-5 last:pb-0`}>
                <span aria-hidden="true" className="font-heading text-2xl leading-none font-bold">
                  <span className="bo-grad-text">
                  {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <div>
                  <h4 className="font-heading text-lg font-semibold text-heading">{area.label}</h4>
                  <p className="mt-1 leading-relaxed">{area.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/services#growth-retainers" variant="secondary" data-cta="home-offer:/services#growth-retainers">
              See what&apos;s included
            </ButtonLink>
            <BookCallButton source="home-offer-growth-retainers" packageName={GROWTH_RETAINERS.name}>
              Book a call to get started
            </BookCallButton>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 rounded-brand border border-line bg-surface p-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
        <p className="font-semibold text-heading">{copy.addOnsLabel}</p>
        <ul className="flex flex-wrap gap-2">
          {PRICING.addOns.items.map((item) => (
            <li key={item} className="rounded-full border border-line px-3 py-1 text-sm">
              {item}
            </li>
          ))}
        </ul>
        <TextLink href="/services#add-ons" className="sm:ml-auto">
          About add-ons
        </TextLink>
      </div>
    </Section>
  );
}
