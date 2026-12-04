/* global React */
/* Bob — the Brand Agent mascot.
   A push-button fishing float with a face: glossy chalk-white on top,
   Boondock orange below, a lip at the seam and a short peg on top.
   Every pixel is SVG; no images.

   <BAMascot
     size={200}                  // rendered width in px (height matches)
     role="bob"                  // "bob" | "doctor" | "agent" | "angler" (angler = plain Bob)
     expression="neutral"        // see BA_MASCOT_EXPRESSIONS
     action="nod" actionKey={n}  // fire a motion; bump actionKey to replay it
     interactive                 // eyes follow the pointer; click to make him bob
     still                       // no idle motion (also forced by prefers-reduced-motion)
   />

   Motion runs on a small spring integrator driven by requestAnimationFrame.
   Per-frame updates write SVG attributes through refs, so React only
   re-renders when the expression or role changes.

   Geometry (viewBox 0 0 340 340): ball centre (170,178), r 86; seam at
   y 182; peg pivot (170,96); tilt pivot (170,264); waterline at y 250.
*/

const BA_MASCOT_EXPRESSIONS = ["neutral", "happy", "wink", "surprised", "thinking", "sleepy"];
const BA_MASCOT_ROLES = {
  bob:    { label: "Bob" },
  doctor: { label: "Dr. Bob" },
  agent:  { label: "Bob, brand agent" },
  angler: { label: "Bob, off duty" },
};
const BA_MASCOT_ACTIONS = ["bob", "bite", "nibble", "nod", "wiggle", "think", "sleep"];

const BAM = {
  ink: "#14100C", chalk: "#F4ECDA", plum: "#5E2638", brass: "#C8962B",
  orHi: "#E8896A", orMid: "#E25E2F", orLo: "#7A2810", orLip: "#F4A882", orPeg: "#F4A882", water: "#3F7A9C", foam: "#F2F7F8",
};

/* Per-expression pose: tilt (deg) and lift (px, negative = up). */
const BAM_WL = 250; // waterline, in the 340 × 340 viewBox

const BAM_POSE = {
  neutral:   { tilt: 0,  lift: 0 },
  happy:     { tilt: -4, lift: -6 },
  wink:      { tilt: 5,  lift: -2 },
  surprised: { tilt: 0,  lift: -10 },
  thinking:  { tilt: 7,  lift: 0 },
  sleepy:    { tilt: -8, lift: 5 },
  squint:    { tilt: 0,  lift: 0 }, // eyes screwed shut while he shakes off
};

/* ── Face ─────────────────────────────────────────────────────────── */
function BAMEyes({ m, y }) {
  const L = 150, R = 190, ink = BAM.ink;
  const open = (x, yy, rx = 9.5, ry = 12.5, gx = 3, gy = -4.5) => (
    <g key={x}><ellipse cx={x} cy={yy} rx={rx} ry={ry} fill={ink} /><circle cx={x + gx} cy={yy + gy} r={3.3} fill="#fff" /></g>
  );
  const arcUp = (x, yy) => <path key={x} d={`M${x - 10} ${yy + 4} Q${x} ${yy - 12} ${x + 10} ${yy + 4}`} fill="none" stroke={ink} strokeWidth={6.5} strokeLinecap="round" />;
  const arcDown = (x, yy) => <path key={x} d={`M${x - 10} ${yy} Q${x} ${yy + 9} ${x + 10} ${yy}`} fill="none" stroke={ink} strokeWidth={6} strokeLinecap="round" />;
  const half = (x, yy) => (
    <g key={x}><path d={`M${x - 9.5} ${yy - 1} A9.5 11 0 0 0 ${x + 9.5} ${yy - 1} Z`} fill={ink} /><circle cx={x + 3.5} cy={yy + 3} r={2.6} fill="#fff" /></g>
  );
  switch (m) {
    case "happy":     return <>{arcUp(L, y)}{arcUp(R, y)}</>;
    case "wink":      return <>{open(L, y)}{arcUp(R, y)}</>;
    case "surprised": return <>{open(L, y - 2, 11.5, 15, 3.5, -5.5)}{open(R, y - 2, 11.5, 15, 3.5, -5.5)}</>;
    case "thinking":  return <>{open(L + 3, y - 3, 9, 12, 3.5, -5)}{half(R + 3, y - 1)}</>;
    case "sleepy":    return <>{arcDown(L, y + 2)}{arcDown(R, y + 2)}</>;
    case "squint": {
      // screwed shut: > <
      const chev = (x, d) => <path key={x} d={`M${x - d * 9} ${y - 8} L${x + d * 7} ${y} L${x - d * 9} ${y + 8}`} fill="none" stroke={ink} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />;
      return <>{chev(L, 1)}{chev(R, -1)}</>;
    }
    default:          return <>{open(L, y)}{open(R, y)}</>;
  }
}

function BAMMouth({ m, y }) {
  const x = 170, s = 0.9, ink = BAM.ink;
  const st = { fill: "none", stroke: ink, strokeWidth: 4.5 * s, strokeLinecap: "round" };
  switch (m) {
    case "happy":     return <path d={`M${x - 11 * s} ${y - 2 * s} Q${x} ${y + 15 * s} ${x + 11 * s} ${y - 2 * s} Z`} fill={ink} />;
    case "wink":      return <path d={`M${x - 9 * s} ${y - s} Q${x} ${y + 8 * s} ${x + 9 * s} ${y - 2 * s}`} {...st} />;
    case "surprised": return <ellipse cx={x} cy={y + 2 * s} rx={5 * s} ry={6.5 * s} fill={ink} />;
    case "thinking":  return <path d={`M${x - 2 * s} ${y + 2 * s} Q${x + 4 * s} ${y + s} ${x + 9 * s} ${y - 2 * s}`} {...st} />;
    case "sleepy":    return <ellipse cx={x} cy={y + s} rx={3.2 * s} ry={2.6 * s} fill={ink} />;
    case "squint":    return <path d={`M${x - 9 * s} ${y + 2 * s} Q${x - 4.5 * s} ${y - 2 * s} ${x} ${y + 2 * s} Q${x + 4.5 * s} ${y + 6 * s} ${x + 9 * s} ${y + 2 * s}`} {...st} />;
    default:          return <path d={`M${x - 7 * s} ${y} Q${x} ${y + 6 * s} ${x + 7 * s} ${y}`} {...st} />;
  }
}

