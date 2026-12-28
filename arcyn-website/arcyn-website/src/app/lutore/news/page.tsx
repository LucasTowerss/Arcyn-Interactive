import { NewsRows } from "@/components/lutore/News";
import { groupMetadata, Opening } from "@/components/lutore/Page";
import { groupNews } from "@/lib/group";

export const metadata = groupMetadata("News", "Releases and announcements from the companies of LuTore Corp.", "/news");

export default async function News() {
  const list = await groupNews();
  const months = [...new Set(list.map((a) => a.date.slice(0, 7)))];
  return (
    <>
      <Opening title="News from the group"><p>Releases and announcements of our companies, the newest first. Each one opens on the website of the company it is from.</p></Opening>
      <div className="shell grid gap-16 pb-24 md:pb-36">
        {months.map((m) => <section key={m} aria-labelledby={`m${m}`}><h2 id={`m${m}`} className="mb-6 text-2xl font-semibold tracking-[-0.02em]">{new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${m}-01T00:00:00Z`))}</h2><NewsRows list={list.filter((a) => a.date.startsWith(m))} /></section>)}
      </div>
    </>
  );
}
