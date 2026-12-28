import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { NEWS_CATEGORIES, type Article, type NewsCategory, type Product, type Release } from "@/content/types";
import { getProducts } from "./catalog";

const FOLDER = path.join(process.cwd(), "content", "news");

/** Turns one Markdown file into an article, or says exactly what is wrong with it. */
export function parseArticle(slug: string, source: string): Article {
  const { data, content } = matter(source);
  const text = (key: string) => {
    const value: unknown = data[key];
    if (typeof value !== "string" || !value.trim()) throw new Error(`content/news/${slug}.md needs "${key}".`);
    return value.trim();
  };
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : text("date");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`content/news/${slug}.md needs a date like 2027-01-31.`);
  const category = text("category") as NewsCategory;
  if (!NEWS_CATEGORIES.includes(category)) throw new Error(`content/news/${slug}.md has the unknown category "${category}". Use one of: ${NEWS_CATEGORIES.join(", ")}.`);
  return { slug, title: text("title"), date, category, summary: text("summary"), image: text("image"), imageAlt: text("imageAlt"), product: typeof data.product === "string" ? data.product : undefined, version: /-(\d+-\d+-\d+)$/.exec(slug)?.[1]?.replaceAll("-", "."), body: content.trim() };
}

const address = (p: Product, r: Release) => `${p.name} ${r.version}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/**
 * Every published version announces itself: a release in `src/content/products.ts` with a date and
 * an installer becomes an article, made of its notes. An article in `content/news` with the same
 * name, such as `arcyn-launcher-0-10-0.md`, takes its place.
 */
export function announcement(product: Product, release: Release, android = false): Article | null {
  if (!release.date || !release.installer || !release.notes.length) return null;
  const picture = product.screenshots.find((s) => s.src === release.picture) ?? (release.picture ? { src: release.picture, alt: `${product.name} ${release.version}` } : product.screenshots[0]);
  return {
    slug: address(android ? { ...product, name: `${product.name} for Android` } : product, release),
    title: android ? `${product.name} ${release.version} for Android is ready to download` : `${product.name} ${release.version} is ready to download`,
    android,
    date: release.date,
    category: "Release",
    summary: release.notes[0]?.text ?? "",
    image: picture?.src ?? `/og/${product.slug}.png`,
    imageAlt: picture?.alt ?? product.name,
    product: product.slug,
    version: release.version,
    body: release.notes.map((n) => `## ${n.title}\n\n${n.text}`).join("\n\n"),
  };
}

const rank = (v: string) => v.split(".").reduce((n, x) => n * 10_000 + Number(x), 0);
/** The later date first; on one day, the higher version of the same product. */
function newer(a: Article, b: Article): number {
  if (a.date !== b.date) return b.date.localeCompare(a.date);
  if (a.product === b.product && a.android === b.android && a.version && b.version) return rank(b.version) - rank(a.version);
  return 0;
}

/** Newest first. */
export async function getArticles(): Promise<Article[]> {
  const names = await readdir(FOLDER).catch(() => []);
  const written = await Promise.all(names.filter((n) => n.endsWith(".md")).map(async (n) => parseArticle(n.slice(0, -3), await readFile(path.join(FOLDER, n), "utf8"))));
  const releases = (await getProducts()).flatMap((p) => [...(p.android?.releases ?? []).flatMap((r) => announcement(p, r, true) ?? []), ...p.releases.flatMap((r) => announcement(p, r) ?? [])]);
  const own = new Set(written.map((a) => a.slug));
  return [...releases.filter((a) => !own.has(a.slug)), ...written].sort(newer);
}

export async function getArticle(slug: string): Promise<Article | null> {
  return (await getArticles()).find((a) => a.slug === slug) ?? null;
}
