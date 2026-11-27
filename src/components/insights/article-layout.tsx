import type { ReactNode } from "react";
import { FinalCta } from "@/components/home/proof-and-cta";
import { Container, Eyebrow } from "@/components/ui/layout";
import type { InsightPost } from "@/content/insights";

/**
 * Template for an Insights article page, ready for the first real post.
 * Usage: create src/app/insights/[slug]/page.tsx that finds the post in
 * POSTS and renders <ArticleLayout post={post}>{body}</ArticleLayout>.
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
        <Container className="max-w-3xl pb-16 text-lg leading-relaxed [&_h2]:mt-10 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-heading [&_p]:mt-5 [&_a]:text-link [&_a]:underline">
          {children}
        </Container>
      </article>
      <FinalCta source={`insights-${post.slug}`} />
    </main>
  );
}
