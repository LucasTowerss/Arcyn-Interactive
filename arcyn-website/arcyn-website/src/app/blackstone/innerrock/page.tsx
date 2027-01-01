import Image from "next/image";
import { Core } from "@/components/blackstone/Marks";
import { A, Asked, Cut, Dark, Facts, Get, H2, H3, LEAD, pageOf } from "@/components/blackstone/Page";
import { Strata } from "@/components/blackstone/Strata";
import { engine } from "@/content/blackstone";
import { formatSize } from "@/lib/format";
import { installerFacts } from "@/lib/installers";

export const metadata = pageOf("InnerRock Engine 0.6.0", "InnerRock is a game engine for Windows by BlackStone Mechanics. Download the Early Access version 0.6.0, see what it can do, and read what it can’t do yet.", "/innerrock");

const DOES: [string, string][] = [
  ["A character from the first minute", "A crash-test dummy with a body that bends like one. It walks, runs, sprints and jumps with movements recorded from people, fitted to its real speed, so its feet don’t slide. It also swims, dives and treads water. It leaves footprints in sand. Put your own model in its place whenever you like."],
  ["The camera is yours to set", "The wheel zooms from far away into the eyes, and holding the right mouse button looks around. Change the button, the distances and the speed in the editor or from a script."],
  ["Water you can choose", "From a simple animated surface to physically simulated waves, with foam, reflections and clear shallows. Waves break at the shore, the sun glitters on wind ripples, and light dances on the sea floor. Water presses on every wet part of a body: wood tilts and rolls, waves carry things along, and hard hits throw drops."],
  ["Landscapes in one click", "Hills, mountains, an island, a canyon, dunes, a river valley or a plain. Every number makes another one. Then raise, smooth, erode, paint and plant with brushes. Up close the ground has real depth, and stones, twigs and fallen leaves lie on it as objects."],
  ["Materials that fit together", "49 of them, from oak and granite to rusted metal, many made from scans of the real thing. The grain of wood lines up between objects that touch, without you doing anything."],
  ["Light and weather", "Sun and sky for every hour, volumetric clouds that build towers, drift and change, light that bounces off things, rain-wet ground. Shadows can be switched off for each object."],
  ["Screens for your game", "Place texts, buttons and bars where you want them, right on top of the picture, and connect them to values in your game."],
  ["C++ you can read", "Scripts are short C++ files. The compiler comes with the installer, and mistakes are explained in plain words with the line they are in."],
  ["Made to be found", "Press Ctrl and K and type what you want to do. Everything can be undone, and the history shows each step by its name."],
  ["A finished program", "One button turns a project into a Windows program that others can start without InnerRock."],
];
const LIMITS: [string, string][] = [
  ["Its speed isn’t measured yet", "We tested it with a graphics driver that runs on the processor, not on a range of graphics cards. So we name no frame rate and no minimum PC. If it is slow, choose a lower quality with the gauge at the top right."],
  ["Windows will probably warn you", "The installer isn’t signed yet. Compare its fingerprint with the one next to the download if you want to be sure that it is ours."],
  ["The first Play takes longer", "The first time a script runs, the C++ compiler prepares itself. That can take a minute or more."],
  ["A crash we couldn’t find", "Someone saw an earlier version close when pressing Play. We couldn’t make it happen. Errors in a game now stop only the game, and details are kept in the file InnerRock-error.txt in the temporary folder of Windows. Please send us what it says."],
  ["Some parts are barely tested", "Controllers, sounds and imported 3D models are in this version, but we haven’t tried them widely."],
  ["It doesn’t update itself", "New versions appear here and in our news. Installing one over the old one leaves your projects alone."],
  ["There is no manual", "The editor has a help page, and the header file InnerRock.h explains what scripts can use. The editor speaks English only."],
  ["There is no multiplayer", "Nothing for games over a network is built in."],
];
const NUMBER: [string, string, string][] = [
  ["0", "Not finished", "While the first number is a zero, anything may still change, also things that worked yesterday. Keep copies of your projects."],
  ["6", "Sixth version", "It counts up when something new comes in. The sixth one brought a new body, recorded movements and sharper trees in the distance."],
  ["0", "No corrections yet", "The last number counts them. Tell us what goes wrong, and it will become a one."],
];
const picture = (name: string, alt: string, text: string, width = 1280, height = 720) => ({ src: `/images/blackstone/innerrock-${name}.webp`, alt, text, width, height });
const SEEN = [
  picture("surf-2", "A wave of white foam rolling over clear green water towards a beach, crates floating behind it", "The Island example. White water rolls to the shore."),
  picture("sprint", "The dummy in the middle of a long stride, running from grass onto fallen leaves between trees", "The character sprints, with movements recorded from people."),
  picture("shore-2", "The dummy walking through high grass above a beach, crates floating in the waves behind it", "A walk above the beach in the Island example."),
  picture("bark", "A thick tree trunk with deep furrows in its bark, sunlight falling on it", "Bark has real furrows, with shadows in them."),
  picture("crawl", "The dummy swimming a crawl, seen from below the surface, with rays of sunlight in the water", "A crawl, seen from below."),
  picture("portrait", "The dummy close up in front of a valley with pines and leafy trees", "Trees keep their twigs and needles in the distance."),
  picture("river-2", "A wide river between green banks with trees", "The River valley example."),
  picture("evening-2", "The low sun glittering on the sea, a green wave with light shining through its crest", "The evening sun shines through the crest of a wave."),
  picture("forest-3", "The dummy between birches, oaks and pines on a slope covered with leaves, a river behind the trees", "The forest in the River valley example."),
  picture("wood", "A dark wooden table in front of a wall of light wooden boards", "Wood: the grain runs on from board to board.", 960, 540),
];

