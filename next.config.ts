import type { NextConfig } from "next";

/**
 * `NEXT_PUBLIC_BASE_PATH` is set to "/netflix-portfolio" by the GitHub Pages
 * workflow and left empty for local development, so `npm run dev` still
 * serves from the root.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Static HTML export — GitHub Pages has no Node runtime.
  output: "export",
  basePath,
  // Emits /projects/<slug>/index.html so Pages resolves nested routes.
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    // The Next.js image optimizer needs a server; export ships the originals.
    unoptimized: true,
  },
};

export default nextConfig;
