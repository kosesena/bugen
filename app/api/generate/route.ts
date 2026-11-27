// Free-video endpoint.
//   GET  /api/generate  → { remaining, deviceId }            free videos left on this device
//   POST /api/generate  → { ok: true, videoUrl }             videoUrl is null while rendering is not connected
//                       → 429 { error: "limit" }             this device already got its free video
//                       → 429 { error: "in_progress" }       a video for this device is being made right now
//
// The free video is only used up when renderVideo() actually returns a video
// (see app/lib/freeQuota.ts and app/lib/render.ts).

import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { cookies, headers } from "next/headers";
import { COOKIE_NAME, DEVICE_HEADER, finishFreeVideo, remainingFreeVideos, startFreeVideo } from "../../lib/freeQuota";
import { renderVideo } from "../../lib/render";
import { hasRealStore } from "../../lib/store";

const ONE_YEAR = 60 * 60 * 24 * 365;
const VALID_ID = /^[a-zA-Z0-9-]{16,64}$/; // ignore anything that is not a plain random id

/**
 * Collects the device's ids: the cookie id and the localStorage id sent by the
 * page. A brand-new device gets a fresh cookie id (reused from localStorage if present).
 */
async function getDevice() {
  const fromCookie = (await cookies()).get(COOKIE_NAME)?.value;
  const fromStorage = (await headers()).get(DEVICE_HEADER) ?? undefined;
  const known = [fromCookie, fromStorage].filter((id): id is string => !!id && VALID_ID.test(id));
  const cookieId = known.find((id) => id === fromCookie) ?? known[0] ?? randomUUID();
  const ids = [...new Set([...known, cookieId])];
  return { ids, cookieId, needsCookie: cookieId !== fromCookie };
}

/** Attaches the device cookie to a response when the browser does not have it yet. */
function withCookie(res: NextResponse, device: { cookieId: string; needsCookie: boolean }) {
  if (device.needsCookie) {
    res.cookies.set(COOKIE_NAME, device.cookieId, {
      httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: ONE_YEAR,
    });
  }
  return res;
}

export async function GET() {
  const device = await getDevice();
  const remaining = await remainingFreeVideos(device.ids);
  return withCookie(NextResponse.json({ remaining, deviceId: device.cookieId }), device);
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { mode?: unknown; story?: unknown } | null;
  if (!body || typeof body.story !== "string" || !body.story.trim()) {
    return NextResponse.json({ error: "story required" }, { status: 400 });
  }
  if (!hasRealStore && process.env.VERCEL) {
    // Without Redis every serverless instance would have its own memory → no real limit.
    console.error("free-video: no Redis configured, refusing to hand out free videos");
    return NextResponse.json({ error: "not configured" }, { status: 503 });
  }

  const device = await getDevice();
  const start = await startFreeVideo(device.ids);
  if (start !== "ok") {
    return withCookie(NextResponse.json({ error: start }, { status: 429 }), device);
  }

  const mode = typeof body.mode === "string" ? body.mode.slice(0, 20) : "story";
  const story = body.story.slice(0, 2000);
  let videoUrl: string | null = null;
  try {
    videoUrl = (await renderVideo({ mode, story }))?.url ?? null;
  } catch (err) {
    console.error("render failed", err); // free video is not used up
  } finally {
    await finishFreeVideo(device.ids, videoUrl !== null);
  }

  console.log(JSON.stringify({ event: "free_video_request", at: new Date().toISOString(), produced: videoUrl !== null, storyChars: story.length }));
  return withCookie(NextResponse.json({ ok: true, videoUrl }), device);
}
