import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      // Greift automatisch ein, falls eine Bilddatei unter public/images/... beim Projekt-Export gefehlt hat
      fallback: [
        {
          source: "/images/:slug*",
          destination: "/api/image-fallback?file=:slug*",
        },
      ],
    };
  },
};

export default nextConfig;
