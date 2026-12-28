"use client";

import { useRef, useState } from "react";
import { layers } from "@/content/blackstone";

const TONES = ["#7d8886", "#667170", "#525c5c", "#40494a", "#30383a", "#232a2c"];
const jag = (seed: number) => { let d = "M0 20"; for (let i = 0; i < 24; i++) { const s = Math.sin((i + seed * 31) * 57.3) * 951.13, y = 3 + 13 * (s - Math.floor(s)); d += `L${(i * 100) / 24} ${y.toFixed(1)}L${((i + 1) * 100) / 24} ${y.toFixed(1)}`; } return `${d}L100 20Z`; };

/** The engine as a cut through rock. A layer slides out when it is chosen. */
export function Strata() {
  const [at, setAt] = useState(5);
  const tabs = useRef<HTMLDivElement>(null);
  const layer = layers[at]!;
  const go = (i: number) => { const n = (i + layers.length) % layers.length; setAt(n); tabs.current?.querySelectorAll<HTMLElement>("[role=tab]")[n]?.focus(); };
  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1.15fr_1fr]">
      <div ref={tabs} role="tablist" aria-label="Layers of a game engine" aria-orientation="vertical" onKeyDown={(e) => { if (e.key === "ArrowDown") (e.preventDefault(), go(at + 1)); if (e.key === "ArrowUp") (e.preventDefault(), go(at - 1)); }} className="overflow-hidden pt-4 pr-6 md:pr-12">
        {layers.map((l, i) => {
          const on = i === at;
          return (
            <button key={l.id} id={`layer-${l.id}`} type="button" role="tab" aria-selected={on} aria-controls="layer-panel" tabIndex={on ? 0 : -1} onClick={() => setAt(i)} className={`relative flex w-full items-baseline gap-5 px-5 text-left transition-transform duration-300 ease-out md:px-7 ${on ? "translate-x-6 md:translate-x-12" : "hover:translate-x-2"}`} style={{ background: on ? "var(--green)" : TONES[i], color: on || i < 2 ? "#121414" : "#eef0ee", paddingBlock: `${1 + i * 0.16}rem`, zIndex: i }}>
              <svg aria-hidden="true" viewBox="0 0 100 20" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[calc(100%-1px)] h-3 w-full md:h-4"><path d={jag(i + 1)} fill={on ? "var(--green)" : TONES[i]} /></svg>
              <span className="slab text-[1.25rem] leading-tight font-bold tracking-[-0.03em] md:text-[1.5rem]">{l.name}</span>
              <span className="ml-auto text-right text-[0.9375rem] max-sm:hidden">{l.short}</span>
            </button>
          );
        })}
      </div>
      <div id="layer-panel" role="tabpanel" aria-labelledby={`layer-${layer.id}`} className="lg:min-h-[27rem]">
        <h3 className="text-[clamp(1.8rem,3vw,2.6rem)] leading-none font-extrabold tracking-[-0.045em]">{layer.name}</h3>
        <p className="mt-5 max-w-[48ch] text-xl leading-relaxed">{layer.job}</p>
        <ul className="mt-7 flex flex-wrap gap-2">{layer.parts.map((p) => <li key={p} className="bg-[#2a3031] px-3.5 py-1.5">{p}</li>)}</ul>
        <p className="mt-7 max-w-[48ch] text-(--slate)"><span className="font-semibold text-[#e6e9e7]">What makes it hard: </span>{layer.hard}</p>
      </div>
    </div>
  );
}
