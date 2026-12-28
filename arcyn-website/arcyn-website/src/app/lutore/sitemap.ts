import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { companies } from "@/content/companies";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/companies", "/technology", "/principles", "/vision", "/news", "/contact", "/privacy", ...companies.map((c) => `/companies/${c.slug}`)].map((path) => ({ url: `${site.parent.href}${path}` }));
}
