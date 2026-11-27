import type { Metadata } from "next";
import { PageInProgress } from "@/components/site/page-in-progress";
import { CONTACT } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  robots: { index: false, follow: false },
};

// [[TBD: legal text]] — do not publish a policy until the founders supply or approve one.
export default function PrivacyPage() {
  return (
    <PageInProgress eyebrow="Awaiting approved text" title="Privacy policy">
      <p>
        Our privacy policy is being prepared. If you have a question about how we handle your information, email{" "}
        <a href={`mailto:${CONTACT.email}`} className="font-semibold text-link underline underline-offset-4">
          {CONTACT.email}
        </a>
        .
      </p>
    </PageInProgress>
  );
}
