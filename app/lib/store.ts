// Tiny key-value store used by the free-video quota.
//
// Production: Upstash Redis over its REST API (no extra npm package needed).
//   Add it in Vercel → Project → Storage → Upstash Redis; Vercel then sets
//   KV_REST_API_URL / KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_URL / _TOKEN).
// Local dev without those variables: an in-memory Map. It resets on every
// restart and is NOT shared between serverless instances, so never rely on it
// in production.

const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

export const hasRealStore = Boolean(url && token);

const memory = new Map<string, number>();

/** Runs one Redis command, e.g. ["INCR", "key"]. */
async function redis(command: (string | number)[]): Promise<unknown> {
  const res = await fetch(url!, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Redis ${command[0]} failed: ${res.status}`);
  return ((await res.json()) as { result: unknown }).result;
}

/** Reads a counter (0 when the key does not exist). */
export async function getCount(key: string): Promise<number> {
  if (!hasRealStore) return memory.get(key) ?? 0;
  return Number((await redis(["GET", key])) ?? 0);
}

/** Adds 1 to a counter and returns the new value. Optional expiry in seconds. */
export async function increment(key: string, ttlSeconds?: number): Promise<number> {
  if (!hasRealStore) {
    const next = (memory.get(key) ?? 0) + 1;
    memory.set(key, next);
    return next;
  }
  const next = Number(await redis(["INCR", key]));
  if (ttlSeconds && next === 1) await redis(["EXPIRE", key, ttlSeconds]);
  return next;
}

/** Takes 1 back off a counter (used to undo a claim that was refused). */
export async function decrement(key: string): Promise<void> {
  if (!hasRealStore) {
    memory.set(key, Math.max(0, (memory.get(key) ?? 0) - 1));
    return;
  }
  await redis(["DECR", key]);
}
