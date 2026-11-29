import { Badge } from "@/components/ui/layout";
import { approvedTestimonial, confirmedResults, publicLines, WORK_COPY, type Client } from "@/content/clients";
import { ClientGallery } from "./client-gallery";

const copy = WORK_COPY.snapshot;

function Block({ title, level, children }: { title: string; level: 2 | 3; children: React.ReactNode }) {
  const H = level === 2 ? "h2" : "h3";
  return (
    <section className="mt-8">
      <H className={`font-heading font-semibold text-heading ${level === 2 ? "text-2xl" : "text-lg"}`}>{title}</H>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: readonly string[] }) {
  const lines = publicLines(items);
  if (!lines.length) return null;
  return (
    <ul className="list-disc space-y-1.5 pl-5 leading-relaxed marker:text-heading">
      {lines.map((l) => (
        <li key={l}>{l}</li>
      ))}
    </ul>
  );
}

/**
 * A client's project snapshot: About → The problem → What we did → What we delivered → What we achieved →
 * Results (only confirmed ones) → Testimonial (only an approved quote) → Gallery. Used in the drawer and on
 * the client's own page; `level` sets the heading level of the blocks (3 in the drawer, 2 on the page).
 */
export function ClientSnapshot({ client, level }: { client: Client; level: 2 | 3 }) {
  const results = confirmedResults(client);
  const quote = approvedTestimonial(client);
  const services = publicLines(client.services);
  return (
    <div>
      {services.length ? (
        <ul className="flex flex-wrap gap-2" aria-label="Services">
          {services.map((s) => (
            <li key={s}>
              <Badge>{s}</Badge>
            </li>
          ))}
        </ul>
      ) : null}

      <Block title={copy.about} level={level}>
        <p className="leading-relaxed">{client.about}</p>
      </Block>
      {publicLines(client.problem).length ? (
        <Block title={copy.problem} level={level}>
          <Bullets items={client.problem} />
        </Block>
      ) : null}
      {publicLines(client.whatWeDid).length ? (
        <Block title={copy.whatWeDid} level={level}>
          <Bullets items={client.whatWeDid} />
        </Block>
      ) : null}
      {publicLines(client.delivered).length ? (
        <Block title={copy.delivered} level={level}>
          <Bullets items={client.delivered} />
        </Block>
      ) : null}
      {publicLines(client.achieved).length ? (
        <Block title={copy.achieved} level={level}>
          <Bullets items={client.achieved} />
        </Block>
      ) : null}

      {results.length ? (
        <Block title={copy.results} level={level}>
          <dl className="divide-y divide-line border-y border-line">
            {results.map((r) => (
              <div key={r.metric} className="grid gap-1 py-3 sm:grid-cols-[1fr_auto]">
                <dt className="font-semibold">{r.metric}</dt>
                <dd>
                  {r.before ? `${r.before} → ` : ""}
                  <strong>{r.after}</strong>
                  {r.period ? ` (${r.period})` : ""}
                  <span className="block text-sm text-muted">Source: {r.source}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Block>
      ) : null}

      {quote ? (
        <Block title={copy.testimonial} level={level}>
          <figure className="border-l-4 border-btn pl-5">
            <blockquote className="text-lg leading-relaxed">“{quote.quote}”</blockquote>
            <figcaption className="mt-2 text-sm text-muted">
              {quote.name}, {quote.role}, {client.name}
            </figcaption>
          </figure>
        </Block>
      ) : null}

      {client.gallery.length ? (
        <Block title={copy.gallery} level={level}>
          <ClientGallery images={client.gallery} clientName={client.name} />
        </Block>
      ) : null}
    </div>
  );
}
