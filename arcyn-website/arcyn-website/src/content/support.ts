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
      { id: "controller-mode", question: "How do I turn on controller mode?", answer: "Connect an Xbox or PlayStation controller, open the launcher and press any button. It asks, and the bottom face button says yes. A mouse or keyboard can't turn it on. If nothing happens, look in Settings, under General, whether Offer controller mode is on. To leave, press the menu button and choose Leave controller mode." },
      { id: "saves", question: "Where are the backups of my saves?", answer: "In the folder ARCYN, Saves inside your Documents, one zip file per backup. You can choose another folder in Settings, under Save backups. Some games keep saves only online; for those there is nothing on your PC to copy. If your store synchronises saves, it may ask which ones to use after you restore a backup: choose the ones on this PC." },
      { id: "recordings", question: "Where are my recordings?", answer: "In the folder ARCYN inside your Videos folder, sorted by game. You can choose another folder in Settings, under Capture. They stay on your PC and are never uploaded." },
      { id: "fps", question: "Why does it ask Windows for permission to measure frames per second?", answer: "Windows only lets certain accounts read this information. You approve it once, then sign out of Windows and back in. The launcher only listens to what Windows reports and doesn't change your games." },
      { id: "passwords", question: "Does it need my passwords?", answer: "No. ARCYN Launcher never asks for the password of a gaming platform." },
    ],
  },
  {
    id: "performance",
    topic: "Using Arcyn Performance",
    questions: [
      { id: "performance-warning", question: "Windows warns me about the installer. Is that normal?", answer: "Yes, for now. The installer has no digital signature yet. Download it only from this website and compare the file with the SHA-256 value in the download center if you want to be sure." },
      { id: "performance-temperature", question: "Why is there no processor temperature?", answer: "Windows gives apps no supported way to read it. If you use the free program LibreHardwareMonitor and switch on its Remote Web Server, Arcyn Performance can read it from there. You find this in Settings, under Monitoring." },
      { id: "performance-tuning", question: "Can overclocking damage my graphics card?", answer: "The app only offers the ranges of your driver, never raises a voltage and doesn't touch the card's own protections. Still, a card outside its normal values gets hotter, can crash and may lose its warranty. After each change you have some seconds to keep it, or the old values come back. A restart also puts everything back." },
      { id: "performance-overlay", question: "Why don't I see the overlay in my game?", answer: "Games in exclusive fullscreen switch off every other window. Choose borderless or windowed in the game's video settings. The overlay appears over the game when you press Ctrl+Shift+O, or by itself if you switch that on, and Arcyn Performance has to be open or beside the clock. If the frame rate shows a dash, allow frame counting once on the Overlay page, then sign out of Windows and back in." },
      { id: "performance-debloat", question: "Can Debloat break Windows?", answer: "Windows itself, drivers, security programs and what other apps need are protected and can't be selected. So are tools like Photos and Notepad, unless you allow them in the options. Only apps that Windows doesn't need are selected in advance, and nothing is removed before you confirm the list. What an app saved for itself goes with it, but your documents, pictures and downloads are not touched. The history offers most apps back." },
      { id: "performance-learn", question: "What does Arcyn Intelligence learn about me?", answer: "It keeps daily averages, like load and temperature, and which programs are busy in the background. They stay on your PC. On the Intelligence page you can switch it off or delete everything it learned." },
      { id: "performance-ai", question: "Does Arcyn AI cost anything?", answer: "Arcyn doesn't charge for it. It uses your own account with an AI provider, which may charge you, or a free model that runs on your PC with Ollama or LM Studio." },
      { id: "performance-update", question: "How do I update it?", answer: "From version 1.2.0 on, the app tells you when there is a newer one, and Update now installs it. You can also look yourself in Settings, under About. If you have an older version, download the newest one here and run it. Your settings stay." },
    ],
  },
  {
    id: "account",
    topic: "ARCYN account",
    questions: [
      { id: "account-need", question: "Do I need an account?", answer: "No. ARCYN Launcher and Arcyn Performance work without one. An account keeps your preferences and looks in both, and your favorites and playtime in the launcher, so they come back on another PC or after installing Windows again." },
      { id: "account-email", question: "The email with the link doesn't arrive. What can I do?", answer: "Look in the spam folder first. If it isn't there, open the account page or one of the apps and send it again. Links work once and only for a short time, so use the newest one." },
      { id: "account-saved", question: "What is saved in my account?", answer: "From ARCYN Launcher: your preferences and personalization, favorites, hidden games, collections, the names you gave games, and when you played. From Arcyn Performance: its settings, looks and Boost profiles. Readings of your PC, API keys, folders, screenshots, recordings and anything about your Steam or other platform accounts stay on your PC." },
      { id: "account-delete", question: "How do I delete my account?", answer: "On the account page of this website, or in either app in Settings, under Account. It deletes what both apps saved, needs your password, works at once and can't be undone. Your PCs keep their own copy of your settings." },
    ],
  },
  {
    id: "products",
    topic: "Other products",
    questions: [
      { id: "when", question: "When will Connect and Hub be released?", answer: "There are no dates yet. When there is something to share, it will be on the news page and in the download center." },
      { id: "together", question: "Do the applications work together?", answer: "Not today. Each one is planned to work on its own. Connections between them are part of the long-term vision." },
    ],
  },
];
