import type { Product } from "@/content/types";
import { downloadableAndroid } from "@/lib/catalog";
import { formatDate, formatSize } from "@/lib/format";
import { installerFacts } from "@/lib/installers";
import { AndroidButton } from "./DownloadButton";
import { Facts } from "./Facts";

/** Everything about the version for phones: version, size, what it needs, and what to know before. */
export async function AndroidFacts({ product }: { product: Product }) {
  const release = downloadableAndroid(product);
  const facts = release && (await installerFacts(release));
  if (!release || !facts || !product.android) return null;
  return (
    <>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <h3 className="heading mr-auto text-xl">For Android</h3>
        <AndroidButton product={product} className="max-sm:w-full" />
      </div>
      <div className="mt-6 grid gap-x-14 lg:grid-cols-2">
        <Facts rows={[["Version", release.version], ["Released", release.date ? <time key="d" dateTime={release.date}>{formatDate(release.date)}</time> : "Unknown"], ["File", <span key="f" className="break-all">{facts.fileName}</span>], ["File size", facts.size ? formatSize(facts.size) : "Unknown"]]} />
        <div className="max-lg:[&>dl]:border-t-0">
          <Facts rows={product.android.requirements} />
        </div>
      </div>
      {facts.sha256 && (
        <p className="mt-6 text-sm text-mute">
          SHA-256 <code className="ml-2 break-all text-[#cfd5e3]">{facts.sha256}</code>
        </p>
      )}
      {product.android.notes.map((n) => (
        <p key={n} className="mt-3 max-w-[80ch] text-[0.9375rem] text-mute">{n}</p>
      ))}
    </>
  );
}
