// WCAG 2.1 contrast checks for the brand colours, every site theme palette
// (each minute of the Lagos day, plus the Light and Dark choices), the button hover
// gradients, and the hero text over the hero background. Run: npm run check:contrast
import {
  HERO_HIGHLIGHT,
  HERO_KEYS,
  STAGE_PALETTES,
  blendAt,
  familyAtMinute,
} from "../src/lib/lagos-time.ts";
import { SITE_TOKENS, THEME_CONFIG, resolveTheme } from "../src/lib/theme.ts";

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
const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

let failed = 0;
const row = (label, r, min) => {
  const ok = r >= min;
  if (!ok) failed++;
  console.log(`${ok ? "pass" : "FAIL"}  ${r.toFixed(2).padStart(5)}:1  (needs ${min})  ${label}`);
};

const C = {
  primary: hex("#004AAD"),
  navy: hex("#0B1F3F"),
  mist: hex("#E8F0FA"),
  accent: hex("#2EC4D6"),
  white: hex("#FFFFFF"),
};

console.log("Brand pairs");
row("Oasis Blue on white", ratio(C.primary, C.white), 4.5);
row("Deep Navy on white", ratio(C.navy, C.white), 4.5);
row("Oasis Blue on Mist", ratio(C.primary, C.mist), 4.5);
row("White on Deep Navy", ratio(C.white, C.navy), 4.5);
row("Mist on Deep Navy", ratio(C.mist, C.navy), 4.5);
console.log("info  Oasis Blue on Deep Navy:", ratio(C.primary, C.navy).toFixed(2), "(never used for text or controls)");
console.log("info  Oasis Aqua on white:", ratio(C.accent, C.white).toFixed(2), "(never used as text on white)");

// Every text/control pair the components use. Text needs 4.5:1; button shapes
// and focus rings need 3:1 against the surfaces they sit on.
const SURFACES = ["bg", "alt", "surface"];
const PAIRS = [
  ...["ink", "muted", "heading", "link", "btn2"].flatMap((fg) =>
    SURFACES.map((bg) => ({ fg, bg, min: 4.5, what: `${fg} text on ${bg}` })),
  ),
  { fg: "btnInk", bg: "btn", min: 4.5, what: "primary button text" },
  ...SURFACES.map((bg) => ({ fg: "btn", bg, min: 3, what: `primary button shape on ${bg}` })),
  ...SURFACES.map((bg) => ({ fg: "focus", bg, min: 3, what: `focus ring on ${bg}` })),
];

const themes = [];
for (let m = 0; m < 1440; m += 5) themes.push({ label: `Auto ${hhmm(m)} Lagos`, t: resolveTheme(m, "auto", THEME_CONFIG, blendAt, familyAtMinute) });
themes.push({ label: "Light choice", t: resolveTheme(0, "light", THEME_CONFIG, blendAt, familyAtMinute) });
themes.push({ label: "Dark choice", t: resolveTheme(0, "dark", THEME_CONFIG, blendAt, familyAtMinute) });

console.log(`\nSite theme: worst case of each pair across ${themes.length} palettes (every 5 minutes, plus Light and Dark)`);
for (const p of PAIRS) {
  let worst = { r: Infinity, label: "" };
  for (const { label, t } of themes) {
    const r = ratio(t.site[p.fg], t.site[p.bg]);
    if (r < worst.r) worst = { r, label };
  }
  row(`${p.what} — worst at ${worst.label}`, worst.r, p.min);
}

console.log("\nSite theme: each stage at a glance (body text on page background)");
for (const [stage, tk] of Object.entries(SITE_TOKENS)) {
  console.log(`info  ${stage.padEnd(5)}  ink/bg ${ratio(tk.ink, tk.bg).toFixed(2)}  heading/bg ${ratio(tk.heading, tk.bg).toFixed(2)}  link/alt ${ratio(tk.link, tk.alt).toFixed(2)}  button ${ratio(tk.btnInk, tk.btn).toFixed(2)}`);
}

// Button hover (globals.css, .bo-btn): the gradient's far end mixes in Oasis Aqua.
const mix = (a, b, t) => a.map((v, i) => v * (1 - t) + b[i] * t);
console.log("\nButton hover gradients: worst case across every palette");
const hoverPairs = [
  { what: "primary button text on its hover gradient", fg: (t) => t.site.btnInk, bg: (t) => mix(t.site.btn, C.accent, 0.2) },
  { what: "secondary button text on its hover gradient", fg: (t) => t.site.btn2, bg: (t) => mix(t.site.alt, C.accent, 0.15) },
];
for (const p of hoverPairs) {
  let worst = { r: Infinity, label: "" };
  for (const { label, t } of themes) {
    const r = ratio(p.fg(t), p.bg(t));
    if (r < worst.r) worst = { r, label };
  }
  row(`${p.what} — worst at ${worst.label}`, worst.r, 4.5);
}
row("Oasis Blue text on the hero's white button, hover end", ratio(C.primary, mix(C.white, C.accent, 0.2)), 4.5);

// Brightest point of the hero background: base + the light highlight + the warm dusk tint.
const brightest = (p) => mix(mix(p.base, p.light, HERO_HIGHLIGHT), p.warm, p.warmAmt);

console.log("\nHero text over the hero background, every 10 minutes (worst case, before the text scrim)");
let worstWhite = { r: Infinity };
let worstMist = { r: Infinity };
for (let m = 0; m < 1440; m += 10) {
  const bg = brightest(blendAt(m, HERO_KEYS, STAGE_PALETTES));
  // The hero's outlined button fills with up to 24% Aqua on hover, so check white on that too.
  const w = Math.min(ratio(C.white, bg), ratio(C.white, mix(bg, C.accent, 0.24)));
  const s = ratio(C.mist, bg);
  if (w < worstWhite.r) worstWhite = { r: w, m };
  if (s < worstMist.r) worstMist = { r: s, m };
}
row(`White hero text and secondary button, worst at ${hhmm(worstWhite.m)} Lagos`, worstWhite.r, 4.5);
console.log(`info  Mist on the hero background, worst at ${hhmm(worstMist.m)} Lagos: ${worstMist.r.toFixed(2)} (so hero body text uses white)`);
row("Oasis Blue text on the hero's white primary button", ratio(C.primary, C.white), 4.5);

if (failed) {
  console.error(`\n${failed} check(s) failed.`);
  process.exit(1);
}
console.log("\nAll checks passed.");
