import { HomeHero } from "@/components/hero/home-hero";
import { HERO_IMAGE_SETS } from "@/content/hero-images";

export default function Home() {
  return (
    <main id="main">
      <HomeHero images={HERO_IMAGE_SETS} variant="combined" />
    </main>
  );
}