/* ── Motion ───────────────────────────────────────────────────────── */
const BAM_REST = { y: 0, tilt: 0, sx: 1, sy: 1, blink: 1, lx: 0, ly: 0, z: 0, spin: 0 };
/* Each step sets spring targets (added on top of the expression pose). */
const BAM_TIMELINES = {
  // a fish tugs, he dips, then pops back up
  bob: [
    { at: 0,   t: { y: 14, sy: 0.94, sx: 1.04 }, k: 260 },
    { at: 180, t: { y: -22, sy: 1.05, sx: 0.97 }, k: 200, splash: true },
    { at: 420, t: { y: 0, sy: 1, sx: 1 }, k: 120 },
  ],
  // landing after being cast out: surprised by the plunge, then pleased
  land: [
    { at: 0,    t: { y: 78, sy: 1.04, sx: 0.97 }, k: 230, bigSplash: 2.8, rings: true, expr: "surprised" },
    { at: 320,  t: { y: -18, sy: 1.04, sx: 0.97 }, k: 190, bubbles: true },
    { at: 640,  t: { y: 9, sy: 0.96, sx: 1.04 }, k: 200, splash: true, rings: true },
    { at: 900,  t: { y: -5, sy: 1, sx: 1 }, k: 170 },
    { at: 1150, t: { y: 0 }, k: 90 },
    // then he shakes the water off
    { at: 1400, t: { tilt: 9, sx: 1.03, sy: 0.98 }, k: 1500, shake: true, expr: "squint" },
    { at: 1480, t: { tilt: -9 }, k: 1500 },
    { at: 1560, t: { tilt: 8 }, k: 1500 },
    { at: 1640, t: { tilt: -7 }, k: 1400 },
    { at: 1720, t: { tilt: 5 }, k: 1200 },
    { at: 1800, t: { tilt: -3 }, k: 900 },
    { at: 1890, t: { tilt: 0, sx: 1, sy: 1 }, k: 300 },
    { at: 2010, expr: "happy" },
    { at: 3400, expr: null },
  ],
  // a real bite: two twitches, then he's pulled right under, bobs back up,
  // bounces on the surface and settles. Also plays on its own now and then.
  bite: [
    { at: 0,    t: { y: 7 }, k: 600 },
    { at: 120,  t: { y: 0 }, k: 500 },
    { at: 420,  t: { y: 9, tilt: 3 }, expr: "surprised", k: 600 },
    { at: 540,  t: { y: 0, tilt: 0 }, k: 500 },
    { at: 900,  t: { y: 225, sy: 1.04, sx: 0.97 }, k: 150, bigSplash: 3.4, rings: true },
    { at: 1250, bubbles: true },
    { at: 1900, t: { y: -30, sy: 1.06, sx: 0.96, tilt: -5 }, k: 140 },
    { at: 2010, bigSplash: 2.6, rings: true }, // breaking back through the surface
    { at: 2230, t: { y: 12, sy: 0.95, sx: 1.04, tilt: 4 }, k: 220, splash: true, rings: true },
    { at: 2480, t: { y: -12, sy: 1.02, sx: 0.99, tilt: -2 }, k: 200 },
    { at: 2720, t: { y: 4, sy: 1, sx: 1, tilt: 0 }, k: 160, rings: true },
    { at: 2950, t: { y: 0 }, expr: "happy", k: 90 },
    // then he shakes himself off like a wet dog, flinging droplets
    { at: 3150, t: { tilt: 9, sx: 1.03, sy: 0.98 }, k: 1500, shake: true, expr: "squint" },
    { at: 3230, t: { tilt: -9 }, k: 1500 },
    { at: 3310, t: { tilt: 8 }, k: 1500 },
    { at: 3390, t: { tilt: -7 }, k: 1400 },
    { at: 3470, t: { tilt: 5 }, k: 1200 },
    { at: 3550, t: { tilt: -3 }, k: 900 },
    { at: 3640, t: { tilt: 0, sx: 1, sy: 1 }, k: 300 },
    { at: 3760, expr: "happy" },
    { at: 4200, expr: null },
  ],
  // two little nibbles: quick shallow dips while he takes a note
  nibble: [
    { at: 0,   t: { y: 6, tilt: 2 }, expr: "thinking", k: 420 },
    { at: 140, t: { y: 0, tilt: 0 }, k: 420 },
    { at: 300, t: { y: 6, tilt: -2 }, k: 420 },
    { at: 440, t: { y: 0, tilt: 0 }, k: 300 },
    { at: 700, expr: null },
  ],
  nod: [
    { at: 0,   t: { tilt: 0, y: 7 }, expr: "happy", k: 320 },
    { at: 180, t: { y: -3 }, k: 320 },
    { at: 360, t: { y: 6 }, k: 320 },
    { at: 540, t: { y: 0 }, k: 200 },
    { at: 1100, expr: null },
  ],
  // a happy side-to-side wobble (his version of a wave)
  wiggle: [
    { at: 0,   t: { tilt: -11, y: -6 }, expr: "happy", k: 260 },
    { at: 200, t: { tilt: 10 }, k: 260 },
    { at: 400, t: { tilt: -8 }, k: 260 },
    { at: 600, t: { tilt: 6 }, k: 260 },
    { at: 800, t: { tilt: 0, y: 0 }, k: 140 },
    { at: 1400, expr: null },
  ],
  // a hop clean out of the water and a splashy landing
  leap: [
    { at: 0,   t: { y: 10, sy: 0.9, sx: 1.08 }, expr: "happy", k: 420 },
    { at: 150, t: { y: -74, sy: 1.08, sx: 0.94 }, k: 340, splash: true },
    { at: 430, t: { y: 0, sy: 1, sx: 1 }, k: 210 },
    { at: 560, t: { sy: 0.92, sx: 1.07 }, k: 500, bigSplash: 1.7, rings: true },
    { at: 700, t: { sy: 1, sx: 1 }, k: 220 },
    { at: 1300, expr: null },
  ],
  // a full turn on the spot, about his middle
  spin: [
    { at: 0,    t: { y: -8, spin: 360 }, z: { spin: 0.85 }, expr: "happy", k: 34 },
    { at: 900,  t: { y: 0 }, k: 160, rings: true },
    { at: 1500, snap: { spin: 0 } },
    { at: 1600, expr: null },
  ],
  // a hop with a full turn in the air
  twirl: [
    { at: 0,    t: { y: 10, sy: 0.9, sx: 1.08 }, expr: "happy", k: 420 },
    { at: 150,  t: { y: -80, sy: 1.06, sx: 0.95, spin: 360 }, z: { spin: 0.9 }, k: 300, splash: true },
    { at: 160,  t: { spin: 360 }, k: 110 },
    { at: 560,  t: { y: 0, sy: 1, sx: 1 }, k: 210 },
    { at: 690,  t: { sy: 0.92, sx: 1.07 }, k: 500, bigSplash: 2, rings: true },
    { at: 830,  t: { sy: 1, sx: 1 }, k: 220 },
    { at: 1500, snap: { spin: 0 } },
    { at: 1600, expr: null },
  ],
  // a quick duck under the surface and back up with bubbles
  dive: [
    { at: 0,    t: { y: 8, sy: 0.95 }, expr: "surprised", k: 500 },
    { at: 120,  t: { y: 150, sy: 1.04, sx: 0.97 }, k: 260, bigSplash: 2, rings: true },
    { at: 380,  bubbles: true },
    { at: 650,  t: { y: -18, sy: 1.05, sx: 0.96 }, k: 220, bigSplash: 1.6, rings: true, expr: "happy" },
    { at: 900,  t: { y: 0, sy: 1, sx: 1 }, k: 150, splash: true },
    { at: 1600, expr: null },
  ],
  think: [
    { at: 0,    t: { tilt: 3, ly: -3, lx: 3 }, expr: "thinking", k: 90 },
    { at: 1700, t: { tilt: 0, ly: 0, lx: 0 }, expr: null, k: 90 },
  ],
  sleep: [
    { at: 0, t: { tilt: 0, y: 4, z: 1 }, expr: "sleepy", hold: true, k: 30 },
  ],
};
// Older call sites used these names; keep them working.
BAM_TIMELINES.hop = BAM_TIMELINES.bob;
BAM_TIMELINES.write = BAM_TIMELINES.nibble;
BAM_TIMELINES.wave = BAM_TIMELINES.wiggle;

/* Draws one splash into a <g> holding a crown sheet, two rings and droplets.
   SP: { side, t0, x0, seed, m } where m scales the whole thing (1 = the small
   idle splash). Bigger splashes rise higher, spread wider and last longer. */
