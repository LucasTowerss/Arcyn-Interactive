/**
 * ARCYN accounts in the browser. Talks to the same service as the applications.
 *
 * Every rule about who may read or change something is enforced by the service for the signed-in
 * person. Its secret keys must never appear in this website.
 */
import { reader, relock, type OwnKey } from "./keys";

const SERVICE = process.env.NEXT_PUBLIC_ACCOUNT_SERVICE ?? "https://arcyn.arcyn.workers.dev";
const KEPT = "arcyn-account";

export interface Session {
  token: string;
  refresh: string;
  /** Milliseconds */
  until: number;
  email: string;
}
export interface Saved {
  name: string | null;
  settingsAt: string | null;
  performanceAt: string | null;
  /** Chosen in ARCYN Connect. */
  username: string | null;
  games: number;
  hours: number;
}

const TEXT: Record<string, string> = {
  invalid_credentials: "The email or password is wrong.",
  email_not_confirmed: "Confirm your email first. The link is in the message you got when you signed up.",
  user_already_exists: "There is already an account with that email. Sign in instead.",
  email_exists: "There is already an account with that email. Sign in instead.",
  weak_password: "That password is too easy to guess. Choose a longer one.",
  same_password: "That is already your password.",
  current_password_invalid: "The current password is wrong.",
  email_address_invalid: "That email address doesn’t look right.",
  validation_failed: "That email address doesn’t look right.",
  email_address_not_authorized: "We can’t send emails to that address yet. Try again another day.",
  over_email_send_rate_limit: "Too many emails were sent in a short time. Try again in an hour.",
  over_request_rate_limit: "Too many tries. Wait a few minutes.",
  signup_disabled: "New accounts are closed at the moment.",
  user_banned: "This account is blocked.",
  "28P01": "Type your password again.",
};

export class AccountError extends Error {
  constructor(public code: string, message: string) {
    super(message);
  }
}

async function call(path: string, { method = "POST", token, body }: { method?: string; token?: string; body?: unknown } = {}): Promise<unknown> {
  let response: Response;
  try {
    response = await fetch(`${SERVICE}${path}`, { method, headers: { ...(token && { Authorization: `Bearer ${token}` }), ...(body !== undefined && { "Content-Type": "application/json" }) }, body: body === undefined ? undefined : JSON.stringify(body), cache: "no-store", referrerPolicy: "no-referrer" });
  } catch {
    throw new AccountError("offline", "The account service can’t be reached. Check your connection and try again.");
  }
  const answer = (await response.json().catch(() => null)) as { error_code?: string; code?: string | number } | null;
  if (response.ok) return answer;
  const code = String(answer?.error_code ?? answer?.code ?? response.status);
  throw new AccountError(code, TEXT[code] ?? (response.status === 429 ? "Too many tries. Wait a few minutes." : `The account service answered with an error (${response.status}).`));
}

// ---- The session lives as long as the browser tab ----

type Answer = { access_token?: string; refresh_token?: string; expires_in?: number; user?: { email?: string } };
function keep(a: Answer, email = ""): Session {
  const s = { token: a.access_token ?? "", refresh: a.refresh_token ?? "", until: Date.now() + ((a.expires_in ?? 3600) - 60) * 1000, email: a.user?.email ?? email };
  try {
    sessionStorage.setItem(KEPT, JSON.stringify(s));
  } catch {
    // Without storage, the session ends with the page.
  }
  return s;
}
export function drop() {
  try {
    sessionStorage.removeItem(KEPT);
  } catch {
    // Nothing was kept.
  }
}
export function kept(): Session | null {
  try {
    const s = JSON.parse(sessionStorage.getItem(KEPT) ?? "null") as Session | null;
    return s && typeof s.token === "string" && typeof s.refresh === "string" ? s : null;
  } catch {
    return null;
  }
}
async function good(s: Session): Promise<Session> {
  return Date.now() < s.until ? s : keep((await call("/auth/v1/token?grant_type=refresh_token", { body: { refresh_token: s.refresh } })) as Answer, s.email);
}

