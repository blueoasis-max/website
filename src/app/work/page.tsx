import type { Metadata } from "next";
import { WorkView } from "@/components/work/work-view";
import { CLIENTS, PROJECTS, WORK_COPY } from "@/content/clients";

// Replaces /case-studies (which redirects here).
export const metadata: Metadata = {
  title: WORK_COPY.title,
  description: WORK_COPY.intro,
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return <WorkView clients={CLIENTS} projects={PROJECTS} />;
}
