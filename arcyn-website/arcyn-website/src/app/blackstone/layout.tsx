import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import type { ReactNode } from "react";
import { Top } from "@/components/blackstone/Frame";
import { Fault, Skyline } from "@/components/blackstone/Marks";
import { Year } from "@/components/layout/Year";
import { site } from "@/config/site";

const hepta = localFont({ src: "../../fonts/HeptaSlab-latin.woff2", variable: "--font-hepta", weight: "100 900", display: "swap", adjustFontFallback: "Times New Roman" });
const instrument = localFont({ src: "../../fonts/InstrumentSans-latin.woff2", variable: "--font-instrument", weight: "400 700", display: "swap", adjustFontFallback: "Arial" });

export const metadata: Metadata = { metadataBase: new URL(site.blackstone.href), applicationName: site.blackstone.name, creator: site.parent.name, publisher: site.blackstone.name, icons: { icon: [{ url: "/images/blackstone/icon.svg", type: "image/svg+xml" }], apple: [{ url: "/images/blackstone/apple-icon.png", sizes: "180x180" }] } };
export const viewport: Viewport = { themeColor: "#d3d8d6", colorScheme: "light" };

const LINKS: [string, [string, string][]][] = [
  ["Engine", [["InnerRock Engine", "/innerrock"], ["Its layers", "/innerrock#layers"], ["How engines work", "/mechanics"]]],
  ["Company", [["About us", "/company"], ["News", "/news"], ["Contact", "/contact"], ["Privacy", "/privacy"]]],
  ["The group", [["LuTore Corp.", site.parent.href], ["ARCYN Interactive", site.address]]],
];

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div data-blackstone className={`${hepta.variable} ${instrument.variable} flex min-h-svh flex-col`}>
      <Top />
      <main id="content" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      <Skyline seed={9} className="relative -mt-10 md:-mt-16" />
      <footer className="dark">
        <div className="shell flex flex-wrap items-start justify-between gap-x-16 gap-y-12 pt-12 pb-14">
          <div><Fault className="size-16 text-white" /><p className="slab mt-5 text-xl font-bold tracking-[-0.03em]">BlackStone Mechanics</p><p className="mt-1 text-(--slate)">Game engine development.<br />A subsidiary of LuTore Corp.</p></div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-16 gap-y-10">{LINKS.map(([name, list]) => <div key={name}><h2 className="text-lg font-bold tracking-[-0.02em]">{name}</h2><ul className="mt-2">{list.map(([n, h]) => <li key={h}><Link href={h} className="inline-block py-1.5 text-(--slate) hover:text-white hover:underline">{n}</Link></li>)}</ul></div>)}</nav>
        </div>
        <p className="shell pb-10 text-(--slate)">© <Year /> BlackStone Mechanics. All rights reserved.</p>
      </footer>
    </div>
  );
}
