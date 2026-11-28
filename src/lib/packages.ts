import { PRICING, type PriceCell } from "@/content/pricing";

/**
 * Every package a visitor can book, in one list: the three AI follow-up
 * packages and the three growth retainer tiers, all read from pricing.json.
 * Ask Oasis refers to them by id; `bookingName` is the value that pre-fills
 * the Cal.com `package` question (the same text the pricing cards send).
 */
export type PackageKind = "ai-follow-up" | "growth-retainer";

export type PackageInfo = {
  id: string;
  kind: PackageKind;
  name: string;
  bookingName: string;
  /** "One-time", "Monthly", or who a retainer is best for. */
  note: string;
  price: PriceCell | null;
  /** A few lines on what's included, for compact cards. */
  highlights: string[];
};

export const PACKAGES: PackageInfo[] = [
  ...PRICING.aiPackages.map(
    (p): PackageInfo => ({
      id: p.id,
      kind: "ai-follow-up",
      name: p.name,
      bookingName: `AI follow-up — ${p.name}`,
      note: p.priceNote ? `${p.billing} · ${p.priceNote}` : p.billing,
      price: p.price,
      highlights: p.includes.slice(0, 3),
    }),
  ),
  ...PRICING.retainers.tiers.map(
    (t): PackageInfo => ({
      id: t.id,
      kind: "growth-retainer",
      name: t.name,
      bookingName: `Growth retainer — ${t.name}`,
      note: `Best for: ${t.bestFor.charAt(0).toLowerCase()}${t.bestFor.slice(1)}`,
      price: t.price,
      highlights: [
        `${PRICING.retainers.featureLabels.platforms}: ${t.features.platforms}`,
        `${PRICING.retainers.featureLabels.contentAssets}: ${t.features.contentAssets}`,
        `${PRICING.retainers.featureLabels.shortVideos}: ${t.features.shortVideos}`,
      ],
    }),
  ),
];

export const PACKAGE_IDS = PACKAGES.map((p) => p.id) as [string, ...string[]];

export function findPackage(id: string | null | undefined): PackageInfo | undefined {
  return id ? PACKAGES.find((p) => p.id === id) : undefined;
}
