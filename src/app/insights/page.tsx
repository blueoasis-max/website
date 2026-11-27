import type { Metadata } from "next";
import { PageInProgress } from "@/components/site/page-in-progress";

export const metadata: Metadata = {
  title: "Insights",
  robots: { index: false, follow: true },
};

export default function InsightsPage() {
  return (
    <PageInProgress eyebrow="Insights" title="Making AI and data practical for small businesses.">
      <p>No articles have been published yet.</p>
    </PageInProgress>
  );
}
