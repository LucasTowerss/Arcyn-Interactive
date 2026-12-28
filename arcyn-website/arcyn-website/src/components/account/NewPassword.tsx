"use client";

import { CircleCheck } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { fromLink, setPassword, type Session } from "@/lib/account";
import { Input, Panel, PASSWORD_NOTE, Problem, Send } from "./parts";

/** Where the link in the "forgot password" email leads. */
export function NewPassword() {
  const [state, setState] = useState<"loading" | "ready" | "old" | "done">("loading");
  const [session, setSession] = useState<Session | null>(null);
  const [password, setWord] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  useEffect(() => {
    void fromLink().then(({ session: s }) => (setSession(s ?? null), setState(s ? "ready" : "old")));
  }, []);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!session || busy) return;
    if (password.length < 8) return setProblem("Use at least 8 characters for the password.");
    setBusy(true);
    setProblem("");
    try {
      await setPassword(session, password);
      setState("done");
    } catch (x) {
      setProblem(x instanceof Error ? x.message : "Something went wrong. Try again.");
    } finally {
      setBusy(false);
      setWord("");
    }
  };
  if (state === "loading") return <Panel><p className="text-mute">Checking the link</p></Panel>;
  if (state === "old")
    return (
      <Panel>
        <h2 className="heading text-3xl">This link doesn’t work anymore</h2>
        <p className="mt-3 max-w-[48ch] text-lg text-mute">Links work once and only for a short time. Ask for a new one with “Forgot your password?”.</p>
        <ButtonLink href="/account" className="mt-7">Go to my account</ButtonLink>
      </Panel>
    );
  if (state === "done")
    return (
      <Panel>
        <CircleCheck aria-hidden="true" className="size-12 text-[#5fd38a]" strokeWidth={1.5} />
        <h2 role="status" className="heading mt-6 text-3xl">Your password is changed</h2>
        <p className="mt-3 max-w-[48ch] text-lg text-mute">Sign in with the new one inside your ARCYN applications, in Settings under Account.</p>
        <p className="mt-3 max-w-[48ch] text-mute">Do you use ARCYN Connect? Your messages are still locked with the password you had before. Connect asks for that one once. If you don’t remember it, a PC or phone where your messages are open can lock them with the new one: sign in there again.</p>
        <ButtonLink href="/account" className="mt-7">Go to my account</ButtonLink>
      </Panel>
    );
  return (
    <Panel>
      <form onSubmit={submit} noValidate className="grid gap-6">
        <p className="text-mute">For {session?.email}</p>
        <Input label="New password" note={PASSWORD_NOTE} type="password" autoFocus autoComplete="new-password" value={password} onChange={(e) => setWord(e.target.value)} />
        <Problem>{problem}</Problem>
        <div><Send busy={busy} disabled={!password}>Save password</Send></div>
      </form>
    </Panel>
  );
}
