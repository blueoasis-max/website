import { CUSTOM, formatPackagePrice, HOW_WE_WORK, PRICING, SERVICES } from "@/content/pricing";

const TIERS = ["Starter", "Growth", "Premium"] as const;

/** Every service's three prices in one table; each service name opens its tab above. */
export function PriceSummary({ captionId }: { captionId: string }) {
  return (
    <div className="overflow-x-auto rounded-brand border border-line bg-surface">
      <table aria-labelledby={captionId} className="w-full min-w-[40rem] border-collapse text-left">
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="px-5 py-4 font-heading text-sm font-semibold text-muted">
              Service
            </th>
            {TIERS.map((t) => (
              <th key={t} scope="col" className="px-5 py-4 font-heading text-sm font-semibold text-muted">
                {t}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {SERVICES.map((s) => (
            <tr key={s.id}>
              <th scope="row" className="px-5 py-4 font-semibold">
                <a href={`#${s.id}`} className="text-link underline decoration-1 underline-offset-4 hover:decoration-2">
                  {s.name}
                </a>
              </th>
              {TIERS.map((t) => {
                const p = s.packages.find((x) => x.tier === t);
                return (
                  <td key={t} className="px-5 py-4 whitespace-nowrap">
                    {p ? formatPackagePrice(p) : "—"}
                    {p?.setupFee ? (
                      <span className="block text-xs text-muted">plus setup fee</span>
                    ) : null}
                  </td>
                );
              })}
            </tr>
          ))}
          <tr>
            <th scope="row" className="px-5 py-4 font-semibold">
              <a href={`#${CUSTOM.id}`} className="text-link underline decoration-1 underline-offset-4 hover:decoration-2">
                {CUSTOM.name}
              </a>
            </th>
            <td colSpan={3} className="px-5 py-4">
              {CUSTOM.price}
            </td>
          </tr>
        </tbody>
      </table>
      <p className="border-t border-line px-5 py-3 text-sm text-muted">All prices are in US dollars. {PRICING.disclaimer}</p>
    </div>
  );
}

/** The founders' general service policies, in short (full text in the terms). */
export function HowWeWork() {
  return (
    <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
      {HOW_WE_WORK.map((p) => (
        <div key={p.title} className="border-t border-line pt-5">
          <dt className="font-heading text-lg font-semibold text-heading">{p.title}</dt>
          <dd className="mt-2 leading-relaxed">{p.body}</dd>
        </div>
      ))}
    </dl>
  );
}
