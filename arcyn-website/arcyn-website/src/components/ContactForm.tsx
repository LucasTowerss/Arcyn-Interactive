"use client";

import { CircleCheck, LoaderCircle } from "lucide-react";
import { useId, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { INQUIRY_TYPES, LIMITS } from "@/lib/contact";
import { useContact } from "@/lib/useContact";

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

export function ContactForm({ mail }: { mail: boolean }) {
  const { values, errors, state, problem, form, done, trap, bind, submit, again } = useContact("website", INQUIRY_TYPES, mail);

  if (state === "sent")
    return (
      <div ref={done} tabIndex={-1} role="status" className="rounded-panel border border-line bg-card p-8 outline-none md:p-12">
        <CircleCheck aria-hidden="true" className="size-12 text-[#5fd38a]" strokeWidth={1.5} />
        <h2 className="heading mt-6 text-3xl">Message sent</h2>
        <p className="mt-3 max-w-[48ch] text-lg text-mute">Thank you, {values.name.trim()}. We will answer at {values.email.trim()}.</p>
        <Button tone="secondary" className="mt-7" onClick={again}>Write another message</Button>
      </div>
    );

  return (
    <form ref={form} noValidate onSubmit={submit} className="rounded-panel border border-line bg-card p-6 sm:p-8 lg:p-10">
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
      <Button type="submit" size="lg" disabled={state === "sending"} className="mt-8 max-sm:w-full">
        {state === "sending" && <LoaderCircle aria-hidden="true" className="animate-spin" />}
        {state === "sending" ? "Sending" : "Send message"}
      </Button>
      <p className="mt-4 text-sm text-mute">Your message is kept in our database for up to 180 days, and we use it only to answer you.</p>
    </form>
  );
}
