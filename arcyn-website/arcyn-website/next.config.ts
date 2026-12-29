import type { NextConfig } from "next";
import { site } from "./src/config/site";

// This project serves three sites. Everything asked of LuTore's address comes from src/app/lutore, and
// of BlackStone's from src/app/blackstone. On a developer's PC they are http://lutore.localhost:3000
// and http://blackstone.localhost:3000.
const LUTORE = [{ type: "host" as const, value: "lutore\\.(?:vercel\\.app|localhost)" }];
const BLACKSTONE = [{ type: "host" as const, value: "blackstone(?:-mechanics)?\\.(?:vercel\\.app|localhost)" }];

/** The pages of LuTore Corp. besides the first one and the profiles of its companies. */
const STONE = ["innerrock", "mechanics", "company", "news", "contact", "privacy"];
const GROUP = ["about", "companies", "technology", "principles", "vision", "news", "contact", "privacy"];

const config: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85] },
  // ARCYN Boost became ARCYN Performance, and ARCYN MAX took the place of the planned ARCYN Hub.
  async redirects() {
    return [
      { source: "/products/boost", destination: "/products/performance", permanent: true },
      { source: "/products/hub", destination: "/products/max", permanent: true },
      // Vercel's second name for this project. Browsers keep what stands behind the #.
      { source: "/:path*", has: [{ type: "host" as const, value: "arcyn-interactive-arcyn-interactive\\.vercel\\.app" }], destination: `${site.address}/:path*`, permanent: false },
      // LuTore's pages have one address each, on its own site.
      { source: "/lutore", has: LUTORE, destination: "/", permanent: false },
      { source: "/lutore/:path+", has: LUTORE, destination: "/:path+", permanent: false },
      { source: "/lutore/:path*", missing: LUTORE, destination: `${site.parent.href}/:path*`, permanent: false },
      { source: "/news/:slug", has: LUTORE, destination: `${site.address}/news/:slug`, permanent: false },
      // The same for BlackStone Mechanics.
      { source: "/blackstone", has: BLACKSTONE, destination: "/", permanent: false },
      { source: "/blackstone/:path+", has: BLACKSTONE, destination: "/:path+", permanent: false },
      { source: "/blackstone/:path*", missing: BLACKSTONE, destination: `${site.blackstone.href}/:path*`, permanent: false },
      // And ARCYN's pages stay on ARCYN's.
      { source: "/:page(products|downloads|account|support|terms|files|updates)/:rest*", has: LUTORE, destination: `${site.address}/:page/:rest*`, permanent: false },
    ];
  },
  async rewrites() {
    const stone = (source: string, destination: string) => ({ source, has: BLACKSTONE, destination });
    const own = (source: string, destination: string) => ({ source, has: LUTORE, destination });
    return {
      beforeFiles: [
        stone("/", "/blackstone"),
        stone(`/:page(${STONE.join("|")})`, "/blackstone/:page"),
        stone("/sitemap.xml", "/blackstone/sitemap.xml"),
        stone("/robots.txt", "/blackstone/robots.txt"),
        stone("/favicon.ico", "/images/blackstone/favicon.ico"),
        stone(`/:path((?!_next/|images/|og/|files/InnerRock-|blackstone|(?:${STONE.join("|")})$|sitemap\\.xml|robots\\.txt).+)`, "/blackstone/missing"),
        own("/", "/lutore"),
        own(`/:page(${GROUP.join("|")})`, "/lutore/:page"),
        own("/companies/:slug", "/lutore/companies/:slug"),
        own("/sitemap.xml", "/lutore/sitemap.xml"),
        own("/robots.txt", "/lutore/robots.txt"),
        own("/favicon.ico", "/images/lutore/favicon.ico"),
        // Anything else is not there, and says so in LuTore's own look.
        own(`/:path((?!_next/|images/|og/|lutore|companies/|(?:${GROUP.join("|")})$|sitemap\\.xml|robots\\.txt).+)`, "/lutore/missing"),
      ],
      afterFiles: [],
      fallback: [],
    };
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
