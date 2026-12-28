/**
 * A field of basalt columns, drawn with WebGL 2 and nothing else. One mesh, one draw call: every
 * column is an instance with its own height, and knows how high its six neighbours are. From that
 * the shader works out what lies in shadow, instead of painting shadows on.
 */
const VERT = `#version 300 es
precision highp float;
layout(location=0) in vec3 P;      // x, z in the plane; y: 0 foot, 1 below the edge, 2 top
layout(location=1) in vec4 N;      // normal, and which side it belongs to (6: top)
layout(location=2) in vec3 B;      // corners of the triangle, for the wireframe
layout(location=3) in vec4 I;      // place x, z, height, a number of its own
layout(location=4) in vec3 A0;     // heights of the neighbours
layout(location=5) in vec3 A1;
uniform mat4 V; uniform float T; uniform vec3 M; uniform vec4 R;
out vec3 w, n, b; out float foot, over, own, top; flat out float id;
float lift(vec2 p){
  float d = distance(p, M.xy), up = M.z * 1.5 * exp(-d * d * .11);
  float r = distance(p, R.xy), age = R.z;
  up += R.w * sin(r * 1.5 - age * 7.) * exp(-abs(r - age * 4.6) * .75) * exp(-age * .9) * 1.1;
  return up + .11 * sin(T * .5 + p.x * .5) * sin(T * .37 + p.y * .4);
}
const float S = 1.7320508;
void main(){
  float mine = I.z + lift(I.xy), y = P.y > 1.5 ? mine : P.y > .5 ? mine - .09 : -7.;
  w = vec3(I.x + P.x, y, I.y + P.z);
  float a[6] = float[6](A0.x, A0.y, A0.z, A1.x, A1.y, A1.z);
  over = 0.; foot = -7.;
  for (int k = 0; k < 6; k++) {
    float g = radians(30. + 60. * float(k)); vec2 q = I.xy + vec2(cos(g), sin(g)) * S;
    float h = a[k] + lift(q);
    // Taller neighbours take light away, most of all the ones on the side of the sun.
    over += clamp(h - mine, 0., 2.6) * (.10 + .34 * max(0., dot(vec2(cos(g), sin(g)), vec2(-.78, -.62))));
    if (abs(N.w - float(k)) < .5) foot = h;
  }
  n = N.xyz; b = B; own = I.w; id = I.w * 971.; top = mine;
  gl_Position = V * vec4(w, 1.);
}`;
const FRAG = `#version 300 es
precision highp float;
in vec3 w, n, b; in float foot, over, own, top; flat in float id;
uniform vec3 E, F, C; uniform float W, K; uniform vec2 X;
out vec4 o;
float h(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + 1.), f.x), f.y), f.z); }
void main(){
  vec3 N = normalize(n), v = normalize(E - w), L = normalize(vec3(-.62, .58, -.5));
  vec3 q = w + vec3(id, 0., id * .37);
  float grain = n3(q * 7.) * .5 + n3(q * 19.) * .32 + n3(q * 47.) * .18, flat_ = step(.5, N.y);
  // Weather runs down the sides and pits the tops.
  float streak = n3(vec3(q.x * 5., w.y * .7, q.z * 5.));
  vec3 stone = vec3(.024, .0265, .028) * (.55 + .9 * grain) * (.8 + .45 * own) * mix(.75 + .6 * streak, 1., flat_);
  N = normalize(N + (vec3(n3(q * 11.), n3(q * 11. + 9.), n3(q * 11. + 21.)) - .5) * .42);
  float sun = max(0., dot(N, L)), sky = .5 + .5 * N.y;
  float shade = mix(smoothstep(foot - .15, foot + 2.3, w.y), exp(-over * 1.5), flat_);
  float lit = mix(smoothstep(foot, foot + 1., w.y), exp(-over * 2.6), flat_);
  vec3 c = stone * (F * sky * 1.9 * shade + vec3(1., .97, .91) * sun * 6.4 * lit);
  vec3 H = normalize(L + v);
  c += vec3(.9, .95, .94) * pow(max(0., dot(N, H)), 26.) * .15 * lit * (.4 + grain);
  c += F * pow(1. - max(0., dot(N, v)), 5.) * .16 * shade;
  // Olivine: small green crystals that sit in real basalt, and flash when the light finds them.
  vec3 g = q * 5.5 + (vec3(n3(q * 23.), n3(q * 23. + 5.), n3(q * 23. + 11.)) - .5) * .22, i = floor(g);
  float r = h(i + 3.), size = .05 + .15 * r * r, cr = smoothstep(size, size * .55, distance(fract(g), .28 + .44 * vec3(h(i + 11.), h(i + 17.), h(i + 23.)))) * step(.80, h(i + 7.));
  c = mix(c, C * (.10 + 1.5 * sun * lit * (.5 + r) + .12 * shade), cr * .9);
  // The mesh behind it all, revealed by a line that sweeps across.
  vec3 e = fwidth(b); vec3 s = smoothstep(vec3(0.), e * 1.25, b);
  float line = 1. - min(min(s.x, s.y), s.z), edge = w.x * .8 + w.z * .35, seen = W > .5 ? step(edge, K) : step(K, edge);
  vec3 wire = mix(vec3(.028, .032, .032), C * 1.12, line * .92);
  c = mix(c, wire, seen);
  c += C * .9 * exp(-abs(edge - K) * 3.2) * step(-60., K) * step(K, 60.);
  float d = distance(E, w), fog = 1. - exp(-pow(max(0., d - X.x) * X.y, 1.55));
  fog = max(fog, smoothstep(1.2, -3.4, w.y) * .8);
  o = vec4(pow(mix(pow(c, vec3(1.)), F, clamp(fog, 0., 1.)), vec3(1. / 2.2)), 1.);
}`;

