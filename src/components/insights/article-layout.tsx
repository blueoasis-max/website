import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui/layout";
import type { InsightPost } from "@/content/insights";

/**
 * Insights article page layout, used by src/app/insights/[slug]/page.tsx.
 */
export function ArticleLayout({ post, children }: { post: InsightPost; children: ReactNode }) {
  const date = new Date(`${post.published}T00:00:00Z`);
  return (
    <main id="main">
      <article aria-labelledby="article-title">
        <header className="bg-bg pt-16 pb-10 sm:pt-24">
          <Container className="max-w-3xl">
            <Eyebrow>Insights</Eyebrow>
            <h1
              id="article-title"
              className="mt-4 text-balance font-heading text-[2rem] leading-[1.15] font-bold text-heading sm:text-5xl"
            >
              {post.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed">{post.summary}</p>
            <p className="mt-6 text-sm text-muted">
              {post.author} ·{" "}
              <time dateTime={post.published}>
                {date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}
              </time>
            </p>
          </Container>
        </header>
        <Container className="max-w-3xl pb-16 text-lg leading-relaxed [&_h2]:mt-10 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-heading [&_p]:mt-5 [&_a:not([class])]:text-link [&_a:not([class])]:underline [&_ul]:mt-5 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mt-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mt-2 [&_strong]:text-heading [&_table]:mt-6 [&_table]:w-full [&_table]:text-base [&_th]:border-b [&_th]:border-line [&_th]:py-2 [&_th]:pr-4 [&_th]:text-left [&_th]:font-semibold [&_th]:text-heading [&_td]:border-b [&_td]:border-line [&_td]:py-3 [&_td]:pr-4 [&_td]:align-top">
          {children}
        </Container>
      </article>
    </main>
  );
}
