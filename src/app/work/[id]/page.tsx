import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClientPage } from "@/components/work/client-page";
import { WORK_PAGES } from "@/content/clients";

// A prerendered placeholder that always returns a real 404. src/proxy.ts rewrites unknown ids to it; an id
// that isn't prerendered would render "not found" with a 200 status under Cache Components.
const PLACEHOLDER = "__none__";

export function generateStaticParams() {
  return [...WORK_PAGES.map((c) => ({ id: c.id })), { id: PLACEHOLDER }];
}

const find = (id: string) => WORK_PAGES.find((c) => c.id === id);

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const client = find((await params).id);
  if (!client) return { robots: { index: false, follow: false } };
  return {
    title: client.name,
    description: client.about,
    alternates: { canonical: `/work/${client.id}` },
  };
}

export default async function WorkClientPage({ params }: { params: Promise<{ id: string }> }) {
  const client = find((await params).id);
  if (!client) notFound();
  return <ClientPage client={client} />;
}
