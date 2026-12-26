"use client";

import { useEffect, useRef } from "react";
import { MARK } from "@/components/brand/Mark";
import { cx } from "@/lib/format";

/**
 * The hero's landscape: a field of lines in perspective, out of which the ARCYN mark rises.
 * It is drawn on a plain canvas, stops while nobody can see it, and stands still for people
 * who prefer less motion.
 */
const GRID = 256;

/** How high the ground is at each point: the mark, with soft slopes. */
function relief(): Float32Array {
  const c = document.createElement("canvas");
  c.width = c.height = GRID;
  const x = c.getContext("2d", { willReadFrequently: true })!;
  const [left, top, size] = MARK.box;
  x.scale(GRID / (size + 8), GRID / (size + 8));
  x.translate(-left + 4, -top + 4);
  x.strokeStyle = x.fillStyle = "#fff";
  x.lineJoin = "round";
  x.lineWidth = 7.5;
  x.stroke(new Path2D(MARK.peak));
  x.globalCompositeOperation = "destination-out";
  x.beginPath();
  x.arc(32, 78, 38.5, 0, Math.PI * 2);
  x.fill();
  x.globalCompositeOperation = "source-over";
  x.lineWidth = 4.8;
  x.lineCap = "round";
  x.stroke(new Path2D(MARK.horizon));
  const data = x.getImageData(0, 0, GRID, GRID).data;
  let map = Float32Array.from({ length: GRID * GRID }, (_, i) => data[i * 4 + 3]! / 255);
  // Two passes of a small blur in both directions turn the edges into slopes.
  const blur = (step: number, r: number) => {
    const out = new Float32Array(map.length);
    for (let i = 0; i < map.length; i++) {
      let sum = 0;
      for (let k = -r; k <= r; k++) sum += map[Math.min(map.length - 1, Math.max(0, i + k * step))]!;
      out[i] = sum / (2 * r + 1);
    }
    map = out;
  };
  for (let n = 0; n < 2; n++) (blur(1, 2), blur(GRID, 2));
  return map;
}

