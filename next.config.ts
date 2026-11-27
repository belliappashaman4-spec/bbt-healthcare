import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(self)",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/departments",
        destination: "/specialities",
        permanent: true,
      },
      {
        source: "/departments/:slug",
        destination: "/specialities/:slug",
        permanent: true,
      },
      {
        source: "/book-appointment",
        destination: "/appointments",
        permanent: true,
      },
      {
        source: "/book",
        destination: "/appointments",
        permanent: true,
      },
      {
        source: "/services",
        destination: "/facilities",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
