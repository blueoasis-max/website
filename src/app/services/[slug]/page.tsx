import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookCallButton } from "@/components/booking/book-call-button";
import { PackageSwitcher } from "@/components/pricing/package-switcher";
import { JsonLd } from "@/components/seo/json-ld";
import { Container, Eyebrow, Heading, Lead, Section } from "@/components/ui/layout";
import { TextLink } from "@/components/ui/text-link";
import { PRICING } from "@/content/pricing";
import { SERVICE_PAGES, serviceFor, servicePageFor } from "@/content/service-pages";

const SITE = "https://blueoasis.me";

export function generateStaticParams() {
  return SERVICE_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = servicePageFor((await params).slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/services/${page.slug}` },
    openGraph: { title: page.title, description: page.description, url: `${SITE}/services/${page.slug}` },
  };
}

/** One search-focused page per packaged service (src/content/service-pages.ts). */
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const page = servicePageFor((await params).slug);
  if (!page) notFound();
  const service = serviceFor(page);
  const faqs = page.faqs(service);
  const url = `${SITE}/services/${page.slug}`;
  const others = SERVICE_PAGES.filter((p) => p.slug !== page.slug);

  return (
    <main id="main">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name,
          serviceType: page.eyebrow,
          description: page.description,
          url,
          areaServed: ["US", "GB", "CA", "AU", "NG"],
          provider: { "@type": "ProfessionalService", name: "Blue Oasis", url: SITE },
          offers: service.packages.map((p) => ({
            "@type": "Offer",
            name: `${service.name} — ${p.tier}`,
            price: p.price.amount,
            priceCurrency: "USD",
            description: p.bestFor,
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE },
            { "@type": "ListItem", position: 2, name: "Services", item: `${SITE}/services` },
            { "@type": "ListItem", position: 3, name: service.name, item: url },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />

      <section aria-labelledby="service-title" className="bg-bg pt-16 pb-12 sm:pt-24">
        <Container>
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link href="/services" className="text-link underline decoration-1 underline-offset-4 hover:decoration-2">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{service.shortName}</li>
            </ol>
          </nav>
          <Eyebrow className="mt-6">{page.eyebrow}</Eyebrow>
          <h1
            id="service-title"
            className="mt-4 max-w-[24ch] text-balance font-heading text-[2rem] leading-[1.1] font-bold text-heading sm:text-5xl"
          >
            {page.h1}
          </h1>
          <div className="mt-6 max-w-2xl space-y-4">
            {page.intro.map((p, i) =>
              i === 0 ? (
                <Lead key={p}>{p}</Lead>
              ) : (
                <p key={p} className="text-lg leading-relaxed">
                  {p}
                </p>
              ),
            )}
          </div>
          <p className="mt-6 max-w-2xl font-semibold text-heading">{service.outcome}</p>
          {service.note ? <p className="mt-3 max-w-2xl text-muted">{service.note}</p> : null}
          <div className="mt-8">
            <BookCallButton source={`service-page-${service.id}`} packageName={service.name}>
              Book a free strategy call
            </BookCallButton>
          </div>
        </Container>
      </section>

      {service.howItWorks?.length ? (
        <Section tone="alt" id="how-it-works" labelledBy="how-title">
          <Heading id="how-title">How it works</Heading>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.howItWorks.map((h, i) => (
              <li key={h.step} className="rounded-brand border border-line bg-surface p-6">
                <span className="font-heading text-sm font-semibold text-muted">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-heading text-xl font-bold text-heading">{h.step}</h3>
                <p className="mt-2 leading-relaxed">{h.body}</p>
              </li>
            ))}
          </ol>
        </Section>
      ) : null}

      <Section tone={service.howItWorks?.length ? "base" : "alt"} id="packages" labelledBy="packages-title">
        <Heading id="packages-title">{page.whoHeading}</Heading>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {service.packages.map((p) => (
            <div key={p.id} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
              <dt className="font-semibold text-heading">{p.tier}</dt>
              <dd className="leading-relaxed">{p.bestFor}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10">
          <PackageSwitcher service={service} source={`service-page-${service.id}`} />
        </div>
        <p className="mt-8 text-sm text-muted">All prices are in US dollars. {PRICING.disclaimer}</p>
      </Section>

      <Section tone="alt" id="faq" labelledBy="faq-title">
        <Heading id="faq-title">Questions about {service.shortName}</Heading>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <div key={f.question} className="py-6 sm:grid sm:grid-cols-[1fr_1.4fr] sm:gap-10">
              <dt className="font-heading text-lg font-semibold text-heading">{f.question}</dt>
              <dd className="mt-2 leading-relaxed sm:mt-0">{f.answer}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="next" labelledBy="next-title">
        <Heading id="next-title">Not sure which service you need?</Heading>
        <p className="mt-4 max-w-2xl text-lg">
          Book a free strategy call and we&apos;ll recommend the package that fits, or a custom project if none does.
        </p>
        <div className="mt-6">
          <BookCallButton source={`service-page-${service.id}-footer`} packageName={service.name}>
            Book a free strategy call
          </BookCallButton>
        </div>
        <h3 className="mt-12 font-heading text-lg font-semibold text-heading">Other services</h3>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
          {others.map((o) => (
            <li key={o.slug}>
              <TextLink href={`/services/${o.slug}`}>{serviceFor(o).name}</TextLink>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
