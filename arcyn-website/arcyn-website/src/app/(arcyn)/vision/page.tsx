import { Ecosystem } from "@/components/Ecosystem";
import { ButtonLink } from "@/components/ui/Button";
import { PageHead } from "@/components/ui/PageHead";
import { getProducts } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Our Vision", description: "ARCYN is building several independent applications for different gaming needs. See how they fit into one ecosystem.", path: "/vision" });

export default async function Vision() {
  const products = (await getProducts()).map(({ slug, name, category, description, status, color, icon }) => ({ slug, name, category, description, status, color, icon }));
  return (
    <>
      <PageHead title="ONE ECOSYSTEM. INFINITE POSSIBILITIES.">
        <p>ARCYN aims to develop multiple applications that address different gaming needs, and to make each of them worth using by itself.</p>
      </PageHead>

      <section className="shell pt-20 pb-24 md:pt-28 md:pb-32" aria-labelledby="map">
        <h2 id="map" className="heading mb-10 text-[clamp(1.75rem,3vw,2.75rem)] md:mb-4 md:text-center">The ARCYN ecosystem</h2>
        <Ecosystem products={products} />
        <p className="mx-auto mt-6 max-w-[62ch] text-[0.9375rem] text-mute md:text-center">The lines show who makes each product. ARCYN MAX joins what Launcher, Performance and Connect do in one app.</p>
      </section>

      <section className="border-y border-line bg-ground-2">
        <div className="shell section grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <div>
            <h2 className="display text-[clamp(2rem,4vw,3.75rem)]">Independent first</h2>
            <p className="mt-6 max-w-[52ch] text-lg text-mute">Every product has to stand on its own. You will never need one ARCYN application to use another, and you can take the one that helps you and leave the rest.</p>
          </div>
          <div>
            <h2 className="display text-[clamp(2rem,4vw,3.75rem)]">Better together</h2>
            <p className="mt-6 max-w-[52ch] text-lg text-mute">Some people want everything in one place. ARCYN MAX is one app for games, PC and friends, and all applications share one ARCYN account.</p>
          </div>
        </div>
      </section>

      <section className="section shell grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.1fr]">
        <h2 className="display text-[clamp(2rem,4vw,3.75rem)]">Why we do it</h2>
        <div className="max-w-[60ch] space-y-6 text-lg text-mute md:text-xl md:leading-relaxed">
          <p>ARCYN Interactive exists to improve the gaming experience through innovative software, intelligent tools, and technology designed around gamers.</p>
          <p>We believe that gaming technology should be accessible, efficient, intuitive, and constantly evolving.</p>
          <ButtonLink href="/products" size="lg" className="mt-3">See the products</ButtonLink>
        </div>
      </section>
    </>
  );
}
