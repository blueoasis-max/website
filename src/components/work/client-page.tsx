import Link from "next/link";
import { BookCallButton } from "@/components/booking/book-call-button";
import { Container, Eyebrow } from "@/components/ui/layout";
import { WORK_COPY, type Client } from "@/content/clients";
import { ClientLogo } from "./client-logo";
import { ClientSnapshot } from "./client-snapshot";

/** A client's own page (/work/<id>, or /lab/clients/<id> in the private preview). */
export function ClientPage({ client, preview = false }: { client: Client; preview?: boolean }) {
  return (
    <main id="main">
      {preview ? (
        <p role="note" className="bg-[#fff4d6] px-4 py-3 text-center text-sm font-semibold text-[#3d2a00]">
          {WORK_COPY.previewNote}
        </p>
      ) : null}
      <article aria-labelledby="client-title" className="bg-bg pt-12 pb-20 sm:pt-16 sm:pb-24">
        <Container className="max-w-3xl">
          <Link href={preview ? "/lab/clients" : "/work"} className="inline-flex min-h-11 items-center font-semibold text-link underline underline-offset-4">
            ← {WORK_COPY.title}
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <ClientLogo client={client} preview={preview} />
            <div>
              <Eyebrow>{client.industry}</Eyebrow>
              <h1 id="client-title" className="mt-2 font-heading text-[2rem] leading-[1.1] font-bold text-heading sm:text-4xl">
                {client.name}
              </h1>
              <p className="mt-2 text-muted">{client.location}</p>
            </div>
          </div>
          <div className="mt-8">
            <ClientSnapshot client={client} level={2} />
          </div>
          <div className="mt-12 border-t border-line pt-8">
            <BookCallButton source={`client-page-${client.id}`} />
          </div>
        </Container>
      </article>
    </main>
  );
}
