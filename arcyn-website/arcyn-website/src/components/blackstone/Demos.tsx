"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

const GREEN = "#b9c443", ROCK = "#5d6869", BACK = "#1c2122", PALE = "#dfe3e1";
const n = (x: number) => Math.round(x).toLocaleString("en-US");

/** Calls `draw` for each frame while the picture can be seen and is not paused. */
function useStage(draw: (c: CanvasRenderingContext2D, w: number, h: number, d: number) => void) {
  const canvas = useRef<HTMLCanvasElement>(null), now = useRef(draw);
  const [run, setRun] = useState(true);
  now.current = draw;
  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) setRun(false); }, []);
  useEffect(() => {
    const el = canvas.current!, c = el.getContext("2d")!;
    let raf = 0, last = 0, seen = false;
    const paint = (d: number) => {
      const k = Math.min(2, devicePixelRatio || 1), w = el.clientWidth, h = el.clientHeight;
      if (el.width !== Math.round(w * k) || el.height !== Math.round(h * k)) { el.width = Math.round(w * k); el.height = Math.round(h * k); }
      c.setTransform(k, 0, 0, k, 0, 0); c.fillStyle = BACK; c.fillRect(0, 0, w, h);
      now.current(c, w, h, d);
    };
    const step = (t: number) => { raf = 0; paint(Math.min(0.05, (t - last) / 1000)); last = t; go(); };
    const go = () => { if (!raf && seen && run) raf = requestAnimationFrame(step); };
    const watch = new IntersectionObserver(([e]) => { seen = !!e?.isIntersecting; last = performance.now(); go(); });
    const size = new ResizeObserver(() => paint(0));
    watch.observe(el); size.observe(el);
    return () => { cancelAnimationFrame(raf); watch.disconnect(); size.disconnect(); };
  }, [run]);
  const button = <button type="button" onClick={() => setRun(!run)} aria-label={run ? "Pause" : "Run"} className="absolute right-3 bottom-3 grid size-11 place-items-center bg-[#121414]/80 text-white hover:bg-[#121414]">{run ? <Pause className="size-5" /> : <Play className="size-5" />}</button>;
  return { canvas, button };
}

function Panel({ children, side }: { children: ReactNode; side: ReactNode }) {
  return <div className="dark grid lg:grid-cols-[1.7fr_1fr]"><div className="relative min-h-72 lg:min-h-[26rem]">{children}</div><div className="flex flex-col gap-6 p-6 md:p-8">{side}</div></div>;
}
const Value = ({ name, value, bad }: { name: string; value: string; bad?: boolean }) => <div><dt className="text-(--slate)">{name}</dt><dd className={`slab tnum text-[clamp(1.6rem,2.6vw,2.25rem)] leading-tight font-bold tracking-[-0.04em] ${bad ? "text-[#ff9c7d]" : ""}`}>{value}</dd></div>;
function Choice<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  const name = useId();
  return <fieldset><legend className="mb-2 font-semibold">{label}</legend><div className="grid gap-1.5">{options.map(([v, text]) => <label key={v} className={`flex min-h-11 cursor-pointer items-center gap-3 px-3.5 has-focus-visible:outline-3 has-focus-visible:outline-(--green) ${v === value ? "bg-(--green) font-semibold text-[#121414]" : "bg-[#2a3031] hover:bg-[#353c3e]"}`}><input type="radio" name={name} value={v} checked={v === value} onChange={() => onChange(v)} className="sr-only" />{text}</label>)}</div></fieldset>;
}
function Slide({ label, value, min, max, step = 1, text, onChange }: { label: string; value: number; min: number; max: number; step?: number; text: string; onChange: (v: number) => void }) {
  const id = useId();
  return <div><label htmlFor={id} className="flex justify-between gap-4 font-semibold"><span>{label}</span><span className="tnum">{text}</span></label><input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={text} onChange={(e) => onChange(Number(e.target.value))} /></div>;
}

