import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // No basePath needed — deploying to custom domain lihi.maroon-technologies.org
};

export default nextConfig;
