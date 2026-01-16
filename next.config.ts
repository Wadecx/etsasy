import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.ngrok-free.dev',
      },
      {
        protocol: 'https',
        hostname: 'illustrational-shayna-noncommunicating.ngrok-free.dev',
      },
    ],
  },
};

export default nextConfig;
