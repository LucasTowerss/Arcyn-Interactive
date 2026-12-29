import { site } from "@/config/site";
import { blackstoneNews, engine } from "@/content/blackstone";
import { companies } from "@/content/companies";
import type { Article, Product, Release } from "@/content/types";
import { getProducts } from "./catalog";
import { getArticles } from "./news";

export interface Milestone {
  date: string;
  title: string;
  text: string;
  href: string;
}
const published = (l: Release[]) => l.filter((r) => r.date && r.installer);

/** What can be counted about the group, counted from what its companies have published. */
export async function groupFacts() {
  const products = await getProducts();
  const released = products.filter((p) => published(p.releases).length > 0);
  const phones = released.filter((p) => p.android && published(p.android.releases).length > 0);
  return {
    companies: companies.length,
    products,
    released,
    planned: products.filter((p) => !released.includes(p)),
    /** Every version anyone could download, on each system. */
    versions: released.reduce((n, p) => n + published(p.releases).length + published(p.android?.releases ?? []).length, 0),
    platforms: phones.length ? ["Windows", "Android"] : ["Windows"],
    languages: [...new Set(released.flatMap((p) => p.technical.find(([k]) => k === "Languages")?.[1].split(", ") ?? []))],
  };
}

/** First versions and full releases, taken from the release history so that no date is typed twice. */
export async function milestones(): Promise<Milestone[]> {
  const out: (Milestone & { rank: number })[] = [];
  const article = (p: Product, version: string, android = false) => `${p.name}${android ? " for Android" : ""} ${version}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  for (const p of await getProducts()) {
    const l = published(p.releases).reverse();
    const first = l[0];
    if (!first) continue;
    out.push({ rank: 0, date: first.date!, title: `${p.name} opens to the public`, text: `Version ${first.version} is the first one anyone can download.`, href: `/news/${article(p, first.version)}` });
    const full = l.find((r) => /^[1-9]\d*\.0\.0$/.test(r.version) && r !== first);
    if (full && p.status === "available") out.push({ rank: 1, date: full.date!, title: `${p.name} ${full.version}`, text: full.notes[0] ? `${full.notes.length} additions, among them: ${full.notes.slice(0, 3).map((n) => n.title).join(", ")}.` : "", href: `/news/${article(p, full.version)}` });
    const phone = p.android && published(p.android.releases).reverse()[0];
    if (phone) out.push({ rank: 2, date: phone.date!, title: `${p.name} comes to Android`, text: "The first application of the group for phones, with the same account and conversations.", href: `/news/${article(p, phone.version, true)}` });
  }
  const first = blackstoneNews.at(-1);
  if (first) out.push({ rank: 3, date: first.date, title: "BlackStone Mechanics joins the group", text: `The second company of the group develops game engines. Its first one is called InnerRock.`, href: `${site.blackstone.href}/news` });
  const release = blackstoneNews.find((a) => a.category === "Release");
  if (release) out.push({ rank: 4, date: release.date, title: `${engine.name} opens to the public`, text: `Version ${engine.version} is the first one anyone can download.`, href: `${site.blackstone.href}/innerrock` });
  return out.sort((a, b) => a.date.localeCompare(b.date) || a.rank - b.rank);
}

/** An article of one of the companies, and where it is read. */
export type GroupArticle = Article & { company: string; href: string };
/** The news of all companies, or of one. Newest first. */
export async function groupNews(most?: number, company?: string): Promise<GroupArticle[]> {
  const all: (GroupArticle & { from: string })[] = [
    ...blackstoneNews.map((a) => ({ ...a, from: "blackstone-mechanics", company: site.blackstone.name, href: `${site.blackstone.href}/news#${a.slug}` })),
    ...(await getArticles()).map((a) => ({ ...a, from: "arcyn-interactive", company: site.name, href: `${site.address}/news/${a.slug}` })),
  ];
  return all.filter((a) => !company || a.from === company).sort((a, b) => b.date.localeCompare(a.date)).slice(0, most);
}
