"use client";
import { useEffect, useRef, useState } from "react";
import { Bug, BusScene, DeadlineScene, StepAnimate, StepDirect, StepTell, TeaScene } from "./components/Bugverse";

import BugHunt from "./components/BugHunt";

type Mode = "story" | "youtube" | "captions";
const EXAMPLE_STORY =
  "My uncle tried to fix the Wi‑Fi with a wooden spoon. The whole family watched in silence. Then it actually worked.";
// Video prompt template (16:9). Gender/outfit/dialogue stay empty unless the story states them.
const CAMERA = {
  PUSH: "slow creeping dolly push-in toward the character, comedic tension build",
  STATIC: "locked-off static camera, all comedy/emotion conveyed through the character's expression and micro-movement",
  ORBIT: "gentle 15-degree arc orbit around the character, parallax depth",
  DRIFT: "side-parallax drift past the character, foreground elements pass in blur",
};
const STREET_ENV =
  "moody atmospheric night-time urban environment, warm practical street lighting mixed with cool ambient blue shadows, shallow depth of field with sharp subject focus and softly blurred cinematic background (city street, distant minarets/buildings, glowing streetlamps)";
function videoPrompt(scene: string, camera: keyof typeof CAMERA, env = STREET_ENV) {
  return `a highly expressive anthropomorphic cockroach character, Pixar-style 3D animated render, photorealistic hyperdetailed cinematic lighting, large expressive cartoon eyes with genuine human-like emotion, detailed glossy exoskeleton texture with realistic chitin reflections, long articulated antennae, standing upright on hind legs with human-like posture and gestures, ${scene}, ${env}, photorealistic environmental detail contrasting with the stylized character, subtle film grain, dramatic single-source side lighting, exaggerated comedic-yet-endearing facial expression matching the scenario's tone, ${CAMERA[camera]}, organic natural micro-stabilization (2–3px subtle drift, documentary handheld feel), 24fps film cadence with natural motion blur, cinematic color grade, widescreen 16:9, consistent character design and outfit retained throughout, Pixar/Unreal Engine hybrid photorealism, 5–10 second seamless cinematic clip`;
}
const EXAMPLE_PROMPTS = [
  {
    label: "🏠 Family",
    story: EXAMPLE_STORY,
    prompt: videoPrompt(
      "an older uncle cockroach character solemnly tapping a blinking Wi‑Fi router with a wooden spoon like a ritual, three family cockroach characters frozen on the sofa behind him watching in total silence, a long tense pause, then the router lights snap to solid green and everyone's antennae shoot straight up in disbelief",
      "PUSH",
      "moody atmospheric night-time apartment living room, warm practical table-lamp lighting mixed with cool ambient blue shadows from the window, shallow depth of field with sharp subject focus and softly blurred cinematic background (family sofa, glowing router lights, city lights and distant minarets through the window)",
    ),
  },
  {
    label: "🎓 Exam night",
    story: "Our professor said the exam was 'open book'. I brought every book I own. It was an online exam.",
    prompt: videoPrompt(
      "the cockroach character proudly hauling a towering wobbling stack of thick textbooks to a tiny desk, dropping it with a satisfied thud, then slowly turning to a glowing laptop showing an online exam countdown, the confident smile melting into wide-eyed realization as one book slides off the stack",
      "PUSH",
      "moody atmospheric night-time student dorm room, warm practical desk-lamp lighting mixed with cool ambient blue laptop glow and shadows, shallow depth of field with sharp subject focus and softly blurred cinematic background (bookshelves, sticky notes, city lights and distant minarets through the window)",
    ),
  },
  {
    label: "💼 Office",
    story: "I gave a 20‑minute presentation to my whole team. Then someone politely told me I was on mute the entire time.",
    prompt: videoPrompt(
      "the cockroach character finishing an energetic presentation in front of a laptop video call, arms spread for applause, then reading a chat bubble that says they were muted, freezing mid-gesture, antennae drooping, slowly looking down at the crossed-out microphone icon on the screen",
      "PUSH",
      "moody atmospheric night-time home office, warm practical desk-lamp lighting mixed with cool ambient blue screen glow and shadows, shallow depth of field with sharp subject focus and softly blurred cinematic background (video call grid on the laptop, coffee mug, city lights and distant minarets through the window)",
    ),
  },
  {
    label: "🐱 Pets",
    story: "My cat learned that sitting on the keyboard makes me stop working. Now she joins every single meeting.",
    prompt: videoPrompt(
      "the cockroach character trying to join a video meeting while a huge fluffy house cat calmly settles across the entire laptop keyboard, the cockroach gently nudging the cat's paw then giving up with a resigned sigh as the cat stares straight into the webcam like the meeting host",
      "ORBIT",
      "moody atmospheric night-time cozy apartment desk, warm practical lamp lighting mixed with cool ambient blue screen glow and shadows, shallow depth of field with sharp subject focus and softly blurred cinematic background (laptop meeting tiles, houseplants, city lights and distant minarets through the window)",
    ),
  },
  {
    label: "✈️ Travel",
    story: "I ran through the whole airport to catch my flight, made it with seconds to spare, and then the plane was delayed three hours.",
    prompt: videoPrompt(
      "the cockroach character sprinting through the terminal dragging a tiny rolling suitcase, skidding to a stop at the gate completely out of breath with a triumphant grin, then the departures board above flips to DELAYED 3H and the grin freezes as the character slowly sinks onto the suitcase",
      "DRIFT",
      "moody atmospheric night-time airport terminal, warm practical gate lighting mixed with cool ambient blue shadows from the huge windows, shallow depth of field with sharp subject focus and softly blurred cinematic background (departures board, parked planes on the runway, distant city lights and minarets)",
    ),
  },
  {
    label: "🍳 Kitchen",
    story: "My roommate tried to make pancakes for the first time. The fire alarm became the third roommate.",
    prompt: videoPrompt(
      "a nervous roommate cockroach character confidently flipping a pancake in a smoking pan, the pancake landing charred, thick smoke curling up as the ceiling fire alarm starts flashing and beeping, both roommates frozen staring up at the alarm, waving a dish towel at it as if greeting a new roommate",
      "PUSH",
      "moody atmospheric night-time small apartment kitchen, warm practical stove-hood lighting mixed with cool ambient blue shadows and flashing alarm light, shallow depth of field with sharp subject focus and softly blurred cinematic background (smoke haze, cluttered counter, city lights and distant minarets through the window)",
    ),
  },
];

