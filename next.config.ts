import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Builds plain files into /out, which GitHub Pages can host
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
