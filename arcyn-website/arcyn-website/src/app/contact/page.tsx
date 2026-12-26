import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { PageHead } from "@/components/ui/PageHead";
import { mailReady } from "@/lib/mail";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Contact", description: "Contact ARCYN Interactive about general questions, technical support, business, partnerships or feedback.", path: "/contact" });

const REASONS: [string, string][] = [
  ["General inquiries", "Questions about the company and what we make."],
  ["Technical support", "Something isn’t working. Tell us your Windows version and what you did before it happened."],
  ["Business inquiries", "Press, licensing and other business matters."],
  ["Partnerships", "Ideas for building something together."],
  ["Feedback", "What you like, what you don’t, and what is missing."],
];

export default function Contact() {
  return (
    <>
      <PageHead title="CONTACT">
        <p>Tell us what you need. Choosing the right type helps your message reach the right place.</p>
      </PageHead>
      <div className="shell grid gap-x-16 gap-y-14 py-16 md:py-24 lg:grid-cols-[1fr_1.35fr]">
        <section aria-label="What you can write about">
          <dl className="border-t border-line">
            {REASONS.map(([name, text]) => (
              <div key={name} className="border-b border-line py-5">
                <dt className="heading text-xl">{name}</dt>
                <dd className="mt-1 text-mute">{text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-mute">
            The answer may already be there: <Link href="/support" className="text-frost underline decoration-white/25 underline-offset-4 hover:text-white hover:decoration-white">read the support page</Link>.
          </p>
        </section>
        <ContactForm enabled={mailReady()} />
      </div>
    </>
  );
}
