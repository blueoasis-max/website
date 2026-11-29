import type { Metadata } from "next";
import { WorkView } from "@/components/work/work-view";
import { ALL_CLIENTS } from "@/content/clients";

// Private preview for the founders: every client, including hidden ones. Not linked anywhere, kept out of
// search (noindex here, /lab/ disallowed in robots.txt, not in the sitemap).
export const metadata: Metadata = {
  title: "Clients preview",
  robots: { index: false, follow: false },
};

export default function ClientsPreviewPage() {
  return <WorkView clients={ALL_CLIENTS} preview />;
}
