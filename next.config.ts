import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["pub-96d93d49c16d40ef8143ab872095f926.r2.dev"],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
