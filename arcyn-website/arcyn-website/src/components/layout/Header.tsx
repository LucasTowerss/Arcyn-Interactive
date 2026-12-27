"use client";

import { CircleUserRound, Menu, Search, X } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Mark";
import { ButtonLink } from "@/components/ui/Button";
import { navigation } from "@/config/site";
import { cx } from "@/lib/format";

const SearchDialog = dynamic(() => import("./SearchDialog").then((m) => m.SearchDialog), { ssr: false });

export function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const isHere = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

  useEffect(() => {
    const look = () => setScrolled(scrollY > 24);
    look();
    addEventListener("scroll", look, { passive: true });
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearching(true);
      }
    };
    addEventListener("keydown", key);
    // The menu belongs to small windows only.
    const wide = matchMedia("(min-width: 70rem)");
    const close = () => wide.matches && setOpen(false);
    wide.addEventListener("change", close);
    return () => {
      removeEventListener("scroll", look);
      removeEventListener("keydown", key);
      wide.removeEventListener("change", close);
    };
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const d = menu.current;
    if (open && !d?.open) d?.showModal();
    if (!open && d?.open) d.close();
  }, [open]);

  return (
    <header className={cx("fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300", scrolled ? "border-line bg-ground/75 backdrop-blur-xl" : "border-transparent")}>
      <div className="shell flex h-18 items-center gap-6">
        <Link href="/" aria-label="ARCYN Interactive, home" className="mr-auto">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden nav:block">
          <ul className="flex items-center">
            {navigation.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isHere(n.href) ? "page" : undefined} className={cx("relative flex h-11 items-center px-3 text-[0.9375rem] font-medium transition-colors xl:px-3.5", isHere(n.href) ? "text-white" : "text-mute hover:text-white")}>
                  {n.label}
                  {/* The horizon of the mark stands under the page you are on. */}
                  <svg aria-hidden="true" viewBox="0 0 28 6" className={cx("absolute bottom-0.5 left-1/2 w-7 -translate-x-1/2 text-blue transition-[opacity,scale] duration-300", isHere(n.href) ? "opacity-100" : "scale-x-0 opacity-0")}>
                    <path d="M2 5Q14 -1 26 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Search" title="Search (Ctrl K)" onClick={() => setSearching(true)} className="grid size-11 place-items-center rounded-control text-mute transition-colors hover:bg-white/[0.07] hover:text-white">
            <Search className="size-5" aria-hidden="true" />
          </button>
          <Link href="/account" aria-label="Account" title="Account" aria-current={isHere("/account") ? "page" : undefined} className={cx("hidden size-11 min-[24rem]:grid place-items-center rounded-control transition-colors hover:bg-white/[0.07] hover:text-white", isHere("/account") ? "text-white" : "text-mute")}>
            <CircleUserRound className="size-5" aria-hidden="true" />
          </Link>
          <div className="hidden sm:block">
            <ButtonLink href="/products" className="tracking-wide">
              EXPLORE PRODUCTS
            </ButtonLink>
          </div>
          <button type="button" aria-label="Open menu" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)} className="grid size-11 place-items-center rounded-control text-white transition-colors hover:bg-white/[0.07] nav:hidden">
            <Menu className="size-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog ref={menu} aria-label="Menu" onClose={() => setOpen(false)} className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-ground text-ink">
        <div className="shell flex h-18 items-center justify-between">
          <Logo />
          <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-control hover:bg-white/[0.07]">
            <X className="size-6" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Menu" className="shell pt-4 pb-10">
          <ul>
            {[...navigation, { label: "Account", href: "/account" }].map((n) => (
              <li key={n.href} className="border-b border-line">
                <Link href={n.href} onClick={() => setOpen(false)} aria-current={isHere(n.href) ? "page" : undefined} className={cx("heading flex items-center justify-between py-4 text-[1.625rem]", isHere(n.href) ? "text-white" : "text-mute")}>
                  {n.label}
                  {isHere(n.href) && (
                    <svg aria-hidden="true" viewBox="0 0 28 6" className="w-8 text-blue">
                      <path d="M2 5Q14 -1 26 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                    </svg>
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink href="/products" size="lg" onClick={() => setOpen(false)} className="mt-8 w-full tracking-wide">
            EXPLORE PRODUCTS
          </ButtonLink>
        </nav>
      </dialog>
      {searching && <SearchDialog onClose={() => setSearching(false)} />}
    </header>
  );
}
