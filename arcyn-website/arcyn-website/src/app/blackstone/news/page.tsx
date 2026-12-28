import Image from "next/image";
import { A, H2, Opening, pageOf } from "@/components/blackstone/Page";
import { blackstoneNews, newsText } from "@/content/blackstone";
import { formatDate } from "@/lib/format";

export const metadata = pageOf("News", "News from BlackStone Mechanics about InnerRock Engine and the company.", "/news");

export default function News() {
  return (
    <>
      <Opening title="News"><p>Short, and only when something has happened.</p></Opening>
      <div className="shell grid gap-24 pb-28 md:pb-40">
        {blackstoneNews.map((a) => (
          <article key={a.slug} id={a.slug} className="scroll-mt-28">
            <Image src={a.image} alt={a.imageAlt} width={2000} height={1125} sizes="94vw" className="aspect-[21/9] h-auto w-full object-cover object-bottom" />
            <div className="mt-10 grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1.25fr]">
              <div><time dateTime={a.date} className="text-(--slate)">{formatDate(a.date)}</time><h2 className={`mt-2 ${H2}`}>{a.title}</h2></div>
              <div className="max-w-[58ch] space-y-5 text-xl leading-relaxed">{newsText[a.slug]?.map((p) => <p key={p}>{p}</p>)}<p><A href="/innerrock">Everything about InnerRock</A></p></div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
