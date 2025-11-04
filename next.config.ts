import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["picsum.photos", "img.vietqr.io"],
  },
  // Fix multiple lockfiles warning by specifying workspace root
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
