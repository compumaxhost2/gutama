import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [45, 50, 60, 75, 85, 90, 95],
  },

  experimental: {
    optimizeCss: true,
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },

  async redirects() {
    return [
      {
        source: "/index.php",
        destination: "/",
        permanent: true,
      },
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/blog/local-roofing-contractor-vs-national-company",
        destination: "/blog/local-roofing-contractor-vs-national-chain-nj",
        permanent: true,
      },
      {
        source: "/blog/local-vs-national-roofing-companies",
        destination: "/blog/local-roofing-contractor-vs-national-chain-nj",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
