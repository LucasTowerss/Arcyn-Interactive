/**
 * The locks of ARCYN Connect, in the browser. The key of someone's messages is stored locked with
 * the password of their account, so a new password has to lock it again, and a download can only
 * hold readable messages when it is opened here. The same steps as in the applications
 * (`boxes.rs` and `safe.rs`); nothing opened here is sent anywhere.
 */
type Bytes = Uint8Array<ArrayBuffer>;
export interface OwnKey {
  v: number;
  pub: string;
  boxes: string[];
}
const ROUNDS = 600_000;
const utf8 = (s: string) => new TextEncoder().encode(s) as Bytes;
const from64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)) as Bytes;
const to64 = (b: Uint8Array) => btoa(String.fromCharCode(...b));
const join = (...parts: Uint8Array[]) => {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0)) as Bytes;
  let at = 0;
  for (const p of parts) (out.set(p, at), (at += p.length));
  return out;
};
const url64 = (b: Uint8Array) => to64(b).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
const uuid = (id: string) => Uint8Array.from(id.replaceAll("-", "").match(/../g) ?? [], (h) => parseInt(h, 16)) as Bytes;

async function cipher(password: string, salt: Bytes, rounds: number) {
  const base = await crypto.subtle.importKey("raw", utf8(password), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt, iterations: rounds }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
export async function lock(user: string, password: string, secret: Bytes): Promise<string> {
  const r = crypto.getRandomValues(new Uint8Array(28)) as Bytes;
  const head = new Uint8Array(5) as Bytes;
  head[0] = 1;
  new DataView(head.buffer).setUint32(1, ROUNDS);
  const locked = await crypto.subtle.encrypt({ name: "AES-GCM", iv: r.slice(16), additionalData: utf8(user) }, await cipher(password, r.slice(0, 16), ROUNDS), secret);
  return to64(join(head, r, new Uint8Array(locked)));
}
export async function unlock(user: string, password: string, box: string): Promise<Bytes | null> {
  try {
    const b = from64(box);
    const rounds = b.length === 81 && b[0] === 1 ? new DataView(b.buffer).getUint32(1) : 0;
    if (rounds < 100_000 || rounds > 5_000_000) return null;
    return new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b.slice(21, 33), additionalData: utf8(user) }, await cipher(password, b.slice(5, 21), rounds), b.slice(33))) as Bytes;
  } catch {
    return null;
  }
}
const opened = async (user: string, password: string, k: OwnKey) => {
  for (const box of k.boxes) {
    const secret = await unlock(user, password, box);
    if (secret) return { secret, box };
  }
  return null;
};

/** For a new password: every key that opens with the current one, locked with both and with the
 * new one only. The first is stored before the password changes, the second after. */
export async function relock(user: string, keys: OwnKey[], current: string, next: string) {
  const both: Record<string, string[]> = {}, only: Record<string, string[]> = {};
  for (const k of keys) {
    const o = await opened(user, current, k);
    if (!o) continue;
    const fresh = await lock(user, next, o.secret);
    both[k.v] = [fresh, o.box];
    only[k.v] = [fresh];
  }
  return Object.keys(only).length ? { both, only } : null;
}

export interface Sealed {
  mine: boolean;
  /** The other person. */
  who: string;
  nonce: string;
  data: string;
}
/** Opens messages with the password of the account. What can't be opened stays null. */
export async function reader(user: string, keys: OwnKey[], password: string, theirs: [id: string, v: number, pub: string][]) {
  const mine = new Map<number, { secret: Bytes; pub: Bytes }>();
  for (const k of keys) {
    const o = await opened(user, password, k);
    if (o) mine.set(k.v, { secret: o.secret, pub: from64(k.pub) });
  }
  const others = new Map(theirs.map(([id, v, pub]) => [`${id}/${v}`, from64(pub)]));
  const pairs = new Map<string, Promise<CryptoKey | null>>();
  const pair = async (who: string, own: number, their: number) => {
    const a = mine.get(own), b = others.get(`${who}/${their}`);
    if (!a || !b) return null;
    const curve = { name: "ECDH", namedCurve: "P-256" };
    const secret = await crypto.subtle.importKey("jwk", { kty: "EC", crv: "P-256", d: url64(a.secret), x: url64(a.pub.slice(1, 33)), y: url64(a.pub.slice(33)) }, curve, false, ["deriveBits"]);
    const shared = await crypto.subtle.deriveBits({ name: "ECDH", public: await crypto.subtle.importKey("raw", b, curve, false, []) }, secret, 256);
    const salt = user < who ? join(a.pub, b) : join(b, a.pub);
    return crypto.subtle.deriveKey({ name: "HKDF", hash: "SHA-256", salt, info: utf8("arcyn-connect-1") }, await crypto.subtle.importKey("raw", shared, "HKDF", false, ["deriveKey"]), { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  };
  return {
    any: mine.size > 0,
    async open(m: Sealed): Promise<string | null> {
      try {
        const b = from64(m.data);
        const [own, their] = m.mine ? [b[1]!, b[2]!] : [b[2]!, b[1]!];
        const at = `${m.who}/${own}/${their}`;
        if (!pairs.has(at)) pairs.set(at, pair(m.who, own, their).catch(() => null));
        const key = await pairs.get(at);
        if (!key || b[0] !== 1) return null;
        const [from, to] = m.mine ? [user, m.who] : [m.who, user];
        const iv = new Uint8Array(12) as Bytes;
        new DataView(iv.buffer).setBigUint64(0, BigInt(m.nonce));
        iv[8] = from < to ? 1 : 0;
        return new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv, additionalData: join(b.slice(0, 3), uuid(from), uuid(to)) }, key, b.slice(3)));
      } catch {
        return null;
      }
    },
  };
}
