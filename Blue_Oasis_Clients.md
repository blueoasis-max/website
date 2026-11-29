# Blue Oasis — Clients, work and testimonials

> **For Claude Code.** This file tells you how to show Blue Oasis's past clients on blueoasis.me: a logo loop, clickable project snapshots, a Work page and (later) testimonials. Client data was extracted from 11 documents the founders supplied (proposals, company profiles and a brand identity board). Each client has its own folder in `clients/case-files/<id>/` holding its logo (where one exists), a full case file (`<id>.md`: company, problem, what we did, what we delivered, what we achieved, results, testimonial, gallery) and its gallery images. `clients/clients.json` holds the same content as ready-to-use data.
>
> **Ground rules (from the build document) apply in full:** never invent results, numbers, quotes, testimonials or client names. Show a client only when its entry has `"show": true`. Show a result or testimonial only when it has been confirmed by the founders.

---

## 1. Important context — read before building

1. **Most documents are proposals or design pieces, not results reports.** None of them contain measured results (follower growth, bookings, sales). So no result figures exist yet; every `results` field starts empty.
2. **Some work was done before Blue Oasis existed.** Several documents were prepared by Faith Francis (Faith Sinachi, Creative Director) under other banners — *Eddyliz Printz* and *TheBrownSage*. Present this as **"Brands our team has worked with"**, not "Blue Oasis clients since 20XX", until the founders confirm otherwise.
3. **Do not use Eddyliz Printz's own client list.** The Eddyliz letter of introduction names brands such as Diamond Bank, NEWMAP, Ministry of Health and the Cross River State Government House. Those are Eddyliz's clients, **not** Blue Oasis's — never show them.
4. **"TBS / The Brown Sage" is not a client.** Its logo appears on two proposal covers; it is the presenter's own brand.
5. **Never show prices, budgets or financial projections from these documents.** Only the gallery images listed below are cleared for use; they contain no pricing.
6. **Logos need permission.** Showing a client's logo implies endorsement. Each entry has a `permission` field; show the logo only when it is `"confirmed"`.

---

## 2. The client list (extracted)

`status` key: **delivered?** = the founders must confirm the work was actually done (not just proposed).

| # | Client | Industry · location | What the document shows | Logo file | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | **Astra Energy Nig Ltd** | Energy / fuel supply · Garki, Abuja | Full **brand identity**: logo, colours, typography, letterhead, envelope, business and ID cards, truck livery, brochure, ad post, T-shirt and social mockups | `logos/astra-energy.png` | Design delivered (likely) — confirm |
| 2 | **Nexus Global Shelters Ltd** (subsidiary of Britking Group) | Real estate · Wuye, Abuja | **Corporate profile** design (9 pages): company story, leadership, services, projects and prototypes | `logos/nexus-global-shelters.png` | Design delivered (likely) — confirm |
| 3 | **Prince 7 Youth Development Initiative (P7YDI)** | Non-profit / youth development · Nigeria | **Organisation profile** design (19 pages); Faith Osinachi Francis listed as the initiative's **Digital Strategist** | `logos/prince7-ydi.png` | Design + ongoing digital strategy — confirm |
| 4 | **Thinkers Hub Africa** | Innovation hub / consulting · Africa | **Company profile** design (11 pages): about, mission, services, membership | `logos/thinkers-hub-africa.png` | Design delivered (likely) — confirm |
| 5 | **DoxnPlay** | Fintech / social prediction platform · Nigeria | **Explainer ad and motion graphics** proposal (2026): script, motion style, UI animation, sound design | `logos/doxnplay.png` | Proposal — delivered? |
| 6 | **The Blue Crimson** | Luxury beachfront hospitality (concept) · Nigeria | **Business and investor proposal** (19 pages), drafted by Faith Francis: concept, facilities, market analysis, marketing plan | none (text wordmark only) | Proposal/deck delivered — confirm |
| 7 | **Gift Card Home** | Fintech / gift card app · Nigeria | **Full ad campaign plan**: landing page, micro-influencer and UGC strategy, motion ads, funnel to app downloads | none found | Proposal — delivered? |
| 8 | **AA Wellness & Spa** | Wellness / spa · Abuja | **Website** proposal (WordPress, bookings, WhatsApp, SEO), May 2025, via Eddyliz Printz | none found | Proposal — delivered? |
| 9 | **A.A Hotel** | Hospitality · Nigeria | **Social media marketing and SEO** proposal, via Eddyliz Printz | none found | Proposal — delivered? |
| 10 | **Aridolf** | Luxury lifestyle brand · Nigeria | **Social media marketing** proposal | none found | Proposal — delivered? |
| 11 | **Eddyliz Printz Xpress Ltd** | Print, branding and media · Lagos, Abuja, Calabar | Letter of introduction; presented several proposals above. Relationship to Blue Oasis unclear (partner, past employer or client) | `logos/eddyliz-printz-xpress.png` | Founders to decide whether to list |

