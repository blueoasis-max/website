import { BookCallButton } from "@/components/booking/book-call-button";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow, Heading, Section } from "@/components/ui/layout";
import { HOME_SECTIONS } from "@/content/home";
import { AI_FOLLOW_UP, GROWTH_RETAINERS, RETAINER_AREAS } from "@/content/offers";

function Tick() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-1 size-4 shrink-0 text-heading" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 8.5 6.5 12 13 4.5" />
    </svg>
  );
}

export function OffersSection() {
  const copy = HOME_SECTIONS.offers;
  const offers = [
    {
      id: "ai-follow-up",
      name: AI_FOLLOW_UP.name,
      headline: AI_FOLLOW_UP.headline,
      summary: AI_FOLLOW_UP.summary,
      points: AI_FOLLOW_UP.howItWorks.map((s) => `${s.step}: ${s.body}`),
      note: AI_FOLLOW_UP.firstFit,
      href: "/services#ai-follow-up",
    },
    {
      id: "growth-retainers",
      name: GROWTH_RETAINERS.name,
      headline: GROWTH_RETAINERS.headline,
      summary: GROWTH_RETAINERS.summary,
      points: RETAINER_AREAS.map((a) => a.label),
      note: "Foundation, Growth, and Scale & Authority — from getting structured to scaling across markets.",
      href: "/services#growth-retainers",
    },
  ];

  return (
    <Section tone="alt" labelledBy="offers-title">
      <Eyebrow>{copy.eyebrow}</Eyebrow>
      <Heading id="offers-title" className="mt-4 max-w-[24ch]">
        {copy.heading}
      </Heading>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {offers.map((o) => (
          <article
            key={o.id}
            aria-labelledby={`${o.id}-title`}
            className="flex flex-col rounded-brand border border-line bg-surface p-6 sm:p-10"
          >
            <p className="font-heading text-xs font-medium uppercase tracking-[0.2em] text-muted">{o.name}</p>
            <h3 id={`${o.id}-title`} className="mt-3 font-heading text-2xl font-semibold leading-tight text-heading sm:text-[1.75rem]">
              {o.headline}
            </h3>
            <p className="mt-4 text-lg leading-relaxed">{o.summary}</p>
            <ul className="mt-6 space-y-3">
              {o.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <Tick />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-muted">{o.note}</p>
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <ButtonLink href={o.href} variant="secondary" data-cta={`home-offer:${o.href}`}>
                See how it works
              </ButtonLink>
              <BookCallButton source={`home-offer-${o.id}`} packageName={o.name}>
                Book a call to get started
              </BookCallButton>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
