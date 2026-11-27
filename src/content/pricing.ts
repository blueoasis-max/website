import data from "./pricing.json";

export type Currency = "NGN" | "USD";
export const CURRENCIES: Currency[] = ["NGN", "USD"];

export type PriceCell = { amount: number; prefix?: string; suffix?: string } | { text: string };
export type Priced = Record<Currency, PriceCell | null>;

export type AiPackage = {
  id: string;
  name: string;
  billing: string;
  price: Priced;
  listPrice?: Priced;
  priceNote?: string;
  includes: string[];
};

export type RetainerFeatureKey = keyof typeof data.retainers.featureLabels;

export type RetainerTier = {
  id: string;
  name: string;
  bestFor: string;
  price: Priced;
  adSpendSeparate?: boolean;
  features: Record<RetainerFeatureKey, string | null>;
};

export type RateCardItem = { item: string } & Record<Currency, PriceCell>;

export const PRICING = {
  disclaimer: data.disclaimer,
  cta: data.cta,
  foundingOffer: data.foundingOffer as { headline: string; detail: string; spotsLeft: number | null },
  aiPackages: data.aiFollowUp.packages as AiPackage[],
  rateCard: data.aiFollowUp.rateCard as { title: string; items: RateCardItem[] },
  retainers: {
    nairaNote: data.retainers.nairaNote,
    adSpendNote: data.retainers.adSpendNote,
    tiers: data.retainers.tiers as RetainerTier[],
    featureLabels: data.retainers.featureLabels as Record<RetainerFeatureKey, string>,
  },
  addOns: data.addOns,
};

const SYMBOL: Record<Currency, string> = { NGN: "₦", USD: "$" };

/** "₦200,000", "From $1,500/month", or the cell's text. */
export function formatPrice(cell: PriceCell | null | undefined, currency: Currency): string | null {
  if (!cell) return null;
  if ("text" in cell) return cell.text;
  const n = cell.amount.toLocaleString("en-US");
  return `${cell.prefix ? `${cell.prefix} ` : ""}${SYMBOL[currency]}${n}${cell.suffix ?? ""}`;
}
