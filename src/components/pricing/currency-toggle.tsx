"use client";

import type { Currency } from "@/lib/currency";
import { setCurrency, useCurrency } from "@/lib/use-currency";

const OPTIONS: { value: Currency; label: string; long: string }[] = [
  { value: "NGN", label: "₦ NGN", long: "Nigerian naira" },
  { value: "USD", label: "$ USD", long: "US dollars" },
];

/** Visible NGN / USD switch. The choice is remembered on this device. */
export function CurrencyToggle({ className = "" }: { className?: string }) {
  const current = useCurrency();
  return (
    <fieldset className={`inline-flex items-center gap-3 ${className}`}>
      <legend className="sr-only">Show prices in</legend>
      <span aria-hidden="true" className="text-sm font-semibold text-muted">
        Show prices in
      </span>
      <span className="inline-flex rounded-brand border border-line p-0.5">
        {OPTIONS.map((o) => (
          <label
            key={o.value}
            className="cursor-pointer rounded-[6px] px-4 py-2 text-sm font-semibold text-heading has-checked:bg-btn has-checked:text-btn-ink has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[var(--focus-ring)]"
          >
            <input
              type="radio"
              name="currency"
              value={o.value}
              checked={current === o.value}
              onChange={() => setCurrency(o.value)}
              className="sr-only"
            />
            <span aria-hidden="true">{o.label}</span>
            <span className="sr-only">{o.long}</span>
          </label>
        ))}
      </span>
    </fieldset>
  );
}
