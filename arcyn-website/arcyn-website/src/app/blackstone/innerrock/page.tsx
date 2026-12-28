import { Core } from "@/components/blackstone/Marks";
import { A, Asked, Cut, Dark, Facts, H2, H3, LEAD, pageOf } from "@/components/blackstone/Page";
import { Strata } from "@/components/blackstone/Strata";
import { engine } from "@/content/blackstone";

export const metadata = pageOf("InnerRock Engine 0.1.0", "InnerRock is the game engine of BlackStone Mechanics. Version 0.1.0 is in development. What it is planned to be, and what isn’t decided yet.", "/innerrock");

const NUMBER: [string, string, string][] = [
  ["0", "Not finished", "While the first number is a zero, anything may still change, also things that worked yesterday."],
  ["1", "First stage", "The foundation: the parts that carry the others. Not a tool to finish a game with."],
  ["0", "No repairs yet", "The last number counts corrections. There can’t be any before the first version is out."],
];
const BEFORE: [string, string][] = [
  ["It starts on a PC that isn’t ours", "On our own machines everything works. That proves nothing."],
  ["It comes with something to open", "An example project that runs, can be taken apart and says what each part is for."],
  ["What is there is written down", "Every function people are meant to use has an explanation with an example."],
  ["What is missing is written down too", "A list of known limits, next to the download and not at the end of a manual."],
  ["The file can be checked", "With its size and fingerprint next to it, as everywhere in our group."],
];

export default function InnerRock() {
  return (
    <>
      <div className="shell grid items-end gap-x-16 gap-y-10 pt-16 pb-16 md:pt-28 md:pb-24 lg:grid-cols-[1fr_auto]">
        <div>
          <h1 className="text-[clamp(2.9rem,9.6vw,10rem)] leading-[0.86] font-[850] tracking-[-0.065em]">InnerRock Engine</h1>
          <p className={`mt-9 max-w-[52ch] text-(--slate) ${LEAD}`}>A game engine by BlackStone Mechanics. Version {engine.version} is in development, and this page says what we know, what we plan and what isn’t decided.</p>
        </div>
        <Core className="size-36 md:size-60" />
      </div>

      <section className="bg-(--chalk)">
        <div className="shell grid gap-x-16 gap-y-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr]">
          <h2 className={H2}>Where it stands</h2>
          <Facts rows={[["Version", engine.version], ["State", engine.state], ["Download", "Nothing to download yet"], ["Release date", "None. We will name one when we can keep it."], ["Systems it runs on", "Not announced"], ["Price and license", "Not announced"], ["Language for game rules", "Not announced"], ["Made by", <>BlackStone Mechanics, a subsidiary of <A key="l" href="/company">LuTore Corp.</A></>]]} />
        </div>
      </section>

      <Dark id="layers" seed={4}>
        <div className="shell pt-16 pb-20 md:pt-24 md:pb-32">
          <h2 className={`${H2} max-w-[18ch]`}>Six layers, one stone</h2>
          <p className="mt-5 mb-12 max-w-[60ch] text-lg text-(--slate)">What InnerRock is planned to consist of. We don’t say here how far each layer is. That will follow when there is something to show, because a bar that says 40 percent helps nobody.</p>
          <Strata />
        </div>
      </Dark>

      <section className="shell py-20 md:py-32">
        <h2 className={`${H2} max-w-[20ch]`}>What the number means</h2>
        <ol className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">{NUMBER.map(([n, t, x], i) => <li key={t}><span aria-hidden="true" className="slab tnum block text-[clamp(7rem,17vw,16rem)] leading-[0.75] font-[850] tracking-[-0.06em]">{n}{i < 2 && <span className="text-(--moss)">.</span>}</span><h3 className={`mt-8 ${H3}`}>{t}</h3><p className="mt-2 max-w-[38ch] text-lg text-(--slate)">{x}</p></li>)}</ol>
      </section>

      <section className="bg-(--chalk)">
        <div className="shell grid gap-x-16 gap-y-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr]">
          <div><h2 className={H2}>Before anyone can download it</h2><p className="mt-5 max-w-[40ch] text-lg text-(--slate)">Five things have to be true first. They matter more to us than a date.</p></div>
          <ul className="border-b border-(--seam)">{BEFORE.map(([t, x]) => <li key={t} className="border-t border-(--seam) py-6"><h3 className={H3}>{t}</h3><p className="mt-1.5 max-w-[60ch] text-lg text-(--slate)">{x}</p></li>)}</ul>
        </div>
      </section>

      <section className="shell grid gap-x-16 gap-y-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr]">
        <h2 className={H2}>Questions about InnerRock</h2>
        <Asked list={[
          ["Can I try it?", "Not yet. There is no download, no test program and no waiting list. When that changes, it will be in our news and on this page."],
          ["Which games will it be for?", "That isn’t announced. We would rather hear first what people who make games are missing."],
          ["Is the scene on the first page made with it?", "No. It is a small program written for this website, drawn by your browser. We say so because it would be easy to believe otherwise. The first real picture from InnerRock will be labeled as one."],
          ["Do the ARCYN applications use InnerRock?", "No. ARCYN Interactive is a different company of the same group, and its applications don’t need a game engine."],
          ["Why build another engine?", "Because an engine decides what a game can be, and we want to understand that decision down to the last layer instead of taking it over from someone else."],
          ["Can I tell you what I need?", <>Yes, please. <A key="c" href="/contact?type=InnerRock%20Engine">Write to us</A> about what you make and where your engine gets in your way.</>],
        ]} />
      </section>
      <section className="bg-(--green)"><div className="shell flex flex-wrap items-end justify-between gap-x-16 gap-y-8 py-16 md:py-24"><h2 className={`${H2} max-w-[18ch]`}>Curious what happens in there?</h2><Cut href="/mechanics">See how engines work</Cut></div></section>
    </>
  );
}
