# Hero clips

The landing page hero is a "cinema screen": the clips in `hero/` play one after another inside a rounded screen, with subtitles and clickable episode thumbnails underneath. The list (with subtitle timings) lives in `HERO_CLIPS` in `app/page.tsx`.

Adding a clip:

1. Generate it from our own Bugverse character reference (16:9, subject on the right, left third calm and dark so the headline stays readable).
2. Re-encode for every browser: `ffmpeg -i in.mp4 -an -c:v libx264 -pix_fmt yuv420p -crf 24 -preset slow -movflags +faststart public/media/hero/epNN-name.mp4` (Higgsfield delivers HEVC, which some browsers cannot play).
3. Save a first-frame poster (`epNN-poster.jpg`, 1280 px) and a thumbnail (`epNN-thumb.jpg`, 480 px), e.g. `ffmpeg -ss 0.2 -i epNN.mp4 -frames:v 1 -vf scale=1280:-2 epNN-poster.jpg`.
4. Add `{ src, poster, thumb, label, title, subtitles? }` to `HERO_CLIPS`; subtitle `start`/`end` are seconds within the clip.

Current clips:

- `ep00-tea-time.mp4`: two Bugverse cockroaches drinking Turkish tea on an Istanbul balcony at night (Higgsfield, Seedance 2.5, 1080p, 10 s).
- `ep01-kanyon.mp4`: the team as Bugverse cockroaches at a Kanyon mall coffee bar, the moment the bugen idea was born (Higgsfield, Seedance 2.5, 1080p, 14 s; plays muted here).
