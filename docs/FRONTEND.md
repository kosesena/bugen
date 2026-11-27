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