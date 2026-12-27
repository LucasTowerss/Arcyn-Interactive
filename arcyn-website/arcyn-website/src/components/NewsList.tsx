"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Article } from "@/content/types";
import { cx, formatDate } from "@/lib/format";

type Item = Omit<Article, "body">;

export function NewsList({ articles, categories }: { articles: Item[]; categories: readonly string[] }) {
  const [category, setCategory] = useState("All");
  const shown = category === "All" ? articles : articles.filter((a) => a.category === category);
  return (
    <>
      <div role="group" aria-label="Category" className="flex flex-wrap gap-2">
        {["All", ...categories].map((c) => (
          <button key={c} type="button" aria-pressed={c === category} onClick={() => setCategory(c)} className={cx("min-h-11 rounded-control border px-4 text-[0.9375rem] font-medium transition-colors", c === category ? "border-white bg-white text-ground" : "border-line-strong text-mute hover:border-white/60 hover:text-white")}>
            {c}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">{shown.length} articles</p>
      {shown.length ? (
        <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((a, i) => (
            <li key={a.slug} className={cx(i === 0 && "md:col-span-2 xl:col-span-3")}>
              <article className={cx("group relative", i === 0 && "grid items-center gap-x-12 gap-y-6 lg:grid-cols-[1.4fr_1fr]")}>
                <div className="overflow-hidden rounded-panel border border-line">
                  <Image src={a.image} alt={a.imageAlt} width={2000} height={1250} sizes={i === 0 ? "(min-width: 64rem) 54vw, 92vw" : "(min-width: 64rem) 30vw, 92vw"} preload={i === 0} className="aspect-[16/9] w-full object-cover object-top transition-transform duration-700 ease-settle group-hover:scale-[1.02]" />
                </div>
                <div className={cx(i !== 0 && "mt-5")}>
                  <p className="text-[0.9375rem] text-mute">
                    {a.category}, <time dateTime={a.date}>{formatDate(a.date)}</time>
                  </p>
                  <h2 className={cx("heading mt-2", i === 0 ? "text-[clamp(1.6rem,2.8vw,2.6rem)]" : "text-2xl")}>
                    <Link href={`/news/${a.slug}`} className="after:absolute after:inset-0 hover:text-frost">{a.title}</Link>
                  </h2>
                  <p className="mt-3 max-w-[56ch] text-mute">{a.summary}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <div className="relative mt-12 overflow-hidden rounded-panel border border-line px-6 py-24 text-center">
          <svg aria-hidden="true" viewBox="0 0 100 20" className="pointer-events-none absolute inset-x-0 bottom-0 w-full"><path d="M-4 20Q50 4 104 20" fill="none" stroke="#477bff" strokeWidth="0.15" /></svg>
          <p className="heading text-2xl">{category === "All" ? "No news yet" : "Nothing in this category yet"}</p>
          <p className="mx-auto mt-3 max-w-[46ch] text-mute">{category === "All" ? "Releases and announcements will be published here." : "When we publish something about it, you will find it here."}</p>
          {category !== "All" && (
            <button type="button" onClick={() => setCategory("All")} className="mt-5 min-h-11 font-semibold text-frost hover:text-white">
              Show all news
            </button>
          )}
        </div>
      )}
    </>
  );
}
