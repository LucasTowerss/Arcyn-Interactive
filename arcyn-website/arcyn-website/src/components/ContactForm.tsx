"use client";

import { CircleCheck, LoaderCircle } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { cleanMessage, INQUIRY_TYPES, LIMITS, validateMessage, type ContactErrors, type ContactMessage } from "@/lib/contact";

const EMPTY: ContactMessage = { name: "", email: "", subject: "", type: "", message: "" };

function Field({ label, error, children }: { label: string; error?: string; children: (props: { id: string; "aria-invalid": boolean; "aria-describedby": string | undefined }) => ReactNode }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold">{label}</label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": error ? `${id}-error` : undefined })}
      {error && <p id={`${id}-error`} className="mt-2 text-[0.9375rem] text-[#ff9d9d]">{error}</p>}
    </div>
  );
}

export function ContactForm({ enabled }: { enabled: boolean }) {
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
    // The links beside the form choose a type: /contact?type=Partnership
    const type = new URLSearchParams(location.search).get("type");
    if (type && (INQUIRY_TYPES as readonly string[]).includes(type)) setValues((v) => ({ ...v, type }));
  }, []);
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
  const show = (found: ContactErrors) => {
    setErrors(found);
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (state === "sending" || !enabled) return;
    setProblem("");
    const message = cleanMessage(values);
    const found = validateMessage(message);
    if (Object.keys(found).length) return show(found);
    setState("sending");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...message, website: trap.current?.value, seconds: (Date.now() - opened.current) / 1000 }) });
      const answer = (await response.json().catch(() => ({}))) as { error?: string; errors?: ContactErrors };
      if (response.ok) return setState("sent");
      if (answer.errors) show(answer.errors);
      setProblem(answer.error ?? "Your message could not be sent. Try again in a moment.");
    } catch {
      setProblem("Your message could not be sent. Check your connection and try again.");
    }
    setState("idle");
  };

  if (state === "sent")
    return (
      <div ref={done} tabIndex={-1} role="status" className="rounded-panel border border-line bg-card p-8 outline-none md:p-12">
        <CircleCheck aria-hidden="true" className="size-12 text-[#5fd38a]" strokeWidth={1.5} />
        <h2 className="heading mt-6 text-3xl">Message sent</h2>
        <p className="mt-3 max-w-[48ch] text-lg text-mute">Thank you, {values.name.trim()}. We will answer at {values.email.trim()}.</p>
        <Button tone="secondary" className="mt-7" onClick={() => (setValues(EMPTY), setState("idle"), (opened.current = Date.now()))}>Write another message</Button>
      </div>
    );

  return (
    <form ref={form} noValidate onSubmit={submit} className="rounded-panel border border-line bg-card p-6 sm:p-8 lg:p-10">
      {!enabled && (
        <div role="note" className="mb-8 border-l-2 border-[#ffcf6b] pl-4">
          <p className="font-semibold">Sending messages isn’t enabled yet</p>
          <p className="mt-1 text-mute">This form is ready, but it isn’t connected to an inbox. Nothing you write here is sent or saved.</p>
        </div>
      )}
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" error={errors.name}>{(p) => <input {...p} {...bind("name")} type="text" autoComplete="name" maxLength={LIMITS.name} className="field" />}</Field>
        <Field label="Email" error={errors.email}>{(p) => <input {...p} {...bind("email")} type="email" autoComplete="email" maxLength={LIMITS.email} className="field" />}</Field>
        <Field label="Inquiry type" error={errors.type}>
          {(p) => (
            <select {...p} {...bind("type")} className="field min-h-[3.2rem]">
              <option value="" disabled>Choose one</option>
              {INQUIRY_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          )}
        </Field>
        <Field label="Subject" error={errors.subject}>{(p) => <input {...p} {...bind("subject")} type="text" maxLength={LIMITS.subject} className="field" />}</Field>
        <div className="sm:col-span-2">
          <Field label="Message" error={errors.message}>{(p) => <textarea {...p} {...bind("message")} rows={7} maxLength={LIMITS.message} className="field resize-y" />}</Field>
        </div>
      </div>
      {/* Hidden from people. Programs that fill in every field give themselves away. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>Website<input ref={trap} type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {problem && <p role="alert" className="mt-6 text-[#ff9d9d]">{problem}</p>}
      <Button type="submit" size="lg" disabled={!enabled || state === "sending"} className="mt-8 max-sm:w-full">
        {state === "sending" && <LoaderCircle aria-hidden="true" className="animate-spin" />}
        {!enabled ? "Sending isn’t enabled" : state === "sending" ? "Sending" : "Send message"}
      </Button>
      {enabled && <p className="mt-4 text-sm text-mute">We use these details only to answer you.</p>}
    </form>
  );
}
