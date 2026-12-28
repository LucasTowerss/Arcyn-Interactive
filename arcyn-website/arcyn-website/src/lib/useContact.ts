"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { sendMessage } from "./account";
import { cleanMessage, validateMessage, type ContactErrors, type ContactMessage } from "./contact";

const EMPTY: ContactMessage = { name: "", email: "", subject: "", type: "", message: "" };

/** Everything a contact form does, without how it looks. `mail`: the site can also send emails.
 * `company`: which company of the group it is for, when it isn't the group itself. */
export function useContact(app: "website" | "lutore", types: readonly string[], mail = false, company?: string) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [problem, setProblem] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const opened = useRef(0);
  const trap = useRef<HTMLInputElement>(null);
  useEffect(() => {
    opened.current = Date.now();
    // Links choose a type: /contact?type=Partnership
    const type = new URLSearchParams(location.search).get("type");
    if (type && types.includes(type)) setValues((v) => ({ ...v, type }));
  }, [types]);
  useEffect(() => {
    if (state === "sent") done.current?.focus();
  }, [state]);

  const bind = (key: keyof ContactMessage) => ({
    name: key,
    value: values[key],
    onChange: (e: { target: { value: string } }) => {
      setValues({ ...values, [key]: e.target.value });
      if (errors[key]) setErrors({ ...errors, [key]: undefined });
    },
  });
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (state === "sending") return;
    setProblem("");
    const message = cleanMessage(values);
    const found = validateMessage(message, types);
    if (Object.keys(found).length) {
      setErrors(found);
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
      return;
    }
    setState("sending");
    try {
      const seconds = (Date.now() - opened.current) / 1000;
      // People don't see that field and need more than two seconds. Programs that fill in forms
      // are told all is well, so they don't try again differently.
      if (!trap.current?.value && seconds >= 2) {
        await sendMessage(app, message, company);
        // The message is safe already. The email only says that it is there.
        if (mail) await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...message, seconds }) }).catch(() => {});
      }
      setState("sent");
    } catch (x) {
      setProblem(x instanceof Error ? x.message : "Your message could not be sent. Try again in a moment.");
      setState("idle");
    }
  };
  const again = () => (setValues(EMPTY), setErrors({}), setState("idle"), (opened.current = Date.now()));
  return { values, errors, state, problem, form, done, trap, bind, submit, again };
}
