import Link from "next/link";
import { CompanyLogo } from "@/components/lutore/Company";
import { Emblem } from "@/components/lutore/Emblem";
import { groupMetadata, Lines, Opening, Part, Reach, Text } from "@/components/lutore/Page";
import { site } from "@/config/site";
import { companies } from "@/content/companies";
import { formatDate } from "@/lib/format";
import { groupFacts, milestones } from "@/lib/group";

export const metadata = groupMetadata("About Us", "What LuTore Corp. is, how the group is organized, and how it began.", "/about");

export default async function About() {
  const [facts, dates] = await Promise.all([groupFacts(), milestones()]);
  const questions: [string, React.ReactNode][] = [
    ["Does LuTore Corp. sell anything?", "No. Products belong to the companies, carry their names and are offered on their websites."],
    ["Which companies belong to it?", <>Two. <Text href="/companies/arcyn-interactive">ARCYN Interactive</Text> makes ARCYN MAX, ARCYN Launcher, ARCYN Performance and ARCYN Connect for people who play. <Text href="/companies/blackstone-mechanics">BlackStone Mechanics</Text> develops game engines for people who build games.</>],
    ["Why two companies, and not one?", "Because an application for players and an engine for developers need different names, products and plans. An engine takes years, an application gets better every week. What the companies share is ownership, experience and standards."],
    ["Is the group looking for partners?", <>It is open to them. <Text href="/contact?type=Partnership">Write to us</Text> with what you do and what you have in mind.</>],
    ["Where do I get help with an ARCYN application?", <>On <Text href={`${site.address}/support`}>the support page of ARCYN Interactive</Text>, or inside the application, in Settings under Report a problem.</>],
  ];
  return (
    <>
      <Opening title="A parent company, and what that means here">
        <p>LuTore Corp. founds companies in software and gaming technology, owns them, and is responsible for what they do.</p>
      </Opening>

      <Part title="What we do" tone="mist">
        <Lines items={[
          ["Found", "An idea becomes a company when it has a task of its own. LuTore Corp. gives it a name, a direction and the means to begin."],
          ["Own", "The companies belong to LuTore Corp. That lets them plan in years, and finish things that don’t pay off in the first month."],
          ["Set the standard", "Security, privacy and honesty aren’t left to each product. They are the same for every company of the group, and written down."],
          ["Pass on", "Accounts, signed updates, encryption, design: what one company has solved is there for the others, so nobody begins at zero."],
          ["Stay out of the way", "Daily decisions are made where the work is done. A company speaks to its customers under its own name."],
        ]} />
      </Part>

      <section aria-labelledby="structure" className="shell py-20 md:py-28">
        <h2 id="structure" className="text-[clamp(2.1rem,4.4vw,4rem)] leading-[1.03] font-semibold tracking-[-0.035em]">How the group is organized</h2>
        <div className="mt-14 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2.5fr)]">
          <div className="flex items-center gap-5 bg-(--deep) p-7 text-white lg:p-9"><Emblem className="size-14 shrink-0" /><div><p className="text-xl font-semibold">LuTore Corp.</p><p className="text-(--mist)">Parent company</p></div></div>
          <div className="grid gap-1 border-(--deep) max-lg:border-l-2 max-lg:pl-6 lg:pl-1">
            {companies.map((c) => {
              const work = c.works?.map((w) => ({ name: w.name, about: w.state, href: w.href })) ?? facts.products.map((p) => ({ name: p.name, about: p.category, href: `${site.address}/products/${p.slug}` }));
              return (
                <div key={c.slug} className="grid max-lg:mt-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
                  <Link href={`/companies/${c.slug}`} className="group flex items-center gap-5 bg-(--mist) p-7 lg:p-9"><CompanyLogo company={c} className="size-14" /><span><span className="block text-xl font-semibold underline-offset-4 group-hover:underline">{c.name}</span><span className="text-(--soft)">Subsidiary</span></span></Link>
                  <ul className="grid content-center lg:border-y lg:border-r lg:border-(--rule)">{work.map((w) => <li key={w.name} className="border-t border-(--rule) first:border-t-0"><Link href={w.href} className="flex items-baseline justify-between gap-6 px-1 py-4 hover:underline lg:px-7"><span className="font-semibold">{w.name}</span><span className="text-right text-(--soft)">{w.about}</span></Link></li>)}</ul>
                </div>
              );
            })}
          </div>
        </div>
        <p className="mt-8 max-w-[64ch] text-lg text-(--soft)">There is room for more than there is today. A new company gets a place of its own beside the others once it exists, and not before.</p>
      </section>

      {dates.length > 0 && (
        <Part id="history" title="How it began">
          <p className="mb-10 max-w-[58ch] text-lg text-(--soft)">The group is young. These are the days on which its work first became public, taken from the release history of its companies.</p>
          <ol className="border-l-2 border-(--deep)">
            {dates.map((m) => (
              <li key={m.title} className="relative pb-10 pl-8 last:pb-0">
                <Emblem className="absolute top-1 -left-[0.7rem] size-5 rounded-full bg-(--paper) text-(--sign)" />
                <time dateTime={m.date} className="text-(--soft)">{formatDate(m.date)}</time>
                <h3 className="mt-0.5 text-2xl leading-tight font-semibold tracking-[-0.02em]"><Link href={m.href.startsWith("http") ? m.href : `${site.address}${m.href}`} className="underline-offset-4 hover:underline">{m.title}</Link></h3>
                <p className="mt-2 max-w-[60ch] text-(--soft)">{m.text}</p>
              </li>
            ))}
          </ol>
        </Part>
      )}

      <Part title="Questions about the group" tone="mist">
        <div className="border-b border-(--deep)">
          {questions.map(([q, a]) => (
            <details key={q} className="group border-t border-(--deep)">
              <summary className="flex cursor-pointer items-baseline justify-between gap-6 py-5 text-xl font-semibold tracking-[-0.01em]">{q}<span aria-hidden="true" className="text-2xl leading-none font-normal transition-transform group-open:rotate-45">+</span></summary>
              <p className="max-w-[62ch] pb-7 text-lg text-(--soft)">{a}</p>
            </details>
          ))}
        </div>
      </Part>
      <Reach />
    </>
  );
}
