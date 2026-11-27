"use client";
import { useEffect, useRef, useState } from "react";
import { Bug, BusScene, DeadlineScene, StepAnimate, StepDirect, StepTell, TeaScene, TeaTimeScene } from "./components/Bugverse";

import BugHunt from "./components/BugHunt";

type Mode = "story" | "youtube" | "captions";
const EXAMPLE_STORY =
  "My uncle tried to fix the Wi‑Fi with a wooden spoon. The whole family watched in silence. Then it actually worked.";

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
  const [hasVideo, setHasVideo] = useState(false);
  return (
    <section className={`hero cinematic${hasVideo ? " has-video" : ""}`}>
      <HeroFilm onAvailable={setHasVideo} />
      <div className="shell hero-inner">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> INTRODUCING BUGVERSE / V1.0</div>
          <h1>We don't fix bugs.<br /><em>We create them.</em></h1>
          <p>Turn your funniest stories into animated worlds. No editing. No animation skills. Just imagination.</p>
          <div className="hero-actions">
            <a className="primary" href="#create">Start creating <span>↗</span></a>
            <a className="ghost" href="#scenes">See the scenes</a>
          </div>
          <div className="hero-note">AI ANIMATION STUDIO &nbsp; / &nbsp; ONE STORY, INFINITE WORLDS</div>
        </div>
        {!hasVideo && <TeaTimeScene className="hero-scene" />}
      </div>
      <div className="film-credit"><span className="status-dot" /> BUGVERSE / EP 00 · TEA TIME</div>
    </section>
  );
}

/** Plays public/media/bugverse-showreel.mp4 when it exists; otherwise the vector scene stays. */
function HeroFilm({ onAvailable }: { onAvailable: (ok: boolean) => void }) {
  const [playing, setPlaying] = useState(true);
  const [ready, setReady] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  return (
    <div className="hero-film">
      <div className="film-fallback" />
      <video
        ref={video}
        className={ready ? "ready" : ""}
        autoPlay muted loop playsInline preload="metadata" aria-hidden="true"
        onLoadedData={() => { setReady(true); onAvailable(true); }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src="/media/bugverse-showreel.mp4" type="video/mp4" />
      </video>
      <div className="film-shade" />
      {ready && (
        <button
          className="film-control" type="button"
          aria-label={playing ? "Pause background video" : "Play background video"}
          onClick={() => {
            const v = video.current;
            if (!v) return;
            if (v.paused) void v.play().catch(() => setPlaying(false));
            else v.pause();
          }}
        >{playing ? "Ⅱ" : "▶"}</button>
      )}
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
        <form className="reveal" onSubmit={(e) => { e.preventDefault(); setStep("waitlist"); }}>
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
          {needsRights && (
            <label className="consent">
              <input type="checkbox" required checked={rights} onChange={(e) => setRights(e.target.checked)} /> I own or have permission to use this content.
            </label>
          )}
          <button type="submit" className="primary wide" disabled={!value.trim() || (needsRights && !rights)}>✦ Generate animation <span>↗</span></button>
          <p className="preview-note">Early access · Rendering opens to the waitlist first.</p>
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
          <button type="button" className="text-btn" onClick={() => setStep("input")}>← Edit story</button>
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
          <button type="button" className="text-btn" onClick={() => { setStep("input"); setEmail(""); }}>Tell another story</button>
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
