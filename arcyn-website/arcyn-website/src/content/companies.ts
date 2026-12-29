import { engine } from "@/content/blackstone";
import { site } from "@/config/site";

/** The companies of LuTore Corp. Each one gets a place in the list, a page of its own, and a line
 * in the site's map. To add one, copy the block and change its values; nothing else is needed. */
export interface Company {
  slug: string;
  name: string;
  /** What it is to LuTore Corp. */
  relation: string;
  field: string;
  /** One sentence for the list. */
  summary: string;
  /** The profile, in paragraphs. */
  about: string[];
  focus: { title: string; text: string }[];
  /** Where its own website is. */
  website: { label: string; href: string };
  /** Shows the products of the ARCYN catalog on its profile, always with their real state. */
  products?: "arcyn";
  logo: "arcyn" | "blackstone" | null;
  /** What it works on, when that isn't in the ARCYN catalog. */
  works?: { name: string; text: string; state: string; href: string }[];
  /** A wide picture for its profile. */
  picture?: { src: string; alt: string; caption: string };
}

export const companies: Company[] = [
  {
    slug: "arcyn-interactive",
    name: "ARCYN Interactive",
    relation: "Subsidiary of LuTore Corp.",
    field: "Software and gaming technology",
    summary: "Develops applications for people who play on a PC: a launcher, performance tools, a messenger, and one app that joins all three.",
    about: [
      "ARCYN Interactive is the software company of LuTore Corp. It builds applications for PC gamers, each made for one job and useful by itself, and ARCYN MAX, which joins them in one app.",
      "Each product answers one question a player really has: Where are all my games? What is holding my PC back? Who wants to play tonight?",
      "Its products form one ecosystem. A single ARCYN account works in all of them, they speak the same design language, and each one updates itself with a signed file.",
    ],
    focus: [
      { title: "Software", text: "Native applications for Windows, and one for Android, written in-house from the engine to the interface." },
      { title: "Gaming technology", text: "Game libraries of ten platforms, hardware readings, frame rate measurement, recording and controller support." },
      { title: "The ARCYN ecosystem", text: "Separate programs that know each other: one account, one username, settings that follow you to the next PC." },
    ],
    website: { label: "Visit ARCYN Interactive", href: site.address },
    products: "arcyn",
    logo: "arcyn",
  },
  {
    slug: "blackstone-mechanics",
    name: "BlackStone Mechanics",
    relation: "Subsidiary of LuTore Corp.",
    field: "Game engine development",
    summary: "Develops game engines: the software underneath a game. Its first one, InnerRock Engine 0.1.0, is out in Early Access.",
    about: [
      "BlackStone Mechanics is the game engine developer of LuTore Corp. It works on the part of a game nobody sees: what draws it, moves it, plays its sound and reads what the player does.",
      `Its first engine is called InnerRock. Version ${engine.version} is out in Early Access for Windows. It is the first one anyone can download, and says openly what it can’t do yet.`,
      "Where ARCYN Interactive makes software for people who play, BlackStone Mechanics makes it for people who build games. The two are separate companies with separate plans.",
    ],
    focus: [
      { title: "Game engines", text: "From memory and input at the bottom to the editor at the top, built as six layers." },
      { title: "InnerRock Engine", text: "The first engine of the company, for Windows 10 and 11, with realistic water, one-click landscapes and scripts in C++." },
      { title: "Explaining the craft", text: "Its website shows how engines work, with small programs anyone can operate in the browser." },
    ],
    website: { label: "Visit BlackStone Mechanics", href: site.blackstone.href },
    logo: "blackstone",
    works: [{ name: `${engine.name} ${engine.version}`, text: engine.summary, state: engine.state, href: `${site.blackstone.href}/innerrock` }],
    picture: { src: "/images/blackstone/stone.webp", alt: "Black basalt columns rising out of the mist", caption: "The scene on its website, drawn live by the browser. It is not a picture from InnerRock." },
  },
];
export const getCompany = (slug: string) => companies.find((c) => c.slug === slug);
