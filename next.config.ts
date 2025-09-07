import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [],
    remotePatterns: [],
    unoptimized: true, // This will serve images directly without optimization
  },
};

export default nextConfig;
