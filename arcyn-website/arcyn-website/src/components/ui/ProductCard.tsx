import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProductIcon } from "@/components/brand/ProductIcon";
import type { Product } from "@/content/types";
import { downloadable } from "@/lib/catalog";
import { cx } from "@/lib/format";
import { DownloadButton } from "./DownloadButton";
import { ProductPicture } from "./ProductPicture";
import { StatusLabel } from "./Status";

/** `wide` sets text and picture side by side, for the product that leads. */
export function ProductCard({ product, wide }: { product: Product; wide?: boolean }) {
  return (
    <article className={cx("group relative isolate flex flex-col overflow-hidden rounded-panel border border-line bg-card transition-colors duration-300 focus-within:border-line-strong hover:border-line-strong", wide && "lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:items-stretch")}>
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-60 transition-opacity duration-500 group-hover:opacity-100" style={{ background: `radial-gradient(70% 55% at ${wide ? "78% 105%" : "50% 0%"}, color-mix(in srgb, ${product.color} 20%, transparent), transparent)` }} />
      <div className={cx("overflow-hidden", wide ? "lg:order-2 lg:flex lg:items-center lg:py-12" : "px-6 pt-6 sm:px-7 sm:pt-7")}>
        <ProductPicture product={product} sizes={wide ? "(min-width: 64rem) 60vw, 100vw" : "(min-width: 64rem) 30vw, 100vw"} className={cx("transition-transform duration-700 ease-settle group-hover:-translate-y-1", wide ? "mx-6 mt-6 sm:mx-8 sm:mt-8 lg:m-0 lg:-mr-16 lg:w-[calc(100%+4rem)] lg:shrink-0 xl:-mr-28 xl:w-[calc(100%+7rem)]" : "")} />
      </div>
      <div className={cx("flex flex-1 flex-col p-6 sm:p-8", wide && "lg:justify-center lg:p-12 xl:p-14")}>
        <div className="flex items-center gap-4">
          <ProductIcon product={product} className={wide ? "size-16" : "size-13"} />
          <div>
            <h3 className={cx("heading", wide ? "text-[1.75rem] xl:text-[2rem]" : "text-[1.375rem]")}>{product.name}</h3>
            <p className="text-[0.9375rem] text-mute">{product.category}</p>
          </div>
        </div>
        <p className={cx("mt-5 flex-1 text-mute", wide && "max-w-[46ch] text-lg lg:flex-none")}>{product.description}</p>
        <StatusLabel status={product.status} className="mt-6" />
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          {downloadable(product) && <DownloadButton product={product} />}
          <Link href={`/products/${product.slug}`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-frost hover:text-white">
            Learn more<span className="sr-only"> about {product.name}</span>
            <ArrowRight aria-hidden="true" className="size-[1.1em] transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
