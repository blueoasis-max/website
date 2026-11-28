import data from "./pricing.json";

/** Every price is in US dollars (founders' decision, 28 November 2026). */
export type PriceCell = { amount: number; prefix?: string; suffix?: string } | { text: string };

export type AiPackage = {
  id: string;
  name: string;
  billing: string;
  price: PriceCell;
  listPrice?: PriceCell;
  priceNote?: string;
  includes: string[];
};

export type RetainerFeatureKey = keyof typeof data.retainers.featureLabels;

export type RetainerTier = {
  id: string;
  name: string;
  bestFor: string;
  price: PriceCell | null;
  adSpendSeparate?: boolean;
  features: Record<RetainerFeatureKey, string | null>;
};

export type RateCardItem = { item: string; price: PriceCell };

export const PRICING = {
  disclaimer: data.disclaimer,
  cta: data.cta,
  foundingOffer: data.foundingOffer as { headline: string; detail: string; spotsLeft: number | null },
  aiPackages: data.aiFollowUp.packages as AiPackage[],
  rateCard: data.aiFollowUp.rateCard as { title: string; items: RateCardItem[] },
  retainers: {
    adSpendNote: data.retainers.adSpendNote,
    tiers: data.retainers.tiers as RetainerTier[],
    featureLabels: data.retainers.featureLabels as Record<RetainerFeatureKey, string>,
  },
  addOns: data.addOns,
};

/** "$997", "From $1,500/month", or the cell's text. */
export function formatPrice(cell: PriceCell | null | undefined): string | null {
  if (!cell) return null;
  if ("text" in cell) return cell.text;
  const n = cell.amount.toLocaleString("en-US");
  return `${cell.prefix ? `${cell.prefix} ` : ""}$${n}${cell.suffix ?? ""}`;
}
