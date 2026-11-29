import type { Metadata } from "next";
import { WorkView } from "@/components/work/work-view";
import { SHOWN_CLIENTS, WORK_COPY, WORK_IN_NAV } from "@/content/clients";

// Replaces /case-studies. Out of the navigation, sitemap and search until at least three clients are shown.
export const metadata: Metadata = {
  title: WORK_COPY.title,
  description: WORK_COPY.intro,
  alternates: { canonical: "/work" },
  robots: WORK_IN_NAV ? undefined : { index: false, follow: false },
};

export default function WorkPage() {
  return <WorkView clients={SHOWN_CLIENTS} />;
}
