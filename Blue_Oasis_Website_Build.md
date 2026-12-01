# Blue Oasis — Website Build Context

> **For Claude (or any AI/developer) building blueoasis.me.** Read this whole file before writing code or copy. It is the single source of truth for the business, the offers, the brand and the site requirements. If something you need is not here, ask — do not invent it.
>
> Source: *Blue Oasis — Business & Brand Master Document* (November 2026). Last updated: 28 November 2026 (ripple corridor hero restored; dusk timing, the length of the free strategy call and the Cal.com booking questions decided; Ask Oasis built on the Claude API; hero water removed, footer call to action set over rising ridges, new button and pricing styles; later the same day: hero rebuilt from the founders' `hero - 1.md`, their pricing, contact and footer components used as is, prices shown in US dollars only, every offer shown on Home, the calculator and the founders section removed, the OASIS values and "How it works" animated; Ask Oasis restyled as a chat window, the hero layout made overlap-free with ripples; a trial colour system was tried and reverted to the original brand palette below, the buttons in button.md's design as is, and the footer hills in brand blues).
>
> **Maintenance:** this copy in the repository is the master. The founders send changes as notes, and Claude applies them here. Don't replace this file with a whole new copy.

---

## 1. Ground rules for the build

1. **Never invent facts.** No made-up testimonials, client names, logos, case studies, results, statistics, team members, awards or response-time guarantees. Use only what is in this file.
2. **Placeholders are explicit.** Where content is missing, use a clearly marked placeholder like `[[TBD: Instagram handle]]` and list it in a `TODO.md`. Never fill gaps with plausible-sounding content.
3. **Statistics must keep their source.** If a stat from Section 11 is used on the site, show its source (footnote, tooltip or link).
4. **One conversion only: book a free strategy call.** Every page, the Ask Oasis assistant and every package card lead to booking a call. **There is no online purchase or checkout** — packages are shown so visitors can see what fits them, but a client can only start with a call.
5. **Mobile-first, fast, accessible** (see Section 10).
6. **Prices are tentative.** Store all prices in one config/data file (e.g. `content/pricing.json`) so they can be changed without touching layout code.
7. **"Call" means the free strategy call only.** The free strategy call is the only thing called a *call* on the site. Paid time is called an **advisory session** (rate card) or a **discovery workshop** (Premium). Never write "free consultation" in one place and "strategy call" in another — use "free strategy call" consistently.
8. **Business time is Lagos time** (Africa/Lagos, UTC+1) for the day-to-night theme and "we're online" status, whatever the visitor's location.

---

## 2. The business in one minute

| | |
| --- | --- |
| **Name** | Blue Oasis |
| **Logo descriptor** | Growth & Automations |
| **What we are** | A Lagos-based strategic digital growth firm. We combine data-driven marketing, AI and automation with premium visual storytelling, and we measure success in leads and revenue, not likes. |
| **Tagline** | Strategic Digital Growth. Executive-Level Positioning. Scalable Revenue Systems. |
| **Positioning line** | We don't operate as content managers. We operate as growth architects. |
| **Headquarters** | Lagos, Nigeria |
| **Markets** | Nigeria and international (priority: United States; also UK, Canada, Australia) |
| **Founders** | Wisdom Olotu (Founder) · Faith Sinachi (Creative Director) |
| **Experience** | 6+ years of combined expertise in data marketing, business strategy, performance analytics and cross-market brand development |
| **Website** | https://blueoasis.me |

**What makes us different:** Most small businesses either post without a plan or pay an agency for content that never turns into sales. Blue Oasis starts with strategy and data, then builds the content, ads, funnels and automation that turn attention into paying customers — and introduces tools most small businesses have never used (AI, analytics, CRM, WhatsApp/SMS automation) in a practical way.

**Value proposition:** For small business owners who are online but not growing, Blue Oasis is the strategic growth partner that brings data, AI and premium creative together to turn attention into revenue. Unlike content agencies that measure likes, we measure leads and sales — and show the numbers every month.

### Mission
To help small businesses grow by putting the tools big companies use — AI, data-driven marketing and smart automation — within their reach, and making those tools work for them.

### Vision
To equip more than 1,000 small businesses with AI, data marketing and modern technology systems they would not otherwise have used, and to see each one grow because of it.

### Values — "the OASIS values"
| Letter | Value | Meaning |
| --- | --- | --- |
| **O** | On time | We deliver when we say we will. A missed week is lost growth for our clients. |
| **A** | Analytics over guesswork | Decisions based on audience behaviour, benchmarks and results, not hunches. |
| **S** | Strategy first | We plan before we post. Every piece of work ties back to a business goal. |
| **I** | In the open | Clients always know what we're doing, why, what it costs and what it's producing. |
| **S** | Shared growth | Our clients' growth is the measure of our work. |

Short form for the site: **On time. Analytics-led. Strategy first. In the open. Shared growth.**

### Why Blue Oasis (5 differentiators)
1. **Strategy before execution** — positioning and market clarity before content. Execution without strategy creates noise; strategy creates leverage.
2. **Data-backed decisions** — audience analytics, competitor benchmarking and performance metrics, not guesswork.
3. **Visual authority** — premium content that raises perception and attracts higher-value clients.
4. **Revenue-focused systems** — visibility connected to funnels, offer positioning and conversion.
5. **International perspective** — global standards, cross-border audiences and competition.

---

## 3. Who the site is for

**Primary:** owner-led small businesses, **2–10 employees**, any industry, in Nigeria or abroad. The **owner/founder is the decision-maker**.
- Online but posting without a strategy; little or no use of data, ads, funnels, CRM or AI.
- Want: more customers, steady leads, a credible premium brand, less time spent on marketing.
- Held back by: limited time and skills, past agencies that delivered content but no sales, uncertainty about AI, tight budgets.

**Secondary:** established companies and corporations needing sharper positioning, paid ads at scale, multi-platform expansion or senior advisory (fit: Scale & Authority tier, add-ons).

**Natural first fit for the AI follow-up offer:** hospitality and boutique businesses (hotels, short-lets, salons, spas, restaurants, event venues) — but the offers are open to all industries. Do not present Blue Oasis as hospitality-only.

**Feelings the site should create:**
- "They understand my business, not just my Instagram."
- "I'll always know what they're doing and what it's producing."
- "They'll introduce us to tools we didn't know we needed."
- "We'll look like a bigger, more serious company."

**US visitors specifically:** worry that overseas agencies are slow because of time zones. Address this with: calls scheduled in US mornings (Lagos is 6 hours ahead of the US East Coast), card billing, month-to-month terms. Do **not** state a specific response-time guarantee until the founders confirm one.

