# TODO — Blue Oasis website

Open items, placeholders and decisions. Source of truth for business facts: `Blue_Oasis_Website_Build.md`.

## Decisions made (27 Nov 2026)

- Custom-code build: Next.js + Tailwind CSS. No GSAP or Lenis (see the "Watch it work" note below).
- Night/dusk theme: links and buttons on Deep Navy use White or Mist Blue (Oasis Blue fails contrast there).
- Theme switch offers Auto (Lagos time) / Light / Dark.
- Day-to-night refinement (for accessibility): colours blend gradually within the light family (dawn → day) and the
  dark family (dusk → night); the switch between light and dark at 05:00 and 17:00 Lagos is a 1.2-second colour fade,
  because no gradual blend from a white page to a navy one keeps text at WCAG AA contrast. The hero water still blends
  continuously all day.
- Hero experiment: combine the ripple water with the image corridor from `hero section 1.md` (see below).
- "Watch it work" is built with native browser features (CSS sticky, IntersectionObserver, CSS transitions) instead
  of GSAP + Lenis, following WORKFLOW.md's "lightest suitable technology" rule: no extra JavaScript, and native
  scrolling keeps keyboard, anchor and screen-reader behaviour reliable. Lenis-style smooth scrolling can still be
  added site-wide if the founders want that feel (it would be switched off for reduced motion and paused animations).

## Hero experiment (in progress)

- [x] Hero images supplied (`hero 1 images/`): 11 day + 12 night photos in use, switching with Lagos time
      (day set 05:00–17:00).
- [x] Founders chose the combined "ripple corridor" hero; `Blue_Oasis_Website_Build.md` sections 6, 7, 8.4 and 12
      updated to match.
- [ ] Hero photo licences — founders will handle closer to launch (`docs/hero-image-sources.md`). Not blocking.
- [x] Slightly soft largest cards on retina laptops (~736 px source images) accepted by the founders.
- [ ] Confirm the licence of the `hero section 1` component source (copied from a component gallery) before launch.
- [ ] Test on real phones (Android mid-range and iPhone) for smoothness and battery use.

## Placeholders in the build

| Where | Placeholder | Waiting for |
| --- | --- | --- |
| Hero Ask Oasis bar | Disabled, labelled "Coming soon" | AI provider and hosting for Ask Oasis |
| Booking dialog (every "Book" button) | Says online booking is being set up; offers email + contact page | Booking tool choice → set `NEXT_PUBLIC_BOOKING_URL` |
| Footer status line | Shows the current Lagos time only | Confirmed working hours (`STATUS.workingHours`) and Ask Oasis live (`STATUS.askOasisLive`) in `src/content/site.ts` |
| Footer socials | Hidden | LinkedIn URL, Instagram and TikTok handles (`SOCIALS` in `src/content/site.ts`) |
| Contact form | Validates and protects against spam; then says plainly that online sending isn't on yet and offers a pre-filled email to blueoasis@blueoasis.me | Email service (and CRM) → implement `deliverEnquiry` in `src/lib/contact-delivery.ts` |
| Contact page booking panel | "Online booking is coming soon" + email | Booking tool → `NEXT_PUBLIC_BOOKING_URL` shows the calendar inline |
| `/insights` | Honest empty state, not indexed | First real article (`src/content/insights.ts`; template in `src/components/insights/article-layout.tsx`) |
| `/case-studies` | Hidden (not in nav, sitemap or search); empty state | Client-approved case studies (`src/content/case-studies.ts`) |
| Contact form rate limit | Per server instance (best effort) | A shared store if strict limits are needed once sending is live |
| Pricing "?" prompts and question chips | Jump to the written answers lower on the page | Ask Oasis live (then they open answers in the assistant) |
| Hero question chips | Not shown yet | Added with Ask Oasis (Phase 11) |
| Founding-client counter | Not shown | A real number in `foundingOffer.spotsLeft` (`src/content/pricing.json`) |
| `/privacy`, `/terms` | "Awaiting approved text", not indexed | Approved legal text |
| Analytics | `track()` does nothing | Provider choice + consent banner |

## Still to build (blocked on decisions)

- **Phase 10 — Integrations:** booking embed (tool choice), form delivery + auto-confirmation email (email service,
  DNS records on blueoasis.me with approval), CRM, analytics + consent banner.
- **Phase 11 — Ask Oasis:** needs the AI provider and hosting decision (recommendation: a current Claude model via a
  Next.js route on Vercel).

## Launch checklist

- [ ] Remove `/lab/hero` and `/lab/styleguide` (both `noindex` and blocked in `robots.txt` meanwhile).
- [ ] Hero photo licences cleared or images replaced.
- [ ] Approved privacy policy and terms; remove their `noindex`.
- [ ] Integrations configured and tested (booking, email, CRM, analytics with consent).
- [ ] Real-device check: mid-range Android and iPhone (hero smoothness, battery, menus, forms).
- [ ] Re-measure Lighthouse / PageSpeed Insights on the deployed preview (see results below).
- [ ] With approval: private GitHub repository under the Blue Oasis organisation; Vercel project (Pro plan before
      going live); domain and DNS (keep the existing email MX records).

## Measured results (27 Nov 2026, local production build)

- Lighthouse mobile (simulated slow 4G and 4× slower CPU, on a busy development machine): home performance 65–70,
  pricing 85; accessibility, best practices and SEO 100 on both. In the actual (unthrottled) run the home page's
  largest content painted at 0.34 s; the simulated delay comes mostly from React hydration and Lighthouse's own script.
  Re-measure on the deployed site before deciding on further performance work.
- Page weight: home about 0.55 MB on first load (budget 2 MB); pricing about 0.47 MB.
- Contrast: every text and control pair passes WCAG AA at every 5 minutes of the Lagos day and in Light/Dark.

## Privacy notes for the policy (when written)

- `bo-country` cookie: country code from the host's geo header, 1 day, used only to choose NGN or USD. No personal data.
- localStorage on the visitor's device: theme choice (`bo:theme`), animation pause (`bo:motion`), currency choice
  (`bo:currency`). Nothing is sent to a server.
- Contact form: details are validated on the server and not stored; until an email service is set up, nothing is sent.

## Open items from the build document (section 12)

- [ ] WhatsApp, Telegram, Instagram and TikTok handles/numbers
- [ ] Designer's original vector logo, if one exists (traced SVGs in `logo/` are in use)
- [ ] Case studies and testimonials (from founding clients)
- [ ] Naira pricing for growth retainers
- [ ] Contract terms for Nigerian clients
- [ ] Booking/calendar tool and CRM choice
- [ ] AI provider and hosting for Ask Oasis
- [ ] Lagos working hours for the status line
- [ ] GitHub organisation/account for the repository
- [ ] Domain registrar and DNS access for blueoasis.me (and where its email is hosted)
- [ ] Length of the free strategy call
- [ ] Privacy policy and terms text

## Noted inconsistencies (founders to fix in the build document)

- Rate card, last row: "Quoted after discovery call" — under the naming rule this should be either "after your free
  strategy call" or "after a discovery workshop". **The site currently says "Quoted after your free strategy call"**
  (`src/content/pricing.json`) — please confirm or correct.

## Interim wording on the site (please confirm)

- Pricing FAQ "Are there long contracts?": until Nigerian contract terms are confirmed, the answer says terms are
  gone through on the free strategy call (`src/content/faqs.ts`).
