import type { MeadowPaletteOverrides } from "../components/site/meadow-rise-footer";

/**
 * The footer's hills in brand colours (build document, section 5) instead of the
 * component's green meadow (founders, 28 November 2026). Used by site-footer.tsx and
 * checked by `npm run check:contrast`.
 */

/**
 * By day: a white-to-Mist sky over hills from pale Mist through Oasis Blue to Deep Navy.
 * The far two ridges stay pale: the headline and supporting line overlap them.
 */
export const FOOTER_DAY = {
  sky: ["#ffffff", "#e8f0fa"],
  haze: "#dbe7f6",
  glow: "#ffffff",
  hills: [
    ["#e6eef9", "#d6e3f5"],
    ["#c9daf1", "#b3cbec"],
    ["#8db0df", "#6d97d3"],
    ["#2f66b3", "#1b54a3"],
    ["#0f3f80", "#0b2f63"],
    ["#0b2650", "#0b1f3f"],
  ],
  ground: "#0b1f3f",
  ink: "#004aad",
  sub: "#24344f",
  pill: "#004aad",
  pillInk: "#ffffff",
  text: "#e8f0fa",
  muted: "#a9bbd6",
  line: "rgba(232, 240, 250, 0.16)",
  night: false,
} satisfies MeadowPaletteOverrides;

/** At night: a Deep Navy sky with a moon glow over a moonlit blue range. */
export const FOOTER_NIGHT = {
  sky: ["#0b1f3f", "#16305c"],
  haze: "#1b3563",
  glow: "#c9d8ff",
  hills: [
    ["#2c4a7a", "#22406e"],
    ["#1f3b68", "#18325c"],
    ["#17305a", "#12284e"],
    ["#112650", "#0e2044"],
    ["#0d1f42", "#0a1936"],
    ["#09172f", "#06101f"],
  ],
  ground: "#06101f",
  ink: "#ffffff",
  sub: "#bccde4",
  pill: "#ffffff",
  pillInk: "#004aad",
  text: "#e8f0fa",
  muted: "#9fb2cf",
  line: "rgba(232, 240, 250, 0.13)",
  night: true,
} satisfies MeadowPaletteOverrides;
