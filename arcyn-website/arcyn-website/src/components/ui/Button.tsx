import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "@/lib/format";

type Tone = "primary" | "secondary" | "quiet";
const TONE: Record<Tone, string> = {
  primary: "bg-blue-deep text-white hover:bg-[#2f5de0]",
  secondary: "border border-line-strong bg-white/[0.03] text-ink hover:border-white/60 hover:bg-white/[0.07]",
  quiet: "text-frost hover:text-white underline decoration-white/25 underline-offset-[0.35em] hover:decoration-white",
};
const SIZE = { md: "min-h-11 px-5 text-[0.9375rem]", lg: "min-h-13 px-7 text-base" };

export const buttonClass = (tone: Tone = "primary", size: keyof typeof SIZE = "md", className?: string) =>
  cx("inline-flex items-center justify-center gap-2.5 rounded-control text-center font-semibold transition-[background-color,border-color,color,translate] duration-200 active:translate-y-px [&_svg]:size-[1.125em] [&_svg]:shrink-0", TONE[tone], tone === "quiet" ? "min-h-11" : SIZE[size], className);

interface Look { tone?: Tone; size?: keyof typeof SIZE; className?: string; children: ReactNode }

export function ButtonLink({ tone, size, className, ...rest }: Look & Omit<ComponentProps<typeof Link>, "className">) {
  return <Link {...rest} className={buttonClass(tone, size, className)} />;
}

export function Button({ tone, size, className, ...rest }: Look & Omit<ComponentProps<"button">, "className">) {
  return <button type="button" {...rest} className={buttonClass(tone, size, cx("disabled:cursor-not-allowed disabled:border disabled:border-line-strong disabled:bg-transparent disabled:text-mute", className))} />;
}
