import { ArrowUpRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AskBar } from "@/components/ask-oasis/ask-bar";
import { p7Font } from "@/components/pricing/p7-font";
import { FaqList } from "@/components/pricing/faq-list";
import { HowWeWork, PriceSummary } from "@/components/pricing/price-summary";
import { QuestionChips } from "@/components/pricing/question-link";
import { ServicePackages } from "@/components/pricing/service-packages";
import { Container, Eyebrow, Heading, Lead, Section } from "@/components/ui/layout";
import { GROWTH_CHECK_CHIP } from "@/content/ask-oasis";
import { PRICING_FAQS } from "@/content/faqs";
import { PRICING_PAGE as copy } from "@/content/pages";
import { PRICING } from "@/content/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description: copy.metaDescription,
  alternates: { canonical: "/pricing" },
};

const ASK_CHIPS = copy.questionChips.flatMap((id) => {
  const faq = PRICING_FAQS.find((f) => f.id === id);
  return faq ? [{ label: faq.question, question: faq.question }] : [];
});

export default function PricingPage() {
  return (
    <main id="main">
      <section aria-labelledby="pricing-title" className="bg-bg pt-16 pb-12 sm:pt-24">
        <Container>
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h1
            id="pricing-title"
            className="mt-4 max-w-[20ch] text-balance font-heading text-[2rem] leading-[1.1] font-bold text-heading sm:text-5xl lg:text-[3.5rem]"
          >
            {copy.title}
          </h1>
          <Lead className="mt-6 max-w-2xl">{copy.intro}</Lead>
          <p className="mt-8 border-t border-line pt-8 text-sm text-muted">
            All prices are in US dollars. {PRICING.disclaimer}
          </p>
          <AskBar
            source="pricing"
            chips={[...ASK_CHIPS, GROWTH_CHECK_CHIP]}
            className="mt-8 max-w-3xl"
            fallback={
              <div className="mt-8">
                <p className="text-sm font-semibold text-muted">Common questions</p>
                <QuestionChips ids={[...copy.questionChips]} className="mt-3" />
              </div>
            }
          />
        </Container>
      </section>

      {/* The founders' "price component.md" (Pricing 7): a centred badge, heading and intro, the switcher,
          then "Not sure which plan is right?" underneath. */}
      <Section tone="alt" labelledBy="packages-title" id="packages" className={`scroll-mt-20 ${p7Font.variable}`}>
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="inline-flex w-fit items-center rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold tracking-wide text-heading">
            {copy.packagesBadge}
          </span>
          <h2 id="packages-title" className="bo-p7-display text-4xl font-bold tracking-tight text-balance text-heading sm:text-5xl">
            {copy.packagesHeading}
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed">{copy.packagesIntro}</p>
        </div>
        <div className="mt-10">
          <ServicePackages />
        </div>
        <div className="mt-12 flex flex-col items-center gap-2 text-center">
          <p>{copy.packagesHelp}</p>
          <Link
            href="/contact"
            data-cta="pricing-talk-to-team"
            className="inline-flex min-h-11 items-center gap-1 font-semibold text-link underline-offset-4 hover:underline"
          >
            {copy.packagesHelpLink}
            <ArrowUpRightIcon aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </Section>

      <Section labelledBy="summary-title" id="summary">
        <Heading id="summary-title" size="md">
          {copy.summaryHeading}
        </Heading>
        <div className="mt-8">
          <PriceSummary captionId="summary-title" />
        </div>
      </Section>

      <Section tone="alt" labelledBy="how-title" id="how-we-work">
        <Heading id="how-title" size="md">
          {copy.howWeWorkHeading}
        </Heading>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed">{copy.howWeWorkIntro}</p>
        <div className="mt-10">
          <HowWeWork />
        </div>
      </Section>

      <Section labelledBy="faq-title" id="faq">
        <Heading id="faq-title" size="md">
          {copy.faqHeading}
        </Heading>
        <div className="mt-8">
          <FaqList />
        </div>
        <p className="mt-6 text-sm text-muted">{PRICING.disclaimer}</p>
      </Section>
    </main>
  );
}
