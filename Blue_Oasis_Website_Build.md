# Blue Oasis — Website Build Context

> **For Claude (or any AI/developer) building blueoasis.me.** Read this whole file before writing code or copy. It is the single source of truth for the business, the offers, the brand and the site requirements. If something you need is not here, ask — do not invent it.
>
> Source: *Blue Oasis — Business & Brand Master Document* (November 2026). Last updated: 28 November 2026 (ripple corridor hero restored; dusk timing, the length of the free strategy call and the Cal.com booking questions decided; Ask Oasis built on the Claude API; hero water removed, footer call to action set over rising ridges, new button and pricing styles).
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

Blue Oasis sells **two offers**. All prices are tentative and must live in one editable data file.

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

For Nigerian visitors, show retainers with **"Contact us for naira pricing"** instead of a number.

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
Labels always visible. On hover and keyboard focus a soft gradient fades in over the button (Oasis Blue easing into a touch of Oasis Aqua, or white into Aqua on dark backgrounds), with a blurred glow beneath it. Adapted from the founders' "gradient menu" reference (`button.md`), in brand colours only. Every gradient end keeps the label at WCAG AA contrast. The effect is instant with reduced motion or paused animations.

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

### The five motion moments (and only these)
1. **Corridor hero (Home).** A stream of images flowing out of the ring O, on a calm blue background coloured by the Lagos time of day (adapted from the founders' `hero section 1.md`). The animated water layer and its pointer ripples were removed on 28 November 2026 (founders' decision):
   - **The corridor:** the ring O sits at a vanishing point below the headline, and two mirrored rails of portrait photo cards (water, oasis and lagoon scenes — no people) stream slowly out of it toward the viewer. Cards move at a calm pace (about 34 seconds per journey), carry a light blue tint so they sit in the palette, and never pass behind the headline, subheading or buttons: on large screens the vanishing point sits below the text; on phones the corridor is its own band under the buttons.
   - **Day and night photo sets:** daytime photos show 06:30–18:30 Lagos time and night photos otherwise, switching with the light/dark crossover (Section 8.4). Only the visible set downloads. Files: `public/hero/day/` and `public/hero/night/`, listed in `src/content/hero-images.ts`.
   - The headline reveals line by line once on load. This is the site's single "wow" moment. Corridor photos are atmosphere only — never present them as client work or results.
2. **"Watch it work" scroll story (Home and Services).** A pinned section that demonstrates the AI follow-up offer as the visitor scrolls:
   1. An enquiry arrives (a message bubble appears on a phone mock-up: "Hi, do you have a room this weekend?")
   2. The AI replies in seconds (typing indicator → reply; a small timer shows "Replied in 4 seconds" — illustrative, label it as an example)
   3. The AI follows up later ("Just checking in — shall I hold the room for you?")
   4. The customer books (booking confirmation; handoff to the owner)
   This shows the product instead of describing it. Use a generic, clearly fictional example — no real client names.
3. **Ripple page transitions.** When moving between pages, a blue ripple expands from the centre (or from the clicked link) and clears to reveal the new page.
4. **Services switcher.** On the Services page, as the visitor moves through the **five growth-retainer areas — Strategy → Content & video → Paid ads → Funnels & lead gen → Executive advisory** — one illustration changes state to match the active area (line-drawn, Oasis Blue on white). The AI follow-up offer is not part of the switcher; it has its own "Watch it work" story.

