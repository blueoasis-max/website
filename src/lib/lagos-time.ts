export type RGB = readonly [number, number, number];

export type Stage = "dawn" | "day" | "dusk" | "night";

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

/** How strongly the water's highlights and ripple glints add `light` (times `glow`). */
export const WATER_HIGHLIGHT = 0.12;
export const RIPPLE_GLINT = 0.07;

/**
 * Minute-of-day anchors (Lagos time). Between two anchors of the same stage the
 * palette holds; between different stages it blends, so the change is gradual.
 * Stage windows follow the build document: dawn 05–08, day 08–17, dusk 17–20,
 * night 20–05, with each blend centred on the boundary.
 */
export const LAGOS_KEYS: ReadonlyArray<readonly [number, Stage]> = [
  [0, "night"],
  [270, "night"],
  [330, "dawn"],
  [450, "dawn"],
  [510, "day"],
  [990, "day"],
  [1050, "dusk"],
  [1170, "dusk"],
  [1230, "night"],
  [1440, "night"],
];

// The functions from here to paletteCssVars are also serialised into the inline <head> script
// (see lagosThemeScript), so they must stay self-contained: no imports, no
// references to anything outside their own bodies.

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

export function paletteAtMinute(
  minute: number,
  keys: ReadonlyArray<readonly [number, Stage]>,
  palettes: Record<Stage, Palette>,
): Palette {
  const m = ((minute % 1440) + 1440) % 1440;
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (m < a[0] || m > b[0]) continue;
    const raw = b[0] === a[0] ? 0 : (m - a[0]) / (b[0] - a[0]);
    const t = raw * raw * (3 - 2 * raw);
    const pa = palettes[a[1]];
    const pb = palettes[b[1]];
    const mix = (x: RGB, y: RGB): RGB => [
      x[0] + (y[0] - x[0]) * t,
      x[1] + (y[1] - x[1]) * t,
      x[2] + (y[2] - x[2]) * t,
    ];
    return {
      deep: mix(pa.deep, pb.deep),
      base: mix(pa.base, pb.base),
      light: mix(pa.light, pb.light),
      warm: mix(pa.warm, pb.warm),
      warmAmt: pa.warmAmt + (pb.warmAmt - pa.warmAmt) * t,
      glow: pa.glow + (pb.glow - pa.glow) * t,
    };
  }
  return palettes.night;
}

/** Which hero photo set to show: daytime photos 05:00–17:00 Lagos, night photos otherwise. */
export function heroSetAtMinute(minute: number): "day" | "night" {
  const m = ((minute % 1440) + 1440) % 1440;
  return m >= 300 && m < 1020 ? "day" : "night";
}

export const STAGE_HERO_SET: Record<Stage, "day" | "night"> = {
  dawn: "day",
  day: "day",
  dusk: "night",
  night: "night",
};

export function paletteCssVars(p: Palette): Record<string, string> {
  const c = (x: RGB) => `${Math.round(x[0])} ${Math.round(x[1])} ${Math.round(x[2])}`;
  return {
    "--hero-deep": c(p.deep),
    "--hero-base": c(p.base),
    "--hero-light": c(p.light),
  };
}

/** Runs in <head> before first paint so the hero opens in the right colours. */
export const lagosThemeScript = `(function(){try{var d=document.documentElement,m=(${lagosMinutes.toString()})(new Date());var p=(${paletteAtMinute.toString()})(m,${JSON.stringify(
  LAGOS_KEYS,
)},${JSON.stringify(STAGE_PALETTES)});var v=(${paletteCssVars.toString()})(p);for(var k in v)d.style.setProperty(k,v[k]);d.dataset.heroSet=(${heroSetAtMinute.toString()})(m);}catch(e){}})();`;
