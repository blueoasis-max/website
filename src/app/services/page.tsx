import type { Metadata } from "next";
import { PageInProgress } from "@/components/site/page-in-progress";

export const metadata: Metadata = {
  title: "Services",
  robots: { index: false, follow: true },
};

export default function ServicesPage() {
  return (
    <PageInProgress title="Strategy, content, ads and systems — working as one.">
      <p>
        We offer AI follow-up that replies to every enquiry instantly, and growth retainers that run your strategy,
        content, ads and funnels as one system.
      </p>
      <p>The full Services page is being built.</p>
    </PageInProgress>
  );
}
