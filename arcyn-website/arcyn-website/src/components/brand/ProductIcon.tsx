import type { Product } from "@/content/types";
import { cx } from "@/lib/format";
import { MARK } from "./Mark";

/** What stands on the horizon. Every product shares the ground and brings its own shape. */
const SHAPES: Record<Product["icon"], React.ReactNode> = {
  launcher: <path d={MARK.peak} stroke="url(#mark-fill)" strokeWidth="7.5" strokeLinejoin="round" mask="url(#mark-cut)" />,
  // A pulse, as in the readings
  performance: <path d="M13 29h9l4.5-12L34 38l5-15 3 6h9" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />,
  // A gauge with its needle
  boost: (
    <>
      <path d="M13.5 38.5A19 19 0 0 1 50.5 38.5" strokeWidth="5.4" strokeLinecap="round" />
      <path d="M32 38 41.5 25.5" strokeWidth="5.4" strokeLinecap="round" />
    </>
  ),
  // Two people, side by side and joined
  connect: (
    <>
      <circle cx="24.6" cy="27.5" r="10.2" strokeWidth="5.4" />
      <circle cx="39.4" cy="27.5" r="10.2" strokeWidth="5.4" />
    </>
  ),
  // A shelf of tools
  hub: (
    <g strokeWidth="4.8" strokeLinejoin="round">
      <rect x="16.5" y="25" width="11.5" height="11.5" rx="1.5" />
      <rect x="36" y="25" width="11.5" height="11.5" rx="1.5" />
      <path d="M32 9.5 39 16.5 32 23.5 25 16.5Z" fill="var(--c)" stroke="none" />
    </g>
  ),
  generic: <circle cx="32" cy="27" r="10.5" strokeWidth="5.4" />,
};

export function ProductIcon({ product, className }: { product: Pick<Product, "icon" | "color">; className?: string }) {
  return (
    <span className={cx("relative grid shrink-0 place-items-center overflow-hidden rounded-[22%] bg-card ring-1 ring-inset ring-white/12", className)} style={{ "--c": product.color, backgroundImage: "radial-gradient(120% 90% at 50% 108%, color-mix(in srgb, var(--c) 42%, transparent), transparent 70%)" } as React.CSSProperties} aria-hidden="true">
      <svg viewBox="8 6 48 48" className="size-[68%]" fill="none" stroke="var(--c)">
        {SHAPES[product.icon]}
        <path d={MARK.horizon} stroke="#fff" strokeWidth="4.6" strokeLinecap="round" />
      </svg>
    </span>
  );
}
