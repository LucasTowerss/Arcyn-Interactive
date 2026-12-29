import Link from "next/link";
import { groupMetadata, Part, Reach, Text } from "@/components/lutore/Page";
import { site } from "@/config/site";
import { engine } from "@/content/blackstone";
import { groupFacts } from "@/lib/group";

export const metadata = groupMetadata("Our Vision", "Where LuTore Corp. wants to go: software people keep, gaming in more than one place, and room for the next company.", "/vision");

const AHEAD: [string, string][] = [
  ["Software people keep", "Technology companies are judged by what they ship. Ours should make programs that are still good years later: quick to open, easy to understand, and as light on the last day as on the first."],
  ["Gaming, in more than one place", "Applications for players come first. Tools for the people who make games, and the technology underneath, belong to the same industry. We want to work on all three."],
  ["Room for the next company", "LuTore Corp. is set up so that new gaming companies and technology ventures can join as equals, each with its own name and its own work."],
];

export default async function Vision() {
  const facts = await groupFacts();
  return (
    <>
      <section className="bg-(--deep) text-white">
        <div className="shell py-20 md:py-36">
          <h1 className="text-2xl font-semibold tracking-[-0.02em]">Our Vision</h1>
          <p className="mt-8 max-w-[17ch] text-[clamp(2.7rem,8.2vw,8rem)] leading-[0.98] font-semibold tracking-[-0.045em]">A group of technology companies that outlasts any single product.</p>
        </div>
      </section>
      <div className="shell py-20 md:py-28">
        <p className="max-w-[36ch] text-[clamp(1.5rem,2.8vw,2.5rem)] leading-snug tracking-[-0.02em]">Products come and go. What stays is a way of working, the people who trust it, and companies that are allowed to grow slowly.</p>
        <div className="mt-20 grid gap-x-16 gap-y-12 lg:grid-cols-3">{AHEAD.map(([name, text]) => <div key={name} className="border-t-2 border-(--deep) pt-5"><h2 className="text-2xl leading-tight font-semibold tracking-[-0.02em]">{name}</h2><p className="mt-3 max-w-[46ch] text-lg text-(--soft)">{text}</p></div>)}</div>
      </div>

      <Part title="From here to there" tone="mist">
        <ol className="grid gap-12">
          <li><h3 className="text-2xl font-semibold tracking-[-0.02em]">Now: applications that work together</h3><p className="mt-3 max-w-[62ch] text-lg text-(--soft)">{facts.released.map((p, i) => <span key={p.slug}>{i > 0 && (i === facts.released.length - 1 ? " and " : ", ")}<Text href={`${site.address}/products/${p.slug}`}>{p.name}</Text></span>)} are released, share one account and are improved in short steps.</p></li>
          <li><h3 className="text-2xl font-semibold tracking-[-0.02em]">Just begun: an engine for games</h3><p className="mt-3 max-w-[62ch] text-lg text-(--soft)">BlackStone Mechanics develops <Text href={`${site.blackstone.href}/innerrock`}>{engine.name} {engine.version}</Text>. The first version is out in Early Access, and the work on it goes on.</p></li>
          {facts.planned.length > 0 && <li><h3 className="text-2xl font-semibold tracking-[-0.02em]">Next: a wider ecosystem</h3><p className="mt-3 max-w-[62ch] text-lg text-(--soft)">{facts.planned.map((p) => <span key={p.slug}><Link href={`${site.address}/products/${p.slug}`} className="font-medium text-(--sign) underline underline-offset-4">{p.name}</Link> is planned: {p.description.charAt(0).toLowerCase() + p.description.slice(1)}</span>)} There is no date yet, and nothing to download.</p></li>}
          <li><h3 className="text-2xl font-semibold tracking-[-0.02em]">Later: more companies</h3><p className="mt-3 max-w-[62ch] text-lg text-(--soft)">BlackStone Mechanics was the first to join ARCYN Interactive. When another task needs a company of its own, it gets one. <Text href="/companies">What that takes</Text> is written down already.</p></li>
        </ol>
      </Part>
      <Reach />
    </>
  );
}
