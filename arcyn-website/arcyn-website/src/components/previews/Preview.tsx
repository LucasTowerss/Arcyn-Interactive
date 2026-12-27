import { Clapperboard, Crosshair, Files, Gamepad2, Keyboard, MessageCircle, Monitor, Search, Timer } from "lucide-react";
import type { Product } from "@/content/types";
import { ProductIcon } from "@/components/brand/ProductIcon";
import { cx } from "@/lib/format";

/**
 * Pictures of ideas, not of software: what an unreleased product could look like. They are drawn
 * with the page and scale with their frame, and every place that shows one says "Concept".
 */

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

const SCREENS: Partial<Record<Product["icon"], () => React.ReactNode>> = { connect: Connect, hub: Hub };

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
