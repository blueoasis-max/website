"use client";

import { track } from "./analytics";
import { useMemo, useSyncExternalStore } from "react";
import { blendAt, familyAtMinute, lagosMinutes } from "@/lib/lagos-time";
import {
  THEME_CONFIG,
  THEME_STORAGE_KEY,
  applyTheme,
  resolveTheme,
  type ResolvedTheme,
  type ThemePref,
} from "@/lib/theme";

const CHANGE_EVENT = "bo:theme-change";
const CLOCK_MS = 60 * 1000;

function subscribeClock(onChange: () => void) {
  const id = window.setInterval(onChange, CLOCK_MS);
  return () => window.clearInterval(id);
}

/** Minute of the day in Lagos, refreshed every minute. -1 during server rendering and hydration. */
export function useLagosMinute(): number {
  return useSyncExternalStore(subscribeClock, lagosMinutes, () => -1);
}

export function readThemePref(): ThemePref {
  try {
    const v = localStorage.getItem(THEME_STORAGE_KEY);
    return v === "light" || v === "dark" ? v : "auto";
  } catch {
    return "auto";
  }
}

function subscribePref(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function useThemePref(): ThemePref {
  return useSyncExternalStore(subscribePref, readThemePref, () => "auto");
}

export function setThemePref(pref: ThemePref) {
  track("theme_switch", { theme: pref });
  try {
    if (pref === "auto") localStorage.removeItem(THEME_STORAGE_KEY);
    else localStorage.setItem(THEME_STORAGE_KEY, pref);
  } catch {}
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function computeTheme(minute: number, pref: ThemePref): ResolvedTheme {
  return resolveTheme(minute, pref, THEME_CONFIG, blendAt, familyAtMinute);
}

/** The current theme, or null until the client knows the Lagos time (avoids a wrong first frame). */
export function useResolvedTheme(): ResolvedTheme | null {
  const minute = useLagosMinute();
  const pref = useThemePref();
  return useMemo(() => (minute < 0 ? null : computeTheme(minute, pref)), [minute, pref]);
}

/** Applies a theme to <html>; when the light/dark family changes, fades colours briefly. */
export function applyThemeToDocument(theme: ResolvedTheme, pref: ThemePref) {
  const root = document.documentElement;
  const familyChanged = root.dataset.family !== undefined && root.dataset.family !== theme.family;
  const still =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches || root.dataset.motion === "paused";
  if (familyChanged && !still) {
    root.dataset.themeAnimating = "true";
    window.setTimeout(() => delete root.dataset.themeAnimating, 1300);
  }
  applyTheme(root, theme, pref);
}
