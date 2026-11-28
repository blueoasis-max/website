# Blue Oasis — Colour system (day and night)

> **For Claude Code.** This file is the source of truth for colour on blueoasis.me. It **replaces** the colour palette in Section 5 of `Blue_Oasis_Website_Build.md` (the old optional "Oasis Aqua" accent is retired). Approved 28 November 2026: **Option B, "Desert Dusk" by day and "Desert Night" by night.** Visual reference: the Design canvas *Blue Oasis — Accent colour options* (boards "B — Desert Dusk" and "B — Desert Night").

> **Amendment, 28 November 2026 (founders' feedback: "the accent colours are too prominent").** Filled buttons ("Book a free strategy call", send buttons, the Ask Oasis launcher) no longer use Tangerine / Ember. They use a calm `--cta` role: **Oasis Blue `#004AAD` with white text by day, Sand `#F3E6D3` with Deep Navy text by night** (8.1:1 and 13.3:1). Tangerine and Ember stay in the palette as small details only (the Lagos status dot, the hero's dusk and early-night glow). Badges no longer turn Moon Yellow at night, and the active tab uses the panel colours day and night. Everything else below still applies. Implemented in `src/lib/theme.ts` and checked by `npm run check:contrast`.

## The idea

An oasis sits in a desert. **By day** the site is warm sand with Oasis Blue water and a tangerine sun. **By night** it turns to a midnight-blue sky, the tangerine becomes a glowing lantern (Ember), and a small Moon Yellow marks highlights. The theme follows **Lagos time** (Section 8.4 of the build document).

---

## 1. Day palette — "Desert Dusk" (06:30–18:30 Lagos time)

| Token | Name | HEX | RGB | Use |
| --- | --- | --- | --- | --- |
| `--bo-blue` | Oasis Blue (primary, from logo) | `#004AAD` | 0, 74, 173 | Logo, headlines, links, outline buttons, filled panels |
| `--bo-sand` | Warm Sand (tertiary, page ground) | `#F3E6D3` | 243, 230, 211 | Main page background, chips, chat bubbles |
| `--bo-white` | White | `#FFFFFF` | 255, 255, 255 | Cards and surfaces on sand, form fields |
| `--bo-navy` | Deep Navy | `#0B1F3F` | 11, 31, 63 | Body text, footer, dark panels, text on every accent |
| `--bo-tangerine` | Tangerine (secondary) | `#FF7A3D` | 255, 122, 61 | Primary buttons ("Book a free strategy call"), headline highlight block, key badges |
| `--bo-muted` | Muted text | `#4A4A55` | 74, 74, 85 | Secondary text, captions |

## 2. Night palette — "Desert Night" (18:30–06:30 Lagos time)

| Token | Name | HEX | RGB | Use |
| --- | --- | --- | --- | --- |
| `--bo-midnight` | Midnight (ground) | `#0B1F3F` | 11, 31, 63 | Main page background (same as Deep Navy) |
| `--bo-night-surface` | Night Surface | `#14294F` | 20, 41, 79 | Cards, chips, inputs |
| `--bo-blue` | Oasis Blue | `#004AAD` | 0, 74, 173 | **Filled panels only** (e.g. "Watch it work"), always with white or sand text |
| `--bo-sky` | Sky Blue | `#6FA8FF` | 111, 168, 255 | Logo wordmark accents, links, outline buttons, small headings on dark |
| `--bo-ember` | Ember (secondary) | `#FF8A4C` | 255, 138, 76 | Primary buttons, headline highlight block |
| `--bo-moon` | Moon Yellow (tertiary) | `#FFD23F` | 255, 210, 63 | Small highlights only: badges ("Replied in 4 seconds"), status dot, active tab |
| `--bo-sand` | Sand (text) | `#F3E6D3` | 243, 230, 211 | Body text |
| `--bo-night-muted` | Night muted text | `#B9C3D6` | 185, 195, 214 | Secondary text, captions |
| — | White | `#FFFFFF` | — | Main headlines |

