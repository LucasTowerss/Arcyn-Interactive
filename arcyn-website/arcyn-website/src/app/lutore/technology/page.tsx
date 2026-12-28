import Image from "next/image";
import { groupMetadata, Lines, Opening, Part, Reach, Text } from "@/components/lutore/Page";
import { site } from "@/config/site";
import { downloadable, downloadableAndroid } from "@/lib/catalog";
import { formatSize } from "@/lib/format";
import { groupFacts } from "@/lib/group";
import { installerFacts } from "@/lib/installers";

export const metadata = groupMetadata("Technology", "How the companies of LuTore Corp. build software: native applications, one account, signed updates and messages only two people can read.", "/technology");

const LOCK: [string, string][] = [
  ["Agreeing on a key", "Elliptic curve Diffie-Hellman on the curve P-256, with a new key for every person"],
  ["Deriving it", "HKDF with SHA-256, separately for each pair of people"],
  ["Locking each message", "AES-256 in Galois/Counter Mode, bound to sender, receiver and message number"],
  ["Protecting the key", "Locked with the account’s password through 600,000 rounds of PBKDF2, so other devices of the same person can open it"],
  ["Checking by eye", "Sixty digits both people can compare. If they match, nobody sits in between"],
];

export default async function Technology() {
  const { released } = await groupFacts();
  const sizes = await Promise.all(released.map(async (p) => {
    const [w, a] = [downloadable(p), downloadableAndroid(p)];
    const [wf, af] = await Promise.all([w && installerFacts(w), a && installerFacts(a)]);
    return { p, windows: w && wf?.size ? { version: w.version, size: wf.size } : null, android: a && af?.size ? { version: a.version, size: af.size } : null };
  }));
  return (
    <>
      <Opening title="Small programs, built with care">
        <p>Technology in this group has one measure: does it do its job without getting in the way? This page says how we build, in enough detail to check it.</p>
      </Opening>

      <Part title="Native, and light" tone="mist">
        <div className="max-w-[62ch] space-y-5 text-xl leading-relaxed">
          <p>The part that does the work is written in Rust and compiled for the system it runs on. The interface is drawn by the browser engine Windows already has, instead of shipping one of our own. That is why an installer takes a few megabytes and not a few hundred.</p>
          <p>While a window can’t be seen, the program behind it does as little as possible. When a game covers the launcher, the launcher closes its own window and gives the memory back.</p>
        </div>
        <table className="mt-12 w-full border-b border-(--deep) text-left">
          <caption className="pb-4 text-left text-(--soft)">Size of the current installers, read from the files themselves</caption>
          <thead><tr className="border-t border-(--deep)"><th scope="col" className="py-3 pr-4 font-medium text-(--soft)">Application</th><th scope="col" className="py-3 pr-4 text-right font-medium text-(--soft)">Windows</th><th scope="col" className="py-3 text-right font-medium text-(--soft)">Android</th></tr></thead>
          <tbody>{sizes.map(({ p, windows, android }) => <tr key={p.slug} className="border-t border-(--deep)"><th scope="row" className="py-4 pr-4 text-lg font-semibold">{p.name}{windows && <span className="ml-2 font-normal text-(--soft)">{windows.version}</span>}</th><td className="tnum py-4 pr-4 text-right text-lg">{windows ? formatSize(windows.size) : "–"}</td><td className="tnum py-4 text-right text-lg">{android ? formatSize(android.size) : "–"}</td></tr>)}</tbody>
        </table>
      </Part>

      <Part title="Messages only two people can read" tone="deep">
        <div className="max-w-[60ch] space-y-5 text-xl leading-relaxed text-(--mist)">
          <p>In ARCYN Connect, a message is locked on the device it is written on and opened on the device it is meant for. The database in between holds something neither we nor anyone with a copy of it can read.</p>
        </div>
        <dl className="mt-12 border-b border-white/25">
          {LOCK.map(([k, v]) => <div key={k} className="grid gap-x-10 gap-y-1 border-t border-white/25 py-5 md:grid-cols-[14rem_1fr]"><dt className="font-semibold">{k}</dt><dd className="max-w-[58ch] text-(--mist)">{v}</dd></div>)}
        </dl>
        <p className="mt-8 max-w-[60ch] text-(--mist)">Two limits belong to the whole picture. The service still knows who writes to whom, and when, because it has to deliver the message. And the design hasn’t been reviewed by an outside expert yet.</p>
      </Part>

      <Part title="One account, checked at the source">
        <div className="max-w-[62ch] space-y-5 text-xl leading-relaxed">
          <p>One ARCYN account works in every application. Its rules live in the database, not in the programs: whoever asks for something they may not see doesn’t receive it, whatever program they use to ask.</p>
          <p>Before the database changes, a copy of it goes through more than four thousand automatic checks of who may see, write and change what.</p>
        </div>
        <Image src="/images/connect-2/privacy.webp" alt="The privacy settings of ARCYN Connect, with one rule for each thing and a list of exceptions" width={1600} height={1000} sizes="(min-width: 1024px) 56vw, 94vw" className="mt-12 h-auto w-full border border-(--rule)" />
        <p className="mt-3 text-(--soft)">The rules someone sets here are enforced by the service itself.</p>
      </Part>

      <Part title="Updates nobody can forge" tone="mist">
        <Lines items={[
          ["Signed", "Every update carries a signature made with a private key that is part of no program, project or website."],
          ["Checked twice", "The application compares the signature, the size and the fingerprint of the file before anything is installed."],
          ["Asked for", "A new version is offered, with what is new in it. It is installed when the person says so."],
          ["Kept in the open", <>Every version that was ever offered stays listed with its changes and its SHA-256 value in <Text href={`${site.address}/downloads`}>the download center</Text>.</>],
        ]} />
        <p className="mt-8 max-w-[62ch] text-(--soft)">What is still missing: a certificate that Windows knows. Until the installers have one, Windows may show a warning before the first start.</p>
      </Part>

      <Part title="Artificial intelligence, on a short lead">
        <div className="max-w-[62ch] space-y-5 text-xl leading-relaxed">
          <p>Where our products use a language model, it is the one the person connected, with their own provider or running on their own PC. It gets only what they allowed, and they can read that text beforehand.</p>
          <p>A model may explain, compare and suggest. What it suggests is checked against what the program itself has measured, shown with a reason, and carried out only after someone confirmed it. It can’t run commands.</p>
        </div>
      </Part>
      <Reach />
    </>
  );
}
