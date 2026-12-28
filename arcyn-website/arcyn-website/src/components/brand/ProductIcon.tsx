import type { Product } from "@/content/types";
import { cx } from "@/lib/format";
import { MARK } from "./Mark";

/** What stands on the horizon. Every product shares the ground and brings its own shape. */
const SHAPES: Record<Product["icon"], React.ReactNode> = {
  launcher: <path d={MARK.peak} stroke="url(#mark-fill)" strokeWidth="7.5" strokeLinejoin="round" mask="url(#mark-cut)" />,
  performance: null,
  max: null,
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

const PULSE = "M4 50h15l5-11 8 20 7-14 3 5h18";
/** The official logo of ARCYN Performance, line for line the icon of the program itself. */
function Performance({ className }: { className?: string }) {
  return (
    <span className={cx("relative grid shrink-0 place-items-center overflow-hidden rounded-[22%] bg-[#101218] ring-1 ring-inset ring-white/12", className)} aria-hidden="true">
      <svg viewBox="-8 -5.5 80 80" className="size-full" fill="none" strokeLinejoin="round" strokeLinecap="round">
        <mask id="pulse-gap" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="70"><path d="M0 0h64v70H0z" fill="#fff" /><path d={PULSE} stroke="#000" strokeWidth="10" /></mask>
        <path d="M13 50 32 12 51 50" stroke="#f2f4fa" strokeWidth="7" mask="url(#pulse-gap)" />
        <path d={PULSE} stroke="#4d8bff" strokeWidth="5" />
      </svg>
    </span>
  );
}

/** The logo of ARCYN MAX: a peak on a peak, as in the icon of the program. */
function Max({ className }: { className?: string }) {
  return (
    <span className={cx("relative grid shrink-0 place-items-center overflow-hidden rounded-[22%] bg-[#0b0e18] ring-1 ring-inset ring-white/12", className)} aria-hidden="true">
      <svg viewBox="-12.4 -11.9 88.8 88.8" className="size-full" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="7">
        <path d="M10 39 32 10 54 39" stroke="#f2f4fa" />
        <path d="M17 55 32 35.5 47 55" stroke="#5b8cff" />
      </svg>
    </span>
  );
}

export function ProductIcon({ product, className }: { product: Pick<Product, "icon" | "color">; className?: string }) {
  if (product.icon === "max") return <Max className={className} />;
  if (product.icon === "performance") return <Performance className={className} />;
  return (
    <span className={cx("relative grid shrink-0 place-items-center overflow-hidden rounded-[22%] bg-card ring-1 ring-inset ring-white/12", className)} style={{ "--c": product.color, backgroundImage: "radial-gradient(120% 90% at 50% 108%, color-mix(in srgb, var(--c) 42%, transparent), transparent 70%)" } as React.CSSProperties} aria-hidden="true">
      <svg viewBox="8 6 48 48" className="size-[68%]" fill="none" stroke="var(--c)">
        {SHAPES[product.icon]}
        <path d={MARK.horizon} stroke="#fff" strokeWidth="4.6" strokeLinecap="round" />
      </svg>
    </span>
  );
}
