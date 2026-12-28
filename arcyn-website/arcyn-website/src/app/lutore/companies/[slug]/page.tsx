import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductIcon } from "@/components/brand/ProductIcon";
import { CompanyLogo } from "@/components/lutore/Company";
import { NewsRows } from "@/components/lutore/News";
import { Reach, Text } from "@/components/lutore/Page";
import { site } from "@/config/site";
import { companies, getCompany } from "@/content/companies";
import { STATUS } from "@/content/types";
import { groupFacts, groupNews } from "@/lib/group";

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
  const [facts, news] = c.products === "arcyn" ? await Promise.all([groupFacts(), groupNews(4, "arcyn-interactive")]) : [null, await groupNews(4, c.slug)];
  const products = facts?.products ?? [];
  // One picture of each released product.
  const pictures = (facts?.released ?? []).flatMap((x) => (x.screenshots[x.slug === "launcher" ? 1 : 0] ? [{ name: x.name, ...x.screenshots[x.slug === "launcher" ? 1 : 0]! }] : []));
  return (
    <>
      <div className="shell pt-10 pb-20 md:pt-14 md:pb-28">
        <Link href="/companies" className="text-(--soft) underline-offset-4 hover:text-(--deep) hover:underline">Our Companies</Link>
        <div className="mt-10 grid items-end gap-x-14 gap-y-8 md:grid-cols-[1fr_auto]">
          <h1 className="text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.96] font-semibold tracking-[-0.045em]">{c.name}</h1>
          <CompanyLogo company={c} className="size-28 md:size-44" />
        </div>
        <dl className="mt-12 grid gap-x-10 border-t border-(--deep) pt-5 sm:grid-cols-3">
          <div className="py-2"><dt className="text-(--soft)">Relation</dt><dd className="font-medium">{c.relation}</dd></div>
          <div className="py-2"><dt className="text-(--soft)">Field</dt><dd className="font-medium">{c.field}</dd></div>
          {facts && <div className="py-2"><dt className="text-(--soft)">Released applications</dt><dd className="font-medium">{facts.released.length}, in {facts.versions} published versions</dd></div>}
          {facts && <div className="py-2"><dt className="text-(--soft)">Runs on</dt><dd className="font-medium">{facts.platforms.join(" and ")}</dd></div>}
          {facts && <div className="py-2"><dt className="text-(--soft)">Languages</dt><dd className="font-medium">{facts.languages.join(", ")}</dd></div>}
          <div className="py-2"><dt className="text-(--soft)">Website</dt><dd><Link href={c.website.href} className="font-medium text-(--sign) underline underline-offset-4">{c.website.label}</Link></dd></div>
        </dl>
      </div>
      <section className="bg-(--mist)">
        <div className="shell grid gap-x-16 gap-y-10 py-20 md:py-28 lg:grid-cols-[1fr_1.35fr]">
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.035em]">What it does</h2>
          <div className="max-w-[58ch] space-y-5 text-xl leading-relaxed">{c.about.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </section>
      {c.picture && <figure className="bg-(--deep) text-(--mist)"><Image src={c.picture.src} alt={c.picture.alt} width={2000} height={1125} sizes="100vw" className="aspect-[21/9] h-auto w-full object-cover object-bottom" /><figcaption className="shell py-5">{c.picture.caption}</figcaption></figure>}
      <section className="shell py-20 md:py-28">
        <h2 className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.035em]">Focus</h2>
        <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-3">{c.focus.map((f) => <div key={f.title} className="border-t-2 border-(--deep) pt-4"><h3 className="text-xl font-semibold">{f.title}</h3><p className="mt-2 max-w-[44ch] text-(--soft)">{f.text}</p></div>)}</div>
      </section>
      {pictures.length > 0 && (
        <section aria-label="Pictures of its products" className="bg-(--deep) text-white">
          <div className="shell grid gap-x-10 gap-y-12 py-20 md:py-28 lg:grid-cols-2">
            {pictures.map((x, i) => <figure key={x.src} className={i === 0 ? "lg:col-span-2" : ""}><Image src={x.src} alt={x.alt} width={1600} height={1000} sizes={i === 0 ? "(min-width: 1500px) 1400px, 94vw" : "(min-width: 1024px) 46vw, 94vw"} className="h-auto w-full border border-white/15" /><figcaption className="mt-3 text-(--mist)"><span className="font-semibold text-white">{x.name}.</span> {x.caption}</figcaption></figure>)}
          </div>
        </section>
      )}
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
      {c.works && (
        <section className="border-t border-(--rule)">
          <div className="shell py-20 md:py-28">
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.035em]">In the works</h2>
            <ul className="mt-10 border-b border-(--rule)">{c.works.map((w) => <li key={w.name} className="border-t border-(--rule)"><Link href={w.href} className="group grid items-baseline gap-x-8 gap-y-2 py-7 sm:grid-cols-[minmax(0,18rem)_1fr_10rem]"><span className="text-xl font-semibold underline-offset-4 group-hover:underline">{w.name}</span><span className="max-w-[60ch] text-(--soft)">{w.text}</span><span className="font-medium sm:text-right">{w.state}</span></Link></li>)}</ul>
          </div>
        </section>
      )}
      {news.length > 0 && (
        <section className="bg-(--mist)">
          <div className="shell py-20 md:py-28">
            <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-4"><h2 className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.035em]">Latest from {c.name}</h2><Text href="/news">All news</Text></div>
            <NewsRows list={news} className="mt-10" />
          </div>
        </section>
      )}
      <Reach />
    </>
  );
}
