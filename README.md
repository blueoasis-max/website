# Blue Oasis website

Marketing site for [blueoasis.me](https://blueoasis.me). Next.js 16 (App Router, Cache Components) + Tailwind CSS 4 + TypeScript.

Before working on the site, read `Blue_Oasis_Website_Build.md` (business and brand source of truth), `WORKFLOW.md`
(delivery method) and `CLAUDE.md` (repository rules). Open items live in `TODO.md`.

## Setup

Requires Node.js 20.9 or newer (developed on Node 24) and npm.

```bash
npm install
npm run dev          # http://localhost:3000
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate route types, then TypeScript check |
| `npm run check:contrast` | WCAG contrast checks for brand colours and the hero over every Lagos-time palette |
| `npm test` | Playwright end-to-end and axe accessibility tests (builds and serves the site on port 3200). First run: `npx playwright install chromium` |

## Where things live

| Path | Contents |
| --- | --- |
| `src/content/` | Editable copy and data (hero text, hero images). Prices will go in `src/content/pricing.json`. |
| `src/lib/lagos-time.ts` | Lagos clock (Africa/Lagos), stage anchors and hero water colours |
| `src/lib/theme.ts` | Site colour roles per stage, Auto/Light/Dark resolution, the pre-paint `<head>` script |
| `src/components/ui/` | Building blocks: buttons, sections, headings, cards, links |
| `/lab/styleguide` | Unlisted page showing every colour role and component in all four palettes |
| `src/lib/motion.ts` | Reduced-motion and "Pause animations" preference |
| `src/components/hero/` | Ripple water (WebGL), image corridor, and the composed homepage hero |
| `src/components/brand/` | Inline logo components (colour follows `currentColor`) |
| `public/brand/` | Optimised logo files for the web. Originals stay in `logo/`. |
| `public/hero/` | Hero corridor images |
| `/lab/hero` | Unlisted page to compare hero versions and times of day |

## Hero images

Put 10–12 portrait images (18:25 ratio, at least 1440 × 2000 px, JPG or PNG) in `public/hero/` and list them in
`src/content/hero-images.ts`. Next.js serves them resized as AVIF/WebP. Do not use stock photos of people that could be
read as Blue Oasis clients or staff.

## Logo files

`logo/` holds the vector-traced originals. `public/brand/` holds SVGO-optimised copies, and
`src/components/brand/logo-paths.ts` is generated from them. If the logo changes, re-optimise and regenerate that file.
