import type { NextConfig } from "next";

const WEB_ORIGIN = process.env.NEXT_PUBLIC_WEB_ORIGIN ?? "http://localhost:3000";
const API_ORIGIN = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3002";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/IMG/:path*", destination: `${WEB_ORIGIN}/IMG/:path*` },
      { source: "/uploads/:path*", destination: `${API_ORIGIN}/uploads/:path*` },
    ];
  },
};

export default nextConfig;
