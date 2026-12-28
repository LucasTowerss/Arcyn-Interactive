import Link from "next/link";
import { Mark } from "@/components/brand/Mark";
import { Year } from "./Year";
import { site } from "@/config/site";
import { getProducts } from "@/lib/catalog";

export async function Footer() {
  const products = await getProducts();
  const groups: { title: string; links: { label: string; href: string }[] }[] = [
    { title: "Company", links: [{ label: "About Us", href: "/about" }, { label: "Our Vision", href: "/vision" }, { label: "Contact", href: "/contact" }] },
    { title: "Products", links: products.map((p) => ({ label: p.name, href: `/products/${p.slug}` })) },
    { title: "Resources", links: [{ label: "Downloads", href: "/downloads" }, { label: "News", href: "/news" }, { label: "Support", href: "/support" }, { label: "Account", href: "/account" }, { label: "Privacy Policy", href: "/privacy" }, { label: "Terms of Service", href: "/terms" }] },
    ...(site.social.length ? [{ title: "Social", links: site.social.map((s) => ({ label: s.name, href: s.url })) }] : []),
  ];
  return (
    <footer className="border-t border-line bg-ground-2">
      <div className="shell grid gap-x-10 gap-y-14 py-16 md:py-20 lg:grid-cols-[1.4fr_2fr]">
        <div>
          <Mark className="size-12" />
          <p className="heading mt-5 text-xl">ARCYN INTERACTIVE</p>
          <p className="mt-1.5 text-mute">{site.slogan}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
          {groups.map((g) => (
            <div key={g.title}>
              <h2 className="font-semibold">{g.title}</h2>
              <ul className="mt-3">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex min-h-9 items-center text-[0.9375rem] text-mute transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-1 py-6 text-sm text-mute">
          <p>© <Year /> ARCYN Interactive. All rights reserved.</p>
          <p>Founded by {site.founder.name} A company of <Link href={site.parent.href} className="underline decoration-white/25 underline-offset-4 hover:text-white">{site.parent.name}</Link></p>
        </div>
      </div>
    </footer>
  );
}
