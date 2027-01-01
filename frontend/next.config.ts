import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  sassOptions: {
    loadPaths: ["src/styles"],
  },
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // 이미지 올리기는 10MB까지다. 둘 다 멀티파트 머리말이 더해진 크기여야 잘리거나 거절되지 않는다
    serverActions: { bodySizeLimit: "11mb" },
    proxyClientMaxBodySize: "11mb",
  },
};

export default nextConfig;
