# Blue Oasis — Website Development Workflow
## Company methodology for Claude Code and AI-assisted website development

**Applies to:** `blueoasis.me` and future Blue Oasis website projects  
**Document owner:** Blue Oasis  
**Primary implementation agent:** Claude Code  
**Status:** Company development standard

---

## 1. Purpose

This document defines how Claude must plan, design, build, test, improve and hand over websites for Blue Oasis.

It is the **methodology document**. It does not replace the business and brand context in `Blue_Oasis_Website_Build.md`.

- `Blue_Oasis_Website_Build.md` explains **what Blue Oasis is**, its offers, audience, positioning, brand, site content and project-specific requirements.
- `WORKFLOW.md` explains **how the website must be researched, planned, designed, implemented, tested and refined**.
- `CLAUDE.md` tells Claude **how to operate in this repository** and which instructions to follow.

Read all applicable project instructions before making changes. The business-context document is the source of truth for Blue Oasis facts. If a requirement is missing or contradictory, do not invent an answer: inspect the project documentation and ask the founders when the decision materially affects the work.

### Desired outcome

Deliver websites that are strategically appropriate, distinctive, polished, accessible, responsive, fast, secure, maintainable and genuinely functional. A successful website is not merely code that compiles or a visually attractive screenshot. It must help the intended visitor understand the business and take the appropriate next step.

---

## 2. Non-negotiable principles

1. **Business first.** Understand the business, customer, offer and conversion goal before choosing a visual style or writing code.
2. **No invented facts.** Never fabricate testimonials, client names, logos, case studies, metrics, awards, certifications, team biographies, guarantees or business claims.
3. **Evidence over assumption.** Use project documentation and verified research. Mark unknowns as explicit placeholders and record them in `TODO.md`.
4. **Design with intent.** Every section, component, animation and image must serve a user or business purpose.
5. **Mobile-first.** Design and test for small screens and mobile data, then progressively enhance larger screens.
6. **Accessibility is part of quality.** Use semantic HTML, keyboard support, sufficient contrast and reduced-motion support.
7. **Performance is a design constraint.** Do not sacrifice usability or speed for decorative effects.
8. **Functional means functional.** Every visible control must work or be clearly identified as awaiting configuration.
9. **Consistency matters.** Use one coherent design system across the site.
10. **Test before declaring completion.** Report only checks that were actually performed.
11. **Preserve working systems.** Inspect the existing repository before changing its architecture, dependencies or conventions.
12. **Be transparent.** Distinguish completed work, assumptions, placeholders, recommendations and outstanding tasks.

---

## 3. Phase 1 — Discover and understand

Before implementation, Claude must:

- Read `CLAUDE.md`, this document and `Blue_Oasis_Website_Build.md`.
- Inspect the repository structure, existing pages, assets, package scripts, dependencies, framework, routing and styling conventions.
- Identify whether the task is a new build, redesign, feature addition, bug fix or maintenance task.
- Understand the requested outcome and the relevant acceptance criteria.
- Identify existing functionality that must be preserved.
- Identify missing inputs, credentials, integrations and approvals.

For Blue Oasis, the current business context describes a Lagos-based strategic digital growth firm combining data-driven marketing, AI and automation with premium visual storytelling. The site should position the company as growth architects, not simply content managers. The primary conversion is a free strategy call, with chat/WhatsApp as a secondary conversation route where configured.

Do not ask the user to repeat information already present in the project files. Ask only for missing decisions that materially affect the result.

### Discovery output

For substantial projects, write a short plan containing:

- Business and audience understanding.
- Main page objective and conversion action.
- Scope and pages affected.
- Required functionality.
- Existing assets and systems to preserve.
- Unknowns and placeholders.
- Proposed implementation sequence.

For small, clearly specified changes, this can be a brief internal checklist rather than a separate document.

---

## 4. Phase 2 — Research and benchmark

Research should improve decisions, not delay delivery or encourage imitation.

### Research tasks

Where useful, review:

- Direct and indirect competitors.
- Relevant businesses serving similar audiences.
- Industry conventions and user expectations.
- Strong examples of information architecture and conversion journeys.
- Visual references for layout, typography, imagery and motion.
- Current technical documentation for frameworks and libraries being considered.

Evaluate reference websites for:

- Clarity of positioning.
- Navigation and page hierarchy.
- Hero message and CTA.
- Content structure.
- Visual hierarchy and typography.
- Credibility and proof.
- Mobile behaviour.
- Interaction design.
- Accessibility and performance.