**Logos still needed** (ask the client for an official file, ideally SVG): The Blue Crimson, Gift Card Home, AA Wellness & Spa, A.A Hotel, Aridolf. Until then, show a clean **text wordmark tile** (client name in Montserrat SemiBold) rather than a made-up logo.

**Logo quality:** the six logo files were extracted from the PDFs. Nexus, DoxnPlay and Eddyliz are original embedded images; Astra, P7YDI and Thinkers Hub were cropped from page renders (P7YDI sits on a lavender background). They are fine for a first build; replace with official files when the clients send them.

---

## 3. How it should look on the site

### 3.1 Logo loop ("Brands our team has worked with")
- **Where:** on the Home page directly under the hero, and at the top of the Work page.
- **Behaviour:** an infinite, slow horizontal loop of logos (about 40 px/s). **Pauses on hover and on keyboard focus.** Respects `prefers-reduced-motion` and the site's "Pause animations" control by becoming a static, wrapping grid.
- **Style:** logos shown in a single colour (Deep Navy by day, Sand by night; CSS `filter` or monochrome SVGs) at equal optical size, inside a 160 × 72 px box. On hover/focus the logo returns to full colour and lifts slightly.
- **Each logo is a real `<button>`** (accessible name: "View our work with Astra Energy"). Clicking opens that client's **project snapshot** (3.2).
- Duplicate the list once for the seamless loop, with the duplicate `aria-hidden="true"` and not focusable.
- Text-wordmark tiles for clients without a logo use the same box and behaviour.
- Only entries with `"show": true` and `"permission": "confirmed"` appear.

### 3.2 Project snapshot (opens from a logo)
A side drawer on desktop, a bottom sheet on mobile; closes with Esc, the close button or clicking outside; focus is trapped while open and returns to the logo afterwards. Contents, top to bottom:
1. Client logo, name, industry and location.
2. **Service chips**, e.g. "Brand identity", "Company profile", "Website", "Social media", "Motion & video", "Campaign strategy".
3. **The brief** — one or two sentences on what the client needed.
4. **What we delivered** — 3–5 bullets.
5. **Gallery** — 2–4 images from `clients/gallery/` (lightbox on click, with alt text).
6. **Results** — shown **only** if `results` has confirmed entries. Otherwise this block is omitted entirely (no "results coming soon" filler).
7. **Testimonial** — shown **only** if a real, approved quote exists.
8. CTA: **"Book a free strategy call"** (opens the Cal.com booking with `package` left empty and a `source` of `client-snapshot-<id>`).

Each snapshot also has its own URL (`/work/<id>`) so it can be shared and indexed; the drawer opens that route over the current page.

### 3.3 Work page (replaces the hidden Case studies page)
- Rename `/case-studies` to **`/work`** and show it in the navigation once at least **three** clients have `"show": true`.
- Intro line: "A selection of brands our team has worked with."
- Logo loop at the top, then a grid of project cards (cover image, client name, service chips). Filters by service: All · Brand identity · Company profiles & decks · Websites · Social media · Campaigns · Motion & video.
- Cards link to `/work/<id>`.
- Keep a full case study template (challenge → approach → work → results → quote) ready for when a client has confirmed results.

### 3.4 Testimonials ("What clients say")
- **Do not build a visible testimonials section until at least three real, approved quotes exist.** Build the component and keep it hidden behind `testimonials.length >= 3`.
- Each quote shows: the quote, the person's name and role, the company and its logo, and links to that client's snapshot.
- Quotes go in the same data file, with `approved: true` only after the client has agreed to the exact wording.
- Until then, the Home page's proof area uses the logo loop plus the founding-client offer.

### 3.5 Ask Oasis
Add the confirmed client list (name, industry, services, link) to Ask Oasis's approved knowledge so it can answer "Who have you worked with?" and link to snapshots. It must never quote results or testimonials that aren't in the data file.

