/** Answers on the support page. The site's search covers them too. */
export const support: { id: string; topic: string; questions: { id: string; question: string; answer: string }[] }[] = [
  {
    id: "max",
    topic: "Using ARCYN MAX",
    questions: [
      { id: "max-or", question: "Should I use ARCYN MAX or the separate apps?", answer: "Use MAX if you want games, PC and friends together. Use a separate app if you need only that part. They share one ARCYN account, so you can change your mind later." },
      { id: "max-bring", question: "Do my games and settings come along?", answer: "On the first start, MAX finds ARCYN Launcher, Performance and Connect on your PC and asks what to copy: library, playtime, profiles, results, conversations and settings. The other apps and their data stay as they are." },
      { id: "max-remove", question: "Can I remove the other apps afterwards?", answer: "Yes, once you see your things in MAX. Uninstalling them doesn't touch what MAX has copied. You can also keep them. In that case, let only one app start with Windows and show an overlay." },
      { id: "max-ai", question: "What does ARCYN AI in MAX get to know?", answer: "Your question, and what is allowed in Settings, under ARCYN AI: your library and readings of your PC, which you can switch off, and your friends, if you switch them on. It never gets your messages. It goes to the AI provider you connected, or stays on your PC with a free model. It can only suggest. You press the button." },
      { id: "max-look", question: "Is my look saved in my account?", answer: "Not yet. Looks and the arrangement of Home stay on the PC where you made them." },
      { id: "max-warning", question: "Windows warns me about the installer. Is that normal?", answer: "Yes, for now. The installer has no digital signature yet. Download it only from this website and compare the file with the SHA-256 value in the download center if you want to be sure." },
    ],
  },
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
    topic: "Using ARCYN Performance",
    questions: [
      { id: "performance-warning", question: "Windows warns me about the installer. Is that normal?", answer: "Yes, for now. The installer has no digital signature yet. Download it only from this website and compare the file with the SHA-256 value in the download center if you want to be sure." },
      { id: "performance-temperature", question: "Why is there no processor temperature?", answer: "Windows gives apps no supported way to read it. If you use the free program LibreHardwareMonitor and switch on its Remote Web Server, ARCYN Performance can read it from there. You find this in Settings, under Monitoring." },
      { id: "performance-tuning", question: "Can overclocking damage my graphics card?", answer: "The app only offers the ranges of your driver, never raises a voltage and doesn't touch the card's own protections. Still, a card outside its normal values gets hotter, can crash and may lose its warranty. After each change you have some seconds to keep it, or the old values come back. A restart also puts everything back." },
      { id: "performance-overlay", question: "Why don't I see the overlay in my game?", answer: "Games in exclusive fullscreen switch off every other window. Choose borderless or windowed in the game's video settings. The overlay appears over the game when you press Ctrl+Shift+O, or by itself if you switch that on, and ARCYN Performance has to be open or beside the clock. If the frame rate shows a dash, allow frame counting once on the Overlay page, then sign out of Windows and back in." },
      { id: "performance-debloat", question: "Can Debloat break Windows?", answer: "Windows itself, drivers, security programs and what other apps need are protected and can't be selected. So are tools like Photos and Notepad, unless you allow them in the options. Only apps that Windows doesn't need are selected in advance, and nothing is removed before you confirm the list. What an app saved for itself goes with it, but your documents, pictures and downloads are not touched. The history offers most apps back." },
      { id: "performance-learn", question: "What does ARCYN Intelligence learn about me?", answer: "It keeps daily averages, like load and temperature, and which programs are busy in the background. They stay on your PC. On the Intelligence page you can switch it off or delete everything it learned." },
      { id: "performance-ai", question: "Does ARCYN AI cost anything?", answer: "ARCYN doesn't charge for it. It uses your own account with an AI provider, which may charge you, or a free model that runs on your PC with Ollama or LM Studio." },
      { id: "performance-update", question: "How do I update it?", answer: "From version 1.2.0 on, the app tells you when there is a newer one, and Update now installs it. You can also look yourself in Settings, under About. If you have an older version, download the newest one here and run it. Your settings stay." },
    ],
  },
  {
    id: "connect",
    topic: "Using ARCYN Connect",
    questions: [
      { id: "connect-account", question: "Do I need a new account for Connect?", answer: "No. Sign in with the ARCYN account you use in ARCYN Launcher or ARCYN Performance and choose a username. Without an account you can create one in the app or on this website." },
      { id: "connect-game", question: "Why isn't my game shown?", answer: "Connect waits about six seconds after a game opens, so a launcher that only flashes by isn't taken for one. If nothing appears, open your profile, choose Say what you play and pick the program from the list. Connect knows it from then on. Also look in Settings, under Games, whether Notice games is on." },
      { id: "connect-who", question: "Who can see what I play?", answer: "Only the people you chose. In Settings, under Privacy, you can choose everyone, followers, people you follow, friends, only people on your list, or nobody, and add people who always or never see it. While you appear offline, nobody sees a game." },
      { id: "connect-read", question: "Can ARCYN read my messages?", answer: "Not since version 0.2.0. Messages are locked on your device and opened on the other person's, and our database only holds what neither we nor anyone else can read. Both people need version 0.2.0. The lock above a conversation shows whether it is encrypted, and holds twelve groups of numbers you can compare to be sure. Messages from before, or to someone with an older version, are stored readable. We still know who writes to whom, and when." },
      { id: "connect-locked", question: "Connect says my messages are locked. What now?", answer: "The key of your messages is locked with your password. Type it once and they open. If you reset your password by email, Connect asks for the one you had before. If you don't remember it, sign in again on a PC or phone where your messages are still open. When there is none, you can begin with a new key: new messages work at once, and the old encrypted ones stay closed for good." },
      { id: "connect-notifications", question: "Why do I get no notifications?", answer: "Connect must be running. Closing its window is fine, it stays next to the clock, but after Quit nothing arrives until you open it again. In Settings, under Notifications, Show a test tells you whether Windows shows them. Do Not Disturb, in Connect or in Windows, keeps them quiet." },
      { id: "connect-name", question: "Can I change my username?", answer: "Yes, on your profile, once every 14 days. Your old name stays reserved for you for 30 days, so nobody can pose as you." },
      { id: "connect-block", question: "What happens when I block someone?", answer: "They can't write to you, follow you, find you or see anything about you, and you stop being friends. They aren't told. You can undo it in Settings, under Privacy. If someone threatens or harasses you, choose Report too." },
      { id: "connect-android", question: "How do I install Connect on my Android phone?", answer: "Open this website on the phone, go to Downloads and choose Download for Android. Open the file when it is there. Android asks once whether your browser may install apps. Allow it, go back and choose Install. Then sign in with the same account as on your PC. Newer versions install themselves from inside the app, after asking. There is no version for iPhone." },
      { id: "connect-android-late", question: "Messages arrive late on my phone. What can I do?", answer: "In Settings, under Notifications, choose Right away and allow Connect to run without limits in the background. Some phones, for example from Samsung, Xiaomi, Oppo or Huawei, also have a battery list of their own where Connect must be allowed." },
      { id: "connect-warning", question: "Windows warns me about the installer. Is that normal?", answer: "Yes, for now. The installer has no digital signature yet. Download it only from this website and compare the file with the SHA-256 value in the download center if you want to be sure." },
    ],
  },
  {
    id: "account",
    topic: "ARCYN account",
    questions: [
      { id: "account-need", question: "Do I need an account?", answer: "ARCYN MAX, ARCYN Launcher and ARCYN Performance work without one. ARCYN Connect, and the friends and messages in MAX, need one, because messages have to know where to go. An account keeps your preferences and looks in all of them, and your favorites and playtime in the launcher, so they come back on another PC or after installing Windows again." },
      { id: "account-email", question: "The email with the link doesn't arrive. What can I do?", answer: "Look in the spam folder first. If it isn't there, open the account page or one of the apps and send it again. Links work once and only for a short time, so use the newest one." },
      { id: "account-saved", question: "What is saved in my account?", answer: "From ARCYN Launcher: your preferences and personalization, favorites, hidden games, collections, the names you gave games, and when you played. From ARCYN Performance: its settings, looks and Boost profiles. From ARCYN Connect: your profile, friends, followers, messages, privacy rules and settings. Readings of your PC, API keys, folders, screenshots, recordings and anything about your Steam or other platform accounts stay on your PC." },
      { id: "account-delete", question: "How do I delete my account?", answer: "On the account page of this website, or in any of the apps in Settings, under Account. It deletes what all of them saved, also your conversations for the people you wrote with, needs your password, works at once and can't be undone. Your PCs keep their own copy of your settings." },
    ],
  },
  {
    id: "products",
    topic: "Other products",
    questions: [
      { id: "when", question: "When will Hub be released?", answer: "There is no date yet. When there is something to share, it will be on the news page and in the download center." },
      { id: "together", question: "Do the applications work together?", answer: "Yes, in two ways. ARCYN MAX is one app with everything in it. The separate apps share one ARCYN account, and each one works on its own." },
    ],
  },
];
