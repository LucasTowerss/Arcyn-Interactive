import { products } from "@/content/products";
import type { Product, Release } from "@/content/types";

/**
 * The only way pages read products. The functions are asynchronous so that a database can
 * replace `src/content/products.ts` later without changing a page.
 */
export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getProduct(slug: string): Promise<Product | null> {
  return (await getProducts()).find((p) => p.slug === slug) ?? null;
}

/** The newest release with an installer, or null while there is nothing to download. */
export function downloadable(product: Product): (Release & { installer: NonNullable<Release["installer"]> }) | null {
  if (product.status === "coming-soon" || product.status === "in-development") return null;
  const release = product.releases.find((r) => r.installer);
  return release?.installer ? { ...release, installer: release.installer } : null;
}

/** The same for the version for phones. */
export function downloadableAndroid(product: Product): (Release & { installer: NonNullable<Release["installer"]> }) | null {
  const release = downloadable(product) && product.android?.releases.find((r) => r.installer);
  return release?.installer ? { ...release, installer: release.installer } : null;
}
export const androidHref = (product: Product, version?: string) => `/api/download/${product.slug}?platform=android${version ? `&version=${version}` : ""}`;

export const downloadHref = (product: Product, version?: string) => `/api/download/${product.slug}${version ? `?version=${version}` : ""}`;
