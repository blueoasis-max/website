// WCAG 2.1 contrast checks for the colour system in Blue_Oasis_Colours.md: the brand
// pairs it lists, every semantic role pair in every theme (each 5 minutes of the Lagos
// day, plus the Light and Dark choices, so day and night), the button hover gradients,
// the hero over its glow, and the founders' components that keep their own colours
// (pricing switcher, contact form, footer). Run: npm run check:contrast
import { blendAt, familyAtMinute } from "../src/lib/lagos-time.ts";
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
  blue: hex("#004AAD"),
  sand: hex("#F3E6D3"),
  white: hex("#FFFFFF"),
  navy: hex("#0B1F3F"),
  tangerine: hex("#FF7A3D"),
  muted: hex("#4A4A55"),
  nightSurface: hex("#14294F"),
  sky: hex("#6FA8FF"),
  ember: hex("#FF8A4C"),
  moon: hex("#FFD23F"),
  nightMuted: hex("#B9C3D6"),
};

console.log("Brand pairs (Blue_Oasis_Colours.md, section 6)");
row("Navy text on Sand", ratio(C.navy, C.sand), 4.5);
row("Oasis Blue on Sand", ratio(C.blue, C.sand), 4.5);
row("Muted #4A4A55 on Sand", ratio(C.muted, C.sand), 4.5);
row("Navy on Tangerine", ratio(C.navy, C.tangerine), 4.5);
row("Navy on White", ratio(C.navy, C.white), 4.5);
row("Oasis Blue on White", ratio(C.blue, C.white), 4.5);
row("Sand on Midnight", ratio(C.sand, C.navy), 4.5);
row("Sand on Night Surface", ratio(C.sand, C.nightSurface), 4.5);
row("Night muted #B9C3D6 on Midnight", ratio(C.nightMuted, C.navy), 4.5);
row("Sky Blue on Midnight", ratio(C.sky, C.navy), 4.5);
row("Sky Blue on Night Surface", ratio(C.sky, C.nightSurface), 4.5);
row("Ember on Midnight", ratio(C.ember, C.navy), 4.5);
row("Navy on Ember", ratio(C.navy, C.ember), 4.5);
row("Navy on Moon Yellow", ratio(C.navy, C.moon), 4.5);
row("White on Oasis Blue", ratio(C.white, C.blue), 4.5);
row("Error text on Sand (day, #B42318)", ratio(hex("#B42318"), C.sand), 4.5);
row("Success text on Sand (day, #0B6644)", ratio(hex("#0B6644"), C.sand), 4.5);
row("Error text on Midnight (night, #FF8F7A)", ratio(hex("#FF8F7A"), C.navy), 4.5);
row("Success text on Midnight (night, #6FD6A8)", ratio(hex("#6FD6A8"), C.navy), 4.5);
console.log("info  Oasis Blue on Midnight:", ratio(C.blue, C.navy).toFixed(2), "(never used for text: Sky Blue is the night text blue)");
console.log("info  White on Tangerine:", ratio(C.white, C.tangerine).toFixed(2), "(never used: accents always carry Deep Navy text)");

// Every role pair the components use. Text needs 4.5:1; focus rings need 3:1.
const mix = (a, b, t) => a.map((v, i) => v * (1 - t) + b[i] * t);
const borderOn = (t, bg) => mix(bg, t.site.border, t.site.borderAlpha);
const PAIRS = [
  ...["text", "textMuted", "heading", "link", "outline"].flatMap((fg) =>
    ["bg", "surface"].map((bg) => ({ fg, bg, min: 4.5, what: `${fg} on ${bg}` })),
  ),
  { fg: "text", bg: "bubble", min: 4.5, what: "text on bubble (Ask Oasis visitor bubbles, chips)" },
  { fg: "heading", bg: "bubble", min: 4.5, what: "heading on bubble (chip labels)" },
  { fg: "ctaInk", bg: "cta", min: 4.5, what: "button text on filled buttons (book a call, send)" },
  { fg: "cta", bg: "bg", min: 3, what: "filled button shape against the page (WCAG 1.4.11)" },
  { fg: "cta", bg: "surface", min: 3, what: "filled button shape against cards (WCAG 1.4.11)" },
  { fg: "accentInk", bg: "accent", min: 4.5, what: "accent ink on accent (if text is ever set on it)" },
  { fg: "highlightInk", bg: "highlight", min: 4.5, what: "highlight ink on highlight (badges, active tab at night)" },
  { fg: "panelInk", bg: "panel", min: 4.5, what: "panel ink on panel (feature panels, active tab by day)" },
  { fg: "focusRing", bg: "bg", min: 3, what: "focus ring on bg" },
  { fg: "focusRing", bg: "surface", min: 3, what: "focus ring on surface" },
];

