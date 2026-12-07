import type { NextConfig } from "next";
import { seoBuyingRedirects } from "./src/data/services/seo-buying-redirects";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: { minimumCacheTTL: 2678400, remotePatterns: [{ protocol: "https", hostname: "**" }] },
  async rewrites() {
    return [{ source: "/media/cloudinary/:path*", destination: "https://res.cloudinary.com/:path*" }];
  },
  async headers() {
    return [
      { source: "/media/cloudinary/:path*", headers: [
        { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        { key: "CDN-Cache-Control", value: "public, max-age=2678400, stale-while-revalidate=604800" },
      ] },
      { source: "/media/cloudinary/:account/:kind/upload/:version(v\\d+)/:asset*", headers: [
        { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        { key: "CDN-Cache-Control", value: "public, max-age=31536000, immutable" },
      ] },
      { source: "/media-cache-worker.js", headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }] },
    ];
  },
  async redirects() {
    return [
      { source: "/video-production-agency-kolkata", destination: "/", permanent: true },
      { source: "/video-production-kolkata", destination: "/", permanent: true },
      { source: "/chatgot-seo-agency-kolkata", destination: "/chatgpt-seo-agency-kolkata", permanent: true },
      { source: "/real-estates-seo-agency-kolkata", destination: "/real-estate-seo-agency-kolkata", permanent: true },
      { source: "/blogs", destination: "/blog", permanent: true },
      ...Object.entries(seoBuyingRedirects).map(([source, destination]) => ({
        source: "/" + source,
        destination: "/" + destination,
        permanent: true,
      })),
    ];
  },
};
export default nextConfig;
