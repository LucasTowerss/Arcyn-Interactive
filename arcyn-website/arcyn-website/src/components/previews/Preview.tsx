import { Clapperboard, Crosshair, Files, Gamepad2, Keyboard, MessageCircle, Monitor, Search, Timer } from "lucide-react";
import type { Product } from "@/content/types";
import { ProductIcon } from "@/components/brand/ProductIcon";
import { cx } from "@/lib/format";

/**
 * Pictures of ideas, not of software: what an unreleased product could look like. They are drawn
 * with the page and scale with their frame, and every place that shows one says "Concept".
 */
const line = (values: number[]) => values.map((v, i) => `${i ? "L" : "M"}${(i / (values.length - 1)) * 100} ${40 - v * 38}`).join("");
const TRACE = [0.42, 0.46, 0.44, 0.5, 0.48, 0.53, 0.5, 0.56, 0.6, 0.55, 0.58, 0.63, 0.6, 0.66, 0.62, 0.68, 0.71, 0.65, 0.7, 0.74, 0.69, 0.73, 0.77, 0.72, 0.76];
const TRACE_2 = [0.2, 0.22, 0.21, 0.26, 0.24, 0.28, 0.3, 0.27, 0.31, 0.34, 0.3, 0.33, 0.37, 0.34, 0.38, 0.36, 0.41, 0.39, 0.42, 0.4, 0.45, 0.42, 0.47, 0.44, 0.48];

