import { PSEO_REDIRECTS } from "./src/lib/seoRedirects.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ['canvas'],
  turbopack: {}, // Silences the turbopack warning
  async redirects() {
    return Object.entries(PSEO_REDIRECTS).map(([slug, destination]) => ({
      source: `/tool/${slug}`,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
