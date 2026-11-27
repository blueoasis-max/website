"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  LAGOS_KEYS,
  STAGE_HERO_SET,
  STAGE_PALETTES,
  heroSetAtMinute,
  lagosMinutes,
  paletteAtMinute,
  type Palette,
  type Stage,
} from "@/lib/lagos-time";

const REFRESH_MS = 2 * 60 * 1000;

function subscribeClock(onChange: () => void) {
  const id = window.setInterval(onChange, REFRESH_MS);
  return () => window.clearInterval(id);
}

const readMinute = () => lagosMinutes();
const serverMinute = () => -1;

/** Minute of the day in Lagos, refreshed every two minutes. -1 during server rendering. */
export function useLagosMinute(): number {
  return useSyncExternalStore(subscribeClock, readMinute, serverMinute);
}

/** The hero palette and photo set for the current Lagos time, or a fixed stage when overridden. */
export function useLagosHero(override?: Stage): { palette: Palette; heroSet: "day" | "night" | null } {
  const minute = useLagosMinute();
  return useMemo(() => {
    if (override) return { palette: STAGE_PALETTES[override], heroSet: STAGE_HERO_SET[override] };
    if (minute < 0) return { palette: STAGE_PALETTES.day, heroSet: null };
    return { palette: paletteAtMinute(minute, LAGOS_KEYS, STAGE_PALETTES), heroSet: heroSetAtMinute(minute) };
  }, [override, minute]);
}
