import Image from "next/image";
import { ConceptPreview } from "@/components/previews/Preview";
import type { Product } from "@/content/types";
import { cx } from "@/lib/format";

/** A real screenshot when the product has one, otherwise a picture that says it is a concept. */
export function ProductPicture({ product, sizes, eager, className }: { product: Product; sizes: string; eager?: boolean; className?: string }) {
  const shot = product.screenshots[0];
  if (!shot) return <ConceptPreview product={product} className={className} />;
  return (
    <div className={cx("window", className)}>
      <Image src={shot.src} alt={shot.alt} width={2000} height={1250} sizes={sizes} quality={85} preload={eager} className="block h-auto w-full" />
    </div>
  );
}
