"use client";

import { LoaderCircle } from "lucide-react";
import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";

export const PASSWORD_NOTE = "At least 8 characters. Don’t use the password of another site.";

export function Input({ label, note, ...rest }: { label: string; note?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold">{label}</label>
      <input id={id} aria-describedby={note ? `${id}-note` : undefined} className="field" {...rest} />
      {note && <p id={`${id}-note`} className="mt-2 text-[0.9375rem] text-mute">{note}</p>}
    </div>
  );
}

export const Problem = ({ children }: { children: ReactNode }) => (children ? <p role="alert" className="text-[#ff9d9d]">{children}</p> : null);

export function Send({ busy, disabled, children }: { busy: boolean; disabled?: boolean; children: ReactNode }) {
  return (
    <Button type="submit" size="lg" disabled={busy || disabled} className="max-sm:w-full">
      {busy && <LoaderCircle aria-hidden="true" className="animate-spin" />} {children}
    </Button>
  );
}

export const Panel = ({ children }: { children: ReactNode }) => <div className="self-start rounded-panel border border-line bg-card p-6 sm:p-8 lg:p-10">{children}</div>;
