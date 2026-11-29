import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClientPage } from "@/components/work/client-page";
import { ALL_CLIENTS } from "@/content/clients";

// Private preview of each client's page (see ../page.tsx).
export function generateStaticParams() {
  return ALL_CLIENTS.map((c) => ({ id: c.id }));
}

export const metadata: Metadata = {
  title: "Client preview",
  robots: { index: false, follow: false },
};

export default async function ClientPreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const client = ALL_CLIENTS.find((c) => c.id === id);
  if (!client) notFound();
  return <ClientPage client={client} preview />;
}
