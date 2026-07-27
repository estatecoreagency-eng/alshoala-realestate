import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "vfycqjblyozivvlepytp.supabase.co" },
    ],
  },
};

export default nextConfig;
