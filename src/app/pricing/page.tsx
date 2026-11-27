import type { Metadata } from "next";
import { PageInProgress } from "@/components/site/page-in-progress";

export const metadata: Metadata = {
  title: "Pricing",
  robots: { index: false, follow: true },
};

export default function PricingPage() {
  return (
    <PageInProgress title="Start where you are. Scale as you grow.">
      <p>
        Our pricing page is being built. To find the right package for your business, email{" "}
        <a href="mailto:blueoasis@blueoasis.me" className="font-semibold text-primary underline underline-offset-4">
          blueoasis@blueoasis.me
        </a>{" "}
        to arrange a free strategy call.
      </p>
    </PageInProgress>
  );
}