function bamDrawSplash(g, SP, now, WL) {
  if (!g) return;
  if (!SP) { g.setAttribute("opacity", "0"); return; }
  const m = SP.m || 1, life = 1.1 * Math.sqrt(m);
  const t = (now - SP.t0) / 1000;
  if (t < 0 || t > life) { g.setAttribute("opacity", "0"); return; }
  g.setAttribute("opacity", "1");
  const k = g.children, side = SP.side, x0 = SP.x0;
  // crown sheet
  const q = Math.min(1, t / (0.32 * Math.sqrt(m))), hgt = 16 * m * Math.sin(Math.PI * q) * (0.8 + SP.seed * 0.4);
  const w = Math.sqrt(m);
  k[0].setAttribute("d", `M${x0 - side * 3 * w} ${WL} Q${x0 + side * 3 * w} ${WL - hgt} ${x0 + side * (7 + 9 * q) * w} ${WL - hgt * 1.05} Q${x0 + side * (8 + 6 * q) * w} ${WL - hgt * 0.45} ${x0 + side * (13 + 12 * q) * w} ${WL}Z`);
  k[0].setAttribute("opacity", (Math.min(1, 0.9 * Math.sqrt(m)) * (1 - q * q)).toFixed(3));
  // splash rings on the surface
  for (let i = 1; i <= 2; i++) {
    const qq = (t - (i - 1) * 0.12) / (0.95 * Math.sqrt(m));
    if (qq < 0 || qq > 1) { k[i].setAttribute("opacity", "0"); continue; }
    const rx = (4 + qq * (i === 1 ? 30 : 20)) * w, ry = rx * 0.22;
    k[i].setAttribute("cx", (x0 + side * (8 + qq * 6) * w).toFixed(1)); k[i].setAttribute("cy", WL + 1);
    k[i].setAttribute("rx", rx.toFixed(1)); k[i].setAttribute("ry", ry.toFixed(1));
    k[i].setAttribute("opacity", (Math.min(0.85, 0.6 * Math.sqrt(m)) * (1 - qq)).toFixed(3));
  }
  // droplets: ballistic, stretched along their velocity, gone when they fall back in
  const v = Math.sqrt(m);
  for (let i = 3; i < k.length; i++) {
    const n = i - 3;
    let a = n / (k.length - 4), jit = ((n * 37 + SP.seed * 100) % 10) / 10, vx, vy, tt;
    if (m > 1) {
      // A big splash throws water every which way, so scatter each drop.
      const h = (o) => { const x = Math.sin(n * 12.9898 + SP.seed * 78.233 + o * 37.719) * 43758.5453; return x - Math.floor(x); };
      a = h(1); jit = h(4);
      vx = side * (6 + a * 95) * v; vy = (70 + h(2) * 120) * v; tt = t - h(3) * 0.09;
    } else {
      vx = side * (18 + a * 75 + jit * 15) * v; vy = (150 - a * 60 + jit * 30) * v; tt = t - n * 0.012;
    }
    const px = x0 + side * 6 + vx * tt, py = WL - 2 - vy * tt + 300 * tt * tt;
    if (tt < 0 || (tt > 0.15 && py > WL)) { k[i].setAttribute("opacity", "0"); continue; }
    const ux = vx, uy = -vy + 600 * tt, sp = Math.hypot(ux, uy), rr = (0.9 + (1 - a) * 1.5 + jit * 0.6) * (m > 1 ? 1.25 : 1);
    k[i].setAttribute("opacity", Math.min(1, 1.6 - tt * 1.4 / v).toFixed(2));
    k[i].setAttribute("rx", rr.toFixed(2)); k[i].setAttribute("ry", (rr * (1 + sp / 140)).toFixed(2));
    k[i].setAttribute("transform", `translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${(Math.atan2(-ux, uy) * 180 / Math.PI).toFixed(1)})`);
  }
}

/* Role props for the team of specialist Bobs. Drawn big and simple so they
   still read when he's small. */
