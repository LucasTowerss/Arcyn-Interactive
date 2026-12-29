import Link from "next/link";
import { Fault } from "@/components/blackstone/Marks";
import { A, Asked, Cut, Dark, Facts, H2, LEAD, Opening, pageOf } from "@/components/blackstone/Page";
import { Mark, MarkDefs } from "@/components/brand/Mark";
import { Emblem } from "@/components/lutore/Emblem";
import { site } from "@/config/site";
import { engine } from "@/content/blackstone";

export const metadata = pageOf("Company", "BlackStone Mechanics is the game engine developer of LuTore Corp. What it does, and how it belongs to the group.", "/company");

export default function Company() {
  return (
    <>
      <Opening title="A company for the part underneath"><p>BlackStone Mechanics develops game engines, and nothing else. It is a subsidiary of LuTore Corp.</p></Opening>
      <section className="bg-(--chalk)">
        <div className="shell grid gap-x-16 gap-y-10 py-20 md:py-28 lg:grid-cols-[1fr_1.25fr]">
          <h2 className={H2}>Why a company of its own</h2>
          <div className={`max-w-[56ch] space-y-6 ${LEAD}`}>
            <p>An engine takes long to build and is used for a long time. It is made for people who make games, not for people who play them, and it is measured by things most players never hear about.</p>
            <p>That calls for its own name, its own plan and its own patience. So the work on engines doesn’t happen on the side of something else. It has a company.</p>
          </div>
        </div>
      </section>
      <section className="shell grid gap-x-16 gap-y-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr]">
        <h2 className={H2}>In short</h2>
        <Facts rows={[["Name", "BlackStone Mechanics"], ["Field", "Game engine development"], ["Belongs to", <A key="l" href={site.parent.href}>LuTore Corp.</A>], ["Works on", <><A key="i" href="/innerrock">{engine.name} {engine.version}</A>, {engine.state.toLowerCase()}</>], ["Released products", `${engine.name}, first version since December 28, 2026`], ["Contact", <A key="c" href="/contact">The form on this website</A>]]} />
      </section>
      <Dark seed={6}>
        <div className="shell pt-14 pb-20 md:pt-24 md:pb-28">
          <h2 className={H2}>Its place in the group</h2>
          <div className="mt-12 grid gap-1 md:grid-cols-2">
            <Link href={site.parent.href} className="group flex items-center gap-6 bg-[#1e2324] p-8 md:col-span-2"><Emblem className="size-14 shrink-0" /><span><span className="slab block text-2xl font-bold tracking-[-0.035em] group-hover:underline">LuTore Corp.</span><span className="text-(--slate)">The parent company. It founds companies in software and gaming technology and owns them.</span></span></Link>
            <div className="flex items-center gap-6 bg-(--green) p-8 text-[#121414]"><Fault className="size-14 shrink-0" /><span><span className="slab block text-2xl font-bold tracking-[-0.035em]">BlackStone Mechanics</span>For people who make games: the engine.</span></div>
            <Link href={site.address} className="group flex items-center gap-6 bg-[#1e2324] p-8"><MarkDefs /><Mark className="size-14 shrink-0" /><span><span className="slab block text-2xl font-bold tracking-[-0.035em] group-hover:underline">ARCYN Interactive</span><span className="text-(--slate)">For people who play them: launcher, performance, messages.</span></span></Link>
          </div>
          <p className="mt-8 max-w-[62ch] text-lg text-(--slate)">Both companies follow <A href={`${site.parent.href}/principles`}>the principles of the group</A>: people have the last word, privacy comes first, and a number that wasn’t measured isn’t shown.</p>
        </div>
      </Dark>
      <section className="shell grid gap-x-16 gap-y-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr]">
        <h2 className={H2}>Questions about the company</h2>
        <Asked list={[
          ["Do you make games?", "No. We make what games are built with. What someone builds is theirs."],
          ["Are you looking for people?", <>There are no open positions on this website at the moment. If engines are your field, <A key="c" href="/contact">write to us</A> all the same.</>],
          ["Can I use your name or logo?", <>For an article about us, yes. For anything else, please <A key="p" href="/contact?type=Press">ask first</A>.</>],
        ]} />
      </section>
      <section className="bg-(--green)"><div className="shell flex flex-wrap items-end justify-between gap-x-16 gap-y-8 py-16 md:py-24"><h2 className={`${H2} max-w-[18ch]`}>Partnership, press or a good question?</h2><Cut href="/contact">Write to us</Cut></div></section>
    </>
  );
}
