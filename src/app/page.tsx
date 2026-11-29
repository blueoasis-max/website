import type { Metadata } from "next";
import { HomeHero } from "@/components/hero/home-hero";
import { AskBand } from "@/components/home/ask-band";
import { OffersSection } from "@/components/home/offers-section";
import { ProblemSection } from "@/components/home/problem-section";
import { ProofSection } from "@/components/home/proof-and-cta";
import { ValuesSection } from "@/components/home/values-section";
import { WhoSection } from "@/components/home/who-section";
import { WhySection } from "@/components/home/why-section";
import { OrganizationLd } from "@/components/seo/organization-ld";
import { WatchItWork } from "@/components/watch-it-work/watch-it-work";
import { LogoLoop } from "@/components/work/logo-loop";
import { SHOWN_CLIENTS } from "@/content/clients";
import { HERO_IMAGE_SETS } from "@/content/hero-images";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main id="main">
      <OrganizationLd />
      <HomeHero images={HERO_IMAGE_SETS} />
      {/* "Brands our team has worked with": renders nothing until a client is shown (clients.json). */}
      <LogoLoop clients={SHOWN_CLIENTS} />
      <AskBand />
      <ProblemSection />
      <WatchItWork />
      <OffersSection />
      <WhySection />
      <ValuesSection />
      <WhoSection />
      <ProofSection />
    </main>
  );
}
