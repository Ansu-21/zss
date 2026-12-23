import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The repository root has its own lockfile, so name the app folder here.
  turbopack: { root: __dirname },
};

export default nextConfig;
