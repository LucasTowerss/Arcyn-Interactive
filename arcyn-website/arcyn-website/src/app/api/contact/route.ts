import { NextResponse, type NextRequest } from "next/server";
import { cleanMessage, validateMessage } from "@/lib/contact";
import { mailReady, sendMail } from "@/lib/mail";

/** A few messages per address and hour. Kept in memory, so it is a first barrier, not the last. */
const recent = new Map<string, number[]>();
const HOUR = 3_600_000;
function tooMany(address: string) {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const times = (recent.get(address) ?? []).filter((t) => now - t < HOUR);
  recent.set(address, [...times, now]);
  return times.length >= 5;
}

export async function POST(request: NextRequest) {
  if (!mailReady()) return NextResponse.json({ error: "Sending messages isn’t enabled on this website yet." }, { status: 503 });
  const origin = request.headers.get("origin");
  if (origin && URL.canParse(origin) && new URL(origin).host !== request.headers.get("host")) return NextResponse.json({ error: "This request came from another website." }, { status: 403 });
  if (Number(request.headers.get("content-length") ?? 0) > 20_000) return NextResponse.json({ error: "The message is too long." }, { status: 413 });

  const body: unknown = await request.json().catch(() => null);
  const message = cleanMessage(body);
  const errors = validateMessage(message);
  if (Object.keys(errors).length) return NextResponse.json({ error: "Check the marked fields.", errors }, { status: 400 });

  // People don't see the "website" field and need more than two seconds. Programs that fill in
  // forms are told all is well, so they don't try again differently.
  const extra = (body ?? {}) as { website?: unknown; seconds?: unknown };
  if (extra.website || typeof extra.seconds !== "number" || extra.seconds < 2) return NextResponse.json({ ok: true });
  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown")) return NextResponse.json({ error: "You have sent several messages already. Try again in an hour." }, { status: 429 });

  try {
    await sendMail(message);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact message not sent:", error);
    return NextResponse.json({ error: "Your message could not be sent. Nothing was lost: try again in a moment." }, { status: 502 });
  }
}
