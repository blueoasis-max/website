"use client";

import { useId, useRef, useState } from "react";
import { BookCallButton } from "@/components/booking/book-call-button";
import { CALCULATOR as copy } from "@/content/calculator";
import { track } from "@/lib/analytics";
import type { Currency } from "@/lib/currency";
import { setCurrency, useCurrency } from "@/lib/use-currency";

const SYMBOL: Record<Currency, string> = { NGN: "₦", USD: "$" };

function parse(value: string): number | null {
  if (value.trim() === "") return null;
  const n = Number(value.replace(/,/g, ""));
  return Number.isFinite(n) && n >= 0 ? n : NaN;
}

function money(amount: number, currency: Currency) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function MissedEnquiryCalculator({ source }: { source: string }) {
  const id = useId();
  const siteCurrency = useCurrency();
  const currency: Currency = siteCurrency ?? "USD";
  const [missed, setMissed] = useState("");
  const [value, setValue] = useState("");
  const tracked = useRef(false);

  const m = parse(missed);
  const v = parse(value);
  const missedError = Number.isNaN(m) ? "Enter a number of 0 or more." : null;
  const valueError = Number.isNaN(v) ? "Enter an amount of 0 or more." : null;
  const ready = m !== null && v !== null && !missedError && !valueError;
  const yearly = ready ? (m as number) * (v as number) * copy.weeksPerYear : null;

  const onFirstUse = () => {
    if (!tracked.current) {
      tracked.current = true;
      track("calculator_used", { source });
    }
  };

  const field =
    "mt-2 block min-h-12 w-full rounded-brand border border-muted bg-bg px-4 text-lg text-ink aria-invalid:border-2 aria-invalid:border-heading";

  return (
    <div className="rounded-brand border border-line bg-surface p-6 sm:p-8">
      <form noValidate onSubmit={(e) => e.preventDefault()} className="space-y-6">
        <div>
          <label htmlFor={`${id}-missed`} className="font-semibold text-heading">
            {copy.missedLabel}
          </label>
          <input
            id={`${id}-missed`}
            inputMode="numeric"
            autoComplete="off"
            value={missed}
            onChange={(e) => {
              setMissed(e.target.value);
              onFirstUse();
            }}
            aria-invalid={missedError ? true : undefined}
            aria-describedby={missedError ? `${id}-missed-error` : undefined}
            placeholder="e.g. 5"
            className={field}
          />
          {missedError ? (
            <p id={`${id}-missed-error`} className="mt-2 text-sm font-semibold text-heading">
              {missedError}
            </p>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
          <div>
            <label htmlFor={`${id}-value`} className="font-semibold text-heading">
              {copy.valueLabel}
            </label>
            <div className="relative">
              <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 mt-1 -translate-y-1/2 text-lg text-muted">
                {SYMBOL[currency]}
              </span>
              <input
                id={`${id}-value`}
                inputMode="decimal"
                autoComplete="off"
                value={value}
                onChange={(e) => {
                  setValue(e.target.value);
                  onFirstUse();
                }}
                aria-invalid={valueError ? true : undefined}
                aria-describedby={valueError ? `${id}-value-error` : undefined}
                placeholder={currency === "NGN" ? "e.g. 50,000" : "e.g. 200"}
                className={`${field} pl-9`}
              />
            </div>
            {valueError ? (
              <p id={`${id}-value-error`} className="mt-2 text-sm font-semibold text-heading">
                {valueError}
              </p>
            ) : null}
          </div>
          <div>
            <label htmlFor={`${id}-currency`} className="font-semibold text-heading">
              {copy.currencyLabel}
            </label>
            <select
              id={`${id}-currency`}
              value={currency}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              className={`${field} sm:w-32`}
            >
              <option value="NGN">₦ NGN</option>
              <option value="USD">$ USD</option>
            </select>
          </div>
        </div>
      </form>

      <div className="mt-8 border-t border-line pt-6">
        <p className="text-sm font-semibold text-muted">{copy.resultLabel}</p>
        <output htmlFor={`${id}-missed ${id}-value`} aria-live="polite" className="mt-2 block">
          {yearly !== null ? (
            <span className="font-heading text-4xl font-bold text-heading sm:text-5xl">
              <span className="text-2xl font-semibold">up to </span>
              {money(yearly, currency)}
            </span>
          ) : (
            <span className="text-lg text-muted">{copy.emptyResult}</span>
          )}
        </output>
        <ul className="mt-4 space-y-1 text-sm text-muted">
          {copy.assumptions.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        <BookCallButton source={source} className="mt-6 w-full sm:w-auto">
          {copy.cta}
        </BookCallButton>
      </div>
    </div>
  );
}
