import Link from "next/link";
import { Container, Eyebrow } from "@/components/ui/layout";
import { SHOW_TESTIMONIALS, TESTIMONIALS, WORK_COPY } from "@/content/clients";
import { ClientLogo } from "./client-logo";

/**
 * "What clients say". Hidden until at least three real quotes are approved (approved: true in
 * clients.json, on clients that are shown). Never filled with placeholder quotes.
 */
export function Testimonials() {
  if (!SHOW_TESTIMONIALS) return null;
  return (
    <section aria-labelledby="testimonials-title" className="bg-alt py-16 sm:py-24">
      <Container>
        <Eyebrow id="testimonials-title">{WORK_COPY.testimonialsTitle}</Eyebrow>
        <ul className="mt-8 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <li key={t.client.id}>
              <figure className="flex h-full flex-col rounded-brand border border-line bg-surface p-6">
                <blockquote className="flex-1 text-lg leading-relaxed">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-4">
                  <ClientLogo client={t.client} className="!h-12 !w-24" />
                  <span className="text-sm">
                    <span className="block font-semibold text-heading">{t.name}</span>
                    {t.role}, {t.client.name}
                    <Link href={`/work/${t.client.id}`} className="mt-1 block font-semibold text-link underline underline-offset-4">
                      See the work<span className="sr-only"> for {t.client.name}</span>
                    </Link>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