**Key rule:** **Oasis Blue is never used for text on a dark background** — Oasis Blue on Midnight is only 2:1 contrast and unreadable. Use **Sky Blue** for blue text and links at night.

---

## 3. Semantic tokens (use these in components, not raw colours)

Components reference roles; the theme swaps the values.

| Role | Day | Night |
| --- | --- | --- |
| `--bg` (page) | `#F3E6D3` Sand | `#0B1F3F` Midnight |
| `--surface` (cards) | `#FFFFFF` White | `#14294F` Night Surface |
| `--text` | `#0B1F3F` Navy | `#F3E6D3` Sand |
| `--text-muted` | `#4A4A55` | `#B9C3D6` |
| `--heading` | `#004AAD` Oasis Blue | `#FFFFFF` White |
| `--link` | `#004AAD` | `#6FA8FF` Sky Blue |
| `--accent` (primary button / highlight) | `#FF7A3D` Tangerine | `#FF8A4C` Ember |
| `--accent-ink` (text on accent) | `#0B1F3F` | `#0B1F3F` |
| `--highlight` (badges, chips) | `#F3E6D3` on white cards / `#FFFFFF` on sand | `#FFD23F` Moon Yellow |
| `--highlight-ink` | `#0B1F3F` | `#0B1F3F` |
| `--panel` (feature panels) | `#0B1F3F` Navy | `#004AAD` Oasis Blue |
| `--panel-ink` | `#F3E6D3` | `#FFFFFF` |
| `--outline-button` | `#004AAD` border + text | `#6FA8FF` border + text |
| `--border` | `rgba(11,31,63,0.15)` | `rgba(243,230,211,0.18)` |
| `--focus-ring` | `#004AAD`, 3 px | `#FFD23F`, 3 px |
| Logo | `blue-oasis-wordmark.svg` (Oasis Blue) | `blue-oasis-wordmark-white.svg` |

```css
:root,
[data-theme="day"] {
  --bg: #F3E6D3;
  --surface: #FFFFFF;
  --text: #0B1F3F;
  --text-muted: #4A4A55;
  --heading: #004AAD;
  --link: #004AAD;
  --accent: #FF7A3D;
  --accent-ink: #0B1F3F;
  --highlight: #FFFFFF;
  --highlight-ink: #0B1F3F;
  --panel: #0B1F3F;
  --panel-ink: #F3E6D3;
  --outline: #004AAD;
  --border: rgba(11, 31, 63, 0.15);
  --focus-ring: #004AAD;
}

[data-theme="night"] {
  --bg: #0B1F3F;
  --surface: #14294F;
  --text: #F3E6D3;
  --text-muted: #B9C3D6;
  --heading: #FFFFFF;
  --link: #6FA8FF;
  --accent: #FF8A4C;
  --accent-ink: #0B1F3F;
  --highlight: #FFD23F;
  --highlight-ink: #0B1F3F;
  --panel: #004AAD;
  --panel-ink: #FFFFFF;
  --outline: #6FA8FF;
  --border: rgba(243, 230, 211, 0.18);
  --focus-ring: #FFD23F;
}
```

---

## 4. How the palette moves through the Lagos day

Keeps the existing behaviour (light ↔ dark crossover at **06:30 and 18:30**, short fade; gradual blending only within light and within dark).

| Lagos time | Theme | What changes |
| --- | --- | --- |
| 06:30–08:00 Dawn | Day | Sand ground blended a little toward white (softer, paler morning) |
| 08:00–17:00 Day | Day | Full day palette as in Section 1 |
| 17:00–18:30 Dusk | Day | Sand deepens slightly; ripple hero water picks up a soft tangerine tint |
| 18:30 | Crossover | Short fade from day to night tokens |
| 18:30–20:00 Early night | Night | Night palette; ripple still carries a faint ember glow at the horizon |
| 20:00–06:30 Night | Night | Full night palette; ripples glow Sky Blue on Midnight ("moonlight on water") |

