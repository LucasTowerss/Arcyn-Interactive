import { NextResponse, type NextRequest } from "next/server";
import { downloadable, downloadableAndroid, getProduct } from "@/lib/catalog";

/**
 * Every download passes through here: /api/download/launcher, or ?version=0.5.0 for an older one,
 * and ?platform=android for phones.
 * Links on the site never change when a new version comes out, and this is the one place where
 * downloads could be counted later.
 */
export async function GET(request: NextRequest, { params }: RouteContext<"/api/download/[slug]">) {
  const product = await getProduct((await params).slug);
  const version = request.nextUrl.searchParams.get("version");
  const android = request.nextUrl.searchParams.get("platform") === "android";
  const newest = product && (android ? downloadableAndroid(product) : downloadable(product));
  const all = android ? product?.android?.releases : product?.releases;
  const release = newest && (version ? all?.find((r) => r.version === version && r.installer) : newest);
  if (!release?.installer) return NextResponse.json({ error: "There is no installer for this product and version." }, { status: 404 });
  return new NextResponse(null, { status: 307, headers: { Location: release.installer.url, "Cache-Control": "no-store" } });
}
