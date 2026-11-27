import { NextResponse } from "next/server";

// Early-access signups. No database is connected yet: each signup is written to the
// server log as one JSON line (visible in Vercel → Logs). Swap this for a real store
// (e.g. Vercel KV / a Postgres table) before relying on the numbers.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }
  const { email, mode, story } = (body ?? {}) as Record<string, unknown>;
  if (typeof email !== "string" || email.length > 254 || !EMAIL.test(email)) {
    return NextResponse.json({ error: "invalid email" }, { status: 400 });
  }
  console.log(JSON.stringify({
    event: "waitlist_signup",
    at: new Date().toISOString(),
    email: email.toLowerCase(),
    mode: typeof mode === "string" ? mode.slice(0, 20) : null,
    storyChars: typeof story === "string" ? story.length : 0,
  }));
  return NextResponse.json({ ok: true });
}
