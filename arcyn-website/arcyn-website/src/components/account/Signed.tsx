"use client";

import { CircleCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { fromLink, kept } from "@/lib/account";
import { Panel } from "./parts";

/** Where the link in the confirmation email leads. */
export function Signed() {
  const [state, setState] = useState<"loading" | "in" | "old" | "out">("loading");
  const [email, setEmail] = useState("");
  useEffect(() => {
    void fromLink().then(({ session, failed }) => {
      const s = session ?? (failed ? null : kept());
      setEmail(s?.email ?? "");
      setState(s ? "in" : failed ? "old" : "out");
    });
  }, []);
  if (state === "loading") return <Panel><p className="text-mute">Checking the link</p></Panel>;
  if (state === "in")
    return (
      <Panel>
        <CircleCheck aria-hidden="true" className="size-14 text-[#5fd38a]" strokeWidth={1.5} />
        <h2 role="status" className="heading mt-6 text-3xl md:text-4xl">You are now signed in</h2>
        <p className="mt-3 max-w-[48ch] text-lg break-words text-mute">Your email is confirmed{email && <>: <span className="text-white">{email}</span></>}</p>
        <dl className="mt-8 border-t border-line">
          <div className="border-b border-line py-5"><dt className="font-semibold">Coming from ARCYN Connect?</dt><dd className="mt-1 text-mute">Go back to it. It signs in by itself within a few seconds, and you can close this page.</dd></div>
          <div className="border-b border-line py-5"><dt className="font-semibold">Using ARCYN MAX, ARCYN Launcher or ARCYN Performance?</dt><dd className="mt-1 text-mute">Sign in with the same email and password, in Settings under Account.</dd></div>
        </dl>
        <ButtonLink href="/account" className="mt-8">Go to my account</ButtonLink>
      </Panel>
    );
  return (
    <Panel>
      <h2 className="heading text-3xl">{state === "old" ? "This link doesn’t work anymore" : "You are not signed in"}</h2>
      <p className="mt-3 max-w-[48ch] text-lg text-mute">{state === "old" ? "Links work once and only for a short time. If you opened it before, your email is already confirmed and you can sign in." : "This page opens from the link in your confirmation email. If you already have an account, sign in."}</p>
      <ButtonLink href="/account" className="mt-7">Sign in</ButtonLink>
    </Panel>
  );
}
