import type { ReactNode } from "react";

/** A full page with one message, for errors and missing pages. */
export function Notice({ code, title, children, actions }: { code?: string; title: string; children: ReactNode; actions: ReactNode }) {
  return (
    <section className="relative isolate grid min-h-svh place-items-center overflow-hidden px-5 pt-28 pb-40 text-center">
      <div aria-hidden="true" className="absolute top-[72%] left-1/2 -z-10 h-[70rem] w-[200%] -translate-x-1/2 rounded-[50%] border-t border-blue/60 bg-ground shadow-[0_-4rem_12rem_rgb(71_123_255/0.3)] md:w-[130%]" />
      <div>
        {code && <p aria-hidden="true" className="text-[clamp(7rem,26vw,20rem)] leading-[0.8] font-extrabold tracking-[-0.015em] [font-stretch:125%]">{code}</p>}
        <h1 className="heading mt-10 text-[clamp(1.75rem,4vw,3rem)]">{title}</h1>
        <div className="mx-auto mt-4 max-w-[46ch] text-lg text-mute">{children}</div>
        <div className="mt-9 flex flex-wrap justify-center gap-3">{actions}</div>
      </div>
    </section>
  );
}