function bamAccessory(name) {
  const ink = BAM.ink, brass = BAM.brass;
  switch (name) {
    case "research": // a magnifying glass held up at his side
      return (
        <g>
          <path d="M291 176 L316 210" stroke={ink} strokeWidth="12" strokeLinecap="round" />
          <circle cx="272" cy="150" r="30" fill="#fff" fillOpacity=".35" stroke={ink} strokeWidth="8" />
          <path d="M256 138 Q262 128 274 126" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".9" />
        </g>
      );
    case "writer": // a pencil held up at his side, point first
      return (
        <g transform="translate(284 160) rotate(-118) translate(-97 -104)">
          <rect x="52" y="96" width="78" height="16" rx="2" fill="#E8B23A" stroke={ink} strokeWidth="3" />
          <rect x="44" y="96" width="12" height="16" rx="3" fill="#E58A8A" stroke={ink} strokeWidth="3" />
          <rect x="54" y="96" width="5" height="16" fill="#B9B4A8" />
          <path d="M130 96 L150 104 L130 112 Z" fill="#F1D3A2" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
          <path d="M143 101.3 L150 104 L143 106.7 Z" fill={ink} />
        </g>
      );
    case "design": // a beret, with his peg for the stalk
      return (
        <g>
          <path d="M98 122 Q100 88 160 82 Q226 78 246 112 Q226 128 170 126 Q120 126 98 122 Z" fill={BAM.plum} stroke={ink} strokeWidth="3" />
          <path d="M112 112 Q140 92 188 90" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".25" />
        </g>
      );
    case "ads": // a megaphone
      return (
        <g transform="rotate(-14 270 150)">
          <rect x="236" y="140" width="18" height="22" rx="3" fill={ink} />
          <path d="M252 140 L304 116 L304 186 L252 162 Z" fill={brass} stroke={ink} strokeWidth="4" strokeLinejoin="round" />
          <ellipse cx="304" cy="151" rx="8" ry="35" fill="#7A5A16" stroke={ink} strokeWidth="4" />
          <path d="M318 126 Q326 151 318 176" fill="none" stroke={ink} strokeWidth="3.5" strokeLinecap="round" opacity=".6" />
        </g>
      );
    case "seo": // an antenna on his peg, picking up signals
      return (
        <g>
          <path d="M168 72 L176 34" stroke={ink} strokeWidth="5" strokeLinecap="round" />
          <circle cx="177" cy="30" r="9" fill={brass} stroke={ink} strokeWidth="3.5" />
          <path d="M193 18 Q202 30 193 42" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
          <path d="M204 10 Q218 30 204 50" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" opacity=".55" />
          <path d="M161 18 Q152 30 161 42" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
          <path d="M150 10 Q136 30 150 50" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" opacity=".55" />
        </g>
      );
    case "nurture": // a little sprout growing out of his peg
      return (
        <g>
          <path d="M169 72 Q166 52 172 36" fill="none" stroke="#3E6B4A" strokeWidth="5" strokeLinecap="round" />
          <path d="M171 50 Q148 34 136 44 Q150 60 171 50 Z" fill="#5E9A5A" stroke="#2F5238" strokeWidth="3" />
          <path d="M172 40 Q190 18 208 24 Q198 46 172 40 Z" fill="#76B36A" stroke="#2F5238" strokeWidth="3" />
        </g>
      );
    case "web": // a ball cap, brim to the side, and a little laptop with code on the screen
      return (
        <g>
          <path d="M104 116 Q104 80 170 76 Q236 80 236 116 Q170 108 104 116 Z" fill="#2F4A3A" stroke={ink} strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M170 77 Q164 96 166 111 M134 86 Q128 100 130 114 M206 86 Q212 100 210 113" fill="none" stroke="#1E3328" strokeWidth="2.2" />
          <path d="M212 110 Q252 100 280 114 Q256 126 214 121 Z" fill="#26402F" stroke={ink} strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M120 100 Q140 86 176 84" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".22" />
          <rect x="236" y="150" width="92" height="64" rx="7" fill="#2E2630" stroke={ink} strokeWidth="5" />
          <rect x="245" y="159" width="74" height="46" rx="3" fill="#1B3A4A" />
          <text x="282" y="190" textAnchor="middle" fontFamily="'JetBrains Mono', 'Space Mono', monospace" fontWeight="700" fontSize="22" fill="#8CC4E0">&lt;/&gt;</text>
          <path d="M222 216 H342 L334 230 H230 Z" fill="#4A4250" stroke={ink} strokeWidth="5" strokeLinejoin="round" />
          <path d="M270 222 H294" stroke={brass} strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case "sales": // a bow tie and a briefcase
      return (
        <g>
          <path d="M170 196 L150 186 L150 208 Z" fill={ink} />
          <path d="M170 196 L190 186 L190 208 Z" fill={ink} />
          <rect x="164" y="190" width="12" height="12" rx="3" fill="#2E2630" />
          <path d="M268 178 Q268 160 288 160 Q308 160 308 178" fill="none" stroke={ink} strokeWidth="7" />
          <rect x="240" y="176" width="96" height="66" rx="8" fill="#7A4A2A" stroke={ink} strokeWidth="5" />
          <path d="M240 203 H336" stroke={ink} strokeWidth="4" />
          <rect x="278" y="195" width="20" height="16" rx="3" fill={brass} stroke={ink} strokeWidth="3" />
          <path d="M248 186 H262" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".25" />
        </g>
      );
    default:
      return null;
  }
}

function BAMascot({ size = 200, role = "bob", expression = "neutral", action, actionKey = 0, interactive = false, still = false, cast = false, tone = "light", glasses = false, tie = false, accessory = null, bites = true, glance = false, style, title = "Bob, the Brand Agent mascot" }) {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (k) => `${k}${uid}`;
  const [exprOverride, setExprOverride] = React.useState(null);
  const svgRef = React.useRef(null);
  const r = { surge: React.useRef({}), fling: React.useRef(), bigL: React.useRef(), bigR: React.useRef(), bub: React.useRef(), body: React.useRef(), eyes: React.useRef(), zzz: React.useRef(), sub: React.useRef(), men: React.useRef(), rings: React.useRef(), splash: React.useRef() };
  const sim = React.useRef(null);
  if (!sim.current) {
    sim.current = { s: {}, timers: [], holding: false, look: { lx: 0, ly: 0 }, dir: 1, run: 0, pt: 0 };
    for (const k in BAM_REST) sim.current.s[k] = { x: BAM_REST[k], v: 0, t: BAM_REST[k], k: 180 };
  }

  const reduced = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const calm = still || reduced;
  // On a dark background the water needs to be lighter to show up.
  const WTR = tone === "dark" ? "#8CC4E0" : BAM.water;
  const expr = exprOverride || expression;
  const pose = BAM_POSE[expr] || BAM_POSE.neutral;
  const poseRef = React.useRef(pose);
  poseRef.current = pose;

  const play = React.useCallback((name) => {
    const S = sim.current;
    S.lastPlay = performance.now();
    S.timers.forEach(clearTimeout);
    S.timers = [];
    // he's busy until the last step of this action has played
    S.busyUntil = performance.now() + (calm ? 0 : Math.max(0, ...(BAM_TIMELINES[name] || []).map((st) => st.at))) + 300;
    const SS = S;
    for (const k in BAM_REST) if (k !== "lx" && k !== "ly" && k !== "blink") { S.s[k].t = BAM_REST[k]; S.s[k].k = 160; S.s[k].z = 0; }
    // a turn cut short: shift by whole turns so he finishes the way he was going
    { const sp = S.s.spin, off = Math.round(sp.x / 360) * 360; sp.x -= off; }
    S.holding = false;
    setExprOverride(null);
    const tl = BAM_TIMELINES[name];
    if (!tl) return;
    // Pick which way he leans this time, so he doesn't always tip the same
    // way. Mostly random, but never more than twice in a row on one side.
    const flip = S.run >= 2 ? true : Math.random() < 0.5;
    if (flip) { S.dir = -S.dir; S.run = 1; } else S.run += 1;
    const dir = S.dir;
    tl.forEach((step) => {
      S.timers.push(setTimeout(() => {
        if (step.z) for (const k in step.z) S.s[k].z = step.z[k];
        if (step.t) for (const k in step.t) { S.s[k].t = (k === "tilt" || k === "lx" || k === "spin") ? step.t[k] * dir : step.t[k]; S.s[k].k = step.k || 180; }
        // jump a spring straight to a value (a full turn back to 0 looks the same)
        if (step.snap) for (const k in step.snap) { S.s[k].x = S.s[k].t = step.snap[k]; S.s[k].v = 0; }
        if ("expr" in step) setExprOverride(step.expr);
        if (step.hold) S.holding = true;
        if (step.splash) SS.splashNow = true;
        if (step.bigSplash) SS.bigSplashNow = step.bigSplash;
        if (step.rings) SS.ringsNow = true;
        if (step.bubbles) SS.bubblesNow = true;
        if (step.shake) SS.shakeNow = true;
      }, calm ? 0 : step.at));
    });
    if (calm) tl.forEach((step) => { if (step.t && step.hold) for (const k in step.t) S.s[k].x = step.t[k]; });
    // Once the action is over, go back to his usual face (eyes open, so they
    // can follow the pointer again), unless the action leaves him holding a pose.
    if (!tl.some((st) => st.hold)) S.timers.push(setTimeout(() => setExprOverride(null), (calm ? 0 : Math.max(...tl.map((st) => st.at))) + 700));
  }, [calm]);

  React.useEffect(() => { if (action && actionKey) play(action); }, [actionKey]); // eslint-disable-line
  React.useEffect(() => () => sim.current.timers.forEach(clearTimeout), []);

  // Every so often something bites: he's pulled under and pops back up.
  // Roughly every 12 to 25 seconds, but never in the middle of another
  // reaction or while he's asleep.
  React.useEffect(() => {
    if (calm || !bites) return;
    let t;
    const arm = () => { t = setTimeout(() => {
      const S = sim.current;
      if (!S.holding && !document.hidden && performance.now() - (S.lastPlay || 0) > 6000) play("bite");
      arm();
    }, 12000 + Math.random() * 13000); };
    arm();
    return () => clearTimeout(t);
  }, [calm, play, bites]);

  // Glancing: every so often he looks over at one of the other Bobs on the
  // page (wherever they actually are), or up, down or around, then back.
  React.useEffect(() => {
    if (!glance || calm) return;
    const reg = (window.__bamGlancers = window.__bamGlancers || new Set());
    const me = svgRef.current;
    if (me) reg.add(me);
    let t;
    const next = () => { t = setTimeout(() => {
      const S = sim.current, roll = Math.random();
      if (S.visible !== false && me) {
        const others = [...reg].filter((o) => o !== me && o.isConnected);
        let look = { lx: 0, ly: 0 };
        if (roll < 0.6 && others.length) {
          const a = me.getBoundingClientRect(), o = others[Math.floor(Math.random() * others.length)].getBoundingClientRect();
          const dx = o.left + o.width / 2 - (a.left + a.width / 2), dy = o.top + o.height / 2 - (a.top + a.height / 2);
          const d = Math.hypot(dx, dy) || 1;
          look = { lx: (dx / d) * 7, ly: (dy / d) * 4.5 };
        } else if (roll < 0.85) {
          const ang = Math.random() * Math.PI * 2;
          look = { lx: Math.cos(ang) * 7, ly: Math.sin(ang) * 4.5 };
        }
        S.look = look;
      }
      next();
    }, 1500 + Math.random() * 2800); };
    next();
    return () => { clearTimeout(t); me && reg.delete(me); };
  }, [glance, calm]);

  // Eyes follow the pointer a little.
  React.useEffect(() => {
    if (!interactive || calm) return;
    const onMove = (e) => {
      const el = svgRef.current; if (!el) return;
      const b = el.getBoundingClientRect();
      // Eased so small moves still register; looking down gets more travel
      // than up, since that's where most of the page is when he's tucked low.
      const dx = Math.tanh((e.clientX - (b.left + b.width / 2)) / Math.max(200, b.width));
      const dy = Math.tanh((e.clientY - (b.top + b.height * 0.42)) / Math.max(140, b.height * 0.6));
      sim.current.look = { lx: dx * 7, ly: dy * (dy > 0 ? 7.5 : 4.5) };
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [interactive, calm]);

  // Animation loop
  React.useEffect(() => {
    let raf, last = performance.now(), nextBlink = last + 2400;
    const water = { surge: Array.from({ length: 6 }, () => ({ t0: -1e9, m: 1 })), si: 0, rings: [-1e9, -1e9, -1e9], ri: 0, nextRing: last + 300, splash: { side: 1, t0: -1e9, x0: 0, next: last + 1500 + Math.random() * 2000, seed: 0 } };
    const S = sim.current.s;
    // Cast in: the last moment of a cast, he drops in from just above and plops
    // into the water.
    // Hold the idle ripples and splashes until he lands.
    const castIn = cast && !calm ? { t0: last + 300, dur: 360, landed: 0 } : null;
    if (castIn) { water.nextRing = Infinity; water.splash.next = Infinity; }
    // Don't animate while he's off screen.
    let io = null;
    if ("IntersectionObserver" in window && svgRef.current) {
      io = new IntersectionObserver((es) => { sim.current.visible = es[es.length - 1].isIntersecting; });
      io.observe(svgRef.current);
    }
    const frame = (now) => {
      if (sim.current.visible === false) {
        // stagger blinks for when he comes back on screen, so a row of Bobs
        // doesn't all blink at once
        last = now; nextBlink = Math.max(nextBlink, now + 400 + Math.random() * 3000);
        raf = requestAnimationFrame(frame); return;
      }
      const dt = Math.min(0.033, (now - last) / 1000); last = now;
      const time = now / 1000;
      const sleeping = sim.current.holding;
      const P = poseRef.current;
      if (!calm) {
        const look = sleeping ? { lx: 0, ly: 0 } : sim.current.look;
        // Eyes follow the pointer whenever he isn't in the middle of an action.
        if (now > (sim.current.busyUntil || 0)) { S.lx.t = look.lx; S.ly.t = look.ly; }
        const blinkable = !sleeping;
        if (now > nextBlink && blinkable) { S.blink.t = 0.08; S.blink.k = 900; setTimeout(() => { S.blink.t = 1; }, 110); nextBlink = now + 2600 + Math.random() * 3400; }
        const steps = 3, h = dt / steps;
        for (let i = 0; i < steps; i++) for (const key in S) {
          const sp = S[key];
          const damp = 2 * Math.sqrt(sp.k) * (sp.z || 0.45);
          sp.v += ((sp.t - sp.x) * sp.k - sp.v * damp) * h;
          sp.x += sp.v * h;
        }
      }
      const v = (k) => S[k].x;
      // A float is never quite still: a slow swell plus a slight rock.
      const swell = calm ? 0 : Math.sin(time * (sleeping ? 1.0 : 1.6)) * (sleeping ? 3.5 : 7.5) + Math.sin(time * 2.7 + 1.3) * 2;
      const rock = calm ? 0 : Math.sin(time * 1.1 + 0.6) * 3.2 + Math.sin(time * 1.9 + 2.1) * 0.8;
      // The expression's lean follows the side picked for the current action,
      // and eases over rather than snapping.
      const SIM = sim.current;
      SIM.pt += (P.tilt * SIM.dir - SIM.pt) * (calm ? 1 : Math.min(1, dt * 7));
      // and his whole body leans a little toward the pointer
      const leanTo = calm || sleeping ? 0 : (sim.current.look.lx / 7) * 5;
      SIM.lean = (SIM.lean || 0) + (leanTo - (SIM.lean || 0)) * Math.min(1, dt * 3);
      // Idle float (pose lift + swell) is soft-capped so he never rides up out
      // of the water: at least ~11px of him always stays under. Deliberate
      // moves like the bite's pop-out still go past it.
      let idle = P.lift + swell;
      if (idle < -4) idle = -4 - 3 * Math.tanh((-4 - idle) / 3);
      let cx = 0, cy = 0, ct = 0, settle = 1;
      if (castIn) {
        const u = (now - castIn.t0) / castIn.dur;
        if (u < 1) {
          const uu = Math.max(0, u);
          // falling under gravity, drifting in slightly from the left
          cx = -26 * (1 - uu);
          cy = -150 * (1 - uu * uu);
          ct = -14 * (1 - uu);
          settle = 0;
          r.body.current && r.body.current.setAttribute("opacity", u < 0 ? "0" : "1");
        } else {
          if (!castIn.landed) {
            castIn.landed = now;
            play("land");
            // hit the water moving fast: the spring carries him under and back up
            S.y.x = 0; S.y.v = 650; S.y.t = 78; S.y.k = 230;
            S.tilt.x = 0; S.tilt.v = -60;
            water.nextRing = now + 1600; water.splash.next = now + 5000;
          }
          settle = Math.min(1, (now - castIn.landed) / 1800);
        }
      }
      const y = idle * settle + v("y") + cy;
      const tilt = SIM.pt + v("tilt") + rock * settle + ct + SIM.lean;
      r.body.current && r.body.current.setAttribute("transform",
        `translate(${cx.toFixed(2)} ${y.toFixed(2)}) rotate(${tilt.toFixed(2)} 170 264) rotate(${v("spin").toFixed(2)} 170 178) translate(170 264) scale(${v("sx").toFixed(3)} ${v("sy").toFixed(3)}) translate(-170 -264)`);
      r.eyes.current && r.eyes.current.setAttribute("transform",
        `translate(${v("lx").toFixed(2)} ${v("ly").toFixed(2)}) translate(0 138) scale(1 ${Math.max(0.06, v("blink")).toFixed(3)}) translate(0 -138)`);
      if (r.zzz.current) {
        const z = Math.max(0, Math.min(1, v("z")));
        r.zzz.current.setAttribute("opacity", z.toFixed(2));
        r.zzz.current.setAttribute("transform", `translate(0 ${(-((time * 8) % 10)).toFixed(1)})`);
      }
      // Water: the float sits in it, so the waterline stays level while he moves.
      const WL = BAM_WL;
      const d = WL - y - 178;
      const hw = Math.abs(d) < 86 ? Math.sqrt(86 * 86 - d * d) : 0;
      if (r.sub.current) {
        r.sub.current.setAttribute("y", (WL - y).toFixed(2));
        r.sub.current.setAttribute("transform", `rotate(${(-v("spin")).toFixed(2)} 170 178) rotate(${(-tilt).toFixed(2)} 170 264)`);
      }
      if (r.men.current) {
        const dd = `M${(170 - hw).toFixed(1)} ${WL} Q170 ${(WL + hw * 0.13).toFixed(1)} ${(170 + hw).toFixed(1)} ${WL}`;
        for (const el of r.men.current.children) el.setAttribute("d", dd);
      }
      // Ripples spread out from the float as it bobs.
      const RP = water.rings;
      if (sim.current.ringsNow) { sim.current.ringsNow = false; water.nextRing = now; }
      if (!calm && now > water.nextRing) { RP[water.ri] = now; water.ri = (water.ri + 1) % RP.length; water.nextRing = now + (sleeping ? 2600 : 1700) + Math.random() * 500; }
      if (r.rings.current) {
        const back = r.rings.current.back.children, front = r.rings.current.front.children;
        RP.forEach((t0, i) => {
          const q = (now - t0) / 2600;
          if (q < 0 || q > 1) { back[i].setAttribute("opacity", "0"); front[i].setAttribute("opacity", "0"); return; }
          const rx = 66 + q * 70, ry = rx * 0.13, o = (0.6 * (1 - q) * Math.min(1, q * 6)).toFixed(3);
          back[i].setAttribute("d", `M${170 - rx} ${WL} A${rx} ${ry} 0 0 1 ${170 + rx} ${WL}`);
          front[i].setAttribute("d", `M${170 - rx} ${WL} A${rx} ${ry} 0 0 0 ${170 + rx} ${WL}`);
          back[i].setAttribute("opacity", o); front[i].setAttribute("opacity", o);
        });
      }
      // Now and then a small splash on one side: a crown of droplets, then rings.
      const SP = water.splash;
      if (!calm && !sleeping && now > SP.next) { SP.side = Math.random() < 0.5 ? -1 : 1; SP.t0 = now; SP.x0 = 170 + SP.side * (hw - 3); SP.next = now + 2600 + Math.random() * 4400; SP.seed = Math.random(); }
      if (sim.current.splashNow) { sim.current.splashNow = false; SP.side = -SP.side || 1; SP.t0 = now; SP.x0 = 170 + SP.side * (hw - 3); SP.seed = Math.random(); }
      // Bubbles rise from where he went under and pop at the surface.
      if (sim.current.bubblesNow) { sim.current.bubblesNow = false; water.bub = now; }
      if (r.bub.current) {
        const bt = (now - (water.bub || -1e9)) / 1000;
        [...r.bub.current.children].forEach((c, i) => {
          const tt = bt - i * 0.16;
          const by = WL + 70 - tt * (55 + i * 9);
          if (tt < 0 || by < WL + 2) { c.setAttribute("opacity", "0"); return; }
          c.setAttribute("opacity", Math.min(0.8, tt * 3).toFixed(2));
          c.setAttribute("cx", (170 + [-14, 9, -3, 16, -9][i] + Math.sin(tt * 9 + i) * 3).toFixed(1));
          c.setAttribute("cy", by.toFixed(1));
        });
      }
      // When he's pulled under, and again when he bursts back out, a big
      // splash goes up on both sides at once.
      if (sim.current.bigSplashNow) {
        const m = typeof sim.current.bigSplashNow === "number" ? sim.current.bigSplashNow : 3.4;
        sim.current.bigSplashNow = false;
        const seed = Math.random(), half = Math.max(hw, 60) - 6;
        water.bigL = { side: -1, t0: now, x0: 170 - half, seed, m };
        water.bigR = { side: 1, t0: now + 30, x0: 170 + half, seed: (seed + 0.37) % 1, m };
        // and a surge of big rings races out across the water
        [0, 170, 360].forEach((dt, j) => { water.surge[water.si] = { t0: now + dt, m, j }; water.si = (water.si + 1) % water.surge.length; });
      }
      if (r.surge.current.back && r.surge.current.front) {
        const back = r.surge.current.back.children, front = r.surge.current.front.children;
        water.surge.forEach((S2, i) => {
          const life = 1.9 + S2.m * 0.25, q = (now - S2.t0) / 1000 / life;
          if (q < 0 || q > 1) { back[i].setAttribute("opacity", "0"); front[i].setAttribute("opacity", "0"); return; }
          const e = 1 - Math.pow(1 - q, 2.4); // fast at first, easing as it spreads
          const reach = 55 + S2.m * 42 - S2.j * 14; // plunge rings go farther than the resurfacing ones
          const rx = 58 + e * reach, ry = rx * 0.14;
          const o = ((0.85 - S2.j * 0.15) * Math.pow(1 - q, 1.3) * Math.min(1, q * 10)).toFixed(3);
          const sw = (2.4 - S2.j * 0.5) * (1 - q * 0.6);
          back[i].setAttribute("d", `M${170 - rx} ${WL} A${rx} ${ry} 0 0 1 ${170 + rx} ${WL}`);
          front[i].setAttribute("d", `M${170 - rx} ${WL} A${rx} ${ry} 0 0 0 ${170 + rx} ${WL}`);
          for (const el of [back[i], front[i]]) { el.setAttribute("opacity", o); el.setAttribute("stroke-width", sw.toFixed(2)); }
        });
      }
      bamDrawSplash(r.splash.current, SP, now, WL);
      bamDrawSplash(r.bigL.current, water.bigL, now, WL);
      bamDrawSplash(r.bigR.current, water.bigR, now, WL);
      // Shaking off: droplets fly from his shoulders, alternating sides with
      // each swing, arc down and vanish into the water.
      if (sim.current.shakeNow) { sim.current.shakeNow = false; water.fling = { t0: now, seed: Math.random() }; }
      if (r.fling.current) {
        const F = water.fling, kids = r.fling.current.children;
        for (let i = 0; i < kids.length; i++) {
          const c = kids[i];
          if (!F) { c.setAttribute("opacity", "0"); continue; }
          const h = (o) => { const x = Math.sin(i * 12.9898 + F.seed * 78.233 + o * 37.719) * 43758.5453; return x - Math.floor(x); };
          const side = i % 2 ? -1 : 1, tt = (now - F.t0) / 1000 - Math.floor(i / 2) * 0.04 - h(5) * 0.03;
          // launch point on the upper body, from the shoulder up toward the cap
          const ang = (-10 - h(1) * 65) * Math.PI / 180, R0 = 80;
          const cx = 170 + side * Math.cos(ang) * R0, cy = 182 + Math.sin(ang) * R0 + y;
          const spd = 110 + h(2) * 90, vx = side * Math.cos(ang) * spd * 1.15, vy = -Math.sin(ang) * spd * 0.8 + 35 + h(3) * 40;
          const px = cx + vx * tt, py = cy - vy * tt + 320 * tt * tt;
          if (tt < 0 || py > WL + 2 || tt > 1.4) { c.setAttribute("opacity", "0"); continue; }
          const ux = vx, uy = -vy + 640 * tt, sp = Math.hypot(ux, uy), rr = 1 + h(4) * 1.6;
          c.setAttribute("opacity", Math.min(1, 1.4 - tt).toFixed(2));
          c.setAttribute("rx", rr.toFixed(2)); c.setAttribute("ry", (rr * (1 + sp / 150)).toFixed(2));
          c.setAttribute("transform", `translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${(Math.atan2(-ux, uy) * 180 / Math.PI).toFixed(1)})`);
        }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); io && io.disconnect(); };
  }, [calm]);

  const faceY = role === "doctor" ? 6 : 0;

  return (
    <svg ref={svgRef} viewBox="0 0 340 340" width={size} height={size} role="img" aria-label={title}
      onClick={interactive ? () => play("bob") : undefined}
      style={{ display: "block", overflow: "visible", cursor: interactive ? "pointer" : "default", ...style }}>
      <title>{title}</title>
      <defs>
        <filter id={id("b6")} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id={id("b3")} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" /></filter>
        <filter id={id("b1")} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.2" /></filter>
        <filter id={id("b05")} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation=".6" /></filter>
        <radialGradient id={id("white")} cx="42%" cy="30%" r="72%"><stop offset="0" stopColor="#fff" /><stop offset=".45" stopColor="#F6EFE2" /><stop offset=".8" stopColor="#E4D6BB" /><stop offset="1" stopColor="#BFAC88" /></radialGradient>
        <radialGradient id={id("or")} cx="34%" cy="8%" r="100%"><stop offset="0" stopColor={BAM.orHi} /><stop offset=".4" stopColor={BAM.orMid} /><stop offset="1" stopColor={BAM.orLo} /></radialGradient>
        <linearGradient id={id("flange")} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={BAM.orLo} /><stop offset=".3" stopColor={BAM.orMid} /><stop offset=".7" stopColor={BAM.orMid} /><stop offset="1" stopColor={BAM.orLo} /></linearGradient>
        <linearGradient id={id("peg")} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={BAM.orLo} /><stop offset=".3" stopColor={BAM.orHi} /><stop offset=".55" stopColor={BAM.orMid} /><stop offset="1" stopColor={BAM.orLo} /></linearGradient>
        <linearGradient id={id("brass")} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#EBC877" /><stop offset=".45" stopColor={BAM.brass} /><stop offset="1" stopColor="#7E5D17" /></linearGradient>
        <radialGradient id={id("mirror")} cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#fff" /><stop offset=".6" stopColor={BAM.chalk} /><stop offset="1" stopColor="#BFB08F" /></radialGradient>
        <radialGradient id={id("pool")} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor={WTR} stopOpacity=".4" /><stop offset=".6" stopColor={WTR} stopOpacity=".17" /><stop offset="1" stopColor={WTR} stopOpacity="0" /></radialGradient>
        <radialGradient id={id("drop")} cx="38%" cy="34%" r="62%"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset=".28" stopColor="#fff" stopOpacity=".35" /><stop offset=".7" stopColor={WTR} stopOpacity=".28" /><stop offset="1" stopColor={WTR} stopOpacity=".75" /></radialGradient>
        <linearGradient id={id("sheet")} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".85" /><stop offset=".5" stopColor="#fff" stopOpacity=".35" /><stop offset="1" stopColor={WTR} stopOpacity=".45" /></linearGradient>
        <linearGradient id={id("subg")} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={WTR} stopOpacity=".42" /><stop offset=".4" stopColor={WTR} stopOpacity=".55" /><stop offset="1" stopColor={WTR} stopOpacity=".7" /></linearGradient>
        {/* The water gets murky with depth, so he fades out as he sinks. */}
        <linearGradient id={id("depthg")} gradientUnits="userSpaceOnUse" x1="0" y1={BAM_WL} x2="0" y2={BAM_WL + 75}><stop offset="0" stopColor="#fff" /><stop offset=".22" stopColor="#fff" stopOpacity=".8" /><stop offset=".6" stopColor="#fff" stopOpacity=".25" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <mask id={id("depth")} maskUnits="userSpaceOnUse" x="-200" y="-300" width="740" height="900">
          <rect x="-200" y="-300" width="740" height={BAM_WL + 300} fill="#fff" />
          <rect x="-200" y={BAM_WL} width="740" height="96" fill={`url(#${id("depthg")})`} />
        </mask>
        <clipPath id={id("top")}><rect x="0" y="0" width="340" height="182" /></clipPath>
        <clipPath id={id("bot")}><rect x="0" y="182" width="340" height="200" /></clipPath>
        <linearGradient id={id("tie")} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2E2630" /><stop offset=".55" stopColor="#1A1418" /><stop offset="1" stopColor="#0E0B0C" /></linearGradient>
        <clipPath id={id("ball")}><circle cx="170" cy="178" r="86" /></clipPath>
      </defs>

      {/* water behind him: a faint pool and the far side of each ripple */}
      <ellipse cx="170" cy={BAM_WL + 2} rx="128" ry="17" fill={`url(#${id("pool")})`} />
      <g ref={(el) => { r.surge.current.back = el; }} fill="none" stroke={WTR} filter={`url(#${id("b05")})`}>
        {Array.from({ length: 6 }, (_, i) => <path key={i} opacity="0" />)}
      </g>
      <g ref={(el) => { r.rings.current = { ...(r.rings.current || {}), back: el }; }} fill="none" stroke={WTR} strokeWidth="1.2" filter={`url(#${id("b05")})`}>
        <path opacity="0" /><path opacity="0" /><path opacity="0" />
      </g>

      <g mask={`url(#${id("depth")})`}>
      <g ref={r.body} opacity={cast && !calm ? 0 : undefined}>
        {/* peg */}
        <g transform="rotate(-8 170 96)">
          {/* Seen nearly side-on, like the float, so the top shows only as a
              gently rounded end rather than an open oval. */}
          <path d="M157 104 V74 Q157 71 160 70.6 Q170 69 180 70.6 Q183 71 183 74 V104 Z" fill={`url(#${id("peg")})`} />
          <path d="M159 72.4 Q170 69.6 181 72.4 Q170 71.1 159 72.4 Z" fill={BAM.orPeg} opacity=".9" />
          <path d="M161 72 Q166 70.8 171 70.7" fill="none" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" opacity=".6" filter={`url(#${id("b05")})`} />
          <rect x="161" y="78" width="4" height="20" rx="2" fill="#fff" opacity=".45" filter={`url(#${id("b05")})`} />
        </g>
        {/* orange lower half */}
        <g clipPath={`url(#${id("bot")})`}>
          <circle cx="170" cy="178" r="86" fill={`url(#${id("or")})`} />
          <g clipPath={`url(#${id("ball")})`}>
            <ellipse cx="170" cy="192" rx="92" ry="7" fill={BAM.orLo} opacity=".55" filter={`url(#${id("b3")})`} />
            <path d="M104 236 Q170 276 236 236" fill="none" stroke={BAM.orLip} strokeWidth="5" opacity=".35" filter={`url(#${id("b3")})`} />
          </g>
        </g>
        {/* white upper half */}
        <g clipPath={`url(#${id("top")})`}>
          <circle cx="170" cy="178" r="86" fill={`url(#${id("white")})`} />
          <g clipPath={`url(#${id("ball")})`}><ellipse cx="170" cy="180" rx="86" ry="10" fill={BAM.orMid} opacity=".10" filter={`url(#${id("b6")})`} /></g>
        </g>
        {/* lip at the seam */}
        <path d="M80 177 Q170 183 260 177 A4.5 5 0 0 1 260 187 Q170 193 80 187 A4.5 5 0 0 1 80 177Z" fill={`url(#${id("flange")})`} />
        <path d="M82 177.5 Q170 183.5 258 177.5" fill="none" stroke={BAM.orLip} strokeWidth="2.2" strokeLinecap="round" opacity=".9" filter={`url(#${id("b05")})`} />
        {/* glossy highlights */}
        <path d="M110 140 C112 120 126 106 146 100 C150 99 152 103 149 106 C134 114 124 126 120 142 C118 148 110 147 110 140Z" fill="#fff" opacity=".95" filter={`url(#${id("b1")})`} />
        <ellipse cx="126" cy="206" rx="9" ry="4" fill="#fff" opacity=".7" transform="rotate(-28 126 206)" filter={`url(#${id("b05")})`} />

        {tie && (
          // A dark tie knotted just under the seam, with the points of a
          // white collar either side. Drawn before the water tint so it
          // goes murky like the rest of him when he dips.
          <g>
            <path d="M163 191 L151 187.5 L158.5 200 Z" fill="#FBF7EE" />
            <path d="M177 191 L189 187.5 L181.5 200 Z" fill="#FBF7EE" />
            <path d="M163.5 191 H176.5 L173.5 202 H166.5 Z" fill={`url(#${id("tie")})`} />
            <path d="M166.5 202 H173.5 L180.5 233 L170 245 L159.5 233 Z" fill={`url(#${id("tie")})`} />
            <path d="M168 205 L163.5 231" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" opacity=".18" />
            <path d="M166.5 202 H173.5" stroke="#000" strokeWidth="1" opacity=".35" />
          </g>
        )}
        {/* the part below the waterline, seen through the water */}
        <g clipPath={`url(#${id("ball")})`}>
          <rect ref={r.sub} x="40" y={BAM_WL} width="260" height="140" fill={`url(#${id("subg")})`} />
        </g>

        {/* role props */}
        {role === "doctor" && (
          <g>
            <g clipPath={`url(#${id("ball")})`}>
              <path d="M70 104 Q170 128 270 104 L270 116 Q170 140 70 116Z" fill={BAM.plum} />
              <path d="M70 104 Q170 128 270 104 L270 107 Q170 131 70 107Z" fill="#fff" opacity=".18" />
            </g>
            <circle cx="170" cy="114" r="15" fill={`url(#${id("brass")})`} />
            <circle cx="170" cy="114" r="11.5" fill={`url(#${id("mirror")})`} />
            <circle cx="170" cy="114" r="3" fill={BAM.ink} opacity=".55" />
            <ellipse cx="165" cy="108" rx="4" ry="2.2" fill="#fff" opacity=".9" transform="rotate(-30 165 108)" />
          </g>
        )}
        {role === "agent" && (
          // A "Hello, my name is" sticker, stuck on a little crooked. It sits
          // on the curve of the float, so it's squeezed slightly sideways.
          <g transform="translate(219 203) rotate(-7) scale(0.9 1) translate(-24 -17)">
            <rect x="1" y="1.6" width="48" height="34" rx="3" fill={BAM.ink} opacity=".25" filter={`url(#${id("b05")})`} />
            <rect x="0" y="0" width="48" height="34" rx="3" fill="#FBF7EE" />
            <path d="M0 3 A3 3 0 0 1 3 0 H45 A3 3 0 0 1 48 3 V10 H0 Z" fill={BAM.ink} />
            <text x="24" y="7.3" textAnchor="middle" fontFamily="'Space Grotesk', Arial, sans-serif" fontWeight="700" fontSize="5.4" letterSpacing="1.1" fill="#FBF7EE">HELLO</text>
            <text x="24" y="28.6" textAnchor="middle" fontFamily="'Fraunces', Georgia, serif" fontStyle="italic" fontWeight="600" fontSize="16.5" fill={BAM.ink}>Bob</text>
            <path d="M3 13 Q12 11.6 22 12.2" fill="none" stroke="#fff" strokeWidth="1" strokeLinecap="round" opacity=".7" />
          </g>
        )}
        {/* face */}
        <g transform={`translate(0 ${faceY})`}>
          <g ref={r.eyes}><BAMEyes m={expr} y={138} /></g>
          <BAMMouth m={expr} y={163} />
          {glasses && (
            // Black-rimmed glasses: two soft-cornered frames, a bridge, and
            // arms running back along the dome. The eyes move behind them.
            <g fill="none" stroke={BAM.ink} strokeLinecap="round">
              <path d="M129 135 Q121 134.5 115 137" strokeWidth="3.4" />
              <path d="M211 135 Q219 134.5 225 137" strokeWidth="3.4" />
              {[148, 192].map((x) => (
                <g key={x}>
                  <rect x={x - 19} y="123" width="38" height="32" rx="10" fill="#fff" fillOpacity=".1" strokeWidth="4.4" />
                  <path d={`M${x - 12} ${130} L${x - 5} ${126}`} stroke="#fff" strokeWidth="1.6" opacity=".55" />
                </g>
              ))}
              <path d="M167 134 Q170 131 173 134" strokeWidth="3.6" />
            </g>
          )}
        </g>

        {accessory && bamAccessory(accessory)}
        <g ref={r.zzz} opacity="0" fontFamily="'Fraunces', Georgia, serif" fontStyle="italic" fill={BAM.plum}>
          <text x="244" y="104" fontSize="24">z</text>
          <text x="262" y="84" fontSize="18">z</text>
          <text x="276" y="68" fontSize="13">z</text>
        </g>
      </g>
      </g>
      <g ref={r.bub} fill="#fff" fillOpacity=".35" stroke={BAM.foam} strokeWidth="1">
        {[2.6, 1.8, 3.2, 1.5, 2.2].map((rr, i) => <circle key={i} r={rr} opacity="0" />)}
      </g>
      {/* water in front: the line where he meets it, near side of the ripples, splashes */}
      <g ref={r.men} fill="none" strokeLinecap="round">
        <path stroke={WTR} strokeWidth="2.6" opacity=".35" transform="translate(0 1.8)" filter={`url(#${id("b05")})`} d="" />
        <path stroke="#fff" strokeWidth="1.3" opacity=".7" filter={`url(#${id("b05")})`} d="" />
      </g>
      <g ref={(el) => { r.surge.current.front = el; }} fill="none" stroke={WTR} filter={`url(#${id("b05")})`}>
        {Array.from({ length: 6 }, (_, i) => <path key={i} opacity="0" />)}
      </g>
      <g ref={(el) => { r.rings.current = { ...(r.rings.current || {}), front: el }; }} fill="none" stroke={WTR} strokeWidth="1.3" filter={`url(#${id("b05")})`}>
        <path opacity="0" /><path opacity="0" /><path opacity="0" />
      </g>
      <g ref={r.splash} opacity="0">
        <path fill={`url(#${id("sheet")})`} filter={`url(#${id("b05")})`} />
        <ellipse fill="none" stroke={WTR} strokeWidth="1.3" filter={`url(#${id("b05")})`} />
        <ellipse fill="none" stroke={WTR} strokeWidth="1" filter={`url(#${id("b05")})`} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <ellipse key={i} fill={`url(#${id("drop")})`} opacity="0" />)}
      </g>
      <g ref={r.fling}>
        {Array.from({ length: 22 }, (_, i) => <ellipse key={i} fill={`url(#${id("drop")})`} opacity="0" />)}
      </g>
      {[r.bigL, r.bigR].map((ref, j) => (
        <g key={j} ref={ref} opacity="0">
          <path fill={`url(#${id("sheet")})`} filter={`url(#${id("b05")})`} />
          <ellipse fill="none" stroke={WTR} strokeWidth="1.5" filter={`url(#${id("b05")})`} />
          <ellipse fill="none" stroke={WTR} strokeWidth="1.2" filter={`url(#${id("b05")})`} />
          {Array.from({ length: 24 }, (_, i) => <ellipse key={i} fill={`url(#${id("drop")})`} opacity="0" />)}
        </g>
      ))}
    </svg>
  );
}

Object.assign(window, { BAMascot, BA_MASCOT_EXPRESSIONS, BA_MASCOT_ROLES, BA_MASCOT_ACTIONS });
