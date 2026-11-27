import { BookCallButton } from "@/components/booking/book-call-button";
import { Price } from "@/components/pricing/price";
import { PRICING, type Priced } from "@/content/pricing";

type Item = { id: string; name: string; note: string; price: Priced; packageName: string };

/** Compact package row for the Services page; full detail lives on /pricing. */
export function PackageSummary({
  items,
  source,
  headingLevel = 3,
}: {
  items: Item[];
  source: string;
  /** Heading level for each package name, one below the section heading. */
  headingLevel?: 3 | 4;
}) {
  const H = headingLevel === 3 ? "h3" : "h4";
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <li key={item.id} className="flex flex-col rounded-brand border border-line bg-surface p-6">
          <H className="font-heading text-xl font-semibold text-heading">{item.name}</H>
          <p className="mt-1 text-muted">{item.note}</p>
          <p className="mt-4 font-heading text-2xl font-bold text-heading">
            <Price priced={item.price} fallback={{ NGN: PRICING.retainers.nairaNote }} />
          </p>
          <div className="mt-auto pt-6">
            <BookCallButton source={source} packageName={item.packageName} className="w-full">
              {PRICING.cta}
            </BookCallButton>
          </div>
        </li>
      ))}
    </ul>
  );
}

export const AI_SUMMARY: Item[] = PRICING.aiPackages.map((p) => ({
  id: p.id,
  name: p.name,
  note: p.priceNote ?? p.billing,
  price: p.price,
  packageName: `AI follow-up — ${p.name}`,
}));

export const RETAINER_SUMMARY: Item[] = PRICING.retainers.tiers.map((t) => ({
  id: t.id,
  name: t.name,
  note: `Best for: ${t.bestFor.charAt(0).toLowerCase()}${t.bestFor.slice(1)}`,
  price: t.price,
  packageName: `Growth retainer — ${t.name}`,
}));
