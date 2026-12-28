import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85] },
  // ARCYN Boost became ARCYN Performance.
  async redirects() {
    return [{ source: "/products/boost", destination: "/products/performance", permanent: true }];
  },
  async headers() {
    return [
      // The addresses of these files are older than the way the name is written now, and installed
      // versions ask for exactly them. What people save gets the right name.
      { source: "/files/Arcyn-:rest", headers: [{ key: "Content-Disposition", value: 'attachment; filename="ARCYN-:rest"' }] },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default config;
