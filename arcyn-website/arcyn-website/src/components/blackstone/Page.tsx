import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Skyline } from "./Marks";

export function pageOf(title: string, description: string, path: string): Metadata {
  const full = path === "/" ? "BlackStone Mechanics: game engine development" : `${title} | BlackStone Mechanics`;
  const images = [{ url: "/og/blackstone.png", width: 1200, height: 630, alt: "BlackStone Mechanics: black basalt columns in the mist" }];
  return { title: { absolute: full }, description, alternates: { canonical: path }, openGraph: { title: full, description, url: path, siteName: "BlackStone Mechanics", type: "website", images }, twitter: { card: "summary_large_image", title: full, description, images: ["/og/blackstone.png"] } };
}

export const H2 = "text-[clamp(2rem,4.3vw,4rem)] leading-[1.02] font-extrabold tracking-[-0.045em] text-balance";
export const H3 = "text-[1.375rem] leading-tight font-bold tracking-[-0.03em]";
export const LEAD = "text-xl leading-relaxed md:text-[1.4375rem] md:leading-[1.55]";

export function Opening({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="shell pt-20 pb-16 md:pt-32 md:pb-24">
      <h1 className="max-w-[17ch] text-[clamp(2.5rem,6.6vw,6.5rem)] leading-[0.96] font-[850] tracking-[-0.055em] text-balance">{title}</h1>
      {children && <div className={`mt-8 max-w-[56ch] text-(--slate) ${LEAD}`}>{children}</div>}
    </div>
  );
}
export function Cut({ href, tone = "stone", children }: { href: string; tone?: "stone" | "green" | "plain"; children: ReactNode }) {
  const look = { stone: "bg-(--stone) text-white hover:bg-[#2c3233]", green: "bg-(--green) text-[#121414] hover:bg-[#cdd85a]", plain: "bg-current/12 hover:bg-current/20" }[tone];
  return <Link href={href} className={`cut inline-flex min-h-14 items-center px-7 text-[1.0625rem] font-semibold transition-colors ${look}`}><span className={tone === "plain" ? "" : ""}>{children}</span></Link>;
}
/** The same, for a file. */
export function Get({ href, tone = "green", children }: { href: string; tone?: "stone" | "green"; children: ReactNode }) {
  return <a href={href} download className={`cut inline-flex min-h-14 items-center px-7 text-[1.0625rem] font-semibold transition-colors ${tone === "green" ? "bg-(--green) text-[#121414] hover:bg-[#cdd85a]" : "bg-(--stone) text-white hover:bg-[#2c3233]"}`}>{children}</a>;
}
export const A = ({ href, children }: { href: string; children: ReactNode }) => <Link href={href} className="font-semibold text-(--moss) underline decoration-2 underline-offset-4 hover:decoration-4">{children}</Link>;

/** Stone between two stretches of light. */
export function Dark({ id, seed = 1, last, children }: { id?: string; seed?: number; last?: boolean; children: ReactNode }) {
  return <><Skyline seed={seed} className="relative -mt-10 md:-mt-16" /><section id={id} className="dark">{children}</section>{!last && <Skyline seed={seed + 3} flip className="relative z-[1] -mt-px -mb-10 md:-mb-16" />}</>;
}
/** Names and what stands behind them. */
export function Facts({ rows }: { rows: [string, ReactNode][] }) {
  return <dl className="border-b border-(--seam)">{rows.map(([k, v]) => <div key={k} className="grid gap-x-10 gap-y-1 border-t border-(--seam) py-4 sm:grid-cols-[14rem_1fr]"><dt className="font-semibold">{k}</dt><dd className="max-w-[60ch] text-(--slate)">{v}</dd></div>)}</dl>;
}
export function Asked({ list }: { list: [string, ReactNode][] }) {
  return (
    <div className="border-b border-(--seam)">
      {list.map(([q, a]) => <details key={q} className="group border-t border-(--seam)"><summary className={`flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden ${H3}`}><span className="slab">{q}</span><span aria-hidden="true" className="text-2xl leading-none font-normal transition-transform group-open:rotate-45">+</span></summary><p className="max-w-[64ch] pb-7 text-lg text-(--slate)">{a}</p></details>)}
    </div>
  );
}
