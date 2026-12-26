import Link from "next/link";
import { LegalPage } from "@/components/ui/LegalPage";
import { mailReady } from "@/lib/mail";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Privacy Policy", description: "What this website and ARCYN Launcher do with your data.", path: "/privacy" });

export default function Privacy() {
  return (
    <LegalPage title="PRIVACY POLICY">
      <p>This page explains what ARCYN Interactive does with your data when you visit this website and when you use ARCYN Launcher.</p>
      <h2>This website</h2>
      <p>The website doesn’t use cookies, advertising or visitor tracking, and it has no user accounts. Fonts and pictures come from the website itself.</p>
      <p>Like every website, it runs on servers that receive your IP address and browser type with each request. The hosting provider may keep this for a limited time to operate and protect the service.</p>
      <h2>Contact form</h2>
      {mailReady() ? (
        <p>When you send a message, we receive your name, your email address and what you wrote. We use it only to answer you. An email service delivers the message for us. The website also counts messages per IP address for one hour to stop abuse.</p>
      ) : (
        <p>The contact form isn’t enabled yet, so it doesn’t send or save anything.</p>
      )}
      <h2>ARCYN Launcher</h2>
      <ul>
        <li>Your library, settings and playtime are stored on your PC. The launcher doesn’t send them to us.</li>
        <li>It reads information from a gaming platform only after you allow that platform.</li>
        <li>It never asks for the password of a gaming platform. Keys you add yourself are kept in Windows Credential Manager.</li>
        <li>To show artwork and descriptions, it contacts the platforms and stores the games come from. You can turn this off.</li>
        <li>It asks this website whether there is a newer version when it opens and every few hours. The request contains the version you use and, like every request, your IP address. You can turn this off in its settings, under About.</li>
        <li>Recordings, replays and screenshots are saved in a folder on your PC and are never uploaded. The launcher records only when you start it or turn on Instant Replay, and it uses your microphone only after you choose one.</li>
        <li>If you connect an AI provider, your questions and the details needed to answer them go to that provider, under its own terms.</li>
      </ul>
      <h2>Your choices</h2>
      <p>You can delete everything ARCYN Launcher has stored from its settings, under Privacy. Recordings and screenshots stay in their folder until you delete them. For questions about a message you sent us, <Link href="/contact">use the contact page</Link>.</p>
      <h2>Changes</h2>
      <p>When this policy changes, the new version appears here with a new date.</p>
    </LegalPage>
  );
}
