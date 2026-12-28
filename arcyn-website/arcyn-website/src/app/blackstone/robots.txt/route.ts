import { site } from "@/config/site";

export const dynamic = "force-static";
export const GET = () => new Response(`User-Agent: *\nAllow: /\n\nSitemap: ${site.blackstone.href}/sitemap.xml\n`, { headers: { "Content-Type": "text/plain" } });
