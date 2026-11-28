import { formatPrice, type PriceCell } from "@/content/pricing";

type Props = {
  priced: PriceCell | null;
  /** Shown when there is no price. */
  fallback?: string;
  className?: string;
};

/** A price in US dollars (the site shows dollars only), or the fallback text. */
export function Price({ priced, fallback, className = "" }: Props) {
  const price = formatPrice(priced) ?? fallback;
  if (!price) return null;
  return <span className={className}>{price}</span>;
}
