export type RGB = readonly [number, number, number];

/**
 * Stages of the Lagos day (Blue_Oasis_Colours.md, section 4). Dawn, day and dusk
 * use the day palette ("Desert Dusk"); evening and night use the night palette
 * ("Desert Night"). The switch between the two is at 06:30 and 18:30.
 */
export type Stage = "dawn" | "day" | "dusk" | "evening" | "night";

export type StageKeys = ReadonlyArray<readonly [number, Stage]>;

/**
 * Hero background colours: the page ground (`base`) and a soft glow rising from
 * the bottom edge (`glow` at strength `glowAmt`), as Blue_Oasis_Colours.md
 * describes for the hero: blue water by day, a tangerine dusk glow, a faint ember
 * glow in early night, and Sky Blue "moonlight on water" at night. Must match the
 * gradient on the hero section in src/components/hero/home-hero.tsx;
 * check-contrast uses it.
 */
export type Palette = {
  base: RGB;
  glow: RGB;
  glowAmt: number;
};

const SAND: RGB = [243, 230, 211];
const MIDNIGHT: RGB = [11, 31, 63];
/** Sand blended a little toward white: the softer, paler morning. */
export const DAWN_SAND: RGB = [248, 240, 229];
/** Sand deepened slightly for late afternoon. */
export const DUSK_SAND: RGB = [238, 222, 199];

export const STAGE_PALETTES: Record<Stage, Palette> = {
  dawn: { base: DAWN_SAND, glow: [59, 120, 208], glowAmt: 0.08 },
  day: { base: SAND, glow: [59, 120, 208], glowAmt: 0.12 },
  dusk: { base: DUSK_SAND, glow: [255, 122, 61], glowAmt: 0.2 },
  evening: { base: MIDNIGHT, glow: [255, 138, 76], glowAmt: 0.15 },
  night: { base: MIDNIGHT, glow: [111, 168, 255], glowAmt: 0.14 },
};

/**
 * Minute-of-day anchors (Lagos time), shared by the site colours and the hero.
 * Between two anchors of the same stage the colours hold; between different
 * stages of the same family they blend (dawn → day 07:30–08:30, day → dusk
 * 16:30–17:30, evening → night 19:00–20:00). Between families (06:30 and
 * 18:30) they switch, with a short fade, because no blend from a light page to
 * a dark one keeps text at WCAG AA contrast.
 */
export const STAGE_KEYS: StageKeys = [
  [0, "night"],
  [389, "night"],
  [390, "dawn"],
  [450, "dawn"],
  [510, "day"],
  [990, "day"],
  [1050, "dusk"],
  [1109, "dusk"],
  [1110, "evening"],
  [1140, "evening"],
  [1200, "night"],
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
