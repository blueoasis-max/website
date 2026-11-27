import type { Metadata } from "next";
import { HERO_IMAGE_SETS } from "@/content/hero-images";
import { HeroLab } from "./hero-lab";

export const metadata: Metadata = {
  title: "Hero lab",
  robots: { index: false, follow: false },
};

export default function HeroLabPage() {
  return (
    <main id="main">
      <HeroLab images={HERO_IMAGE_SETS} />
    </main>
  );
}
