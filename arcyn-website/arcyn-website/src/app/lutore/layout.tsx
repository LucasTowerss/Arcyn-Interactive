import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import type { ReactNode } from "react";
import { MarkDefs } from "@/components/brand/Mark";
import { Year } from "@/components/layout/Year";
import { Logo } from "@/components/lutore/Emblem";
import { Top } from "@/components/lutore/Frame";
import { site } from "@/config/site";
import { companies } from "@/content/companies";

const grotesk = localFont({ src: "../../fonts/SchibstedGrotesk-latin.woff2", variable: "--font-lutore", weight: "400 900", display: "swap", adjustFontFallback: "Arial" });

const HERE = [["About Us", "/about"], ["Our Vision", "/vision"], ["Our Principles", "/principles"], ["Technology", "/technology"]] as const;
const MORE = [["News", "/news"], ["Contact", "/contact"], ["Privacy", "/privacy"]] as const;

export const metadata: Metadata = { metadataBase: new URL(site.parent.href), applicationName: "LuTore Corp.", creator: "LuTore Corp.", publisher: "LuTore Corp.", icons: { icon: [{ url: "/images/lutore/icon.svg", type: "image/svg+xml" }], apple: [{ url: "/images/lutore/apple-icon.png", sizes: "180x180" }] } };
export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div data-lutore className={`${grotesk.variable} flex min-h-svh flex-col`}>
      <MarkDefs />
      <Top />
      <main id="content" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      <footer className="bg-(--deep) text-(--mist)">
        <div className="shell flex flex-wrap items-start justify-between gap-x-16 gap-y-10 py-14">
          <div><Logo className="text-white" /><p className="mt-4 max-w-[30ch]">Parent company of ARCYN Interactive and BlackStone Mechanics. Software and gaming technology.</p></div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-16 gap-y-8">
            <div><h2 className="font-semibold text-white">LuTore Corp.</h2><ul className="mt-2">{HERE.map(([n, h]) => <li key={h}><Link href={h} className="inline-block py-1.5 hover:text-white hover:underline">{n}</Link></li>)}</ul></div>
            <div><h2 className="font-semibold text-white">Reach us</h2><ul className="mt-2">{MORE.map(([n, h]) => <li key={h}><Link href={h} className="inline-block py-1.5 hover:text-white hover:underline">{n}</Link></li>)}</ul></div>
            <div><h2 className="font-semibold text-white">Our Companies</h2><ul className="mt-2">{companies.map((c) => <li key={c.slug}><Link href={`/companies/${c.slug}`} className="inline-block py-1.5 hover:text-white hover:underline">{c.name}</Link></li>)}</ul></div>
          </nav>
        </div>
        <div className="shell pb-10 text-base">© <Year /> LuTore Corp. All rights reserved.</div>
      </footer>
    </div>
  );
}