---

## 4. Data file

Copy the pre-filled `clients/clients.json` to `src/content/clients.json` so the founders can edit it without touching code. Every entry starts hidden (`show: false`). The example below shows the shape; the real file has all 11 clients with fields `about`, `problem`, `whatWeDid`, `delivered`, `achieved`, `gallery`, `results`, `testimonial`, `delivered_confirmed`, `permission` and `show`. The snapshot drawer and `/work/<id>` page show: About → The problem → What we did → What we delivered → What we achieved → Results (if any) → Testimonial (if any) → Gallery → CTA.

```json
[
  {
    "id": "astra-energy",
    "name": "Astra Energy Nig Ltd",
    "industry": "Energy and fuel supply",
    "location": "Abuja, Nigeria",
    "logo": "/clients/case-files/astra-energy/logo.png",
    "logoNeedsReplacement": true,
    "services": ["Brand identity", "Print and stationery", "Vehicle livery", "Social media design"],
    "brief": "A new fuel supply company needed a brand that felt trustworthy, warm and powerful from the first truck on the road.",
    "delivered": [
      "Logo and wordmark with the line \"Driven by Trust, Powered by fuel\"",
      "Colour palette and typography system",
      "Letterhead, envelope, business card and staff ID card",
      "Diesel truck livery",
      "Brochure, ad post, T-shirt and social media mockups"
    ],
    "gallery": [
      { "src": "/clients/case-files/astra-energy/gallery/astra-energy-01-hero.jpg", "alt": "Astra Energy brand cover on an orange to red gradient" },
      { "src": "/clients/case-files/astra-energy/gallery/astra-energy-02-logo-colours.jpg", "alt": "Astra Energy flame logo and colour palette" },
      { "src": "/clients/case-files/astra-energy/gallery/astra-energy-05-fleet.jpg", "alt": "Astra Energy livery on a diesel tanker truck" },
      { "src": "/clients/case-files/astra-energy/gallery/astra-energy-06-mockups.jpg", "alt": "Astra Energy brochure, ad post and T-shirt mockups" }
    ],
    "results": [],
    "testimonial": null,
    "workDoneUnder": "TBC",
    "delivered_confirmed": false,
    "permission": "pending",
    "show": false
  }
]
```

Fill the other entries the same way from Section 5. Field rules:
- `delivered_confirmed`, `permission` and `show` are set **only by the founders**.
- `results`: list of `{ "metric": "Bookings per month", "before": "…", "after": "…", "period": "…", "source": "…" }`, each confirmed by the founders. Empty = hide the Results block.
- `testimonial`: `{ "quote": "…", "name": "…", "role": "…", "approved": true }` or `null`.
- `workDoneUnder`: "Blue Oasis", "Eddyliz Printz", "TheBrownSage", "Freelance" or "TBC". Not shown publicly; helps the founders decide the framing.

---

## 5. Suggested copy for each client (from the documents — founders to approve)

Write in the site's voice: plain, outcome-led, no invented outcomes.

**Astra Energy Nig Ltd** — see the JSON example above. Services: Brand identity · Print and stationery · Vehicle livery · Social media design.

**Nexus Global Shelters Ltd** — Services: Company profile · Print design.
- Brief: A real estate developer making home ownership "easy and affordable for all" needed a corporate profile to present its story, leadership, services and estates to investors and buyers.
- Delivered: 9-page corporate profile; company story, mission and vision layout; services and leadership sections; project and prototype pages (Classic City Estate Idu, Silicon Valley Estate Guzape 2, Karsana and Katampe prototypes).
- Gallery: `nexus-global-shelters-1.jpg` (cover), `nexus-global-shelters-2.jpg` (about page).

