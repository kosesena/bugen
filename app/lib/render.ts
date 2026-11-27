// Video rendering: NOT CONNECTED YET.
//
// Replace the body of renderVideo() with the real call (keep provider API keys
// in Vercel env vars, never in the browser). Contract:
//   - return { url } when a video was produced  → the free video is used up
//   - return null when no video was produced     → the free video is NOT used up
//   - throwing an error counts as "no video"     → the free video is NOT used up
//
// If rendering becomes a background job (longer than a request can wait), call
// finishFreeVideo() from app/lib/freeQuota.ts when the job ends instead.

export type RenderedVideo = { url: string };

export async function renderVideo(_input: { mode: string; story: string }): Promise<RenderedVideo | null> {
  return null; // no renderer yet → nobody loses their free video
}
