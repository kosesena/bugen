# Bugverse V1 frontend

This branch provides a responsive landing page and story intake UI. It does not generate video yet. The SVG mascot and wordmark are provisional vector artwork based on the agreed brand direction.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. Use npm run build to verify production compilation.

## Integration proposal (not implemented)

POST /api/jobs with source type (youtube, story, captions), source value, rights confirmation and universe (bugverse). Return jobId. GET /api/jobs/:id returns actual progress, error or completed video URL. Keep provider keys server-side. Use authorized captions or user-supplied text only. Final API contract to be agreed with the team.

No paid API calls, backend jobs, authentication, or analytics are included in this branch.