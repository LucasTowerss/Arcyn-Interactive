import Link from "next/link";
import { LegalPage } from "@/components/ui/LegalPage";
import { mailReady } from "@/lib/mail";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Privacy Policy", description: "What this website, ARCYN Launcher and Arcyn Performance do with your data.", path: "/privacy" });

export default function Privacy() {
  return (
    <LegalPage title="PRIVACY POLICY">
      <p>This page explains what ARCYN Interactive does with your data when you visit this website and when you use ARCYN Launcher or Arcyn Performance.</p>
      <h2>This website</h2>
      <p>The website doesn’t use cookies, advertising or visitor tracking, and you don’t need an account to use it. Fonts and pictures come from the website itself.</p>
      <p>Like every website, it runs on servers that receive your IP address and browser type with each request. The hosting provider may keep this for a limited time to operate and protect the service.</p>
      <h2>Contact form</h2>
      {mailReady() ? (
        <p>When you send a message, we receive your name, your email address and what you wrote. We use it only to answer you. An email service delivers the message for us. The website also counts messages per IP address for one hour to stop abuse.</p>
      ) : (
        <p>The contact form isn’t enabled yet, so it doesn’t send or save anything.</p>
      )}
      <h2>ARCYN account</h2>
      <p>An account is optional. If you create one, we store:</p>
      <ul>
        <li>Your email address, the name you give, and your password in a form that can’t be read back.</li>
        <li>What you let ARCYN Launcher save: your preferences and personalization, the games you marked as favorite or hidden, your collections, the names you gave games, and which game you played when. You can turn off each of these in the launcher.</li>
        <li>What you let Arcyn Performance save: its settings, your looks and layout, and your Boost profiles, which can contain names of programs. You can turn this off in the app.</li>
      </ul>
      <p>We use this only to provide the account: to sign you in, to give your applications their settings back, and to send emails about the account itself. We don’t sell it or use it for advertising.</p>
      <p>The accounts run on Supabase, a database service, on servers in the United States. Supabase also keeps technical records such as IP addresses and sign-in times for a limited time to protect the service.</p>
      <p>On this website, being signed in lasts until you close the tab. It is remembered in your browser’s storage, not in a cookie.</p>
      <p>You can download or delete everything at any time on <Link href="/account">the account page</Link>. Deleting works at once. Backups of the database can keep a copy for a limited time.</p>
      <h2>ARCYN Launcher</h2>
      <ul>
        <li>Your library, settings and playtime are stored on your PC. The launcher sends them to us only if you sign in to an ARCYN account, as described above.</li>
        <li>It reads information from a gaming platform only after you allow that platform.</li>
        <li>It never asks for the password of a gaming platform. Keys you add yourself are kept in Windows Credential Manager.</li>
        <li>To show artwork and descriptions, it contacts the platforms and stores the games come from. You can turn this off.</li>
        <li>It asks this website whether there is a newer version when it opens and every few hours. The request contains the version you use and, like every request, your IP address. You can turn this off in its settings, under About.</li>
        <li>Recordings, replays and screenshots are saved in a folder on your PC and are never uploaded. The launcher records only when you start it or turn on Instant Replay, and it uses your microphone only after you choose one.</li>
        <li>Backups of saved games are files on your PC. They are never uploaded.</li>
        <li>If you use “Report a problem”, we receive what you wrote, your email address if you give one, and the lines the form shows you: version, Windows, processor, memory, graphics card and driver, number of games per platform, and errors the launcher showed. You can leave these lines out. Reports aren’t linked to your account. To limit how many arrive from one place, a short code made from your IP address, different every day, is kept with the report. Reports are deleted after 180 days at the latest, once newer ones arrive.</li>
        <li>If you connect an AI provider, your questions and the details needed to answer them go to that provider, under its own terms.</li>
      </ul>
      <h2>Arcyn Performance</h2>
      <ul>
        <li>Readings of your PC, what Arcyn Intelligence learns from them, game sessions, benchmark results, rules, messages, the list of removed apps and conversations are stored on your PC and are never sent to us.</li>
        <li>If you connect an AI provider and ask a question, the question goes to that provider, together with readings of your PC if you leave sharing on. These include averages of past days, driver versions, and crashes and errors that Windows recorded. Names of programs go along only if you allow it. You can see the exact text in the settings. The provider’s own terms apply.</li>
        <li>Keys you add are kept in Windows Credential Manager.</li>
        <li>It asks this website whether there is a newer version when it opens and every few hours. The request contains your IP address, like every request. You can turn this off in its settings, under About. If you let it look for drivers, Windows asks Microsoft’s Windows Update. Apps you bring back come from Microsoft Store. Otherwise it contacts us only if you sign in to an ARCYN account, as described above.</li>
      </ul>
      <h2>Your choices</h2>
      <p>The uninstaller of Arcyn Performance removes everything it stored if you select “Delete the application data”. You can delete everything ARCYN Launcher has stored from its settings, under Privacy. Recordings, screenshots and backups of saves stay in their folder until you delete them. For questions about a message you sent us, <Link href="/contact">use the contact page</Link>.</p>
      <h2>Changes</h2>
      <p>When this policy changes, the new version appears here with a new date.</p>
    </LegalPage>
  );
}
