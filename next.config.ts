import type { NextConfig } from "next";
import { securityHeaders } from "./lib/security-headers";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  experimental: {
    cpus: 1,
    webpackMemoryOptimizations: true,
    memoryBasedWorkersCount: true,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  async rewrites() {
    return {
      afterFiles: [
        { source: "/uploads/:owner/:file", destination: "/api/media/file/:file" },
      ],
    };
  },
  webpack: (config, { dev }) => {
    if (!dev) {
      config.parallelism = 1;
      return config;
    }
    config.watchOptions = {
      ...config.watchOptions,
      ignored:
        /(?:^|\/)(\.(?:git|next)|node_modules)(?:\/|$)|\/prisma\/[^/]+\.db(?:-journal|-wal|-shm)?$/,
    };
    return config;
  },
};

export default nextConfig;
