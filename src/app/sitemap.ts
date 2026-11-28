import type { MetadataRoute } from "next";
import { POSTS } from "@/content/insights";
import { readLegalDoc } from "@/lib/legal-doc";

const SITE = "https://blueoasis.me";

/**
 * Indexable pages only. Left out on purpose: /case-studies (hidden until real
 * case studies exist), /privacy and /terms (while their drafts still contain [[TBD]]),
 * /insights (until the first real post), and /lab/* (internal).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/pricing", "/about", "/contact"];
  if (!readLegalDoc("privacy-policy.md").hasTbd) pages.push("/privacy");
  if (!readLegalDoc("terms.md").hasTbd) pages.push("/terms");
  return [
    ...pages.map((p) => ({ url: `${SITE}${p}` })),
    ...(POSTS.length ? [{ url: `${SITE}/insights` }] : []),
    ...POSTS.map((p) => ({ url: `${SITE}/insights/${p.slug}`, lastModified: p.published })),
  ];
}
