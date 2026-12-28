import Link from "next/link";
import { LegalPage } from "@/components/ui/LegalPage";
import { mailReady } from "@/lib/mail";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Privacy Policy", description: "What this website and the ARCYN applications do with your data.", path: "/privacy" });

export default function Privacy() {
  return (
    <LegalPage title="PRIVACY POLICY">
      <p>This page explains what ARCYN Interactive does with your data when you visit this website and when you use ARCYN MAX, ARCYN Launcher, ARCYN Performance or ARCYN Connect.</p>
      <h2>This website</h2>
      <p>The website doesn’t use cookies, advertising or visitor tracking, and you don’t need an account to use it. Fonts and pictures come from the website itself.</p>
      <p>Like every website, it runs on servers that receive your IP address and browser type with each request. The hosting provider may keep this for a limited time to operate and protect the service.</p>
      <h2>Contact form</h2>
      <p>When you send a message, we receive your name, your email address, the subject and what you wrote. It is stored in our database at Cloudflare, in North America, where only we can read it, and we use it only to answer you. To limit how many messages arrive from one place, a short code made from your IP address, different every day, is kept with it. Messages are deleted after 180 days at the latest, once newer ones arrive.{mailReady() && " An email service also delivers a copy to us."}</p>
      <h2>ARCYN account</h2>
      <p>An account is optional. If you create one, we store:</p>
      <ul>
        <li>Your email address, the name you give, and your password in a form that can’t be read back.</li>
        <li>What you let ARCYN Launcher save: your preferences and personalization, the games you marked as favorite or hidden, your collections, the names you gave games, and which game you played when. You can turn off each of these in the launcher.</li>
        <li>What you let ARCYN Performance save: its settings, your looks and layout, and your Boost profiles, which can contain names of programs. You can turn this off in the app.</li>
        <li>If you use ARCYN Connect: your username, picture and status text, your friends, followers and blocked people, your messages, your privacy rules and the app’s settings.</li>
      </ul>
      <p>An account whose email was never confirmed is deleted after seven days.</p>
      <p>We use this only to provide the account: to sign you in, to give your applications their settings back, to deliver your messages, and to send emails about the account itself. We don’t sell it or use it for advertising.</p>
      <p>The accounts run on Cloudflare, on servers in North America. We don’t store IP addresses with an account. Cloudflare processes them with each request, and may keep technical records for a limited time to protect the service. The emails that confirm an account or set a new password are still sent by Supabase, where the accounts were until December 28, 2026. For that it keeps your email address, the name you signed up with and a fingerprint of your password. A copy of what was saved until that day also stays there until the move is finished, and is deleted then.</p>
      <p>On this website, being signed in lasts until you close the tab. It is remembered in your browser’s storage, not in a cookie.</p>
      <p>You can download or delete everything at any time on <Link href="/account">the account page</Link>. Encrypted messages are opened in your browser for the download, with your password. Deleting works at once. Backups of the database can keep a copy for a limited time.</p>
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
      <h2>ARCYN Performance</h2>
      <ul>
        <li>Readings of your PC, what ARCYN Intelligence learns from them, game sessions, benchmark results, rules, messages, the list of removed apps and conversations are stored on your PC and are never sent to us.</li>
        <li>If you connect an AI provider and ask a question, the question goes to that provider, together with readings of your PC if you leave sharing on. These include averages of past days, driver versions, and crashes and errors that Windows recorded. Names of programs go along only if you allow it. You can see the exact text in the settings. The provider’s own terms apply.</li>
        <li>Keys you add are kept in Windows Credential Manager.</li>
        <li>It asks this website whether there is a newer version when it opens and every few hours. The request contains your IP address, like every request. You can turn this off in its settings, under About. If you let it look for drivers, Windows asks Microsoft’s Windows Update. Apps you bring back come from Microsoft Store. Otherwise it contacts us only if you sign in to an ARCYN account, as described above.</li>
      </ul>
      <h2>ARCYN Connect</h2>
      <ul>
        <li>From version 0.2.0 on, messages are encrypted from device to device: they are locked on yours and opened on the other person’s, and what our database holds can’t be read by us or anyone who gets a copy of it. This works as soon as both people have version 0.2.0 and have signed in or typed their password once. Messages from before, or to someone with an older version, are stored readable.</li>
        <li>The key that opens your messages is stored with your account, locked with your password, so your other devices can open them too. We don’t have your password. If you forget it and no device of yours has your messages open, nobody can bring the old ones back.</li>
        <li>What we still know: who writes to whom, when, and about how long a message is. Without that they couldn’t be delivered.</li>
        <li>The service keeps messages for 90 days, and always the newest 200 of each conversation. Older ones that both people have received are deleted there and stay on the devices.</li>
        <li>Your name, username and picture are visible to people with an ARCYN account. Everything else, such as whether you are online, is visible to the people you choose in the settings, under Privacy.</li>
        <li>To recognize a game, Connect looks at where the program in front is on your disk. Only the name of a recognized game, its number on Steam and the time it started are sent, and only while you share them with someone. Other programs are never sent or remembered. It makes no screenshots and reads no keys. You can turn this off.</li>
        <li>While Connect is running, our database keeps that this PC or phone is online, for at most a few minutes after it goes quiet. Of games you played, it keeps the last six. You can clear them, and with “Nobody” none are kept.</li>
        <li>A copy of your conversations stays on your PC, in your Windows account, or on your phone, where only Connect can read it, until you sign out.</li>
        <li>On Android, Connect can’t see which games or apps you use, and doesn’t try. It shares only what you type. While it is closed it stays connected to our service, or looks for messages every 15 minutes or so, or not at all, as you choose in its settings. It doesn’t use Google’s notification service, and it asks for no access to your contacts, location, microphone, camera or files. A picture you choose for your profile is made smaller on the phone before it is sent.</li>
        <li>Covers of games come from Steam’s picture server. You can turn this off.</li>
        <li>If you choose another username, the old one stays reserved for you for 30 days, so nobody can pose as you. If you delete your account, its name is free at once.</li>
        <li>If you use “Report a problem” or report a person, we receive what you wrote, your email address if you give one, and the lines the form shows you. Messages aren’t attached. Reports are kept as described for ARCYN Launcher.</li>
        <li>It asks this website whether there is a newer version when it opens and every few hours. You can turn this off in its settings, under About.</li>
        <li>If you delete your account, your conversations are deleted for the other people too.</li>
      </ul>
      <h2>ARCYN MAX</h2>
      <p>ARCYN MAX does what the three apps above do, in one app. What is written about each of them also applies to that part of MAX. This is different:</p>
      <ul>
        <li>When you agree on its first start, MAX copies what the other ARCYN apps stored on your PC, and, if you leave that on, the keys they keep in Windows Credential Manager. This happens on your PC, and the other apps keep theirs.</li>
        <li>ARCYN AI in MAX can be given your library, readings of your PC, and your friends: their names, whether they are online and what they play, as far as they show it to you. You choose each of these in Settings. Once you connect a provider, library and readings are on and friends are off until you change it. Your messages are never given to it.</li>
        <li>Reports of a problem carry the name MAX and its version.</li>
        <li>From version 1.1.0 on, MAX downloads new versions from this website by itself, unless you switch that off in its settings, under About.</li>
      </ul>
      <h2>Your choices</h2>
      <p>The uninstallers of ARCYN MAX, ARCYN Performance and ARCYN Connect remove everything the app stored on your PC if you select “Delete the application data”. On Android, uninstalling Connect removes everything it stored there. You can delete everything ARCYN Launcher has stored from its settings, under Privacy. Recordings, screenshots and backups of saves stay in their folder until you delete them. For questions about a message you sent us, <Link href="/contact">use the contact page</Link>.</p>
      <h2>Changes</h2>
      <p>When this policy changes, the new version appears here with a new date.</p>
    </LegalPage>
  );
}