const RATES = [30, 60, 90, 120, 144, 240];
const WORK: [string, number][] = [["Input", 0.3], ["Game rules", 1.6], ["Movement and collision", 2.4], ["Finding what is visible", 0.9], ["Drawing", 6.8], ["Sound", 0.5]];
/** How long one picture may take, and what has to fit into that. */
export function Budget() {
  const [rate, setRate] = useState(1), [off, setOff] = useState<string[]>([]);
  const fps = RATES[rate]!, room = 1000 / fps, used = WORK.filter(([w]) => !off.includes(w)).reduce((s, [, t]) => s + t, 0);
  // A picture that is late waits for the next refresh of the screen.
  const waits = Math.max(1, Math.ceil(used / room - 1e-9)), full = Math.max(room, used) * 1.04;
  return (
    <div className="dark p-6 md:p-10">
      <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[1fr_1fr]">
        <Slide label="The screen shows" value={rate} min={0} max={RATES.length - 1} text={`${fps} pictures a second`} onChange={setRate} />
        <dl className="grid grid-cols-3 gap-6" aria-live="polite"><Value name="Time for one" value={`${room.toFixed(1)} ms`} /><Value name="Used" value={`${used.toFixed(1)} ms`} bad={used > room} /><Value name="Really shown" value={`${n(fps / waits)} fps`} bad={waits > 1} /></dl>
      </div>
      <div className="relative mt-10 h-24 bg-[#22282a]">
        <div className="flex h-full">{WORK.filter(([w]) => !off.includes(w)).map(([w, t], i) => <div key={w} title={`${w}, ${t} ms`} className="h-full border-r-2 border-[#121414] transition-[width] duration-300" style={{ width: `${(t / full) * 100}%`, background: used > room ? ["#a9583f", "#c26a4d"][i % 2] : ["#b9c443", "#98a238"][i % 2] }} />)}</div>
        <div className="absolute -inset-y-3 w-0.5 bg-white transition-[left] duration-300" style={{ left: `${(room / full) * 100}%` }}><span className="absolute bottom-full right-0 pb-1 text-sm whitespace-nowrap">Time is up</span></div>
      </div>
      <fieldset className="mt-8"><legend className="mb-3 font-semibold">What the engine does for each picture</legend><div className="flex flex-wrap gap-2">{WORK.map(([w, t]) => { const on = !off.includes(w); return <label key={w} className={`flex min-h-11 cursor-pointer items-center gap-2.5 px-3.5 has-focus-visible:outline-3 has-focus-visible:outline-(--green) ${on ? "bg-[#39413f]" : "bg-[#22282a] text-(--slate) line-through"}`}><input type="checkbox" checked={on} onChange={() => setOff(on ? [...off, w] : off.filter((x) => x !== w))} className="accent-[#b9c443]" />{w} <span className="tnum text-(--slate)">{t} ms</span></label>; })}</div></fieldset>
      <p className="mt-6 text-(--slate)">The times are examples, chosen to show the idea. They are not measurements of any engine.</p>
    </div>
  );
}

const PACES = [12, 60, 240], G = 15, JUMP = 7.4, FIXED = 1 / 120;
type Jumper = { y: number; v: number; most: number; peak: number; due: number; rest: number; wait: number };
const jumper = (): Jumper => ({ y: 0, v: 0, most: 0, peak: 0, due: 0, rest: 0, wait: 0.3 });
/** Three PCs of different speed, the same jump. */
export function Step() {
  const [how, setHow] = useState<"frame" | "fixed">("frame"), [peaks, setPeaks] = useState([0, 0, 0]);
  const all = useRef(PACES.map(jumper));
  const move = (j: Jumper, d: number) => { j.y += j.v * d; j.v -= G * d; j.most = Math.max(j.most, j.y); if (j.y <= 0 && j.v < 0) { j.y = 0; j.v = 0; } };
  const { canvas, button } = useStage((c, w, h, d) => {
    let told = false;
    const ground = h - 46, unit = (h - 110) / 2.5;
    // All three start together, once everyone has landed.
    if (all.current.every((j) => j.y === 0 && j.v === 0)) {
      if (all.current[0]!.most > 0) { all.current.forEach((j) => { j.peak = j.most; j.most = 0; j.wait = 0.7; }); told = true; }
      all.current.forEach((j) => { j.wait -= d; if (j.wait <= 0) { j.v = JUMP; j.due = 0; j.rest = 0; } });
    }
    all.current.forEach((j, i) => {
      const frame = 1 / PACES[i]!;
      j.due += d;
      while (j.due >= frame && (j.v !== 0 || j.y > 0)) {
        j.due -= frame;
        if (how === "frame") move(j, frame);
        else { j.rest += frame; while (j.rest >= FIXED - 1e-9) { j.rest -= FIXED; move(j, FIXED); } }
      }
      const x = (w * (i + 0.5)) / 3, s = Math.min(46, w / 11);
      if (j.peak) { const y = ground - j.peak * unit; c.strokeStyle = GREEN; c.lineWidth = 2; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(x - s * 1.3, y); c.lineTo(x + s * 1.3, y); c.stroke(); c.setLineDash([]); }
      c.fillStyle = PALE; c.beginPath(); for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3; c.lineTo(x + Math.cos(a) * s * 0.62, ground - s * 0.54 - j.y * unit + Math.sin(a) * s * 0.62); } c.fill();
      c.fillStyle = "#a3abaa"; c.font = "500 15px system-ui"; c.textAlign = "center"; c.fillText(`${PACES[i]} fps`, x, h - 16);
    });
    c.fillStyle = ROCK; c.fillRect(0, ground, w, 3);
    if (told) setPeaks(all.current.map((j) => j.peak));
  });
  const choose = (v: "frame" | "fixed") => { all.current = PACES.map(jumper); setPeaks([0, 0, 0]); setHow(v); };
  return <Panel side={<><Choice label="The engine moves things" value={how} onChange={choose} options={[["frame", "once per picture"], ["fixed", "in equal steps of 1/120 second"]]} /><dl className="grid gap-4">{PACES.map((p, i) => <Value key={p} name={`Height of the jump at ${p} fps`} value={peaks[i] ? `${peaks[i]!.toFixed(2)} m` : "–"} />)}</dl></>}><canvas ref={canvas} role="img" aria-label="Three shapes jump side by side, on PCs with 12, 60 and 240 pictures a second" className="absolute inset-0 size-full" />{button}</Panel>;
}

