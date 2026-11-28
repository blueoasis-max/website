import {
  HERO_KEYS,
  STAGE_PALETTES,
  blendAt,
  familyAtMinute,
  lagosMinutes,
  type Palette,
  type RGB,
  type Stage,
  type StageKeys,
} from "./lagos-time.ts";

export type ThemePref = "auto" | "light" | "dark";
export type Family = "light" | "dark";

/** Site colour roles. Every pair used for text or controls is checked by `npm run check:contrast`. */
export type SiteTokens = {
  /** Page background */
  bg: RGB;
  /** Alternate section background */
  alt: RGB;
  /** Cards and panels */
  surface: RGB;
  /** Body text */
  ink: RGB;
  /** Secondary text */
  muted: RGB;
  /** Headings and the logo */
  heading: RGB;
  /** Links (always underlined in running text) */
  link: RGB;
  /** Hairlines and borders (decorative) */
  line: RGB;
  /** Primary button background and its text */
  btn: RGB;
  btnInk: RGB;
  /** Secondary button outline and text */
  btn2: RGB;
  /** Focus ring */
  focus: RGB;
};

const NAVY: RGB = [11, 31, 63];
const BLUE: RGB = [0, 74, 173];
const MIST: RGB = [232, 240, 250];
const WHITE: RGB = [255, 255, 255];
const SLATE: RGB = [61, 79, 107];

/**
 * Light family (dawn, day): white/Mist pages, Oasis Blue headings, links and
 * buttons. Dark family (dusk, night): deep blue/Deep Navy pages, white and
 * Mist text, links and buttons (Oasis Blue fails contrast on navy).
 */
export const SITE_TOKENS: Record<Stage, SiteTokens> = {
  dawn: {
    bg: MIST, alt: WHITE, surface: WHITE, ink: NAVY, muted: SLATE, heading: BLUE, link: BLUE,
    line: [196, 212, 236], btn: BLUE, btnInk: WHITE, btn2: BLUE, focus: BLUE,
  },
  day: {
    bg: WHITE, alt: MIST, surface: WHITE, ink: NAVY, muted: SLATE, heading: BLUE, link: BLUE,
    line: [208, 222, 240], btn: BLUE, btnInk: WHITE, btn2: BLUE, focus: BLUE,
  },
  dusk: {
    bg: [12, 40, 92], alt: [16, 49, 106], surface: [22, 58, 120], ink: MIST, muted: [196, 212, 236], heading: WHITE,
    link: WHITE, line: [58, 92, 148], btn: WHITE, btnInk: BLUE, btn2: MIST, focus: WHITE,
  },
  night: {
    bg: NAVY, alt: [16, 40, 78], surface: [21, 48, 92], ink: MIST, muted: [190, 205, 228], heading: WHITE,
    link: WHITE, line: [52, 78, 120], btn: WHITE, btnInk: BLUE, btn2: MIST, focus: WHITE,
  },
};

/**
 * Site anchors. Within a family the colours blend gradually (dawn→day
 * 07:30–08:30, dusk→night 19:00–20:00). Between families (06:30 and 18:30, roughly
 * Lagos sunrise and sunset, as the build document decides) they
 * switch, because no blend from a light page to a dark one keeps text at
 * WCAG AA contrast all the way through; the switch is a short colour fade.
 */
export const SITE_KEYS: StageKeys = [
  [0, "night"],
  [389, "night"],
  [390, "dawn"],
  [450, "dawn"],
  [510, "day"],
  [1109, "day"],
  [1110, "dusk"],
  [1140, "dusk"],
  [1200, "night"],
  [1440, "night"],
];

export type ThemeConfig = {
  siteKeys: StageKeys;
  siteTokens: Record<Stage, SiteTokens>;
  heroKeys: StageKeys;
  heroPalettes: Record<Stage, Palette>;
};

export const THEME_CONFIG: ThemeConfig = {
  siteKeys: SITE_KEYS,
  siteTokens: SITE_TOKENS,
  heroKeys: HERO_KEYS,
  heroPalettes: STAGE_PALETTES,
};

export type ResolvedTheme = { site: SiteTokens; hero: Palette; family: Family };

export const THEME_STORAGE_KEY = "bo:theme";

// resolveTheme and applyTheme are serialised into the inline <head> script, so
// they must stay self-contained (dependencies arrive as parameters).

export function resolveTheme(
  minute: number,
  pref: ThemePref,
  cfg: ThemeConfig,
  blend: typeof blendAt,
  familyAt: typeof familyAtMinute,
): ResolvedTheme {
  if (pref === "light") return { site: cfg.siteTokens.day, hero: cfg.heroPalettes.day, family: "light" };
  if (pref === "dark") return { site: cfg.siteTokens.night, hero: cfg.heroPalettes.night, family: "dark" };
  return {
    site: blend(minute, cfg.siteKeys, cfg.siteTokens),
    hero: blend(minute, cfg.heroKeys, cfg.heroPalettes),
    family: familyAt(minute),
  };
}

export function applyTheme(root: HTMLElement, theme: ResolvedTheme, pref: ThemePref) {
  const c = (x: readonly number[]) => `${Math.round(x[0])} ${Math.round(x[1])} ${Math.round(x[2])}`;
  const site = theme.site as Record<string, readonly number[]>;
  for (const k in site) root.style.setProperty(`--c-${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`, c(site[k]));
  root.style.setProperty("--hero-deep", c(theme.hero.deep));
  root.style.setProperty("--hero-base", c(theme.hero.base));
  root.style.setProperty("--hero-light", c(theme.hero.light));
  root.style.setProperty("--hero-warm", c(theme.hero.warm));
  root.style.setProperty("--hero-warm-amt", String(Math.round(theme.hero.warmAmt * 1000) / 1000));
  root.style.colorScheme = theme.family;
  root.dataset.family = theme.family;
  root.dataset.heroSet = theme.family === "light" ? "day" : "night";
  root.dataset.themePref = pref;
}

/** Runs in <head> before first paint so every page opens in the right colours. */
export const themeScript = `(function(){try{var p="auto";try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");if(s==="light"||s==="dark")p=s}catch(e){}var r=(${resolveTheme.toString()})((${lagosMinutes.toString()})(new Date()),p,${JSON.stringify(
  THEME_CONFIG,
)},${blendAt.toString()},${familyAtMinute.toString()});(${applyTheme.toString()})(document.documentElement,r,p)}catch(e){}})();`;

/** CSS variables for a fixed set of site tokens (used to preview a stage inside one element). */
export function siteCssVars(tokens: SiteTokens): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(tokens)) {
    out[`--c-${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`] = `${v[0]} ${v[1]} ${v[2]}`;
  }
  return out;
}

export function heroCssVars(p: Palette): Record<string, string> {
  const c = (x: RGB) => `${Math.round(x[0])} ${Math.round(x[1])} ${Math.round(x[2])}`;
  return {
    "--hero-deep": c(p.deep),
    "--hero-base": c(p.base),
    "--hero-light": c(p.light),
    "--hero-warm": c(p.warm),
    "--hero-warm-amt": String(Math.round(p.warmAmt * 1000) / 1000),
  };
}
