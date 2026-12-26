"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Screenshot } from "@/content/types";
import { cx } from "@/lib/format";

/** One large picture and small ones to choose from. Works with a pointer, touch and arrow keys. */
export function Gallery({ shots }: { shots: Screenshot[] }) {
  const [at, setAt] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const shot = shots[at]!;
  const choose = (i: number) => {
    const next = (i + shots.length) % shots.length;
    setAt(next);
    tabs.current?.querySelectorAll("button")[next]?.focus();
  };
  return (
    <div>
      <div id="gallery-picture" role="tabpanel" aria-label={shot.caption} className="window">
        <Image key={shot.src} src={shot.src} alt={shot.alt} width={2000} height={1250} sizes="(min-width: 94rem) 86rem, 94vw" quality={85} className="page-in block h-auto w-full" />
      </div>
      <p className="mt-5 text-mute" aria-live="polite">{shot.caption}</p>
      <div ref={tabs} role="tablist" aria-label="Screenshots" className="-mx-1 mt-4 flex gap-3 overflow-x-auto p-1 pb-3" onKeyDown={(e) => (e.key === "ArrowRight" ? choose(at + 1) : e.key === "ArrowLeft" ? choose(at - 1) : undefined)}>
        {shots.map((s, i) => (
          <button key={s.src} type="button" role="tab" aria-selected={i === at} aria-controls="gallery-picture" aria-label={s.caption} tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)} className={cx("w-32 shrink-0 overflow-hidden rounded-control ring-1 transition-[opacity,box-shadow] duration-300 sm:w-40", i === at ? "ring-2 ring-blue" : "opacity-60 ring-line hover:opacity-100")}>
            <Image src={s.src} alt="" width={320} height={200} sizes="10rem" className="block h-auto w-full" />
          </button>
        ))}
      </div>
    </div>
  );
}
