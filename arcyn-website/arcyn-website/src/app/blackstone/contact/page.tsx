import { StoneForm } from "@/components/blackstone/Form";
import { A, H3, Opening, pageOf } from "@/components/blackstone/Page";
import { site } from "@/config/site";

export const metadata = pageOf("Contact", "Write to BlackStone Mechanics about InnerRock Engine, partnerships or press.", "/contact");

const ABOUT: [string, string][] = [
  ["InnerRock Engine", "What you make, which engine you use today, and where it gets in your way."],
  ["Partnership", "What you do, what you have in mind, and why together."],
  ["Press", "Your medium, your question and your deadline."],
];
export default function Contact() {
  return (
    <>
      <Opening title="Write to us"><p>One form, read by people. We answer by email.</p></Opening>
      <div className="shell grid items-start gap-x-16 gap-y-12 pb-28 md:pb-40 lg:grid-cols-[1fr_1.6fr]">
        <div><dl className="border-b border-(--seam)">{ABOUT.map(([n, x]) => <div key={n} className="border-t border-(--seam) py-5"><dt className={`slab ${H3}`}>{n}</dt><dd className="mt-1.5 max-w-[40ch] text-(--slate)">{x}</dd></div>)}</dl><p className="mt-7 max-w-[42ch] text-(--slate)">Help with an ARCYN application? That is on <A href={`${site.address}/support`}>the support page of ARCYN Interactive</A>.</p></div>
        <StoneForm />
      </div>
    </>
  );
}
