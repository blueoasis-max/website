# Getting the site online

Each step needs the founders' approval. Steps 1–3 give you a **private preview link** and don't touch blueoasis.me
or your email. Steps 4–5 are the real launch.

## Ready before you start

- The site builds and passes every check (build, type check, lint, contrast, tests in Chrome, Safari's engine and
  Firefox).
- No keys or passwords are in the code or its history. `.env.local` stays on this computer.
- Preview links and any `*.vercel.app` address tell search engines not to index them. Only blueoasis.me can appear
  in Google.

## 1. GitHub (where the code lives)

1. Sign in to github.com with blueoasis@blueoasis.me, or create an account with it.
2. Click your picture → **Your organizations** → **New organization** → **Free**. Choose the name (for example
   `blueoasis`). Add your co-founder as an **Owner**, so the business never depends on one person.
3. Create a **private** repository in the organisation, for example `website`. Leave it empty (no README).
4. Tell Claude the repository's address. Claude connects this project to it and pushes the code.

## 2. Vercel (where the site runs)

1. Sign up at vercel.com **with GitHub**, using the account from step 1.
2. **Add New** → **Project** → import the `website` repository. Vercel detects Next.js; keep its defaults.
3. Before clicking Deploy, open **Environment Variables** and add every line from `.env.local` with its value,
   ticked for **Production** and **Preview**. Claude can list the names; never paste the values into a chat.
4. Click **Deploy**. You get a link like `website-xxxx.vercel.app`.

Vercel needs the **Pro** plan to deploy a private repository owned by a GitHub organisation (and its terms
require Pro for a business site anyway). Add a card before the Pro trial ends, or the project pauses.

**Set up 29 Nov 2026, all on blueoasis@blueoasis.me** (the same email Cal.com uses and git commits are made
with, so Vercel never blocks a push): GitHub organisation `blueoasis-max`, private repository
`blueoasis-max/website`; a Vercel account on the same email with project `website` (its vercel.app address is under
Project → Settings → Domains). Seven keys added for Production. Every push to `main` redeploys; keys added later
only take effect after the next deploy (Vercel can't "redeploy" an old deployment; push a fresh commit).

Superseded the same day: the first attempt used organisation `blueoasis-me` and a Vercel account on another
email, whose pushes Vercel blocked because the commit email wasn't on that account. Delete the old Vercel project
and account, and archive `blueoasis-me/website`, once the new set-up is confirmed.

**Cal.com webhook:** Subscriber URL `<site address>/api/cal-webhook`, secret = `CAL_WEBHOOK_SECRET`; use **Ping
test** (expect 200). A 401 means the secrets differ (or Cal.com's secret box is empty); 503 means the site doesn't
have `CAL_WEBHOOK_SECRET` yet.

## 3. Test the preview

- Claude re-measures speed (Lighthouse) and checks every page on the real address.
- Open it on a real Android phone and an iPhone: hero, menu, forms, booking, theme switch.
- Send one contact form (email, confirmation and sheet row should arrive as they do locally).
- **Cal.com webhook:** make a secret for `CAL_WEBHOOK_SECRET` (add it in Vercel and redeploy), then in Cal.com
  **Settings** → **Developer** → **Webhooks** → **New**: Subscriber URL `https://<preview address>/api/cal-webhook`,
  the same secret. Book and cancel a test call; a row should appear in the **Bookings** tab.

## 4. Connect blueoasis.me

1. Move Vercel to **Pro**.
2. In Vercel: **Project** → **Settings** → **Domains** → add `blueoasis.me` and `www.blueoasis.me` (set www to
   redirect to blueoasis.me). Vercel shows the records to add.
3. In Namecheap: **Domain List** → **Manage** → **Advanced DNS**. Add only the records Vercel shows (usually an
   **A** record on `@` and a **CNAME** on `www`). If Namecheap already has a parking-page record on `@` or `www`,
   remove just that one.
4. **Leave these alone:** the three Zoho **MX** records and **Mail Settings: Custom MX**, the
   `v=spf1 include:zohomail.com` and `zoho-verification` TXT records, and Resend's `resend._domainkey`, `send`,
   `rsend` and `_dmarc` records. They carry your email.
5. Wait for Vercel to show both domains as valid (minutes to a few hours).

**Connected 29 Nov 2026:** A record `@` and CNAME `www` (values from Vercel) added at Namecheap; blueoasis.me is the
main domain and www redirects to it. Checked: https certificate, every page, 404s for /lab and unknown client pages,
search engines allowed on blueoasis.me only (vercel.app keeps `noindex`), robots.txt and sitemap, Zoho MX and SPF
unchanged, browser smoke test on desktop and phone.

## 5. After launch

- Change the Cal.com webhook's Subscriber URL to `https://blueoasis.me/api/cal-webhook`.
- Add blueoasis.me to Google Search Console and submit `https://blueoasis.me/sitemap.xml`.
- The privacy policy and terms stay out of search until the lawyer's review is done (see `CHECKLIST.md`).