---

## 4. Offers and pricing

Blue Oasis's services fall into two groups — **AI follow-up** and the **growth services** (strategy, content & video, paid ads, funnels & lead generation and executive advisory, sold together as growth retainers) — plus one-off add-ons. The website presents every service, not just two offers (founders' note, 28 November 2026). All prices are tentative and must live in one editable data file.

> **Prices on the website are in US dollars only** (decided 28 November 2026): no naira prices, no currency detection and no NGN/USD toggle. The naira figures below are kept for reference and are not shown on the site.

> **Display only — no online buying.** Packages and prices appear on the site so visitors can understand the options and Ask Oasis can recommend one, but every package button says **"Book a call to get started"**. Clients are invoiced after the call.
>
> **The free strategy call** is the entry point for every new client: no cost, no obligation. On it, Blue Oasis learns about the business and recommends a package. Length: **30 minutes** (decided). Do not confuse it with the paid advisory session or the paid discovery workshop below.

### Offer A — AI follow-up ("Never lose an enquiry again")
AI that replies to enquiries instantly, follows up with every lead, and hands over to the business owner when it matters. Path: **Starter → Care plan → Premium.**

| Package | Nigeria (NGN) | US & international (USD) | Included |
| --- | --- | --- | --- |
| **Starter setup** (one-time) | ₦200,000 founding price (first 5 clients) · list ₦300,000 | $997 founding price (first 5 clients) · list $1,500 | AI instant replies on up to 2 channels; AI follow-up sequence for every lead; lead capture or booking link; human handoff rules the client controls; 1 revision round, handover and 30 days of support |
| **Care plan** (monthly, minimum) | ₦100,000/month | $397/month | Upkeep and monitoring of AI replies and follow-ups; 1 email campaign/month; 2 static posts/month; monthly report; extras from the rate card |
| **Premium** (monthly) | From ₦500,000/month | From $1,500/month | Discovery workshop (paid: ₦100,000 / $350, credited to the project; separate from the free strategy call); monthly strategy session; priority support; custom automations |

**Rate card (Care plan clients):**

| Item | NGN | USD |
| --- | --- | --- |
| Social media management, per platform per month | ₦60,000 | $350 |
| Extra post (graphic or carousel) | ₦10,000 | $35 |
| Short video, edited from client's footage | ₦30,000 | $75 |
| Short video, shot and edited | ₦60,000 | Not offered outside Nigeria |
| Extra email campaign | ₦25,000 | $125 |
| Advisory session (paid, for existing clients) | ₦100,000 per session | On request |
| Websites and custom automations | Quoted after discovery call | Quoted after discovery call |

