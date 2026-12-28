import Link from "next/link";
import { AccountPanel } from "@/components/account/AccountPanel";
import { PageHead } from "@/components/ui/PageHead";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Account", description: "Create an ARCYN account or sign in to manage what the ARCYN applications save for you.", path: "/account" });

const FACTS: [string, string][] = [
  ["Your apps, on every PC", "Appearance, layouts, shortcuts and preferences of the apps come back where you sign in."],
  ["Your library remembers you", "Favorites, hidden games, your own names and playtime, added up over your PCs."],
  ["What never leaves your PC", "API keys, readings of your PC, folders, screenshots, recordings, and names or passwords of other platforms."],
  ["Yours to delete", "Download or delete everything at any time, here or in either app."],
];

export default function Account() {
  return (
    <>
      <PageHead title="ACCOUNT">
        <p>One free account for ARCYN MAX, ARCYN Launcher, ARCYN Performance and ARCYN Connect. MAX, Launcher and Performance also work without one.</p>
      </PageHead>
      <div className="shell grid gap-x-16 gap-y-14 py-16 md:py-24 lg:grid-cols-[1.35fr_1fr]">
        <AccountPanel />
        <section aria-label="What an account does">
          <dl className="border-t border-line">
            {FACTS.map(([name, text]) => (
              <div key={name} className="border-b border-line py-5">
                <dt className="heading text-xl">{name}</dt>
                <dd className="mt-1 text-mute">{text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-mute">
            How we treat your data: <Link href="/privacy" className="text-frost underline decoration-white/25 underline-offset-4 hover:text-white hover:decoration-white">read the privacy policy</Link>.
          </p>
        </section>
      </div>
    </>
  );
}
