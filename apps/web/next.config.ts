import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  transpilePackages: ["@potato/types", "@potato/lib"],
  images: {
    remotePatterns: [
      new URL("https://cdn.myanimelist.net/**"),
      new URL("https://cdn.mal-img.com/**"),
      new URL("https://myanimelist.net/**"),
    ],
  },
  turbopack: {
    root: path.resolve(__dirname, "../.."),
  },
};

export default nextConfig;
