// Services and packages (founders' Blue_Oasis_Services_and_Packages.md, 1 December 2026), from one editable
// file: src/content/services.json. Every price is in US dollars. The founders publish the proposed prices
// with "Prices may change"; the Growth and Premium automation setup fee is mentioned without a number
// until they confirm it.

import data from "./services.json";

export type Billing = "one-time" | "monthly";
export type PriceCell = { amount: number };

export type Package = {
  id: string;
  tier: "Starter" | "Growth" | "Premium";
  billing: Billing;
  price: PriceCell;
  /** A one-time setup fee applies (amount confirmed on the strategy call). */
  setupFee?: boolean;
  bestFor: string;
  includes: string[];
  notIncluded: string[];
  addOns: string[];
};

export type Step = { title: string; body: string };

export type Service = {
  id: string;
  name: string;
  shortName: string;
  outcome: string;
  note?: string;
  howItWorks?: { step: string; body: string }[];
  packages: Package[];
};

export type CustomService = {
  id: string;
  name: string;
  shortName: string;
  outcome: string;
  price: string;
  quoteNote: string;
  examples: string[];
  steps: Step[];
};

export const SERVICES = data.services as Service[];
export const CUSTOM = data.custom as CustomService;
/** Tabs and switcher order: the five packaged services, then Custom. */
export const SERVICE_TABS: readonly { id: string; name: string; shortName: string; outcome: string }[] = [...SERVICES, CUSTOM];

export const PRICING = {
  intro: data.intro,
  industries: data.industries,
  disclaimer: data.disclaimer,
  cta: data.cta,
  setupFeeNote: data.setupFeeNote,
};

export const GETTING_STARTED = data.gettingStarted as Step[];
export const HOW_WE_WORK = data.howWeWork as Step[];

/** "$997". */
export function formatPrice(cell: PriceCell | null | undefined): string | null {
  return cell ? `$${cell.amount.toLocaleString("en-US")}` : null;
}

/** "$997 one-time" or "$750/month". */
export function formatPackagePrice(p: Pick<Package, "price" | "billing">): string {
  return `${formatPrice(p.price)}${p.billing === "monthly" ? "/month" : " one-time"}`;
}

/** A service's entry package (Starter), for "From …" lines. */
export function fromPackage(s: Service): Package {
  return s.packages[0];
}

/** "AI Automation & Business Systems — Growth": the text that pre-fills the booking's package question. */
export const bookingName = (s: Pick<Service, "name">, p: Pick<Package, "tier">) => `${s.name} — ${p.tier}`;

export const findService = (id: string) => SERVICES.find((s) => s.id === id);
