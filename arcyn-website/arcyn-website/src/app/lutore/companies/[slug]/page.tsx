import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductIcon } from "@/components/brand/ProductIcon";
import { CompanyLogo } from "@/components/lutore/Company";
import { site } from "@/config/site";
import { companies, getCompany } from "@/content/companies";
import { STATUS } from "@/content/types";
import { getProducts } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => companies.map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCompany((await params).slug);
  if (!c) return {};
  const title = `${c.name} | LuTore Corp.`;
  return { title: { absolute: title }, description: c.summary, alternates: { canonical: `/companies/${c.slug}` }, openGraph: { title, description: c.summary, siteName: "LuTore Corp.", images: ["/og/lutore.png"] } };
}

/** The profile of any company of the group. */
export default async function Profile({ params }: Props) {
  const c = getCompany((await params).slug);
  if (!c) notFound();
  const products = c.products === "arcyn" ? await getProducts() : [];
  return (
    <>
      <div className="shell pt-10 pb-20 md:pt-14 md:pb-28">
        <Link href="/#companies" className="text-(--soft) underline-offset-4 hover:text-(--deep) hover:underline">Our Companies</Link>
        <div className="mt-10 grid items-end gap-x-14 gap-y-8 md:grid-cols-[1fr_auto]">
          <h1 className="text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.96] font-semibold tracking-[-0.045em]">{c.name}</h1>
          <CompanyLogo company={c} className="size-28 md:size-44" />
        </div>
        <dl className="mt-12 grid gap-x-10 border-t border-(--deep) pt-5 sm:grid-cols-3">
          <div className="py-2"><dt className="text-(--soft)">Relation</dt><dd className="font-medium">{c.relation}</dd></div>
          <div className="py-2"><dt className="text-(--soft)">Field</dt><dd className="font-medium">{c.field}</dd></div>
          <div className="py-2"><dt className="text-(--soft)">Website</dt><dd><Link href={c.website.href} className="font-medium text-(--sign) underline underline-offset-4">{c.website.label}</Link></dd></div>
        </dl>
      </div>
      <section className="bg-(--mist)">
        <div className="shell grid gap-x-16 gap-y-10 py-20 md:py-28 lg:grid-cols-[1fr_1.35fr]">
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.035em]">What it does</h2>
          <div className="max-w-[58ch] space-y-5 text-xl leading-relaxed">{c.about.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </section>
      <section className="shell py-20 md:py-28">
        <h2 className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.035em]">Focus</h2>
        <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-3">{c.focus.map((f) => <div key={f.title} className="border-t-2 border-(--deep) pt-4"><h3 className="text-xl font-semibold">{f.title}</h3><p className="mt-2 max-w-[44ch] text-(--soft)">{f.text}</p></div>)}</div>
      </section>
      {products.length > 0 && (
        <section className="border-t border-(--rule)">
          <div className="shell py-20 md:py-28">
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.035em]">Products</h2>
            <ul className="mt-10 border-b border-(--rule)">
              {products.map((p) => (
                <li key={p.slug} className="border-t border-(--rule)">
                  <Link href={`${site.address}/products/${p.slug}`} className="group grid items-center gap-x-6 gap-y-3 py-6 sm:grid-cols-[4rem_minmax(0,16rem)_1fr_9rem]">
                    <ProductIcon product={p} className="size-14 sm:size-16" />
                    <span className="text-xl font-semibold underline-offset-4 group-hover:underline">{p.name}</span>
                    <span className="max-w-[60ch] text-(--soft)">{p.description}</span>
                    <span className="font-medium sm:text-right">{STATUS[p.status].label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
