import Image from "next/image";
import Link from "next/link";
import { Mark } from "@/components/brand/Mark";
import { Emblem } from "@/components/lutore/Emblem";
import { ButtonLink } from "@/components/ui/Button";
import { PageHead } from "@/components/ui/PageHead";
import { meaning, site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "About Us", description: "ARCYN Interactive is a software company founded and owned by LuTore Corp. Our mission, our story and what we value.", path: "/about" });

const VALUES = [
  ["Innovation", "We look for a better answer before we settle for the usual one."],
  ["Creativity", "Useful software can also be a pleasure to look at and to use."],
  ["Reliability", "We say what works, what doesn’t yet, and what we can’t know."],
  ["Continuous improvement", "Every version should be better than the one before it."],
  ["User experience", "If something needs a manual, we try again."],
];

export default function About() {
  return (
    <>
      <PageHead title="BUILT WITH A VISION. DRIVEN BY INNOVATION.">
        <p>ARCYN Interactive is a software and technology company founded and owned by <Link href={site.parent.href} className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">{site.parent.name}</Link></p>
      </PageHead>

      <section className="section shell grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.1fr]">
        <h2 className="display text-[clamp(2rem,4vw,3.75rem)]">What we do</h2>
        <div className="max-w-[60ch] space-y-6 text-lg text-mute md:text-xl md:leading-relaxed">
          <p>Our focus is developing applications, tools, and digital experiences that make gaming better.</p>
          <p>We believe there is always room to improve the way technology works for people. Through independent applications and a connected software ecosystem, we aim to make gaming more accessible, convenient, and enjoyable.</p>
        </div>
      </section>

      <section className="border-y border-line bg-ground-2">
        <div className="shell section">
          <h2 className="heading text-[clamp(1.6rem,2.6vw,2.5rem)]">What the name means</h2>
          <dl className="mt-12">
            {meaning.map((m) => (
              <div key={m.letter} className="grid grid-cols-[1.25em_1fr] items-baseline border-t border-line text-[clamp(2.4rem,8.4vw,8rem)] leading-[1.18] last:border-b">
                <dt className="font-extrabold [font-stretch:125%]">{m.letter}</dt>
                <dd className="truncate font-light tracking-tight text-mute [font-stretch:100%]">{m.word}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section shell grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.1fr]">
        <h2 className="display text-[clamp(2rem,4vw,3.75rem)]">Our story</h2>
        <div className="max-w-[60ch] space-y-6 text-lg text-mute">
          <p className="text-xl text-ink md:text-2xl md:leading-relaxed">ARCYN starts from a simple idea: playing on a PC is great, and the software around it could be much better.</p>
          <p>Games are spread over many launchers. Friends are on different platforms. Knowing how a PC handles a game takes one more program, and finding a small tool that helps takes an evening. Each of these is a problem software can solve.</p>
          <p>One huge application that does everything would be one more thing to deal with. ARCYN’s answer is several applications, each made for one job and useful by itself.</p>
          <p>We are at the beginning. ARCYN Launcher and ARCYN Performance are released. ARCYN Connect and ARCYN MAX, which brings all three together, can be used today as early versions, and Hub is planned.</p>
        </div>
      </section>

      <section aria-labelledby="founder" className="border-y border-line bg-ground-2">
        <div className="shell section grid items-center gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,26rem)_1fr]">
          <div className="relative isolate aspect-[4/5] w-full max-w-md overflow-hidden rounded-panel border border-line bg-card">
            {site.founder.photo ? (
              <Image src={site.founder.photo} alt={site.founder.name} fill sizes="26rem" className="object-cover" />
            ) : (
              <>
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_50%_108%,rgb(71_123_255/0.5),transparent)]" />
                <div className="absolute inset-0 grid place-items-center pb-[12%]"><Emblem className="w-[46%]" /></div>
                <svg aria-hidden="true" viewBox="0 0 100 24" className="absolute inset-x-0 bottom-0 w-full"><path d="M-4 24Q50 -2 104 24" fill="#080a0f" stroke="#fff" strokeWidth="0.7" /></svg>
              </>
            )}
          </div>
          <div>
            <h2 id="founder" className="display text-[clamp(2.6rem,6.4vw,6rem)]">{site.founder.name}</h2>
            <p className="mt-4 text-xl text-frost">{site.founder.position}</p>
            <p className="mt-7 max-w-[54ch] text-lg text-mute md:text-xl md:leading-relaxed">{site.founder.description}</p>
            <div className="mt-9"><ButtonLink href={site.parent.href} tone="secondary" size="lg">Visit LuTore Corp.</ButtonLink></div>
          </div>
        </div>
      </section>

      <section className="section shell grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.1fr]">
        <h2 className="display text-[clamp(2rem,4vw,3.75rem)] lg:sticky lg:top-28 lg:self-start">Our values</h2>
        <dl className="border-t border-line">
          {VALUES.map(([name, text]) => (
            <div key={name} className="border-b border-line py-7">
              <dt className="heading text-[1.625rem]">{name}</dt>
              <dd className="mt-1.5 max-w-[52ch] text-lg text-mute">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-line">
        <div className="shell flex flex-wrap items-center gap-x-10 gap-y-8 py-20 md:py-28">
          <Mark className="size-20 md:size-24" />
          <p className="heading mr-auto max-w-[24ch] text-[clamp(1.6rem,3vw,2.75rem)]">See where all of this is going.</p>
          <ButtonLink href="/vision" size="lg">Our vision</ButtonLink>
        </div>
      </section>
    </>
  );
}
