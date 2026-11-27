import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { HERO_IMAGE_SETS } from "@/content/hero-images";
import { HeroLab } from "./hero-lab";

export const metadata: Metadata = {
  title: "Hero lab",
  robots: { index: false, follow: false },
};

export default function HeroLabPage() {
  return (
    <>
      <SiteHeader tone="onDark" />
      <main id="main">
        <HeroLab images={HERO_IMAGE_SETS} />
      </main>
    </>
  );
}
