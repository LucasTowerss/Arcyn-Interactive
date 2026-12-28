import { groupMetadata, Opening, Text } from "@/components/lutore/Page";
import { site } from "@/config/site";
import { formatDate } from "@/lib/format";

export const metadata = groupMetadata("Privacy", "What the website of LuTore Corp. does with your data.", "/privacy");

const PARTS: [string, React.ReactNode[]][] = [
  ["Visiting this website", ["This website uses no cookies, no advertising and no visitor tracking. Fonts and pictures come from the website itself.", "Like every website, it runs on servers that receive your IP address and browser type with each request. Our hosting provider, Vercel, may keep this for a limited time to operate and protect the service."]],
  ["Writing to us", ["When you send a message, we receive your name, your email address, the subject and what you wrote. It is stored in our database at Cloudflare, in North America, where only we can read it. We use it only to answer you.", "To limit how many messages arrive from one place, a short code made from your IP address, different every day, is kept with it.", "Messages are deleted after 180 days at the latest, once newer ones arrive. If you want yours deleted earlier, write to us again and say so."]],
  ["The products of our companies", [<>ARCYN Interactive has <Text key="a" href={`${site.address}/privacy`}>a privacy policy of its own</Text> for its website, its applications and ARCYN accounts. BlackStone Mechanics has <Text key="b" href={`${site.blackstone.href}/privacy`}>one for its website</Text>, and messages sent there are kept in the same database as the ones sent here.</>]],
  ["Changes", [`When this page changes, the new version appears here with a new date. This one is from ${formatDate(site.legalUpdated)}.`]],
];

export default function Privacy() {
  return (
    <>
      <Opening title="Privacy"><p>What this website does with your data. It is short, because it does little.</p></Opening>
      <div className="shell pb-24 md:pb-36">
        <div className="border-b border-(--deep)">
          {PARTS.map(([title, text]) => <section key={title} className="grid gap-x-16 gap-y-4 border-t border-(--deep) py-9 lg:grid-cols-[1fr_1.7fr]"><h2 className="text-2xl font-semibold tracking-[-0.02em]">{title}</h2><div className="max-w-[64ch] space-y-4 text-lg text-(--soft)">{text.map((p, i) => <p key={i}>{p}</p>)}</div></section>)}
        </div>
      </div>
    </>
  );
}
