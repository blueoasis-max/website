import type { NextConfig } from "next";

// Basic hardening for every response. (HSTS is added by Vercel.)
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  // Lets the test suite build a second copy (with Ask Oasis switched on) next to the normal one.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  // The hidden case studies page became /work (client pack, 29 Nov).
  async redirects() {
    return [{ source: "/case-studies", destination: "/work", permanent: true }];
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
