import type { MetadataRoute } from "next";
import { POSTS } from "@/content/insights";

const SITE = "https://blueoasis.me";

/**
 * Indexable pages only. Left out on purpose: /case-studies (hidden until real
 * case studies exist), /privacy and /terms (until approved legal text exists),
 * /insights (until the first real post), and /lab/* (internal).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/pricing", "/about", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${SITE}${p}` })),
    ...(POSTS.length ? [{ url: `${SITE}/insights` }] : []),
    ...POSTS.map((p) => ({ url: `${SITE}/insights/${p.slug}`, lastModified: p.published })),
  ];
}