const S = Math.sqrt(3);
type V3 = [number, number, number];
/** One column: a top, a worn edge around it, and six sides. */
function mesh() {
  const out: number[] = [];
  const at = (i: number, r: number): [number, number] => { const a = (i * Math.PI) / 3; return [Math.cos(a) * r, Math.sin(a) * r]; };
  const tri = (p: V3[], n: V3, side: number, skip = -1) => p.forEach((v, i) => out.push(...v, ...n, side, ...[0, 1, 2].map((k) => (k === i || k === skip ? 1 : 0))));
  const R = 0.965, T = 0.885;
  for (let i = 0; i < 6; i++) {
    const [ax, az] = at(i, T), [bx, bz] = at(i + 1, T), [cx, cz] = at(i, R), [dx, dz] = at(i + 1, R), a = (Math.PI / 6) * (1 + 2 * i);
    const out_: V3 = [Math.cos(a), 0, Math.sin(a)], worn: V3 = [Math.cos(a) * 0.72, 0.69, Math.sin(a) * 0.72];
    tri([[0, 2, 0], [bx, 2, bz], [ax, 2, az]], [0, 1, 0], 6);
    tri([[ax, 2, az], [bx, 2, bz], [cx, 1, cz]], worn, 6); tri([[bx, 2, bz], [dx, 1, dz], [cx, 1, cz]], worn, 6);
    tri([[cx, 1, cz], [dx, 1, dz], [cx, 0, cz]], out_, i); tri([[dx, 1, dz], [dx, 0, dz], [cx, 0, cz]], out_, i);
  }
  return new Float32Array(out);
}
const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** The shape of the land: a cliff on one side, and steps that go down into the mist. */
function height(q: number, r: number) {
  const x = q * 1.5, z = (r + q / 2) * S;
  const hill = (cx: number, cz: number, w: number, h: number) => h * Math.exp(-((x - cx) ** 2 + (z - cz) ** 2 * 1.2) / w);
  const slow = Math.sin(x * 0.31 + 1.3) * Math.cos(z * 0.27) * 0.8;
  const land = hill(17, -9, 46, 9.4) + hill(24, -2, 80, 5.6) + hill(-20, -22, 40, 1.6) + hill(8, -27, 120, 2) + slow;
  return Math.round((land + (hash(q, r) - 0.5) * (1.1 + land * 0.24)) * 5) / 5;
}

