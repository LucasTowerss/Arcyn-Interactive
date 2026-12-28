import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

/** Title, description and link preview of one page of LuTore Corp. */
export function groupMetadata(title: string, description: string, path: string): Metadata {
  const full = path === "/" ? "LuTore Corp." : `${title} | LuTore Corp.`;
  const images = [{ url: "/og/lutore.png", width: 1200, height: 630, alt: "LuTore Corp." }];
  return { title: { absolute: full }, description, alternates: { canonical: path }, openGraph: { title: full, description, url: path, siteName: "LuTore Corp.", type: "website", images }, twitter: { card: "summary_large_image", title: full, description, images: ["/og/lutore.png"] } };
}

/** The opening of every page but the first. */
export function Opening({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="shell pt-16 pb-16 md:pt-28 md:pb-24">
      <h1 className="max-w-[15ch] text-[clamp(2.8rem,7.4vw,7rem)] leading-[0.97] font-semibold tracking-[-0.045em]">{title}</h1>
      {children && <div className="mt-8 max-w-[52ch] space-y-4 text-xl leading-normal text-(--soft) md:text-2xl md:leading-normal">{children}</div>}
    </div>
  );
}

export const TITLE = "text-[clamp(2.1rem,4.4vw,4rem)] leading-[1.03] font-semibold tracking-[-0.035em]";

/** A title on the left, what belongs to it on the right. */
export function Part({ id, title, tone, children }: { id?: string; title: string; tone?: "mist" | "deep"; children: ReactNode }) {
  return (
    <section id={id} className={tone === "mist" ? "bg-(--mist)" : tone === "deep" ? "bg-(--deep) text-white" : "border-t border-(--rule)"}>
      <div className="shell grid gap-x-16 gap-y-10 py-20 md:py-28 lg:grid-cols-[1fr_1.7fr]">
        <h2 className={`${TITLE} max-w-[14ch] text-balance`}>{title}</h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export function Go({ href, tone = "deep", children }: { href: string; tone?: "deep" | "light" | "line"; children: ReactNode }) {
  const look = { deep: "bg-(--deep) text-white hover:bg-(--sign)", light: "bg-white text-(--deep) hover:bg-(--mist)", line: "border border-current/45 hover:border-current" }[tone];
  return <Link href={href} className={`inline-flex h-13 items-center px-7 font-semibold transition-colors ${look}`}>{children}</Link>;
}
export const Text = ({ href, children }: { href: string; children: ReactNode }) => <Link href={href} className="font-medium text-(--sign) underline decoration-1 underline-offset-4 hover:decoration-2">{children}</Link>;

/** Names on the left, what they mean on the right, one line each. */
export function Lines({ items }: { items: [name: string, text: ReactNode][] }) {
  return (
    <dl className="border-b border-(--deep)">
      {items.map(([name, text]) => (
        <div key={name} className="grid gap-x-10 gap-y-2 border-t border-(--deep) py-6 md:grid-cols-[15rem_1fr]">
          <dt className="text-xl leading-snug font-semibold tracking-[-0.01em]">{name}</dt>
          <dd className="max-w-[62ch] text-lg text-(--soft)">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The last thing on most pages. */
export function Reach() {
  return (
    <section className="bg-(--deep) text-white">
      <div className="shell flex flex-wrap items-end justify-between gap-x-16 gap-y-8 py-20 md:py-28">
        <h2 className="max-w-[17ch] text-[clamp(2.1rem,4.8vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.035em]">Business, partnerships or press? Write to us.</h2>
        <Go href="/contact" tone="light">Contact LuTore Corp.</Go>
      </div>
    </section>
  );
}
