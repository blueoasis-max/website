import type { Metadata } from "next";
import { BookCallButton } from "@/components/booking/book-call-button";
import { Container, Eyebrow } from "@/components/ui/layout";
import { CASE_STUDIES, CASE_STUDIES_PAGE as copy, type CaseStudy } from "@/content/case-studies";

// Hidden: not in navigation, the sitemap or search results until real content exists.
export const metadata: Metadata = {
  title: "Case studies",
  robots: { index: false, follow: false },
};

function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article aria-labelledby={`cs-${study.slug}`} className="rounded-brand border border-line bg-surface p-6 sm:p-8">
      <h2 id={`cs-${study.slug}`} className="font-heading text-2xl font-semibold text-heading">
        {study.client}
      </h2>
      <h3 className="mt-6 font-heading text-lg font-semibold text-heading">The challenge</h3>
      <p className="mt-2">{study.challenge}</p>
      <h3 className="mt-6 font-heading text-lg font-semibold text-heading">What we did</h3>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {study.whatWeDid.map((w) => (
          <li key={w}>{w}</li>
        ))}
      </ul>
      <h3 className="mt-6 font-heading text-lg font-semibold text-heading">Before and after</h3>
      <dl className="mt-2 divide-y divide-line border-y border-line">
        {study.results.map((r) => (
          <div key={r.label} className="grid grid-cols-3 gap-4 py-3">
            <dt className="font-semibold">{r.label}</dt>
            <dd>Before: {r.before}</dd>
            <dd>After: {r.after}</dd>
          </div>
        ))}
      </dl>
      {study.quote ? (
        <figure className="mt-6 border-l-4 border-heading pl-5">
          <blockquote className="text-lg">“{study.quote.text}”</blockquote>
          <figcaption className="mt-2 text-sm text-muted">
            {study.quote.name}, {study.quote.role}
          </figcaption>
        </figure>
      ) : null}
    </article>
  );
}

export default function CaseStudiesPage() {
  return (
    <main id="main">
      <section aria-labelledby="cs-title" className="bg-bg pt-16 pb-20 sm:pt-24 sm:pb-28">
        <Container>
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h1 id="cs-title" className="mt-4 font-heading text-[2rem] leading-[1.1] font-bold text-heading sm:text-5xl">
            {copy.title}
          </h1>
          {CASE_STUDIES.length ? (
            <div className="mt-12 space-y-8">
              {CASE_STUDIES.map((s) => (
                <CaseStudyCard key={s.slug} study={s} />
              ))}
            </div>
          ) : (
            <div className="mt-10 max-w-2xl">
              <p className="text-lg leading-relaxed">{copy.empty}</p>
              <BookCallButton source="case-studies-empty" className="mt-6" />
            </div>
          )}
        </Container>
      </section>
    </main>
  );
}
