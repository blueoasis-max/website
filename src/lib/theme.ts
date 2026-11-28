import {
  DAWN_SAND,
  DUSK_SAND,
  STAGE_KEYS,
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

/**
 * The semantic colour roles of Blue_Oasis_Colours.md (section 3). Each becomes a
 * CSS variable of the same name in kebab case (`textMuted` → `--text-muted`), and
 * components use those, never raw colours. Every pair used for text or controls
 * is checked by `npm run check:contrast`, day and night.
 */
export type SiteTokens = {
  /** Page ground */
  bg: RGB;
  /** Cards and surfaces (also alternate sections) */
  surface: RGB;
  /** Body text */
  text: RGB;
  /** Secondary text, captions */
  textMuted: RGB;
  /** Headings and the logo */
  heading: RGB;
  /** Links (always underlined in running text) */
  link: RGB;
  /** Filled buttons (book a call, send), and the text on them. Calm brand colours:
   *  the founders asked on 28 Nov 2026 for the accent to be less prominent. */
  cta: RGB;
  ctaInk: RGB;
  /** Tangerine / Ember: small details only (status dot, the hero dusk glow), and the text on it */
  accent: RGB;
  accentInk: RGB;
  /** Badges and chips, and the text on them */
  highlight: RGB;
  highlightInk: RGB;
  /** Feature panels, and the text on them */
  panel: RGB;
  panelInk: RGB;
  /** Outline buttons: border and text */
  outline: RGB;
  /** Hairlines and borders (decorative), drawn at `borderAlpha` */
  border: RGB;
  borderAlpha: number;
  /** Focus ring (3 px) */
  focusRing: RGB;
  /** Ask Oasis: the visitor's chat bubbles (section 5, rule 6) */
  bubble: RGB;
};

const BLUE: RGB = [0, 74, 173];
const SAND: RGB = [243, 230, 211];
const WHITE: RGB = [255, 255, 255];
const NAVY: RGB = [11, 31, 63];

/** "Desert Dusk": warm sand, Oasis Blue water, a tangerine sun. */
const DAY: SiteTokens = {
  bg: SAND,
  surface: WHITE,
  text: NAVY,
  textMuted: [74, 74, 85],
  heading: BLUE,
  link: BLUE,
  cta: BLUE,
  ctaInk: WHITE,
  accent: [255, 122, 61],
  accentInk: NAVY,
  highlight: WHITE,
  highlightInk: NAVY,
  panel: NAVY,
  panelInk: SAND,
  outline: BLUE,
  border: NAVY,
  borderAlpha: 0.15,
  focusRing: BLUE,
  bubble: SAND,
};

/** "Desert Night": a midnight sky, an ember lantern and a little Moon Yellow. */
const NIGHT: SiteTokens = {
  bg: NAVY,
  surface: [20, 41, 79],
  text: SAND,
  textMuted: [185, 195, 214],
  heading: WHITE,
  link: [111, 168, 255],
  cta: SAND,
  ctaInk: NAVY,
  accent: [255, 138, 76],
  accentInk: NAVY,
  highlight: [255, 210, 63],
  highlightInk: NAVY,
  panel: BLUE,
  panelInk: WHITE,
  outline: [111, 168, 255],
  border: SAND,
  borderAlpha: 0.18,
  focusRing: [255, 210, 63],
  bubble: [29, 55, 101],
};

/**
 * Tokens for each stage of the Lagos day (Blue_Oasis_Colours.md, section 4):
 * the sand ground is paler at dawn and slightly deeper at dusk; evening and
 * night share the night palette (only the hero glow differs).
 */
export const SITE_TOKENS: Record<Stage, SiteTokens> = {
  dawn: { ...DAY, bg: DAWN_SAND, bubble: DAWN_SAND },
  day: DAY,
  dusk: { ...DAY, bg: DUSK_SAND, bubble: DUSK_SAND },
  evening: NIGHT,
  night: NIGHT,
};

export type ThemeConfig = {
  keys: StageKeys;
  siteTokens: Record<Stage, SiteTokens>;
  heroPalettes: Record<Stage, Palette>;
};

export const THEME_CONFIG: ThemeConfig = {
  keys: STAGE_KEYS,
  siteTokens: SITE_TOKENS,
  heroPalettes: STAGE_PALETTES,
};

export type ResolvedTheme = { site: SiteTokens; hero: Palette; family: Family };

export const THEME_STORAGE_KEY = "bo:theme";

/** theme-color meta (browser toolbar): Sand by day, Midnight by night. */
export const THEME_COLOR = { light: "#F3E6D3", dark: "#0B1F3F" } as const;

// resolveTheme and applyTheme are serialised into the inline <head> script, so
// they must stay self-contained (dependencies arrive as parameters).

/** Auto follows Lagos time; Light and Dark are the day and night palettes. */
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
    site: blend(minute, cfg.keys, cfg.siteTokens),
    hero: blend(minute, cfg.keys, cfg.heroPalettes),
    family: familyAt(minute),
  };
}

export function applyTheme(root: HTMLElement, theme: ResolvedTheme, pref: ThemePref) {
  const c = (x: readonly number[]) => `rgb(${Math.round(x[0])} ${Math.round(x[1])} ${Math.round(x[2])})`;
  const site = theme.site as unknown as Record<string, readonly number[] | number>;
  for (const k in site) {
    const v = site[k];
    if (typeof v === "number") continue;
    const name = `--${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`;
    root.style.setProperty(
      name,
      k === "border" ? c(v).replace(")", ` / ${Math.round((site.borderAlpha as number) * 1000) / 1000})`) : c(v),
    );
  }
  root.style.setProperty("--hero-base", c(theme.hero.base));
  root.style.setProperty("--hero-glow", c(theme.hero.glow));
  root.style.setProperty("--hero-glow-amt", String(Math.round(theme.hero.glowAmt * 1000) / 1000));
  root.style.colorScheme = theme.family;
  root.dataset.family = theme.family;
  root.dataset.theme = theme.family === "light" ? "day" : "night";
  root.dataset.heroSet = theme.family === "light" ? "day" : "night";
  root.dataset.themePref = pref;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme.family === "light" ? "#F3E6D3" : "#0B1F3F");
}

/** Runs in <head> before first paint so every page opens in the right colours. */
export const themeScript = `(function(){try{var p="auto";try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");if(s==="light"||s==="dark")p=s}catch(e){}var r=(${resolveTheme.toString()})((${lagosMinutes.toString()})(new Date()),p,${JSON.stringify(
  THEME_CONFIG,
)},${blendAt.toString()},${familyAtMinute.toString()});(${applyTheme.toString()})(document.documentElement,r,p)}catch(e){}})();`;

/** CSS variables for a fixed set of tokens (used to preview a stage inside one element). */
export function siteCssVars(tokens: SiteTokens): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(tokens)) {
    if (typeof v === "number") continue;
    const rgb = `${v[0]} ${v[1]} ${v[2]}`;
    out[`--${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`] =
      k === "border" ? `rgb(${rgb} / ${tokens.borderAlpha})` : `rgb(${rgb})`;
  }
  return out;
}
