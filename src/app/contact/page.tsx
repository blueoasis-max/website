import type { Metadata } from "next";
import { PageInProgress } from "@/components/site/page-in-progress";

export const metadata: Metadata = {
  title: "Book a free strategy call",
  robots: { index: false, follow: true },
};

export default function ContactPage() {
  return (
    <PageInProgress title="Let's talk growth.">
      <p>
        Online booking for your free strategy call is being set up. Until it is ready, email us at{" "}
        <a href="mailto:blueoasis@blueoasis.me" className="font-semibold text-primary underline underline-offset-4">
          blueoasis@blueoasis.me
        </a>{" "}
        and we&apos;ll arrange a time.
      </p>
    </PageInProgress>
  );
}
