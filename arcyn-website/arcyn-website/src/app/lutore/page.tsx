import Image from "next/image";
import Link from "next/link";
import { ProductIcon } from "@/components/brand/ProductIcon";
import { Torus } from "@/components/lutore/Emblem";
import { NewsRows } from "@/components/lutore/News";
import { Go, groupMetadata, Reach, Text, TITLE } from "@/components/lutore/Page";
import { Fault } from "@/components/blackstone/Marks";
import { site } from "@/config/site";
import { engine } from "@/content/blackstone";
import { STATUS } from "@/content/types";
import { groupFacts, groupNews } from "@/lib/group";

export const metadata = groupMetadata("LuTore Corp.", "LuTore Corp. is the parent company of ARCYN Interactive and BlackStone Mechanics. It develops and owns companies in software and gaming technology.", "/");

const ROLE: [string, string][] = [
  ["It owns", "LuTore Corp. holds its companies for the long run. They are built to stay, not to be passed on."],
  ["It develops", "New companies begin here: with an idea, a clear task, and the software to carry it out."],
  ["It connects", "What one company learns about technology, design and people is there for the next one."],
];
const WAYS: [string, string][] = [
  ["People decide, software proposes", "A program shows what it wants to change, why, and what speaks against it. Nothing happens before someone agrees, and changed settings can be put back."],
  ["No invented numbers", "What can’t be measured stays empty. No product of the group promises a result it hasn’t measured on that very PC."],
  ["Private by construction", "Messages are locked on the sender’s device and opened on the receiver’s. We designed them so that we can’t read them ourselves."],
  ["Updates that prove their origin", "Every ARCYN application checks a signature before it installs a new version. A changed file is refused, wherever it came from."],
];

