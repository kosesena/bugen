// "One free video per device" rule.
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

import { decrement, getCount, increment } from "./store";

export const FREE_VIDEOS_PER_DEVICE = 1;
export const COOKIE_NAME = "bugen_device";
export const DEVICE_HEADER = "x-bugen-device";

/** All ids we know for this device (cookie id, localStorage id), without duplicates. */
export type DeviceIds = string[];

const keyFor = (id: string) => `free-video:device:${id}`;

/** How many free videos this device may still create (0 or more). */
export async function remainingFreeVideos(ids: DeviceIds): Promise<number> {
  const used = await Promise.all(ids.map((id) => getCount(keyFor(id))));
  return Math.max(0, FREE_VIDEOS_PER_DEVICE - Math.max(0, ...used));
}

/**
 * Uses up one free video for the device. Returns false (and changes nothing)
 * when any of the device's ids has already used its quota. Counting with INCR
 * first and undoing on failure keeps two quick clicks from both getting through.
 */
export async function claimFreeVideo(ids: DeviceIds): Promise<boolean> {
  const counts = await Promise.all(ids.map((id) => increment(keyFor(id))));
  if (counts.some((n) => n > FREE_VIDEOS_PER_DEVICE)) {
    await Promise.all(ids.map((id) => decrement(keyFor(id))));
    return false;
  }
  return true;
}
