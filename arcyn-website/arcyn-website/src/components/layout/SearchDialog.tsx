"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { cx } from "@/lib/format";
import { search, type SearchEntry } from "@/lib/search";

/** Loaded the first time someone searches, together with its list of pages. */
export function SearchDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [at, setAt] = useState(0);

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
    fetch("/search-index.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(setEntries)
      .catch(() => setFailed(true));
  }, []);

  const results = useMemo(() => {
    if (!entries) return [];
    return query.trim() ? search(entries, query) : entries.filter((e) => e.group === "Products");
  }, [entries, query]);
  const open = (e?: SearchEntry) => {
    if (!e) return;
    onClose();
    router.push(e.href);
  };
  const move = (step: number) => {
    const next = (at + step + results.length) % Math.max(1, results.length);
    setAt(next);
    list.current?.querySelectorAll("a")[next]?.scrollIntoView({ block: "nearest" });
  };

  return (
    <dialog ref={dialog} aria-label="Search this website" onClose={onClose} onClick={(e) => e.target === dialog.current && dialog.current.close()} className="mx-auto mt-[12vh] w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-panel border border-line-strong bg-ground-2 text-ink shadow-2xl">
      <div className="flex items-center gap-3 border-b border-line px-5">
        <Search className="size-5 shrink-0 text-mute" aria-hidden="true" />
        <input
          autoFocus
          type="text"
          role="combobox"
          aria-label="Search products, news and resources"
          aria-expanded={results.length > 0}
          aria-controls="search-results"
          aria-activedescendant={results.length ? `result-${at}` : undefined}
          autoComplete="off"
          spellCheck={false}
          maxLength={100}
          placeholder="Search products, news and resources"
          value={query}
          onChange={(e) => (setQuery(e.target.value), setAt(0))}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") (e.preventDefault(), move(1));
            if (e.key === "ArrowUp") (e.preventDefault(), move(-1));
            if (e.key === "Enter") (e.preventDefault(), open(results[at]));
          }}
          className="h-16 min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-[#7f8798]"
        />
        <button type="button" onClick={() => dialog.current?.close()} className="min-h-11 px-1 text-sm font-medium text-mute hover:text-white">
          Close
        </button>
      </div>
      <p role="status" className={cx("px-5 text-mute", !results.length && (failed || (entries && query.trim())) ? "py-8" : "sr-only")}>
        {failed ? "The search could not load. Check your connection and try again." : !entries ? "Loading" : results.length ? `${results.length} results` : `Nothing here matches “${query.trim()}”. Try a product name or a shorter word.`}
      </p>
      {results.length > 0 && (
        <ul ref={list} id="search-results" role="listbox" aria-label="Results" className="max-h-[52vh] overflow-y-auto overscroll-contain p-2">
          {results.map((r, i) => (
            <li key={r.href + r.title} role="presentation">
              <a id={`result-${i}`} role="option" aria-selected={i === at} href={r.href} onMouseMove={() => at !== i && setAt(i)} onClick={(e) => (e.preventDefault(), open(r))} className={cx("grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 rounded-control px-4 py-3", i === at && "bg-raised")}>
                <span className="truncate font-semibold">{r.title}</span>
                <span className="text-sm text-mute">{r.group}</span>
                <span className="col-span-2 truncate text-sm text-mute">{r.text}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </dialog>
  );
}
