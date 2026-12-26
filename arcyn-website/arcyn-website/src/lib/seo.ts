import type { Metadata } from "next";
import { site } from "@/config/site";

/** Title, description, canonical address and link preview of one page. */
export function pageMetadata({ title, description, path, image = "/og/default.png", type = "website", date }: { title: string; description: string; path: string; image?: string; type?: "website" | "article"; date?: string }): Metadata {
  const full = path === "/" ? title : `${title} | ${site.name}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: site.name, locale: "en_US", images: [{ url: image, width: 1200, height: 630, alt: title }], ...(type === "article" ? { type, publishedTime: date } : { type }) },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
  };
}
