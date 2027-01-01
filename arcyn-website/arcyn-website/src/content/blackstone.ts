import type { Article } from "./types";

/** The state of InnerRock Engine, in one place. Every page of BlackStone Mechanics, and LuTore's, reads it here. */
export const engine = {
  name: "InnerRock Engine",
  short: "InnerRock",
  version: "0.6.0",
  state: "Early Access",
  /** The installer in public/files. */
  download: "/files/InnerRock-Engine-0.6.0-setup.exe",
  summary: "A game engine for Windows: the software underneath a game that draws it, moves it, plays its sound and reads what the player does.",
};

/** What an engine is made of, from the surface down. Said about engines in general. */
export const layers: { id: string; name: string; short: string; job: string; parts: string[]; hard: string }[] = [
  { id: "editor", name: "Editor", short: "Where a game is put together", job: "The part people see. It opens a project, shows its worlds, and lets someone place a lamp, change its color and see the result without waiting.", parts: ["Project and files", "World view", "Properties", "Undo"], hard: "Everything has to be undoable, including what the engine did by itself." },
  { id: "script", name: "Scripting", short: "The rules of one game", job: "An engine doesn’t know what a coin is worth or when a door opens. Scripting is where a game tells it, in code or in blocks, while the game is running.", parts: ["Game rules", "Events", "Reloading while running", "Errors that name the line"], hard: "A mistake in a game’s rules must stop the rule, not the engine." },
  { id: "world", name: "World", short: "Everything that exists", job: "Every tree, character and light, where it is, and what belongs to what. It also brings pictures, models and sounds into a form that loads quickly.", parts: ["Objects and their parts", "Scenes", "Imported files", "Saving and loading"], hard: "Ten objects are easy. The structure has to be right for a hundred thousand." },
  { id: "motion", name: "Simulation", short: "What moves, and what touches", job: "Falling, pushing, sliding, walking. The simulation moves the world in small, equal steps and finds out which things meet.", parts: ["Movement", "Collision", "Animation", "Characters"], hard: "The same input should lead to the same result, on a slow PC and on a fast one." },
  { id: "picture", name: "Picture and sound", short: "What reaches the player", job: "Decides what can be seen, sends only that to the graphics card, and lights it. Next to it, sounds are placed in the room and mixed.", parts: ["What is visible", "Materials", "Light and shadow", "Sound in space"], hard: "All of it has a few thousandths of a second, again and again." },
  { id: "core", name: "Core", short: "What carries the rest", job: "Memory, files, time, the window, the controller in someone’s hands, and spreading work over all parts of a processor. Nobody sees it, and everything stands on it.", parts: ["Memory", "Work on several threads", "Input", "Files and windows"], hard: "What is slow down here is slow everywhere above." },
];

