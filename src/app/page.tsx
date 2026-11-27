import { HomeHero } from "@/components/hero/home-hero";
import { SiteHeader } from "@/components/site/site-header";
import { HERO_IMAGE_SETS } from "@/content/hero-images";

export default function Home() {
  return (
    <>
      <SiteHeader tone="onDark" />
      <main id="main">
        <HomeHero images={HERO_IMAGE_SETS} variant="combined" />
      </main>
    </>
  );
}
