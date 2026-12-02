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
// copied from src/app/globals.css (.bo-form) and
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

// Pricing 7 switcher (globals.css, .bo-p7): text on its card and on the grey toggle track, light and dark.
// The spotlight adds at most 10% of a gradient colour to the card, so the card is also checked with that wash.
const P7 = {
  light: { card: "#ffffff", muted: "#f3f4f6", fg: "#0a0a0a", mfg: "#5c5c5c", spot: "#2f80ed" },
  dark: { card: "#171717", muted: "#262626", fg: "#fafafa", mfg: "#b0b0b0", spot: "#f434e2" },
};
console.log("\nPricing switcher (Pricing 7, on its own card)");
for (const [family, p] of Object.entries(P7)) {
  const washed = over(p.spot, 0.1, hex(p.card));
  for (const [bg, what] of [[hex(p.card), "card"], [washed, "card under the spotlight"], [hex(p.muted), "toggle track"]]) {
    row(`${family}: text on the ${what}`, ratio(hex(p.fg), bg), 4.5);
    row(`${family}: muted text on the ${what}`, ratio(hex(p.mfg), bg), 4.5);
  }
}

// Ask Oasis chat (globals.css, .bo-chat): fixed day colours; the theme roles at night.
console.log("\nAsk Oasis chat (messenger look)");
const W = C.white;
const CHAT_HEAD = ["#003a8c", "#004aad", "#0a5bc4"];
for (const stop of CHAT_HEAD) {
  row(`title bar: white name on ${stop}`, ratio(W, hex(stop)), 4.5);
  row(`title bar: "AI assistant" (white 85%) on ${stop}`, ratio(over("#ffffff", 0.85, hex(stop)), hex(stop)), 4.5);
  row(`title bar: white pill label on white 15% over ${stop}`, ratio(W, over("#ffffff", 0.15, hex(stop))), 4.5);
  row(`title bar: white focus ring on ${stop}`, ratio(W, hex(stop)), 3);
}
const chatDay = { thread: hex("#f2f6fc"), bubble: W, ink: hex("#0b1f3f"), muted: hex("#3d4f6b"), me: hex("#004aad"), field: hex("#f2f6fc"), ph: hex("#4f5f7a"), chipInk: hex("#004aad") };
row("day: message text on the assistant bubble", ratio(chatDay.ink, chatDay.bubble), 4.5);
row("day: white text on the visitor bubble", ratio(W, chatDay.me), 4.5);
row("day: question chip label on its white pill", ratio(chatDay.chipInk, W), 4.5);
row("day: question chip label (white) on hover", ratio(W, chatDay.me), 4.5);
row("day: typed text in the message box", ratio(chatDay.ink, chatDay.field), 4.5);
row("day: placeholder in the message box", ratio(chatDay.ph, chatDay.field), 4.5);
row("day: muted text on the window", ratio(chatDay.muted, W), 4.5);
let worstChat = { r: Infinity, label: "" };
const note = (r, label) => { if (r < worstChat.r) worstChat = { r, label }; };
for (const { label, t } of themes.filter(({ t }) => t.family === "dark")) {
  const s = t.site;
  const field = over("#ffffff", 0.07, s.surface);
  note(ratio(s.ink, s.surface), `message text on the bubble (${label})`);
  note(ratio(W, hex("#1c5fc5")), `white on the visitor bubble (${label})`);
  note(ratio(W, s.surface), `chip label on its pill (${label})`);
  note(ratio(s.ink, field), `typed text in the message box (${label})`);
  note(ratio(s.muted, field), `placeholder in the message box (${label})`);
  note(ratio(s.muted, s.surface), `muted text on the window (${label})`);
}
row(`night: worst text pair — ${worstChat.label}`, worstChat.r, 4.5);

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