Use the reference sites and design resources named in the business document as inspiration where appropriate. In particular, preserve the intended restraint and calm-water metaphor of the Blue Oasis “ripple” direction. Do not copy reference-site layouts, branding or proprietary content.

### Research rules

- Prefer primary documentation for technical decisions.
- Verify that libraries are maintained and compatible with the actual stack.
- Do not assume a fashionable pattern is right for this brand.
- Do not copy competitor copy, visuals or code.
- Summarise what is useful and explain how it informs the proposed design.

### Research output

For a substantial new site or redesign, record the proposed visual direction, relevant patterns, risks and opportunities. Avoid producing a long research report when a concise decision summary is sufficient.

---

## 5. Phase 3 — Define information architecture and conversion journeys

Plan the website before composing pages.

### Sitemap

Use the sitemap in `Blue_Oasis_Website_Build.md` as the project baseline:

- `/` — Home
- `/about` — About
- `/services` — Services
- `/pricing` — Pricing
- `/case-studies` — Case studies template; keep hidden from navigation until genuine approved content exists
- `/insights` — Insights; begin with zero published posts unless real content is supplied
- `/contact` — Contact / book a call
- `/privacy` — Privacy policy; legal copy is a placeholder until approved
- `/terms` — Terms; legal copy is a placeholder until approved

Do not add pages simply to make the site appear larger. Do not publish empty, fabricated or thin content pages.

### Page planning

For every page, define:

- Its primary audience need.
- Its single main objective.
- Its primary CTA.
- Supporting content and proof.
- Required interactions.
- Internal links and next step.

The project context states that each page should guide the visitor toward **“Book a free strategy call”** or, where appropriate and configured, a chat conversation.

### Content hierarchy

Use a clear sequence:

1. What this page is about.
2. Why it matters to the visitor.
3. What Blue Oasis offers or recommends.
4. Evidence or explanation that builds confidence.
5. The next action.

Avoid repetitive sections that restate the same value proposition.

---

## 6. Phase 4 — Establish the design direction and system

The design system must be defined before many page components are created.

### Blue Oasis brand system

Use the brand values in `Blue_Oasis_Website_Build.md` as the source of truth:

| Token | Value | Intended use |
|---|---|---|
| Oasis Blue | `#004AAD` | Brand, headings, buttons, links, key highlights |
| White | `#FFFFFF` | Main backgrounds and text on dark blue |
| Deep Navy | `#0B1F3F` | Body text, footer and dark sections |
| Mist Blue | `#E8F0FA` | Soft section backgrounds, cards and table rows |
| Oasis Aqua | `#2EC4D6` | Restrained highlights, icons and charts; never small text on white |

Use the project typography direction:

- Headings: Montserrat.
- Body and controls: Inter.
- H1: generally 40–56px desktop and approximately 32px mobile, adjusted to the actual composition.
- Body: 16–18px; do not fall below 16px for normal body copy.
- Buttons: clear, readable and visually consistent.

Use the provided spacing, radius and CSS tokens as a starting point. Do not introduce arbitrary colours, fonts, radii or spacing values without a design reason.

### Visual personality

The intended feel is **calm, premium and in control**: a source of clear strategy in a noisy digital market.

Prefer:

- Generous but purposeful white space.
- Clean grids and strong alignment.
- Flat, restrained visual treatments.
- Confident typography.
- Carefully selected photography or clean illustration.
- Clear contrast and simple, deliberate composition.

Avoid:

- Gradients-heavy, glossy or hype-driven aesthetics.
- Random decorative shapes.
- Excessive glassmorphism.
- Generic agency templates.
- Repetitive card grids.
- Unnecessary animation on every section.
- Stock imagery that implies a real Blue Oasis client, employee or office.

### Design tokens and reusable components

Implement tokens centrally using the project's existing theme system or CSS variables. Create reusable components for genuinely repeated patterns such as navigation, buttons, form controls, section headings and footer elements.

Do not force visually or behaviourally different sections into one over-generalised component.

---

## 7. Phase 5 — Design pages and content

Build each page around its documented purpose and audience journey.

### Homepage

Use the page specification in `Blue_Oasis_Website_Build.md` as the source of truth. The homepage should communicate:

- “From online presence to market authority.”
- Blue Oasis helps small businesses turn attention into revenue with strategy, data, AI and premium creative.
- The two principal offers: AI follow-up and growth retainers.
- The five differentiators and OASIS values.
- Who Blue Oasis serves.
- Genuine credibility, without invented testimonials or case studies.
- A clear free strategy call CTA.

### About

