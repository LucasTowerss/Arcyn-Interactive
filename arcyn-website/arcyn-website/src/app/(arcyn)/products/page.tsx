import { PageHead } from "@/components/ui/PageHead";
import { ProductCard } from "@/components/ui/ProductCard";
import { STATUS } from "@/content/types";
import { downloadable, getProducts } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Products", description: "The ARCYN applications: MAX, which joins everything in one app, Launcher, a library for all your games, Performance, which shows what your PC is doing, and Connect, for messages and friends.", path: "/products" });

export default async function Products() {
  const products = await getProducts();
  const others = products.filter((p) => !downloadable(p));
  const used = [...new Set(products.map((p) => p.status))];
  return (
    <>
      <PageHead title="ONE COMPANY. INDEPENDENT APPLICATIONS.">
        <p>ARCYN MAX brings everything together in one app. The others each solve one problem and work on their own. Use what you need.</p>
      </PageHead>
      <section className="shell py-16 md:py-24">
        <h2 className="sr-only">All products</h2>
        <div className="grid gap-5 md:gap-6">{products.filter((p) => downloadable(p)).map((p) => <ProductCard key={p.slug} product={p} wide />)}</div>
        {others.length > 0 && (
          <div className="mt-5 grid gap-5 md:mt-6 md:gap-6 lg:grid-cols-2">
            {others.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        )}
        <dl className="mt-14 grid gap-x-10 gap-y-4 text-mute sm:grid-cols-2">
          {used.map((s) => (
            <div key={s}>
              <dt className="inline font-semibold text-ink">{STATUS[s].label}: </dt>
              <dd className="inline">{STATUS[s].note}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
