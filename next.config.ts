import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.discordapp.com",
      },
    ],
  },
  // External packages that should not be bundled by Turbopack
  serverExternalPackages: ["pg", "pg-native", "pg-pool"],
  // Disable server-side caching to avoid symlink issues
  experimental: {
    serverComponentsHmrCache: false,
  },
};

export default nextConfig;
