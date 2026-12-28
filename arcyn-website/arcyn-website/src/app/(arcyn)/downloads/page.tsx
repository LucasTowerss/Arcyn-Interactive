import Link from "next/link";
import { ProductIcon } from "@/components/brand/ProductIcon";
import { AndroidFacts } from "@/components/ui/AndroidFacts";
import { AndroidButton, DownloadButton } from "@/components/ui/DownloadButton";
import { Facts } from "@/components/ui/Facts";
import { PageHead } from "@/components/ui/PageHead";
import { StatusLabel } from "@/components/ui/Status";
import type { Product } from "@/content/types";
import { downloadable, downloadableAndroid, getProducts } from "@/lib/catalog";
import { cx, formatDate, formatSize } from "@/lib/format";
import { installerFacts } from "@/lib/installers";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Downloads", description: "Download ARCYN applications for Windows, and ARCYN Connect for Android. Versions, file sizes, system requirements and changelogs in one place.", path: "/downloads" });

async function Item({ product }: { product: Product }) {
  const release = downloadable(product);
  const facts = release && (await installerFacts(release));
  return (
    <article id={product.slug} className={cx("rounded-panel border border-line p-6 sm:p-8 lg:p-10", release && "bg-card")}>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-5">
        <ProductIcon product={product} className="size-16" />
        <div className="mr-auto">
          <h2 className="heading text-2xl">{product.name}</h2>
          {release ? <StatusLabel status={product.status} className="mt-1" /> : <p className="mt-0.5 text-[0.9375rem] text-mute">{product.category}</p>}
        </div>
        <div className="flex flex-wrap gap-3 max-sm:w-full">
          <DownloadButton product={product} size={release ? "lg" : "md"} className="max-sm:w-full" />
          <AndroidButton product={product} size="lg" className="max-sm:w-full" />
        </div>
      </div>
      {release && facts && (
        <>
          <div className="mt-9 grid gap-x-14 lg:grid-cols-2">
            <Facts
              rows={[
                ["Version", release.version],
                ["Released", release.date ? <time dateTime={release.date}>{formatDate(release.date)}</time> : "Unknown"],
                ["System", release.installer.platform],
                ["File size", facts.size ? formatSize(facts.size) : "Unknown"],
              ]}
            />
            <div className="max-lg:[&>dl]:border-t-0">
              <Facts rows={product.requirements} />
            </div>
          </div>
          {facts.sha256 && (
            <p className="mt-6 text-sm text-mute">
              SHA-256 <code className="ml-2 break-all text-[#cfd5e3]">{facts.sha256}</code>
            </p>
          )}
          {product.notes.map((n) => (
            <p key={n} className="mt-3 max-w-[80ch] text-[0.9375rem] text-mute">{n}</p>
          ))}
        </>
      )}
      {downloadableAndroid(product) && (
        <div id={`${product.slug}-android`} className="mt-10 border-t border-line pt-9">
          <AndroidFacts product={product} />
        </div>
      )}
      <p className={cx("flex flex-wrap gap-x-7", release ? "mt-5" : "mt-6")}>
        {product.releases.length > 0 && <Link href={`/products/${product.slug}#changelog`} className="inline-flex min-h-11 items-center font-semibold text-frost hover:text-white">Changelog<span className="sr-only"> of {product.name}</span></Link>}
        <Link href={`/products/${product.slug}`} className="inline-flex min-h-11 items-center font-semibold text-frost hover:text-white">About {product.name}</Link>
      </p>
    </article>
  );
}

export default async function Downloads() {
  const products = await getProducts();
  const ready = products.filter((p) => downloadable(p));
  const later = products.filter((p) => !downloadable(p));
  return (
    <>
      <PageHead title="DOWNLOADS">
        <p>Installers come straight from this website. Each one lists its version, size and what your device needs.</p>
      </PageHead>
      <div className="shell space-y-5 py-16 md:space-y-6 md:py-24">
        {ready.length === 0 && <p className="text-lg text-mute">Nothing is ready to download right now. Released applications will appear here.</p>}
        {ready.map((p) => (
          <Item key={p.slug} product={p} />
        ))}
        {later.length > 0 && (
          <div className="grid gap-5 md:gap-6 lg:grid-cols-2">
            {later.map((p) => (
              <Item key={p.slug} product={p} />
            ))}
          </div>
        )}
        <p className="pt-6 text-mute">
          Trouble installing? <Link href="/support" className="text-frost underline decoration-white/25 underline-offset-4 hover:text-white hover:decoration-white">Read the support answers</Link>.
        </p>
      </div>
    </>
  );
}