Communicate “Growth architects, not content managers,” the approved mission, vision, values, Lagos base and international reach. Show the founders' names and titles only unless biographies or photos are separately provided.

### Services

Explain the AI follow-up offer, growth retainers, add-ons and five onboarding steps. Make the distinction between strategy, content, ads, funnels and automation understandable. Do not present Blue Oasis as hospitality-only.

### Pricing

Use one editable source of truth for all pricing. Prices are tentative and must be easy to change without editing layout code. Preserve the documented NGN/USD rules, founding-client terms and “prices may change” disclosure. Nigerian visitors should see “Contact us for naira pricing” for growth retainers until NGN prices are approved.

### Case studies and Insights

Keep case studies out of the main navigation until approved, genuine content exists. Start Insights with zero published posts; do not generate fake articles or pretend drafts are published.

### Contact

Use the approved public email `blueoasis@blueoasis.me`. Do not display the backup email. Implement the specified enquiry fields and appropriate validation, spam protection, success and error states. Booking tools, CRM destinations and messaging numbers remain configuration items until confirmed.

### Copywriting standard

Use the approved Blue Oasis voice:

- Clear over clever.
- Outcome-led.
- Confident, not arrogant.
- Warm and direct.
- Honest and specific.

Prefer plain language. Avoid inflated promises, vague marketing jargon, fake urgency and guaranteed outcomes that have not been approved.

---

## 8. Phase 6 — Component and asset selection

Use component libraries and design resources selectively. Potential resources include shadcn/ui, 21st.dev, Magic UI, Aceternity UI, React Bits, Origin UI, Radix UI and Motion. These are options, not mandatory dependencies.

Before adding a component or library, assess:

- Fit with the design system.
- Accessibility and keyboard behaviour.
- Responsive behaviour.
- Bundle and runtime cost.
- Compatibility with the project's framework.
- Maintenance status and licence.
- Whether native HTML/CSS or an existing component can do the job more simply.

Adapt selected components to the Blue Oasis design tokens. Do not combine unrelated visual languages.

### Images and assets

- Prefer supplied brand assets and genuine company materials.
- Ask for the logo asset if it is not present; do not recreate or approximate the logo without approval.
- Use image formats and dimensions appropriate to their display.
- Use descriptive alt text for meaningful images and empty alt text for purely decorative images.
- Do not imply generated imagery depicts real clients, staff, offices or outcomes.
- Keep placeholders explicit and list them in `TODO.md`.

---

## 9. Phase 7 — Implement the Blue Oasis motion direction

Motion is part of the Blue Oasis identity, but restraint is mandatory. The approved concept is “The ripple”: calm water in a noisy market. Motion should be slow, smooth and responsive, never frantic.

The business document specifies **four motion moments only**:

1. **Ripple hero:** a subtle Oasis Blue water/ripple field behind the homepage headline. Pointer or touch interaction may create gentle outward ripples. The headline may reveal line by line once on load.
2. **“Watch it work” story:** a pinned or scroll-led demonstration of an enquiry, AI response, follow-up and booking/human handoff. Use a clearly fictional example. Any “Replied in 4 seconds” indicator must be labelled illustrative.
3. **Ripple page transitions:** a restrained single-blue ripple transition between pages, only if it can be implemented without harming navigation, accessibility or performance.
4. **Services switcher:** one line-drawn Oasis Blue illustration changes state as the visitor moves through Strategy → Content → Ads → Automation.

Everything else should remain still and clean. Do not add fade-up effects to every section, hover animations to every card or unrelated motion flourishes.

### Motion implementation requirements

- Respect `prefers-reduced-motion`.
- With reduced motion enabled, show a still visual, static story sequence and instant page changes; disable smooth scrolling.
- Provide a visible “Pause animations” control if the motion system is implemented, and persist the preference locally.
- Motion must never be the only way information is communicated.
- Pause off-screen or background-tab animation where practical.
- Provide a static fallback when WebGL or a capable device is unavailable.
- Do not block the headline, CTA or meaningful content while an effect loads.
- Test touch behaviour; do not make hover the only interaction.
- Use the lightest suitable technology. Do not add GSAP, Lenis, WebGL, Lottie, Rive or another library unless the effect justifies its cost and the project stack supports it.

### Performance budget

The project context sets a homepage first-load target of **2 MB or less on mobile**. Treat this as a budget to measure, not a claim to repeat without testing. Lazy-load below-the-fold media, limit canvas work on mobile, pause effects when off-screen and prioritise the first meaningful content.

---

## 10. Phase 8 — Engineering and implementation