export const blackstoneNews: Article[] = [
  {
    slug: "innerrock-engine-0-6-0",
    title: "InnerRock Engine 0.6.0: trees that stay sharp in the distance, and a character that moves like a person",
    date: "2026-12-31",
    category: "Release",
    summary: "Trees a little further away are no longer grainy and blurred. The character has a new body and moves with recordings of real people.",
    image: "/images/blackstone/innerrock-sprint-wide.webp",
    imageAlt: "A crash-test dummy in the middle of a long stride, running from grass onto fallen leaves between trees, a picture from InnerRock Engine",
    body: "",
  },
  {
    slug: "innerrock-engine-0-5-0",
    title: "InnerRock Engine 0.5.0: a more human character, bark with depth, better foam and a sharper picture",
    date: "2026-12-29",
    category: "Release",
    summary: "New proportions and movements, swimming included. Bark you can look into, white water that rolls with the wave, rivers that flow, and footprints in the sand.",
    image: "/images/blackstone/innerrock-surf-2.webp",
    imageAlt: "A wave of white foam rolling over clear green water towards a beach, wooden crates floating behind it, a picture from InnerRock Engine",
    body: "",
  },
  {
    slug: "innerrock-engine-0-4-0",
    title: "InnerRock Engine 0.4.0: water that looks like water",
    date: "2026-12-29",
    category: "Release",
    summary: "Wind ripples as steep as at sea, sun glitter, breaking white water, real foam patterns and light that dances on the sea floor.",
    image: "/images/blackstone/innerrock-surf.webp",
    imageAlt: "Breaking waves with white foam running up a sandy beach, wooden crates floating behind them, a picture from InnerRock Engine",
    body: "",
  },
  {
    slug: "innerrock-engine-0-3-0",
    title: "InnerRock Engine 0.3.0: a real shore, deeper ground, greener grass and new clouds",
    date: "2026-12-29",
    category: "Release",
    summary: "Waves break and run up the beach, the forest floor has depth, rock has cracks, grass is green and full, and clouds build towers.",
    image: "/images/blackstone/innerrock-shore.webp",
    imageAlt: "A crash-test dummy on a sandy beach with a foaming shoreline, green grass, a cliff and white clouds, a picture from InnerRock Engine",
    body: "",
  },
  {
    slug: "innerrock-engine-0-2-0",
    title: "InnerRock Engine 0.2.0: a character, a real game camera and new water physics",
    date: "2026-12-29",
    category: "Release",
    summary: "A jointed dummy that walks, runs, jumps and swims, a camera with wheel zoom, water that pushes back, scanned surfaces, and a much faster start.",
    image: "/images/blackstone/innerrock-river.webp",
    imageAlt: "A crash-test dummy standing at a river in front of a forest, a picture from InnerRock Engine",
    body: "",
  },
  {
    slug: "innerrock-engine-0-1-0-early-access",
    title: "InnerRock Engine 0.1.0 is out in Early Access",
    date: "2026-12-28",
    category: "Release",
    summary: "The first version anyone can download: water, landscapes, materials, C++ scripts and an editor that joins them, for Windows.",
    image: "/images/blackstone/innerrock-storm.webp",
    imageAlt: "A wooden crate floating in rough sea in front of a rocky island, a picture from InnerRock Engine",
    body: "",
  },
  {
    slug: "innerrock-engine-0-1-0-in-development",
    title: "InnerRock Engine 0.1.0 is in development",
    date: "2026-12-28",
    category: "Development update",
    summary: "BlackStone Mechanics opens its website as a subsidiary of LuTore Corp. and names its first engine.",
    image: "/images/blackstone/stone.webp",
    imageAlt: "Black basalt columns in the mist",
    body: "",
  },
];
export const newsText: Record<string, string[]> = {
  "innerrock-engine-0-6-0": [
    "Version 0.6.0 is about trees and the character. Install it over the old one; your projects stay where they are.",
    "Trees a little further away looked grainy and blurred, most of all while the camera turned. They had lost most of their twigs too early, and the edges of their leaves flickered. Now they keep their twigs and needles much longer, the change to simpler trees happens in small steps, and the edges stay calm.",
    "The character has a new body. It is one closed figure that bends at shoulders, elbows, hips and knees, with a face, real hands and shoes. Before, it was put together from separate pieces.",
    "Standing, walking, running, sprinting and jumping now come from recordings of real people, fitted to the speed of your character. Its feet still stay where they stand. Swimming is calculated, as before.",
    "We also repaired the view while swimming. When the camera was right at the surface, the lower part of the picture could turn grey.",
    "In our comparison with 0.5.0, the new version took about as long per picture on Medium and 3 to 5 percent longer on High. That was one view, measured with a graphics driver that runs on the processor. We still haven’t measured the speed on real graphics cards. If it is slow, choose a lower quality with the gauge at the top right.",
    "The movements are made from data obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.",
  ],
  "innerrock-engine-0-5-0": [
    "Version 0.5.0 answers what we were told about 0.4.0. Install it over the old one; your projects stay where they are.",
    "The character has human proportions and new movements. Its heel touches the ground first, the foot rolls over the ball, hips and shoulders turn against each other. In the water it swims a crawl, dives with a breaststroke and treads water when it stays in place.",
    "The bark of trees has furrows with shadows in them. Twigs nearby are no flat sheets any more, so single leaves can be told apart. The whole picture is sharper, also at the lower quality levels. Shadows are crisp where things touch and get softer further away.",
    "Foam on breaking waves is now a heap of bubbles that rolls along with the wave. The water below it turns milky, and spray flies off the crest. In rivers everything on the surface drifts with the current, and trees no longer stand in the water. Sand is loose and keeps footprints until a wave washes them away.",
    "In our comparison with 0.4.0, the new version took 2 to 13 percent more time per picture at the two lower quality levels, depending on the view. That was measured with a graphics driver that runs on the processor. We still haven’t measured the speed on real graphics cards. If it is slow, choose a lower quality with the gauge at the top right.",
  ],
  "innerrock-engine-0-4-0": [
    "Version 0.4.0 has one subject: water. Install it over the old one; your projects stay where they are.",
    "The old water looked like plastic because its small ripples were too flat. They are now as steep as oceanographers measured them, and gusts of wind pass over the surface as darker patches. The sun is mirrored by thousands of small facets, so it glitters into the distance.",
    "Waves at the shore are uneven, tumble as white water and let the light through at the crest. Foam forms nets with holes of very different size and thins out to threads before it disappears. On the sea floor, the waves above focus the light into moving bright lines.",
    "Lakes, rivers and seas have more natural colors. Water in your projects that still has our old default colors gets them too. Colors you chose yourself stay.",
    "The new water costs a little more work: 5 to 11 percent in our comparison of the three lower quality levels, with the sea filling the picture. We still haven’t measured the speed on real graphics cards. If it is slow, choose a lower quality with the gauge at the top right.",
  ],
  "innerrock-engine-0-3-0": [
    "Version 0.3.0 is about how the world looks. Install it over the old one; your projects stay where they are.",
    "The place where water meets land is new. Waves rise as they come closer, break, run up the sand and draw back. They leave lines of foam and a dark, wet strip that mirrors the sky. Things that float, and people who swim, feel these waves too. New islands get gentle beaches instead of steep banks.",
    "The ground is no longer flat. Up close, leaves, stones and clods cover and shade each other, and the forest floor looks like fallen leaves. Rock has cracks, lichen and darker crevices. Grass is greener and fuller, with seed heads and small flowers.",
    "Clouds have a flat foot and tops that swell into towers, and they keep changing while they drift. The sun is stronger, it is darker under trees, and leaves let light through. False shadows on steep slopes are gone.",
    "We still haven’t measured the speed on real graphics cards. If it is slow on your PC, choose a lower quality with the gauge at the top right, and tell us which graphics card you have.",
  ],
  "innerrock-engine-0-2-0": [
    "Version 0.2.0 answers the first complaints about 0.1.0. Install it over the old one; your projects stay where they are.",
    "Players now have a body: a crash-test dummy with joints. Its steps are worked out from its real speed, so its feet stay where they stand, also on slopes. The mouse wheel moves the camera from far away all the way into its eyes, and you look around while you hold the right mouse button. Which button, how far and how fast is up to the developer, in the editor or from a script.",
    "Water physics is new. The water presses on every wet part of a body, so wood tilts and rolls like wood, waves carry things along, a raft feels who stands on it, and splashes throw drops. Rivers visibly flow.",
    "Bark, rock, ground and leaves are made from scans. Stones, twigs and fallen leaves lie on the ground as real objects, clouds drift and change, reeds and water weed grow where trees used to stand in the water.",
    "The window opens sooner, because the engine prepares itself in the background. While a game runs, its light calculation no longer holds it up. If something in a game goes wrong, the game stops and the editor stays open with your project. We couldn’t reproduce the crash on Play that was reported to us, so please write to us if you still see it.",
    "The speed on real graphics cards still isn’t measured. The list of known limits stands next to the download.",
  ],
  "innerrock-engine-0-1-0-early-access": [
    "InnerRock Engine 0.1.0 can be downloaded from today. It runs on Windows 10 and 11, installs without an administrator, and brings the C++ compiler for your scripts along.",
    "You get water that can be simply animated or physically simulated, landscapes made with one click and shaped with brushes, 49 materials, volumetric clouds, an editor for the screens of your game, and a button that turns a project into a finished Windows program. Wood is our favorite detail: its grain lines up between objects that touch.",
    "It is an early version. Its speed on real graphics cards hasn’t been measured, there is no manual, and the installer isn’t signed yet. The complete list of known limits stands next to the download. Please keep copies of your projects.",
    "The picture above comes from InnerRock. Tell us what works on your PC and what doesn’t: that decides what comes next.",
  ],
  "innerrock-engine-0-1-0-in-development": [
    "BlackStone Mechanics develops game engines. It is a subsidiary of LuTore Corp., next to ARCYN Interactive, and has a website of its own from today.",
    "Its first engine is called InnerRock. Version 0.1.0 is in development. There is nothing to download yet, and there is no date.",
    "What InnerRock will run on, what it will cost and how it will be licensed hasn’t been announced. When there is something to say, it will be said here first.",
  ],
};
