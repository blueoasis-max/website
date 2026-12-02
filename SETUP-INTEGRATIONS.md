# Setting up the integrations

This guide connects the services the founders chose: **Resend** (form emails), a **Google Sheet** (lead log),
**Cal.com** (booking) and **Google Analytics 4** (analytics with cookie consent). The website code is already wired
for all of them. (Ask Oasis, the AI assistant on the Claude API, was removed from the website on 3 December 2026 at the founders' request; saved exactly in `archive/ask-oasis.md`; step 5 is kept for when it returns.) It reads its keys from a private file called `.env.local`, and anything you haven't set yet shows a
safe fallback.

Allow about an hour, plus waiting time for the domain check in step 1.4.

## Before you start

1. In the project folder, copy `.env.example` and name the copy `.env.local`. Fill it in as you go.
2. **Never share or commit `.env.local`.** Git already ignores it. Treat the keys like passwords.
3. After you change `.env.local`, stop `npm run dev` (Ctrl+C) and start it again. Open http://localhost:3000.
4. Sign up for every account with **blueoasis@blueoasis.me**, so the business owns them. Don't use a personal
   address.

Suggested order: Resend first (its domain check can take a while), then the Google Sheet, Cal.com and GA4.

---

## 1. Resend: sends contact-form emails

| Put in `.env.local` | Where you get it |
| --- | --- |
| `RESEND_API_KEY` | resend.com → **API Keys** → **Create API key** |
| `CONTACT_FROM_EMAIL` | An address on blueoasis.me, after the domain is verified (step 1.4) |
| `CONTACT_TO_EMAIL` | Optional. Leave empty to receive enquiries at blueoasis@blueoasis.me |

1. Sign up at https://resend.com with blueoasis@blueoasis.me.
2. Go to **API Keys** → **Create API key**. Name it `blueoasis.me website` and give it **Sending access**. Copy the
   key (it starts with `re_`; Resend shows it only once) into `RESEND_API_KEY`.
3. **Test it now.** Restart `npm run dev` and send the contact form. An email with the visitor's details should
   arrive at blueoasis@blueoasis.me, from `onboarding@resend.dev`. Until step 1.4 is done, Resend's test sender can
   only email the address the Resend account was created with, and visitors get no confirmation email.
4. **Verify the domain.** This needs access to blueoasis.me's DNS, so it needs the founders' approval. In Resend go to
   **Domains** → **Add domain**, enter `blueoasis.me`, and add the DNS records Resend lists at your domain registrar.
   - These are new records, usually on `send.blueoasis.me` and `resend._domainkey.blueoasis.me`.
   - **Do not change or delete the existing MX records for blueoasis.me.** Those carry your current email.
   - Wait until Resend shows the domain as **Verified**.
5. Set `CONTACT_FROM_EMAIL`, for example `Blue Oasis <hello@blueoasis.me>`, and restart. From then on:
   - enquiries come from your own domain;
   - each visitor gets a short confirmation email. It deliberately repeats nothing they typed, so the form can't be
     used to send spam to other people;
   - pressing Reply on an enquiry email answers the visitor directly.

## 2. Google Sheet: the lead log

| Put in `.env.local` | Where you get it |
| --- | --- |
| `GOOGLE_SHEET_WEBHOOK_URL` | Apps Script → **Deploy** → Web app URL (ends in `/exec`) |
| `GOOGLE_SHEET_WEBHOOK_SECRET` | A random string you make (step 2.3) and paste in two places |

1. In the Blue Oasis Google account, create a new Google Sheet called `Blue Oasis leads`.
2. In the sheet, open **Extensions** → **Apps Script**. Delete the sample code, then paste in the whole of
   `integrations/google-sheet-apps-script.gs` from this project.
3. Make a secret. In a terminal in the project folder, run:
   `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
   Paste the result in two places:
   - into the script, replacing `PASTE-A-LONG-RANDOM-SECRET-HERE` (keep the quotes);
   - into `.env.local` as `GOOGLE_SHEET_WEBHOOK_SECRET`.
4. Save the script (the disk icon). Then go to **Deploy** → **New deployment** → the gear icon → **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**. This only means anyone with the URL can call it; without the secret it writes
     nothing.
5. Click **Deploy** and then **Authorize access**, and choose the Blue Oasis account. Google warns that it "hasn't
   verified this app". That's expected for your own script: click **Advanced** → **Go to … (unsafe)** → **Allow**.
6. Copy the **Web app URL** (it ends in `/exec`) into `GOOGLE_SHEET_WEBHOOK_URL`, then restart `npm run dev`.
7. **Test it.** Send the contact form. A row should appear in a new **Enquiries** tab, with the headings created
   automatically. Bookings go to a **Bookings** tab once step 3.7 is done, and anonymised Ask Oasis questions go to a
   **Questions** tab once step 5 is done.

Good to know:
- **Already set up the sheet before Ask Oasis was added?** The script now also has a **Questions** tab. Paste the
  latest `integrations/google-sheet-apps-script.gs` over the old code, put your secret back in, save, and publish
  it as a new version (next point). Until you do, everything else keeps working; only the question log is skipped.
- If you edit the script later, go to **Deploy** → **Manage deployments** → ✏️ → Version: **New version**, so the
  same URL keeps working.
- The sheet holds personal data. Share it only with the founders, and delete old rows in line with the privacy
  policy's retention periods.
- The form counts as sent if either the email or the sheet worked. If both are set up and both fail, the visitor is
  asked to email you instead.

## 3. Cal.com: booking

| Put in `.env.local` | Where you get it |
| --- | --- |
| `NEXT_PUBLIC_CAL_LINK` | Your event's link without `https://cal.com/`, e.g. `blueoasis/strategy-call` |
| `CAL_WEBHOOK_SECRET` | A random string you make, also pasted into the Cal.com webhook (step 3.7) |
| `NEXT_PUBLIC_CAL_ORIGIN` | Leave empty, unless your account is on a different Cal.com instance (e.g. `https://cal.eu`) |

1. Sign up at https://cal.com with blueoasis@blueoasis.me and pick a username (e.g. `blueoasis`). Cal.com emails
   each booking to this address.
2. Set your time zone to **Africa/Lagos** and set your available hours. Visitors automatically see the times in their
   own time zone.
3. Under **Apps**, connect the founders' **Google Calendar**, so bookings land in it and busy times are blocked.
4. Go to **Event Types** → **New** and create:
   - Title: `Free strategy call`
   - URL: `strategy-call`
   - Duration: **30 minutes**
5. In that event, go to **Advanced** → **Booking questions** and add the qualifying questions. The website relies on
   the **identifiers**, so they must be exactly as below, in lower case with underscores. You can word the questions
   however you like.

   | Identifier | What it asks | Used by the website |
   | --- | --- | --- |
   | `business_name` | Business name | Column `business_name` in the Bookings tab |
   | `industry` | Business type / industry | Column `industry` |
   | `team_size` | Team size (1 / 2–10 / 11–50 / 50+) | Column `team_size` |
   | `country` | Country | Column `country` |
   | `main_goal` | Main goal | Column `main_goal` |
   | `budget` | Monthly budget range | Column `budget` |
   | `package` | Package you're interested in | **Pre-filled** from the package card, and column `package` |
   | `whatsapp` | WhatsApp number | Column `whatsapp` |
   | `notes` | Cal.com's built-in "Additional notes" field | Column `notes` |

   About `package`:
   - Make it a **Short text** question, not required, so visitors who don't come from a package card can leave it
     empty.
   - The website fills it in with the service, and the package when there is one (since 1 December 2026), for
     example `AI Automation & Business Systems — Growth`, `Video Production & Editing — Starter`,
     `AI Web Design & Digital Experiences` (from the Services page) or `Custom Solutions & Strategic Projects`.
     The six services: AI Automation & Business Systems, Content Creation & Social Media, Video Production &
     Editing, AI YouTube Channel Creation & Management, AI Web Design & Digital Experiences, Custom Solutions &
     Strategic Projects; the packages are Starter, Growth and Premium.
   - Keep it a Short text question: there are now 21 possible values, and a dropdown would have to match each one
     character for character, dashes included.

   If you add, remove or rename a question's identifier later, tell us. The list lives in `src/lib/cal-questions.ts`.
   Until it's updated, an extra question still reaches the sheet, in a column at the end named after its identifier.

6. Copy the event's link, for example `https://cal.com/blueoasis/strategy-call`. Put only the part after `cal.com/`
   into `NEXT_PUBLIC_CAL_LINK` (`blueoasis/strategy-call`), then restart. **Test it:**
   - every "Book a free strategy call" button now opens the calendar inside the site;
   - the Contact page shows a **Show available times** button;
   - book a test call from a package card on /pricing and check the package question is pre-filled;
   - cancel the test booking afterwards (it's real).
7. **Webhook (bookings into the sheet).** This only works on the deployed site, because Cal.com can't reach your
   laptop.
   1. Make a second random secret with the same `node -e …` command and put it in `CAL_WEBHOOK_SECRET`.
   2. In Cal.com go to **Settings** → **Developer** → **Webhooks** → **New**:
      - Subscriber URL: `https://blueoasis.me/api/cal-webhook`, or the preview address while testing;
      - Triggers: **Booking created**, **Booking rescheduled**, **Booking cancelled**;
      - Secret: the same value as `CAL_WEBHOOK_SECRET`.
   3. Each booking, reschedule or cancellation then adds a row to the **Bookings** tab. The columns, in order:
      - `Received (Lagos time)`, `Event` (Booked, Rescheduled or Cancelled), `Call time (Lagos time)`, `Name`,
        `Email`, `Visitor time zone`;
      - one column per booking question, headed with its identifier: `business_name`, `industry`, `team_size`,
        `country`, `main_goal`, `budget`, `package`, `whatsapp`, `notes`;
      - `Booked from (website)` (which button was pressed), `Package (website)` (the package card it came from, even
        if the visitor changed the `package` answer), `Cancellation reason` and `Booking ID`.

      The headings are created automatically by the first booking. Every row has every column, so they stay in this
      order. If you already have a Bookings tab from an earlier test, delete it first so the headings start fresh.
8. Optional: under **Workflows**, add email reminders (for example 24 hours before) to reduce no-shows. The build
   document also asks for WhatsApp (Nigeria) or SMS (US) reminders. Check whether your Cal.com plan includes them.

## 4. Google Analytics 4: analytics, only with consent

| Put in `.env.local` | Where you get it |
| --- | --- |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | GA4 → **Admin** → **Data streams** → your stream → **Measurement ID** (starts with `G-`) |

1. Go to https://analytics.google.com while signed in to the Blue Oasis Google account.
2. Go to **Admin** → **Create** → **Account** (`Blue Oasis`), then **Property** (`blueoasis.me`). Set the time zone to
   Nigeria and choose a currency.
3. Create a **Web** data stream for `https://blueoasis.me`.
   - In **Enhanced measurement**, keep **Page changes based on browser history events** turned on. The site changes
     pages without full reloads, and this setting counts those page views.
4. Copy the **Measurement ID** into `NEXT_PUBLIC_GA_MEASUREMENT_ID` and restart. The cookie banner now appears.
   Nothing loads from Google until a visitor presses **Accept analytics**, and **Decline** is just as easy. Visitors can
   change their choice at any time with **Cookie settings** in the footer.
5. Go to **Admin** → **Data retention** and set it to **14 months**. That's what the privacy policy draft says, and
   it's marked `[[TBD: confirm setting]]` there.
6. Go to **Admin** → **Events**. After the first events arrive, mark `booking_completed` (the main conversion) and
   `enquiry_sent` as **key events**.
7. Optional: under **Admin** → **Custom definitions**, add event-scoped dimensions for `source`, `package`, `cta`
   and `theme`, so reports can break events down by them.
8. **Test it.** Accept the banner on http://localhost:3000, click around, and watch **Reports** → **Realtime**. Ad
   blockers stop GA, so expect real numbers to be somewhat under-counted.

Events the site sends (only after consent):

| Event | When |
| --- | --- |
| `booking_opened` | The booking calendar is opened (with `source` and `package`) |
| `booking_completed` | A booking is made in the embedded calendar (with `source` and `package`) |
| `enquiry_sent` | The contact form was sent successfully |
| `cta_click` | A main call-to-action is clicked |
| `theme_switch` | Auto/Light/Dark chosen |

## 5. Ask Oasis: the AI assistant (Claude API) — archived

> Ask Oasis was removed from the website on 3 December 2026 at the founders' request; saved exactly in `archive/ask-oasis.md`. Skip this step: the website no longer reads these settings. If `ANTHROPIC_API_KEY`
> was ever added in Vercel, it can be deleted there.

| Put in `.env.local` | Where you get it |
| --- | --- |
| `ANTHROPIC_API_KEY` | platform.claude.com → **API keys** → **Create key** (starts with `sk-ant-`) |
| `ASK_OASIS_MODEL` | Optional. Leave empty for Claude Opus 5.5 |
| `ASK_OASIS_EFFORT` | Optional. Leave empty for `low` (fast, short replies) |

1. Sign up at https://platform.claude.com with blueoasis@blueoasis.me and create an organisation called
   `Blue Oasis`.
2. Go to **Billing**, add a card and buy a small amount of prepaid credit to start (for example $20). The API is billed
   per use; see the cost note below.
3. **Set a spend limit** under **Limits** (for example $50 a month). This is the real safety net: the website also
   limits each visitor to 30 messages per 10 minutes and 20 questions per conversation, but only Anthropic's limit is
   guaranteed.
4. Go to **API keys** → **Create key**. Name it `blueoasis.me website`, copy it (it's shown only once) into
   `ANTHROPIC_API_KEY`, and restart `npm run dev`.
   - The key is read only on the server. Never put it in a variable starting with `NEXT_PUBLIC_`, and never share it.
5. **Test it.**
   - The Home hero now has a working ask bar with tap-to-ask chips, and every page has an **Ask Oasis** button at the
     bottom right.
   - Ask "How much is a website?": the answer appears under the bar with a package card and its price.
   - Try the Growth check chip, ask to book a call, and ask to talk on WhatsApp. Without WhatsApp and SMS numbers it
     offers email and a call instead.
   - The terminal running `npm run dev` prints one line per reply with the tokens used, which is how you can check
     cost.
6. **Question log.** Once the Google Sheet is set up (step 2, including the script update), each question is added
   to the **Questions** tab, with email addresses and phone numbers removed. Names can still slip through, so treat
   the tab as personal data and delete old rows in line with the privacy policy.
7. When it all works, tell us so we can switch on the night message in the Lagos status line ("our AI is still
   answering").

Good to know:
- **What it knows.** Ask Oasis answers only from the site's own content files (`src/content/`, including the prices
  in `pricing.json`). Change a price there and the assistant uses the new one after the next restart or deploy.
- **WhatsApp and SMS numbers.** When you have them, add them to `MESSAGING` in `src/content/site.ts` (international
  format, digits only). The handoff then opens WhatsApp or a text message with the visitor's request filled in.
- **Cost.** About 1–2 US cents per message, so a typical conversation costs roughly 5–10 US cents. See the
  "Ask Oasis" notes in `TODO.md` for the breakdown and cheaper options.

---

## When the site is deployed (later, with the founders' approval)

Add the same variables in Vercel under **Project** → **Settings** → **Environment Variables**, for both Production and
Preview. After changing any `NEXT_PUBLIC_` value or `ANTHROPIC_API_KEY`, redeploy (pages are built with Ask Oasis on
or off). Then point the Cal.com webhook at the live address. The full launch steps are in `LAUNCH.md`.

## Quick reference

| Variable | Service | Without it |
| --- | --- | --- |
| `NEXT_PUBLIC_CAL_LINK` | Cal.com | "Online booking is being set up", plus email and contact page |
| `NEXT_PUBLIC_CAL_ORIGIN` | Cal.com | Uses cal.com (correct for most accounts) |
| `CAL_WEBHOOK_SECRET` | Cal.com | Bookings work and are emailed, but aren't added to the sheet |
| `RESEND_API_KEY` | Resend | No email. The form still works if the sheet is set |
| `CONTACT_FROM_EMAIL` | Resend | Test sender. No confirmation email to visitors |
| `CONTACT_TO_EMAIL` | Resend | Enquiries go to blueoasis@blueoasis.me |
| `GOOGLE_SHEET_WEBHOOK_URL` | Google Sheet | No sheet row. The form still works if Resend is set |
| `GOOGLE_SHEET_WEBHOOK_SECRET` | Google Sheet | Same as above |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | GA4 | No analytics and no cookie banner |

With neither Resend nor the sheet set, the contact form never pretends to send. It says so and offers a pre-filled
email instead.