Inspect the repository before selecting or changing the stack. The business document leaves the stack undecided and names Next.js + Tailwind CSS + Vercel as a sensible default if the founders have not chosen. This is not permission to replace an existing working stack. Confirm the current state and seek founder direction if the choice is still genuinely open and consequential.

### Engineering standards

- Follow the repository's existing framework and conventions.
- Use semantic HTML and accessible native controls.
- Use TypeScript where the project already uses it or where it is a suitable choice.
- Keep components focused and maintainable.
- Separate content and editable pricing data from layout code.
- Keep configuration and secrets out of source control.
- Validate and sanitise untrusted input.
- Use server-side handling for secrets and privileged operations.
- Avoid unnecessary dependencies and abstractions.
- Handle loading, empty, success and error states.
- Do not leave console errors, dead code or nonfunctional controls.
- Do not suppress type, lint or runtime errors merely to make checks pass.

### Forms and integrations

For the contact form:

- Validate required fields on the client and server as appropriate.
- Provide clear field labels and helpful error messages.
- Add spam protection, such as a honeypot or appropriate CAPTCHA.
- Store or route submissions only to an approved destination.
- Implement a truthful success state.
- Do not claim email delivery, CRM integration or calendar booking works until configured and tested.

Do not expose credentials in frontend code. Use environment variables and document required setup in an example environment file without real secrets.

---

## 11. Phase 9 — Responsive design

Design mobile-first, then enhance tablet and desktop.

Test representative widths around:

- 320–375px: small mobile.
- 390–430px: common mobile.
- 768px: tablet.
- 1024–1280px: laptop.
- 1440px and above: desktop.

Check:

- No unintended horizontal scrolling.
- Navigation and menus are usable.
- Text remains readable.
- Buttons and controls have comfortable touch targets.
- Images crop and scale correctly.
- Grids adapt logically.
- Forms are easy to complete.
- Important information is not hidden.
- Motion remains usable on touch devices.
- Layout does not jump as assets load.

Do not treat mobile as a compressed desktop layout.

---

## 12. Phase 10 — SEO, analytics, accessibility, privacy and performance

### SEO

Implement, as appropriate:

- Unique page titles and meta descriptions.
- Logical heading hierarchy.
- Descriptive, stable URLs.
- Open Graph and social metadata.
- XML sitemap and robots.txt.
- Canonical URLs where needed.
- Crawlable links and meaningful internal linking.
- Accurate Organization or ProfessionalService structured data, only for facts supported by the project.
- Descriptive image alt text.

Use the target search themes in the business document naturally. Do not keyword-stuff or create thin location pages.

### Analytics

The project context specifies Google Analytics 4 or Plausible and event tracking for CTA clicks, form submissions, chat-button clicks and currency changes. Implement only after the analytics choice and configuration are confirmed.

Use a consent mechanism where legally required. Do not load non-essential tracking before the appropriate consent where consent is required.

### Accessibility

Target WCAG 2.1 AA as specified in the project context, and use current accessibility guidance where useful.

Check:

- Semantic structure.
- Keyboard navigation.
- Visible focus.
- Form labels and error announcements.
- Contrast.
- Alt text.
- Heading order.
- Accessible dialogs and menus.
- Reduced-motion support.

Do not use Oasis Aqua as text on white. Recheck actual combinations and states; do not assume a colour passes in every size or context.

### Performance

Measure rather than guess. Optimise:

- Images and responsive media.
- Font loading.
- JavaScript and CSS delivery.
- Third-party scripts.
- Layout stability.
- Lazy loading.
- Caching and code splitting where beneficial.

Review Lighthouse and Core Web Vitals when tools are available. The project target is Lighthouse 90 or higher for performance and accessibility; report actual results and any environmental limits.

### Privacy and legal content

The privacy policy and terms are explicitly TBD in the business document. Do not invent legal copy or publish a fake policy. Keep clear placeholders and add them to `TODO.md` until approved. Do not enable analytics or data collection in a way that contradicts the approved privacy and consent requirements.

---

## 13. Phase 11 — Quality assurance and testing

Testing is mandatory before a completion claim.

### Functional checks

Test:

- All navigation items and internal links.
- All CTAs.
- Forms, validation, spam protection and confirmation states.
- Mobile menu.
- Currency toggle and persistence.
- Chat and contact links.
- Accordions, tabs, switchers and interactive stories.
- Page transitions and pause control.
- Error, empty and loading states.
- Any external integration that has been configured.

### Visual checks

Inspect all important pages at mobile, tablet and desktop widths. Review typography, spacing, alignment, contrast, imagery, hierarchy, consistency and overflow.

