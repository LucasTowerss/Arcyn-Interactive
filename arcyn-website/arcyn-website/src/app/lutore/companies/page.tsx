import { CompanyEntry } from "@/components/lutore/Company";
import { groupMetadata, Lines, Opening, Part, Reach } from "@/components/lutore/Page";
import { companies } from "@/content/companies";

export const metadata = groupMetadata("Our Companies", "The companies of LuTore Corp., what they do, and what a new one needs.", "/companies");

export default function Companies() {
  return (
    <>
      <Opening title="Our Companies">
        <p>Each company works under its own name and has its own products. Behind all of them stands LuTore Corp.</p>
      </Opening>
      <div className="shell pb-24 md:pb-32"><ul className="border-b border-(--deep)">{companies.map((c) => <CompanyEntry key={c.slug} company={c} />)}</ul></div>
      <Part title="What they share" tone="mist">
        <Lines items={[
          ["One standard", "The same rules for privacy, security and honest numbers apply everywhere in the group. A company can be stricter, never looser."],
          ["Proven parts", "Accounts, signed updates, encryption and a design system exist and work in released products. A new product builds on them instead of inventing them again."],
          ["A long view", "No company is founded to be sold. It gets the time to do its one thing well."],
        ]} />
      </Part>
      <Part title="What a new company needs">
        <p className="mb-10 max-w-[58ch] text-lg text-(--soft)">More gaming companies and technology ventures may follow. They will be listed here once they exist. Before that, an idea has to answer three questions.</p>
        <ol className="grid gap-10 md:grid-cols-3">
          {([["Whose problem is it?", "There has to be someone who has it today, and who would notice if it were gone."], ["Is it a company, or a product?", "If it fits into a company we have, it belongs there. A new one needs a field of its own."], ["Would it still matter in ten years?", "Technology changes faster than that. The need behind it shouldn’t."]] as const).map(([q, a], i) => <li key={q} className="border-t-2 border-(--deep) pt-4"><span className="tnum text-(--sign)">{i + 1}</span><h3 className="mt-1 text-xl leading-snug font-semibold">{q}</h3><p className="mt-2 text-(--soft)">{a}</p></li>)}
        </ol>
      </Part>
      <Reach />
    </>
  );
}
