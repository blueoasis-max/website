import type { Metadata } from "next";
import { CalculatorSection } from "@/components/calculator/calculator-section";
import { HomeHero } from "@/components/hero/home-hero";
import { OffersSection } from "@/components/home/offers-section";
import { ProblemSection } from "@/components/home/problem-section";
import { FinalCta, ProofSection } from "@/components/home/proof-and-cta";
import { ValuesSection } from "@/components/home/values-section";
import { WhoSection } from "@/components/home/who-section";
import { WhySection } from "@/components/home/why-section";
import { OrganizationLd } from "@/components/seo/organization-ld";
import { WatchItWork } from "@/components/watch-it-work/watch-it-work";
import { HERO_IMAGE_SETS } from "@/content/hero-images";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main id="main">
      <OrganizationLd />
      <HomeHero images={HERO_IMAGE_SETS} variant="combined" />
      <ProblemSection />
      <CalculatorSection source="home-calculator" />
      <WatchItWork />
      <OffersSection />
      <WhySection />
      <ValuesSection />
      <WhoSection />
      <ProofSection />
      <FinalCta source="home-final" />
    </main>
  );
}