/** What the link in an email brought along. It is taken out of the address at once. */
export async function fromLink(): Promise<{ session?: Session; type?: string; failed?: boolean }> {
  const p = new URLSearchParams(location.hash.slice(1));
  if (!p.get("access_token") && !p.get("error_code") && !p.get("error")) return {};
  history.replaceState(null, "", location.pathname);
  const token = p.get("access_token");
  if (!token) return { failed: true };
  try {
    // While the service before this one still sends the emails, their links bring a session of that one.
    // Ours are [number].[secret]. Exchanging it also tells the service that the email is confirmed.
    const refresh = p.get("refresh_token") ?? "";
    if (refresh && !refresh.includes(".")) return { session: keep((await call("/auth/v1/token?grant_type=refresh_token", { body: { refresh_token: refresh } })) as Answer), type: p.get("type") ?? undefined };
    // The service says whose token it is; the address could claim anything.
    const user = (await call("/auth/v1/user", { method: "GET", token })) as { email?: string };
    return { session: keep({ access_token: token, refresh_token: p.get("refresh_token") ?? "", expires_in: Number(p.get("expires_in")) || 3600, user }), type: p.get("type") ?? undefined };
  } catch {
    return { failed: true };
  }
}

// ---- Messages to us ----

/** Where a message of a contact form goes: to the same table as the problem reports of the
 * applications. Visitors can add to it, and only the owner of the project can read it. The
 * database counts how many arrive from one place in a day. */
export async function sendMessage(app: "website" | "lutore", m: { name: string; email: string; type: string; subject: string; message: string }, company?: string) {
  try {
    await call("/rest/v1/rpc/report_problem", { body: { p: { app, version: "form", message: m.message, contact: m.email, details: { ...(company && { Company: company }), Type: m.type, Subject: m.subject, Name: m.name } } } });
  } catch (e) {
    if (e instanceof AccountError && e.code === "54000") throw new AccountError(e.code, "Several messages came from your connection today already. Try again tomorrow.");
    throw e instanceof AccountError && e.code === "offline" ? new AccountError(e.code, "Your message could not be sent. Check your connection and try again.") : new AccountError("failed", "Your message could not be sent. Nothing you wrote is lost: try again in a moment.");
  }
}

// ---- Actions ----

const back = (path: string) => `redirect_to=${encodeURIComponent(location.origin + path)}`;
const tidy = (email: string) => email.trim().toLowerCase();

export const signIn = async (email: string, password: string) => keep((await call("/auth/v1/token?grant_type=password", { body: { email: tidy(email), password } })) as Answer);
/** `null` when the email has to be confirmed first. */
export async function signUp(email: string, password: string, name: string): Promise<Session | null> {
  const a = (await call(`/auth/v1/signup?${back("/account/signed")}`, { body: { email: tidy(email), password, data: { name: name.trim().slice(0, 40) } } })) as Answer;
  return a.access_token ? keep(a) : null;
}
export const sendReset = (email: string) => call(`/auth/v1/recover?${back("/account/password")}`, { body: { email: tidy(email) } });
export const sendConfirmation = (email: string) => call(`/auth/v1/resend?${back("/account/signed")}`, { body: { type: "signup", email: tidy(email) } });
export async function signOut(s: Session) {
  drop();
  await call("/auth/v1/logout?scope=local", { token: s.token }).catch(() => {});
}
/** Whose token this is. The service checks tokens; here it only names the owner of a key. */
const idOf = (token: string) => (JSON.parse(atob((token.split(".")[1] ?? "").replaceAll("-", "+").replaceAll("_", "/"))) as { sub: string }).sub;

/** After a reset link, nobody knows the old password, so it isn't asked for. */
export async function setPassword(s: Session, password: string, current?: string): Promise<Session> {
  const fresh = current === undefined ? await good(s) : await signIn(s.email, current).catch(wrong);
  // The key of ARCYN Connect's messages is locked with this password. Until the change went
  // through it opens with both, so nobody loses their conversations over it.
  const keys = (p: unknown) => call("/rest/v1/rpc/connect_keys", { token: fresh.token, body: { p } }) as Promise<OwnKey[]>;
  const boxes = current === undefined ? null : await relock(idOf(fresh.token), await keys({}), current, password);
  if (boxes) await keys({ boxes: boxes.both });
  await call("/auth/v1/user", { method: "PUT", token: fresh.token, body: { password, ...(current !== undefined && { current_password: current }) } });
  // If this fails, the key also opens as it is.
  if (boxes) await keys({ boxes: boxes.only }).catch(() => {});
  return fresh;
}
export async function deleteAccount(s: Session, password: string) {
  const fresh = await signIn(s.email, password).catch(wrong);
  await call("/rest/v1/rpc/delete_account", { token: fresh.token, body: {} });
  drop();
}
function wrong(e: unknown): never {
  throw e instanceof AccountError && e.code === "invalid_credentials" ? new AccountError(e.code, "The current password is wrong.") : e;
}

