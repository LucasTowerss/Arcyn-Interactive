import { groupMetadata, Opening, Part, Reach, Text } from "@/components/lutore/Page";
import { site } from "@/config/site";

export const metadata = groupMetadata("Our Principles", "The rules every company and every product of LuTore Corp. has to keep: privacy, security, honest numbers and the last word for people.", "/principles");

const RULES: { title: string; rule: string; proof: string[] }[] = [
  { title: "People have the last word", rule: "Software may notice, explain and propose. The decision belongs to the person in front of it.", proof: ["Changes to a PC are listed with their benefit and their disadvantage before they are made.", "What was there before is written down, so it can be put back, one by one or all together.", "A program is closed only when someone chose it, because only its user knows what is open in it."] },
  { title: "Privacy is the starting point", rule: "We collect what a product needs to work, and nothing because it might be useful one day.", proof: ["The websites of the group use no advertising, no visitor tracking and no cookies.", "Readings of a PC and recordings stay on that PC. Only someone who connects an AI of their own shares their questions with it.", "Every account can be downloaded and deleted by its owner, at any time and without asking us."] },
  { title: "Honest numbers", rule: "We show what was measured. What wasn’t measured is called unknown.", proof: ["A value a PC doesn’t report stays empty instead of being guessed.", "When a change made no difference, the product says that it made no difference.", "An unfinished product is called unfinished, on its page and in the download center."] },
  { title: "Security that is written down", rule: "A protection counts when it is built in, not when it is promised.", proof: ["Updates are signed, and a changed file is refused.", "Keys that people add are kept in the vault of their system, never in a file.", "Protection that belongs to Windows is never switched off, whatever it would bring."] },
  { title: "Respect for the work of others", rule: "We build beside other companies’ platforms and games, by their rules.", proof: ["Official interfaces and documented files are used, never someone’s password for another platform.", "Nothing is loaded into a game, and anti-cheat systems are left alone.", "Features that a game forbids switch themselves off there."] },
  { title: "Made for everyone who needs it", rule: "A tool that some people can’t use is not finished.", proof: ["The applications speak English and Spanish.", "Text can be made larger, colors can be changed, and motion can be turned off.", "The launcher can be used with a keyboard, a mouse or only a controller."] },
];

export default function Principles() {
  return (
    <>
      <Opening title="Principles that can be checked">
        <p>Good intentions are easy to write. Below each of ours is what it already means in products of the group today.</p>
      </Opening>
      <ol>
        {RULES.map((r, i) => (
          <li key={r.title} className={i % 2 ? "" : "bg-(--mist)"}>
            <div className="shell grid gap-x-16 gap-y-8 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr]">
              <div><h2 className="max-w-[16ch] text-[clamp(2rem,4vw,3.6rem)] leading-[1.04] font-semibold tracking-[-0.035em]">{r.title}</h2><p className="mt-5 max-w-[38ch] text-[clamp(1.25rem,1.9vw,1.6rem)] leading-snug text-(--sign)">{r.rule}</p></div>
              <ul className="border-b border-(--deep) text-lg">{r.proof.map((p) => <li key={p} className="border-t border-(--deep) py-4">{p}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
      <Part title="Did we miss one?">
        <div className="max-w-[60ch] space-y-5 text-xl leading-relaxed">
          <p>If a product of the group doesn’t keep one of these rules, we want to know. The same goes for a weakness in its security. <Text href="/contact">Write to us</Text>, and please give us the time to repair it before others learn of it.</p>
          <p>What ARCYN’s products store, in detail, is in <Text href={`${site.address}/privacy`}>their privacy policy</Text>.</p>
        </div>
      </Part>
      <Reach />
    </>
  );
}
