import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  webpack(config) {
    config.resolve.alias["@sethingham/api-sdk"] = path.resolve(
      __dirname,
      "../api-sdk/dist/index.cjs"
    );
    return config;
  },
};

export default nextConfig;
