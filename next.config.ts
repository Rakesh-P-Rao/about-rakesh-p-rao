import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export", // static HTML for GitHub Pages
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
