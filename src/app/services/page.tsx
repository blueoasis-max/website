import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { GrowthCheckPrompt } from "@/components/ask-oasis/growth-check-prompt";
import { BookCallButton } from "@/components/booking/book-call-button";
import { RevealList } from "@/components/motion/reveal-list";
import { ServicesSwitcher } from "@/components/services/services-switcher";
import { Container, Eyebrow, Heading, Lead, Section } from "@/components/ui/layout";
import { TextLink } from "@/components/ui/text-link";
import { AUTOMATION_CHANNELS, AUTOMATION_FIT } from "@/content/offers";
import { SERVICES_PAGE as copy } from "@/content/pages";
import { CUSTOM, findService, GETTING_STARTED, PRICING } from "@/content/pricing";
import { toneClass, toneFor } from "@/lib/tones";

export const metadata: Metadata = {
  title: "Services",
  description: copy.metaDescription,
  alternates: { canonical: "/services" },
};

const automation = findService("automation");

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
          <Lead className="mt-6 max-w-2xl">{PRICING.intro}</Lead>
          <p className="mt-4 max-w-2xl text-muted">
            For businesses across industries, including {PRICING.industries.map((i) => i.toLowerCase()).join(", ").replace(/, ([^,]*)$/, " and $1")}.
          </p>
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

      {/* The six services (motion moment 4) */}
      <Section tone="alt" id="services" labelledBy="services-list-title" className="scroll-mt-20">
        <Heading id="services-list-title">{copy.servicesHeading}</Heading>
        <p className="mt-3 text-muted">{copy.switcherHint}</p>
        <div className="mt-10">
          <ServicesSwitcher />
        </div>
        <p className="mt-10 text-sm text-muted">All prices are in US dollars. {PRICING.disclaimer}</p>
      </Section>

      {/* AI automation: how it works (motion moment 7) */}
      {automation?.howItWorks ? (
        <Section id="how-automation-works" labelledBy="automation-title" className="scroll-mt-20">
          <Eyebrow>{copy.automationEyebrow}</Eyebrow>
          <Heading id="automation-title" className="mt-4">
            {copy.automationHeading}
          </Heading>
          <Lead className="mt-5 max-w-2xl">{automation.outcome}</Lead>

          {/* Each step's bar draws in turn, then its text rises in. */}
          <RevealList className="mt-10 grid gap-6 md:grid-cols-3 md:gap-0" threshold={0.4}>
            {automation.howItWorks.map((s, i) => (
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
              {Object.values(AUTOMATION_CHANNELS).map((c) => (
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
            <p className="mt-6 max-w-2xl text-muted">{AUTOMATION_FIT}</p>
            <p className="mt-6">
              <TextLink href="/pricing#automation">{copy.seePackages}</TextLink>
            </p>
          </div>
        </Section>
      ) : null}

      {/* Custom projects */}
      <Section tone="alt" id="custom-projects" labelledBy="custom-title" className="scroll-mt-20">
        <Heading id="custom-title">{copy.customHeading}</Heading>
        <Lead className="mt-5 max-w-2xl">{CUSTOM.outcome}</Lead>
        <ul className="mt-8 flex flex-wrap gap-2">
          {CUSTOM.examples.map((e) => (
            <li key={e} className="rounded-full border border-line bg-surface px-3 py-1 text-sm">
              {e}
            </li>
          ))}
        </ul>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CUSTOM.steps.map((s, i) => (
            <li key={s.title} className="rounded-brand border border-line bg-surface p-5">
              <span className="grid size-9 place-items-center rounded-full border-2 border-btn font-heading font-bold text-heading">{i + 1}</span>
              <h3 className="mt-4 font-heading text-lg font-semibold text-heading">{s.title}</h3>
              <p className="mt-2">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <BookCallButton source="services-custom" packageName={CUSTOM.name}>
            Book a call to get started
          </BookCallButton>
          <p className="text-muted">{CUSTOM.quoteNote}</p>
        </div>
      </Section>

      {/* Getting started */}
      <Section id="getting-started" labelledBy="getting-started-title" className="scroll-mt-20">
        <Heading id="getting-started-title">{copy.gettingStartedHeading}</Heading>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GETTING_STARTED.map((s, i) => (
            <li key={s.title} className="rounded-brand border border-line bg-surface p-5">
              <span className="grid size-9 place-items-center rounded-full border-2 border-btn font-heading font-bold text-heading">{i + 1}</span>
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
