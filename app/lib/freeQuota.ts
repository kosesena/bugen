// "One free video per device" rule.
//
// The free video is only used up when a video is actually produced:
//   1. startFreeVideo()  → checks the device still has a free video and takes a
//                          short lock, so a second click cannot start a second render.
//   2. (render the video)
//   3. finishFreeVideo() → on success the device's count goes up by 1;
//                          on failure nothing is counted and the user may try again.
//                          In both cases the lock is released.
//
// Browsers do not expose a real hardware id, so a device is recognised by a
// random id that we keep in TWO places:
//   1. an httpOnly cookie  (set by /api/generate)
//   2. localStorage        (sent by the page in the "x-bugen-device" header)
// If the visitor clears one of them, the other still identifies the device.
// Known limit: a private/incognito window or another browser starts fresh.
//
// We deliberately do NOT limit by IP: everyone on the same Wi‑Fi (office,
// campus, hackathon venue) would share a single free video.

import { getCount, increment, remove, setIfAbsent } from "./store";

export const FREE_VIDEOS_PER_DEVICE = 1;
export const COOKIE_NAME = "bugen_device";
export const DEVICE_HEADER = "x-bugen-device";

// A crashed render must not lock a device forever: the lock expires by itself.
const RENDER_LOCK_SECONDS = 15 * 60;

// Bump this version to reset every device's count (old keys are simply ignored).
const KEY_VERSION = "v2";

/** All ids we know for this device (cookie id, localStorage id), without duplicates. */
export type DeviceIds = string[];

const usedKey = (id: string) => `free-video:${KEY_VERSION}:used:${id}`;
const lockKey = (id: string) => `free-video:${KEY_VERSION}:rendering:${id}`;

/** How many free videos this device may still create (0 or more). */
export async function remainingFreeVideos(ids: DeviceIds): Promise<number> {
  const used = await Promise.all(ids.map((id) => getCount(usedKey(id))));
  return Math.max(0, FREE_VIDEOS_PER_DEVICE - Math.max(0, ...used));
}

export type StartResult = "ok" | "limit" | "in_progress";

/** Step 1: may this device start a free video right now? Takes the render lock if so. */
export async function startFreeVideo(ids: DeviceIds): Promise<StartResult> {
  if ((await remainingFreeVideos(ids)) <= 0) return "limit";

  const locked: string[] = [];
  for (const id of ids) {
    if (!(await setIfAbsent(lockKey(id), RENDER_LOCK_SECONDS))) {
      await Promise.all(locked.map((l) => remove(lockKey(l)))); // undo partial locks
      return "in_progress";
    }
    locked.push(id);
  }
  return "ok";
}

/** Step 3: count the video only if it was produced, then release the lock. */
export async function finishFreeVideo(ids: DeviceIds, videoWasProduced: boolean): Promise<void> {
  if (videoWasProduced) await Promise.all(ids.map((id) => increment(usedKey(id))));
  await Promise.all(ids.map((id) => remove(lockKey(id))));
}
