import { BookCallButton } from "@/components/booking/book-call-button";
import { PRICING } from "@/content/pricing";
import { Price } from "./price";
import { QuestionLink } from "./question-link";

/** Question prompts shown beside particular packages. */
const PROMPTS: Record<string, string[]> = {
  starter: ["get-started"],
  care: ["care-plan", "messaging-fees"],
  premium: ["extras"],
};

function Tick() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-1 size-4 shrink-0 text-heading" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 8.5 6.5 12 13 4.5" />
    </svg>
  );
}

export function AiPackages({ source = "pricing-card" }: { source?: string }) {
  return (
    <ul className="grid gap-6 lg:grid-cols-3">
      {PRICING.aiPackages.map((pkg) => (
        <li key={pkg.id} className="flex flex-col rounded-brand border border-line bg-surface p-6 sm:p-8">
          <article aria-labelledby={`pkg-${pkg.id}`} className="flex flex-1 flex-col">
            <p className="font-heading text-xs font-medium uppercase tracking-[0.2em] text-muted">{pkg.billing}</p>
            <h3 id={`pkg-${pkg.id}`} className="mt-2 font-heading text-2xl font-semibold text-heading">
              {pkg.name}
            </h3>
            <p className="mt-5 font-heading text-[1.75rem] leading-tight font-bold text-heading">
              <Price priced={pkg.price} />
            </p>
            {pkg.listPrice ? (
              <p className="mt-1 text-muted">
                List price <Price priced={pkg.listPrice} className="line-through" />
                <span className="sr-only"> (before the founding discount)</span>
              </p>
            ) : null}
            {pkg.priceNote ? <p className="mt-1 text-sm text-muted">{pkg.priceNote}</p> : null}

            <ul className="mt-6 space-y-3">
              {pkg.includes.map((item) => (
                <li key={item} className="flex gap-3">
                  <Tick />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {PROMPTS[pkg.id] ? (
              <div className="mt-6 flex flex-col items-start gap-2">
                {PROMPTS[pkg.id].map((id) => (
                  <QuestionLink key={id} id={id} />
                ))}
              </div>
            ) : null}

            <div className="mt-auto pt-8">
              <BookCallButton source={source} packageName={`AI follow-up — ${pkg.name}`} className="w-full">
                {PRICING.cta}
              </BookCallButton>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