Blending stays inside safe ranges: test contrast every 5 minutes as the current tests already do.

### Ripple hero colours
- **Day:** water `#004AAD` → `#3B78D0` highlights on a sand horizon `#F3E6D3`.
- **Dusk:** add a tangerine glow `#FF7A3D` at ≤ 20% opacity near the horizon.
- **Night:** water `#0B1F3F` → `#14294F`, ripple crests `#6FA8FF`, faint ember `#FF8A4C` at ≤ 15% opacity in early night only.

---

## 5. Usage rules

1. **Accents always carry Deep Navy text.** Never white text on Tangerine, Ember, Moon Yellow or Sand.
2. **One accent moment per screen.** Tangerine/Ember is for the main call to action and the headline highlight. Don't use it for decoration, body text or large backgrounds.
3. **Moon Yellow is small.** Badges, status dots, active states, focus rings — never large areas or text on light backgrounds.
4. **Oasis Blue at night is a fill, not a text colour.** Use Sky Blue for blue text and links on dark.
5. **Rough balance (day):** ~60% Sand, 20% White surfaces, 12% Oasis Blue, 5% Navy, 3% Tangerine.
   **Rough balance (night):** ~65% Midnight, 20% Night Surface, 8% Oasis Blue panels, 5% Sky Blue, 2% Ember + Moon Yellow.
6. **Ask Oasis:** day — white chat panel, visitor bubbles Sand, assistant bubbles White with a navy border, send button Tangerine. Night — Night Surface panel, visitor bubbles `#1D3765`, assistant bubbles Night Surface, send button Ember.
7. **Errors and success** (forms, booking): error text `#B42318` (day) / `#FF8F7A` (night); success `#0B6644` (day) / `#6FD6A8` (night). Always pair with an icon and words, never colour alone.

---

## 6. Contrast (checked, WCAG)

| Pair | Ratio | Passes |
| --- | --- | --- |
| Navy text on Sand | 13.3:1 | AAA |
| Oasis Blue on Sand | 6.6:1 | AA (AAA large) |
| Muted `#4A4A55` on Sand | 7.1:1 | AAA |
| Navy on Tangerine | 6.3:1 | AA |
| Navy on White | 16.4:1 | AAA |
| Oasis Blue on White | 8.1:1 | AAA |
| Sand on Midnight | 13.3:1 | AAA |
| Sand on Night Surface | 11.7:1 | AAA |
| Night muted `#B9C3D6` on Midnight | 9.2:1 | AAA |
| Sky Blue on Midnight | 6.8:1 | AA |
| Sky Blue on Night Surface | 6.0:1 | AA |
| Ember on Midnight | 7.0:1 | AAA |
| Navy on Ember | 7.0:1 | AAA |
| Navy on Moon Yellow | 11.3:1 | AAA |
| White on Oasis Blue | 8.1:1 | AAA |
| ✗ Oasis Blue on Midnight | 2.0:1 | **Fails — never use** |
| ✗ White on Tangerine | 2.6:1 | **Fails — never use** |

Error and success colours were checked on their backgrounds: day error 5.3:1 on Sand, day success 5.7:1 on Sand, night error 7.4:1 and night success 9.3:1 on Midnight.

---

## 7. Implementation notes for Claude Code

- Replace the existing colour tokens with the semantic tokens in Section 3; keep the Lagos-time engine, swapping `data-theme` between `day` and `night` and blending within each.
- The user's Auto / Light / Dark switch maps to Auto (Lagos time) / `day` / `night`.
- Update the sharing image and `theme-color` meta: day `#F3E6D3`, night `#0B1F3F`.
- Logo: wordmark Oasis Blue by day, white by night (inline SVG with `fill: currentColor` and `color: var(--heading)` is simplest).
- Update the style guide page (`/lab/styleguide`) and re-run the contrast tests for every role pair, day and night.
- Update Section 5 of `Blue_Oasis_Website_Build.md` to point to this file.
