import type { Metadata } from "next";
import Link from "next/link";
import { BookCallButton } from "@/components/booking/book-call-button";
import { Container, Eyebrow } from "@/components/ui/layout";
import { INSIGHTS_PAGE as copy, POSTS } from "@/content/insights";

export const metadata: Metadata = {
  title: "Insights",
  description: copy.metaDescription,
  alternates: { canonical: "/insights" },
  // Nothing to index until real articles exist.
  robots: POSTS.length ? undefined : { index: false, follow: true },
};

export default function InsightsPage() {
  return (
    <main id="main">
      <section aria-labelledby="insights-title" className="bg-bg pt-16 pb-20 sm:pt-24 sm:pb-28">
        <Container>
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h1
            id="insights-title"
            className="mt-4 max-w-[22ch] text-balance font-heading text-[2rem] leading-[1.1] font-bold text-heading sm:text-5xl"
          >
            {copy.title}
          </h1>

          {POSTS.length ? (
            <ul className="mt-12 divide-y divide-line border-y border-line">
              {POSTS.map((p) => (
                <li key={p.slug} className="py-8">
                  <h2 className="font-heading text-2xl font-semibold text-heading">
                    <Link href={`/insights/${p.slug}`} className="underline-offset-4 hover:underline">
                      {p.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-lg">{p.summary}</p>
                  <p className="mt-2 text-sm text-muted">
                    <time dateTime={p.published}>{p.published}</time>
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-12 max-w-2xl rounded-brand border border-line bg-alt p-6 sm:p-8">
              <h2 className="font-heading text-xl font-semibold text-heading">{copy.emptyHeading}</h2>
              <p className="mt-3 text-lg leading-relaxed">{copy.emptyBody}</p>
              <BookCallButton source="insights-empty" className="mt-6" />
            </div>
          )}
        </Container>
      </section>
    </main>
  );
}
