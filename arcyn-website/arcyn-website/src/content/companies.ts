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
  logo: "arcyn" | null;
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
];
export const getCompany = (slug: string) => companies.find((c) => c.slug === slug);
