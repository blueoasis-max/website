// WCAG 2.1 contrast checks for the brand colours, every site theme palette
// (each minute of the Lagos day, plus the Light and Dark choices), the button hover
// gradient (button.md's blue pair), the hero over its glow, the founders' components
// used as is (pricing switcher, contact form) and the footer's brand palettes.
// Run: npm run check:contrast
import { FOOTER_DAY, FOOTER_NIGHT } from "../src/lib/footer-palettes.ts";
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

// Buttons (globals.css, .bo-btn): button.md as is. A white pill with a gray-500 label at
// rest; on hover and focus one of the file's five gradients with a deep navy label (#071226).
// The same pairs cover the client logo strip's name tiles (a gradient fill with a #071226 name).
const mix = (a, b, t) => a.map((v, i) => v * (1 - t) + b[i] * t);
console.log("\nButtons (button.md): label at rest and on each gradient's two ends");
row("Label at rest (gray-500 on the white pill)", ratio(hex("#6b7280"), C.white), 4.5);
const hoverInk = hex("#071226");
const GRADIENTS = [["Home purple", "#a955ff", "#ea51ff"], ["Video blue", "#56ccf2", "#2f80ed"], ["Photo orange", "#ff9966", "#ff5e62"], ["Share green-aqua", "#80ff72", "#7ee8fa"], ["Tym pink", "#ffa9c6", "#f434e2"]];
for (const [name, from, to] of GRADIENTS) {
  row(`${name}: label on ${from}`, ratio(hoverInk, hex(from)), 4.5);
  row(`${name}: label on ${to}`, ratio(hoverInk, hex(to)), 4.5);
}
const worstWhite = Math.min(...GRADIENTS.flatMap(([, x, y]) => [ratio(C.white, hex(x)), ratio(C.white, hex(y))]));
console.log(`info  The file's white labels would measure as low as ${worstWhite.toFixed(2)}:1 on these gradients (why they turn #071226).`);
console.log("info  The white pill is identified by its label and shadow (WCAG 1.4.11 needs no outline when the label identifies the button).");

// The founders' components keep their own colours (build document, section 5). Values
// copied from src/app/globals.css (.bo-p7, .bo-form) and
// src/components/site/meadow-rise-footer.tsx (PRESETS); keep them in step.
const over = (fg, alpha, bg) => mix(bg, hex(fg), alpha);

// The hero: the page ground with a glow of 10% of the heading colour at the bottom
// (src/components/hero/home-hero.tsx). Checked at full glow, the worst case.
console.log("\nHero text over the hero glow: worst case across every palette");
const heroBg = (t) => mix(t.site.bg, t.site.heading, 0.1);
for (const [fg, what] of [["heading", "Headline"], ["ink", "Opening line"], ["muted", "Subheading"], ["focus", "Focus ring"]]) {
  let worst = { r: Infinity, label: "" };
  for (const { label, t } of themes) {
    const r = ratio(t.site[fg], heroBg(t));
    if (r < worst.r) worst = { r, label };
  }
  row(`${what} — worst at ${worst.label}`, worst.r, fg === "focus" ? 3 : 4.5);
}
console.log('info  "Scroll to explore" is decorative (hidden from screen readers, 50% opacity, as in the original).');

const pageBgs = (family) => themes.filter(({ t }) => t.family === family).map(({ label, t }) => ({ label, bg: t.site.bg }));
const worstOn = (fg, bgs) => bgs.reduce((w, b) => { const r = ratio(fg, b.bg); return r < w.r ? { r, label: b.label } : w; }, { r: Infinity, label: "" });

const P7 = {
  light: { muted: "#f5f5f5", card: "#ffffff", fg: "#0a0a0a", mfg: "#737373", page: "#6b6b6b", primary: "#171717", primaryFg: "#fafafa" },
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
  light: { bg: "#ffffff", fg: "#0a0a0a", mfg: "#737373", input: hex("#949494"), ring: "#737373", primary: "#171717", primaryFg: "#fafafa", red: "#dc2626" },
  dark: { bg: "#0a0a0a", fg: "#fafafa", mfg: "#a1a1a1", input: over("#ffffff", 0.35, hex("#0a0a0a")), ring: "#737373", primary: "#e5e5e5", primaryFg: "#171717", red: "#f87171" },
};
console.log("\nContact form (shadcn form palette, on its own panel)");
for (const [family, p] of Object.entries(FORM)) {
  const bg = hex(p.bg);
  row(`${family}: labels and typed text`, ratio(hex(p.fg), bg), 4.5);
  row(`${family}: hints and placeholders`, ratio(hex(p.mfg), bg), 4.5);
  row(`${family}: required asterisk and error text`, ratio(hex(p.red), bg), 4.5);
  row(`${family}: field edges`, ratio(p.input, bg), 3);
  row(`${family}: focus ring`, ratio(hex(p.ring), bg), 3);
  row(`${family}: submit button text`, ratio(hex(p.primaryFg), hex(p.primary)), 4.5);
}

// Gradient text (globals.css, .bo-grad-text): large text only (prices, OASIS letters,
// statistics, numbering), so 3:1 is WCAG AA. Every stop of each text-safe pair, on every
// background it can sit on in its family (each palette's page, alternate and card colours,
// and the pricing switcher's card).
const TEXT_GRADIENTS = {
  light: { stops: ["#a955ff", "#e10aff", "#0e8eb8", "#2f80ed", "#eb4e00", "#ff2e33", "#0f9b00", "#0791a8", "#ff226c", "#ed0dd8"], extra: ["#ffffff"] },
  dark: { stops: ["#b164ff", "#ea51ff", "#56ccf2", "#428bef", "#ff9966", "#ff5e62", "#80ff72", "#7ee8fa", "#ffa9c6", "#f434e2"], extra: ["#171717"] },
};
console.log("\nGradient text (large text, needs 3:1): worst stop on any background");
for (const [family, g] of Object.entries(TEXT_GRADIENTS)) {
  const bgs = themes.filter(({ t }) => t.family === family).flatMap(({ label, t }) => [
    { label: `${label} page`, c: t.site.bg },
    { label: `${label} alternate`, c: t.site.alt },
    { label: `${label} card`, c: t.site.surface },
  ]);
  for (const x of g.extra) bgs.push({ label: `pricing switcher card ${x}`, c: hex(x) });
  let worst = { r: Infinity, label: "" };
  for (const stop of g.stops) for (const b of bgs) {
    const r = ratio(hex(stop), b.c);
    if (r < worst.r) worst = { r, label: `${stop} on ${b.label}` };
  }
  row(`${family}: ${worst.label}`, worst.r, 3);
}

const MEADOW = { "brand (day)": FOOTER_DAY, "brand (night)": FOOTER_NIGHT };
console.log("\nFooter (brand palettes, src/lib/footer-palettes.ts)");
for (const [name, p] of Object.entries(MEADOW)) {
  for (const sky of p.sky) {
    row(`${name}: headline on the sky ${sky}`, ratio(hex(p.ink), hex(sky)), 4.5);
    row(`${name}: supporting line on the sky ${sky}`, ratio(hex(p.sub), hex(sky)), 4.5);
  }
  // The headline and supporting line can overlap the two farthest ridges.
  for (const ridge of p.hills.slice(0, 2).flat()) {
    row(`${name}: headline on the ridge ${ridge}`, ratio(hex(p.ink), hex(ridge)), 4.5);
    row(`${name}: supporting line on the ridge ${ridge}`, ratio(hex(p.sub), hex(ridge)), 4.5);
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
