import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  /**
   * Dev-only: hosts allowed to load dev resources (HMR, chunks).
   * Antigravity's preview browser reaches the dev server via the
   * machine's LAN IP, which Next.js 15 blocks by default.
   * Ignored entirely in production builds.
   */
  allowedDevOrigins: ["localhost", "127.0.0.1", "10.215.146.18"],
};

export default nextConfig;
