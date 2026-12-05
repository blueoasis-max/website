import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { BookCallButton } from "@/components/booking/book-call-button";
import { RevealList } from "@/components/motion/reveal-list";
import { FollowUpSequence } from "@/components/services/follow-up-sequence";
import { ServicesSwitcher } from "@/components/services/services-switcher";
import { Container, Eyebrow, Heading, Lead, Section } from "@/components/ui/layout";
import { TextLink } from "@/components/ui/text-link";
import { FOLLOW_UP } from "@/content/follow-up";
import { AUTOMATION_CHANNELS, AUTOMATION_FIT } from "@/content/offers";
import { SERVICES_PAGE as copy } from "@/content/pages";
import { CUSTOM, GETTING_STARTED, PRICING } from "@/content/pricing";
import { SERVICE_PAGES, serviceFor } from "@/content/service-pages";
import { toneClass, toneFor } from "@/lib/tones";

export const metadata: Metadata = {
  title: "Digital marketing services for small businesses",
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
        <nav aria-labelledby="service-pages-title" className="mt-12 border-t border-line pt-8">
          <h3 id="service-pages-title" className="font-heading text-lg font-semibold text-heading">
            Explore each service
          </h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_PAGES.map((p) => (
              <li key={p.slug}>
                <TextLink href={`/services/${p.slug}`}>{serviceFor(p).name}</TextLink>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-10 text-sm text-muted">All prices are in US dollars. {PRICING.disclaimer}</p>
      </Section>

      {/* AI-powered lead follow-up (motion moment 7) */}
      <Section id="lead-follow-up" labelledBy="follow-up-title" className="scroll-mt-20">
        <div className="max-w-3xl">
          <Eyebrow>{FOLLOW_UP.eyebrow}</Eyebrow>
          <Heading id="follow-up-title" className="mt-4">
            {FOLLOW_UP.heading}
          </Heading>
          <div className="mt-6 space-y-3 text-lg leading-relaxed sm:text-xl">
            {FOLLOW_UP.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-6 text-lg leading-relaxed font-semibold text-heading">{FOLLOW_UP.bridge}</p>
        </div>

        <div className="mt-10">
          <FollowUpSequence />
        </div>

        <div className="mt-12 max-w-3xl space-y-4 text-lg leading-relaxed">
          <p>{FOLLOW_UP.closing}</p>
          <p className="bo-tone-4 font-heading text-xl font-bold sm:text-2xl">
            <span className="bo-grad-text">{FOLLOW_UP.goal}</span>
          </p>
          <p>{FOLLOW_UP.system}</p>
        </div>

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

      {/* Custom projects */}
      <Section tone="alt" id="custom-projects" labelledBy="custom-title" className="scroll-mt-20">
        <Heading id="custom-title">{copy.customHeading}</Heading>
        <Lead className="mt-5 max-w-2xl">{CUSTOM.outcome}</Lead>
        <ul className="mt-8 flex flex-wrap gap-2">
          {CUSTOM.examples.map((e) => (
            <li key={e} className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm">
              {e}
            </li>
          ))}
        </ul>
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
        <RevealList className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" threshold={0.2}>
          {GETTING_STARTED.map((s, i) => (
            <li
              key={s.title}
              className={`bo-rv bo-grad-top ${toneClass(toneFor(undefined, i))} rounded-brand border border-line bg-surface p-6`}
              style={{ "--i": i } as CSSProperties}
            >
              <span aria-hidden="true" className="bo-grad-anim font-heading text-4xl leading-none font-bold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-heading text-xl font-bold">
                <span className="bo-grad-anim">{s.title}</span>
              </h3>
              <p className="mt-2 leading-relaxed">{s.body}</p>
            </li>
          ))}
        </RevealList>
        <p className="mt-10 max-w-2xl text-lg">{copy.notSure}</p>
      </Section>
    </main>
  );
}
