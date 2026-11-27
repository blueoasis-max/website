# TODO — Blue Oasis website

Open items, placeholders and decisions. Source of truth for business facts: `Blue_Oasis_Website_Build.md`.

## Decisions made (27 Nov 2026)

- Custom-code build: Next.js + Tailwind CSS (+ GSAP/Lenis when scroll motion is built).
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
- [ ] Remove `/lab/hero` before launch (it is `noindex` and not linked).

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

## Privacy notes for the policy (when written)

- `bo-country` cookie: country code from the host's geo header, 1 day, used only to choose NGN or USD. No personal data.
- localStorage on the visitor's device: theme choice (`bo:theme`), animation pause (`bo:motion`), currency choice
  (`bo:currency`). Nothing is sent to a server.
| `/privacy`, `/terms` | "Awaiting approved text", not indexed | Approved legal text |
| Analytics | `track()` does nothing | Provider choice + consent banner |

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
