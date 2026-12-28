"use client";

import { CircleCheck, MailCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { deleteAccount, download, drop, fromLink, kept, overview, sendConfirmation, sendReset, setPassword, signIn, signOut, signUp, type Saved, type Session } from "@/lib/account";
import { site } from "@/config/site";
import { cx, formatDate } from "@/lib/format";
import { Input, Panel, PASSWORD_NOTE, Problem, Send } from "./parts";

type View = "loading" | "in" | "up" | "reset" | "sent" | "confirm" | "home";
const text = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong. Try again.");

export function AccountPanel() {
  const router = useRouter();
  const [view, setView] = useState<View>("loading");
  const [session, setSession] = useState<Session | null>(null);
  const [note, setNote] = useState("");
  const [email, setEmail] = useState("");
  const [password, setWord] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");

  useEffect(() => {
    void fromLink().then(({ session: s, type, failed }) => {
      // Apps from before that page existed send their links here.
      if (s && type === "signup") return router.replace("/account/signed");
      const found = s ?? kept();
      if (failed) setProblem("That link was already used or is too old. Sign in, or ask for a new one.");
      setSession(found);
      setView(found ? "home" : "in");
    });
  }, [router]);

  const show = (v: View) => (setView(v), setProblem(""), setWord(""));
  const enter = (s: Session, words = "") => (setSession(s), setNote(words), show("home"));
  const leave = (words = "") => (setSession(null), setNote(words), show("in"));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setProblem("That email address doesn’t look right.");
    if (view === "up" && password.length < 8) return setProblem("Use at least 8 characters for the password.");
    setBusy(true);
    setProblem("");
    try {
      if (view === "in") enter(await signIn(email, password));
      else if (view === "up") {
        const s = await signUp(email, password, name);
        if (s) enter(s, "Your account is ready. Sign in with it inside ARCYN MAX, ARCYN Launcher or ARCYN Performance, in Settings under Account.");
        else show("confirm");
      } else {
        await sendReset(email);
        show("sent");
      }
    } catch (x) {
      setProblem(text(x));
      setWord("");
    } finally {
      setBusy(false);
    }
  };

  if (view === "loading") return <Panel><p className="text-mute">Loading</p></Panel>;
  if (view === "home" && session) return <Home session={session} note={note} onSession={setSession} onLeave={leave} />;
  if (view === "sent" || view === "confirm") return <Mail kind={view} email={email} onBack={() => show("in")} />;

  return (
    <Panel>
      {note && <p role="status" className="mb-6 flex gap-3"><CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#5fd38a]" /> {note}</p>}
      {view !== "reset" ? (
        <div role="tablist" aria-label="Account" className="mb-8 flex gap-7 border-b border-line">
          {(["in", "up"] as const).map((v) => (
            <button key={v} type="button" role="tab" aria-selected={view === v} onClick={() => show(v)} className={cx("-mb-px min-h-11 border-b-2 pb-3 text-lg font-semibold transition-colors", view === v ? "border-blue text-white" : "border-transparent text-mute hover:text-white")}>
              {v === "in" ? "Sign in" : "Create account"}
            </button>
          ))}
        </div>
      ) : (
        <div className="mb-8">
          <h2 className="heading text-3xl">Forgot your password?</h2>
          <p className="mt-3 max-w-[48ch] text-mute">Type the email of your account, and you get a link to choose a new password.</p>
        </div>
      )}
      <form onSubmit={submit} noValidate className="grid gap-6">
        {view === "up" && site.accountsOpening && (
          <div role="note" className="border-l-2 border-[#ffcf6b] pl-4">
            <p className="font-semibold">New accounts are just opening</p>
            <p className="mt-1 text-mute">We can’t send the confirmation email to every address yet. If yours isn’t accepted, try again in a few days.</p>
          </div>
        )}
        {view === "up" && <Input label="Name" note="Shown in ARCYN. Leave it empty if you like." value={name} maxLength={40} autoComplete="nickname" onChange={(e) => setName(e.target.value)} />}
        <Input label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        {view !== "reset" && <Input label="Password" type="password" note={view === "up" ? PASSWORD_NOTE : undefined} autoComplete={view === "up" ? "new-password" : "current-password"} value={password} onChange={(e) => setWord(e.target.value)} />}
        <Problem>{problem}</Problem>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Send busy={busy} disabled={!email || (view !== "reset" && !password)}>{view === "in" ? "Sign in" : view === "up" ? "Create account" : "Send the link"}</Send>
          {view !== "up" && <Button tone="quiet" onClick={() => show(view === "reset" ? "in" : "reset")}>{view === "reset" ? "Back" : "Forgot your password?"}</Button>}
        </div>
      </form>
    </Panel>
  );
}

function Mail({ kind, email, onBack }: { kind: "sent" | "confirm"; email: string; onBack: () => void }) {
  const [state, setState] = useState("");
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => box.current?.focus(), []);
  const again = async () => {
    try {
      await (kind === "confirm" ? sendConfirmation(email) : sendReset(email));
      setState("Sent again.");
    } catch (e) {
      setState(text(e));
    }
  };
  return (
    <div ref={box} tabIndex={-1} role="status" className="rounded-panel border border-line bg-card p-8 outline-none md:p-12">
      <MailCheck aria-hidden="true" className="size-12 text-frost" strokeWidth={1.5} />
      <h2 className="heading mt-6 text-3xl">Look at your email</h2>
      <p className="mt-3 max-w-[48ch] text-lg text-mute">
        {kind === "confirm" ? `If ${email.trim()} is new here, a message is on its way. Open its link and you are signed in.` : `If ${email.trim()} has an account, a message with a link to choose a new password is on its way.`}
      </p>
      <p className="mt-3 text-mute">Nothing there after a few minutes? Look in the spam folder.</p>
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <Button onClick={onBack}>Sign in</Button>
        <Button tone="secondary" onClick={again}>Send it again</Button>
        {state && <span className="text-mute">{state}</span>}
      </div>
    </div>
  );
}

