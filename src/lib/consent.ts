"use client";

import { useSyncExternalStore } from "react";

/** The visitor's cookie choice, kept in their own browser (strictly necessary). */
export const CONSENT_STORAGE_KEY = "bo:consent";
export type ConsentChoice = "granted" | "denied";

const CHANGE = "bo:consent-change";
const OPEN = "bo:open-cookie-settings";

export function readConsent(): ConsentChoice | null {
  try {
    const v = localStorage.getItem(CONSENT_STORAGE_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {}
  window.dispatchEvent(new Event(CHANGE));
}

function subscribe(cb: () => void) {
  window.addEventListener(CHANGE, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CHANGE, cb);
    window.removeEventListener("storage", cb);
  };
}

/** undefined on the server and during hydration; null when the visitor hasn't chosen. */
export function useConsent(): ConsentChoice | null | undefined {
  return useSyncExternalStore(subscribe, readConsent, () => undefined);
}

/** Reopens the cookie choices (the footer's "Cookie settings" link). */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN));
}

export function onOpenCookieSettings(cb: () => void) {
  window.addEventListener(OPEN, cb);
  return () => window.removeEventListener(OPEN, cb);
}
