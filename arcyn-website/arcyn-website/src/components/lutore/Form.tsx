"use client";

import { useId, type ReactNode } from "react";
import { GROUP_TYPES, LIMITS } from "@/lib/contact";
import { useContact } from "@/lib/useContact";

const FIELD = "w-full border border-(--deep)/45 bg-white px-4 py-3 text-lg text-(--deep) outline-offset-2 aria-invalid:border-[#b3261e]";
function Field({ label, error, wide, children }: { label: string; error?: string; wide?: boolean; children: (p: { id: string; "aria-invalid": boolean; "aria-describedby": string | undefined; className: string }) => ReactNode }) {
  const id = useId();
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="mb-1.5 block font-semibold">{label}</label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": error ? `${id}-error` : undefined, className: FIELD })}
      {error && <p id={`${id}-error`} className="mt-1.5 text-[#b3261e]">{error}</p>}
    </div>
  );
}

export function GroupForm() {
  const { values, errors, state, problem, form, done, trap, bind, submit, again } = useContact("lutore", GROUP_TYPES);
  if (state === "sent")
    return (
      <div ref={done} tabIndex={-1} role="status" className="bg-(--mist) p-8 outline-none md:p-12">
        <h2 className="text-3xl font-semibold tracking-[-0.03em] md:text-4xl">Your message has arrived</h2>
        <p className="mt-4 max-w-[48ch] text-lg text-(--soft)">Thank you, {values.name.trim()}. We will answer at {values.email.trim()}.</p>
        <button type="button" onClick={again} className="mt-8 h-13 border border-(--deep)/45 px-7 font-semibold hover:border-(--deep)">Write another message</button>
      </div>
    );
  return (
    <form ref={form} noValidate onSubmit={submit} className="bg-(--mist) p-6 sm:p-9 lg:p-12">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" error={errors.name}>{(p) => <input {...p} {...bind("name")} type="text" autoComplete="name" maxLength={LIMITS.name} />}</Field>
        <Field label="Email" error={errors.email}>{(p) => <input {...p} {...bind("email")} type="email" autoComplete="email" maxLength={LIMITS.email} />}</Field>
        <Field label="What is it about?" error={errors.type}>{(p) => <select {...p} {...bind("type")}><option value="" disabled>Choose one</option>{GROUP_TYPES.map((t) => <option key={t}>{t}</option>)}</select>}</Field>
        <Field label="Subject" error={errors.subject}>{(p) => <input {...p} {...bind("subject")} type="text" maxLength={LIMITS.subject} />}</Field>
        <Field label="Message" error={errors.message} wide>{(p) => <textarea {...p} {...bind("message")} rows={8} maxLength={LIMITS.message} />}</Field>
      </div>
      {/* Hidden from people. Programs that fill in every field give themselves away. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden"><label>Website<input ref={trap} type="text" name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {problem && <p role="alert" className="mt-6 text-[#b3261e]">{problem}</p>}
      <button type="submit" disabled={state === "sending"} className="mt-8 h-13 bg-(--deep) px-8 font-semibold text-white hover:bg-(--sign) disabled:opacity-60 max-sm:w-full">{state === "sending" ? "Sending" : "Send message"}</button>
      <p className="mt-4 text-(--soft)">Your message is kept in our database for up to 180 days, and we use it only to answer you.</p>
    </form>
  );
}
