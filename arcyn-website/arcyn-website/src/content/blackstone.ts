import type { Article } from "./types";

/** The state of InnerRock Engine, in one place. Every page of BlackStone Mechanics, and LuTore's, reads it here. */
export const engine = {
  name: "InnerRock Engine",
  short: "InnerRock",
  version: "0.1.0",
  state: "In development",
  /** Set it once somebody can download it. Until then every page says that there is nothing to download. */
  download: null as string | null,
  summary: "A game engine in development: the software underneath a game that draws it, moves it, plays its sound and reads what the player does.",
};

/** What an engine is made of, from the surface down. Said about engines in general, and planned for InnerRock. */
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
  "innerrock-engine-0-1-0-in-development": [
    "BlackStone Mechanics develops game engines. It is a subsidiary of LuTore Corp., next to ARCYN Interactive, and has a website of its own from today.",
    "Its first engine is called InnerRock. Version 0.1.0 is in development. There is nothing to download yet, and there is no date.",
    "What InnerRock will run on, what it will cost and how it will be licensed hasn’t been announced. When there is something to say, it will be said here first.",
  ],
};
