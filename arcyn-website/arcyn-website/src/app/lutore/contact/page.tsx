import { GroupForm } from "@/components/lutore/Form";
import { groupMetadata, Opening, Text } from "@/components/lutore/Page";
import { site } from "@/config/site";

export const metadata = groupMetadata("Contact", "Write to LuTore Corp. about business, partnerships, press or the group.", "/contact");

const ABOUT: [string, string][] = [
  ["Business inquiries", "Licensing, services and anything that concerns the group as a whole."],
  ["Partnerships", "What you do, what you have in mind, and why together."],
  ["Press", "Tell us your medium and your deadline. Pictures of the products are on their pages."],
];

export default function Contact() {
  return (
    <>
      <Opening title="Contact"><p>One form for the whole group. It goes to LuTore Corp. directly.</p></Opening>
      <div className="shell grid items-start gap-x-16 gap-y-14 pb-24 md:pb-36 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <dl className="border-b border-(--deep)">{ABOUT.map(([n, x]) => <div key={n} className="border-t border-(--deep) py-5"><dt className="text-xl font-semibold">{n}</dt><dd className="mt-1 max-w-[42ch] text-(--soft)">{x}</dd></div>)}</dl>
          <p className="mt-8 max-w-[44ch] text-(--soft)">Help with an ARCYN application? <Text href={`${site.address}/support`}>The support page</Text> answers most questions, and <Text href={`${site.address}/contact`}>ARCYN Interactive’s form</Text> takes the rest.</p>
        </div>
        <GroupForm />
      </div>
    </>
  );
}
