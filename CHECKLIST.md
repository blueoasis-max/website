# Blue Oasis website: what's left

Tick items off as they're done (`[ ]` → `[x]`). Full details are in `TODO.md` and `SETUP-INTEGRATIONS.md`.

## 1. Claude can do these now (nothing needed from you)

- [x] Mobile speed pass (28 Nov): home 38 → 66, largest paint 6.7 s → 1.5 s; accessibility, best practices and SEO
      100 everywhere. Re-measure on the deployed preview (this machine's numbers vary too much to confirm 90)
- [x] Accessibility and QA pass (28 Nov): axe and keyboard on every page, day and night, desktop and phone; Safari's
      engine (WebKit) checked
- [x] Firefox (29 Nov): automated tests, keyboard and visual checks pass; Firefox is installed on this computer
- [ ] Still to check: a real screen reader (NVDA on Windows or VoiceOver on a Mac/iPhone)
- [x] Launch prep (29 Nov): preview links kept out of Google, security headers added, no secrets in git history,
      step-by-step guide in `LAUNCH.md`
- [x] Remove the internal `/lab/styleguide` page

## 2. Accounts and settings (you)

- [x] Look at the new hero, pricing switcher, contact form and footer in your own browser (28 Nov, on a phone too)
- [ ] Send Claude the video for the "Watch it work" animation
- [x] Resend: add the DNS records for blueoasis.me (needs your approval) and wait for "Verified" (verified 28 Nov, EU region; Zoho MX untouched)
- [x] Resend: set `CONTACT_FROM_EMAIL`, then check that visitors get the confirmation email (28 Nov: enquiry,
      confirmation and sheet row all arrived)
- [x] Google Sheet: finish the small tests you mentioned (contact form row and email confirmed 28 Nov)
- [x] Cal.com: book a test call from a package card on /pricing, check the package answer is filled in, then
      cancel it
- [x] Google Analytics: accept the cookie banner, click around, and check Reports → Realtime (28 Nov: both work)
- [ ] Ask Oasis (on hold until you're ready to pay):
  - [ ] Create the Anthropic account and set a monthly spend limit
  - [ ] Put the key in `ANTHROPIC_API_KEY` in `.env.local`
  - [ ] Re-paste the Google Sheet script and publish a new version (adds the Questions tab)
  - [ ] Try it with the real model and tell Claude how the answers read
  - [ ] Claude: switch on the "our AI is still answering" evening message

## 3. Content still marked TBD (you)

- [ ] WhatsApp number (Nigeria) and SMS number (US)
- [ ] LinkedIn URL, Instagram and TikTok handles
- [ ] Contract terms for Nigerian clients
- [ ] Number of founding-client places left (only if you want a counter shown)
- [x] Clients and projects on the site (1 Dec): every client in the moving logo strip (Home and Work), projects in the
      Work slider and cards; The Blue Crimson as a project. No hidden clients
- [ ] Official logo files for the others (the current ones are cut from PDFs; Astra's was re-cut from its brand page)
- [ ] Ask the clients whether they're happy to be shown (if one says no, Claude takes them off)
- [ ] A write-up for Eddyliz Printz Xpress (its logo shows, but there's nothing to open yet), real results, testimonials
- [x] Work slider uses only the client logo files (1 Dec). Photos of finished work can replace the PDF covers on the
      project cards later, if you have them
- [ ] Testimonials (shown once three clients have approved their quotes)
- [ ] First Insights article (whenever you have one)
- [ ] Designer's original vector logo, if one exists
- [ ] Hero photo licences cleared, or photos replaced
- [ ] Licences of the component sources you supplied (hero - 1, contact - component, button, cta "Meadow Rise Footer", price
      component "Pricing 7")

## 3b. Services and prices (you; from `Blue_Oasis_Services_and_Packages.md`, live since 1 Dec)

- [x] Six services and their packages on Home, Services, Pricing and in Ask Oasis; old offers retired
- [ ] Confirm the AI Automation Growth and Premium setup fees (the site says "plus a one-time setup fee", no amount)
- [ ] Define social community management: platforms, working days, response times, time- or message-based
- [ ] Confirm the YouTube workload is sustainable at the listed prices
- [ ] Website projects: platform, who supplies content, hosting, integration limits, maintenance after launch
- [ ] Service-level terms for the agreement: turnaround times, support hours, response times, cancellation,
      payment milestones
- [ ] Approve the prices as final (they're shown as proposals with "Prices may change")

## 4. Legal (you)

- [ ] Lawyer's review of the privacy policy and terms
- [ ] Business registration details for the legal pages
- [ ] Claude: take the pages out of `noindex` once no `[[TBD]]` is left

## 5. Launch (each step needs your approval; how-to in `LAUNCH.md`)

- [x] Choose the GitHub organisation name and who owns it (`blueoasis-max`, on blueoasis@blueoasis.me, 29 Nov)
- [x] Create the private GitHub repository under that organisation (`blueoasis-max/website`; code pushed 29 Nov)
- [x] Create the Vercel project and add the keys from `.env.local` (29 Nov; preview live, booking, cookie banner and every page checked)
- [ ] Move Vercel to the Pro plan before going live (add a card before the trial ends)
- [ ] Delete the old Vercel project and account (other email) and archive the old `blueoasis-me` repository, once the new set-up is confirmed
- [x] Find the domain registrar and DNS access for blueoasis.me (Namecheap; email on Zoho)
- [x] Connect blueoasis.me, keeping the existing email (MX) records (29 Nov: live on https, www redirects, Zoho MX/SPF unchanged)
- [ ] Set the www redirect to 308 Permanent in Vercel (it is 307 Temporary now)
- [ ] Add blueoasis.me to Google Search Console and submit the sitemap
- [ ] Point the Cal.com webhook at https://blueoasis.me/api/cal-webhook (Ping test), then check a booking reaches the sheet
- [ ] Test on a real Android phone and an iPhone
- [x] Re-measure speed on the live preview (29 Nov, phone settings: home 59, pricing 72, services 71, contact 85; accessibility and best practices 100; SEO 66 only because the preview is noindex; home page 809 KB)
