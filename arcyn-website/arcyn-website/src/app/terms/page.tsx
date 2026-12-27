import Link from "next/link";
import { LegalPage } from "@/components/ui/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Terms of Service", description: "The rules for using this website and ARCYN software.", path: "/terms" });

export default function Terms() {
  return (
    <LegalPage title="TERMS OF SERVICE">
      <p>These terms apply when you use this website or software published by ARCYN Interactive.</p>
      <h2>Using our software</h2>
      <p>You may download and use ARCYN applications for free, for yourself, on your own devices. You may not sell them, publish changed copies under our name, or use them to break the law or the rules of a gaming platform.</p>
      <h2>ARCYN accounts</h2>
      <p>An account belongs to one person. Use an email address that is yours, and keep your password to yourself. We may block an account that is used to harm the service or other people. You can delete your account at any time.</p>
      <h2>Messages and profiles</h2>
      <p>What you write in Arcyn Connect stays yours, and you are responsible for it. Don’t threaten, harass or deceive people, don’t pose as someone else, don’t send spam, and don’t share anything illegal or sexual content that involves minors. We may remove content, take back a username or block an account that does.</p>
      <h2>Early versions</h2>
      <p>Applications marked Early Access are unfinished. They can contain errors, and features can change or disappear.</p>
      <h2>No warranty</h2>
      <p>The website and the applications are provided as they are. As far as the law allows, we don’t promise that they are free of errors or fit for a particular purpose, and we aren’t liable for damage that results from using them. Rights that the law gives you as a consumer stay untouched.</p>
      <h2>Other companies</h2>
      <p>ARCYN Interactive is independent. It isn’t affiliated with or endorsed by Valve, Epic Games, GOG, Ubisoft, Electronic Arts, Microsoft, Blizzard Entertainment, Amazon, itch.io, Riot Games or Sony. Their names belong to their owners and are used only to say what our software works with.</p>
      <h2>Our content</h2>
      <p>The ARCYN name, logo, design and texts belong to ARCYN Interactive. You may link to this website and quote it with a reference.</p>
      <h2>Changes and questions</h2>
      <p>When these terms change, the new version appears here with a new date. For questions, <Link href="/contact">use the contact page</Link>.</p>
    </LegalPage>
  );
}
