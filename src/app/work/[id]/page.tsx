import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClientPage } from "@/components/work/client-page";
import { SHOWN_CLIENTS, WORK_IN_NAV } from "@/content/clients";

// Cache Components needs at least one param; the placeholder renders a 404 until a client is shown.
const PLACEHOLDER = "__none__";

export function generateStaticParams() {
  return SHOWN_CLIENTS.length ? SHOWN_CLIENTS.map((c) => ({ id: c.id })) : [{ id: PLACEHOLDER }];
}

const find = (id: string) => SHOWN_CLIENTS.find((c) => c.id === id);

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const client = find((await params).id);
  if (!client) return { robots: { index: false, follow: false } };
  return {
    title: client.name,
    description: client.about,
    alternates: { canonical: `/work/${client.id}` },
    robots: WORK_IN_NAV ? undefined : { index: false, follow: false },
  };
}

export default async function WorkClientPage({ params }: { params: Promise<{ id: string }> }) {
  const client = find((await params).id);
  if (!client) notFound();
  return <ClientPage client={client} />;
}