type Disc = { x: number; y: number; a: number; b: number; hit: boolean };
const RADIUS = 5;
/** Many things in one room: who touches whom? */
export function Touch() {
  const [many, setMany] = useState(400), [how, setHow] = useState<"all" | "grid">("all"), [asked, setAsked] = useState({ pairs: 0, found: 0 });
  const discs = useRef<Disc[]>([]), told = useRef(0);
  const { canvas, button } = useStage((c, w, h, d) => {
    const l = discs.current;
    while (l.length < many) { const a = Math.random() * 7, v = 18 + Math.random() * 40; l.push({ x: Math.random() * w, y: Math.random() * h, a: Math.cos(a) * v, b: Math.sin(a) * v, hit: false }); }
    l.length = many;
    for (const p of l) { p.x += p.a * d; p.y += p.b * d; if (p.x < RADIUS || p.x > w - RADIUS) { p.a = Math.abs(p.a) * (p.x < RADIUS ? 1 : -1); p.x = Math.max(RADIUS, Math.min(w - RADIUS, p.x)); } if (p.y < RADIUS || p.y > h - RADIUS) { p.b = Math.abs(p.b) * (p.y < RADIUS ? 1 : -1); p.y = Math.max(RADIUS, Math.min(h - RADIUS, p.y)); } p.hit = false; }
    let pairs = 0, found = 0;
    const ask = (p: Disc, q: Disc) => { pairs++; const x = p.x - q.x, y = p.y - q.y; if (x * x + y * y < 4 * RADIUS * RADIUS) { found++; p.hit = q.hit = true; } };
    if (how === "all") for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) ask(l[i]!, l[j]!);
    else {
      const S = 32, across = Math.ceil(w / S) + 1, cells = new Map<number, Disc[]>();
      const cell = (x: number, y: number) => cells.get(y * across + x);
      for (const p of l) { const k = Math.floor(p.y / S) * across + Math.floor(p.x / S), at = cells.get(k); if (at) at.push(p); else cells.set(k, [p]); }
      c.strokeStyle = "#2f3738"; c.lineWidth = 1; c.beginPath(); for (let x = 0; x < w; x += S) { c.moveTo(x + 0.5, 0); c.lineTo(x + 0.5, h); } for (let y = 0; y < h; y += S) { c.moveTo(0, y + 0.5); c.lineTo(w, y + 0.5); } c.stroke();
      for (const [k, here] of cells) {
        const x = k % across, y = Math.floor(k / across);
        here.forEach((p, i) => { for (let j = i + 1; j < here.length; j++) ask(p, here[j]!); });
        // Each pair of neighbouring cells once.
        for (const [a, b] of [[1, 0], [-1, 1], [0, 1], [1, 1]] as const) { if (x + a < 0 || x + a >= across) continue; const there = cell(x + a, y + b); if (there) for (const p of here) for (const q of there) ask(p, q); }
      }
    }
    for (const hit of [false, true]) { c.fillStyle = hit ? GREEN : ROCK; c.beginPath(); for (const p of l) if (p.hit === hit) { c.moveTo(p.x + RADIUS, p.y); c.arc(p.x, p.y, RADIUS, 0, 7); } c.fill(); }
    const now = performance.now();
    if (now - told.current > 250) { told.current = now; setAsked({ pairs, found }); }
  });
  return <Panel side={<><Choice label="The engine compares" value={how} onChange={setHow} options={[["all", "everything with everything"], ["grid", "only neighbors in a grid"]]} /><Slide label="Things in the room" value={many} min={50} max={900} step={50} text={n(many)} onChange={setMany} /><dl className="grid gap-4"><Value name="Comparisons for one picture" value={n(asked.pairs)} bad={asked.pairs > 60000} /><Value name="Pairs that touch" value={n(asked.found)} /></dl></>}><canvas ref={canvas} role="img" aria-label="Many discs moving through a room. Those that touch are green." className="absolute inset-0 size-full" />{button}</Panel>;
}

