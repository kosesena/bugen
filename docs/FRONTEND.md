# Bugverse V1 frontend

This branch provides a responsive landing page and story intake UI. It does not generate video yet.

## Showcase artwork

All Bugverse artwork is hand-built SVG in `app/components/Bugverse.tsx` (no generated or third-party images): the `Bug` character, the hero `TeaTimeScene`, three gallery scenes and the step illustrations. Motion is CSS only (antennae, blinking, steam, scroll reveal) and is switched off under `prefers-reduced-motion`. When `public/media/bugverse-showreel.mp4` exists, the hero plays it and hides the vector scene.

## Early access

"Generate animation" leads to an email waitlist. `POST /api/waitlist` validates the email and writes one JSON line per signup to the server log (Vercel → Logs, search `waitlist_signup`). There is no database yet: connect a real store before counting on these numbers.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. Use npm run build to verify production compilation.

## Integration proposal (not implemented)

POST /api/jobs with source type (youtube, story, captions), source value, rights confirmation and universe (bugverse). Return jobId. GET /api/jobs/:id returns actual progress, error or completed video URL. Keep provider keys server-side. Use authorized captions or user-supplied text only. Final API contract to be agreed with the team.

No paid API calls, backend jobs, authentication, or analytics are included in this branch.
## One free video per device

Each device may press "Generate animation" once. Files:

- `app/lib/freeQuota.ts`: the rule (how many videos, how a device is recognised).
- `app/lib/store.ts`: where the counts live (Upstash Redis in production, memory in local dev).
- `app/api/generate/route.ts`: `GET` returns `{ remaining }`, `POST` claims the free video or answers `429`.
- `useFreeVideo()` in `app/page.tsx`: the page side (keeps the device id in localStorage, disables the button at 0).

A device is a random id kept in an httpOnly cookie and in localStorage; clearing one still leaves the other. A private window or a different browser counts as a new device. IP is intentionally not used, so people sharing a Wi‑Fi do not share one video.

Production needs Redis: in Vercel open the project → Storage → Upstash Redis → connect to `bugen`. Without it the deployed `POST /api/generate` answers `503` on purpose (an in-memory count would not be shared between serverless instances). Local `npm run dev` works without it.

To change the limit, edit `FREE_VIDEOS_PER_DEVICE`. When rendering is ready, start the job at the `TODO: start render` line in the route.