const mul = (a: number[], b: number[]) => Array.from({ length: 16 }, (_, i) => [0, 1, 2, 3].reduce((s, k) => s + a[k * 4 + (i % 4)]! * b[Math.floor(i / 4) * 4 + k]!, 0));
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: V3): V3 => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l, a[2] / l]; };
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const linear = (hex: string): V3 => [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2) as V3;

export interface Stone { wire(on: boolean): void; hit(x: number, y: number): void; stop(): void; columns: number; triangles: number }

/** Starts the scene, or answers null where WebGL 2 is missing. */
export function stone(canvas: HTMLCanvasElement, still: boolean, ready: () => void): Stone | null {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [kind, text] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const s = gl.createShader(kind)!;
    gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(program, s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  const at = (n: string) => gl.getUniformLocation(program, n);
  const u = { V: at("V"), T: at("T"), M: at("M"), R: at("R"), E: at("E"), F: at("F"), C: at("C"), W: at("W"), K: at("K"), X: at("X") };

  const m = mesh(), corners = m.length / 10;
  const list: number[] = [], NEAR = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]] as const;
  for (let q = -24; q <= 24; q++) for (let r = -34; r <= 26; r++) {
    const x = q * 1.5, z = (r + q / 2) * S;
    if (z > 11 || z < -40 || Math.abs(x) > 15 + (11 - z) * 0.72) continue;
    list.push(x, z, height(q, r), hash(q + 9, r - 4), ...NEAR.map(([a, b]) => height(q + a, r + b)));
  }
  const columns = list.length / 10;
  const attribute = (data: Float32Array, parts: [number, number, number][], stride: number, each: number) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    for (const [where, size, from] of parts) { gl.enableVertexAttribArray(where); gl.vertexAttribPointer(where, size, gl.FLOAT, false, stride * 4, from * 4); gl.vertexAttribDivisor(where, each); }
  };
  attribute(m, [[0, 3, 0], [1, 4, 3], [2, 3, 7]], 10, 0);
  attribute(new Float32Array(list), [[3, 4, 0], [4, 3, 4], [5, 3, 7]], 10, 1);
  gl.enable(gl.DEPTH_TEST);

  const ground = getComputedStyle(canvas).getPropertyValue("--fog").trim() || "#d3d8d6", F = linear(ground), C = linear("#b9c443");
  let w = 1, h = 1, eye: V3 = [0, 0, 0], right: V3 = [1, 0, 0], up: V3 = [0, 1, 0], ahead: V3 = [0, 0, -1], half = 1, V: number[] = [], sway = 0;
  const look = () => {
    const wide = w / h, tall = wide < 0.9;
    eye = [(tall ? 7.5 : -1.5) + sway * 0.7, tall ? 8.2 : 6.6, tall ? 23 : 16.5];
    const to: V3 = [tall ? 11.5 : 4.2, tall ? 9.4 : 5.5, -8];
    ahead = unit(sub(to, eye)); right = unit(cross(ahead, [0, 1, 0])); up = cross(right, ahead);
    half = Math.tan((tall ? 50 : 38) * Math.PI / 360);
    const n = 0.5, f = 90, p = [1 / (half * wide), 0, 0, 0, 0, 1 / half, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, (2 * f * n) / (n - f), 0];
    V = mul(p, [right[0], up[0], -ahead[0], 0, right[1], up[1], -ahead[1], 0, right[2], up[2], -ahead[2], 0, -dot(right, eye), -dot(up, eye), dot(ahead, eye), 1]);
  };
  /** Where a point of the window meets the stone, a little above its foot. */
  const meet = (x: number, y: number): [number, number] | null => {
    const b = canvas.getBoundingClientRect(), sx = (((x - b.left) / b.width) * 2 - 1) * half * (w / h), sy = (1 - ((y - b.top) / b.height) * 2) * half;
    const d: V3 = [0, 1, 2].map((i) => ahead[i]! + right[i]! * sx + up[i]! * sy) as V3;
    if (d[1] > -0.02) return null;
    const k = (1.6 - eye[1]) / d[1];
    return k > 60 ? null : [eye[0] + d[0] * k, eye[2] + d[2] * k];
  };
  const hand = { x: 0, z: 0, tx: 0, tz: 0, on: 0, to: 0, side: 0 }, ring = { x: 0, z: 0, since: -99 };
  let wire = 0, line = 99, raf = 0, last = 0, seen = true, time = 0, told = false;

  const size = () => {
    const k = Math.min(devicePixelRatio || 1, 1.75);
    w = canvas.width = Math.max(1, Math.round(canvas.clientWidth * k)); h = canvas.height = Math.max(1, Math.round(canvas.clientHeight * k));
    gl.viewport(0, 0, w, h); look();
  };
  const paint = () => {
    look();
    gl.clearColor(...(F.map((c) => c ** (1 / 2.2)) as V3), 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(u.V, false, V); gl.uniform1f(u.T, time); gl.uniform3f(u.M, hand.x, hand.z, hand.on);
    const age = time - ring.since; gl.uniform4f(u.R, ring.x, ring.z, age, age < 6 ? 1 : 0);
    gl.uniform3f(u.E, ...eye); gl.uniform3f(u.F, ...F); gl.uniform3f(u.C, ...C); gl.uniform1f(u.W, wire); gl.uniform1f(u.K, line); gl.uniform2f(u.X, w / h < 0.9 ? 24 : 21, 0.036);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, corners, columns);
    if (!told) { told = true; ready(); }
  };
  const step = (now: number) => {
    raf = 0;
    const real = Math.max(0, (now - last) / 1000) || 0.016, d = Math.min(0.05, real), k = 1 - Math.exp(-d * 6);
    last = now; time += d;
    hand.x += (hand.tx - hand.x) * k; hand.z += (hand.tz - hand.z) * k; hand.on += (hand.to - hand.on) * k * 0.6; sway += (hand.side - sway) * k * 0.25;
    if (line < 90) line += Math.min(real, 0.5) * 34;
    paint();
    go();
  };
  const go = () => { if (!raf && seen && !document.hidden && !still) raf = requestAnimationFrame(step); };
  const redraw = () => { if (still) paint(); };
  const move = (e: PointerEvent) => {
    const p = meet(e.clientX, e.clientY);
    hand.side = (e.clientX / innerWidth) * 2 - 1;
    if (p) { if (hand.on < 0.05) [hand.x, hand.z] = p; [hand.tx, hand.tz] = p; }
    hand.to = p ? 1 : 0;
  };
  const leave = () => { hand.to = 0; };
  const area = new ResizeObserver(() => { size(); paint(); });
  const watch = new IntersectionObserver(([e]) => { seen = !!e?.isIntersecting; go(); });
  size(); area.observe(canvas); watch.observe(canvas);
  if (!still) { addEventListener("pointermove", move, { passive: true }); document.addEventListener("pointerleave", leave); }
  document.addEventListener("visibilitychange", go);
  paint(); go();
  return {
    columns, triangles: (columns * corners) / 3,
    wire(on) { wire = on ? 1 : 0; line = still ? 99 : -34; redraw(); },
    hit(x, y) { const p = meet(x, y); if (p && !still) Object.assign(ring, { x: p[0], z: p[1], since: time }); },
    stop() {
      cancelAnimationFrame(raf); area.disconnect(); watch.disconnect();
      removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); document.removeEventListener("visibilitychange", go);
    },
  };
}
