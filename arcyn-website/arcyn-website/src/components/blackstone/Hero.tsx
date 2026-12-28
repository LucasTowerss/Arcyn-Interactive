"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Stone } from "./stone";

/** The first view: stone in the mist. A picture stands there until the scene is drawn, and stays where it can't be. */
export function Hero({ children }: { children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null), scene = useRef<Stone | null>(null);
  const [state, setState] = useState<"wait" | "on" | "off">("wait");
  const [wire, setWire] = useState(false);
  const [facts, setFacts] = useState({ columns: 0, triangles: 0 });
  useEffect(() => {
    let gone = false;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    void import("./stone").then((m) => {
      if (gone || !canvas.current) return;
      const s = m.stone(canvas.current, still, () => setState("on"));
      if (!s) return setState("off");
      scene.current = s;
      setFacts({ columns: s.columns, triangles: s.triangles });
    }).catch(() => setState("off"));
    return () => { gone = true; scene.current?.stop(); scene.current = null; };
  }, []);
  const n = (x: number) => x.toLocaleString("en-US");
  return (
    <section className="relative -mt-20 overflow-hidden bg-(--fog)" onClick={(e) => { if (!(e.target as HTMLElement).closest("a, button")) scene.current?.hit(e.clientX, e.clientY); }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <picture><source media="(max-aspect-ratio: 9/10)" srcSet="/images/blackstone/stone-tall.webp" /><img src="/images/blackstone/stone.webp" alt="" fetchPriority="high" className="absolute inset-0 size-full object-cover object-bottom" /></picture>
      <canvas ref={canvas} aria-hidden="true" className={`absolute inset-0 size-full transition-opacity duration-500 ${state === "on" ? "" : "opacity-0"}`} />
      <div className="shell relative flex min-h-svh flex-col pt-28 pb-6 md:pt-36 md:pb-8">
        {children}
        {state === "on" && (
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 self-start bg-[#121414]/88 py-3 pr-5 pl-3 text-[0.9375rem] text-[#e6e9e7]">
            <button type="button" aria-pressed={wire} onClick={() => { scene.current?.wire(!wire); setWire(!wire); }} className="cut min-h-11 bg-(--green) px-4 font-semibold text-[#121414] hover:bg-[#cdd85a]">{wire ? "Show the stone" : "Show the wireframe"}</button>
            <p className="tnum max-w-[62ch]">{n(facts.columns)} columns, {n(facts.triangles)} triangles, one draw call. Drawn live by your browser, not by InnerRock.</p>
          </div>
        )}
      </div>
    </section>
  );
}
