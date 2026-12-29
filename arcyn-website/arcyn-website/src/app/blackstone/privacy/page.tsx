import type { ReactNode } from "react";
import { A, H3, Opening, pageOf } from "@/components/blackstone/Page";
import { site } from "@/config/site";
import { formatDate } from "@/lib/format";

export const metadata = pageOf("Privacy", "What the website of BlackStone Mechanics does with your data.", "/privacy");

const PARTS: [string, ReactNode[]][] = [
  ["Visiting this website", ["This website uses no cookies, no advertising and no visitor tracking. Fonts and pictures come from the website itself, and the moving scenes are calculated in your browser.", "Like every website, it runs on servers that receive your IP address and browser type with each request. Our hosting provider, Vercel, may keep this for a limited time to operate and protect the service."]],
  ["Writing to us", ["When you send a message, we receive your name, your email address, the subject and what you wrote. It is stored in the database LuTore Corp. keeps for its companies at Cloudflare, in North America. We use it only to answer you.", "To limit how many messages arrive from one place, a short code made from your IP address, different every day, is kept with it.", "Messages are deleted after 180 days at the latest, once newer ones arrive. If you want yours deleted earlier, write to us again and say so."]],
  ["InnerRock Engine", ["InnerRock sends nothing. It has no account, no usage statistics and no connection to our servers. Reports about problems reach us only if you write to us.", "It stores your projects in the folder you choose. Its settings and the list of recent projects are kept in the folder InnerRock in your AppData, together with the prepared files of the C++ compiler. Uninstalling removes the program and leaves your projects and these settings where they are. If something breaks, the details are written into the file InnerRock-error.txt in the temporary folder of Windows. It stays on your PC.", "When you download the installer, the same applies as for visiting this website."]],
  ["Our group", [<>ARCYN Interactive has <A key="a" href={`${site.address}/privacy`}>a privacy policy of its own</A>, and so does <A key="l" href={`${site.parent.href}/privacy`}>LuTore Corp.</A></>]],
  ["Changes", [`When this page changes, the new version appears here with a new date. This one is from ${formatDate("2026-12-29")}.`]],
];
export default function Privacy() {
  return <><Opening title="Privacy"><p>What this website does with your data. It is short, because it does little.</p></Opening><div className="shell pb-28 md:pb-40"><div className="border-b border-(--stone)">{PARTS.map(([t, x]) => <section key={t} className="grid gap-x-16 gap-y-3 border-t border-(--stone) py-9 lg:grid-cols-[1fr_1.7fr]"><h2 className={H3}>{t}</h2><div className="max-w-[64ch] space-y-4 text-lg text-(--slate)">{x.map((p, i) => <p key={i}>{p}</p>)}</div></section>)}</div></div></>;
}
