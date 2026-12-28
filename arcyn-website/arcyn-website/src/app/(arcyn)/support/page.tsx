import { ButtonLink } from "@/components/ui/Button";
import { PageHead } from "@/components/ui/PageHead";
import { support } from "@/content/support";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Support", description: "Answers about installing, updating and using ARCYN applications.", path: "/support" });

export default function Support() {
  return (
    <>
      <PageHead title="SUPPORT">
        <p>Answers about installing and using ARCYN applications.</p>
      </PageHead>
      <div className="shell space-y-20 py-16 md:py-24">
        {support.map((topic) => (
          <section key={topic.id} id={topic.id} className="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_2fr]">
            <h2 className="heading text-[clamp(1.6rem,2.4vw,2.25rem)] lg:sticky lg:top-28 lg:self-start">{topic.topic}</h2>
            <dl className="border-t border-line">
              {topic.questions.map((q) => (
                <div key={q.id} id={q.id} className="border-b border-line py-7 target:border-l-2 target:border-l-blue target:pl-6">
                  <dt className="text-xl font-semibold">{q.question}</dt>
                  <dd className="mt-2.5 max-w-[68ch] text-mute">{q.answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-line pt-12">
          <p className="heading text-2xl">Didn’t find it?</p>
          <ButtonLink href="/contact?type=Technical+support" tone="secondary" size="lg">Contact us</ButtonLink>
        </div>
      </div>
    </>
  );
}
