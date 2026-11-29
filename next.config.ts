import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Pin the workspace root: an unrelated lockfile further up the filesystem
    // would otherwise be inferred as the root of this project.
    root: __dirname,
  },

  // The dice app's pages now live on the Overmade site. These paths are the
  // ones filed with App Store Connect, so they have to keep resolving.
  async redirects() {
    return [
      {
        source: "/dice-but-better/privacy",
        destination: "https://getovermade.com/dice/privacy",
        permanent: true,
      },
      {
        source: "/dice-but-better/support",
        destination: "https://getovermade.com/dice/support",
        permanent: true,
      },
      {
        source: "/dice-but-better",
        destination: "https://getovermade.com/dice",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
