"use client";
import {useState} from "react";
type Mode = "youtube" | "story" | "captions";
export default function Home(){
 const [mode,setMode]=useState<Mode>("youtube");
 const [value,setValue]=useState("");
 const [rights,setRights]=useState(false);
 const [notice,setNotice]=useState("");
 return <main>
 <header className="shell nav"><a href="/" aria-label="bugen home"><Logo/></a><nav><a href="#how">How it works</a><a className="nav-cta" href="#create">Create animation ↗</a></nav></header>
 <section className="hero cinematic"><HeroFilm/><div className="shell hero-inner">
 <div className="hero-copy"><div className="eyebrow"><span className="status-dot"/> INTRODUCING BUGVERSE / V1.0</div>
 <h1>We don't fix bugs.<br/><em>We create them.</em></h1>
 <p>Turn your funniest stories into animated worlds. No editing. No animation skills. Just imagination.</p>
 <a className="primary" href="#create">Start creating <span>↗</span></a>
 <div className="hero-note">AI ANIMATION STUDIO &nbsp; / &nbsp; ONE STORY, INFINITE WORLDS</div></div>
 <div className="film-credit"><span className="status-dot"/> BUGVERSE / SHOWREEL <span>01</span></div>
 </div></section>
 <section id="create" className="shell creator"><div><div className="eyebrow">01 / THE STUDIO</div><h2>What's your story?</h2><p>Choose a source. We'll bring it to life in Bugverse.</p></div>
 <form onSubmit={e=>{e.preventDefault();setNotice("Studio preview: your input is ready. The animation backend is not connected yet, so no video has been generated.");}}>
 <div className="tabs" role="group" aria-label="Story source">{(["youtube","story","captions"] as Mode[]).map(m=><button key={m} type="button" aria-pressed={mode===m} className={mode===m?"active":""} onClick={()=>{setMode(m);setValue("");setNotice("");}}>{m==="youtube"?"YouTube link":m==="story"?"Write a story":"Captions / SRT"}</button>)}</div>
 <label htmlFor="source">{mode==="youtube"?"Video URL":mode==="story"?"Your story":"Caption text"}</label>
 {mode==="youtube"?<input id="source" type="url" required placeholder="https://youtu.be/..." value={value} onChange={e=>setValue(e.target.value)}/>:<textarea id="source" required rows={5} placeholder={mode==="story"?"Tell us something funny…":"Paste your subtitle text…"} value={value} onChange={e=>setValue(e.target.value)}/>}
 <label className="consent"><input type="checkbox" required checked={rights} onChange={e=>setRights(e.target.checked)}/> I own or have permission to use this content.</label>
 <button type="submit" className="primary wide" disabled={!value.trim()||!rights}>✦ Generate animation <span>↗</span></button>
 <p className="preview-note">Prototype · Video generation is not yet connected.</p>{notice&&<p role="status" className="notice">{notice}</p>}</form></section>
 <section id="how" className="shell how"><div className="eyebrow">02 / HOW IT WORKS</div><h2>From story to screen.</h2><div className="steps">{[["01","Tell it","Paste an authorized video link or bring your own story."],["02","Direct it","Our planned AI director casts characters and plans scenes."],["03","Animate it","The planned harness renders an animated short ready to share."]].map(([n,t,d])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></section>
 <footer className="shell"><Logo/><span>AI Animation Studio · Built by Supernova</span><span>One story. Infinite worlds.</span></footer>
 </main>;
}
function Logo(){return <svg className="logo" viewBox="0 0 156 62" aria-label="bugen" role="img"><text x="0" y="42" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="42" letterSpacing="-2.5" fill="#d9fa57">bu</text><g fill="none" stroke="#d9fa57" strokeLinecap="round"><ellipse cx="65" cy="30" rx="12" ry="13" strokeWidth="6"/><path d="M77 30V44Q77 58 59 53" strokeWidth="6"/><path d="M59 16L53 5 M70 16L76 5" strokeWidth="2.5"/></g><text x="82" y="42" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="42" letterSpacing="-2.5" fill="#fff">en</text></svg>}
function HeroFilm(){
 const [playing,setPlaying]=useState(true);
 const [failed,setFailed]=useState(false);
 const [video,setVideo]=useState<HTMLVideoElement|null>(null);
 return <div className="hero-film">
 <div className="film-fallback"/>
 {!failed&&<video ref={setVideo} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" onError={()=>setFailed(true)} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}><source src="/media/bugverse-showreel.mp4" type="video/mp4"/></video>}
 <div className="film-shade"/>
 {!failed&&<button className="film-control" type="button" aria-label={playing?"Pause background video":"Play background video"} onClick={()=>{if(!video)return;if(video.paused)void video.play().catch(()=>setPlaying(false));else video.pause();}}>{playing?"Ⅱ":"▶"}</button>}
 </div>;
}
