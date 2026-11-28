import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { GrowthCheckPrompt } from "@/components/ask-oasis/growth-check-prompt";
import { RevealList } from "@/components/motion/reveal-list";
import { AiPackages } from "@/components/pricing/ai-packages";
import { PackageSummary, RETAINER_SUMMARY } from "@/components/services/package-summary";
import { ServicesSwitcher } from "@/components/services/services-switcher";
import { Container, Eyebrow, Heading, Lead, Section } from "@/components/ui/layout";
import { TextLink } from "@/components/ui/text-link";
import { AI_FOLLOW_UP, GROWTH_RETAINERS, ONBOARDING_STEPS } from "@/content/offers";
import { SERVICES_PAGE as copy } from "@/content/pages";
import { toneClass, toneFor } from "@/lib/tones";
import { PRICING } from "@/content/pricing";

export const metadata: Metadata = {
  title: "Services",
  description: copy.metaDescription,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main id="main">
      <section aria-labelledby="services-title" className="bg-bg pt-16 pb-12 sm:pt-24">
        <Container>
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h1
            id="services-title"
            className="mt-4 max-w-[22ch] text-balance font-heading text-[2rem] leading-[1.1] font-bold text-heading sm:text-5xl lg:text-[3.5rem]"
          >
            {copy.title}
          </h1>
          <Lead className="mt-6 max-w-2xl">{copy.intro}</Lead>
          <nav aria-label="On this page" className="mt-8 border-t border-line pt-6">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {copy.jumpLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="font-semibold text-link underline decoration-1 underline-offset-4 hover:decoration-2">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>

      {/* AI follow-up */}
      <Section tone="alt" id="ai-follow-up" labelledBy="ai-title" className="scroll-mt-20">
        <Eyebrow>{AI_FOLLOW_UP.name}</Eyebrow>
        <Heading id="ai-title" className="mt-4">
          {AI_FOLLOW_UP.headline}
        </Heading>
        <Lead className="mt-5 max-w-2xl">{AI_FOLLOW_UP.summary}</Lead>

        {/* How it works: each step's bar draws in turn, then its text rises in. */}
        <RevealList className="mt-10 grid gap-6 md:grid-cols-3 md:gap-0" threshold={0.4}>
          {AI_FOLLOW_UP.howItWorks.map((s, i) => (
            <li key={s.step} className={`${toneClass(toneFor(undefined, i + 1))} relative pt-5 md:pr-6`} style={{ "--i": i } as CSSProperties}>
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-line" />
              <span aria-hidden="true" className="bo-step-bar bo-grad-fill absolute inset-x-0 top-0 h-1 rounded-full" />
              <span aria-hidden="true" className="bo-step-dot bo-grad-fill absolute top-[-4px] left-0 size-3 rounded-full" />
              <div className="bo-step-body">
                <p className="font-heading text-sm font-semibold text-muted">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-heading text-xl font-semibold text-heading">{s.step}</h3>
                <p className="mt-2 text-lg leading-relaxed">{s.body}</p>
              </div>
            </li>
          ))}
        </RevealList>

        <div className="mt-12">
          <Heading as="h3" size="md">
            {copy.channelsHeading}
          </Heading>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {Object.values(AI_FOLLOW_UP.channels).map((c) => (
              <div key={c.market} className="rounded-brand border border-line bg-surface p-6">
                <h4 className="font-heading text-lg font-semibold text-heading">{c.market}</h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {c.list.map((ch) => (
                    <li key={ch} className="rounded-full border border-line px-3 py-1 text-sm">
                      {ch}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-muted">{c.fees}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-muted">{AI_FOLLOW_UP.firstFit}</p>
        </div>
      </Section>

      <Section labelledBy="ai-packages-title">
        <div>
          <AiPackages
            source="services-ai-package"
            header={{ id: "ai-packages-title", badge: copy.packagesBadge, title: copy.packagesHeading, intro: copy.packagesNote }}
          />
        </div>
        <p className="mt-8 text-center">
          <TextLink href="/pricing#ai-follow-up">{copy.comparePricing}</TextLink>
          <span className="ml-3 text-sm text-muted">{PRICING.disclaimer}</span>
        </p>
      </Section>

      {/* Growth retainers */}
      {/* Named by its label and heading together: the heading repeats the page title. */}
      <Section tone="alt" id="growth-retainers" labelledBy="retainers-eyebrow retainers-title" className="scroll-mt-20">
        <Eyebrow id="retainers-eyebrow">{GROWTH_RETAINERS.name}</Eyebrow>
        <Heading id="retainers-title" className="mt-4">
          {GROWTH_RETAINERS.headline}
        </Heading>
        <Lead className="mt-5 max-w-2xl">{GROWTH_RETAINERS.summary}</Lead>
        <p className="mt-3 text-muted">{copy.switcherHint}</p>
        <div className="mt-10">
          <ServicesSwitcher />
        </div>

        <div className="mt-16">
          <Heading as="h3" size="md">
            {copy.tiersHeading}
          </Heading>
          <div className="mt-6">
            <PackageSummary items={RETAINER_SUMMARY} source="services-retainer" headingLevel={4} />
          </div>
          <p className="mt-6">
            <TextLink href="/pricing#growth-retainers">{copy.comparePricing}</TextLink>
          </p>
        </div>
      </Section>

      <Section id="add-ons" labelledBy="addons-title" className="scroll-mt-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:items-start">
          <div>
            <Heading id="addons-title">{copy.addOnsHeading}</Heading>
            <p className="mt-3 text-lg">{copy.addOnsIntro}</p>
          </div>
          <ul className="flex flex-wrap gap-3">
            {PRICING.addOns.items.map((a) => (
              <li key={a} className="rounded-brand border border-line bg-surface px-4 py-3">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="alt" id="onboarding" labelledBy="onboarding-title" className="scroll-mt-20">
        <Heading id="onboarding-title">{copy.onboardingHeading}</Heading>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {ONBOARDING_STEPS.map((s, i) => (
            <li key={s.title} className="rounded-brand border border-line bg-surface p-5">
              <span className="grid size-9 place-items-center rounded-full border-2 border-btn font-heading font-bold text-heading">
                {i + 1}
              </span>
              <h3 className="mt-4 font-heading text-lg font-semibold text-heading">{s.title}</h3>
              <p className="mt-2">{s.body}</p>
            </li>
          ))}
        </ol>
        <GrowthCheckPrompt className="mt-10" />
      </Section>

    </main>
  );
}
