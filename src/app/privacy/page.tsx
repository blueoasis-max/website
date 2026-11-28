import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/legal-document";
import { readLegalDoc } from "@/lib/legal-doc";

// Rendered from legal/privacy-policy.md at build time. Every [[TBD]] stays visible, and the
// page stays out of search results until a lawyer has completed them.
const doc = readLegalDoc("privacy-policy.md");

export const metadata: Metadata = {
  title: doc.title,
  description: "What personal information Blue Oasis collects through blueoasis.me, why, who we share it with, and your choices.",
  alternates: { canonical: "/privacy" },
  ...(doc.hasTbd ? { robots: { index: false, follow: true } } : {}),
};

export default function Page() {
  return <LegalDocument doc={doc} source="privacy-page" />;
}
