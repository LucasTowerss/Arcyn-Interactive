"use client";

import { ArrowRight, Plus } from "lucide-react";
import { AnimatePresence, domAnimation, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { useRef, useState } from "react";
import { Mark } from "@/components/brand/Mark";
import { ProductIcon } from "@/components/brand/ProductIcon";
import { StatusLabel } from "@/components/ui/Status";
import type { Product } from "@/content/types";
import { cx } from "@/lib/format";

type Item = Pick<Product, "slug" | "name" | "category" | "description" | "status" | "color" | "icon">;

/** The horizon: how far down the ground is, for a picture 100 wide and 46 high. */
const ground = (x: number) => 13 + Math.pow((x - 50) / 50, 2) * 9;
const HORIZON = Array.from({ length: 57 }, (_, i) => i * 2 - 6).map((x, i) => `${i ? "L" : "M"}${x} ${ground(x).toFixed(2)}`).join("");

/** The products stand on one horizon, joined to the company that makes them. */
export function Ecosystem({ products }: { products: Item[] }) {
  const [at, setAt] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const total = products.length + 1;
  const picked = products[at];
  // Places along an arc, in percent of the picture (100 wide, 46 high).
  const place = (i: number) => {
    const x = 9 + (82 * i) / Math.max(1, total - 1);
    return { x, y: ground(x) };
  };
  const choose = (i: number) => {
    const next = (i + total) % total;
    setAt(next);
    tabs.current?.querySelectorAll<HTMLElement>("[role=tab]")[next]?.focus();
  };
  const keys = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") (e.preventDefault(), choose(at + 1));
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") (e.preventDefault(), choose(at - 1));
  };
  const color = (i: number) => products[i]?.color ?? "#a1a8b7";

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="relative">
          <div className="relative mx-auto max-w-6xl md:aspect-[100/46]">
            <svg aria-hidden="true" viewBox="0 0 100 46" className="absolute inset-0 hidden h-full w-full overflow-visible md:block">
              <path d={HORIZON} fill="none" stroke="rgb(201 213 255 / 0.5)" strokeWidth="0.14" />
              {Array.from({ length: total }, (_, i) => {
                const p = place(i);
                const d = `M50 37C50 ${28 - Math.abs(p.x - 50) * 0.05} ${p.x} ${p.y + 20} ${p.x} ${p.y + 6}`;
                return (
                  <g key={i} fill="none">
                    <path d={d} stroke="rgb(161 168 183 / 0.28)" strokeWidth="0.14" strokeDasharray={i === total - 1 ? "0.7 0.7" : undefined} />
                    <m.path d={d} stroke={color(i)} strokeWidth="0.34" strokeLinecap="round" initial={false} animate={{ pathLength: at === i ? 1 : 0, opacity: at === i ? 1 : 0 }} transition={{ duration: at === i ? 0.7 : 0.25, ease: [0.2, 0.7, 0.2, 1] }} />
                  </g>
                );
              })}
            </svg>
            <div className="flex items-center gap-4 pb-6 md:absolute md:bottom-0 md:left-1/2 md:-translate-x-1/2 md:flex-col md:gap-3 md:bg-ground md:pt-1 md:pb-0">
              <Mark className="size-14 md:size-20" />
              <p className="heading text-lg">ARCYN Interactive</p>
            </div>
            <div ref={tabs} role="tablist" aria-label="ARCYN products" onKeyDown={keys} className="relative ml-7 border-l border-line-strong max-md:space-y-1 max-md:py-1 md:static md:ml-0 md:border-0">
              {Array.from({ length: total }, (_, i) => {
                const product = products[i];
                const on = at === i;
                const p = place(i);
                return (
                  <button
                    key={product?.slug ?? "future"}
                    id={`tab-${i}`}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls="ecosystem-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => setAt(i)}
                    style={{ "--x": `${p.x}%`, "--y": `${(p.y / 46) * 100}%` } as React.CSSProperties}
                    className="group relative flex w-full items-center gap-4 py-2.5 pl-7 text-left before:absolute before:top-1/2 before:left-0 before:w-5 before:border-t before:border-line-strong md:absolute md:top-[var(--y)] md:left-[var(--x)] md:w-28 lg:w-40 md:-mt-14 md:-translate-x-1/2 md:flex-col md:gap-5 lg:-mt-18 md:p-0 md:text-center md:before:hidden"
                  >
                    <span className={cx("rounded-[22%] transition-[scale,box-shadow] duration-500 ease-settle md:origin-bottom", on ? "scale-110" : "group-hover:scale-105")} style={{ boxShadow: on ? `0 0 3.5rem -0.25rem ${color(i)}` : "none" }}>
                      {product ? (
                        <ProductIcon product={product} className="size-14 lg:size-18" />
                      ) : (
                        <span className="grid size-14 place-items-center rounded-[22%] border border-dashed border-line-strong bg-ground text-mute lg:size-18">
                          <Plus aria-hidden="true" className="size-6" />
                        </span>
                      )}
                    </span>
                    <span className={cx("font-semibold transition-colors", on ? "text-white" : "text-mute group-hover:text-white")}>{product?.name ?? "Future products"}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div id="ecosystem-panel" role="tabpanel" aria-labelledby={`tab-${at}`} className="mx-auto mt-10 max-w-3xl md:mt-14">
            <AnimatePresence mode="wait" initial={false}>
              <m.div key={at} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="min-h-52 border-t-2 pt-6 md:text-center" style={{ borderColor: color(at) }}>
                {picked ? (
                  <>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 md:justify-center">
                      <h3 className="heading text-2xl">{picked.name}</h3>
                      <StatusLabel status={picked.status} />
                    </div>
                    <p className="mt-3 text-lg text-mute">{picked.description}</p>
                    <Link href={`/products/${picked.slug}`} className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-frost hover:text-white">
                      About {picked.name} <ArrowRight aria-hidden="true" className="size-[1.1em]" />
                    </Link>
                  </>
                ) : (
                  <>
                    <h3 className="heading text-2xl">Future products</h3>
                    <p className="mt-3 text-lg text-mute">There is room for more. Nothing else has been announced, and new applications will only appear here once they are real plans.</p>
                  </>
                )}
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
