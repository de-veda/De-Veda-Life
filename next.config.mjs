import path from "node:path";
import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  // This folder is the project (the Rêvera folder above has its own lockfile).
  outputFileTracingRoot: path.dirname(fileURLToPath(import.meta.url)),
  // Pictures come ready-made from public/i (scripts/images.mjs), so Vercel's image service is never used.
  images: { loader: "custom", loaderFile: "./lib/image-loader.ts", deviceSizes: [640, 828, 1080, 1536, 2172], imageSizes: [96, 160, 256, 384] },
  async redirects() {
    return [
      // one address for the site: Vercel's own copy sends people (and Google) to the real domain
      { source: "/:path*", has: [{ type: "host", value: "de-veda-life.vercel.app" }], destination: "https://www.devedalife.com/:path*", permanent: true },
      ...["/about", "/about-us", "/our-story"].map((source) => ({ source, destination: "/story", permanent: true })),
      ...["/shop", "/product"].map((source) => ({ source, destination: "/products", permanent: true })),
    ];
  },
  async headers() {
    const cache = (value) => [{ key: "Cache-Control", value }];
    return [
      // these file names change with their contents, so browsers may keep them for good
      ...["/i/:path*", "/fonts/:path*"].map((source) => ({ source, headers: cache("public, max-age=31536000, immutable") })),
      // these keep their names: used as they are for a day, then checked in the background
      ...["/video/:path*", "/scrub/:path*", "/brand/:path*"].map((source) => ({ source, headers: cache("public, max-age=86400, stale-while-revalidate=604800") })),
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
