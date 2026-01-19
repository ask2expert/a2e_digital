import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'expiryedge.com',
      },
      {
        protocol: 'https',
        hostname: 'pricingforge.com',
      },
    ],
  },
};

export default nextConfig;
