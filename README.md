# Blue Oasis website

Marketing site for [blueoasis.me](https://blueoasis.me). Next.js 16 (App Router, Cache Components) + Tailwind CSS 4 + TypeScript.

Before working on the site, read `Blue_Oasis_Website_Build.md` (business and brand source of truth), `WORKFLOW.md`
(delivery method) and `CLAUDE.md` (repository rules). Open items and placeholders live in `TODO.md`.

## Setup

Requires Node.js 20.9 or newer (developed on Node 24) and npm.

```bash
npm install
npm run dev          # http://localhost:3000
```

No environment variables are required: without keys, each integration shows a safe fallback. To connect Cal.com,
Resend, the Google Sheet, Google Analytics and the Claude API (Ask Oasis), copy `.env.example` to `.env.local` and follow
[SETUP-INTEGRATIONS.md](SETUP-INTEGRATIONS.md).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate route types, then TypeScript check |
| `npm run check:contrast` | WCAG contrast checks for every colour pair, at every 5 minutes of the Lagos day and for the Light and Dark choices |
| `npm test` | Playwright end-to-end and axe accessibility tests (builds and serves the site on port 3200, one browser at a time). First run: `npx playwright install chromium` |

## Editing content (no layout code needed)

| What | File |
| --- | --- |
| Prices, rate card, retainers, add-ons, founding offer | `src/content/pricing.json` |
| Company facts, mission, vision, values, founders | `src/content/company.ts` |
| Offers, channels, retainer areas, onboarding steps | `src/content/offers.ts` |
| Approved statistics and their sources | `src/content/stats.ts` |
| Pricing questions and answers | `src/content/faqs.ts` |
| Navigation, contact email, socials, status line, working hours | `src/content/site.ts` |
| Privacy policy and terms | `legal/privacy-policy.md`, `legal/terms.md` (rendered at `/privacy` and `/terms`) |
| Page copy | `src/content/home.ts`, `pages.ts`, `about.ts`, `contact.ts`, `watch-it-work.ts` |
| Insights articles / case studies (start empty) | `src/content/insights.ts`, `src/content/case-studies.ts` |
| Hero photos | `public/hero/day/`, `public/hero/night/`, listed in `src/content/hero-images.ts` |

## How it works

- **Static pages.** Every page is prerendered. Visitor choices — Lagos-time theme, Auto/Light/Dark, paused
  animations — are applied before first paint by one inline `<head>` script (`src/lib/theme.ts`,
  `src/lib/motion-script.ts`) as `data-*` attributes on `<html>`.
- **Prices** are in US dollars only (founders' decision, 28 Nov 2026), read from `src/content/pricing.json`.
- **Booking.** Every "Book" button opens one dialog (`src/components/booking/`) with the Cal.com calendar inline
  (`NEXT_PUBLIC_CAL_LINK`); until it is set, the dialog and contact page say booking is being set up. Bookings reach
  the Google Sheet through the signed webhook at `src/app/api/cal-webhook/route.ts`.
- **Contact form** (`src/app/contact/actions.ts`) validates on the server and blocks spam; delivery
  (`src/lib/contact-delivery.ts`) emails the founders via Resend and adds a row to the Google Sheet
  (`src/lib/integrations/`, `integrations/google-sheet-apps-script.gs`). Without keys it says nothing was sent and
  offers a pre-filled email.
- **Analytics.** Google Analytics 4 loads only after the visitor accepts the cookie banner
  (`src/components/consent/`, `src/lib/analytics.ts`); "Cookie settings" in the footer reopens it.
- **Ask Oasis** (`src/components/ask-oasis/`, `src/lib/ask-oasis/`, `src/app/api/ask-oasis/route.ts`): the ask
  bars, chat bubble and "?" prompts share one conversation per visit. The route calls the Claude API on the server
  (`ANTHROPIC_API_KEY`) and streams the reply as JSON lines; its knowledge is generated from `src/content/`. Without
  the key the hero shows "Coming soon" and the pricing page keeps its written answers. Tests use a mock API
  (`tests/mock-anthropic.mjs`) and a second build with the assistant on (see `playwright.config.ts`).
- **Motion** (the build document's moments only): the scroll-morph hero (`src/components/hero/home-hero.tsx`,
  on the `motion` library), "Watch it work" (`src/components/watch-it-work/`), services switcher
  (`src/components/services/`), ripple page transition (`src/components/motion/ripple-transition.tsx`), the
  footer hills (`src/components/site/meadow-rise-footer.tsx`, wrapped by `site-footer.tsx`), and the OASIS values
  and Services "How it works" entrances (`src/components/motion/reveal-list.tsx`). All respect reduced motion and
  the Pause control, and show their content without JavaScript.
- **Colours** come from `Blue_Oasis_Colours.md` ("Desert Dusk" by day, "Desert Night" by night). The semantic
  tokens (`--bg`, `--surface`, `--text`, `--accent` …) are set on `<html>` by `src/lib/theme.ts` following Lagos
  time, and mapped to Tailwind colours in `src/app/globals.css` (`ink` = text, `muted` = muted text, `line` =
  border, `alt` = surface; a `night:` variant targets the night palette). `/lab/styleguide` shows every stage.
- **Founders' components used as is:** the hero layout (`hero - 1.md`, now in the theme colours), the AI follow-up
  switcher (`src/components/pricing/ai-packages.tsx`, "Pricing 7"), the contact form
  (`src/components/contact/contact-form.tsx`) and the footer (`cta.md`). The last three keep their own colours
  (`.bo-p7` and `.bo-form` in `src/app/globals.css`, and the footer file).
- **Buttons** share one hover/focus effect (`.bo-btn` in `src/app/globals.css`, variants in
  `src/components/ui/button-link.tsx`).

## Internal pages (not public)

`/lab/styleguide` shows every colour role and component in all four palettes. It is `noindex` and blocked in
`robots.txt`; remove it before launch.

## Logo files

`logo/` holds the vector-traced originals. `public/brand/` holds SVGO-optimised copies, and
`src/components/brand/logo-paths.ts` is generated from them. If the logo changes, re-optimise and regenerate that file.
