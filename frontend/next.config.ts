import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  sassOptions: {
    loadPaths: ["src/styles"],
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