type Everything = { rev: number; more: boolean; name: string | null; settings: Record<string, unknown> | null; games: { id: string; favorite: boolean; hidden: boolean; title: string | null; at: number }[]; lists?: { id: string; name: string | null; games: string[] }[]; sessions: [string, number, number][] };
async function everything(session: Session): Promise<Everything> {
  const s = await good(session);
  const all: Everything = { rev: 0, more: true, name: null, settings: null, games: [], sessions: [] };
  for (let i = 0; all.more && i < 100; i++) {
    const a = (await call("/rest/v1/rpc/sync", { token: s.token, body: { p: { since: all.rev, base: 0 } } })) as Everything;
    Object.assign(all, { rev: a.rev, more: a.more, name: a.name, settings: a.settings, games: [...all.games, ...a.games], lists: [...(all.lists ?? []), ...(a.lists ?? [])], sessions: [...all.sessions, ...a.sessions] });
  }
  return all;
}
export async function overview(session: Session): Promise<Saved> {
  const s = await good(session);
  const [all, row, performance] = await Promise.all([everything(s), ...["accounts?select=settings_at,username", "account_performance?select=settings_at"].map((t) => call(`/rest/v1/${t}`, { method: "GET", token: s.token }) as Promise<{ settings_at: string | null; username?: string | null }[]>)]);
  return { name: all.name, settingsAt: row?.[0]?.settings_at ?? null, performanceAt: performance?.[0]?.settings_at ?? null, username: row?.[0]?.username ?? null, games: all.games.filter((g) => g.favorite || g.hidden || g.title).length, hours: all.sessions.reduce((n, [, a, b]) => n + (b - a), 0) / 3600 };
}
type Message = { with: string; at: string; mine: boolean; text: string | null; n?: number; data?: string | null; nonce?: string | null; who?: string };
/** Everything the account holds, for the person it belongs to. Encrypted messages can only be read
 * with the password: without it this ends with the code `locked`, and `false` leaves them locked.
 * Returns how many stayed that way. */
export async function download(session: Session, password?: string | false): Promise<number> {
  const s = typeof password === "string" ? await signIn(session.email, password).catch(wrong) : await good(session);
  const [{ name, settings, games, lists, sessions }, connect, performance] = await Promise.all([everything(s), call("/rest/v1/rpc/connect_export", { token: s.token, body: {} }) as Promise<{ messages: Message[] } | null>, call("/rest/v1/rpc/sync_performance", { token: s.token, body: { p: { base: 0 } } }) as Promise<{ settings: unknown }>]);
  const sealed = (connect?.messages ?? []).filter((m) => m.data);
  if (sealed.length && password === undefined) throw new AccountError("locked", "Your messages are encrypted. Type your password to put them in the file in a form you can read.");
  let locked = sealed.length;
  if (sealed.length && password) {
    const ask = (p: unknown) => call("/rest/v1/rpc/connect_keys", { token: s.token, body: { p } });
    const people = [...new Set(sealed.map((m) => m.who!))];
    const theirs: [string, number, string][] = [];
    for (let i = 0; i < people.length; i += 200) theirs.push(...((await ask({ who: people.slice(i, i + 200) })) as [string, number, string][]));
    const r = await reader(idOf(s.token), (await ask({})) as OwnKey[], password, theirs);
    for (const m of sealed) {
      m.text = await r.open({ mine: m.mine, who: m.who!, nonce: m.nonce!, data: m.data! });
      if (m.text !== null) locked--;
    }
  }
  const messages = connect?.messages.map(({ with: other, at, mine, text }) => ({ with: other, at, mine, text }));
  const data = { account: session.email, name, exportedAt: new Date().toISOString(), settings, performanceSettings: performance.settings ?? null, connect: connect && { ...connect, messages, ...(locked > 0 && { note: `${locked} messages are encrypted and could not be opened here.` }) }, collections: (lists ?? []).filter((l) => l.name).map(({ name, games }) => ({ name, games })), games: games.map(({ at, ...g }) => ({ ...g, changedAt: new Date(at).toISOString() })), sessions: sessions.map(([game, a, b]) => ({ game, from: new Date(a * 1000).toISOString(), to: new Date(b * 1000).toISOString() })) };
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
  Object.assign(document.createElement("a"), { href: url, download: "arcyn-account.json" }).click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
  return locked;
}
