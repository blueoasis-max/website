# TODO — Blue Oasis website

Open items, placeholders and decisions. Source of truth for business facts: `Blue_Oasis_Website_Build.md`.

## Decisions made (27 Nov 2026)

- Custom-code build: Next.js + Tailwind CSS. No GSAP or Lenis (see the "Watch it work" note below).
- Night/dusk theme: links and buttons on Deep Navy use White or Mist Blue (Oasis Blue fails contrast there).
- Theme switch offers Auto (Lagos time) / Light / Dark.
- Day-to-night refinement (for accessibility): colours blend gradually within the light family (dawn → day) and the
  dark family (dusk → night); the switch between light and dark at **06:30 and 18:30 Lagos** (build document, 28 Nov)
  is a 1.2-second colour fade, because no gradual blend from a white page to a navy one keeps text at WCAG AA
  contrast. (The hero's own blend and dusk tint went with the old hero on 28 Nov.)
- Hero experiment: combine the ripple water with the image corridor from `hero section 1.md` (see below).
- "Watch it work" is built with native browser features (CSS sticky, IntersectionObserver, CSS transitions) instead
  of GSAP + Lenis, following WORKFLOW.md's "lightest suitable technology" rule: no extra JavaScript, and native
  scrolling keeps keyboard, anchor and screen-reader behaviour reliable. Lenis-style smooth scrolling can still be
  added site-wide if the founders want that feel (it would be switched off for reduced motion and paused animations).

## Decisions made (28 Nov 2026)

- Booking: **Cal.com**. Leads: email to blueoasis@blueoasis.me via **Resend**, plus a row in a **Google Sheet**
  (Apps Script web app); no CRM yet. Analytics: **Google Analytics 4**, loaded only after consent (declined by
  default), "Cookie settings" in the footer. Working hours: **Mon–Fri 9:00–17:00 Lagos**; studio status line on.
- Legal: `/privacy` and `/terms` render the drafts in `legal/` with every `[[TBD]]` visible (kept `noindex`
  and out of the sitemap while any `[[TBD]]` remains; they index automatically once the drafts are complete).
- Wording kept: "Quoted after your free strategy call" and the Nigerian contracts FAQ answer.
- GSAP/Lenis stay out for now. Ask Oasis uses the Claude API (Phase 11, built; see below).
- Phase 10 built without keys: everything reads `.env.local` (see `.env.example` and `SETUP-INTEGRATIONS.md`).
- Ripple corridor hero text restored in the build document (sections 6, 7, 8.4, 12). Dusk timing decided: hero water
  warm tint from 17:00, site dark at 18:30, full night by 20:00. The free strategy call is **30 minutes** (shown on
  the Contact page and in the booking dialog). `.env.local` created from `.env.example` (all values empty).
- Cal.com "Free strategy call" event set up by the founders (30 minutes) with booking question identifiers
  `business_name`, `industry`, `team_size`, `country`, `main_goal`, `budget`, `package`, `whatsapp`, plus
  `notes`. The website pre-fills `package`; the Bookings tab has one column per identifier
  (`src/lib/cal-questions.ts`).
- Phase 11 (Ask Oasis) built on the Claude API: Claude Opus 5.5 at low effort by default, behind `ANTHROPIC_API_KEY`
  (server-side only). Without the key the site keeps "Coming soon" and the written answers.
- Founders' component notes (`button.md`, `cta.md`, `price component.md`, `hero section 1.md`), adapted to the
  brand: hero water removed (corridor only, warm dusk tint kept in the CSS background); buttons get a soft
  gradient-and-glow hover in brand colours with labels always visible; the packages were a tabbed switcher on Pricing and Services (retired 1 Dec 2026: the six-service catalogue
  uses service tabs with three cards each); the closing call to action moved into a new footer set over rising ridges
  (fifth motion moment), replacing the separate final-CTA sections. No new npm packages (the snippets assumed
  shadcn, Radix, motion and icon libraries; built natively instead).
- Founders' second round of notes (28 Nov, later): the hero rebuilt from `hero - 1.md` (scroll-morph hero, its own
  light grey look, on the Motion library); the pricing switcher, contact form and footer now use the founders'
  components as is (Pricing 7, shadcn form layout, Meadow Rise Footer with its green hills); prices in US dollars
  only (currency detection, toggle and the country cookie removed); Home shows every offer; the missed-enquiry
  calculator removed from Home and Services, "Watch it work" removed from Services (Home keeps it until the founders'
  video arrives); the About founders section removed; the OASIS values and Services "How it works" animate once.
  New packages: `motion` and `lucide-react` (both named in the founders' component files).
- Colours back to the original brand palette (founders, 28 Nov): the trial `Blue_Oasis_Colours.md` system ("Desert
  Dusk" / "Desert Night", adopted and toned down earlier the same day) was reverted. Buttons now follow button.md as is
  (white pills, the file's five gradients mixed per label on hover/focus, labels always shown, deep navy on hover); the footer hills
  are brand blues instead of green (`src/lib/footer-palettes.ts`); the hero uses the page ground with a faint glow.
  Kept from the same day: Ask Oasis as a chat window, the overlap-free hero, the ring ripple and the ripple ending.
- `Blue_Oasis_Website_Build.md` in this repository is now the master copy, maintained by Claude from the founders'
  notes.

## Hero experiment (in progress)

- [x] Hero images supplied (`hero 1 images/`): 11 day + 12 night photos in use, switching with Lagos time
      (day set 06:30–18:30, following the light/dark crossover).
- [x] Founders chose the combined "ripple corridor" hero; `Blue_Oasis_Website_Build.md` sections 6, 7, 8.4 and 12
      updated to match.
- [x] 28 Nov: replaced by the scroll-morph hero from `hero - 1.md` (founders' decision); `/lab/hero` removed.
- [ ] Hero photo licences — founders will handle closer to launch (`docs/hero-image-sources.md`). Not blocking.
- [x] Slightly soft largest cards on retina laptops (~736 px source images) accepted by the founders.
- [ ] Confirm the licences of the component sources (from a component gallery) before launch: `hero - 1.md`
      (scroll-morph hero), `button.md`, `cta.md` "Meadow Rise Footer", `price component.md` "Pricing 7",
      `contact - component.md` (form layout 01).
- [ ] Watch it work: rebuild the animation to match the founders' video once it arrives.
- [ ] Real-device check of the new hero (it re-renders 20 cards per frame while morphing) and the footer hills
      (painting time and battery on a mid-range Android).
- [x] Gradient extras Claude added (Home statistics, Services "How it works" steps, Home offer card bars): kept
      (founders liked the result, 28 Nov).
- [ ] Decide later whether the pricing switcher and contact form should take the brand colours (they keep the
      founders' component colours for now).
- [ ] Test on real phones (Android mid-range and iPhone) for smoothness and battery use.

## Placeholders in the build

| Where | Placeholder | Waiting for |
| --- | --- | --- |
| Hero Ask Oasis bar, chips, chat bubble | Without a key: disabled bar labelled "Coming soon", no chips, no bubble | `ANTHROPIC_API_KEY` (`SETUP-INTEGRATIONS.md` step 5) |
| Ask Oasis WhatsApp/SMS handoff | Offers a pre-filled email and a free strategy call | WhatsApp (Nigeria) and SMS (US) numbers in `MESSAGING` (`src/content/site.ts`) |
| Ask Oasis question log | Skipped until the sheet is set and the Apps Script is updated (Questions tab) | Google Sheet + latest `integrations/google-sheet-apps-script.gs` |
| Booking dialog (every "Book" button) | Says online booking is being set up; offers email + contact page | `NEXT_PUBLIC_CAL_LINK` (Cal.com) |
| Footer status line | "We're in the studio…" Mon–Fri 9:00–17:00 Lagos; otherwise the Lagos time | Ask Oasis live (`STATUS.askOasisLive`) for the out-of-hours message. That message says "It's night in Lagos", which is wrong on weekend days: reword it or limit it to night hours when Ask Oasis goes live |
| Footer socials | Hidden | LinkedIn URL, Instagram and TikTok handles (`SOCIALS` in `src/content/site.ts`) |
| Contact form | Without keys: says plainly that online sending isn't on yet and offers a pre-filled email | `RESEND_API_KEY` and/or `GOOGLE_SHEET_WEBHOOK_URL` + `_SECRET`; visitor confirmation needs `CONTACT_FROM_EMAIL` on the verified domain |
| Contact page booking panel | "Online booking is coming soon" + email | `NEXT_PUBLIC_CAL_LINK` → "Show available times" loads the calendar inline |
| Bookings in the Google Sheet | Webhook route built (`/api/cal-webhook`); answers 503 without a secret | `CAL_WEBHOOK_SECRET` + the webhook in Cal.com, on the deployed site |
| `/insights` | Honest empty state, not indexed | First real article (`src/content/insights.ts`; template in `src/components/insights/article-layout.tsx`) |
| `/work` (archived 2 Dec 2026, `archive/work-page.md`; it redirects to Home) and the home logo strip | The strip is live (plain tiles, no links). Before the archive: every client in the logo strip (logos, or name tiles where no logo file exists); the Work slider shows only the client logo files; projects (entries with pictures) in the cards; The Blue Crimson is a project only | Official logos for the clients with logo files, results, testimonials, a write-up for Eddyliz, better cover photos |
| Contact form rate limit | Per server instance (best effort) | A shared store if strict limits are needed once sending is live |
| Pricing "?" prompts and question chips | Without a key: jump to the written answers lower on the page | With `ANTHROPIC_API_KEY` they open the answer in Ask Oasis (built) |
| Founding-client counter | Not shown | A real number in `foundingOffer.spotsLeft` (`src/content/pricing.json`) |
| `/privacy`, `/terms` | Drafts shown with every `[[TBD]]` visible; not indexed | Lawyer review; business registration details |
| Analytics + cookie banner | Off: no banner, `track()` drops events; "Cookie settings" says no analytics cookies are used | `NEXT_PUBLIC_GA_MEASUREMENT_ID` |

## Still to build (blocked on decisions)

- **Phase 10 — Integrations:** built; waiting for account keys (`SETUP-INTEGRATIONS.md`). Still to do once keys
  exist: a real end-to-end test of Cal.com and GA4, and the Cal.com webhook on the deployed site. Contact form
  tested end to end on 28 Nov: Resend domain verified (EU region, records added via Namecheap; Zoho MX untouched),
  sender `Blue Oasis <blueoasis@blueoasis.me>`, enquiry email, visitor confirmation and Google Sheet row all arrived.
- **Phase 11 — Ask Oasis:** built and tested against a mock of the Claude API (`tests/ask-oasis.spec.ts`). Still to
  do once a key exists: try it with the real model (answer quality, tone, Growth check recommendations, refusal
  handling), then set `STATUS.askOasisLive` to true. Not yet built: a cross-instance rate limit (the limit is per
  server instance; the Anthropic spend limit is the real cap).

## Ask Oasis notes

- **Model:** Claude Opus 5.5 (`claude-opus-5-5`), effort `low`, replies capped at 3,000 tokens. Server-side
  fallback (`fallbacks: "default"`) re-runs a reply on Anthropic's recommended model if a safety check declines it.
  `ASK_OASIS_MODEL` can switch to `claude-sonnet-5-5` or `claude-haiku-5-5`; `ASK_OASIS_EFFORT` to medium/high.
- **Cost estimate (Opus 5.5: $4 per million input tokens, $20 per million output, cached input $0.20):** the
  instructions, approved content and button definitions (about 19,000 characters, roughly 5,000 tokens) are cached, so each message costs roughly $0.001 for them,
  plus about $0.003 for the conversation so far and $0.006–0.012 for the reply: about **1–2 cents per message**. A
  typical 4–6 message conversation is **about 5–10 cents**; add about 2–3 cents when the cache has gone cold (no
  conversation in the last 5 minutes). Sonnet 5.5 would be about half that; Haiku 5.5 about a fortieth, with
  weaker answers. Estimates, to confirm from the token lines the server prints and the Anthropic Console.
- **What it knows:** generated from `src/content/*` and `pricing.json` (`src/lib/ask-oasis/knowledge.ts`); no
  separate copy to keep in sync. Instructions and guardrails: `src/lib/ask-oasis/prompt.ts`.
- **Buttons it can show:** a package card (price drawn from `pricing.json`, never typed by
  the model), the booking calendar (inline in the chat panel once Cal.com is set), and a handoff to a person.
- **Privacy:** the chat shows a notice before the first message (AI assistant; messages go to Anthropic; no
  sensitive details) with a link to the privacy policy, which already names Anthropic. The conversation is kept in
  the visitor's tab (sessionStorage) only. The question log stores questions with emails and phone numbers removed;
  no IP or conversation ID.

## Launch checklist

- [x] Remove `/lab/styleguide` (removed 28 Nov; `/lab/` stays blocked in `robots.txt`).
- [ ] Hero photo licences cleared or images replaced.
- [ ] Approved privacy policy and terms; remove their `noindex`.
- [ ] Integrations configured and tested end to end with real keys (Cal.com webhook on the deployed site, Ask Oasis
      with the real model). Done 28 Nov: Resend email + confirmation, Google Sheet rows, Cal.com booking from a
      package card with the package pre-filled, GA4 Realtime after consent.
- [ ] Anthropic Console spend limit set before Ask Oasis goes live.
- [ ] Real-device check: mid-range Android and iPhone (hero smoothness, battery, menus, forms).
- [ ] Re-measure Lighthouse / PageSpeed Insights on the deployed preview (see results below).
- [ ] With approval: private GitHub repository under the Blue Oasis organisation; Vercel project (Pro plan before
      going live); domain and DNS (keep the existing email MX records).

## Measured results (28 Nov 2026, local production build, after the speed and accessibility pass)

- Lighthouse mobile, two runs per page: home 66, pricing 70, services 69–71, about 73–87, contact 69–71;
  accessibility, best practices and SEO 100 on every page. Largest content painted at 0.9–1.6 s everywhere (home was
  6.7 s: the cookie banner, the largest element on a first visit, only appeared once React had started; it is now in
  the HTML and shown by a <head> script). Layout shift about 0. Total blocking time varies widely between identical
  runs on this busy machine (about: 0.5 s and 1.7 s), so the 90 target can't be confirmed locally: measure with
  PageSpeed Insights on the deployed preview. What remains is mostly React starting each page (shared by all pages).
- Fixed in this pass: the footer hills no longer paint during page load (they paint in idle time, in slices sized to
  about 8 ms on the device, starting a few seconds after load or when the footer is within about two screens); the hero cards move with CSS transitions instead of 20 JavaScript animations; Lagos time
  is plain arithmetic (it ran on every render); the cookie banner shows at first paint.
- Accessibility sweep (axe, WCAG 2.2 A/AA plus best practices, every page, day and night, desktop and phone): no
  issues. Keyboard walk on every page: every focus stop on screen with a visible focus indicator (fixed: footer links
  hidden behind the entrance animation, hero buttons still fading in, the contact form's dropdown in Safari, and the
  form's focus ring strengthened to 3:1). One heading 1 per page, no skipped levels, every image and control named.
  Duplicate section name on Services fixed. WebKit (Safari's engine) checked. A real screen reader (NVDA/VoiceOver)
  was not available — still to do.
- Firefox (29 Nov): the Visual C++ runtime and Firefox 160 installed with the founders' approval. The test suite now
  has `firefox` and `motion-firefox` projects (desktop; Playwright can't emulate phones in Firefox). Keyboard,
  overflow and console sweep on every page, day and night, desktop and phone width: no problems. Screenshots of the
  hero, pricing gradients, values, footer and button hover match Chrome. Playwright's Firefox build crashes the page
  when five axe rules run after a `getByRole` lookup by name (reproduced on a bare two-section page, so a tool bug);
  those rules are skipped in Firefox only (`tests/helpers.ts`) and still run in Chrome and on the phone.
- Fixed (29 Nov, every browser): the header "Book a free strategy call" button lit up green instead of the blue the
  design maps to it, because both its responsive labels were read together.

## Measured results (27 Nov 2026, local production build)

- Lighthouse mobile (simulated slow 4G and 4× slower CPU, on a busy development machine): home performance 65–70,
  pricing 85; accessibility, best practices and SEO 100 on both. In the actual (unthrottled) run the home page's
  largest content painted at 0.34 s; the simulated delay comes mostly from React hydration and Lighthouse's own script.
  Re-measure on the deployed site before deciding on further performance work.
- Page weight: home about 0.55 MB on first load (budget 2 MB); pricing about 0.47 MB.
- Contrast: every text and control pair passes WCAG AA at every 5 minutes of the Lagos day and in Light/Dark.

## Privacy notes for the policy (when written)

- localStorage on the visitor's device: theme choice (`bo:theme`) and animation pause (`bo:motion`). Nothing is sent
  to a server. (The `bo-country` cookie and the currency choice were removed on 28 Nov with the dollars-only prices.)
- `bo:consent` in localStorage: the visitor's cookie choice (strictly necessary). GA4 cookies (`_ga`, `_ga_*`) only
  after "Accept analytics"; declining later deletes them. Cal.com loads only when the booking calendar is opened.
- Ask Oasis: messages are sent to Anthropic to generate replies. The conversation stays in the visitor's browser tab
  (sessionStorage, cleared when the tab closes). Questions are logged to the Google Sheet with email addresses and
  phone numbers removed; names may remain. The rate limiter keeps IP addresses in server memory for 10 minutes.
- Contact form: validated on the server, emailed via Resend and added to the Google Sheet; not stored on the website
  itself. The rate limiter keeps IP addresses in server memory for 10 minutes (security).

## Open items from the build document (section 12)

- [ ] WhatsApp, Telegram, Instagram and TikTok handles/numbers
- [ ] Designer's original vector logo, if one exists (traced SVGs in `logo/` are in use)
- [x] Clients and projects on the site (1 Dec 2026): every client in the logo strip, projects in the slider and cards
- [ ] Official logo files for the clients with logos (`logoNeedsReplacement`); a write-up for Eddyliz Printz Xpress; results and testimonials
- [ ] Ask the clients whether they're happy to be shown
- [ ] Contract terms for Nigerian clients
- [ ] Lawyer review of the privacy policy and terms (and business registration details)
- [ ] GitHub organisation/account for the repository
- [ ] Domain registrar and DNS access for blueoasis.me (and where its email is hosted)
- [ ] Privacy policy and terms text

## Noted inconsistencies (resolved)

- Rate card, last row: the site says "Quoted after your free strategy call" (confirmed by the founders 28 Nov).

## Wording confirmed by the founders (28 Nov)

- Pricing FAQ "Are there long contracts?": terms are gone through on the free strategy call (`src/content/faqs.ts`).
  Revisit when Nigerian contract terms are set.
