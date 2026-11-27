// Bugverse vector artwork: the bug character and the scenes built from it.
// Line-art in the brand lime on dark fills, so every scene matches the wordmark.

type BugProps = {
  x: number;
  y: number;
  scale?: number;
  shell?: string;
  look?: "side" | "camera";
  tea?: boolean;
  flip?: boolean;
  delay?: number;
};

const LIME = "#d9fa57";

export function Bug({ x, y, scale = 1, shell = "#2a2f1d", look = "side", tea = false, flip = false, delay = 0 }: BugProps) {
  const dir = flip ? -1 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${dir * scale} ${scale})`} style={{ ["--d" as string]: `${delay}s` }}>
      <g className="bug-bob">
        {/* antennae */}
        <path className="antenna a-left" d="M-9 -58 Q-22 -86 -38 -84" />
        <path className="antenna a-right" d="M9 -58 Q20 -88 36 -88" />
        <circle cx="-38" cy="-84" r="3.5" fill={LIME} className="antenna-tip a-left" />
        <circle cx="36" cy="-88" r="3.5" fill={LIME} className="antenna-tip a-right" />
        {/* body */}
        <ellipse cx="0" cy="8" rx="36" ry="46" fill={shell} stroke={LIME} strokeWidth="3" />
        <path d="M0 -36 V52 M-30 -8 Q0 4 30 -8 M-34 16 Q0 28 34 16" stroke={LIME} strokeWidth="1.6" fill="none" opacity=".55" />
        {/* legs */}
        <path d="M-34 30 L-48 50 M34 30 L48 50" stroke={LIME} strokeWidth="3" strokeLinecap="round" />
        {/* head */}
        <circle cx="0" cy="-42" r="24" fill={shell} stroke={LIME} strokeWidth="3" />
        <g className={look === "camera" ? "eyes eyes-camera" : "eyes"}>
          <ellipse cx="-9" cy="-45" rx="8" ry="9" fill="#f5f7ee" />
          <ellipse cx="9" cy="-45" rx="8" ry="9" fill="#f5f7ee" />
          <g className="pupils">
            <circle cx="-6" cy="-44" r="3.6" fill="#0b0d0a" />
            <circle cx="12" cy="-44" r="3.6" fill="#0b0d0a" />
          </g>
          <rect className="lid" x="-18" y="-55" width="36" height="20" fill={shell} />
        </g>
        <path d="M-7 -30 Q0 -26 7 -30" stroke={LIME} strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* arm + tea glass */}
        {tea ? (
          <g>
            <path d="M26 -6 Q44 -2 46 -20" stroke={LIME} strokeWidth="3" fill="none" strokeLinecap="round" />
            <TeaGlass x={46} y={-24} />
          </g>
        ) : (
          <path d="M-30 -4 Q-46 8 -44 24 M30 -4 Q46 8 44 24" stroke={LIME} strokeWidth="3" fill="none" strokeLinecap="round" />
        )}
      </g>
    </g>
  );
}

export function TeaGlass({ x, y, steam = true }: { x: number; y: number; steam?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {steam && (
        <g className="steam">
          <path d="M-3 -24 q-5 -7 0 -14 q5 -7 0 -14" />
          <path d="M5 -22 q-5 -7 0 -14 q5 -7 0 -14" />
        </g>
      )}
      {/* tulip-shaped Turkish tea glass */}
      <path d="M-9 -20 Q-5 -8 -8 4 Q-9 10 0 10 Q9 10 8 4 Q5 -8 9 -20 Z" fill="#b4531c" fillOpacity=".85" stroke="#f3e9c6" strokeWidth="1.6" />
      <path d="M-11 12 H11" stroke="#f3e9c6" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

/** Hero scene: two bugs having tea on an old couch, one notices the camera. */
export function TeaTimeScene({ className = "" }: { className?: string }) {
  return (
    <svg className={`scene ${className}`} viewBox="0 0 640 520" role="img" aria-label="Two Bugverse bugs drinking tea on a couch; one turns to look at the camera">
      <defs>
        <radialGradient id="lampGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f6d77a" stopOpacity=".35" />
          <stop offset="1" stopColor="#f6d77a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="couch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b2a22" />
          <stop offset="1" stopColor="#24180f" />
        </linearGradient>
      </defs>
      {/* window with the city at night */}
      <g className="window">
        <rect x="70" y="40" width="210" height="190" rx="6" fill="#0c1110" stroke="#3a4130" strokeWidth="3" />
        <path d="M175 40 V230 M70 135 H280" stroke="#3a4130" strokeWidth="3" />
        <path d="M70 230 V188 h22 v-30 h18 v42 h24 v-58 h20 v36 h26 v-22 h18 v50 h22 v-40 h22 v62 h10 V230 Z" fill="#141a12" />
        {[[96, 176], [118, 166], [150, 160], [204, 186], [228, 176], [260, 194], [130, 200], [188, 204]].map(([cx, cy], i) => (
          <rect key={i} className="city-light" style={{ ["--d" as string]: `${i * 0.7}s` }} x={cx} y={cy} width="5" height="6" fill="#e8cf6a" />
        ))}
        <circle cx="240" cy="78" r="16" fill="#e9edd8" opacity=".9" />
      </g>
      {/* lamp */}
      <circle cx="560" cy="150" r="120" fill="url(#lampGlow)" className="lamp-glow" />
      <path d="M560 150 V330 M535 330 H585" stroke="#5b5f4c" strokeWidth="4" />
      <path d="M528 150 L592 150 L578 108 L542 108 Z" fill="#d9b864" opacity=".9" />
      {/* frame on the wall */}
      <rect x="330" y="70" width="110" height="80" rx="4" fill="none" stroke="#3a4130" strokeWidth="3" />
      <path d="M340 140 L370 108 L392 128 L410 112 L432 140" stroke={LIME} strokeWidth="2" fill="none" opacity=".5" />
      {/* couch */}
      <rect x="60" y="300" width="420" height="120" rx="34" fill="url(#couch)" stroke="#6b4a38" strokeWidth="3" />
      <rect x="40" y="350" width="70" height="110" rx="26" fill="#2c1e15" stroke="#6b4a38" strokeWidth="3" />
      <rect x="430" y="350" width="70" height="110" rx="26" fill="#2c1e15" stroke="#6b4a38" strokeWidth="3" />
      <path d="M70 460 v18 M470 460 v18" stroke="#6b4a38" strokeWidth="6" strokeLinecap="round" />
      {/* bugs */}
      <Bug x={190} y={372} scale={1.15} shell="#2b311d" tea delay={0} />
      <Bug x={350} y={372} scale={1.15} shell="#34301f" tea flip look="camera" delay={0.6} />
      {/* side table with the double teapot */}
      <rect x="520" y="400" width="90" height="10" rx="3" fill="#4b3a2c" />
      <path d="M530 410 V470 M600 410 V470" stroke="#4b3a2c" strokeWidth="5" />
      <g transform="translate(565 400)">
        <path d="M-20 0 Q-22 -26 0 -28 Q22 -26 20 0 Z" fill="#c9cfd2" stroke="#8e969a" strokeWidth="2" />
        <path d="M-14 -28 Q-14 -48 0 -48 Q14 -48 14 -28 Z" fill="#dfe4e6" stroke="#8e969a" strokeWidth="2" />
        <path d="M20 -14 Q32 -16 34 -26" stroke="#8e969a" strokeWidth="3" fill="none" />
        <g className="steam" transform="translate(0 -50)">
          <path d="M-3 0 q-5 -7 0 -14 q5 -7 0 -14" />
          <path d="M5 2 q-5 -7 0 -14 q5 -7 0 -14" />
        </g>
      </g>
      {/* rug */}
      <ellipse cx="290" cy="492" rx="250" ry="20" fill="#1c2216" stroke="#3a4130" strokeWidth="2" />
    </svg>
  );
}

/** Small scenes for the gallery. */
export function BusScene() {
  return (
    <svg className="scene" viewBox="0 0 320 200" role="img" aria-label="Bugs squeezed into a crowded minibus">
      <rect x="10" y="20" width="300" height="150" rx="22" fill="#1d2418" stroke="#3a4130" strokeWidth="3" />
      {[30, 100, 170, 240].map((wx) => (
        <rect key={wx} x={wx} y="36" width="56" height="42" rx="6" fill="#0d1210" stroke="#3a4130" strokeWidth="2" />
      ))}
      <path d="M24 160 H296" stroke="#3a4130" strokeWidth="3" />
      <Bug x={70} y={150} scale={0.55} shell="#2b311d" />
      <Bug x={130} y={146} scale={0.6} shell="#34301f" look="camera" delay={0.4} />
      <Bug x={192} y={150} scale={0.55} shell="#2f2a1c" flip delay={0.9} />
      <Bug x={252} y={148} scale={0.58} shell="#2b311d" delay={1.3} />
      <circle cx="70" cy="182" r="14" fill="#0b0d0a" stroke="#5b5f4c" strokeWidth="3" />
      <circle cx="250" cy="182" r="14" fill="#0b0d0a" stroke="#5b5f4c" strokeWidth="3" />
    </svg>
  );
}

export function DeadlineScene() {
  return (
    <svg className="scene" viewBox="0 0 320 200" role="img" aria-label="A bug panicking in front of a laptop at 03:59">
      <rect x="40" y="150" width="240" height="10" rx="3" fill="#4b3a2c" />
      <rect x="150" y="84" width="110" height="66" rx="6" fill="#0d1210" stroke="#5b5f4c" strokeWidth="3" />
      <text x="205" y="124" textAnchor="middle" fontFamily="ui-monospace,monospace" fontSize="20" fill={LIME} className="blink-text">03:59</text>
      <path d="M140 150 H270" stroke="#5b5f4c" strokeWidth="4" strokeLinecap="round" />
      <Bug x={90} y={140} scale={0.68} shell="#34301f" look="camera" />
      <TeaGlass x={128} y={146} steam={false} />
      <TeaGlass x={44} y={146} steam={false} />
      <TeaGlass x={60} y={146} steam={false} />
    </svg>
  );
}

export function TeaScene() {
  return (
    <svg className="scene" viewBox="0 0 320 200" role="img" aria-label="Two bugs sharing tea on a balcony">
      <rect x="0" y="0" width="320" height="200" fill="#0f140f" />
      <circle cx="262" cy="46" r="18" fill="#e9edd8" opacity=".85" />
      <path d="M0 150 H320" stroke="#3a4130" strokeWidth="3" />
      {[20, 50, 80, 110, 140, 170, 200, 230, 260, 290].map((bx) => (
        <path key={bx} d={`M${bx} 150 V188`} stroke="#3a4130" strokeWidth="3" />
      ))}
      <Bug x={110} y={140} scale={0.62} shell="#2b311d" tea />
      <Bug x={210} y={140} scale={0.62} shell="#34301f" tea flip delay={0.7} />
    </svg>
  );
}

/** Step artwork for "How it works". */
export function StepTell() {
  return (
    <div className="step-art story-card" aria-hidden="true">
      <span className="chip">STORY</span>
      <p className="typed">
        “My uncle tried to fix the Wi‑Fi with a wooden spoon. It worked<span className="caret">|</span>”
      </p>
    </div>
  );
}

export function StepDirect() {
  return (
    <div className="step-art cast" aria-hidden="true">
      <div className="cast-row">
        <svg viewBox="-60 -110 120 170" className="avatar"><Bug x={0} y={0} scale={0.9} shell="#2b311d" /></svg>
        <svg viewBox="-60 -110 120 170" className="avatar"><Bug x={0} y={0} scale={0.9} shell="#34301f" look="camera" delay={0.5} /></svg>
      </div>
      <ol className="shots">
        <li><b>SC 01</b> Living room · wide</li>
        <li><b>SC 02</b> The spoon · close‑up</li>
        <li><b>SC 03</b> Wi‑Fi returns · reaction</li>
      </ol>
    </div>
  );
}

export function StepAnimate() {
  return (
    <div className="step-art frame" aria-hidden="true">
      <TeaScene />
      <div className="player">
        <span className="play">▶</span>
        <span className="bar"><i /></span>
        <span className="time">0:12</span>
      </div>
    </div>
  );
}