const themes = [];
for (let m = 0; m < 1440; m += 5) themes.push({ label: `Auto ${hhmm(m)} Lagos`, t: resolveTheme(m, "auto", THEME_CONFIG, blendAt, familyAtMinute) });
themes.push({ label: "Light choice", t: resolveTheme(0, "light", THEME_CONFIG, blendAt, familyAtMinute) });
themes.push({ label: "Dark choice", t: resolveTheme(0, "dark", THEME_CONFIG, blendAt, familyAtMinute) });
const worstOf = (fn, family) => {
  let worst = { r: Infinity, label: "" };
  for (const { label, t } of themes) {
    if (family && t.family !== family) continue;
    const r = fn(t);
    if (r < worst.r) worst = { r, label };
  }
  return worst;
};

for (const [family, name] of [["light", "Day (Desert Dusk)"], ["dark", "Night (Desert Night)"]]) {
  console.log(`\n${name}: worst case of each role pair, every 5 minutes plus the ${family === "light" ? "Light" : "Dark"} choice`);
  for (const p of PAIRS) {
    const w = worstOf((t) => ratio(t.site[p.fg], t.site[p.bg]), family);
    row(`${p.what} — worst at ${w.label}`, w.r, p.min);
  }
  // Text inside a badge sits on the badge, and badges by day are Sand with a border.
  const wb = worstOf((t) => ratio(t.site.text, borderOn(t, t.site.bg)), family);
  row(`text on a bordered Sand badge — worst at ${wb.label}`, wb.r, 4.5);
}

console.log("\nEach stage at a glance");
for (const [stage, tk] of Object.entries(SITE_TOKENS)) {
  console.log(`info  ${stage.padEnd(7)}  text/bg ${ratio(tk.text, tk.bg).toFixed(2)}  heading/bg ${ratio(tk.heading, tk.bg).toFixed(2)}  link/surface ${ratio(tk.link, tk.surface).toFixed(2)}  button ${ratio(tk.ctaInk, tk.cta).toFixed(2)}`);
}
console.log("info  Tangerine / Ember are now small details only (status dot, the hero's dusk glow); filled buttons use the calm --cta colours.");

console.log("\nButton hover gradients (globals.css, .bo-btn): worst case, day and night");
const hoverPairs = [
  // globals.css: .bo-btn-primary eases toward Deep Navy by day (75%) and white by night (45%).
  { what: "filled button text on its hover end", fg: (t) => t.site.ctaInk, bg: (t) => (t.family === "light" ? mix(t.site.cta, [11, 31, 63], 0.25) : mix(t.site.cta, [255, 255, 255], 0.55)) },
  { what: "outline button text on its hover end (bg tinted with outline)", fg: (t) => t.site.outline, bg: (t) => mix(t.site.bg, t.site.outline, 0.12) },
];
for (const p of hoverPairs) {
  const w = worstOf((t) => ratio(p.fg(t), p.bg(t)));
  row(`${p.what} — worst at ${w.label}`, w.r, 4.5);
}

// The hero: the page ground with a glow rising from the bottom (src/components/hero/
// home-hero.tsx). Checked at full glow strength, the worst case for any text.
console.log("\nHero text over the hero background at full glow, every 5 minutes");
const heroBg = (t) => mix(t.hero.base, t.hero.glow, t.hero.glowAmt);
for (const [fg, what] of [["heading", "Headline"], ["text", "Opening line"], ["textMuted", "Subheading"], ["outline", "Outline button text"]]) {
  const w = worstOf((t) => ratio(t.site[fg], heroBg(t)));
  row(`${what} — worst at ${w.label}`, w.r, 4.5);
}
const wf = worstOf((t) => ratio(t.site.focusRing, heroBg(t)));
row(`Focus ring on the hero — worst at ${wf.label}`, wf.r, 3);
console.log('info  "Scroll to explore" is decorative (hidden from screen readers, 50% opacity, as in the original).');

// The founders' components keep their own colours (build document, section 5). Values
// copied from src/app/globals.css (.bo-p7, .bo-form) and
// src/components/site/meadow-rise-footer.tsx (PRESETS); keep them in step.
const over = (fg, alpha, bg) => mix(bg, hex(fg), alpha);

