// WCAG 2.1 contrast checks for brand colour pairs and the hero text over the
// Lagos-time water palette. Run: npm run check:contrast
import {
  LAGOS_KEYS,
  RIPPLE_GLINT,
  STAGE_PALETTES,
  WATER_HIGHLIGHT,
  paletteAtMinute,
} from "../src/lib/lagos-time.ts";

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = ([r, g, b]) => {
  const f = (c) => {
    c /= 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

const C = {
  primary: hex("#004AAD"),
  navy: hex("#0B1F3F"),
  mist: hex("#E8F0FA"),
  accent: hex("#2EC4D6"),
  white: hex("#FFFFFF"),
};

let failed = 0;
const row = (label, r, min) => {
  const ok = r >= min;
  if (!ok) failed++;
  console.log(`${ok ? "pass" : "FAIL"}  ${r.toFixed(2).padStart(5)}:1  (needs ${min})  ${label}`);
};

console.log("Brand pairs (normal text needs 4.5, large text and UI parts need 3)");
row("Oasis Blue on white", ratio(C.primary, C.white), 4.5);
row("Deep Navy on white", ratio(C.navy, C.white), 4.5);
row("Oasis Blue on Mist", ratio(C.primary, C.mist), 4.5);
row("Deep Navy on Mist", ratio(C.navy, C.mist), 4.5);
row("White on Oasis Blue", ratio(C.white, C.primary), 4.5);
row("White on Deep Navy", ratio(C.white, C.navy), 4.5);
row("Mist on Deep Navy", ratio(C.mist, C.navy), 4.5);
console.log("info  Oasis Blue on Deep Navy:", ratio(C.primary, C.navy).toFixed(2), "(not used for text or controls)");
console.log("info  Oasis Aqua on white:", ratio(C.accent, C.white).toFixed(2), "(never used as text on white)");

// Brightest point the shader can reach: base + highlight + ripple glints.
const brightest = (p) =>
  p.base.map((v, i) => Math.min(255, v + p.light[i] * (WATER_HIGHLIGHT + RIPPLE_GLINT) * p.glow));

console.log("\nHero text over the water, every 10 minutes of the Lagos day (worst case, before the text scrim)");
let worstWhite = { r: Infinity }, worstMist = { r: Infinity };
for (let m = 0; m < 1440; m += 10) {
  const bg = brightest(paletteAtMinute(m, LAGOS_KEYS, STAGE_PALETTES));
  const w = ratio(C.white, bg);
  const s = ratio(C.mist, bg);
  if (w < worstWhite.r) worstWhite = { r: w, m };
  if (s < worstMist.r) worstMist = { r: s, m };
}
const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
row(`White hero text and secondary button, worst at ${hhmm(worstWhite.m)} Lagos`, worstWhite.r, 4.5);
console.log(`info  Mist on the water, worst at ${hhmm(worstMist.m)} Lagos: ${worstMist.r.toFixed(2)} (so hero body text uses white)`);
row("Oasis Blue text on white primary button", ratio(C.primary, C.white), 4.5);

if (failed) {
  console.error(`\n${failed} check(s) failed.`);
  process.exit(1);
}
console.log("\nAll checks passed.");
