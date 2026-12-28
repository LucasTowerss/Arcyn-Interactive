import { NextResponse } from "next/server";
import { siteUrl } from "@/config/site";
import { androidHref, downloadable, downloadableAndroid, downloadHref, getProducts } from "@/lib/catalog";
import { checkUpdateFile, installerFacts } from "@/lib/installers";

export const dynamic = "force-static";

/** The newest version of every released product, for applications that want to check for updates. */
export async function GET() {
  const products = await getProducts();
  const releases = await Promise.all(
    products.map(async (p) => {
      const release = downloadable(p);
      const facts = release && (await installerFacts(release));
      if (release && facts) await checkUpdateFile(p.slug, release, facts);
      return release && facts ? { product: p.slug, name: p.name, version: release.version, date: release.date ?? null, platform: release.installer.platform, size: facts.size, sha256: facts.sha256, url: `${siteUrl()}${downloadHref(p, release.version)}`, changelog: `${siteUrl()}/products/${p.slug}#changelog` } : null;
    }),
  );
  const phones = await Promise.all(
    products.map(async (p) => {
      const release = downloadableAndroid(p);
      const facts = release && (await installerFacts(release));
      if (release && facts) await checkUpdateFile(`${p.slug}-android`, release, facts);
      return release && facts ? { product: p.slug, name: `${p.name} for Android`, version: release.version, date: release.date ?? null, platform: release.installer.platform, size: facts.size, sha256: facts.sha256, url: `${siteUrl()}${androidHref(p, release.version)}`, changelog: `${siteUrl()}/products/${p.slug}#android` } : null;
    }),
  );
  return NextResponse.json({ releases: [...releases, ...phones].filter(Boolean) });
}
