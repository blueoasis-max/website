import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { BookCallButton } from "@/components/booking/book-call-button";
import { ArticleLayout } from "@/components/insights/article-layout";
import { JsonLd } from "@/components/seo/json-ld";
import { AiAutomationAgencyDubaiBody } from "@/content/articles/ai-automation-agency-dubai";
import { AiAutomationAgencySingaporeBody } from "@/content/articles/ai-automation-agency-singapore";
import { AiConsultingSmallBusinessBody } from "@/content/articles/ai-consulting-for-small-business";
import { AiToolsBody } from "@/content/articles/ai-tools-for-small-business";
import { ChooseAiAutomationAgencyBody } from "@/content/articles/how-to-choose-an-ai-automation-agency";
import { LeadFollowUpBody } from "@/content/articles/lead-follow-up-small-business";
import { SmallBusinessMarketingAgencyUkBody } from "@/content/articles/small-business-marketing-agency-uk";
import { WebsiteCostBody } from "@/content/articles/small-business-website-cost";
import { POSTS } from "@/content/insights";

const SITE = "https://blueoasis.me";

/** Article bodies by slug (src/content/articles). A post listed in POSTS without a body here is not rendered. */
const BODIES: Record<string, ComponentType> = {
  "small-business-marketing-agency-uk": SmallBusinessMarketingAgencyUkBody,
  "ai-automation-agency-singapore": AiAutomationAgencySingaporeBody,
  "ai-automation-agency-dubai": AiAutomationAgencyDubaiBody,
  "ai-consulting-for-small-business": AiConsultingSmallBusinessBody,
  "how-to-choose-an-ai-automation-agency": ChooseAiAutomationAgencyBody,
  "lead-follow-up-small-business": LeadFollowUpBody,
  "small-business-website-cost": WebsiteCostBody,
  "ai-tools-for-small-business": AiToolsBody,
};

const postFor = (slug: string) => {
  const post = POSTS.find((p) => p.slug === slug);
  return post && BODIES[slug] ? post : undefined;
};

export function generateStaticParams() {
  return POSTS.filter((p) => BODIES[p.slug]).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = postFor((await params).slug);
  if (!post) return {};
  return {
    title: post.metaTitle ?? post.title,
    description: post.summary,
    alternates: { canonical: `/insights/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.summary, url: `${SITE}/insights/${post.slug}`, publishedTime: post.published },
  };
}

export default async function InsightArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const post = postFor((await params).slug);
  if (!post) notFound();
  const Body = BODIES[post.slug];
  const [authorName] = post.author.split(",");
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.summary,
          datePublished: post.published,
          dateModified: post.published,
          author: { "@type": "Person", name: authorName.trim() },
          publisher: { "@type": "Organization", name: "Blue Oasis", url: SITE, logo: { "@type": "ImageObject", url: `${SITE}/brand/blue-oasis-logo.png` } },
          mainEntityOfPage: `${SITE}/insights/${post.slug}`,
          image: `${SITE}/opengraph-image`,
        }}
      />
      <ArticleLayout post={post}>
        <Body />
        <div className="mt-12 rounded-brand border border-line bg-alt p-6 sm:p-8">
          <p className="!mt-0 font-heading text-xl font-semibold text-heading">Want help putting this into practice?</p>
          <p>Book a free strategy call and we&apos;ll look at what would make the biggest difference for your business.</p>
          <BookCallButton source={`insight-${post.slug}`} className="mt-6" />
        </div>
      </ArticleLayout>
    </>
  );
}
