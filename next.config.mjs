import path from "node:path";
import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  // This folder is the project (the Rêvera folder above has its own lockfile).
  outputFileTracingRoot: path.dirname(fileURLToPath(import.meta.url)),
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      // one address for the site: Vercel's own copy sends people (and Google) to the real domain
      { source: "/:path*", has: [{ type: "host", value: "de-veda-life.vercel.app" }], destination: "https://www.devedalife.com/:path*", permanent: true },
      ...["/about", "/about-us", "/our-story"].map((source) => ({ source, destination: "/story", permanent: true })),
      ...["/shop", "/product"].map((source) => ({ source, destination: "/products", permanent: true })),
    ];
  },
  async headers() {
    return [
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