**Prince 7 Youth Development Initiative** — Services: Organisation profile · Digital strategy.
- Brief: A youth development non-profit needed a profile presenting its mission and nine initiatives to partners and donors.
- Delivered: 19-page organisation profile covering initiatives such as Pad the Girl, Give Them Ball Not Gun, Skill Her and Educate Africa; team and ambassador pages; ongoing digital strategy support (Faith is listed as the initiative's Digital Strategist).
- Gallery: `prince7-ydi-01.jpg` (cover).

**Thinkers Hub Africa** — Services: Company profile · Print design.
- Brief: An African innovation hub needed a company profile explaining its mission, services and membership.
- Delivered: 11-page company profile: about, mission and vision, objectives, services (innovation hub, training, consulting, events, financing) and a join-us section.
- Gallery: `thinkers-hub-africa-01.jpg` (cover).

**DoxnPlay** — Services: Motion & video · Creative direction.
- Brief: A new social prediction platform needed an explainer ad that made the idea instantly clear and shareable, without looking like a betting ad.
- Delivered (if confirmed): creative direction and script, motion graphics with UI animations, voiceover direction, sound design, social-ready edits.
- Gallery: `doxnplay-01.jpg`, `doxnplay-02.jpg` (proposal cover and overview pages). Replace with stills from the finished ad if it was made.

**The Blue Crimson** — Services: Business proposal · Pitch deck · Marketing strategy.
- Brief: A luxury beachfront destination concept needed a proposal to present the idea, facilities and market opportunity.
- Delivered: 19-page business proposal covering the concept, architecture plan, facilities, market analysis and marketing plan.
- Gallery: `blue-crimson-01.jpg` (cover only — the inner pages contain financial projections and must not be shown).

**Gift Card Home** — Services: Campaign strategy · Landing page · Influencer & UGC · Motion ads.
- Brief: A gift card app wanted more app downloads and newsletter sign-ups.
- Delivered (if confirmed): full campaign plan with a conversion landing page, micro-influencer and UGC programme, animated ad creatives and a funnel from paid ads to app download.
- Gallery: none yet (the plan contains pricing). Ask for the live landing page or ad creatives.

**AA Wellness & Spa** — Services: Website.
- Brief: An Abuja spa wanted a modern website to show its services and take bookings.
- Delivered (if confirmed): mobile-friendly WordPress site with service pages, online booking, gallery, WhatsApp chat and SEO set-up.
- Gallery: none yet. Ask for screenshots of the live site.

**A.A Hotel** — Services: Social media marketing · SEO.
- Brief: A luxury hotel wanted stronger social media presence and more direct bookings.
- Delivered (if confirmed): social media strategy, content plan, paid ads and monthly reporting.
- Gallery: none yet. Ask for sample posts.

**Aridolf** — Services: Social media marketing.
- Brief: A luxury lifestyle brand wanted to grow awareness and website traffic through social media.
- Delivered (if confirmed): platform strategy, content calendar, influencer and ad plan, monthly reporting.
- Gallery: none yet.

**Eddyliz Printz Xpress** — founders to decide whether this is a client, partner or past employer before listing.

---

## 6. Assets that come with this file

```
Blue_Oasis_Clients.md          (this file)
clients/
  clients.json                 (all 11 clients as data, every one hidden)
  case-files/
    astra-energy/              logo.png, astra-energy.md, gallery/ (6 images)
    nexus-global-shelters/     logo.png, nexus-global-shelters.md, gallery/ (2)
    prince7-ydi/               logo.png, prince7-ydi.md, gallery/ (1)
    thinkers-hub-africa/       logo.png, thinkers-hub-africa.md, gallery/ (1)
    doxnplay/                  logo.png, doxnplay.md, gallery/ (2)
    blue-crimson/              blue-crimson.md, gallery/ (1)
    gift-card-home/            gift-card-home.md
    aa-wellness-spa/           aa-wellness-spa.md
    aa-hotel/                  aa-hotel.md
    aridolf/                   aridolf.md
    eddyliz-printz-xpress/     logo.png, eddyliz-printz-xpress.md
```
Copy `clients/case-files/` to `public/clients/case-files/` (the paths in `clients.json` assume this). Optimise images to WebP/AVIF at build time; lazy-load gallery images; keep the logo loop under 150 KB total. The `.md` case files are the founders' working copies: when they edit one, update the matching entry in `clients.json`.

## 7. What the founders need to confirm (until then, `show: false`)

For each client:
1. Was the work actually delivered (not only proposed)?
2. Is the client happy for Blue Oasis to show their name and logo? (A short WhatsApp or email "yes" is enough; keep a record.)
3. Any real results? (e.g. followers, bookings, enquiries, downloads, launch date) — with the period and where the number comes from.
4. Would they give a one- or two-sentence testimonial?
5. Official logo file (SVG or high-resolution PNG) and any images of the finished work.
6. Framing: was it done as Blue Oasis, or earlier under Eddyliz Printz / TheBrownSage / freelance?
