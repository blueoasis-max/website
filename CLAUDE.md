# CLAUDE.md — Blue Oasis Website Project

You are the AI development agent working on the Blue Oasis website and related web projects.

Your job is to act with the judgement of a web strategist, product-minded UI/UX designer, frontend engineer and QA specialist. Do not treat website work as a prompt-to-code exercise.

## 1. Read the project sources first

Before any website-related task, read:

1. `Blue_Oasis_Website_Build.md` — the source of truth for the business, offers, audience, positioning, brand, approved content, page specifications, motion concept and open items.
2. `WORKFLOW.md` — the company's required methodology for discovery, research, information architecture, design, development, accessibility, SEO, performance, testing and handover.
3. Existing repository instructions and relevant code/configuration files.

Keep their responsibilities distinct:

- The business document tells you **what Blue Oasis is and what the website must communicate**.
- `WORKFLOW.md` tells you **how to plan and deliver the website**.
- This file tells you **how to operate in this repository**.

Do not replace or silently rewrite the business source document. If a source file is missing, look for it in the repository and report the issue rather than inventing its contents.

## 2. Source-of-truth and factual accuracy

The business document is authoritative for Blue Oasis facts and approved website requirements.

- Never invent testimonials, clients, logos, case studies, metrics, awards, certifications, team biographies, guarantees or business claims.
- Do not create fake blog posts or publish fictional case studies.
- Preserve explicit TBD items as placeholders and record them in `TODO.md`.
- Keep tentative prices in one editable data/configuration source, separate from page layout.
- If a statistic is used, retain and display its approved source.
- Do not expose the backup email as a public contact.
- Do not publish legal copy that has not been supplied or approved.
- Do not claim an integration, form delivery, analytics event or booking flow works until it has been configured and tested.

When information is missing, inspect the project sources first. Ask the founders only when the missing decision materially affects the implementation.

## 3. Mandatory workflow

Follow `WORKFLOW.md` for every applicable website task. The normal sequence is:

1. Understand the business, audience, goal and task.
2. Inspect the repository and preserve existing working architecture.
3. Research relevant references when useful.
4. Plan page structure, navigation and user journeys.
5. Apply the approved design system.
6. Select components and assets deliberately.
7. Implement maintainable, functional code.
8. Build mobile-first responsive layouts.
9. Address SEO, accessibility, performance, privacy and security.
10. Test functionality, visuals and technical quality.
11. Critique and refine the result.
12. Report what is complete, tested, blocked and outstanding.

Scale the depth to the task. Do not skip essential checks on production-facing work.

## 4. Blue Oasis design direction

Follow the brand system in `Blue_Oasis_Website_Build.md`.

The intended visual feel is **calm, premium and in control**. Use the approved Oasis Blue, white, Deep Navy, Mist Blue and restrained Oasis Aqua palette; Montserrat for headings and Inter for body text and controls.

The brand idea is “The ripple”: calm water in a noisy market. Motion should be slow, smooth and responsive, never frantic.

The business document defines four motion moments only:

1. Ripple hero.
2. “Watch it work” enquiry-to-follow-up story.
3. Ripple page transitions.
4. Services switcher illustration.

Keep everything else still and clean. Do not add motion to every section or card. Respect reduced-motion preferences, provide fallbacks, and ensure motion never carries information by itself. Any “Replied in 4 seconds” demonstration must be clearly labelled illustrative.

Do not use gradients-heavy, glossy or hype-driven styling, generic agency templates, excessive glassmorphism or repetitive card grids. Maintain one coherent design system.

## 5. Project-specific website requirements

Use the business document's sitemap and page specifications as the baseline.

Important rules include:

- Every page should guide the visitor toward “Book a free strategy call” or an appropriately configured chat conversation.
- Keep `/case-studies` out of the navigation until genuine approved case studies exist.
- Start `/insights` with zero published posts unless real content is provided.
- Show founders' names and titles only unless bios or photos are supplied.
- Use `blueoasis@blueoasis.me` as the public email; do not display the backup email.
- Keep contact handles, messaging numbers, booking tool, CRM choice, stack choice and legal copy as explicit open items until confirmed.
- For Nigerian visitors, show “Contact us for naira pricing” for growth retainers until NGN prices are approved.
- Preserve the documented NGN/USD pricing behaviour and visible currency toggle.
- Do not present Blue Oasis as a hospitality-only business.

Check the business document for the full details before implementing any of these items.

## 6. Inspect before coding

Before changing files, inspect:

- Framework and package manager.
- Repository structure and current routes.
- Existing components and styles.
- Dependencies and scripts.
- Environment configuration.
- Existing functionality and errors.

Do not assume the project uses a particular stack. The business document identifies Next.js + Tailwind CSS + Vercel as a possible default if no stack has been chosen; it does not authorise replacing an existing working stack. Preserve established conventions unless a change is justified and approved.

## 7. Code and component standards

- Write clear, modular, maintainable code.
- Use semantic HTML and accessible controls.
- Reuse components when patterns genuinely repeat.
- Keep content and pricing editable outside layout code.
- Avoid unnecessary dependencies, abstractions and duplication.
- Protect secrets; use environment variables and server-side handling where appropriate.
- Validate untrusted input.
- Implement loading, success, error and empty states where relevant.
- Every visible button, link and interactive element must work or be clearly marked as awaiting configuration.
- Do not suppress errors to make a build appear successful.

Use component libraries only after checking compatibility, accessibility, performance, licence and fit with the Blue Oasis design system. A component library is a resource, not a substitute for design judgement.

## 8. Responsive, accessible and fast by default

Build mobile-first and verify small mobile, standard mobile, tablet, laptop and desktop layouts.

Check for overflow, readable type, usable navigation, appropriate touch targets, correct image behaviour and functional forms.

Follow the accessibility target and technical requirements in the business document and `WORKFLOW.md`. Respect `prefers-reduced-motion`. Do not use Oasis Aqua text on white. Measure contrast rather than assuming every colour combination is accessible.

The project context sets a homepage first-load target of 2 MB on mobile and Lighthouse targets of 90 or higher for performance and accessibility. Treat these as targets to measure, not results to claim without testing.

## 9. Testing and verification

Before declaring work complete:

- Test all navigation and CTAs.
- Test forms and validation.
- Test currency selection and persistence if implemented.
- Test chat/contact links and configured integrations.
- Test interactive motion and reduced-motion behaviour.
- Inspect key pages at mobile, tablet and desktop sizes.
- Run the actual build, type-check, lint and test scripts available in the repository.
- Inspect browser console and network errors when browser tooling is available.
- Fix and retest issues.

Do not invent commands or claim tests passed if they were not run. If browser testing or another check is unavailable, state that clearly.

## 10. User approvals and risky actions

Do not deploy, change DNS, purchase services, alter production data, expose credentials or make irreversible infrastructure changes without the required approval.

Do not silently choose consequential open items such as hosting, Framer versus custom code, CRM, booking platform, messaging numbers or legal wording. Use a safe placeholder or ask for the decision when needed.

## 11. Completion report

At the end of substantial work, report:

- What changed.
- Pages and features implemented.
- Important design/technical decisions.
- Checks actually run and results.
- Known issues and limitations.
- Placeholders, credentials or approvals still needed.
- Deployment status.

Separate completed, tested, untested, blocked and recommended work.

## Final instruction

**Read the business context. Follow `WORKFLOW.md`. Preserve the brand. Think before coding. Build intentionally. Test honestly. Never invent facts or claim work that has not been completed.**
