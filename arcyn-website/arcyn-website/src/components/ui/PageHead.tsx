import type { ReactNode } from "react";

/** The opening of every page except the home page: a wide headline on a horizon of light. */
export function PageHead({ title, children, aside }: { title: string; children?: ReactNode; aside?: ReactNode }) {
  return (
    <header className="relative overflow-hidden border-b border-line pt-36 pb-16 md:pt-48 md:pb-24">
      <div aria-hidden="true" className="absolute top-full left-1/2 h-[60rem] w-[190%] -translate-x-1/2 -translate-y-10 md:-translate-y-[4.5rem] rounded-[50%] border-t border-blue/50 bg-ground shadow-[0_-3rem_9rem_-1rem_rgb(71_123_255/0.3)] md:w-[130%]" />
      <div className="shell relative flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
        <div className="max-w-5xl">
          <h1 className="display text-[clamp(1.95rem,1.2rem+4.2vw,5.25rem)]">{title}</h1>
          {children && <div className="mt-6 max-w-[58ch] text-lg text-mute md:text-xl md:leading-relaxed">{children}</div>}
        </div>
        {aside}
      </div>
    </header>
  );
}
