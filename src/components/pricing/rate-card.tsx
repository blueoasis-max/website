import { PRICING } from "@/content/pricing";
import { Price } from "./price";
import { toneClass, toneFor } from "@/lib/tones";

export function RateCard() {
  const { title, items } = PRICING.rateCard;
  return (
    <div className="overflow-hidden rounded-brand border border-line bg-surface">
      <table className="w-full border-collapse text-left">
        <caption className="border-b border-line p-5 text-left font-heading text-lg font-semibold text-heading sm:px-8">
          {title}
        </caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">Item</th>
            <th scope="col">Price</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {items.map((row, i) => (
            <tr key={row.item} className={`${toneClass(toneFor(undefined, i))} flex flex-col gap-1 px-5 py-4 sm:table-row sm:px-0`}>
              <th scope="row" className="font-normal sm:py-4 sm:pl-8">
                {row.item}
              </th>
              <td className="font-heading text-[1.1875rem] font-bold text-heading sm:py-4 sm:pr-8 sm:text-right">
                <Price priced={row.price} className="bo-grad-text" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
