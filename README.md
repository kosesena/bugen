<p align="center">
  <img src="docs/assets/bugen-banner.svg" alt="bugen — We don't fix bugs. We create them." width="720">
</p>

<p align="center">
  <b>AI-powered animation studio. One story, infinite worlds.</b><br>
  <a href="https://bugen-eight.vercel.app"><b>Live site → bugen-eight.vercel.app</b></a>
</p>

Write a funny moment from your life, and bugen turns it into a short animated clip starring the Bugverse characters (Pixar-style cockroaches).

| Landing | The Studio |
| --- | --- |
| ![bugen landing page](docs/assets/site-hero.png) | ![Story input with example stories and a ready-made 16:9 video prompt](docs/assets/site-studio.png) |

> **Status:** frontend prototype. The landing page, story intake, example prompts, early-access waitlist, the Bug Hunt mini-game and the one-free-video limit work. **Video rendering is not connected yet**; that is the next big piece (see [Connecting video rendering](#connecting-video-rendering)).

## New here? Read in this order

1. This README: what exists, how to run it, where things live.
2. [How a request flows](#how-a-request-flows): what happens when someone presses "Generate animation".
3. [docs/FRONTEND.md](docs/FRONTEND.md): design notes and free-video details.
4. Open `app/page.tsx` and click around the local site at the same time.

## What is on the site

| Section | What it does | Code |
| --- | --- | --- |
| Hero cinema screen | Our generated Bugverse clips play one after another in a rounded screen with Turkish subtitles and episode thumbnails (`HERO_CLIPS`, files in `public/media/hero/`) | `HeroStage()` in `app/page.tsx`, `public/media/README.md` |
| The Studio | Story input (story / video link / captions) and 6 example stories; picking one shows a ready-made 16:9 video prompt with a Copy button | `Creator()` and `videoPrompt()` in `app/page.tsx` |
| One free video per device | Each device gets one free video; the button locks once it was produced | `app/lib/freeQuota.ts`, `app/api/generate/route.ts` |
| Early access | Email waitlist shown after "Generate animation" | `app/api/waitlist/route.ts` |
| Bug Hunt | Playable mini-game while you wait | `app/components/BugHunt.tsx` |
| Gallery / How it works | Example scenes and the 3 steps | `app/page.tsx` |

## Run locally

Requires Node.js 20+.

```sh
git clone https://github.com/kosesena/bugen.git
cd bugen          # main = the live site
npm install
npm run dev
```

Open http://localhost:3000. No environment variables are needed locally: the free-video counter falls back to memory and resets when the dev server restarts.

Before pushing, check that the production build compiles:

```sh
npm run build
```

If the local page stops responding to clicks after a `git pull`, clear the Next.js cache: `rm -rf .next && npm run dev`.

## Tech stack

Next.js 15 (App Router) · React 19 · TypeScript · plain CSS (`app/globals.css`) · Vercel hosting · Upstash Redis (free-video counter). No other runtime dependencies.

## Project structure

```
app/
  page.tsx               landing page, story form, example prompts, useFreeVideo() hook
  layout.tsx             page title and meta tags
  globals.css            all styles
  components/
    Bugverse.tsx         hand-built SVG characters and scenes
    BugHunt.tsx          mini-game
  api/
    generate/route.ts    GET: free videos left · POST: render a video (uses the free video on success)
    waitlist/route.ts    POST: early-access email signup
  lib/
    freeQuota.ts         one-free-video-per-device rule
    render.ts            renderVideo(): where real rendering plugs in (not connected yet)
    store.ts             counter storage: Upstash Redis in production, memory locally
docs/
  FRONTEND.md            frontend notes and free-video details
public/media/            showreel video goes here
```

## How a request flows

```
Visitor opens the page
  └─ useFreeVideo()  →  GET /api/generate  →  { remaining: 1, deviceId }
                         (device id saved in a cookie + localStorage)

Visitor writes a story (or picks an example) and presses "Generate animation"
  └─ POST /api/generate { mode, story }
       1. startFreeVideo()   no free video left?        → 429 "limit"
                             already rendering?         → 429 "in_progress"
       2. renderVideo()      returns { url } or null    (currently always null)
       3. finishFreeVideo()  counts the video only if a url came back
       └─ { ok: true, videoUrl }

Page shows the early-access email step  →  POST /api/waitlist { email }
```

## One free video per device

- A device is recognised by a random id stored in a cookie **and** localStorage (clearing one is not enough). IP is not used, so people on the same Wi‑Fi do not share one video.
- The free video is used up **only when a video is actually produced**. If rendering fails, the visitor can try again.
- While a video is rendering, a second click is refused (`429 in_progress`).
- Change the limit: `FREE_VIDEOS_PER_DEVICE` in `app/lib/freeQuota.ts`.
- Reset everyone's count (e.g. before a demo): bump `KEY_VERSION` in the same file and deploy.
- Known limit: a private window or another browser counts as a new device.

## Example prompts

The 6 example stories in the Studio each carry a 16:9 video prompt built by `videoPrompt(scene, camera, env)` in `app/page.tsx`. The template keeps the Bugverse look fixed (expressive Pixar-style cockroach, glossy chitin, night city lighting, film grain) and only swaps in the scene, the camera move (`PUSH`, `STATIC`, `ORBIT`, `DRIFT`) and the location. Gender, outfit and dialogue are left out unless a story states them. To add an example, add an entry to `EXAMPLE_PROMPTS`.

## Connecting video rendering

Everything goes through one function, `renderVideo()` in `app/lib/render.ts`:

- return `{ url }` when a video was produced → the visitor's free video is used up
- return `null` or throw → nothing is counted, the visitor can try again

Keep provider API keys in Vercel environment variables, never in the browser. If rendering takes longer than a request can wait, run it as a background job and call `finishFreeVideo()` from `app/lib/freeQuota.ts` when the job finishes.

## Deployment

[![Build](https://github.com/kosesena/bugen/actions/workflows/build.yml/badge.svg)](https://github.com/kosesena/bugen/actions/workflows/build.yml)

Every push runs a GitHub Actions check (`.github/workflows/build.yml`): clean install, TypeScript check and production build.

The site is hosted on Vercel (project `bugen`). **`main` is the live branch**: every push to `main` deploys automatically to https://bugen-eight.vercel.app. Pushes to any other branch get their own preview URL, so bigger changes can be tried on a branch first and then merged into `main`. Run `npm run build` before pushing so a broken build does not reach the live site.

Production environment variables (already set in Vercel, never commit them):

| Variable | Used for |
| --- | --- |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Upstash Redis, the free-video counter |

Waitlist signups are written to the Vercel logs (search `waitlist_signup`); there is no database for them yet.

## Team

Built by **Supernova**: Sena Köse ([@kosesena](https://github.com/kosesena)), Emircan Özkaya ([@EmircanOzkaya17](https://github.com/EmircanOzkaya17)), Beşir Can Barutçu ([@BesircanB](https://github.com/BesircanB)).
