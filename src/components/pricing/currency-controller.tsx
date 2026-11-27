"use client";

import { useLayoutEffect } from "react";
import { detectCurrencyNow } from "@/lib/use-currency";

/**
 * React's dev-mode remount clears the data-currency attribute the inline
 * <head> script set on <html>; this restores it. No-op in production.
 */
export function CurrencyController() {
  useLayoutEffect(() => {
    if (!document.documentElement.dataset.currency) {
      document.documentElement.dataset.currency = detectCurrencyNow();
    }
  }, []);
  return null;
}