const hash = (i: number) => { const s = Math.sin(i * 127.1) * 43758.5; return s - Math.floor(s); };
const TREES = Array.from({ length: 1400 }, (_, i) => ({ x: hash(i + 1) * 2 - 1, y: hash(i + 7000) * 2 - 1, r: 0.006 + 0.013 * hash(i + 300) ** 2 })).filter((t) => Math.hypot(t.x, t.y) > 0.07);
const WIDE = 1.15;
/** A world from above, and the part of it a player sees. */
export function Sight() {
  const [how, setHow] = useState<"all" | "view" | "hidden">("view"), [drawn, setDrawn] = useState(0);
  const at = useRef({ turn: 0.4, to: 0.4, hand: false }), told = useRef(0);
  const { canvas, button } = useStage((c, w, h, d) => {
    const s = at.current, k = Math.max(w, h) / 2, X = w / 2, Y = h / 2;
    if (!s.hand) s.to += d * 0.22;
    s.turn += Math.atan2(Math.sin(s.to - s.turn), Math.cos(s.to - s.turn)) * Math.min(1, d * 7 + (d ? 0 : 1));
    const near = TREES.map((t) => ({ ...t, away: Math.hypot(t.x, t.y), side: Math.atan2(Math.sin(Math.atan2(t.y, t.x) - s.turn), Math.cos(Math.atan2(t.y, t.x) - s.turn)) }));
    const seen = new Set<number>();
    if (how === "all") near.forEach((_, i) => seen.add(i));
    else {
      const inside = near.map((t, i) => ({ t, i })).filter(({ t }) => Math.abs(t.side) - Math.asin(Math.min(1, t.r / t.away)) < WIDE / 2);
      if (how === "view") inside.forEach(({ i }) => seen.add(i));
      else {
        // From near to far, each one covers a part of what the player sees. Fully covered means not drawn.
        const N = 720, cover = new Uint8Array(N);
        for (const { t, i } of inside.sort((a, b) => a.t.away - b.t.away)) {
          const half = Math.asin(Math.min(1, t.r / t.away)), a = Math.max(0, Math.floor(((t.side - half) / WIDE + 0.5) * N)), b = Math.min(N - 1, Math.ceil(((t.side + half) / WIDE + 0.5) * N));
          let open = false;
          for (let x = a; x <= b; x++) if (!cover[x]) { open = true; cover[x] = 1; }
          if (open) seen.add(i);
        }
      }
    }
    c.fillStyle = "#2b3233"; c.beginPath(); c.moveTo(X, Y); c.arc(X, Y, k * 1.6, s.turn - WIDE / 2, s.turn + WIDE / 2); c.fill();
    for (const on of [false, true]) { c.fillStyle = on ? GREEN : "#4a5455"; c.beginPath(); near.forEach((t, i) => { if (seen.has(i) !== on) return; const x = X + t.x * k, y = Y + t.y * k, r = t.r * k; c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); }); c.fill(); }
    c.fillStyle = "#fff"; c.beginPath(); c.arc(X, Y, 6, 0, 7); c.fill();
    const now = performance.now();
    if (now - told.current > 200) { told.current = now; setDrawn(seen.size); }
  });
  const point = (e: React.PointerEvent<HTMLCanvasElement>) => { const b = e.currentTarget.getBoundingClientRect(); at.current.hand = true; at.current.to = Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2); };
  return <Panel side={<><Choice label="The engine draws" value={how} onChange={setHow} options={[["all", "the whole world"], ["view", "only what is in view"], ["hidden", "and nothing hidden behind it"]]} /><dl className="grid gap-4"><Value name="Drawn for this picture" value={n(drawn)} bad={how === "all"} /><Value name="Things in the world" value={n(TREES.length)} /></dl><p className="text-(--slate)">Point at the map to look around.</p></>}><canvas ref={canvas} onPointerMove={point} onPointerLeave={() => { at.current.hand = false; at.current.to = at.current.turn; }} role="img" aria-label="A map from above with a player in the middle. What the engine draws is green." className="absolute inset-0 size-full cursor-crosshair" />{button}</Panel>;
}
