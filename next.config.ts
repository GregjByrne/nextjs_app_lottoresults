import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  cacheComponents: true,
  partialPrefetching: false,
  cacheLife: {
    results: { stale: 30, revalidate: 86400, expire: 604800 },
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.irish-lotto-results.ie" }],
  },

  async redirects() {
    return [{ source: "/privacy-policy.html", destination: "/privacy-policy", permanent: true }];
  },

  async headers() {
    return [
      {
        // /previous-results, /previous-results/euromillions, /previous-results/daily-million
        source: "/previous-results/:path*",
        has: [{ type: "query", key: "page", value: "([2-9]|[1-9][0-9]+)" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
    ];
  },
};

export default nextConfig;