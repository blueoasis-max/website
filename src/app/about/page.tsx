import type { Metadata } from "next";
import { FinalCta } from "@/components/home/proof-and-cta";
import { ValuesSection } from "@/components/home/values-section";
import { Container, Eyebrow, Heading, Lead, Section } from "@/components/ui/layout";
import { ABOUT_PAGE as copy } from "@/content/about";
import { AUDIENCE, COMPANY, FOUNDERS } from "@/content/company";

export const metadata: Metadata = {
  title: "About",
  description: copy.metaDescription,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main id="main">
      <section aria-labelledby="about-title" className="bg-bg pt-16 pb-16 sm:pt-24 sm:pb-20">
        <Container>
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h1
            id="about-title"
            className="mt-4 max-w-[20ch] text-balance font-heading text-[2rem] leading-[1.1] font-bold text-heading sm:text-5xl lg:text-[3.5rem]"
          >
            {copy.title}
          </h1>
          <Lead className="mt-6 max-w-3xl">{COMPANY.whatWeAre}</Lead>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed">{COMPANY.valueProposition}</p>
          <p className="mt-6 font-heading text-sm font-medium uppercase tracking-[0.2em] text-muted">{COMPANY.tagline}</p>
        </Container>
      </section>

      <Section tone="alt" labelledBy="mission-title">
        <h2 id="mission-title" className="sr-only">
          Mission and vision
        </h2>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {[
            { label: copy.missionLabel, text: COMPANY.mission },
            { label: copy.visionLabel, text: COMPANY.vision },
          ].map((item) => (
            <figure key={item.label} className="border-l-4 border-btn pl-6 sm:pl-8">
              <figcaption className="font-heading text-xs font-medium uppercase tracking-[0.2em] text-muted">
                {item.label}
              </figcaption>
              <p className="mt-4 font-heading text-xl leading-snug font-semibold text-heading sm:text-2xl">{item.text}</p>
            </figure>
          ))}
        </div>
      </Section>

      <ValuesSection />

      <Section labelledBy="reach-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <Heading id="reach-title">{copy.reachHeading}</Heading>
            <p className="mt-5 text-lg leading-relaxed">{copy.reachBody}</p>
            <p className="mt-4 text-lg leading-relaxed text-muted">{COMPANY.experience}.</p>
          </div>
          <ul className="space-y-3 self-center rounded-brand border border-line bg-surface p-6 sm:p-8">
            {AUDIENCE.international.map((line) => (
              <li key={line} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-heading" />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="alt" labelledBy="founders-title">
        <Heading id="founders-title">{copy.foundersHeading}</Heading>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:max-w-3xl">
          {FOUNDERS.map((f) => (
            <li key={f.name} className="rounded-brand border border-line bg-surface p-6">
              <p className="font-heading text-xl font-semibold text-heading">{f.name}</p>
              <p className="mt-1 text-muted">{f.title}</p>
            </li>
          ))}
        </ul>
      </Section>

      <FinalCta source="about-final" />
    </main>
  );
}
