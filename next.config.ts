import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Development would print the values given to server actions, such as passwords and OpenRouter keys
  logging: { serverFunctions: false },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;
