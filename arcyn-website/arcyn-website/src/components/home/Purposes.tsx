import Link from "next/link";
import { Mark } from "@/components/brand/Mark";
import { ProductIcon } from "@/components/brand/ProductIcon";
import type { Product } from "@/content/types";

/** One question per product, all leading back to the same company. */
export function Purposes({ products }: { products: Product[] }) {
  const n = products.length;
  return (
    <div className="grid items-stretch lg:grid-cols-[minmax(0,1fr)_minmax(8rem,16rem)_11rem]">
      <ul className="border-t border-line">
        {products.map((p) => (
          <li key={p.slug} className="border-b border-line">
            <Link href={`/products/${p.slug}`} className="group flex min-h-28 items-center gap-5 py-5 sm:gap-7">
              <ProductIcon product={p} className="size-14 sm:size-16" />
              <span className="min-w-0">
                <span className="heading block text-[clamp(1.3rem,2.3vw,2.1rem)] transition-colors group-hover:text-frost">{p.question}</span>
                <span className="mt-1 block text-mute">
                  {p.name}, {p.category.toLowerCase()}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="hidden h-full w-full lg:block">
        {products.map((p, i) => {
          const y = ((i + 0.5) / n) * 100;
          return <path key={p.slug} d={`M0 ${y}C55 ${y} 45 50 100 50`} fill="none" stroke={p.color} strokeWidth="1.5" vectorEffect="non-scaling-stroke" opacity="0.75" />;
        })}
      </svg>
      <div className="mt-12 flex items-center gap-5 lg:mt-0 lg:flex-col lg:justify-center lg:gap-4 lg:text-center">
        <Mark className="size-20 shrink-0 lg:size-28" />
        <p className="text-mute">
          One company, <br className="hidden lg:block" />
          one purpose: better gaming.
        </p>
      </div>
    </div>
  );
}