5. **Footer ridges (every page; added 28 November 2026, founders' decision).** The closing call to action and the site footer sit in a range of soft ridges, adapted from the founders' "Meadow Rise Footer" reference (`cta.md`) and recoloured from pale Mist through Oasis Blue to Deep Navy. When the footer comes into view, the ridges rise back to front out of a pale haze and the headline rises word by word; afterwards mist drifts slowly between the ridges and the light leans toward the pointer. In the dark theme the sky turns to night, with stars and a moon. The canvas paints in small slices so the page never stalls, and stops when the footer is off-screen.

Everything else stays **still and clean**: no fade-up on every section, no hover animation on every card, no scattered effects. Two small feedback effects are not motion moments: the button hover (Section 5, Buttons) and the card fade in the AI follow-up package switcher when a tab is chosen (Section 7, Pricing).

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
- **Tooling (custom-code build):** native browser features — CSS sticky, IntersectionObserver and CSS transitions — for "Watch it work", the switcher and page transitions. **GSAP and Lenis are not used for now** (decided 28 November 2026; smooth scrolling can be added later if wanted, switched off for reduced motion and paused animations). Hero corridor: CSS 3D transforms and keyframes (no animation library); no WebGL. Footer ridges: a 2D canvas painted once per size and composited each frame. Services illustration: inline SVG (Lottie or Rive only if SVG can't do the job).
- **Performance budget:** home page ≤ 2 MB on first load on mobile (the hero experiment measured about 0.8 MB including photos); hero photos must not block the headline or CTA from rendering; lazy-load everything below the fold; cap the footer canvas to about 30 fps while idle; pause the corridor and the footer ridges when off-screen or the tab is hidden.
- **Reduced motion:** respect `prefers-reduced-motion` — freeze the corridor as a still composition, show the footer ridges still with the text already in place, show the "Watch it work" steps as a static sequence, use instant page changes, and turn off smooth scroll.
- **Pause control:** a small "Pause animations" toggle in the header, remembered in localStorage; it stops the corridor, the footer ridges and every other motion moment.
- **Low-power fallback:** the hero background is plain CSS, so it always shows; unloaded corridor cards show as solid deep-blue panels. Without JavaScript the footer text shows over the Deep Navy ground.
- **Speed and feel:** easing should be soft (e.g. `power2.out` / `expo.out`), durations 0.6–1.2 s for reveals, ripples expand slowly; nothing bounces, flashes or spins.
- **Accessibility:** motion never carries information on its own — every step of "Watch it work" also exists as readable text.

---

## 7. Sitemap and page specs

```
/                 Home
/about            About
/services         Services (AI follow-up + growth retainers + add-ons)
/pricing          Pricing (NGN / USD)
/case-studies     Case studies  ← build the template, keep it HIDDEN from nav until real content exists
/insights         Insights (blog)
/contact          Contact / book a call
/privacy          Privacy policy   [[TBD: legal text]]
/terms            Terms            [[TBD: legal text]]
```

Every page ends with the primary CTA: **"Book a free strategy call."**

### Home `/`
- **Hero:** H1 "From online presence to market authority." Sub: "Blue Oasis helps small businesses turn attention into revenue with strategy, data, AI and premium creative." CTA: Book a free strategy call · secondary: See pricing.
- **Corridor hero** (Section 6, moment 1): the photo corridor flowing out of the ring O below the headline, on a calm blue background coloured — and its photo set chosen — by the Lagos time of day (Section 8).
- **Ask Oasis bar** in the hero: "Ask anything about growing your business…" with 3–4 tap-to-ask chips (Section 8).
- **Problem strip:** missed enquiries and slow replies cost customers (use a sourced stat from Section 11).
- **Missed-enquiry calculator** (Section 8).
- **"Watch it work" scroll story** (Section 6, moment 2) for the AI follow-up offer.
- **Two offers** as cards: AI follow-up ("Never lose an enquiry again") and Growth retainers.
- **Why Blue Oasis:** the 5 differentiators.
- **OASIS values** strip.
- **Who we help:** owner-led businesses with 2–10 people, in Nigeria and worldwide; also established companies.
- **Proof:** 6+ years combined expertise; monthly transparent reporting. Testimonials section hidden until real ones exist.
- **Final CTA:** in the site footer on every page (Section 6, moment 5): "Strategy first. Results always.", the measure-leads line, "Book a free strategy call" and "See pricing".

### About `/about`
- Message: "Growth architects, not content managers."
- Mission, vision, OASIS values; Lagos base and international reach.
- Founders: Wisdom Olotu (Founder), Faith Sinachi (Creative Director) — **names and titles only; no bios or photos** unless provided later.

### Services `/services`
- Message: "Strategy, content, ads and systems — working as one."
- Section 1: **AI follow-up** — the "Watch it work" story (Section 6), how it works (instant reply → follow-up → human handoff), channels, and the Starter/Care/Premium package switcher (as on Pricing).
- Section 2: **Growth retainers** — presented with the Services switcher (Section 6, moment 4), one state per area: Strategy, Content & video, Paid ads, Funnels & lead gen, Executive advisory.
- Section 3: **Add-ons**.
- Section 4: **Onboarding steps** (5 steps).
- CTA on every package: **Book a call to get started**. Secondary: "Not sure which fits? Take the 60-second Growth check" (opens Ask Oasis).

### Pricing `/pricing`
- Message: "Start where you are. Scale as you grow."
- **Currency logic:** default to NGN for visitors in Nigeria and USD for everyone else (IP/geo or browser locale), with a visible **NGN / USD toggle**. Remember the choice in localStorage.
- Show AI follow-up packages + rate card (both currencies) and growth retainers (USD; NGN visitors see "Contact us for naira pricing").
- **AI follow-up packages as a switcher** (decided 28 November 2026, adapted from the founders' `price component.md`): tabs for Starter setup / Care plan / Premium and one card for the chosen package (what's included, price in the visitor's currency, "Book a call to get started"). All three stay in the page's HTML for search engines. Growth retainers stay side by side, so the tiers can be compared.
- Every package card button: **"Book a call to get started"** (opens the booking flow with that package pre-selected as the visitor's interest). No "Buy", "Subscribe" or checkout buttons anywhere.
- Founding-client offer banner ("First 5 clients: founding price + 6-month price lock"). Optional live counter ("3 of 5 founding spots left") **only if driven by a real number** the founders update.
- Add-ons: "Priced on request."
- Label prices as "Prices may change" in small print.
- **No traditional FAQ accordion.** Questions are answered by Ask Oasis (Section 8): an ask bar at the top of the pricing page with tap-to-ask chips, and small "?" prompts beside the relevant price. For SEO and no-JavaScript visitors, also render the same questions and answers as plain crawlable text (with `FAQPage` schema) lower on the page, visually quiet. Starter questions (answers only from this file): Do you work with businesses outside Nigeria? (Yes — US, UK, Canada, Australia and more.) What does the Care plan include? Who pays WhatsApp/SMS fees? (The client, at cost.) Can I add extras? (Yes, from the rate card.) Are there long contracts? (US/international: billed monthly by card, no long contracts.) [[TBD: confirm contract terms for Nigerian clients]]

### Case studies `/case-studies` (hidden for now)
- Message: "Results, not likes." Template: client, challenge, what we did, before/after numbers, quote. No content until real clients approve.

### Insights `/insights`
- Message: "Making AI and data practical for small businesses." Blog index + article template. Seed with 0 posts (do not generate fake articles); optionally list planned topics as drafts in the CMS.

### Contact `/contact`
- Message: "Let's talk growth."
- **Booking form fields:** name, email, phone/WhatsApp, business name, industry, country, team size (1 / 2–10 / 11–50 / 50+), main goal, monthly budget range, message, preferred call time.
- Submissions go to email (blueoasis@blueoasis.me) and/or a CRM; send an auto-confirmation email.
- **Primary: embedded booking calendar** (Section 8). The form above is the fallback if the calendar fails to load.
- Contact details (see Section 9).

### Global elements
- **Header:** logo, nav (Home, About, Services, Pricing, Insights, Contact), CTA button.
- **Footer:** the closing call to action over the ridges (Section 6, moment 5), then logo (reversed on Deep Navy), short positioning line, Lagos status line, nav links, contact details, socials (once handles exist), privacy/terms, Cookie settings, Pause animations, © Blue Oasis.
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
- Track as the primary conversion event in analytics (`booking_completed`), with the source (hero, pricing card, Ask Oasis, calculator).
- **No checkout, payment or subscription flow** in this version.

### 8.2 Ask Oasis — the AI assistant (replaces the FAQ page and the chat widget)
**Core idea:** Blue Oasis sells AI that replies to enquiries instantly. The site's own assistant *is that product working live* — every visitor experiences an instant, helpful reply, a follow-up and a booked call. After a good exchange it can say: *"This is the kind of assistant we set up for businesses like yours."*

It appears in three places, as one assistant with one memory per visit:
1. **Ask bar** in the Home hero and at the top of the Pricing page: "Ask anything about growing your business…" with tap-to-ask chips, e.g. "What does the Care plan include?", "Do you work with US businesses?", "How do we get started?", "Not sure which package? Take the 60-second Growth check". Answers appear inline under the bar, without opening a chat window.
2. **Chat bubble** on every page for longer conversations.
3. **Contextual "?" prompts** beside relevant content (e.g. "Who pays WhatsApp fees?" next to the Care plan price) that open the answer in Ask Oasis.

**Answers come with action buttons, not just text:**
- Pricing question → shows the price in the visitor's currency + **"Book a call to get started"**.
- "Can we talk?" / "I want to start" → opens the **booking calendar inside the chat**.
- "I'd rather WhatsApp" (Nigeria) / "Text me" (US) → hands over to WhatsApp or SMS with a summary of the conversation.
- Collects name and email/phone before any human handoff.

**The 60-second Growth check (guided mode):** Ask Oasis asks 4–5 short questions — business type, team size, biggest problem (e.g. missed enquiries, no leads, no time for social media), country, rough monthly budget — then recommends **one** package with its price (in the right currency), a one-line reason, and a booking button. It recommends; it never sells or takes payment.

**Guardrails (must follow):**
- Answers **only from approved content** (this file / a knowledge file generated from it). If it doesn't know, it says so and offers a call.
- Never invents prices, results, timelines, guarantees, clients or testimonials. Never promises outcomes.
- Shows NGN to Nigerian visitors and USD to others (same logic as the Pricing page); growth retainers in NGN → "We'll share naira pricing on a call."
- Friendly, clear, brief — follows the voice guide in Section 5.
- Logs questions (anonymised) so the founders can see what customers ask most.
- Clear label that it is an AI assistant; easy route to a human.
- Works on mobile; keyboard accessible; does not slow the page (load the chat script after the main content).

**Tech note:** an LLM API (**Claude API from Anthropic** — decided) with a system prompt built from this file, a small retrieval knowledge base of approved answers, and tool calls for "open booking", "show package", "hand off to WhatsApp/SMS". The API key stays on the server (a Next.js API route), never in the browser.

**As built (28 November 2026):**
- Model: **Claude Opus 5.5**, at low effort for quick, short replies (switchable to Sonnet 5.5 or Haiku 5.5 in settings). If Anthropic's safety checks decline a reply, it is re-run on Anthropic's recommended fallback model.
- Knowledge: generated from the site's own content files (company facts, offers, `pricing.json`, approved FAQ answers and statistics), so the assistant and the pages never disagree. It is small enough to send in full with every message, cached, so no separate retrieval step is needed.
- Package cards show the price from `pricing.json` in the visitor's currency; the model never types the card's price.
- Until WhatsApp and SMS numbers exist (Section 9), the handoff offers a pre-filled email and the free strategy call.
- Without an API key the site shows the ask bar as "Coming soon" and keeps the written answers.
- Estimated cost: about 1–2 US cents per message, roughly 5–10 cents per conversation (to confirm with real traffic). Set a monthly spend limit in the Anthropic Console.

### 8.3 Missed-enquiry calculator (Home and Services)
- Inputs: enquiries missed per week, average value of a customer, currency (defaults by location).
- Output: estimated yearly revenue at risk, shown with a clear "estimate" label and the assumptions used.
- CTA under the result: **"Book a call to stop losing enquiries."**
- Must not present the estimate as a guarantee or as Blue Oasis's results.

### 8.4 Day-to-night theme on Lagos time
The site's colours follow **the time of day in Lagos** (Africa/Lagos, UTC+1) for every visitor — it reflects Blue Oasis's working day, not the visitor's clock.

| Lagos time | Look |
| --- | --- |
| Dawn, 06:30–08:00 | Soft Mist Blue (#E8F0FA) base, pale light |
| Day, 08:00–18:30 | White base with Oasis Blue (#004AAD). From 17:00 the hero background gains a faint warm dusk tint while the page stays light |
| Dusk, 18:30–20:00 | The page turns dark at 18:30 in deeper blue tones, then blends to full night by 20:00 |
| Night, 20:00–06:30 | Deep Navy (#0B1F3F) base; the footer sky shows stars and a moon; text switches to white/Mist |

- **Light ↔ dark crossover at 06:30 and 18:30 Lagos time** (decided), roughly Lagos sunrise and sunset, with a short fade. Within the light stages (dawn → day) and the dark stages (dusk → night), colours blend gradually: dawn → day around 07:30–08:30, dusk → night 19:00–20:00. Optionally compute the exact daily sunrise/sunset for Lagos (6.52° N, 3.38° E) instead of fixed times.
- **Gradual within light and within dark:** interpolate the colour tokens (CSS custom properties) between stages based on Lagos minutes; update every few minutes; never flicker. A gradual blend from the light page to the dark one isn't used, because text would fail WCAG AA contrast partway through.
- **Dusk timing (decided):** the hero background's warm dusk tint starts at 17:00; the whole site turns dark at 18:30; full night by 20:00.
- The hero background uses the same time-based colours (it blends continuously all day, as it is always dark), and the hero corridor shows its day photo set 06:30–18:30 and its night set otherwise.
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
- **Analytics from day one:** **Google Analytics 4** (decided), loaded **only after the visitor accepts analytics cookies** in a consent banner (decline by default), with Consent Mode set to denied until then, + event tracking on `booking_completed` (primary conversion), booking opened, Ask Oasis opened/question asked/handoff, Growth check completed, calculator used, CTA clicks, currency toggle and theme switch. Consent banner where required (decline non-essential by default).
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
- Case studies and testimonials (from founding clients)
- Naira pricing for growth retainers
- Contract terms for Nigerian clients
- Lawyer review of the privacy policy and terms (business registration details to be added once registered)
- GitHub organisation/account for the repository
- Domain registrar and DNS access for blueoasis.me (and where its email is hosted)
- Privacy policy and terms text
- Licences for the hero corridor photos (supplied by the founders; to be cleared or replaced before launch — see `docs/hero-image-sources.md`)
