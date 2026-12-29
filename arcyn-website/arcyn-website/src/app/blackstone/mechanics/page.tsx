import type { ReactNode } from "react";
import { Budget, Sight, Step, Touch } from "@/components/blackstone/Demos";
import { A, Cut, Facts, H2, LEAD, Opening, pageOf } from "@/components/blackstone/Page";

export const metadata = pageOf("How engines work", "Four mechanisms inside a game engine, explained with small programs you can operate: the time for one picture, equal steps, collisions and visibility.", "/mechanics");

function Mechanism({ id, title, tone, demo, after, children }: { id: string; title: string; tone?: boolean; demo: ReactNode; after: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className={tone ? "bg-(--chalk)" : ""}>
      <div className="shell py-20 md:py-32">
        <div className="mb-12 grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1.15fr]"><h2 className={H2}>{title}</h2><div className="max-w-[58ch] space-y-4 text-lg leading-relaxed text-(--slate)">{children}</div></div>
        {demo}
        <p className="mt-8 max-w-[70ch] text-lg leading-relaxed">{after}</p>
      </div>
    </section>
  );
}

const WORDS: [string, string][] = [
  ["Frame", "One picture. A game shows many of them each second, and the engine makes every single one anew."],
  ["Frame rate", "How many pictures a second. 60 fps leaves 16.7 milliseconds for each."],
  ["Tick", "One step of the simulation. It has its own rhythm and doesn’t have to match the pictures."],
  ["Mesh", "The surface of a thing, made of triangles. On our first page you can switch it on."],
  ["Draw call", "One order to the graphics card. Few large orders are better than many small ones."],
  ["Shader", "A small program that runs on the graphics card and decides the color of each point."],
  ["Broad phase", "The quick look that sorts out what can’t possibly touch, before anything is calculated exactly."],
  ["Culling", "Leaving out what wouldn’t be seen anyway."],
];

export default function Mechanics() {
  return (
    <>
      <Opening title="How engines work"><p>Four mechanisms every engine needs, each with a small program to operate. They run in your browser, are written for this page, and show the principle. They aren’t parts of InnerRock.</p></Opening>
      <Mechanism id="time" tone title="A few thousandths of a second" demo={<Budget />} after="This is why engine developers count time and not pictures. One slow part doesn’t make a game a little slower: if the picture misses the moment the screen refreshes, it waits for the next one, and the frame rate falls to half.">
        <p>A screen with 60 pictures a second wants a new one every 16.7 milliseconds. In that time everything has to happen: reading the controller, applying the rules, moving the world, drawing it.</p>
        <p>Raise the number of pictures and watch the space get narrow. Then switch parts off.</p>
      </Mechanism>
      <Mechanism id="steps" title="Why jumps got higher on slow PCs" demo={<Step />} after="The dashed line marks the height that was reached. With equal steps, the slow PC simply takes several steps before it draws the next picture. The jump looks less smooth there, but it is the same jump.">
        <p>The simplest engine moves everything once per picture. A slow PC then takes few large steps, a fast one many small ones, and the results differ. The jump is the same, the button is the same, and the slow PC still jumps higher.</p>
        <p>The remedy: the world moves in steps of equal length, however many pictures there are.</p>
      </Mechanism>
      <Mechanism id="touch" tone title="Who touches whom?" demo={<Touch />} after="Twice as many things mean four times as many comparisons if everything is compared with everything. With a grid, the number grows far more slowly, and both ways find exactly the same pairs.">
        <p>To let things collide, an engine has to find out which ones meet. Comparing each with every other is correct, and quickly becomes too much.</p>
        <p>So the room gets a grid. Whoever stands far apart is never compared. Turn up the number and switch between the two.</p>
      </Mechanism>
      <Mechanism id="sight" title="Draw only what is seen" demo={<Sight />} after="The last step costs work of its own: the engine has to find out what hides what. It is worth it when finding out is cheaper than drawing. Weighing that is a large part of building an engine.">
        <p>A world can hold thousands of trees, and a player sees a small part of them. Whatever is behind the player’s back doesn’t need to be drawn. Neither does what stands hidden behind something else.</p>
        <p>The map shows a world from above, with the player in the middle. Green is what the engine draws.</p>
      </Mechanism>
      <section className="bg-(--chalk)"><div className="shell grid gap-x-16 gap-y-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr]"><h2 className={H2}>Words of the trade</h2><Facts rows={WORDS} /></div></section>
      <section className="bg-(--green)"><div className="shell flex flex-wrap items-end justify-between gap-x-16 gap-y-8 py-16 md:py-24"><div><h2 className={`${H2} max-w-[20ch]`}>All of this, in one engine</h2><p className={`mt-4 max-w-[46ch] ${LEAD}`}>That is what we work on. It is called InnerRock, and you can try it.</p></div><Cut href="/innerrock">InnerRock Engine 0.4.0</Cut></div></section>
      <p className="shell py-10 text-lg text-(--slate)">Did we explain something wrong, or too briefly? <A href="/contact">Tell us</A>, and we will correct it.</p>
    </>
  );
}
