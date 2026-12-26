import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { MarkDefs } from "@/components/brand/Mark";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { site, siteUrl } from "@/config/site";
import "./globals.css";

const mona = localFont({ src: "../fonts/MonaSans-latin.woff2", variable: "--font-mona", weight: "200 900", declarations: [{ prop: "font-stretch", value: "75% 125%" }], display: "swap", adjustFontFallback: "Arial" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  creator: site.founder.name,
  publisher: site.name,
};
export const viewport: Viewport = { themeColor: "#080a0f", colorScheme: "dark" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={mona.variable} data-scroll-behavior="smooth">
      <body className="flex min-h-svh flex-col">
        <MarkDefs />
        <a href="#content" className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-control bg-white px-4 py-2.5 font-semibold text-ground focus:translate-y-0">
          Skip to content
        </a>
        <Header />
        <main id="content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
