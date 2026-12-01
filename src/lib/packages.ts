import { bookingName, CUSTOM, formatPackagePrice, SERVICES, type PriceCell } from "@/content/pricing";

/**
 * Every package a visitor can book, in one list: Starter, Growth and Premium of each of the five packaged
 * services, plus custom projects, all read from services.json. Ask Oasis refers to them by id;
 * `bookingName` is the value that pre-fills the Cal.com `package` question (the same text the pricing
 * cards send).
 */
export type PackageInfo = {
  id: string;
  serviceId: string;
  name: string;
  bookingName: string;
  /** "$997 one-time", "$750/month" or "Custom quote". */
  priceLabel: string;
  /** A one-time setup fee applies (amount confirmed on the strategy call). */
  setupFee: boolean;
  /** Who it's best for. */
  note: string;
  price: PriceCell | null;
  /** A few lines on what's included, for compact cards. */
  highlights: string[];
};

export const PACKAGES: PackageInfo[] = [
  ...SERVICES.flatMap((s) =>
    s.packages.map(
      (p): PackageInfo => ({
        id: p.id,
        serviceId: s.id,
        name: `${s.shortName} ${p.tier}`,
        bookingName: bookingName(s, p),
        priceLabel: formatPackagePrice(p),
        setupFee: !!p.setupFee,
        note: `Best for: ${p.bestFor.charAt(0).toLowerCase()}${p.bestFor.slice(1)}`,
        price: p.price,
        highlights: p.includes.slice(0, 3),
      }),
    ),
  ),
  {
    id: CUSTOM.id,
    serviceId: CUSTOM.id,
    name: CUSTOM.name,
    bookingName: CUSTOM.name,
    priceLabel: CUSTOM.price,
    setupFee: false,
    note: CUSTOM.quoteNote,
    price: null,
    highlights: CUSTOM.examples.slice(0, 3),
  },
];

export const PACKAGE_IDS = PACKAGES.map((p) => p.id) as [string, ...string[]];

export function findPackage(id: string | null | undefined): PackageInfo | undefined {
  return id ? PACKAGES.find((p) => p.id === id) : undefined;
}
