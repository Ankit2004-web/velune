import type { NextConfig } from "next";
import { securityHeaders } from "./lib/security-headers";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  webpack: (config, { dev }) => {
    if (!dev) return config;
    config.watchOptions = {
      ...config.watchOptions,
      ignored:
        /(?:^|\/)(\.(?:git|next)|node_modules)(?:\/|$)|\/prisma\/[^/]+\.db(?:-journal|-wal|-shm)?$/,
    };
    return config;
  },
};

export default nextConfig;
