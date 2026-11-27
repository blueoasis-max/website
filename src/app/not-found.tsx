import type { Metadata } from "next";
import { PageInProgress } from "@/components/site/page-in-progress";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <PageInProgress eyebrow="404" title="We couldn't find that page.">
      <p>The link may be out of date, or the page may have moved.</p>
    </PageInProgress>
  );
}