const pageBgs = (family) => themes.filter(({ t }) => t.family === family).map(({ label, t }) => ({ label, bg: t.site.bg }));
const worstOn = (fg, bgs) => bgs.reduce((w, b) => { const r = ratio(fg, b.bg); return r < w.r ? { r, label: b.label } : w; }, { r: Infinity, label: "" });

const P7 = {
  light: { muted: "#f5f5f5", card: "#ffffff", fg: "#0a0a0a", mfg: "#737373", page: "#5c5c5c", primary: "#171717", primaryFg: "#fafafa" },
  dark: { muted: "#262626", card: "#171717", fg: "#fafafa", mfg: "#a1a1a1", page: "#a1a1a1", primary: "#e5e5e5", primaryFg: "#171717" },
};
console.log("\nPricing switcher (Pricing 7 palette)");
for (const [family, p] of Object.entries(P7)) {
  row(`${family}: text on the card`, ratio(hex(p.fg), hex(p.card)), 4.5);
  row(`${family}: muted text on the card`, ratio(hex(p.mfg), hex(p.card)), 4.5);
  row(`${family}: tab labels on the grey toggle`, ratio(hex(p.page), hex(p.muted)), 4.5);
  row(`${family}: badge text`, ratio(hex(p.fg), hex(p.muted)), 4.5);
  row(`${family}: check mark on its badge`, ratio(hex(p.primaryFg), hex(p.primary)), 3);
  const w1 = worstOn(hex(p.page), pageBgs(family));
  row(`${family}: intro and footnote on the page — worst at ${w1.label}`, w1.r, 4.5);
  const w2 = worstOn(hex(p.fg), pageBgs(family));
  row(`${family}: heading and "Talk to our team" on the page — worst at ${w2.label}`, w2.r, 4.5);
}

const FORM = {
  light: { bg: "#ffffff", fg: "#0a0a0a", mfg: "#737373", input: hex("#949494"), primary: "#171717", primaryFg: "#fafafa", red: "#dc2626" },
  dark: { bg: "#0a0a0a", fg: "#fafafa", mfg: "#a1a1a1", input: over("#ffffff", 0.35, hex("#0a0a0a")), primary: "#e5e5e5", primaryFg: "#171717", red: "#f87171" },
};
console.log("\nContact form (shadcn form palette, on its own panel)");
for (const [family, p] of Object.entries(FORM)) {
  const bg = hex(p.bg);
  row(`${family}: labels and typed text`, ratio(hex(p.fg), bg), 4.5);
  row(`${family}: hints and placeholders`, ratio(hex(p.mfg), bg), 4.5);
  row(`${family}: required asterisk and error text`, ratio(hex(p.red), bg), 4.5);
  row(`${family}: field edges`, ratio(p.input, bg), 3);
  row(`${family}: submit button text`, ratio(hex(p.primaryFg), hex(p.primary)), 4.5);
}

const MEADOW = {
  "meadow (day)": { sky: ["#f4f4ef", "#e9ece3"], ground: "#253019", ink: "#11140d", sub: "#3b4234", pill: "#ffffff", pillInk: "#11140d", text: "#eef1e6", muted: "#a9b49c" },
  "moonlit (dark)": { sky: ["#121a26", "#27324a"], ground: "#0d1510", ink: "#eef0e8", sub: "#b4bdb0", pill: "#eef0e8", pillInk: "#0d1510", text: "#e7ebe1", muted: "#8d9a8a" },
};
console.log("\nFooter (Meadow Rise Footer palettes)");
for (const [name, p] of Object.entries(MEADOW)) {
  for (const sky of p.sky) {
    row(`${name}: headline on the sky ${sky}`, ratio(hex(p.ink), hex(sky)), 4.5);
    row(`${name}: supporting line on the sky ${sky}`, ratio(hex(p.sub), hex(sky)), 4.5);
  }
  row(`${name}: call-to-action label on its pill`, ratio(hex(p.pillInk), hex(p.pill)), 4.5);
  row(`${name}: footer text on the ground`, ratio(hex(p.text), hex(p.ground)), 4.5);
  row(`${name}: muted links on the ground`, ratio(hex(p.muted), hex(p.ground)), 4.5);
}

if (failed) {
  console.error(`\n${failed} check(s) failed.`);
  process.exit(1);
}
console.log("\nAll checks passed.");
