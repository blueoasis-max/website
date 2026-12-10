import type { NextConfig } from "next";

// Basic hardening for every response. (HSTS is added by Vercel.)
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  // Lets a second build (a local preview or test copy) sit next to the normal one.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  // The Work page and client pages were archived (founders, 2 December 2026; archive/work-page.md). Their old
  // addresses go to Home, temporarily, so the pages can come back at the same addresses.
  async redirects() {
    return [
      { source: "/work", destination: "/", permanent: false },
      { source: "/work/:id", destination: "/", permanent: false },
      { source: "/case-studies", destination: "/", permanent: false },
      // Captions and messages end "...blueoasis.me/audit." and people copy the full stop (or a comma, colon
      // and so on) with the link. Send those typos to the audit instead of the 404 page.
      { source: "/:typo(audit[.,;:!?]+)", destination: "/audit", permanent: true },
    ];
  },
  // The AI Growth Audit is a self-contained page in public/audit (its own design, no site header).
  async rewrites() {
    return { beforeFiles: [{ source: "/audit", destination: "/audit/index.html" }] };
  },
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      // On Vercel, keep every address other than blueoasis.me (preview links, *.vercel.app) out of search
      // engines. Not applied locally, so local Lighthouse SEO checks stay meaningful.
      ...(process.env.VERCEL
        ? [
            {
              source: "/:path*",
              missing: [{ type: "host" as const, value: "blueoasis.me" }],
              headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
            },
          ]
        : []),
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
