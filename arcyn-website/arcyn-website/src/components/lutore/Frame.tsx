"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Emblem";

const LINKS = [["About Us", "/lutore#about"], ["Our Companies", "/lutore#companies"], ["ARCYN Interactive", "/lutore/companies/arcyn-interactive"], ["Our Vision", "/lutore#vision"], ["Contact", "/lutore#contact"]] as const;

export function Top() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [open]);
  return (
    <header className="sticky top-0 z-40 border-b border-(--rule) bg-(--paper)">
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Link href="/lutore" aria-label="LuTore Corp., home" onClick={() => setOpen(false)}><Logo /></Link>
        <nav aria-label="Main" className="hidden gap-8 lg:flex">
          {LINKS.map(([name, href]) => <Link key={href} href={href} className="py-2 text-base text-(--soft) underline-offset-[0.45em] hover:text-(--deep) hover:underline">{name}</Link>)}
        </nav>
        <button ref={button} type="button" aria-expanded={open} aria-controls="lutore-menu" aria-label={open ? "Close the menu" : "Open the menu"} onClick={() => setOpen(!open)} className="-mr-2 grid size-11 place-items-center lg:hidden">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav id="lutore-menu" aria-label="Main" className="shell border-t border-(--rule) pb-6 lg:hidden">
          {LINKS.map(([name, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="block border-b border-(--rule) py-4 text-xl font-medium">{name}</Link>)}
        </nav>
      )}
    </header>
  );
}
