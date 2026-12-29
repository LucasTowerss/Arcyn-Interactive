import Image from "next/image";
import Link from "next/link";
import { Touch } from "@/components/blackstone/Demos";
import { Hero } from "@/components/blackstone/Hero";
import { Core } from "@/components/blackstone/Marks";
import { A, Cut, Dark, H2, H3, LEAD, pageOf } from "@/components/blackstone/Page";
import { Strata } from "@/components/blackstone/Strata";
import { site } from "@/config/site";
import { blackstoneNews, engine } from "@/content/blackstone";
import { formatDate } from "@/lib/format";

export const metadata = pageOf("BlackStone Mechanics", "BlackStone Mechanics develops game engines. Its first one, InnerRock Engine 0.5.0, is out in Early Access for Windows. A subsidiary of LuTore Corp.", "/");

const WAYS: [string, string][] = [
  ["Built from below", "What carries the rest comes first. A beautiful light on a weak foundation has to be built twice."],
  ["Time is counted", "A picture has a few thousandths of a second. Each part of an engine has to know how many of them it takes."],
  ["The same result everywhere", "A game should play the same on a slow PC and on a fast one. That is decided deep inside the engine, not at the end."],
  ["Nothing shown that isn’t there", "No staged pictures, no numbers nobody measured. If something is planned, we call it planned."],
];

export default function Home() {
  return (
    <>
      <Hero>
        <h1 className="max-w-[12ch] text-[clamp(2.6rem,6.1vw,6.6rem)] leading-[0.94] font-[850] tracking-[-0.06em]">We build what games stand on.</h1>
        <p className={`mt-7 max-w-[31ch] md:max-w-[36ch] ${LEAD}`}>BlackStone Mechanics develops game engines. Our first one is called InnerRock, and you can try it now.</p>
        <div className="mt-9 mb-14 flex flex-wrap gap-3"><Cut href="/innerrock">InnerRock Engine {engine.version}</Cut><Cut href="/mechanics" tone="green">See how engines work</Cut></div>
      </Hero>

      <section className="bg-(--chalk)">
        <div className="shell grid gap-x-16 gap-y-10 py-24 md:py-36 lg:grid-cols-[1fr_1.25fr]">
          <h2 className={H2}>The part of a game nobody sees</h2>
          <div className={`max-w-[56ch] space-y-6 ${LEAD}`}>
            <p>Someone presses a button, and a figure jumps. Between those two moments, a program reads the button, moves the figure, checks what it touches, finds out what is in view, lights it, draws it and plays the sound. Then it starts again, sixty times a second or more.</p>
            <p>That program is the engine. It is the same for a hundred different games, and each of them is only as steady as the engine underneath. Building it is what we do.</p>
            <p><A href="/company">More about the company</A></p>
          </div>
        </div>
      </section>

      <Dark seed={2}>
        <div className="shell grid items-center gap-x-16 gap-y-12 pt-16 pb-20 md:pt-24 md:pb-28 lg:grid-cols-[auto_1fr]">
          <Core className="size-40 text-white md:size-72" />
          <div>
            <h2 className="text-[clamp(2.6rem,7vw,6.75rem)] leading-[0.92] font-[850] tracking-[-0.06em]">InnerRock Engine</h2>
            <p className={`mt-6 max-w-[48ch] text-(--slate) ${LEAD}`}>Our first engine, and the one everything here is about. Water, landscapes, materials and light, with an editor made to be understood and scripts in C++. Version {engine.version} is an early one, and free to download.</p>
            <dl className="mt-9 flex flex-wrap gap-x-14 gap-y-5">{([["Version", engine.version], ["State", engine.state], ["Download", "For Windows"]] as const).map(([k, v]) => <div key={k}><dt className="text-(--slate)">{k}</dt><dd className="slab text-2xl font-bold tracking-[-0.035em]">{v}</dd></div>)}</dl>
            <div className="mt-10"><Cut href="/innerrock" tone="green">See it and download it</Cut></div>
          </div>
        </div>
        <figure className="shell pb-16 md:pb-24"><Image src="/images/blackstone/innerrock-surf.webp" alt="Breaking waves with white foam on a sandy beach, wooden crates floating behind them" width={1280} height={720} sizes="94vw" className="h-auto w-full" /><figcaption className="mt-3 text-(--slate)">A picture from InnerRock, calculated by the engine.</figcaption></figure>
        <div className="shell border-t border-(--seam) pt-16 pb-20 md:pt-24 md:pb-28">
          <h2 className={`${H2} max-w-[18ch]`}>A cut through an engine</h2>
          <p className="mt-5 mb-10 max-w-[56ch] text-lg text-(--slate)">Six layers, from what people touch down to what carries it all. Choose one. This is how engines are built in general, and InnerRock has all six.</p>
          <Strata />
        </div>
      </Dark>

      <section className="shell py-20 md:py-32">
        <div className="mb-12 grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1fr] lg:items-end"><h2 className={H2}>Good engines ask fewer questions</h2><p className="max-w-[54ch] text-lg text-(--slate)">Hundreds of things in a room, and any of them could touch another. Compare all of them and you ask a hundred thousand questions for one picture. Compare neighbors only, and the same answer costs almost nothing. Switch between the two.</p></div>
        <Touch />
        <p className="mt-8 text-lg"><A href="/mechanics">Three more of these: time, jumps and what a player really sees</A></p>
      </section>

      <section className="bg-(--chalk)">
        <div className="shell py-20 md:py-32">
          <h2 className={H2}>How we work</h2>
          <ul className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">{WAYS.map(([t, x]) => <li key={t}><h3 className="text-[clamp(1.5rem,2.4vw,2.1rem)] leading-tight font-bold tracking-[-0.04em]">{t}</h3><p className="mt-3 max-w-[48ch] text-lg text-(--slate)">{x}</p></li>)}</ul>
        </div>
      </section>

      <section className="shell grid gap-x-16 gap-y-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr]">
        <h2 className={H2}>News</h2>
        <ul className="border-b border-(--stone)">{blackstoneNews.slice(0, 3).map((a) => <li key={a.slug} className="border-t border-(--stone)"><Link href={`/news#${a.slug}`} className="group block py-7"><time dateTime={a.date} className="text-(--slate)">{formatDate(a.date)}</time><h3 className="mt-1 text-[clamp(1.4rem,2.3vw,2rem)] leading-tight font-bold tracking-[-0.04em] underline-offset-4 group-hover:underline">{a.title}</h3><p className="mt-2 max-w-[60ch] text-lg text-(--slate)">{a.summary}</p></Link></li>)}</ul>
      </section>

      <section className="bg-(--green)">
        <div className="shell flex flex-wrap items-end justify-between gap-x-16 gap-y-10 py-20 md:py-28">
          <div><h2 className={`${H2} max-w-[17ch]`}>Making a game, or thinking about one?</h2><p className={`mt-5 max-w-[46ch] ${LEAD}`}>Try InnerRock, or tell us what your engine keeps you from doing. It is the most useful thing we can read right now.</p></div>
          <Cut href="/contact">Write to us</Cut>
        </div>
      </section>
      <section className="bg-(--chalk)"><p className="shell py-10 text-lg"><span className={`slab ${H3}`}>Part of LuTore Corp.</span> <span className="text-(--slate)">Next to us in the group: <A href={site.address}>ARCYN Interactive</A>, which makes applications for people who play.</span></p></section>
    </>
  );
}
