import type { Metadata } from "next";
import { PageInProgress } from "@/components/site/page-in-progress";
import { CONTACT } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms",
  robots: { index: false, follow: false },
};

// [[TBD: legal text]] — do not publish terms until the founders supply or approve them.
export default function TermsPage() {
  return (
    <PageInProgress eyebrow="Awaiting approved text" title="Terms">
      <p>
        Our terms are being prepared. For any question about working with us, email{" "}
        <a href={`mailto:${CONTACT.email}`} className="font-semibold text-link underline underline-offset-4">
          {CONTACT.email}
        </a>
        .
      </p>
    </PageInProgress>
  );
}
