import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build to plain HTML/CSS/JS in out/ so the site can be hosted on GitHub Pages.
  output: "export",
  // GitHub Pages has no image server, so serve images as they are.
  images: { unoptimized: true },
};

export default nextConfig;
