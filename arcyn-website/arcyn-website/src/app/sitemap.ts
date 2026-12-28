import type { MetadataRoute } from "next";
import { companies } from "@/content/companies";
import { navigation, siteUrl } from "@/config/site";
import { getProducts } from "@/lib/catalog";
import { getArticles } from "@/lib/news";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const [products, articles] = await Promise.all([getProducts(), getArticles()]);
  return [
    ...navigation.map((n) => ({ url: `${base}${n.href === "/" ? "" : n.href}` })),
    ...products.map((p) => ({ url: `${base}/products/${p.slug}`, ...(p.releases[0]?.date && { lastModified: p.releases[0].date }) })),
    ...articles.map((a) => ({ url: `${base}/news/${a.slug}`, lastModified: a.date })),
    ...["/lutore", ...companies.map((c) => `/lutore/companies/${c.slug}`), "/account", "/support", "/privacy", "/terms"].map((path) => ({ url: `${base}${path}` })),
  ];
}
