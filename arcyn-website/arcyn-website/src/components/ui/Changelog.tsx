import type { Release } from "@/content/types";
import { formatDate } from "@/lib/format";

export function Changelog({ releases, prefix = "" }: { releases: Release[]; prefix?: string }) {
  return (
    <ol className="border-t border-line">
      {releases.map((r, i) => (
        <li key={r.version} id={`${prefix}v${r.version}`}>
          <details open={i === 0} className="group border-b border-line">
            <summary className="flex min-h-16 list-none flex-wrap items-center gap-x-5 gap-y-1 py-4">
              <span className="heading text-xl">{r.version}</span>
              <span className="text-mute">{r.date ? <time dateTime={r.date}>{formatDate(r.date)}</time> : "Development build, not published"}</span>
              <svg aria-hidden="true" viewBox="0 0 28 12" className="ml-auto w-5 text-mute transition-transform duration-300 group-open:rotate-180"><path d="M3 2 14 10 25 2" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </summary>
            <dl className="grid gap-x-10 gap-y-5 pb-8 sm:grid-cols-2">
              {r.notes.map((n) => (
                <div key={n.title}>
                  <dt className="font-semibold">{n.title}</dt>
                  <dd className="mt-1 max-w-[52ch] text-mute">{n.text}</dd>
                </div>
              ))}
            </dl>
          </details>
        </li>
      ))}
    </ol>
  );
}