export default function Home() {
  useReveal();
  return (
    <main>
      <header className="shell nav">
        <a href="/" aria-label="bugen home"><Logo /></a>
        <nav>
          <a href="#how">How it works</a>
          <a href="#scenes">Scenes</a>
          <a href="#intermission">Bug Hunt</a>
          <a className="nav-cta" href="#create">Create animation ↗</a>
        </nav>
      </header>
      <Hero />
      <Creator />
      <section id="intermission" className="shell intermission"><div><div className="eyebrow">BONUS / PLAY WHILE YOU WAIT</div><h2>Meet your intermission.</h2><p>Catch a few bugs between scenes. This mini-game is live; the rendering studio is still in early access.</p></div><BugHunt /></section>
      <section id="how" className="shell how">
        <div className="eyebrow reveal">02 / HOW IT WORKS</div>
        <h2 className="reveal">From story to screen.</h2>
        <div className="steps">
          {([
            ["01", "Tell it", "Write a funny moment in a few sentences, or bring captions you own.", <StepTell key="t" />],
            ["02", "Direct it", "The AI director casts Bugverse characters and breaks your story into shots.", <StepDirect key="d" />],
            ["03", "Animate it", "Scenes are rendered into a short animated clip, ready to share.", <StepAnimate key="a" />],
          ] as const).map(([n, t, d, art], i) => (
            <article key={n} className="reveal" style={{ ["--i" as string]: i }}>
              {art}
              <span>{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="scenes" className="shell gallery">
        <div className="gallery-head">
          <div>
            <div className="eyebrow reveal">03 / SCENES FROM BUGVERSE</div>
            <h2 className="reveal">One story. Infinite worlds.</h2>
          </div>
          <p className="reveal">Everyday chaos, retold by the bugs who live in your walls.</p>
        </div>
        <div className="gallery-grid">
          {[
            { title: "Rush hour", story: "“There's always room for one more.”", art: <BusScene /> },
            { title: "Deadline night", story: "“Submission closes at 04:00. It is 03:59.”", art: <DeadlineScene /> },
            { title: "Balcony tea", story: "“Third glass? Obviously.”", art: <TeaScene /> },
          ].map((s, i) => (
            <figure key={s.title} className="reveal" style={{ ["--i" as string]: i }}>
              <div className="scene-frame">{s.art}<span className="ep">EP {String(i + 1).padStart(2, "0")}</span></div>
              <figcaption><b>{s.title}</b><span>{s.story}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="shell closing reveal">
        <div className="eyebrow"><span className="status-dot" /> EARLY ACCESS</div>
        <h2>Your funniest story<br /><em>deserves a premiere.</em></h2>
        <a className="primary" href="#create">Tell your story <span>↗</span></a>
      </section>
      <footer className="shell">
        <Logo />
        <span>AI Animation Studio · Built by Supernova</span>
        <span>One story. Infinite worlds.</span>
      </footer>
    </main>
  );
}

function Hero() {
  return (
    <section className="stage-hero">
      <div className="shell">
        <HeroStage />
        <div className="stage-row">
          <div>
            <div className="eyebrow"><span className="status-dot" /> INTRODUCING BUGVERSE / V1.0</div>
            <h1>We don't fix bugs.<br /><em>We create them.</em></h1>
          </div>
          <div className="stage-side">
            <p>Turn your funniest stories into animated worlds. No editing. No animation skills. Just imagination.</p>
            <div className="hero-actions">
              <a className="primary" href="#create">Start creating <span>↗</span></a>
              <a className="ghost" href="#scenes">See the scenes</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Hero "cinema screen": our generated Bugverse clips play one after another
// inside a rounded screen, with subtitles and episode thumbnails underneath.
// To add a clip: put an H.264 MP4 (16:9) plus a first-frame poster and a small
// thumbnail in public/media/hero/ and add an entry here. Subtitle times are in
// seconds from the start of that clip.
// ---------------------------------------------------------------------------
type Subtitle = { start: number; end: number; speaker: string; text: string };
type HeroClip = { src: string; poster: string; thumb: string; label: string; title: string; subtitles?: Subtitle[] };

const HERO_CLIPS: HeroClip[] = [
  {
    src: "/media/hero/ep00-tea-time.mp4", poster: "/media/hero/ep00-poster.jpg", thumb: "/media/hero/ep00-thumb.jpg",
    label: "EP 00 · TEA TIME", title: "Tea time on an Istanbul balcony",
  },
  {
    src: "/media/hero/ep01-kanyon.mp4", poster: "/media/hero/ep01-poster.jpg", thumb: "/media/hero/ep01-thumb.jpg",
    label: "EP 01 · KANYON", title: "How bugen was born",
    subtitles: [
      { start: 3.05, end: 6.0, speaker: "Sena", text: "Kankalar, acaba biz mi böcek olsak?" },
      { start: 8.95, end: 10.55, speaker: "Beşir", text: "Böceğiz ya kanka." },
      { start: 10.65, end: 12.3, speaker: "Emircan", text: "Makarayız kanka!" },
    ],
  },
];
const CLIP_FADE_MS = 450; // fade to black between clips

function HeroStage() {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [fading, setFading] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const clip = HERO_CLIPS[index];
  const subtitle = clip.subtitles?.find((s) => time >= s.start && time <= s.end);

  // A cached clip can finish loading before React attaches onLoadedData; check once on mount.
  useEffect(() => {
    if ((video.current?.readyState ?? 0) >= 2) setReady(true);
  }, []);

  /** Fade out, then switch clip; the new clip fades in once it has loaded. */
  function goTo(next: number) {
    if (next === index) return;
    setFading(true);
    setTimeout(() => { setIndex(next); setTime(0); }, CLIP_FADE_MS);
  }

  return (
    <div className="stage">
      <div className="stage-screen">
        <img className="stage-poster" src={clip.poster} alt="" aria-hidden="true" />
        <video
          ref={video}
          src={clip.src}
          poster={clip.poster}
          className={ready && !fading ? "ready" : ""}
          autoPlay muted playsInline preload="auto" aria-hidden="true"
          loop={HERO_CLIPS.length === 1}
          onLoadedData={(e) => { setReady(true); setFading(false); setDuration(e.currentTarget.duration || 0); }}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onEnded={() => goTo((index + 1) % HERO_CLIPS.length)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <div className="stage-vignette" />
        <div className="stage-label"><span className="status-dot" /> {clip.label}</div>
        {subtitle && !fading && (
          <p className="stage-subtitle" aria-live="polite"><b>{subtitle.speaker}:</b> {subtitle.text}</p>
        )}
        <button
          className="stage-control" type="button"
          aria-label={playing ? "Pause video" : "Play video"}
          onClick={() => {
            const v = video.current;
            if (!v) return;
            if (v.paused) void v.play().catch(() => setPlaying(false));
            else v.pause();
          }}
        >{playing ? "Ⅱ" : "▶"}</button>
      </div>
      <div className="stage-episodes" role="group" aria-label="Episodes">
        {HERO_CLIPS.map((c, i) => (
          <button key={c.src} type="button" className={i === index ? "active" : ""} aria-pressed={i === index} onClick={() => goTo(i)}>
            <img src={c.thumb} alt="" />
            <span><b>{c.label}</b>{c.title}</span>
            {i === index && <i style={{ width: `${duration ? Math.min(100, (time / duration) * 100) : 0}%` }} />}
          </button>
        ))}
      </div>
    </div>
  );
}

function Creator() {
  const [mode, setMode] = useState<Mode>("story");
  const [value, setValue] = useState(EXAMPLE_STORY);
  const [rights, setRights] = useState(false);
  const [step, setStep] = useState<"input" | "waitlist" | "done">("input");
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const needsRights = mode !== "story";
  const free = useFreeVideo();

  async function join(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, mode, story: value.slice(0, 2000) }),
      });
      if (!res.ok) throw new Error();
      setStep("done");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="create" className="shell creator">
      <div className="reveal">
        <div className="eyebrow">01 / THE STUDIO</div>
        <h2>What's your story?</h2>
        <p>Write a moment that made you laugh. We'll cast the bugs, plan the shots and bring it to life in Bugverse.</p>
        <ul className="perks">
          <li>No editing or animation skills</li>
          <li>Original Bugverse characters</li>
          <li>Short clips made to share</li>
        </ul>
      </div>
      {step === "input" && (
        <form className="reveal" onSubmit={async (e) => {
          e.preventDefault();
          if (await free.claim(mode, value)) setStep("waitlist");
        }}>
          <div className="tabs" role="group" aria-label="Story source">
            {(["story", "youtube", "captions"] as Mode[]).map((m) => (
              <button
                key={m} type="button" aria-pressed={mode === m} className={mode === m ? "active" : ""}
                onClick={() => { setMode(m); setValue(m === "story" ? EXAMPLE_STORY : ""); }}
              >{m === "story" ? "Write a story" : m === "youtube" ? "Video link" : "Captions / SRT"}</button>
            ))}
          </div>
          <label htmlFor="source">{mode === "youtube" ? "Video URL" : mode === "story" ? "Your story" : "Caption text"}</label>
          {mode === "youtube" ? (
            <input id="source" type="url" required placeholder="https://youtu.be/..." value={value} onChange={(e) => setValue(e.target.value)} />
          ) : (
            <textarea id="source" required rows={5} placeholder={mode === "story" ? "Tell us something funny…" : "Paste your subtitle text…"} value={value} onChange={(e) => setValue(e.target.value)} />
          )}
          {mode === "story" && (
            <div className="prompt-chips" role="group" aria-label="Example stories">
              <span>Need an idea? Try one:</span>
              {EXAMPLE_PROMPTS.map((ex) => (
                <button key={ex.label} type="button" aria-pressed={value === ex.story} className={value === ex.story ? "active" : ""} onClick={() => setValue(ex.story)}>{ex.label}</button>
              ))}
            </div>
          )}
          {mode === "story" && (() => {
            const picked = EXAMPLE_PROMPTS.find((ex) => ex.story === value);
            return picked ? <VideoPromptBox key={picked.label} prompt={picked.prompt} /> : null;
          })()}
          {needsRights && (
            <label className="consent">
              <input type="checkbox" required checked={rights} onChange={(e) => setRights(e.target.checked)} /> I own or have permission to use this content.
            </label>
          )}
          <button type="submit" className="primary wide" disabled={!value.trim() || (needsRights && !rights) || free.remaining === 0 || free.busy}>
            {free.busy ? "Checking…" : "✦ Generate animation"} <span>↗</span>
          </button>
          {free.remaining === 0 ? (
            <p role="alert" className="notice">You've already used your free video on this device.</p>
          ) : (
            <p className="preview-note">1 free video per device · Only counted once your video is ready.</p>
          )}
          {free.error && <p role="alert" className="notice">{free.error}</p>}
        </form>
      )}
      {step === "waitlist" && (
        <form className="reveal in" onSubmit={join}>
          <div className="queued"><span className="status-dot" /> STORY READY FOR THE STUDIO</div>
          <h3 className="form-title">Get your premiere first.</h3>
          <p className="form-sub">Bugverse renders are opening in waves. Leave your email and we'll send your clip as soon as your seat opens.</p>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button type="submit" className="primary wide" disabled={sending}>{sending ? "Saving…" : "Join early access"} <span>↗</span></button>
          {error && <p role="alert" className="notice">{error}</p>}
          <a className="text-btn" href="#intermission">Play Bug Hunt ↗</a>
        </form>
      )}
      {step === "done" && (
        <div className="reveal in done-card" role="status">
          <svg viewBox="-60 -110 120 170" className="done-bug" aria-hidden="true">
            <Bug x={0} y={0} scale={0.9} shell="#2b311d" look="camera" tea />
          </svg>
          <h3 className="form-title">You're on the list.</h3>
          <p className="form-sub">You have joined early access. No video is rendering yet.</p>
          <a className="text-btn" href="#intermission">Play Bug Hunt ↗</a>
        </div>
      )}
    </section>
  );
}

/** Adds .in to .reveal elements as they scroll into view. */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

function Logo() {
  return (
    <svg className="logo" viewBox="0 0 156 62" aria-label="bugen" role="img">
      <text x="0" y="42" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="42" letterSpacing="-2.5" fill="#d9fa57">bu</text>
      <g fill="none" stroke="#d9fa57" strokeLinecap="round">
        <ellipse cx="65" cy="30" rx="12" ry="13" strokeWidth="6" />
        <path d="M77 30V44Q77 58 59 53" strokeWidth="6" />
        <path className="logo-antenna" d="M59 16L53 5 M70 16L76 5" strokeWidth="2.5" />
      </g>
      <text x="82" y="42" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="42" letterSpacing="-2.5" fill="#fff">en</text>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// One free video per device. The server keeps the count (see app/lib/freeQuota.ts)
// and only uses up the free video when a video was actually produced. This hook
// stores the device id in localStorage, asks how many videos are left and sends
// the story when the visitor presses "Generate animation".
// ---------------------------------------------------------------------------
const DEVICE_STORAGE_KEY = "bugen_device";

function deviceHeader(): Record<string, string> {
  const id = typeof window === "undefined" ? null : localStorage.getItem(DEVICE_STORAGE_KEY);
  return id ? { "x-bugen-device": id } : {};
}

function useFreeVideo() {
  const [remaining, setRemaining] = useState<number | null>(null); // null = still loading
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/generate", { headers: deviceHeader() })
      .then((res) => res.json())
      .then((data: { remaining: number; deviceId: string }) => {
        localStorage.setItem(DEVICE_STORAGE_KEY, data.deviceId);
        setRemaining(data.remaining);
      })
      .catch(() => setRemaining(null)); // the server still checks on submit
  }, []);

  /** Sends the story. Returns true when the request went through (with or without a video yet). */
  async function claim(mode: string, story: string): Promise<boolean> {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "content-type": "application/json", ...deviceHeader() },
        body: JSON.stringify({ mode, story: story.slice(0, 2000) }),
      });
      if (res.status === 429) {
        const { error } = (await res.json()) as { error: "limit" | "in_progress" };
        if (error === "limit") setRemaining(0);
        else setError("Your video is still being made. Please wait a moment.");
        return false;
      }
      if (!res.ok) throw new Error();
      const { videoUrl } = (await res.json()) as { videoUrl: string | null };
      if (videoUrl) setRemaining((r) => (r === null ? null : Math.max(0, r - 1))); // only a real video uses it up
      return true;
    } catch {
      setError("Something went wrong. Please try again.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  return { remaining, busy, error, claim };
}

function VideoPromptBox({ prompt }: { prompt: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="video-prompt">
      <div className="video-prompt-head">
        <span>VIDEO PROMPT · 16:9</span>
        <button
          type="button"
          onClick={() => { navigator.clipboard?.writeText(prompt).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1600); }); }}
        >{copied ? "Copied ✓" : "Copy"}</button>
      </div>
      <p>{prompt}</p>
    </div>
  );
}
