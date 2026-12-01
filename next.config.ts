import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Dev server and production build use separate folders so a build never breaks a running dev server.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
