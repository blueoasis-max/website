import type { Metadata } from "next";
import { PageInProgress } from "@/components/site/page-in-progress";

export const metadata: Metadata = {
  title: "About",
  robots: { index: false, follow: true },
};

export default function AboutPage() {
  return (
    <PageInProgress title="Growth architects, not content managers.">
      <p>
        Blue Oasis is a Lagos-based strategic digital growth firm. We combine data-driven marketing, AI and automation
        with premium visual storytelling, and we measure success in leads and revenue, not likes.
      </p>
      <p>The full About page is being built.</p>
    </PageInProgress>
  );
}
