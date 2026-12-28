"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Marks";

const LINKS = [["InnerRock Engine", "/innerrock"], ["How engines work", "/mechanics"], ["Company", "/company"], ["News", "/news"], ["Contact", "/contact"]] as const;

export function Top() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const path = usePathname().replace(/^\/blackstone(?=\/|$)/, "") || "/";
  const here = (href: string) => (path === href ? ("page" as const) : undefined);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [open]);
  return (
    <header className="sticky top-0 z-40 bg-(--fog)">
      <div className="shell flex h-20 items-center justify-between gap-8">
        <Link href="/" aria-label="BlackStone Mechanics, home" onClick={() => setOpen(false)}><Logo /></Link>
        <nav aria-label="Main" className="hidden gap-1 lg:flex">
          {LINKS.map(([name, href]) => <Link key={href} href={href} aria-current={here(href)} className="cut px-4 py-2.5 font-medium transition-colors hover:bg-(--chalk) aria-[current=page]:bg-(--stone) aria-[current=page]:text-white">{name}</Link>)}
        </nav>
        <button ref={button} type="button" aria-expanded={open} aria-controls="blackstone-menu" aria-label={open ? "Close the menu" : "Open the menu"} onClick={() => setOpen(!open)} className="-mr-2 grid size-12 place-items-center lg:hidden">{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav id="blackstone-menu" aria-label="Main" className="shell absolute inset-x-0 top-full bg-(--fog) pb-6 shadow-[0_1.5rem_2rem_-1rem_rgb(0_0_0/0.35)] lg:hidden">{LINKS.map(([name, href]) => <Link key={href} href={href} aria-current={here(href)} onClick={() => setOpen(false)} className="slab block border-t border-(--seam) py-4 text-xl font-bold tracking-[-0.03em] aria-[current=page]:text-(--moss)">{name}</Link>)}</nav>}
    </header>
  );
}
