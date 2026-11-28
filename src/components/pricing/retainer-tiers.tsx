import { BookCallButton } from "@/components/booking/book-call-button";
import { PRICING, type RetainerFeatureKey } from "@/content/pricing";
import { Price } from "./price";
import { toneClass, toneFor } from "@/lib/tones";

const ORDER: RetainerFeatureKey[] = [
  "platforms",
  "contentAssets",
  "shortVideos",
  "strategy",
  "strategySessions",
  "paidAdvertising",
  "funnels",
  "executiveAdvisory",
  "reporting",
];

/** Growth retainer tiers, priced in US dollars. */
export function RetainerTiers({ source = "pricing-card" }: { source?: string }) {
  const { tiers, featureLabels, adSpendNote } = PRICING.retainers;
  return (
    <ul className="grid gap-6 lg:grid-cols-3">
      {tiers.map((tier) => (
        <li key={tier.id} className={`bo-grad-top ${toneClass(toneFor(tier.id))} flex flex-col rounded-brand border border-line bg-surface p-6 sm:p-8`}>
          <article aria-labelledby={`tier-${tier.id}`} className="flex flex-1 flex-col">
            <h3 id={`tier-${tier.id}`} className="font-heading text-2xl font-semibold text-heading">
              {tier.name}
            </h3>
            <p className="mt-1 text-muted">Best for: {tier.bestFor.charAt(0).toLowerCase() + tier.bestFor.slice(1)}</p>
            <p data-price className="mt-5 font-heading text-[1.75rem] leading-tight font-bold text-heading">
              <Price priced={tier.price} fallback="Priced on request" className="bo-grad-text" />
            </p>
            {tier.adSpendSeparate ? <p className="mt-1 text-sm text-muted">{adSpendNote}</p> : null}

            <dl className="mt-6 divide-y divide-line border-y border-line">
              {ORDER.map((key) => (
                <div key={key} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-4 py-3">
                  <dt className="text-sm text-muted">{featureLabels[key]}</dt>
                  <dd className="text-sm">
                    {tier.features[key] ?? (
                      <>
                        <span aria-hidden="true">—</span>
                        <span className="sr-only">Not included</span>
                      </>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto pt-8">
              <BookCallButton source={source} packageName={`Growth retainer — ${tier.name}`} className="w-full">
                {PRICING.cta}
              </BookCallButton>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