function Boost() {
  return (
    <div className="grid h-full grid-cols-[1fr_14em] gap-[1.6em] p-[1.7em]">
      <div className="flex min-w-0 flex-col">
        <p className="text-[1.05em] text-mute">This session</p>
        <p className="display text-[2.5em]">Running smoothly</p>
        <div className="relative mt-[1.6em] flex-1 border-b border-line-strong">
          {[25, 50, 75].map((y) => (
            <span key={y} className="absolute inset-x-0 border-t border-line" style={{ top: `${y}%` }} />
          ))}
          <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
            <path d={`${line(TRACE)}L100 40L0 40Z`} fill="var(--c)" opacity="0.14" />
            <path d={line(TRACE)} fill="none" stroke="var(--c)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            <path d={line(TRACE_2)} fill="none" stroke="#8a93ab" strokeWidth="1.5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <div className="mt-[0.9em] flex gap-[1.6em] text-[0.95em] text-mute">
          <span className="flex items-center gap-[0.5em]"><i className="h-[0.2em] w-[1.4em] bg-[var(--c)]" />Graphics card</span>
          <span className="flex items-center gap-[0.5em]"><i className="h-[0.2em] w-[1.4em] bg-[#8a93ab]" />Processor</span>
        </div>
      </div>
      <div className="flex flex-col justify-center gap-[1.7em] border-l border-line pl-[1.8em]">
        {[["Graphics card", 0.76], ["Video memory", 0.58], ["Processor", 0.48], ["Memory", 0.61]].map(([name, v]) => (
          <div key={name}>
            <p className="font-semibold">{name}</p>
            <div className="mt-[0.7em] h-[0.45em] rounded-full bg-raised"><div className="h-full rounded-full bg-[var(--c)]" style={{ width: `${Number(v) * 100}%` }} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

const Face = ({ letter, on, size = "2.7em" }: { letter: string; on?: boolean; size?: string }) => (
  <span className="relative grid shrink-0 place-items-center rounded-full bg-raised font-semibold text-frost" style={{ width: size, height: size }}>
    {letter}
    {on && <i className="absolute right-0 bottom-0 size-[0.75em] rounded-full border-[0.15em] border-card bg-[#5fd38a]" />}
  </span>
);
function Connect() {
  return (
    <div className="grid h-full grid-cols-[17em_1fr]">
      <div className="border-r border-line p-[1.4em]">
        <p className="heading text-[1.4em]">Friends</p>
        <ul className="mt-[1.1em] space-y-[0.1em]">
          {[["A", "Playing now", true], ["M", "Online", true], ["J", "Online", true], ["S", "Away", false], ["K", "Offline", false]].map(([l, s, on], i) => (
            <li key={String(l)} className={cx("flex items-center gap-[0.9em] rounded-[0.6em] p-[0.6em]", i === 0 && "bg-raised")}>
              <Face letter={String(l)} on={!!on} />
              <span className="min-w-0 flex-1">
                <i className="block h-[0.65em] rounded-full bg-white/70" style={{ width: `${[62, 48, 70, 54, 60][i]}%` }} />
                <span className={cx("mt-[0.45em] block text-[0.9em]", i === 0 ? "text-[var(--c)]" : "text-mute")}>{s}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex min-w-0 flex-col p-[1.8em]">
        <div className="flex flex-1 flex-col justify-end gap-[0.9em] text-[1.1em]">
          <p className="max-w-[70%] self-start rounded-[1em] rounded-bl-[0.2em] bg-raised px-[1.1em] py-[0.7em]">Are you on tonight?</p>
          <p className="max-w-[70%] self-end rounded-[1em] rounded-br-[0.2em] px-[1.1em] py-[0.7em] text-ground" style={{ background: "var(--c)" }}>Give me ten minutes</p>
          <p className="max-w-[70%] self-start rounded-[1em] rounded-bl-[0.2em] bg-raised px-[1.1em] py-[0.7em]">I’ll save you a spot</p>
        </div>
        <div className="mt-[1.5em] flex items-center gap-[0.8em] rounded-[0.7em] border border-line-strong px-[1.1em] py-[0.9em] text-mute"><MessageCircle className="size-[1.3em]" />Write a message</div>
      </div>
    </div>
  );
}

function Hub() {
  const tools = [[Gamepad2, "Controllers"], [Monitor, "Displays"], [Keyboard, "Shortcuts"], [Clapperboard, "Recordings"], [Files, "Game files"], [Timer, "Timers"], [Crosshair, "Aim practice"], [Search, "Find more"]] as const;
  return (
    <div className="flex h-full flex-col p-[2em]">
      <div className="flex items-center justify-between">
        <p className="display text-[2.4em]">Tools</p>
        <span className="flex w-[17em] items-center gap-[0.7em] rounded-[0.6em] border border-line-strong px-[1em] py-[0.7em] text-mute"><Search className="size-[1.2em]" />Search tools</span>
      </div>
      <div className="mt-[1.6em] grid flex-1 grid-cols-4 gap-px overflow-hidden rounded-[0.8em] bg-line">
        {tools.map(([Icon, name], i) => (
          <div key={name} className={cx("flex flex-col justify-between p-[1.3em]", i === 0 ? "bg-raised" : "bg-card")}>
            <Icon className={cx("size-[2.2em]", i === 0 ? "text-[var(--c)]" : "text-mute")} strokeWidth={1.6} />
            <span className="text-[1.1em] font-semibold">{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const SCREENS: Partial<Record<Product["icon"], () => React.ReactNode>> = { boost: Boost, connect: Connect, hub: Hub };

export function ConceptPreview({ product, className }: { product: Product; className?: string }) {
  const Screen = SCREENS[product.icon];
  return (
    <div role="img" aria-label={`Concept picture of ${product.name}. It is not a finished application.`} className={cx("window [container-type:inline-size]", className)} style={{ "--c": product.color, "--edge": product.color } as React.CSSProperties}>
      <div aria-hidden="true" className="flex aspect-[8/5] flex-col text-[1.85cqw] leading-[1.35]">
        <div className="flex h-[3.4em] shrink-0 items-center gap-[0.7em] border-b border-line px-[1.2em]">
          <ProductIcon product={product} className="size-[1.7em]" />
          <span className="font-semibold">{product.name}</span>
          <span className="ml-auto rounded-full border border-line-strong px-[0.9em] py-[0.2em] text-mute">Concept</span>
        </div>
        <div className="min-h-0 flex-1">{Screen ? <Screen /> : <div className="grid h-full place-items-center"><ProductIcon product={product} className="size-[14em]" /></div>}</div>
      </div>
    </div>
  );
}
