import { NextResponse } from "next/server";
import { siteUrl } from "@/config/site";
import { downloadable, downloadHref, getProducts } from "@/lib/catalog";
import { checkUpdateFile, installerFacts } from "@/lib/installers";

export const dynamic = "force-static";

/** The newest version of every released product, for applications that want to check for updates. */
export async function GET() {
  const products = await getProducts();
  const releases = await Promise.all(
    products.map(async (p) => {
      const release = downloadable(p);
      const facts = release && (await installerFacts(release));
      if (release && facts && p.slug === "launcher") await checkUpdateFile(release, facts);
      return release && facts ? { product: p.slug, name: p.name, version: release.version, date: release.date ?? null, platform: release.installer.platform, size: facts.size, sha256: facts.sha256, url: `${siteUrl()}${downloadHref(p, release.version)}`, changelog: `${siteUrl()}/products/${p.slug}#changelog` } : null;
    }),
  );
  return NextResponse.json({ releases: releases.filter(Boolean) });
}
