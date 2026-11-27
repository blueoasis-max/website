"use client";

import { useSyncExternalStore } from "react";
import { track } from "@/lib/analytics";
import { COUNTRY_COOKIE, CURRENCY_STORAGE_KEY, detectCurrency, type Currency } from "@/lib/currency";

const CHANGE_EVENT = "bo:currency-change";

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function read(): Currency | null {
  const v = document.documentElement.dataset.currency;
  return v === "NGN" || v === "USD" ? v : null;
}

/** The currency prices are shown in, or null before hydration. */
export function useCurrency(): Currency | null {
  return useSyncExternalStore(subscribe, read, () => null);
}

export function setCurrency(currency: Currency) {
  try {
    localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
  } catch {}
  document.documentElement.dataset.currency = currency;
  track("currency_toggle", { currency });
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Same decision as the inline <head> script; used to re-apply it after React's dev remount. */
export function detectCurrencyNow(): Currency {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(CURRENCY_STORAGE_KEY);
  } catch {}
  const m = document.cookie.match(new RegExp(`(?:^|; )${COUNTRY_COOKIE}=([A-Z]{2})`));
  let tz = "";
  try {
    tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  } catch {}
  return detectCurrency(stored, m ? m[1] : null, navigator.languages || [navigator.language], tz);
}