**Channels:** Nigeria — WhatsApp, Instagram, Facebook Messenger, website chat, email (client pays Meta's WhatsApp fees at cost). US — lead with **SMS**, website chat, Instagram/Facebook DMs (client pays SMS fees at cost).

**Founding client terms:** first 5 clients (in each market) get the founding Starter price with a 6-month price lock, in return for a testimonial, simple before-and-after numbers and permission to share the result.

### Offer B — Growth retainers (USD; NGN pricing not yet set)

| Feature | Foundation | Growth | Scale & Authority |
| --- | --- | --- | --- |
| **Price (USD/month)** | $750 | $1,750 | $3,500 (ad spend billed separately) |
| Best for | Small businesses getting structured | Businesses ready to generate leads | Established brands scaling and expanding |
| Platforms managed | 1–2 | Up to 3 | Multi-platform, with expansion strategy |
| Content assets / month | 12 posts | 16–20 | 25+ |
| Short-form videos / month | 4 | 8 | 12+ |
| Strategy | Monthly content strategy blueprint + brand positioning session | Everything in Foundation | Everything in Growth + quarterly market expansion roadmap |
| Strategy sessions / month (included) | 1 | 2 | On request |
| Paid advertising | — | Setup and testing | Full management and scaling |
| Funnels & lead generation | — | Basic: lead generation campaigns | Advanced |
| Executive advisory | — | — | Included |
| Reporting | Monthly performance analytics report | Monthly report | Monthly report |

(Superseded 28 November 2026: every visitor sees the US dollar prices.)

### Add-ons (one-off, priced on request)
Website build · Landing page design · Email marketing setup · CRM integration · WhatsApp automation · Brand identity package

### How onboarding works (show on Services page)
1. Choose a package → 2. Strategic alignment (goals, audience, positioning) → 3. Asset integration (brand assets, logins, content) → 4. Performance benchmarking (record starting numbers) → 5. Execution scheduling (calendar goes live).

---

## 5. Brand system

### Logo
- Single-colour wordmark: "BLUE OASIS" in wide geometric capitals; the O is a bold ring; a small circle sits above the I; "GROWTH & AUTOMATIONS" in spaced capitals underneath.
- **Asset files** (in the project's `logo/` folder — copy to `public/brand/`):

| File | Use |
| --- | --- |
| `blue-oasis-logo.svg` / `-white.svg` / `-navy.svg` | Full logo with "GROWTH & AUTOMATIONS" descriptor — Oasis Blue (light backgrounds), white (dark/night theme, footer), navy |
| `blue-oasis-wordmark.svg` / `-white.svg` / `-navy.svg` | Logo without the descriptor — header, and any use under 160 px wide |
| `blue-oasis-icon.svg` / `-white.svg` | Icon mark: the ring O alone — social avatars, loaders, ripple motif |
| `favicon.svg`, `favicon.ico` | Browser tab icon (white ring on an Oasis Blue rounded square, works on light and dark tabs) |
| `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Home-screen and web-app icons (`site.webmanifest`) |
| `blue-oasis-logo.png` / `-white.png` | Transparent 2000 px PNGs for email, documents and social |

  These were vector-traced from the original 432 px PNG; they are good for web use. **Swap in the designer's original vector file if one exists**, and keep the same file names. The files have only a small margin — apply the clear-space rule in layout (CSS padding), not in the file.
- **Theme behaviour:** header uses `blue-oasis-wordmark.svg` in day/dawn and `blue-oasis-wordmark-white.svg` in dusk/night (Section 8.4); footer always uses the white version on Deep Navy. Prefer inlining the SVG and setting `fill: currentColor` so the logo follows the theme colour automatically.
- Versions: Primary (Oasis Blue on white) · Reversed (white on Oasis Blue or Deep Navy) · Icon mark (ring O alone) for favicon and social avatars.
- Rules: clear space ≥ cap height on all sides; min width 120 px; below 160 px wide drop the descriptor; only Oasis Blue, white or Deep Navy; never stretch, rotate, add effects or place on busy photos without a solid panel.

### Colours

| Token | Name | HEX | Use |
| --- | --- | --- | --- |
| `--color-primary` | Oasis Blue (from logo) | `#004AAD` | Logo, headings, buttons, links, key highlights |
| `--color-white` | White | `#FFFFFF` | Page backgrounds, text on blue |
| `--color-navy` | Deep Navy | `#0B1F3F` | Body text, footer, dark sections |
| `--color-mist` | Mist Blue | `#E8F0FA` | Section backgrounds, cards, table rows |
| `--color-accent` | Oasis Aqua (optional) | `#2EC4D6` | Small highlights, icons, charts — **never text on white** |

> **28 November 2026:** a trial colour system (`Blue_Oasis_Colours.md`, "Desert Dusk" / "Desert Night") was adopted and then reverted by the founders the same day; this palette is the one in use. That file is kept for reference only.

Balance: ~60% white, 25% Oasis Blue, 10% Navy + Mist, 5% accent. Oasis Blue on white ≈ 8:1 contrast (passes WCAG AA/AAA).

```css
:root {
  --color-primary: #004AAD;
  --color-white:   #FFFFFF;
  --color-navy:    #0B1F3F;
  --color-mist:    #E8F0FA;
  --color-accent:  #2EC4D6;
  --font-heading:  'Montserrat', system-ui, sans-serif;
  --font-body:     'Inter', system-ui, sans-serif;
  --radius:        8px;
}
```

### Typography (Google Fonts)

| Use | Font | Weight | Size |
| --- | --- | --- | --- |
| H1 | Montserrat | Bold (700) | 40–56 px desktop, 32 px mobile |
| H2–H3 | Montserrat | SemiBold (600) | 24–32 px |
| Body | Inter | Regular (400) | 16–18 px (16 px minimum) |
| Buttons | Inter | SemiBold (600) | 16 px |
| Labels / eyebrows | Montserrat | Medium (500), uppercase, wide letter-spacing | 12–14 px |

Headings in sentence case. Eyebrow labels echo the logo's "GROWTH & AUTOMATIONS" style.

### Visual feel
Calm, premium, in control — a clear source of strategy in a noisy market (the "oasis"). Generous white space, clean grids, flat design. Avoid gradients-heavy, glossy or hype aesthetics. Use real photography or clean illustration; no stock images of people presented as clients or team.

### Buttons (decided 28 November 2026)
The founders' "gradient menu" (`button.md`) applied as is (founders' decision, 28 November 2026): every button is a white rounded pill with a soft shadow and a small uppercase, letter-spaced label. On hover and keyboard focus one of the file's five gradients (purple `#a955ff`→`#ea51ff`, blue `#56CCF2`→`#2F80ED`, orange `#FF9966`→`#FF5E62`, green-aqua `#80FF72`→`#7EE8FA`, pink `#ffa9c6`→`#f434e2`) fades in over 500 ms with a blurred glow beneath it, and the shadow drops away. Buttons mix the five gradients as the file does; each label always gets the same one ("Book a free strategy call" blue, "See pricing" purple). Fixes for use on a website (founders' choices): labels are always shown (the file reveals them only on hover, which phones don't have); the label is gray-500 at rest and turns a deep navy (`#071226`) on the gradient, because the file's white text fails WCAG AA on all five gradients. Every gradient end keeps the label at WCAG AA contrast. The effect is instant with reduced motion or paused animations.

### Gradient colours (decided 28 November 2026)
The five gradients from `button.md` (purple, blue, orange, green-aqua, pink) are used as colour across the site, not only on buttons. Text in a gradient is used only at large sizes (prices, letters, numbers), in text-safe versions of each pair: the file's hues at lower lightness by day and the file's colours (lightened where needed) at night, so it keeps at least 3:1 (WCAG AA for large text) on every background. Thin bars, rules and filled tabs use the file's exact colours. A package keeps the same colour everywhere: Starter setup and Foundation blue, Care plan and Growth purple, Premium pink, Scale & Authority orange (`src/lib/tones.ts`).

Requested by the founders:
- **Prices:** the AI follow-up switcher, the growth retainer tiers, the rate card, the Services package summaries and Ask Oasis's package cards.
- **Services and growth retainers:** a gradient bar along the top of each retainer and package card; on Services, the chosen area in the growth-services switcher fills with its gradient; on Home, the five growth services are numbered 01–05 in their gradients.
- **OASIS values:** each letter in its own gradient (O purple, A blue, S orange, I green-aqua, S pink), with a gradient rule under it.

Added by Claude for the founders to keep or remove:
- The statistics on Home ("Why it matters"): the figures in gradients.
- Services "How it works": the step bars and dots in gradients.
- Home "What we offer": gradient bars along the top of the AI follow-up and growth services cards.

### Founders' components used as is (decided 28 November 2026)
The founders asked for supplied components to be used as designed, without recolouring them to the brand palette for now. Since 28 November 2026 the **hero** (`hero - 1.md`, scroll-morph hero) uses the brand colours (the page ground with a faint glow in the heading colour) and the **footer**'s hills are brand blues instead of green; these keep their own colours: the **AI follow-up pricing switcher** (`price component.md`, "Pricing 7": neutral greys, black check badges), the **contact form** (`contact - component.md`, shadcn form layout: neutral greys, red asterisks). The footer (`cta.md`, "Meadow Rise Footer") keeps its layout, motion and serif italic accent. The **Work slider** (`client component.md`, "Lumina interactive list", 29 November 2026) keeps its own dark look, Cormorant Garamond display type and glass transition; its commercial fonts (PP Neue Montreal, PPSupplyMono) aren't in the project, so Inter and the system monospace stand in. They keep Blue Oasis content and the site's buttons; only accessibility fixes were made (contrast, keyboard use, no-JavaScript and reduced-motion fallbacks). Revisit brand colours later if wanted.

### Voice and tone
A confident senior adviser who explains things simply.
- **Clear over clever** — short sentences, plain words.
- **Outcome-led** — leads, customers, revenue; not "engagement" for its own sake.
- **Confident, not arrogant** — state what we do, back it with data.
- **Warm and direct** — friendly with small business owners, polished with corporates.
- **Honest** — no inflated promises.

| Don't say | Say |
| --- | --- |
| "We'll make you go viral!" | "We'll build a steady flow of qualified leads." |
| "Leverage synergistic omnichannel solutions" | "We run your social, ads and email as one system." |
| "Content management" | "Growth strategy and execution" |

**Approved headline options:** "From online presence to market authority." · "Growth architects for ambitious businesses." · "Strategy first. Results always." · "Never lose an enquiry again." (AI follow-up offer)

---

## 6. Design direction: "The ripple"

### The concept
The ring-shaped **O** in the Blue Oasis logo is the site's motion idea. An oasis is calm water in a noisy desert; Blue Oasis is calm strategy in a noisy digital market. Motion should feel like **water: slow, smooth, responsive, never frantic.**

### The motion moments (and only these)
1. **Scroll-morph hero (Home; rebuilt 28 November 2026 from the founders' `hero - 1.md`, replacing the corridor).** Twenty portrait photo cards (water, oasis and lagoon scenes — no people) scatter in, line up and close into a circle around the line "Strategic digital growth" with "Scroll to explore". As the visitor scrolls, the circle opens into an arc along the bottom of the screen while the headline, subheading and buttons fade in above it; scrolling further shuffles the cards along the arc, and the arc leans gently toward the pointer. Hovering a card flips it to show the ring O. The hero stays on screen (sticky) while it plays, then the page scrolls on; scrolling is never captured, so keyboard, scrollbar and touch all work, and keyboard users tabbing to the buttons are taken to where they show.
   - **Day and night photo sets:** daytime photos in the light theme, night photos in the dark theme (Section 8.4). Files: `public/hero/day/` and `public/hero/night/`, listed in `src/content/hero-images.ts`. Photos are atmosphere only — never present them as client work or results.
   - Ask Oasis sits in its own band directly under the hero (the component has no room for it), as a chat window (founders, 28 November 2026): greeting and suggested questions as bubbles, the conversation in bubbles, a message box with a round send button.
   - Nothing overlaps (founders, 28 November 2026): the opening line is sized to fit inside the ring, "Scroll to explore" sits below it, and the arc is placed under the headline and buttons, with smaller cards on short screens.
   - **Ring ripple** (founders, 28 November 2026): when the cards close into the ring, two rings of water spread out from it, once. The ring is sized to stay clear of "Scroll to explore" on short screens.
   - **Ripple ending** (founders, 28 November 2026): over the last stretch of scrolling the cards sink into rings of water spreading from the arc and the glow fades into the page colour, so the hero flows into the next section. Still for reduced motion and Pause.
   - **Colours** (brand palette, Section 5): the page ground (white by day, Deep Navy at night) with a faint glow rising from the bottom edge in the heading colour (Oasis Blue water by day, white moonlight at night). Headline in the heading colour, brand buttons.
2. **"Watch it work" scroll story (Home; removed from Services 28 November 2026).** The founders will supply a video of how this animation should look; rebuild it to match once it arrives. A pinned section that demonstrates the AI follow-up offer as the visitor scrolls:
   1. An enquiry arrives (a message bubble appears on a phone mock-up: "Hi, do you have a room this weekend?")
   2. The AI replies in seconds (typing indicator → reply; a small timer shows "Replied in 4 seconds" — illustrative, label it as an example)
   3. The AI follows up later ("Just checking in — shall I hold the room for you?")
   4. The customer books (booking confirmation; handoff to the owner)
   This shows the product instead of describing it. Use a generic, clearly fictional example — no real client names.
3. **Ripple page transitions.** When moving between pages, a blue ripple expands from the centre (or from the clicked link) and clears to reveal the new page.
4. **Services switcher.** On the Services page, as the visitor moves through the **five growth-retainer areas — Strategy → Content & video → Paid ads → Funnels & lead gen → Executive advisory** — one illustration changes state to match the active area (line-drawn, Oasis Blue on white). The AI follow-up offer is not part of the switcher; it has its own "Watch it work" story.

5. **Footer hills (every page; added 28 November 2026, founders' decision).** The closing call to action and the site footer are the founders' "Meadow Rise Footer" (`cta.md`), used as is: a serif-italic accent in a pale sky over six ridges of hills that roll into haze, the nearest darkening into the footer ground. The hills are brand blues (founders, 28 November 2026, instead of the component's green): white-to-Mist sky, hills from pale Mist through Oasis Blue to a Deep Navy ground, Oasis Blue headline and button (`src/lib/footer-palettes.ts`). When the footer comes into view, a horizon line draws out, the hills rise back to front while the fog lifts, the headline rises word by word, and faint wildflower drawings sketch themselves into the ground; afterwards mist drifts between the ridges, the light follows the pointer, and the hills shift in parallax. In the dark theme the range is moonlit blue under a Deep Navy sky, with stars. The hills are painted once per size and composited each frame, and the canvas sleeps when the footer is off-screen.
6. **OASIS values (Home and About; added 28 November 2026).** When the values strip scrolls into view, the five tiles rise in one after another, each letter lifts out of a mask and a short rule draws under it, so O-A-S-I-S spells itself out. Plays once.
7. **"How it works" (Services; added 28 November 2026).** The three AI follow-up steps (instant reply → follow-up → human handoff): a line draws across each step in turn, then its text rises in. Plays once.
8. **Client logo loop (Home under the hero, and the Work page; added 29 November 2026, founders' client pack `Blue_Oasis_Clients.md`).** "Brands we’ve worked with": an endless, slow row of client logos (about 40 px/s) in their own colours, each logo tile with a gradient bar along its bottom edge and each name tile (no logo file) filled with a gradient, in button.md’s five gradients with a deep navy name (founders, 1 December 2026: no grey, no hover needed to see colour), that pauses on hover and keyboard focus; each logo opens that client's project snapshot. A still, wrapping row for reduced motion and Pause. Every client is in it: logos, or name tiles where there is no logo file (live since 1 December 2026).
9. **Work slider (the "Brands we’ve worked with" section of the Work page; added 29 November 2026, founders' `client component.md`, used as is).** The "Lumina interactive list". Founders, 1 December 2026: it shows **only the client logo files**, one slide per client logo (the logo on a white plate over Deep Navy, built by `scripts/make-logo-slides.mjs` into `public/clients/slides/`; name, short description, link to the client's page when it has a write-up), with a WebGL glass transition, split-letter title animations, a numbered counter and progress-line navigation that auto-advances every 5 seconds. Its own dark look and Cormorant Garamond display type, as supplied. No auto-advance and instant changes for reduced motion and Pause; auto-advance also pauses on hover and focus.

Everything else stays **still and clean**: no fade-up on every section, no hover animation on every card, no scattered effects. Two small feedback effects are not motion moments: the button hover (Section 5, Buttons) and the card rising in when a tab is chosen in the AI follow-up package switcher (Section 7, Pricing).

### What we borrow from each reference site

| Reference | Link | Borrow | Avoid |
| --- | --- | --- | --- |
| **Les Animals** | https://lesanimals.digital/en/ | The slow, smoky blue wave canvas behind the hero; statement lines that reveal on scroll. Closest match to the "oasis" feel, and only ~1 MB. | — |
| **Stripe** | https://stripe.com/ | Restraint: slow animated gradient behind the headline that never competes with the text; the light-line globe idea (could show "Lagos to the world" connections); reduced-motion handling (gradient holds still, transitions switch off). | Copying Stripe's colours or layout. |
| **darkroom.engineering** | https://darkroom.engineering/ | Buttery smooth scrolling (Lenis + GSAP ScrollTrigger) on a very light page (~0.65 MB); smooth scroll that switches off for reduced-motion users. | Neon colours, pixel fonts. |
| **Hello Monday** | https://www.hellomonday.com/ | The idea of one illustration that changes state as the service word changes — used for our Services switcher. | Heavy illustration weight (~12.6 MB). |
| **Graza** | https://www.graza.co/ | Pinned story panels that advance as you scroll — used for "Watch it work"; a visible **"Pause animations"** control. | Page weight (~71 MB) and video-heavy loading. |
| **Waaark** | https://waaark.com/ | Shape-based transitions between pages and line-by-line heading reveals — adapted as our ripple transition. Very light (~0.4 MB). | Liquid blob shapes in multiple colours; keep ours a single blue ripple. |

### Optional template starting points (Framer)
If the founders choose Framer instead of custom code: **Conversion** (free — https://www.framer.com/marketplace/templates/conversion/), **Viper** (free — https://www.framer.com/marketplace/templates/viper/) or **Mandala** (paid — https://library.veloxthemes.com/templates/mandala). Re-skin fully with the Blue Oasis brand; do not ship template copy or imagery. [[TBD: Framer vs custom code]]

### Motion rules
- **Tooling (custom-code build):** native browser features — CSS sticky, IntersectionObserver and CSS transitions — for "Watch it work", the switcher and page transitions. **GSAP and Lenis are not used for now** (decided 28 November 2026; smooth scrolling can be added later if wanted, switched off for reduced motion and paused animations). Hero and pricing switcher: the **Motion** library (`motion`, formerly Framer Motion), as the founders' components use it; no WebGL. Footer hills: the founders' 2D canvas, painted once per size and composited each frame. Values and "How it works": IntersectionObserver and CSS transitions. Services illustration: inline SVG (Lottie or Rive only if SVG can't do the job).
- **Performance budget:** home page ≤ 2 MB on first load on mobile (the hero experiment measured about 0.8 MB including photos); hero photos must not block the headline or CTA from rendering; lazy-load everything below the fold; the footer canvas sleeps when off-screen; hero photos are served resized by Next's image optimiser.
- **Reduced motion:** respect `prefers-reduced-motion` — show the hero's finished arc still, with the headline and buttons in place; show the footer hills still with the text already in place; show the OASIS values and "How it works" at once; show the "Watch it work" steps as a static sequence, use instant page changes, and turn off smooth scroll.
- **Pause control:** a small "Pause animations" toggle in the header, remembered in localStorage; it stops the hero, the footer hills and every other motion moment.
- **Low-power fallback:** without JavaScript the hero headline, subheading and buttons are still in the page for search engines and screen readers, and the footer text shows over its dark ground.
- **Speed and feel:** easing should be soft (e.g. `power2.out` / `expo.out`), durations 0.6–1.2 s for reveals, ripples expand slowly; nothing bounces, flashes or spins.
- **Accessibility:** motion never carries information on its own — every step of "Watch it work" also exists as readable text.

---

## 7. Sitemap and page specs

```
/                 Home
/about            About
/services         Services (AI follow-up + growth retainers + add-ons)
/pricing          Pricing (US dollars)
/work             Work ("Our work"; replaced /case-studies 29 Nov 2026) ← in the nav: "Brands we’ve worked with" (clients) and "Projects"
/work/<id>        One page per client or project with a write-up
/insights         Insights (blog)
/contact          Contact / book a call
/privacy          Privacy policy   [[TBD: legal text]]
/terms            Terms            [[TBD: legal text]]
```

Every page ends with the primary CTA: **"Book a free strategy call."**

### Home `/`
- **Hero:** H1 "From online presence to market authority." Sub: "Blue Oasis helps small businesses turn attention into revenue with strategy, data, AI and premium creative." CTA: Book a free strategy call · secondary: See pricing.
- **Scroll-morph hero** (Section 6, moment 1): photo cards circle the opening line, then open into an arc as the visitor scrolls while the headline, subheading and buttons fade in.
- **Client logo loop** directly under the hero, "Brands we’ve worked with" (Section 6, moment 8), once clients are shown (Section 7, Work).
- **Ask Oasis bar** under the hero: "Ask anything about growing your business…" with 3–4 tap-to-ask chips (Section 8).
- **Problem strip:** missed enquiries and slow replies cost customers (use a sourced stat from Section 11).
- **"Watch it work" scroll story** (Section 6, moment 2) for the AI follow-up offer.
- **What we offer — every service** (restructured 28 November 2026): AI follow-up ("Never lose an enquiry again") as the lead card; beside it the five growth services (Strategy, Content & video, Paid ads, Funnels & lead gen, Executive advisory), noting they combine into the Foundation, Growth and Scale & Authority plans; underneath, the one-off add-ons.
- **Why Blue Oasis:** the 5 differentiators.
- **OASIS values** strip (animated, Section 6, moment 6).
- **Who we help:** owner-led businesses with 2–10 people, in Nigeria and worldwide; also established companies.
- **Proof:** 6+ years combined expertise; monthly transparent reporting. Testimonials section hidden until real ones exist.
- **Final CTA:** in the site footer on every page (Section 6, moment 5): "Strategy first. Results always.", "Likes don't pay the bills. We focus on the leads and sales that do, and show you the numbers every month." (founders, 29 Nov; the About page keeps the value proposition wording), "Book a free strategy call" and "See pricing".

### About `/about`
- Message: "Growth architects, not content managers."
- Mission, vision, OASIS values; Lagos base and international reach.
- No founders section (removed 28 November 2026, founders' decision). The founders' names and titles stay in the site's structured data and in Ask Oasis's facts only; no bios or photos.

### Services `/services`
- Message: "Strategy, content, ads and systems — working as one."
- Section 1: **AI follow-up** — how it works (instant reply → follow-up → human handoff, animated: Section 6, moment 7), channels, and the Starter/Care/Premium package switcher (as on Pricing). The "Watch it work" story and the calculator were removed from Services on 28 November 2026.
- Section 2: **Growth retainers** — presented with the Services switcher (Section 6, moment 4), one state per area: Strategy, Content & video, Paid ads, Funnels & lead gen, Executive advisory.
- Section 3: **Add-ons**.
- Section 4: **Onboarding steps** (5 steps).
- CTA on every package: **Book a call to get started**. Secondary: "Not sure which fits? Take the 60-second Growth check" (opens Ask Oasis).

### Pricing `/pricing`
- Message: "Start where you are. Scale as you grow."
- **Prices in US dollars only** for every visitor (decided 28 November 2026; replaces the NGN/USD detection and toggle), with "All prices are in US dollars" near the top.
- Show AI follow-up packages + rate card and growth retainers.
- **AI follow-up packages as a switcher** (decided 28 November 2026; the founders' `price component.md`, "Pricing 7", used as is): a centred badge, heading and intro, a pill toggle for Starter setup / Care plan / Premium, and one card for the chosen package (what's included, the price in dollars, "Book a call to get started"), then "Not sure which plan is right? Talk to our team". All three stay in the page's HTML for search engines. Growth retainers stay side by side, so the tiers can be compared.
- Every package card button: **"Book a call to get started"** (opens the booking flow with that package pre-selected as the visitor's interest). No "Buy", "Subscribe" or checkout buttons anywhere.
- Founding-client offer banner ("First 5 clients: founding price + 6-month price lock"). Optional live counter ("3 of 5 founding spots left") **only if driven by a real number** the founders update.
- Add-ons: "Priced on request."
- Label prices as "Prices may change" in small print.
- **No traditional FAQ accordion.** Questions are answered by Ask Oasis (Section 8): an ask bar at the top of the pricing page with tap-to-ask chips, and small "?" prompts beside the relevant price. For SEO and no-JavaScript visitors, also render the same questions and answers as plain crawlable text (with `FAQPage` schema) lower on the page, visually quiet. Starter questions (answers only from this file): Do you work with businesses outside Nigeria? (Yes — US, UK, Canada, Australia and more.) What does the Care plan include? Who pays WhatsApp/SMS fees? (The client, at cost.) Can I add extras? (Yes, from the rate card.) Are there long contracts? (US/international: billed monthly by card, no long contracts.) [[TBD: confirm contract terms for Nigerian clients]]

### Work `/work` (replaced the hidden case studies page, 29 November 2026)
From the founders' client pack (`Blue_Oasis_Clients.md`; data in `src/content/clients.json`, case files in `docs/clients/case-files/`). Wording: **"Brands we’ve worked with"** (founders, 1 December 2026: the work shown was done as Blue Oasis; it was "Brands our team has worked with" until then). Never show Eddyliz Printz's own client list, prices or budgets from the documents, or "TBS / The Brown Sage" as a client.
- **Clients and projects (founders, 1 December 2026; no hidden clients):** one list in `clients.json`, two views.
  - **Clients** ("Brands we’ve worked with", `isClient: true`): the moving logo strip on Home and the Work page. Astra Energy, Nexus Global Shelters, Prince 7 Youth Development Initiative, Thinkers Hub Africa, DoxnPlay and Eddyliz Printz Xpress with their logos; Gift Card Home, AA Wellness & Spa, A.A Hotel and Aridolf as name tiles (founders, 1 December 2026: their names are their logos on the site). A logo with a write-up opens its snapshot; Eddyliz has no write-up yet, so its tile is not a link.
  - **Projects** (entries with gallery images): the project cards. Astra Energy, Nexus, P7YDI, Thinkers Hub Africa, DoxnPlay and The Blue Crimson (a project only, not in the client strip). The Blue Crimson shows its cover only; its inner pages hold financial projections.
  - Results only when confirmed (metric, before/after, period, source); a quote only with `approved: true`. The clients have not yet been asked about being shown (founders’ decision to show them; tracked in `CHECKLIST.md`).
- **Page:** heading "Our work" and intro "The brands we’ve worked with, and a selection of our projects."; **Brands we’ve worked with** (the Lumina slider of the client logo files, moment 9, then the moving logo strip with every client, moment 8); **Projects** (project cards with service filters); "Book a free strategy call". In the navigation and the sitemap. Every entry with a write-up has its own page `/work/<id>`.
- **Project snapshot:** clicking a logo opens a drawer (from the right on desktop, a bottom sheet on phones): logo, name, industry and location (city only), service chips, About, The problem, What we did, What we delivered, What we achieved, Results (only if confirmed), Testimonial (only if approved), Gallery (opens larger), "Book a free strategy call" and a link to the client's own page `/work/<client>`. Founders' working notes ("[[TBD]]", "(Confirm …)") never show.
- **Testimonials ("What clients say"):** built, hidden until at least three approved quotes exist.
- **Ask Oasis** knows the clients and projects with a write-up, and never quotes results or testimonials that aren't confirmed.

### Insights `/insights`
- Message: "Making AI and data practical for small businesses." Blog index + article template. Seed with 0 posts (do not generate fake articles); optionally list planned topics as drafts in the CMS.

### Contact `/contact`
- Message: "Let's talk growth."
- **Booking form fields:** name, email, phone/WhatsApp, business name, industry, country, team size (1 / 2–10 / 11–50 / 50+), main goal, monthly budget range, message, preferred call time.
- Submissions go to email (blueoasis@blueoasis.me) and/or a CRM; send an auto-confirmation email.
- **Primary: embedded booking calendar** (Section 8). The form is the alternative for visitors who'd rather send details.
- **Form layout:** the founders' `contact - component.md` (shadcn form layout), used as is: small labels with a red asterisk on required fields, a six-column grid, a divider, then "Clear form" and "Send my request" on the right. Email and location sit under the page intro.
- Contact details (see Section 9).

### Global elements
- **Header:** logo, nav (Home, About, Services, Pricing, Insights, Contact), CTA button.
- **Footer:** the closing call to action over the hills (Section 6, moment 5): "Strategy first. *Results always.*", the "Likes don't pay the bills" line and "Book a free strategy call"; then the logo, positioning line, Lagos status line, "Explore" and "Contact" link columns, socials (once handles exist), © Blue Oasis, privacy/terms, Pause animations and Cookie settings. The component's newsletter signup is off until there is a newsletter and a list to store sign-ups.
- **Ask Oasis chat bubble** on every page (Section 8), with a handoff option to WhatsApp (Nigeria) or SMS (US). [[TBD: numbers]]
- **Sticky "Book a call" button** on mobile.
- **Lagos status line** in the header or footer (Section 8).
- **Theme switch** (sun/moon) to override the automatic day-to-night theme.

---

## 8. Conversion features

The site exists to turn visitors into booked strategy calls. Four features do that.

### 8.1 Booking a strategy call (the only conversion)
- **Embedded booking calendar** (**Cal.com** — decided) on the Contact page, inside Ask Oasis, and in a modal opened by every "Book a call" button. Visitors never leave the site.
- Shows available slots in the **visitor's own time zone** (the booking tool handles conversion), with Blue Oasis availability set in Lagos time.
- **Qualifying questions at booking** (set up in Cal.com; identifiers in brackets): business name (`business_name`), business type/industry (`industry`), team size, 1 / 2–10 / 11–50 / 50+ (`team_size`), country (`country`), main goal (`main_goal`), monthly budget range (`budget`), the package they're interested in (`package`, pre-filled if they came from a package card), WhatsApp number (`whatsapp`), plus Cal.com's own additional-notes field (`notes`). Each answer is logged in the Google Sheet under its identifier.
- **Confirmation and reminders** by email, plus WhatsApp (Nigeria) or SMS (US) if the tool supports it — reduce no-shows.
- Bookings go to the founders' calendar, are emailed to blueoasis@blueoasis.me, and are logged as a row in a **Google Sheet** (the lead log — no separate CRM for now).
- Track as the primary conversion event in analytics (`booking_completed`), with the source (hero, pricing card, Ask Oasis, footer).
- **No checkout, payment or subscription flow** in this version.

### 8.2 Ask Oasis — the AI assistant (replaces the FAQ page and the chat widget)
**Core idea:** Blue Oasis sells AI that replies to enquiries instantly. The site's own assistant *is that product working live* — every visitor experiences an instant, helpful reply, a follow-up and a booked call. After a good exchange it can say: *"This is the kind of assistant we set up for businesses like yours."*

It appears in three places, as one assistant with one memory per visit:
1. **Ask bar** in the Home hero and at the top of the Pricing page: "Ask anything about growing your business…" with tap-to-ask chips, e.g. "What does the Care plan include?", "Do you work with US businesses?", "How do we get started?", "Not sure which package? Take the 60-second Growth check". Answers appear inline under the bar, without opening a chat window.
2. **Chat bubble** on every page for longer conversations.
3. **Contextual "?" prompts** beside relevant content (e.g. "Who pays WhatsApp fees?" next to the Care plan price) that open the answer in Ask Oasis.

**Answers come with action buttons, not just text:**
- Pricing question → shows the price (in US dollars) + **"Book a call to get started"**.
- "Can we talk?" / "I want to start" → opens the **booking calendar inside the chat**.
- "I'd rather WhatsApp" (Nigeria) / "Text me" (US) → hands over to WhatsApp or SMS with a summary of the conversation.
- Collects name and email/phone before any human handoff.

**The 60-second Growth check (guided mode):** Ask Oasis asks 4–5 short questions — business type, team size, biggest problem (e.g. missed enquiries, no leads, no time for social media), country, rough monthly budget — then recommends **one** package with its price (in US dollars), a one-line reason, and a booking button. It recommends; it never sells or takes payment.

**Guardrails (must follow):**
- Answers **only from approved content** (this file / a knowledge file generated from it). If it doesn't know, it says so and offers a call.
- Never invents prices, results, timelines, guarantees, clients or testimonials. Never promises outcomes.
- Quotes prices in US dollars only, for every visitor (as on the Pricing page).
- Friendly, clear, brief — follows the voice guide in Section 5.
- Logs questions (anonymised) so the founders can see what customers ask most.
- Clear label that it is an AI assistant; easy route to a human.
- Works on mobile; keyboard accessible; does not slow the page (load the chat script after the main content).

**Tech note:** an LLM API (**Claude API from Anthropic** — decided) with a system prompt built from this file, a small retrieval knowledge base of approved answers, and tool calls for "open booking", "show package", "hand off to WhatsApp/SMS". The API key stays on the server (a Next.js API route), never in the browser.

**As built (28 November 2026):**
- Model: **Claude Opus 5.5**, at low effort for quick, short replies (switchable to Sonnet 5.5 or Haiku 5.5 in settings). If Anthropic's safety checks decline a reply, it is re-run on Anthropic's recommended fallback model.
- Knowledge: generated from the site's own content files (company facts, offers, `pricing.json`, approved FAQ answers and statistics), so the assistant and the pages never disagree. It is small enough to send in full with every message, cached, so no separate retrieval step is needed.
- Package cards show the price from `pricing.json`; the model never types the card's price.
- Until WhatsApp and SMS numbers exist (Section 9), the handoff offers a pre-filled email and the free strategy call.
- Without an API key the site shows the ask bar as "Coming soon" and keeps the written answers.
- Estimated cost: about 1–2 US cents per message, roughly 5–10 cents per conversation (to confirm with real traffic). Set a monthly spend limit in the Anthropic Console.

### 8.3 Missed-enquiry calculator — removed
Removed from Home and Services on 28 November 2026 (founders' decision).

### 8.4 Day-to-night theme on Lagos time
The site's colours follow **the time of day in Lagos** (Africa/Lagos, UTC+1) for every visitor — it reflects Blue Oasis's working day, not the visitor's clock.

| Lagos time | Look |
| --- | --- |
| Dawn, 06:30–08:00 | Soft Mist Blue (#E8F0FA) base, pale light |
| Day, 08:00–18:30 | White base with Oasis Blue (#004AAD) |
| Dusk, 18:30–20:00 | The page turns dark at 18:30 in deeper blue tones, then blends to full night by 20:00 |
| Night, 20:00–06:30 | Deep Navy (#0B1F3F) base; the footer sky shows stars and a moon; text switches to white/Mist |

- **Light ↔ dark crossover at 06:30 and 18:30 Lagos time** (decided), roughly Lagos sunrise and sunset, with a short fade. Within the light stages (dawn → day) and the dark stages (dusk → night), colours blend gradually: dawn → day around 07:30–08:30, dusk → night 19:00–20:00. Optionally compute the exact daily sunrise/sunset for Lagos (6.52° N, 3.38° E) instead of fixed times.
- **Gradual within light and within dark:** interpolate the colour tokens (CSS custom properties) between stages based on Lagos minutes; update every few minutes; never flicker. A gradual blend from the light page to the dark one isn't used, because text would fail WCAG AA contrast partway through.
- **Dusk timing (decided):** the whole site turns dark at 18:30; full night by 20:00.
- The hero shows its day photo set in the light theme and its night set in the dark theme.
- **Status line tied to the offer:**
  - During Lagos working hours — **Monday to Friday, 9:00–17:00 Lagos time** (decided): "We're in the studio in Lagos right now."
  - Outside them: "It's night in Lagos — our AI is still answering. Ask Oasis anything." (opens Ask Oasis)
- **Overrides:** a sun/moon switch lets visitors pick light or dark (remembered in localStorage); reduced-motion users get the stage colours without animated transitions.
- **Accessibility:** every stage's text, buttons and links must meet WCAG AA contrast — test all four palettes, not just day and night.
- Compute Lagos time from UTC (`Intl.DateTimeFormat` with `timeZone: 'Africa/Lagos'`), not from the visitor's local clock.

---

## 9. Contact details

| Channel | Value |
| --- | --- |
| Website | https://blueoasis.me |
| Public email | blueoasis@blueoasis.me (use this on the site) |
| Backup email | blueoasis@gmail.com (do not display publicly) |
| LinkedIn | Blue Oasis |
| Instagram | [[TBD]] |
| TikTok | [[TBD]] |
| WhatsApp | [[TBD]] |
| Telegram | [[TBD]] |
| Location | Lagos, Nigeria |

---

## 10. Technical requirements

- **Mobile-first and fast:** most Nigerian visitors are on phones and mobile data. Target Lighthouse ≥ 90 for performance and accessibility; compress images (WebP/AVIF), lazy-load media, self-host or preload fonts.
- **Accessibility:** WCAG 2.1 AA — semantic HTML, alt text, keyboard navigation, visible focus states, sufficient contrast (never Aqua text on white).
- **SEO:** unique title and meta description per page; Open Graph/Twitter cards using the logo; `sitemap.xml`, `robots.txt`; schema.org `Organization` / `ProfessionalService` with Lagos address area and founders. Target themes: "digital growth agency Lagos", "AI follow-up for small business", "AI lead follow-up", "social media management Nigeria", "missed enquiries".
- **Analytics from day one:** **Google Analytics 4** (decided), loaded **only after the visitor accepts analytics cookies** in a consent banner (decline by default), with Consent Mode set to denied until then, + event tracking on `booking_completed` (primary conversion), booking opened, Ask Oasis opened/question asked/handoff, Growth check completed, CTA clicks and theme switch. Consent banner where required (decline non-essential by default).
- **Content editable without code:** prices, FAQs, testimonials and blog posts in data files or a simple CMS.
- **No payments or checkout** in this version.
- **Form and booking emails:** sent with **Resend** (decided) to blueoasis@blueoasis.me, with an auto-confirmation to the visitor; each submission also appended to the **Google Sheet** lead log (via a service account or Apps Script webhook). Keys live in `.env.local`, never in code.
- **Legal pages:** use the drafts in `legal/privacy-policy.md` and `legal/terms.md` for `/privacy` and `/terms`, keeping every `[[TBD]]` visible until a lawyer completes them. Add a "Cookie settings" link in the footer that reopens the consent banner.
- **Forms:** spam protection (honeypot or captcha), success/error states, stored submissions.
- **Stack:** Next.js + Tailwind CSS (no GSAP/Lenis for now — see Section 6, Motion rules), content in Markdown/JSON (custom-code build; Framer not used unless the founders decide otherwise).
- **Code:** a **private GitHub repository** owned by a Blue Oasis GitHub organisation (not a personal account), with the founders as owners. [[TBD: organisation name and who owns it]]
- **Hosting:** Vercel. Develop and preview on the free Hobby plan, but **move to Vercel Pro (about $20 per user per month) before the site goes live**, because Vercel's Hobby plan is for personal, non-commercial use only and a business website counts as commercial. Alternatives with free commercial tiers: Netlify or Cloudflare Pages.
- **Domain:** blueoasis.me is **owned by Blue Oasis** and the site will be hosted on it. No live site was reachable at the time of writing. Before connecting it to Vercel, check where the domain is registered and whether its DNS currently powers anything (especially **email for blueoasis@blueoasis.me** — keep the existing MX records when changing DNS). [[TBD: registrar and DNS access]]

---

## 11. Approved statistics (with sources)

Use only these, always with the source link.

| Stat | Source |
| --- | --- |
| 58% of US small businesses use generative AI (up from 40% in 2024) | [US Chamber of Commerce, 2025](https://www.uschamber.com/technology/artificial-intelligence/u-s-chambers-latest-empowering-small-business-report-shows-majority-of-businesses-in-all-50-states-are-embracing-ai) |
| Only 37.8% of calls to small businesses reach a live person | [411 Locals, via dev.to](https://dev.to/connor_gallic/how-to-stop-missing-business-calls-7-fixes-that-actually-work-38k1) |
| 37% of calls to salons and spas go unanswered | [Zenoti](https://www.zenoti.com/en-uk/thecheckin/how-track-salon-call-conversion-rate) |
| Responding within 5 minutes makes a business ~21× more likely to qualify a lead than waiting 30 minutes | [Callingly (Lead Response Management study)](https://callingly.com/blog/state-of-speed-to-lead) |
| Only 3% of teams respond to new leads within 5 minutes | [Neil Patel](https://neilpatel.com/marketing-stats/response-time-new-leads/) |
| 54% of small business owners manage marketing on their own | [BrightLocal](https://www.brightlocal.com/research/smb-m) |
| 23% of SMB decision-makers say not knowing what's working is their top marketing frustration | [Constant Contact via MarketingProfs](https://www.marketingprofs.com/chirp/2024/53746/leveraging-ai-for-viral-content-is-it-possible) |

---

## 12. Open items (do not block the build — use placeholders)

- WhatsApp, Telegram, Instagram and TikTok handles/numbers
- Designer's original vector logo, if one exists (traced SVGs are provided and usable)
- For each client in the client pack: was the work delivered, may we show their name and logo, any real results, a testimonial, official logo files and images of the finished work, and whether it was done as Blue Oasis (`Blue_Oasis_Clients.md`, section 7)
- Contract terms for Nigerian clients
- Lawyer review of the privacy policy and terms (business registration details to be added once registered)
- GitHub organisation/account for the repository
- Domain registrar and DNS access for blueoasis.me (and where its email is hosted)
- Privacy policy and terms text
- The founders' video for the "Watch it work" animation
- Licences of the supplied components (hero, pricing, contact form, footer, button)
- Licences for the hero photos (supplied by the founders; to be cleared or replaced before launch — see `docs/hero-image-sources.md`)
