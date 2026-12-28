import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/innerrock", "/mechanics", "/company", "/news", "/contact", "/privacy"].map((path) => ({ url: `${site.blackstone.href}${path}` }));
}
