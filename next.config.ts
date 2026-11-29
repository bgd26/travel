import type { NextConfig } from "next";

/**
 * The storefront uses plural module routes (`/flights`, `/visas`, `/hotels`,
 * `/tours`) because the workspace holds many products. Travellers and campaign
 * links often use the singular form, so every singular alias redirects to its
 * canonical page — including nested paths such as `/flight/search`.
 */
const SINGULAR_ALIASES: { from: string; to: string }[] = [
  { from: "flight", to: "flights" },
  { from: "visa", to: "visas" },
  { from: "hotel", to: "hotels" },
  { from: "tour", to: "tours" },
  { from: "holiday", to: "tours" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // Serve right-sized WebP/AVIF variants of uploaded and built-in photos,
    // and keep each optimized variant at the edge for a month.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2592000,
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "16mb",
    },
  },
  async headers() {
    return [
      {
        // Built-in photos and the self-hosted font change only with a deploy.
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
      {
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
  async redirects() {
    return SINGULAR_ALIASES.flatMap(({ from, to }) => [
      { source: `/${from}`, destination: `/${to}`, permanent: true },
      { source: `/${from}/:path*`, destination: `/${to}/:path*`, permanent: true },
    ]);
  },
};

export default nextConfig;
