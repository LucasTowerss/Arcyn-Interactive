import { ArrowRight, Orbit, Shapes, Target, TrendingUp } from "lucide-react";
import Link from "next/link";
import { ProductIcon } from "@/components/brand/ProductIcon";
import { Field } from "@/components/home/Field";
import { Purposes } from "@/components/home/Purposes";
import { ButtonLink } from "@/components/ui/Button";
import { ProductCard } from "@/components/ui/ProductCard";
import { STATUS } from "@/content/types";
import { downloadable, getProducts } from "@/lib/catalog";
import { getArticles } from "@/lib/news";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "ARCYN Interactive: software that makes gaming better",
  description: "ARCYN Interactive develops applications for PC gamers. Discover ARCYN MAX, ARCYN Launcher, ARCYN Performance and what comes next, and download what is ready today.",
  path: "/",
});

const PRINCIPLES = [
  { icon: Orbit, name: "Innovation", text: "Constantly exploring better ways to solve problems." },
  { icon: Target, name: "User-focused", text: "Building around real gamer needs." },
  { icon: Shapes, name: "Simplicity", text: "Making technology easier to use." },
  { icon: TrendingUp, name: "Evolution", text: "Continuously improving our products." },
];
/** Where the first four products float over the field, in percent of the hero. */
const PLACES = ["top-[17%] right-[41%]", "top-[24%] right-[5%]", "bottom-[5%] right-[33%]", "bottom-[11%] right-[5%]"];

export default async function Home() {
  const [products, [news]] = await Promise.all([getProducts(), getArticles()]);
  const others = products.filter((p) => !downloadable(p));
  return (
    <>
      <section className="relative isolate flex min-h-svh flex-col overflow-hidden pt-18">
        <Field className="absolute inset-0 -z-10 h-full w-full [mask-image:linear-gradient(#000_78%,transparent)]" />
        {/* Light over the field. Blending keeps it on the lines as well as between them. */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(46%_58%_at_74%_46%,rgb(50_90_220/0.3),transparent),radial-gradient(40%_50%_at_54%_92%,rgb(96_70_220/0.2),transparent)] mix-blend-screen max-lg:bg-[radial-gradient(90%_42%_at_50%_26%,rgb(50_90_220/0.34),transparent)]" />
        <ul aria-label="ARCYN products" className="absolute inset-0 hidden lg:block">
          {products.slice(0, 4).map((p, i) => (
            <li key={p.slug} className={`absolute ${PLACES[i]}`} style={{ animation: `float ${7 + i}s ease-in-out ${i * -1.7}s infinite` }}>
              <Link href={`/products/${p.slug}`} className="flex items-center gap-3 rounded-panel border border-white/12 bg-ground/60 py-2 pr-4 pl-2 backdrop-blur-md transition-colors hover:border-white/40 hover:bg-ground/80">
                <ProductIcon product={p} className="size-10" />
                <span className="text-sm leading-tight">
                  <span className="block font-semibold">{p.name}</span>
                  <span className="text-mute">{STATUS[p.status].label}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="shell pointer-events-none relative mt-auto pt-[41svh] pb-14 lg:my-auto lg:py-16">
          <div className="pointer-events-auto w-fit">
            <h1 className="display max-w-[11ch] text-[clamp(2.65rem,6.3vw,7rem)]">THE FUTURE OF GAMING STARTS HERE.</h1>
            <p className="mt-7 max-w-[46ch] text-lg text-[#c4cada] md:text-xl md:leading-relaxed">We develop innovative software and technology designed to make every gaming experience better.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/products" size="lg" className="tracking-wide">EXPLORE OUR PRODUCTS</ButtonLink>
              <ButtonLink href="#company" tone="secondary" size="lg" className="tracking-wide backdrop-blur-sm">DISCOVER ARCYN</ButtonLink>
            </div>
            {news && (
              <Link href={`/news/${news.slug}`} className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-frost hover:text-white">
                News: {news.title} <ArrowRight aria-hidden="true" className="size-[1.1em] shrink-0" />
              </Link>
            )}
          </div>
        </div>
      </section>

      <section id="company" className="section">
        <div className="shell grid gap-x-16 gap-y-8 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <h2 className="display text-[clamp(2.2rem,5vw,4.75rem)]">WE BUILD MORE THAN SOFTWARE.</h2>
          <div className="max-w-[56ch] space-y-5 text-lg text-mute">
            <p>ARCYN Interactive is a technology company focused on creating innovative applications that improve the way people experience gaming.</p>
            <p>From gaming platforms to performance tools and social applications, every ARCYN product has a purpose.</p>
            <Link href="/about" className="inline-flex min-h-11 items-center gap-2 font-semibold text-frost hover:text-white">
              About the company <ArrowRight aria-hidden="true" className="size-[1.1em]" />
            </Link>
          </div>
        </div>
        <div className="shell mt-16 md:mt-24">
          <h2 className="sr-only">Our products</h2>
          <div className="grid gap-5 md:gap-6">{products.filter((p) => downloadable(p)).map((p) => <ProductCard key={p.slug} product={p} wide />)}</div>
          {others.length > 0 && (
            <div className="mt-5 grid gap-5 md:mt-6 md:gap-6 lg:grid-cols-2">
              {others.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section border-y border-line bg-ground-2">
        <div className="shell">
          <h2 className="display max-w-[15ch] text-[clamp(2.2rem,5vw,4.75rem)]">ONE PURPOSE. DIFFERENT POSSIBILITIES.</h2>
          <p className="mt-6 mb-14 max-w-[58ch] text-lg text-mute md:mb-20">Playing on a PC raises more than one question. Each ARCYN application is made to answer one of them well, and to be useful on its own. ARCYN MAX answers them together.</p>
          <Purposes products={products} />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <h2 className="display text-[clamp(2.2rem,5vw,4.75rem)]">WHY ARCYN?</h2>
          <dl className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 md:mt-20 xl:grid-cols-4">
            {PRINCIPLES.map(({ icon: Icon, name, text }) => (
              <div key={name} className="border-t border-line-strong pt-6">
                <dt className="heading flex items-center gap-3 text-2xl">
                  <Icon aria-hidden="true" className="size-7 text-blue" strokeWidth={1.6} /> {name}
                </dt>
                <dd className="mt-3 max-w-[34ch] text-lg text-mute">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="relative isolate overflow-hidden border-t border-line">
        <div aria-hidden="true" className="absolute top-[62%] left-1/2 -z-10 h-[70rem] w-[210%] -translate-x-1/2 rounded-[50%] border-t border-blue/70 bg-[radial-gradient(60%_30%_at_50%_0%,rgb(71_123_255/0.16),transparent)] shadow-[0_-4rem_12rem_rgb(90_100_255/0.35)] md:w-[135%]" />
        <div className="shell flex flex-col items-center py-28 text-center md:py-44">
          <h2 className="display max-w-[16ch] text-[clamp(2.3rem,5.6vw,5.5rem)]">READY TO EXPERIENCE SOMETHING BETTER?</h2>
          <ButtonLink href="/products" size="lg" className="mt-10 tracking-wide">EXPLORE ARCYN</ButtonLink>
        </div>
      </section>
    </>
  );
}