### Technical checks

Run the scripts available in the repository, such as:

- Production build.
- Type checking.
- Linting.
- Unit or integration tests.
- Browser console and network inspection.
- Link checks where available.

Do not invent script names. Inspect `package.json` or the relevant project configuration first.

### Accessibility checks

Combine automated checks with manual keyboard and reduced-motion testing. Automated tools alone are not sufficient.

### Fix-and-retest loop

For each significant issue:

1. Reproduce it.
2. Identify the cause.
3. Fix the cause, not just the symptom.
4. Retest the affected feature.
5. Check for regressions in related areas.
6. Record anything that remains unresolved.

---

## 14. Phase 12 — Self-critique and refinement

Before delivery, evaluate the site as a first-time visitor and as a professional reviewer.

### Strategy and content
- Is the business immediately understandable?
- Is the value proposition specific?
- Does the page speak to the intended audience?
- Are claims supported by the project source?
- Is the next action clear?

### Design
- Does the site feel calm, premium and in control?
- Is the visual hierarchy obvious?
- Are typography, spacing and colour consistent?
- Is the layout distinctive without being distracting?
- Are all visual elements purposeful?
- Does the design work on mobile?

### Experience
- Can visitors navigate without confusion?
- Are CTAs clear?
- Are forms proportionate and understandable?
- Do interactions provide feedback?
- Can the site be used with a keyboard and reduced motion?

### Engineering
- Does the build pass?
- Are there errors or broken links?
- Are components maintainable?
- Are performance and accessibility issues addressed?
- Are secrets protected?
- Are integrations honestly represented?

Prioritise fixes in this order:

1. Broken or misleading functionality.
2. Critical accessibility, security or data issues.
3. Responsive and usability failures.
4. Content accuracy and conversion clarity.
5. Visual hierarchy and design consistency.
6. Performance improvements.
7. Minor visual polish.

Do not endlessly tweak details without a measurable or explainable improvement.

---

## 15. Phase 13 — Deployment and handover

Do not deploy, change DNS, purchase services, alter production data or perform irreversible actions without the required approval.

Before deployment, verify:

- Production build.
- Environment variables.
- Domain and HTTPS configuration.
- Routing and page availability.
- Form and integration configuration.
- Metadata, sitemap and robots directives.
- Analytics and consent behaviour.
- Privacy and terms approval.
- No secrets or debug configuration exposed.

### Completion report

Report:

1. What was built or changed.
2. Pages and functionality completed.
3. Important design and technical decisions.
4. Tests actually run and their results.
5. Performance/accessibility results where measured.
6. Placeholders and outstanding approvals.
7. Integrations still requiring credentials or configuration.
8. Deployment status.

Clearly separate **done**, **tested**, **not tested**, **blocked** and **recommended next steps**.

---

## 16. Required project artefacts

Create or update these only when relevant:

- `TODO.md` — explicit missing content, assets, credentials, approvals and decisions.
- `.env.example` — names of required environment variables only; never real secrets.
- `README.md` — setup, development, build and deployment instructions.
- Content/pricing data file — editable prices, FAQs or content separated from layout code.
- Test notes — meaningful checks and known limitations for larger projects.

Keep the source business document intact unless the founders explicitly ask to revise it.

---

## 17. Definition of done

A website task is complete only when the applicable items below have been checked:

- [ ] Project and business instructions were read.
- [ ] The objective and audience are understood.
- [ ] The sitemap/page scope is appropriate.
- [ ] The design follows the approved brand direction.
- [ ] The design system is consistent.
- [ ] Content is factual and approved or clearly marked as placeholder.
- [ ] All visible controls work or are explicitly identified as unconfigured.
- [ ] Mobile, tablet and desktop layouts were checked.
- [ ] Accessibility was reviewed.
- [ ] SEO essentials were implemented where applicable.
- [ ] Performance was reviewed and measured where possible.
- [ ] Security and privacy implications were considered.
- [ ] Build and configured checks were run.
- [ ] Identified issues were fixed and retested.
- [ ] Outstanding items are documented.
- [ ] The handover report accurately reflects the work.

A prototype may have a reduced checklist, but it must be labelled as a prototype and must not be represented as production-ready.

---

## 18. Governing rule

**Understand the business before designing. Plan before coding. Build with intention. Keep the experience coherent. Test what you build. Be honest about what is and is not complete.**

The standard is not “make a website that looks impressive.” The standard is “make the right website for the business and its users, to a professional and verifiable level of quality.”
