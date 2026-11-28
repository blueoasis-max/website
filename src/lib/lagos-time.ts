export type RGB = readonly [number, number, number];

export type Stage = "dawn" | "day" | "dusk" | "night";

export type StageKeys = ReadonlyArray<readonly [number, Stage]>;

/** Hero water colours. */
export type Palette = {
  deep: RGB;
  base: RGB;
  light: RGB;
  warm: RGB;
  warmAmt: number;
  glow: number;
};

/**
 * Hero water colours for each stage of the Lagos day. White hero text must
 * stay readable on every one of these, including the blends between them;
 * `npm run check:contrast` verifies that.
 */
export const STAGE_PALETTES: Record<Stage, Palette> = {
  dawn: { deep: [6, 48, 120], base: [18, 76, 164], light: [170, 200, 240], warm: [0, 0, 0], warmAmt: 0, glow: 0.7 },
  day: { deep: [0, 52, 130], base: [0, 74, 173], light: [150, 190, 240], warm: [0, 0, 0], warmAmt: 0, glow: 1 },
  dusk: { deep: [6, 32, 86], base: [14, 54, 128], light: [120, 160, 230], warm: [214, 140, 96], warmAmt: 0.22, glow: 1 },
  night: { deep: [6, 18, 40], base: [11, 31, 63], light: [70, 132, 224], warm: [0, 0, 0], warmAmt: 0, glow: 1.25 },
};

/**
 * The hero background: `base`, a soft `light` highlight rising from the bottom at this
 * strength, and (from 17:00) the warm dusk tint at `warmAmt`. Must match the gradients
 * on the hero section in src/components/hero/home-hero.tsx; check-contrast uses it.
 */
export const HERO_HIGHLIGHT = 0.18;

/**
 * Hero minute-of-day anchors (Lagos time). Between two anchors of the same
 * stage the palette holds; between different stages it blends. Stage windows
 * follow the build document: dawn 06:30–08:00, day 08:00–17:00, dusk 17:00–18:30,
 * night 18:30–06:30, with each blend centred on the boundary. The hero is always dark, so it can
 * blend continuously all day.
 */
export const HERO_KEYS: StageKeys = [
  [0, "night"],
  [360, "night"],
  [420, "dawn"],
  [450, "dawn"],
  [510, "day"],
  [990, "day"],
  [1050, "dusk"],
  [1080, "dusk"],
  [1140, "night"],
  [1440, "night"],
];

// The functions from here to the end of the file are also serialised into the
// inline <head> script (see theme.ts), so each must stay self-contained: no
// imports and no references to anything outside its own body or parameters.

export function lagosMinutes(date: Date = new Date()): number {
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Lagos",
      hour: "numeric",
      minute: "numeric",
      hourCycle: "h23",
    }).formatToParts(date);
    const h = Number(parts.find((p) => p.type === "hour")?.value);
    const m = Number(parts.find((p) => p.type === "minute")?.value);
    if (Number.isFinite(h) && Number.isFinite(m)) return h * 60 + m;
  } catch {}
  // Lagos is UTC+1 all year (no daylight saving).
  return ((date.getUTCHours() + 1) % 24) * 60 + date.getUTCMinutes();
}

/** Day of the week in Lagos, 0 = Sunday … 6 = Saturday. */
export function lagosWeekday(date: Date = new Date()): number {
  // Lagos is UTC+1 all year (no daylight saving).
  return new Date(date.getTime() + 3600_000).getUTCDay();
}

/**
 * Blends any per-stage palette (numbers and number arrays) at a minute of the
 * day, using minute anchors. Smoothstep easing between anchors.
 */
export function blendAt<T extends Record<string, number | readonly number[]>>(
  minute: number,
  keys: StageKeys,
  palettes: Record<Stage, T>,
): T {
  const m = ((minute % 1440) + 1440) % 1440;
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (m < a[0] || m > b[0]) continue;
    const raw = b[0] === a[0] ? 0 : (m - a[0]) / (b[0] - a[0]);
    const t = raw * raw * (3 - 2 * raw);
    const pa = palettes[a[1]];
    const pb = palettes[b[1]];
    const out: Record<string, number | number[]> = {};
    for (const k in pa) {
      const x = pa[k];
      const y = pb[k];
      out[k] =
        typeof x === "number"
          ? x + ((y as number) - x) * t
          : (x as readonly number[]).map((v, j) => v + ((y as readonly number[])[j] - v) * t);
    }
    return out as T;
  }
  return palettes.night;
}

/** Light family 06:30–18:30 Lagos (dawn, day); dark family otherwise (dusk, night). */
export function familyAtMinute(minute: number): "light" | "dark" {
  const m = ((minute % 1440) + 1440) % 1440;
  return m >= 390 && m < 1110 ? "light" : "dark";
}
