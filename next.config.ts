import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Pin the workspace root: an unrelated lockfile further up the filesystem
    // would otherwise be inferred as the root of this project.
    root: __dirname,
  },
};

export default nextConfig;
