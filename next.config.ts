import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["lh3.googleusercontent.com"],
  },
  outputFileTracingRoot: path.join(__dirname, "./"),
};

export default nextConfig;
