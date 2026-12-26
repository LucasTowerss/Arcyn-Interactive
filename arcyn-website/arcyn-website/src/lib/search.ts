export interface SearchEntry {
  title: string;
  text: string;
  href: string;
  group: "Products" | "News" | "Resources";
  /** More words that should find it. */
  words?: string;
}

const plain = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Every word must appear somewhere. Titles count more than texts, and beginnings more than middles. */
export function search(entries: SearchEntry[], query: string, limit = 12): SearchEntry[] {
  const words = plain(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const score = (e: SearchEntry) => {
    const [title, rest] = [plain(e.title), plain(`${e.text} ${e.words ?? ""}`)];
    let total = 0;
    for (const w of words) {
      const at = title.indexOf(w);
      if (at >= 0) total += at === 0 || /\W/.test(title[at - 1] ?? "") ? 10 : 6;
      else if (rest.includes(w)) total += new RegExp(`(^|\\W)${w.replace(/[^\p{L}\p{N}]/gu, "\\$&")}`, "u").test(rest) ? 3 : 1;
      else return 0;
    }
    return total;
  };
  return entries
    .map((entry) => ({ entry, points: score(entry) }))
    .filter((r) => r.points > 0)
    .sort((a, b) => b.points - a.points)
    .slice(0, limit)
    .map((r) => r.entry);
}