export default async function Home() {
  const [facts, news] = await Promise.all([groupFacts(), groupNews(4)]);
  const counted: [string, string][] = [
    [String(facts.companies), facts.companies === 1 ? "company, wholly focused on software for players" : "companies in software and gaming technology"],
    [String(facts.released.length), "applications released, and one more announced"],
    [String(facts.versions), "versions published since the first one"],
    [String(facts.platforms.length), `systems: ${facts.platforms.join(" and ")}`],
  ];
  if (facts.planned.length !== 1) counted[1] = [String(facts.released.length), "applications released"];
  return (
    <>
      <section className="relative overflow-hidden bg-(--deep) text-white">
        <Torus className="absolute top-1/2 left-[62%] h-[150%] -translate-x-[18%] -translate-y-1/2 text-[#7fc4bd] max-lg:left-[46%] max-lg:h-[118%] max-lg:opacity-55 max-sm:-top-10 max-sm:left-[34%] max-sm:h-[62%] max-sm:translate-y-0" />
        <div className="shell relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-end pt-40 pb-16 md:pb-24">
          <h1 className="max-w-[13ch] text-[clamp(2.9rem,8.2vw,8rem)] leading-[0.96] font-semibold tracking-[-0.045em]">We build companies that build technology.</h1>
          <p className="mt-8 max-w-[46ch] text-xl leading-normal text-(--mist) md:text-2xl md:leading-normal">LuTore Corp. is the parent company of ARCYN Interactive and BlackStone Mechanics. We develop and own companies in software and gaming, and plan them for the long term.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Go href="/companies" tone="light">See our companies</Go>
            <Go href="/about" tone="line">About LuTore Corp.</Go>
          </div>
        </div>
      </section>

      <section className="shell grid gap-x-16 gap-y-12 py-24 md:py-36 lg:grid-cols-[1fr_1.35fr]">
        <h2 className={TITLE}>About Us</h2>
        <div>
          <p className="max-w-[34ch] text-[clamp(1.4rem,2.3vw,2rem)] leading-snug tracking-[-0.015em]">LuTore Corp. is a corporate organization. It doesn’t sell a product. It creates the companies that do, gives them a direction, and stays responsible for them.</p>
          <dl className="mt-14 grid gap-x-10 gap-y-9 sm:grid-cols-3">
            {ROLE.map(([name, text]) => <div key={name} className="border-t-2 border-(--deep) pt-4"><dt className="text-xl font-semibold">{name}</dt><dd className="mt-2 text-(--soft)">{text}</dd></div>)}
          </dl>
          <p className="mt-12"><Text href="/about">How the group is organized</Text></p>
        </div>
      </section>

      <section aria-labelledby="today" className="border-t border-(--rule)">
        <div className="shell py-20 md:py-28">
          <h2 id="today" className={TITLE}>The group today</h2>
          <dl className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
            {counted.map(([n, text]) => <div key={text} className="flex flex-col-reverse justify-end"><dt className="mt-3 max-w-[22ch] text-lg text-(--soft)">{text}</dt><dd className="tnum text-[clamp(4.5rem,9vw,8.5rem)] leading-[0.85] font-semibold tracking-[-0.055em] text-(--sign)">{n}</dd></div>)}
          </dl>
          <p className="mt-12 max-w-[60ch] text-(--soft)">Counted from the public release history of our companies each time this site is published. These are the applications of ARCYN Interactive. The engine of BlackStone Mechanics is a tool for developers and isn’t counted here. LuTore Corp. is at its beginning, and these numbers say so.</p>
        </div>
      </section>

      <section aria-labelledby="companies" className="bg-(--deep) text-white">
        <div className="shell pt-20 md:pt-28">
          <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.35fr_1fr]">
            <h2 id="companies" className="text-[clamp(2.6rem,6.6vw,6.25rem)] leading-[0.98] font-semibold tracking-[-0.045em]">ARCYN Interactive</h2>
            <div><p className="max-w-[46ch] text-xl text-(--mist)">It makes applications for people who play on a PC: separate programs, one account, one design language.</p><p className="mt-5"><Link href="/companies/arcyn-interactive" className="font-medium underline decoration-1 underline-offset-4 hover:decoration-2">Read the company profile</Link></p></div>
          </div>
          <Image src="/images/launcher-3/home.webp" alt="ARCYN Launcher: game covers standing along a curved horizon" width={1600} height={1000} sizes="(min-width: 1500px) 1400px, 94vw" className="mt-14 h-auto w-full border border-white/15" />
        </div>
        <ul className="shell pb-20 md:pb-28">
          {facts.products.map((p) => (
            <li key={p.slug} className="border-b border-white/20">
              <Link href={`${site.address}/products/${p.slug}`} className="group grid items-center gap-x-8 gap-y-2 py-7 sm:grid-cols-[4rem_minmax(0,17rem)_1fr_8.5rem]">
                <ProductIcon product={p} className="size-14" />
                <span className="text-xl font-semibold underline-offset-4 group-hover:underline">{p.name}</span>
                <span className="max-w-[58ch] text-(--mist)">{p.description}</span>
                <span className="font-medium sm:text-right">{STATUS[p.status].label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="blackstone">
        <div className="shell pt-20 md:pt-28">
          <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.35fr_1fr]">
            <h2 id="blackstone" className="text-[clamp(2.6rem,6.6vw,6.25rem)] leading-[0.98] font-semibold tracking-[-0.045em]">BlackStone Mechanics</h2>
            <div><p className="max-w-[46ch] text-xl text-(--soft)">It develops game engines, the software underneath a game. The newest company of the group, and the one for people who build games.</p><p className="mt-5"><Text href="/companies/blackstone-mechanics">Read the company profile</Text></p></div>
          </div>
          <Image src="/images/blackstone/stone.webp" alt="Black basalt columns rising out of the mist, the scene on the website of BlackStone Mechanics" width={2000} height={1125} sizes="(min-width: 1500px) 1400px, 94vw" className="mt-14 h-auto w-full" />
        </div>
        <div className="shell pb-20 md:pb-28">
          <Link href={`${site.blackstone.href}/innerrock`} className="group grid items-center gap-x-8 gap-y-2 border-b border-(--rule) py-7 sm:grid-cols-[4rem_minmax(0,17rem)_1fr_8.5rem]">
            <span className="grid size-14 place-items-center bg-[#121414] text-white"><Fault className="size-8" /></span>
            <span className="text-xl font-semibold underline-offset-4 group-hover:underline">{engine.name} {engine.version}</span>
            <span className="max-w-[58ch] text-(--soft)">{engine.summary}</span>
            <span className="font-medium sm:text-right">{engine.state}</span>
          </Link>
        </div>
      </section>

      <section aria-labelledby="ways" className="border-t border-(--rule)"><div className="shell py-24 md:py-36">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
          <h2 id="ways" className={`${TITLE} max-w-[16ch]`}>What every company of ours has to keep</h2>
          <p className="flex flex-wrap gap-x-8 gap-y-2"><Text href="/principles">Our principles</Text><Text href="/technology">The technology behind them</Text></p>
        </div>
        <ul className="mt-14 grid gap-x-16 md:grid-cols-2">
          {WAYS.map(([name, text]) => <li key={name} className="border-t-2 border-(--deep) pt-5 pb-12"><h3 className="text-2xl leading-tight font-semibold tracking-[-0.02em]">{name}</h3><p className="mt-3 max-w-[50ch] text-lg text-(--soft)">{text}</p></li>)}
        </ul>
      </div></section>

      <section aria-labelledby="news" className="bg-(--mist)">
        <div className="shell py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-4"><h2 id="news" className={TITLE}>News from the group</h2><Text href="/news">All news</Text></div>
          <NewsRows list={news} className="mt-12" />
        </div>
      </section>

      <section aria-labelledby="vision" className="shell py-24 md:py-36">
        <h2 id="vision" className="text-2xl font-semibold tracking-[-0.02em]">Our Vision</h2>
        <p className="mt-6 max-w-[22ch] text-[clamp(2.2rem,5.6vw,5.25rem)] leading-[1.03] font-medium tracking-[-0.035em] text-(--sign)">A group of technology companies that outlasts any single product.</p>
        <p className="mt-10"><Text href="/vision">Where we want to go</Text></p>
      </section>
      <Reach />
    </>
  );
}
