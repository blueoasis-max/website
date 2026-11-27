import { formatPrice, type Priced } from "@/content/pricing";

type Props = {
  priced: Priced;
  /** Shown in place of a missing price in that currency (e.g. "Contact us for naira pricing"). */
  fallback?: Partial<Record<"NGN" | "USD", string>>;
  className?: string;
};

/**
 * Renders the price in both currencies; CSS shows the one chosen on <html
 * data-currency>. Without JavaScript both show, separated by a dot. Hidden
 * prices are display:none, so screen readers only hear the visible one.
 */
export function Price({ priced, fallback = {}, className = "" }: Props) {
  const cell = (cur: "NGN" | "USD") => {
    const price = formatPrice(priced[cur], cur);
    if (price) return <span data-cur={cur}>{price}</span>;
    if (fallback[cur]) {
      return (
        <span data-cur={cur} className="text-lg font-semibold">
          {fallback[cur]}
        </span>
      );
    }
    return null;
  };
  const ngn = cell("NGN");
  const usd = cell("USD");
  return (
    <span className={className}>
      {ngn}
      {ngn && usd ? (
        <span data-cur-sep aria-hidden="true">
          {" · "}
        </span>
      ) : null}
      {usd}
    </span>
  );
}