export function Field({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const x = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const map = relief();
    /** Height between the four nearest points, so slopes stay smooth. */
    const at = (u: number, v: number) => {
      if (u < 0 || v < 0 || u > 0.99 || v > 0.99) return 0;
      const [gx, gy] = [u * GRID, v * GRID];
      const i = (gy | 0) * GRID + (gx | 0);
      const [a, b] = [gx % 1, gy % 1];
      return (map[i]! * (1 - a) + map[i + 1]! * a) * (1 - b) + (map[i + GRID]! * (1 - a) + map[i + GRID + 1]! * a) * b;
    };
    let [w, h, k] = [0, 0, 1];
    let frame = 0;
    let born = 0;
    let visible = true;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const motes = Array.from({ length: 46 }, (_, i) => ({ u: (i * 0.618) % 1, v: (i * 0.387) % 1, s: 0.25 + ((i * 0.271) % 1) * 0.6, o: (i * 0.713) % 1 }));

    const draw = (time: number) => {
      const t = time / 1000;
      const grow = still.matches ? 1 : Math.min(1, (time - born) / 2200);
      const rise = 1 - Math.pow(1 - grow, 4);
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      x.setTransform(k, 0, 0, k, 0, 0);
      x.clearRect(0, 0, w, h);

      const small = w < 1000;
      const cx = (small ? w * 0.5 : w * 0.735) + pointer.x * -14;
      const size = small ? Math.min(w * 0.82, h * 0.5) : Math.min(w * 0.42, h * 0.88);
      const top = small ? h * 0.05 : h * 0.11 + pointer.y * -8;
      const depth = small ? h * 0.52 : h * 0.86;
      const rows = small ? 56 : 88;
      const columns = small ? 130 : 230;
      const lift = size * 0.105 * rise;
      const light = 0.5 + 0.5 * Math.sin(t * 0.35) * 0.7 + pointer.x * 0.35;

      // Colors run across the mark, as in the logo.
      const hue = x.createLinearGradient(cx - size * 0.5, 0, cx + size * 0.5, 0);
      hue.addColorStop(0, "#7d5fff");
      hue.addColorStop(0.5, "#4f80ff");
      hue.addColorStop(1, "#6fd0ff");
      const ground = x.createLinearGradient(cx - size * 1.55, 0, cx + size * 1.35, 0);
      ground.addColorStop(0, "rgb(120 140 205 / 0)");
      ground.addColorStop(0.45, "rgb(120 140 205 / 1)");
      ground.addColorStop(0.7, "rgb(120 140 205 / 1)");
      ground.addColorStop(1, "rgb(120 140 205 / 0)");

      const ys = new Float32Array(columns + 1);
      const xs = new Float32Array(columns + 1);
      const hs = new Float32Array(columns + 1);
      for (let r = 0; r <= rows; r++) {
        const z = r / rows;
        // Farther rows are closer together and narrower.
        const scale = 0.7 + 0.42 * z;
        const y = top + depth * (z * 0.72 + z * z * 0.28);
        const v = (z - 0.1) / 0.78;
        for (let c = 0; c <= columns; c++) {
          const p = (c / columns - 0.5) * 3.1;
          const swell = Math.sin(p * 2.1 + t * 0.5 + z * 5) * Math.sin(z * 7 - t * 0.35) * 0.05;
          const high = at(p + 0.5, v);
          hs[c] = high;
          xs[c] = cx + p * size * scale;
          ys[c] = y - (high * lift + swell * size * 0.16 * (1 - high)) * scale;
        }
        // The ground hides what is behind it.
        x.beginPath();
        x.moveTo(xs[0]!, ys[0]!);
        for (let c = 1; c <= columns; c++) x.lineTo(xs[c]!, ys[c]!);
        x.lineTo(xs[columns]!, y + size * 0.05);
        x.lineTo(xs[0]!, y + size * 0.05);
        x.fillStyle = "#080a0f";
        x.fill();
        const fade = Math.min(1, z * 5) * Math.min(1, (1 - z) * 4);
        x.beginPath();
        x.moveTo(xs[0]!, ys[0]!);
        for (let c = 1; c <= columns; c++) x.lineTo(xs[c]!, ys[c]!);
        x.strokeStyle = ground;
        x.globalAlpha = 0.2 * fade;
        x.lineWidth = 1;
        x.stroke();
        // The mark itself: brighter where it is high and where the light passes.
        x.strokeStyle = hue;
        for (let level = 0; level < 4; level++) {
          x.beginPath();
          let any = false;
          for (let c = 0; c < columns; c++) {
            const high = Math.max(hs[c]!, hs[c + 1]!);
            if (high < 0.06) continue;
            const near = 1 - Math.min(1, Math.abs((c / columns - 0.5) * 3.1 + 0.5 - light) * 1.5);
            const glow = Math.min(3, (high * (0.5 + 0.75 * near) * 3.4) | 0);
            if (glow !== level) continue;
            x.moveTo(xs[c]!, ys[c]!);
            x.lineTo(xs[c + 1]!, ys[c + 1]!);
            any = true;
          }
          if (!any) continue;
          x.globalAlpha = [0.22, 0.5, 0.8, 1][level]! * (0.25 + 0.75 * rise);
          x.lineWidth = 1 + level * 0.28;
          x.stroke();
        }
      }
      // Specks of light leave the mark and rise.
      x.fillStyle = "#bcd0ff";
      for (const m of motes) {
        const life = (m.o + t * 0.045 * m.s * 2) % 1;
        if (at(m.u, m.v) < 0.35) continue;
        const z = 0.1 + m.v * 0.78;
        x.globalAlpha = Math.sin(life * Math.PI) * 0.75 * rise;
        x.beginPath();
        x.arc(cx + (m.u - 0.5) * size * (0.7 + 0.42 * z) + Math.sin(t * m.s + m.o * 9) * 10, top + depth * (z * 0.72 + z * z * 0.28) - lift - life * size * 0.34, 0.8 + m.s, 0, Math.PI * 2);
        x.fill();
      }
      x.globalAlpha = 1;
    };

    const loop = (time: number) => {
      born ||= time;
      draw(time);
      frame = still.matches || !visible || document.hidden ? 0 : requestAnimationFrame(loop);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(loop);
    };
    const resize = () => {
      const box = canvas.getBoundingClientRect();
      k = Math.min(devicePixelRatio || 1, box.width > 1800 ? 1.25 : 1.75);
      [w, h] = [box.width, box.height];
      canvas.width = Math.round(w * k);
      canvas.height = Math.round(h * k);
      wake();
    };
    const size = new ResizeObserver(resize);
    size.observe(canvas);
    const seen = new IntersectionObserver(([e]) => ((visible = !!e?.isIntersecting), visible && wake()));
    seen.observe(canvas);
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.tx = e.clientX / innerWidth - 0.5;
      pointer.ty = e.clientY / innerHeight - 0.5;
    };
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("visibilitychange", wake);
    still.addEventListener("change", wake);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", wake);
      still.removeEventListener("change", wake);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={cx("page-in", className)} />;
}
