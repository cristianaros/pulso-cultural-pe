import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    imageSizes: [64, 128, 256, 384, 512],
    deviceSizes: [640, 750, 828, 1080, 1200],
  },
};

export default nextConfig;
