/** Answers on the support page. The site's search covers them too. */
export const support: { id: string; topic: string; questions: { id: string; question: string; answer: string }[] }[] = [
  {
    id: "installing",
    topic: "Installing ARCYN Launcher",
    questions: [
      { id: "windows-warning", question: "Windows says it protected my PC. What now?", answer: "Windows shows this for installers without a digital signature, and ARCYN Launcher doesn't have one yet. Download it only from this website. You can compare the file with the SHA-256 value in the download center: in PowerShell, run Get-FileHash followed by the file's name. If the values match and you want to continue, choose More info, then Run anyway." },
      { id: "update", question: "How do I update?", answer: "From version 0.7.0 on, the launcher tells you when there is a newer one, and Update now installs it. You can also look yourself in Settings, under About. If you have an older version, download the newest one here and run it. Either way, your library, settings and keys are kept." },
      { id: "remove", question: "How do I remove it?", answer: "Open Settings in Windows, then Apps, find ARCYN and choose Uninstall. Your games aren't touched." },
      { id: "systems", question: "Does it run on Windows 7, macOS or Linux?", answer: "No. ARCYN Launcher needs Windows 10 or 11, 64-bit." },
    ],
  },
  {
    id: "using",
    topic: "Using ARCYN Launcher",
    questions: [
      { id: "missing-games", question: "Why is one of my games missing?", answer: "The launcher only reads platforms you allowed. Open Settings, then Integrations, to see what was checked for each one. For most platforms it can only find installed games, because they don't offer other apps an official way to read everything you own." },
      { id: "friends", question: "Why do I only see friends from Steam?", answer: "Steam is the only platform with an official way for other apps to read a friends list. Your friends list must be set to public in Steam's privacy settings." },
      { id: "stay", question: "What does ARCYN Stay do?", answer: "It sends one input, by default the F15 key, when a game has had none for 30 seconds, so the game doesn't disconnect you for inactivity. The game must be the window in front. Windows marks the input as made by a program, and games can see that. Many online games forbid automated input, so check the rules of your game first. ARCYN Stay refuses games where it finds an anti-cheat system, and some games ignore it." },
      { id: "capture", question: "Recording doesn't work or says “Processor”. What can I do?", answer: "Install the newest driver for your graphics card, then open Capture in the launcher again. The line under the buttons shows what it records with. On a laptop with two graphics cards, it uses the one your screen is connected to. On an N edition of Windows, add the Media Feature Pack in Windows' optional features. ARCYN Capture is new, so if it still fails, tell us your graphics card through the contact page." },
      { id: "recordings", question: "Where are my recordings?", answer: "In the folder ARCYN inside your Videos folder, sorted by game. You can choose another folder in Settings, under Capture. They stay on your PC and are never uploaded." },
      { id: "fps", question: "Why does it ask Windows for permission to measure frames per second?", answer: "Windows only lets certain accounts read this information. You approve it once, then sign out of Windows and back in. The launcher only listens to what Windows reports and doesn't change your games." },
      { id: "passwords", question: "Does it need my passwords?", answer: "No. ARCYN Launcher never asks for the password of a gaming platform." },
    ],
  },
  {
    id: "account",
    topic: "ARCYN account",
    questions: [
      { id: "account-need", question: "Do I need an account?", answer: "No. ARCYN Launcher works without one. An account keeps your preferences, looks, shortcuts, favorites and playtime, so they come back on another PC or after installing Windows again." },
      { id: "account-email", question: "The email with the link doesn't arrive. What can I do?", answer: "Look in the spam folder first. If it isn't there, open the account page or the launcher and send it again. Links work once and only for a short time, so use the newest one." },
      { id: "account-saved", question: "What is saved in my account?", answer: "Your preferences and personalization, favorites, hidden games, the names you gave games, and when you played. API keys, folders, screenshots, recordings and anything about your Steam or other platform accounts stay on your PC." },
      { id: "account-delete", question: "How do I delete my account?", answer: "On the account page of this website, or in the launcher in Settings, under Account. It needs your password, works at once and can't be undone. Your PCs keep their own copy of your settings." },
    ],
  },
  {
    id: "products",
    topic: "Other products",
    questions: [
      { id: "when", question: "When will Boost, Connect and Hub be released?", answer: "There are no dates yet. When there is something to share, it will be on the news page and in the download center." },
      { id: "together", question: "Do the applications work together?", answer: "Not today. Each one is planned to work on its own. Connections between them are part of the long-term vision." },
    ],
  },
];
