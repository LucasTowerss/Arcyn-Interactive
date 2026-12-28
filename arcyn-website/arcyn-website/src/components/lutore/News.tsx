import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { GroupArticle } from "@/lib/group";

/** News of the companies, as a list. Each article is read on the site of its company. */
export function NewsRows({ list, className }: { list: GroupArticle[]; className?: string }) {
  return (
    <ul className={`border-b border-(--deep) ${className ?? ""}`}>
      {list.map((a) => (
        <li key={a.slug} className="border-t border-(--deep)">
          <Link href={a.href} className="group grid gap-x-10 gap-y-2 py-6 md:grid-cols-[13rem_1fr]">
            <span className="text-(--soft)"><time dateTime={a.date} className="block">{formatDate(a.date)}</time>{a.company}</span>
            <span><span className="block text-xl leading-snug font-semibold underline-offset-4 group-hover:underline md:text-2xl">{a.title}</span><span className="mt-1.5 line-clamp-2 block max-w-[70ch] text-(--soft)">{a.summary}</span></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
