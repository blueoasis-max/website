import type { Metadata } from "next";
import { AskBar } from "@/components/ask-oasis/ask-bar";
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

      <Section tone="alt" labelledBy="packages-title" id="packages" className="scroll-mt-20">
        <Heading id="packages-title">{copy.packagesHeading}</Heading>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed">{copy.packagesIntro}</p>
        <div className="mt-10">
          <ServicePackages />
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
