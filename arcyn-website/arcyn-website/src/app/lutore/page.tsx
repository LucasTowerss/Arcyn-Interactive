import type { Metadata } from "next";
import Link from "next/link";
import { CompanyEntry } from "@/components/lutore/Company";
import { Torus } from "@/components/lutore/Emblem";
import { companies } from "@/content/companies";
import { mailReady } from "@/lib/mail";

const description = "LuTore Corp. is the parent company of ARCYN Interactive. It develops and owns companies in software and gaming technology.";
export const metadata: Metadata = { title: { absolute: "LuTore Corp." }, description, alternates: { canonical: "/lutore" }, openGraph: { title: "LuTore Corp.", description, url: "/lutore", siteName: "LuTore Corp.", type: "website", images: [{ url: "/og/lutore.png", width: 1200, height: 630, alt: "LuTore Corp." }] }, twitter: { card: "summary_large_image", title: "LuTore Corp.", description, images: ["/og/lutore.png"] } };

const ROLE: [string, string][] = [
  ["It owns", "LuTore Corp. holds its companies for the long run. They are built to stay, not to be passed on."],
  ["It develops", "New companies begin here: with an idea, a clear task, and the software to carry it out."],
  ["It connects", "What one company learns about technology, design and people is there for the next one."],
];
const AHEAD: [string, string][] = [
  ["Software people keep", "Technology companies are judged by what they ship. Ours should make programs that are still good years later."],
  ["Gaming, in more than one place", "Applications for players come first. Tools for the people who make games, and the technology underneath, belong to the same industry."],
  ["Room for the next company", "LuTore Corp. is set up so that new gaming companies and technology ventures can join as equals, each with its own name and its own work."],
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-(--deep) text-white">
        <Torus className="absolute top-1/2 left-[62%] h-[150%] -translate-x-[18%] -translate-y-1/2 text-[#7fc4bd] max-lg:left-[46%] max-lg:h-[118%] max-lg:opacity-55 max-sm:-top-10 max-sm:left-[34%] max-sm:h-[62%] max-sm:translate-y-0" />
        <div className="shell relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-end pt-40 pb-16 md:pb-24">
          <h1 className="max-w-[13ch] text-[clamp(2.9rem,8.2vw,8rem)] leading-[0.96] font-semibold tracking-[-0.045em]">We build companies that build technology.</h1>
          <p className="mt-8 max-w-[46ch] text-xl leading-normal text-(--mist) md:text-2xl md:leading-normal">LuTore Corp. is the parent company of ARCYN Interactive. We develop and own companies in software and gaming, and plan them for the long term.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="#companies" className="inline-flex h-13 items-center bg-white px-7 font-semibold text-(--deep) hover:bg-(--mist)">See our companies</Link>
            <Link href="#about" className="inline-flex h-13 items-center border border-white/45 px-7 font-semibold hover:border-white">About LuTore Corp.</Link>
          </div>
        </div>
      </section>

      <section id="about" className="shell grid gap-x-16 gap-y-12 py-24 md:py-36 lg:grid-cols-[1fr_1.35fr]">
        <h2 className="text-[clamp(2.2rem,4.6vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.035em]">About Us</h2>
        <div>
          <p className="max-w-[34ch] text-[clamp(1.4rem,2.3vw,2rem)] leading-snug tracking-[-0.015em]">LuTore Corp. is a corporate organization. It doesn’t sell a product. It creates the companies that do, gives them a direction, and stays responsible for them.</p>
          <dl className="mt-14 grid gap-x-10 gap-y-9 sm:grid-cols-3">
            {ROLE.map(([name, text]) => <div key={name} className="border-t-2 border-(--deep) pt-4"><dt className="text-xl font-semibold">{name}</dt><dd className="mt-2 text-(--soft)">{text}</dd></div>)}
          </dl>
        </div>
      </section>

      <section id="companies" className="bg-(--mist)">
        <div className="shell py-24 md:py-36">
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-5">
            <h2 className="text-[clamp(2.2rem,4.6vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.035em]">Our Companies</h2>
            <p className="max-w-[44ch] text-lg text-(--soft)">Each company works under its own name. Behind all of them stands LuTore Corp.</p>
          </div>
          <ul className="mt-14 border-b border-(--deep)">{companies.map((c) => <CompanyEntry key={c.slug} company={c} />)}</ul>
          <p className="mt-6 max-w-[62ch] text-(--soft)">More gaming companies and technology ventures may follow. They will be listed here once they exist.</p>
        </div>
      </section>

      <section id="vision" className="shell py-24 md:py-36">
        <h2 className="text-[clamp(2.2rem,4.6vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.035em]">Our Vision</h2>
        <p className="mt-10 max-w-[26ch] text-[clamp(1.9rem,4.4vw,4rem)] leading-[1.08] font-medium tracking-[-0.03em] text-(--sign)">A group of technology companies that outlasts any single product.</p>
        <div className="mt-16 grid gap-x-16 gap-y-10 lg:grid-cols-3">
          {AHEAD.map(([name, text]) => <div key={name}><h3 className="text-2xl leading-tight font-semibold tracking-[-0.02em]">{name}</h3><p className="mt-3 max-w-[46ch] text-lg text-(--soft)">{text}</p></div>)}
        </div>
      </section>

      <section id="contact" className="border-t border-(--rule)">
        <div className="shell grid gap-x-16 gap-y-10 py-24 md:py-32 lg:grid-cols-[1fr_1.35fr]">
          <h2 className="text-[clamp(2.2rem,4.6vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.035em]">Contact</h2>
          <div className="max-w-[54ch] text-lg">
            <p>LuTore Corp. doesn’t have an address or telephone number of its own to publish yet, so none is shown here.</p>
            {mailReady() ? (
              <>
                <p className="mt-4 text-(--soft)">Questions about the group, business inquiries and partnerships go through the contact page of ARCYN Interactive. Choose “Business inquiries” or “Partnerships” there.</p>
                <Link href="/contact" className="mt-8 inline-flex h-13 items-center bg-(--deep) px-7 font-semibold text-white hover:bg-(--sign)">Go to the contact page</Link>
              </>
            ) : (
              <>
                <p className="mt-4 text-(--soft)">Business inquiries and partnerships will go through the contact page of ARCYN Interactive. Sending messages there isn’t open yet. As soon as it is, this section will say so.</p>
                <Link href="/contact" className="mt-8 inline-flex h-13 items-center bg-(--deep) px-7 font-semibold text-white hover:bg-(--sign)">See the contact page</Link>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
