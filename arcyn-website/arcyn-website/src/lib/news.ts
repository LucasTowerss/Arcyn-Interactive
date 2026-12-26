import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { NEWS_CATEGORIES, type Article, type NewsCategory } from "@/content/types";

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
  return { slug, title: text("title"), date, category, summary: text("summary"), image: text("image"), imageAlt: text("imageAlt"), product: typeof data.product === "string" ? data.product : undefined, body: content.trim() };
}

/** Newest first. */
export async function getArticles(): Promise<Article[]> {
  const names = await readdir(FOLDER).catch(() => []);
  const articles = await Promise.all(names.filter((n) => n.endsWith(".md")).map(async (n) => parseArticle(n.slice(0, -3), await readFile(path.join(FOLDER, n), "utf8"))));
  return articles.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getArticle(slug: string): Promise<Article | null> {
  return (await getArticles()).find((a) => a.slug === slug) ?? null;
}
