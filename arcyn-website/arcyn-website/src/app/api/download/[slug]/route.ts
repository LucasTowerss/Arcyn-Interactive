import { NextResponse, type NextRequest } from "next/server";
import { downloadable, getProduct } from "@/lib/catalog";

/**
 * Every download passes through here: /api/download/launcher, or ?version=0.5.0 for an older one.
 * Links on the site never change when a new version comes out, and this is the one place where
 * downloads could be counted later.
 */
export async function GET(request: NextRequest, { params }: RouteContext<"/api/download/[slug]">) {
  const product = await getProduct((await params).slug);
  const version = request.nextUrl.searchParams.get("version");
  const release = product && downloadable(product) && (version ? product.releases.find((r) => r.version === version && r.installer) : downloadable(product));
  if (!release?.installer) return NextResponse.json({ error: "There is no installer for this product and version." }, { status: 404 });
  return new NextResponse(null, { status: 307, headers: { Location: release.installer.url, "Cache-Control": "no-store" } });
}
