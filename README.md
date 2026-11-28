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
| Page copy | `src/content/home.ts`, `pages.ts`, `about.ts`, `contact.ts`, `calculator.ts`, `watch-it-work.ts` |
| Insights articles / case studies (start empty) | `src/content/insights.ts`, `src/content/case-studies.ts` |
| Hero photos | `public/hero/day/`, `public/hero/night/`, listed in `src/content/hero-images.ts` |

## How it works

- **Static pages.** Every page is prerendered. Visitor choices — Lagos-time theme, Auto/Light/Dark, currency, paused
  animations — are applied before first paint by one inline `<head>` script (`src/lib/theme.ts`,
  `src/lib/currency.ts`, `src/lib/motion-script.ts`) as `data-*` attributes on `<html>`.
- **Prices** are written in both currencies; CSS shows the chosen one. Country comes from the host's geo header via
  `src/proxy.ts` (a 1-day `bo-country` cookie), with a browser-locale fallback.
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
- **Motion** (the five moments only): hero photo corridor (`src/components/hero/`), "Watch it work"
  (`src/components/watch-it-work/`), services switcher (`src/components/services/`), ripple page transition
  (`src/components/motion/ripple-transition.tsx`), and the footer ridges behind the closing call to action
  (`src/components/site/site-footer.tsx`, `ridge-scene.ts`). All respect reduced motion and the Pause control.
- **Buttons** share one hover/focus effect (`.bo-btn` in `src/app/globals.css`, variants in
  `src/components/ui/button-link.tsx`). The AI follow-up packages are a tabbed switcher
  (`src/components/pricing/ai-packages.tsx`).

## Internal pages (not public)

`/lab/hero` compares hero versions and times of day; `/lab/styleguide` shows every colour role and component in all
four palettes. Both are `noindex` and blocked in `robots.txt`; remove them before launch.

## Logo files

`logo/` holds the vector-traced originals. `public/brand/` holds SVGO-optimised copies, and
`src/components/brand/logo-paths.ts` is generated from them. If the logo changes, re-optimise and regenerate that file.