export default async function InnerRock() {
  const file = (await installerFacts({ version: engine.version, date: "2026-12-31", notes: [], installer: { url: engine.download, platform: "Windows" } }))!;
  return (
    <>
      <div className="shell grid items-end gap-x-16 gap-y-10 pt-16 pb-16 md:pt-28 md:pb-24 lg:grid-cols-[1fr_auto]">
        <div>
          <h1 className="text-[clamp(2.9rem,9.6vw,10rem)] leading-[0.86] font-[850] tracking-[-0.065em]">InnerRock Engine</h1>
          <p className={`mt-9 max-w-[52ch] text-(--slate) ${LEAD}`}>A game engine by BlackStone Mechanics. For Windows, with realistic water, landscapes in one click, scripts in C++ and an editor made to be understood. Version {engine.version} is in Early Access.</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4"><Get href={engine.download}>Download for Windows</Get><p className="text-(--slate)">Version {engine.version}, {formatSize(file.size!)}. <A href="#limits">Known limits</A></p></div>
        </div>
        <Core className="size-36 md:size-60" />
      </div>

      <figure className="shell pb-20 md:pb-28"><Image src="/images/blackstone/innerrock-editor-6.webp" priority alt="The InnerRock editor: the list of objects on the left, a beach with breaking waves and floating crates in the middle, the settings of the player and its camera on the right, materials below" width={1440} height={860} sizes="94vw" className="h-auto w-full" /><figcaption className="mt-3 text-(--slate)">The editor with the Island example, one of the projects you can start from.</figcaption></figure>

      <section className="bg-(--chalk)">
        <div className="shell py-20 md:py-32">
          <h2 className={`${H2} max-w-[18ch]`}>What it can do today</h2>
          <ul className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">{DOES.map(([n, x]) => <li key={n}><h3 className="text-[clamp(1.5rem,2.4vw,2.1rem)] leading-tight font-bold tracking-[-0.04em]">{n}</h3><p className="mt-3 max-w-[50ch] text-lg text-(--slate)">{x}</p></li>)}</ul>
          <div className="mt-20 grid gap-x-6 gap-y-10 md:grid-cols-2">{SEEN.map((s) => <figure key={s.src}><Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(min-width: 768px) 46vw, 94vw" className="h-auto w-full" /><figcaption className="mt-3 text-(--slate)">{s.text}</figcaption></figure>)}</div>
          <p className="mt-8 max-w-[70ch] text-(--slate)">All pictures on this page were made by InnerRock. Its scans of bark, rock, ground and leaves come from Poly Haven and ambientCG, whose authors gave them to everyone (CC0). The movements of the character are made from recordings of mocap.cs.cmu.edu, a database created with funding from NSF EIA-0196217.</p>
        </div>
      </section>

      <section id="download" className="shell grid scroll-mt-24 gap-x-16 gap-y-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr]">
        <div><h2 className={H2}>Download</h2><p className="mt-5 mb-8 max-w-[40ch] text-lg text-(--slate)">It installs for you alone and needs no administrator. The C++ compiler is included.</p><Get href={engine.download} tone="stone">Download for Windows</Get></div>
        <Facts rows={[["Version", `${engine.version}, ${engine.state}`], ["File", <span key="f" className="break-all">{file.fileName}</span>], ["Size", formatSize(file.size!)], ["Fingerprint (SHA-256)", <code key="s" className="text-[0.95rem] break-all">{file.sha256}</code>], ["Systems it runs on", "Windows 10 and 11, 64-bit, with a graphics card that supports Vulkan. Without it, DirectX 12 is used, which we haven’t tested yet."], ["Language for game rules", "C++"], ["Price and license", "Nothing to pay for this version. You may make games with it. You may not sell or pass on the engine itself. The installer shows the full terms."], ["Made by", <>BlackStone Mechanics, a subsidiary of <A key="l" href="/company">LuTore Corp.</A></>]]} />
      </section>

      <Dark id="layers" seed={4}>
        <div className="shell pt-16 pb-20 md:pt-24 md:pb-32">
          <h2 className={`${H2} max-w-[18ch]`}>Six layers, one stone</h2>
          <p className="mt-5 mb-12 max-w-[60ch] text-lg text-(--slate)">How an engine is built up, in general. InnerRock has all six layers, each in its first version. The parts named here are what we work toward, and the list of limits says what is missing.</p>
          <Strata />
        </div>
      </Dark>

      <section className="shell py-20 md:py-32">
        <h2 className={`${H2} max-w-[20ch]`}>What the number means</h2>
        <ol className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">{NUMBER.map(([n, t, x], i) => <li key={t}><span aria-hidden="true" className="slab tnum block text-[clamp(7rem,17vw,16rem)] leading-[0.75] font-[850] tracking-[-0.06em]">{n}{i < 2 && <span className="text-(--moss)">.</span>}</span><h3 className={`mt-8 ${H3}`}>{t}</h3><p className="mt-2 max-w-[38ch] text-lg text-(--slate)">{x}</p></li>)}</ol>
      </section>

      <section id="limits" className="scroll-mt-20 bg-(--chalk)">
        <div className="shell grid gap-x-16 gap-y-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr]">
          <div><h2 className={H2}>Known limits</h2><p className="mt-5 max-w-[40ch] text-lg text-(--slate)">Better read here than found out in the middle of your project.</p></div>
          <ul className="border-b border-(--seam)">{LIMITS.map(([n, x]) => <li key={n} className="border-t border-(--seam) py-6"><h3 className={H3}>{n}</h3><p className="mt-1.5 max-w-[60ch] text-lg text-(--slate)">{x}</p></li>)}</ul>
        </div>
      </section>

      <section className="shell grid gap-x-16 gap-y-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr]">
        <h2 className={H2}>Questions about InnerRock</h2>
        <Asked list={[
          ["Where do I start?", "Choose the Island on the first screen, walk around with Play, then open Terrain and press Another one. After that, write a script: there is an example in every new one."],
          ["Can I sell a game made with it?", "Yes. Your game is yours. Only the engine itself may not be sold or passed on. Because this is an early version, keep in mind that things may still change."],
          ["Which games is it for?", "Three-dimensional games for one player on a PC. It is strongest outdoors, where water, landscape and weather meet."],
          ["Is the scene on the first page made with it?", "No. It is a small program written for this website, drawn by your browser. We say so because it would be easy to believe otherwise. The pictures on this page do come from InnerRock."],
          ["Do the ARCYN applications use InnerRock?", "No. ARCYN Interactive is a different company of the same group, and its applications don’t need a game engine."],
          ["Why build another engine?", "Because an engine decides what a game can be, and we want to understand that decision down to the last layer instead of taking it over from someone else."],
          ["Can I tell you what I need?", <>Yes, please. <A key="c" href="/contact?type=InnerRock%20Engine">Write to us</A> about what went wrong, what you miss, and what you make.</>],
        ]} />
      </section>
      <section className="bg-(--green)"><div className="shell flex flex-wrap items-end justify-between gap-x-16 gap-y-8 py-16 md:py-24"><h2 className={`${H2} max-w-[18ch]`}>Curious what happens in there?</h2><Cut href="/mechanics">See how engines work</Cut></div></section>
    </>
  );
}