function Home({ session, note, onSession, onLeave }: { session: Session; note: string; onSession: (s: Session) => void; onLeave: (note?: string) => void }) {
  const [saved, setSaved] = useState<Saved | null>(null);
  const [problem, setProblem] = useState("");
  const [box, setBox] = useState<"" | "password" | "delete" | "data">("");
  const [one, setOne] = useState("");
  const [two, setTwo] = useState("");
  const [busy, setBusy] = useState(false);
  const [wrong, setWrong] = useState("");
  const [done, setDone] = useState(note);

  useEffect(() => {
    let gone = false;
    overview(session).then(
      (s) => !gone && setSaved(s),
      (e: { code?: string; message?: string }) => {
        if (gone) return;
        if (/^(refresh_token|session|user_not_found|bad_jwt|23503|28000|401)/.test(e.code ?? "")) {
          drop();
          onLeave("You were signed out. Sign in again.");
        } else setProblem(text(e));
      },
    );
    return () => {
      gone = true;
    };
    // A new token is not a new person.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.email]);

  const open = (b: typeof box) => (setBox(b), setOne(""), setTwo(""), setWrong(""));
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (box === "password" && two.length < 8) return setWrong("Use at least 8 characters for the password.");
    setBusy(true);
    setWrong("");
    try {
      if (box === "data") await save(one);
      else if (box === "password") {
        onSession(await setPassword(session, two, one));
        open("");
        setDone("Your password is changed.");
      } else {
        await deleteAccount(session, one);
        onLeave("Your account is deleted, with everything saved in it.");
      }
    } catch (x) {
      setWrong(text(x));
    } finally {
      setBusy(false);
    }
  };
  /** The first try goes without the password, which is only needed for encrypted messages. */
  const save = async (word?: string | false) => {
    const locked = await download(session, word);
    open("");
    setProblem("");
    setDone(!locked ? "Your data is saved as a file." : `Your data is saved as a file. ${locked === 1 ? "1 message" : `${locked} messages`} in it stayed locked.`);
  };
  const ask = (e: unknown) => ((e as { code?: string }).code === "locked" ? open("data") : setProblem(text(e)));
  const facts: [string, string][] = saved
    ? [
        ["Username", saved.username ? `@${saved.username}` : "Choose one in ARCYN Connect or ARCYN MAX"],
        ["ARCYN Launcher settings", saved.settingsAt ? `Saved on ${formatDate(saved.settingsAt.slice(0, 10))}` : "Nothing yet"],
        ["ARCYN Performance settings", saved.performanceAt ? `Saved on ${formatDate(saved.performanceAt.slice(0, 10))}` : "Nothing yet"],
        ["Marked games", saved.games ? String(saved.games) : "None yet"],
        ["Time played", saved.hours ? `${saved.hours.toLocaleString("en", { maximumFractionDigits: 1 })} hours` : "Nothing yet"],
      ]
    : [];
  return (
    <Panel>
      {done && <p role="status" className="mb-7 flex gap-3"><CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#5fd38a]" /> {done}</p>}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="heading text-3xl break-words">{saved?.name || "Your account"}</h2>
          <p className="mt-1.5 break-all text-mute">{session.email}</p>
        </div>
        <Button tone="secondary" onClick={() => (void signOut(session), onLeave())}>Sign out</Button>
      </div>
      <Problem>{problem}</Problem>
      <dl className="mt-8 border-t border-line">
        {facts.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-6 border-b border-line py-4">
            <dt className="text-mute">{k}</dt>
            <dd className="font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 max-w-[60ch] text-mute">ARCYN MAX, ARCYN Launcher, ARCYN Performance and ARCYN Connect save here by themselves while you are signed in. Change what is saved in their settings, under Account.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button tone="secondary" onClick={() => save().catch(ask)}>Download my data</Button>
        <Button tone="secondary" onClick={() => open(box === "password" ? "" : "password")}>Change password</Button>
        <Button tone="secondary" onClick={() => open(box === "delete" ? "" : "delete")} className="border-[#ff8a8a]/50 text-[#ff9d9d]">Delete account</Button>
      </div>
      {box && (
        <form onSubmit={submit} noValidate className="mt-8 grid gap-6 border-t border-line pt-8">
          {box === "delete" && <p className="max-w-[56ch]">This deletes {session.email} and everything saved in it for good. Nobody can bring it back. Conversations in ARCYN Connect disappear for the other people too. Your PCs keep their own copy.</p>}
          {box === "data" && <p className="max-w-[56ch]">Your messages in ARCYN Connect are encrypted, and only your password opens them. Type it, and the file holds them in a form you can read. They are opened in your browser, not by us.</p>}
          <Input key={box} label={box === "delete" ? "Type your password to confirm" : box === "data" ? "Password" : "Current password"} type="password" autoFocus autoComplete="current-password" value={one} onChange={(e) => setOne(e.target.value)} />
          {box === "password" && <Input label="New password" note={PASSWORD_NOTE} type="password" autoComplete="new-password" value={two} onChange={(e) => setTwo(e.target.value)} />}
          <Problem>{wrong}</Problem>
          <div className="flex flex-wrap gap-3">
            <Send busy={busy} disabled={!one || (box === "password" && !two)}>{box === "delete" ? "Delete account" : box === "data" ? "Save the file" : "Change password"}</Send>
            {box === "data" && <Button tone="quiet" onClick={() => save(false).catch(ask)}>Save without reading them</Button>}
            <Button tone="quiet" onClick={() => open("")}>Cancel</Button>
          </div>
        </form>
      )}
    </Panel>
  );
}
