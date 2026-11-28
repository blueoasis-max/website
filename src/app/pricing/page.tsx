import type { Metadata } from "next";
import { AskBar } from "@/components/ask-oasis/ask-bar";
import { FinalCta } from "@/components/home/proof-and-cta";
import { AiPackages } from "@/components/pricing/ai-packages";
import { CurrencyToggle } from "@/components/pricing/currency-toggle";
import { FaqList } from "@/components/pricing/faq-list";
import { QuestionChips } from "@/components/pricing/question-link";
import { RateCard } from "@/components/pricing/rate-card";
import { RetainerTiers } from "@/components/pricing/retainer-tiers";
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
          <div className="mt-8 flex flex-col gap-6 border-t border-line pt-8 lg:flex-row lg:items-center lg:justify-between">
            <CurrencyToggle />
            <p className="text-sm text-muted">{PRICING.disclaimer}</p>
          </div>
          <AskBar
            tone="page"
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

      <div className="border-y border-line bg-alt">
        <Container className="flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:gap-6">
          <p className="font-heading text-lg font-semibold text-heading">{PRICING.foundingOffer.headline}</p>
          <p className="text-muted">{PRICING.foundingOffer.detail}</p>
        </Container>
      </div>

      <Section labelledBy="ai-title" id="ai-follow-up">
        <Heading id="ai-title">{copy.aiHeading}</Heading>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed">{copy.aiIntro}</p>
        <div className="mt-10">
          <AiPackages />
        </div>
        <div className="mt-10">
          <RateCard />
        </div>
      </Section>

      <Section tone="alt" labelledBy="retainers-title" id="growth-retainers">
        <Heading id="retainers-title">{copy.retainersHeading}</Heading>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed">{copy.retainersIntro}</p>
        <div className="mt-10">
          <RetainerTiers />
        </div>
      </Section>

      <Section labelledBy="addons-title">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:items-start">
          <div>
            <Heading id="addons-title">{copy.addOnsHeading}</Heading>
            <p className="mt-3 text-lg leading-relaxed">{copy.addOnsIntro}</p>
            <p className="mt-2 font-semibold text-heading">{PRICING.addOns.note}</p>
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

      <Section tone="alt" labelledBy="faq-title" id="faq">
        <Heading id="faq-title" size="md">
          {copy.faqHeading}
        </Heading>
        <div className="mt-8">
          <FaqList />
        </div>
        <p className="mt-6 text-sm text-muted">{PRICING.disclaimer}</p>
      </Section>

      <FinalCta source="pricing-final" />
    </main>
  );
}
