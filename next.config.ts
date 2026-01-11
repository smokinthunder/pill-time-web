import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.simpleicons.org",
      },
      // Add other domains if you use them (e.g. images.unsplash.com)
    ],
  },
};

export default nextConfig;
