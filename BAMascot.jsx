/* global React */
/* Bodie — the Brand Agent mascot.
   A friendly astronaut. Off duty, he goes fishing (role="angler"). Every pixel is SVG; no images.

   <BAMascot
     size={280}                 // rendered width in px (height matches)
     expression="neutral"       // see BA_MASCOT_EXPRESSIONS
     outfit="bucket"            // see BA_MASCOT_OUTFITS
     action="hop" actionKey={n} // fire a motion; bump actionKey to replay it
     interactive                // eyes follow the pointer; click to hop
     still                      // no idle motion (specimen grids, reduced motion)
   />

   Motion runs on a small spring integrator driven by requestAnimationFrame.
   Per-frame updates write SVG attributes through refs, so React only
   re-renders when the expression or outfit changes.

   Character geometry (viewBox 0 0 340 340):
     helmet   superellipse, centre (160,132), a 80, b 66, n 3.2
     visor    x 100–220, y 104–166
     neck     pivot (160,196) for head tilt / nod
     shoulders back (120,214) · rod arm (200,214)
     feet     y 306, shadow y 320
*/

const BA_MASCOT_EXPRESSIONS = ["neutral", "happy", "wink", "surprised", "thinking", "focused", "love", "starstruck", "sleepy"];
const BA_MASCOT_OUTFITS = [
  { id: "bucket",   label: "Bucket hat" },
  { id: "skipper",  label: "Skipper cap" },
  { id: "beanie",   label: "Beanie" },
  { id: "headlamp", label: "Headlamp" },
  { id: "doctor",   label: "Head mirror" },
  { id: "none",     label: "Helmet only" },
];
const BA_MASCOT_ACTIONS = ["hop", "cast", "reel", "wave", "nod", "think", "write", "sleep"];
/* Costume presets: headwear + bodywear + what's in his hand. */
const BA_MASCOT_ROLES = {
  astronaut: { label: "Astronaut",    outfit: "none",   wear: "patch",        prop: "none" },
  angler: { label: "Angler",          outfit: "bucket", wear: "vest",        prop: "rod" },
  doctor: { label: "Dr. Bodie",       outfit: "doctor", wear: "stethoscope", prop: "clipboard" },
  agent:  { label: "Brand agent",     outfit: "none",   wear: "tie",         prop: "clipboard" },
};

const BAM = {
  ink: "#14100C", inkGlass: "#1E1813", chalk: "#FBF7EE", chalkShade: "#E7DCC3", chalkEdge: "#CDBF9F",
  clay: "#C44A2A", clay300: "#E8896A", clay700: "#7A2810",
  forest: "#2E4626", forestLt: "#45633A", brass: "#C8962B", brassLt: "#E6BA55", plum: "#5E2638",
  eye: "#FFF1CF",
};

/* Superellipse path: |x/a|^n + |y/b|^n = 1 */
function bamSuperellipse(cx, cy, a, b, n, steps = 96) {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const c = Math.cos(t), s = Math.sin(t);
    const x = cx + a * Math.sign(c) * Math.pow(Math.abs(c), 2 / n);
    const y = cy + b * Math.sign(s) * Math.pow(Math.abs(s), 2 / n);
    d += (i === 0 ? "M" : "L") + x.toFixed(2) + " " + y.toFixed(2);
  }
  return d + "Z";
}
const BAM_HELMET = bamSuperellipse(160, 132, 80, 66, 3.2);

function bamStar(cx, cy, R, r) {
  let d = "";
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? R : r;
    const t = -Math.PI / 2 + (i * Math.PI) / 5;
    d += (i === 0 ? "M" : "L") + (cx + rad * Math.cos(t)).toFixed(2) + " " + (cy + rad * Math.sin(t)).toFixed(2);
  }
  return d + "Z";
}
function bamHeart(cx, cy, s) {
  return `M${cx} ${cy + 7 * s} C${cx - 13 * s} ${cy - 2 * s} ${cx - 7 * s} ${cy - 12 * s} ${cx} ${cy - 5 * s} C${cx + 7 * s} ${cy - 12 * s} ${cx + 13 * s} ${cy - 2 * s} ${cx} ${cy + 7 * s}Z`;
}

/* ── Eyes ─────────────────────────────────────────────────────────── */
function BAMEyes({ expression, glow }) {
  const L = 140, R = 180, Y = 135;
  const stroke = { fill: "none", stroke: BAM.eye, strokeWidth: 6, strokeLinecap: "round", strokeLinejoin: "round" };
  const pill = (x, h = 24, dy = 0) => <rect x={x - 7} y={Y - h / 2 + dy} width={14} height={h} rx={7} fill={BAM.eye} />;
  const arc = (x) => <path d={`M${x - 10} ${Y + 4} Q${x} ${Y - 10} ${x + 10} ${Y + 4}`} {...stroke} />;
  let eyes;
  switch (expression) {
    case "happy":     eyes = <>{arc(L)}{arc(R)}</>; break;
    case "wink":      eyes = <>{pill(L)}{arc(R)}</>; break;
    case "surprised": eyes = <><circle cx={L} cy={Y} r={10} fill="none" stroke={BAM.eye} strokeWidth={5} /><circle cx={R} cy={Y} r={10} fill="none" stroke={BAM.eye} strokeWidth={5} /></>; break;
    case "thinking":  eyes = <>{pill(L + 4, 18, -6)}{pill(R + 4, 18, -6)}<circle cx={203} cy={152} r={2.2} fill={BAM.eye} opacity="0.7" /><circle cx={210} cy={148} r={1.6} fill={BAM.eye} opacity="0.5" /></>; break;
    case "focused":   eyes = <>{pill(L, 11, 3)}{pill(R, 11, 3)}<path d={`M${L - 10} ${Y - 9} L${L + 8} ${Y - 5}`} {...stroke} strokeWidth={4} /><path d={`M${R + 10} ${Y - 9} L${R - 8} ${Y - 5}`} {...stroke} strokeWidth={4} /></>; break;
    case "love":      eyes = <><path d={bamHeart(L, Y, 1.05)} fill={BAM.clay300} /><path d={bamHeart(R, Y, 1.05)} fill={BAM.clay300} /></>; break;
    case "starstruck":eyes = <><path d={bamStar(L, Y, 12, 5)} fill={BAM.brassLt} /><path d={bamStar(R, Y, 12, 5)} fill={BAM.brassLt} /></>; break;
    case "sleepy":    eyes = <><path d={`M${L - 10} ${Y + 1} Q${L} ${Y + 8} ${L + 10} ${Y + 1}`} {...stroke} /><path d={`M${R - 10} ${Y + 1} Q${R} ${Y + 8} ${R + 10} ${Y + 1}`} {...stroke} /></>; break;
    default:          eyes = <>{pill(L)}{pill(R)}</>;
  }
  return <g filter={`url(#${glow})`}>{eyes}</g>;
}

/* ── Outfits ──────────────────────────────────────────────────────── */
function BAMOutfit({ outfit, ids }) {
  if (outfit === "bucket") return (
    <g>
      <path d="M106 84 C108 60 118 44 160 44 C202 44 212 60 214 84 Z" fill={BAM.forestLt} />
      <path d="M118 52 C130 47 144 46 160 46" fill="none" stroke="#5C7B4F" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <rect x="107" y="68" width="106" height="11" rx="2" fill={BAM.clay} />
      <ellipse cx="160" cy="86" rx="86" ry="13" fill={BAM.forest} />
      <ellipse cx="160" cy="83" rx="70" ry="7" fill={BAM.forestLt} opacity="0.55" />
      {/* a fly lure hooked into the band */}
      <g transform="translate(192 70)">
        <path d="M0 0 C6 -10 16 -12 20 -6 C14 -6 8 -3 0 0Z" fill={BAM.brassLt} />
        <path d="M0 0 C8 -4 15 0 18 5 C11 4 6 3 0 0Z" fill={BAM.clay300} />
        <circle cx="0" cy="0" r="2.6" fill={BAM.ink} />
        <path d="M-1 1 C-3 7 2 10 5 7" fill="none" stroke={BAM.brass} strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </g>
  );
  if (outfit === "skipper") return (
    <g>
      <path d="M98 72 C100 50 128 42 160 42 C192 42 220 50 222 72 Z" fill={BAM.chalk} stroke={BAM.chalkEdge} strokeWidth="2" />
      <rect x="102" y="66" width="116" height="18" rx="6" fill={BAM.ink} />
      <path d="M116 84 C130 98 190 98 204 84 Z" fill={BAM.ink} />
      <path d="M124 86 C140 92 180 92 196 86" fill="none" stroke="#3A322A" strokeWidth="2" />
      <circle cx="160" cy="75" r="7" fill={BAM.brass} />
      <path d={bamStar(160, 75, 4.6, 2)} fill={BAM.ink} />
      <path d="M108 70 L126 70 M194 70 L212 70" stroke={BAM.brass} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
  if (outfit === "beanie") return (
    <g>
      <path d="M94 90 C94 52 122 34 160 34 C198 34 226 52 226 90 Z" fill={BAM.clay} />
      {[118, 139, 160, 181, 202].map((x) => <path key={x} d={`M${x} 44 C${x + (x - 160) * 0.12} 60 ${x + (x - 160) * 0.12} 74 ${x} 84`} stroke={BAM.clay700} strokeWidth="2" fill="none" opacity="0.35" />)}
      <rect x="90" y="80" width="140" height="18" rx="8" fill={BAM.clay700} />
      {Array.from({ length: 13 }).map((_, i) => <line key={i} x1={98 + i * 10} y1="83" x2={98 + i * 10} y2="95" stroke={BAM.clay} strokeWidth="3" strokeLinecap="round" opacity="0.6" />)}
    </g>
  );
  if (outfit === "doctor") return (
    <g>
      <path d="M82 104 C98 70 222 70 238 104" fill="none" stroke={BAM.ink} strokeWidth="7" strokeLinecap="round" />
      <line x1="178" y1="80" x2="186" y2="72" stroke={BAM.ink} strokeWidth="4" strokeLinecap="round" />
      <circle cx="194" cy="64" r="17" fill={BAM.brass} />
      <circle cx="194" cy="64" r="13" fill={`url(#${ids.beam})`} stroke={BAM.brassLt} strokeWidth="2" />
      <circle cx="194" cy="64" r="3.2" fill={BAM.ink} />
      <path d="M185 56 C188 53 192 52 196 52" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
    </g>
  );
  if (outfit === "headlamp") return (
    <g>
      <path d="M82 112 C100 78 220 78 238 112" fill="none" stroke={BAM.ink} strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="160" cy="82" rx="34" ry="18" fill={`url(#${ids.beam})`} />
      <rect x="144" y="72" width="32" height="20" rx="7" fill={BAM.brass} />
      <circle cx="160" cy="82" r="7" fill={BAM.eye} />
      <circle cx="160" cy="82" r="3.5" fill="#FFFFFF" />
    </g>
  );
  return null;
}

/* ── Bodywear (drawn over the torso) ─────────────────────────────── */
function BAMWear({ wear }) {
  if (wear === "vest") return (
    <g>
      <path d="M118 210 C118 196 128 190 146 190 L146 280 C130 280 118 272 118 258Z" fill={BAM.forest} />
      <path d="M202 210 C202 196 192 190 174 190 L174 280 C190 280 202 272 202 258Z" fill={BAM.forest} />
      <rect x="123" y="236" width="20" height="20" rx="3" fill={BAM.forestLt} />
      <rect x="123" y="236" width="20" height="7" rx="2" fill="#567a49" />
      <circle cx="133" cy="242" r="2" fill={BAM.brass} />
      <rect x="177" y="236" width="20" height="20" rx="3" fill={BAM.forestLt} />
      <rect x="177" y="236" width="20" height="7" rx="2" fill="#567a49" />
      <circle cx="187" cy="242" r="2" fill={BAM.brass} />
      <g transform="translate(130 214) rotate(-20)">
        <path d="M0 0 C5 -9 14 -10 17 -5 C12 -5 7 -2 0 0Z" fill={BAM.clay300} />
        <path d="M0 0 C7 -3 13 1 15 5 C9 4 5 3 0 0Z" fill={BAM.brassLt} />
        <circle r="2.2" fill={BAM.ink} />
      </g>
    </g>
  );
  if (wear === "stethoscope") return (
    <g fill="none" strokeLinecap="round">
      <path d="M128 200 C122 222 128 240 144 246" stroke={BAM.ink} strokeWidth="4" />
      <path d="M192 200 C198 222 192 240 176 246" stroke={BAM.ink} strokeWidth="4" />
      <path d="M144 246 C152 250 168 250 176 246" stroke={BAM.ink} strokeWidth="4" />
      <path d="M176 246 C186 254 188 262 182 266" stroke={BAM.ink} strokeWidth="4" />
      <circle cx="180" cy="266" r="7" fill={BAM.brass} stroke={BAM.ink} strokeWidth="2" />
      <circle cx="180" cy="266" r="3" fill={BAM.brassLt} />
      <rect x="124" y="222" width="18" height="22" rx="3" fill={BAM.chalkShade} stroke={BAM.chalkEdge} strokeWidth="1.5" />
      <line x1="129" y1="219" x2="129" y2="230" stroke={BAM.clay} strokeWidth="3" />
      <line x1="135" y1="219" x2="135" y2="230" stroke={BAM.ink} strokeWidth="3" />
    </g>
  );
  if (wear === "patch") return (
    <g>
      <circle cx="133" cy="226" r="11" fill={BAM.clay} stroke={BAM.clay700} strokeWidth="1.5" />
      <path d="M124 230 C128 224 138 224 142 230" fill="none" stroke={BAM.chalk} strokeWidth="1.5" opacity="0.7" />
      <path d={bamStar(133, 224, 5, 2.2)} fill={BAM.brassLt} />
    </g>
  );
  if (wear === "tie") return (
    <g>
      <path d="M150 200 L160 210 L170 200 L166 196 L154 196Z" fill={BAM.chalkShade} stroke={BAM.chalkEdge} strokeWidth="1.5" />
      <path d="M155 204 L165 204 L163 212 L157 212Z" fill={BAM.clay700} />
      <path d="M157 212 L163 212 L168 248 L160 258 L152 248Z" fill={BAM.clay} />
      <path d="M158.5 220 L164 238" stroke={BAM.clay300} strokeWidth="2" opacity="0.6" />
      <rect x="124" y="222" width="17" height="6" rx="1.5" fill={BAM.ink} />
      <rect x="126" y="223.5" width="6" height="3" rx="1" fill={BAM.brassLt} />
    </g>
  );
  return null;
}

/* ── Spring engine ────────────────────────────────────────────────── */
const BAM_REST = { y: 0, sx: 1, sy: 1, head: 0, arm: 0, wave: 0, line: 104, ant: 0, blink: 1, lx: 0, ly: 0, catch: 0, z: 0 };
const BAM_TIMELINES = {
  hop: [
    { at: 0,   t: { sy: 0.84, sx: 1.12 }, k: 400 },
    { at: 110, t: { y: -64, sy: 1.12, sx: 0.9, ant: -10 }, k: 260 },
    { at: 360, t: { y: 0, sy: 1, sx: 1, ant: 8 }, k: 220 },
    { at: 540, t: { sy: 0.86, sx: 1.1, ant: 0 }, k: 500 },
    { at: 640, t: { sy: 1, sx: 1 }, k: 260 },
  ],
  cast: [
    { at: 0,    t: { arm: -38, line: 40, head: -4 }, expr: "focused", k: 140 },
    { at: 520,  t: { arm: 22, line: 170, head: 3 }, k: 420 },
    { at: 860,  t: { arm: 0, head: 0 }, k: 120 },
    { at: 1100, expr: "happy" },
    { at: 2200, t: { line: 104 }, expr: null, k: 60 },
  ],
  reel: [
    { at: 0,    t: { line: 26, arm: -10 }, expr: "focused", k: 30 },
    { at: 1300, t: { catch: 1, sy: 0.92, sx: 1.06 }, expr: "starstruck", k: 260 },
    { at: 1450, t: { sy: 1, sx: 1 }, k: 260 },
    { at: 2600, t: { line: 104, arm: 0, catch: 0 }, expr: null, k: 50 },
  ],
  wave: [
    { at: 0,   t: { wave: 128, head: 4 }, expr: "happy", k: 220 },
    { at: 260, t: { wave: 104 }, k: 300 },
    { at: 460, t: { wave: 132 }, k: 300 },
    { at: 660, t: { wave: 104 }, k: 300 },
    { at: 860, t: { wave: 128 }, k: 300 },
    { at: 1100,t: { wave: 0, head: 0 }, k: 160 },
    { at: 1600, expr: null },
  ],
  nod: [
    { at: 0,   t: { head: 9 }, expr: "happy", k: 320 },
    { at: 200, t: { head: -3 }, k: 320 },
    { at: 400, t: { head: 9 }, k: 320 },
    { at: 600, t: { head: 0 }, k: 200 },
    { at: 1200, expr: null },
  ],
  think: [
    { at: 0,    t: { head: -7, wave: 70 }, expr: "thinking", k: 120 },
    { at: 1600, t: { head: 0, wave: 0 }, expr: null, k: 120 },
  ],
  write: [
    { at: 0,   t: { arm: -6, head: 5 }, expr: "focused", k: 260 },
    { at: 140, t: { arm: -2 }, k: 500 }, { at: 260, t: { arm: -7 }, k: 500 },
    { at: 380, t: { arm: -2 }, k: 500 }, { at: 500, t: { arm: -7 }, k: 500 },
    { at: 620, t: { arm: -2 }, k: 500 },
    { at: 760, t: { arm: 0, head: 0 }, expr: null, k: 200 },
  ],
  sleep: [
    { at: 0, t: { head: 9, arm: 6, z: 1 }, expr: "sleepy", hold: true, k: 40 },
  ],
};

function bamRotate(px, py, cx, cy, deg) {
  const r = (deg * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
  return [cx + (px - cx) * c - (py - cy) * s, cy + (px - cx) * s + (py - cy) * c];
}

function BAMascot({ size = 280, expression = "neutral", role, outfit: outfitProp, wear: wearProp, prop: propProp, action, actionKey = 0, interactive = false, still = false, onAction, style, title = "Bodie, the Brand Agent mascot" }) {
  const preset = BA_MASCOT_ROLES[role] || BA_MASCOT_ROLES.astronaut;
  const outfit = outfitProp || preset.outfit, wear = wearProp || preset.wear, prop = propProp || preset.prop;
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const ids = { helmet: `h${uid}`, visor: `v${uid}`, glow: `g${uid}`, suit: `s${uid}`, shine: `sh${uid}`, beam: `b${uid}`, starGlow: `sg${uid}` };
  const [exprOverride, setExprOverride] = React.useState(null);
  const svgRef = React.useRef(null);
  const r = { root: React.useRef(), head: React.useRef(), eyes: React.useRef(), arm: React.useRef(), back: React.useRef(), ant: React.useRef(), line: React.useRef(), star: React.useRef(), shadow: React.useRef(), zzz: React.useRef(), sparkle: React.useRef() };
  const sim = React.useRef(null);
  if (!sim.current) {
    sim.current = { s: {}, timers: [], holding: false, lookT: { lx: 0, ly: 0 } };
    for (const k in BAM_REST) sim.current.s[k] = { x: BAM_REST[k], v: 0, t: BAM_REST[k], k: 180 };
  }

  const reduced = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const calm = still || reduced;

  const play = React.useCallback((name) => {
    const S = sim.current;
    S.timers.forEach(clearTimeout);
    S.timers = [];
    // Waking up from a nap: reset everything first.
    for (const k in BAM_REST) if (k !== "lx" && k !== "ly") { S.s[k].t = BAM_REST[k]; S.s[k].k = 160; }
    S.holding = false;
    setExprOverride(null);
    const tl = BAM_TIMELINES[name];
    if (!tl) return;
    tl.forEach((step) => {
      S.timers.push(setTimeout(() => {
        if (step.t) for (const k in step.t) { S.s[k].t = step.t[k]; S.s[k].k = step.k || 180; }
        if ("expr" in step) setExprOverride(step.expr);
        if (step.hold) S.holding = true;
      }, step.at));
    });
    if (calm) { // jump straight to each step's end state, no springs
      tl.forEach((step) => { if (step.t) for (const k in step.t) S.s[k].x = step.t[k]; });
    }
    onAction && onAction(name);
  }, [calm, onAction]);

  React.useEffect(() => { if (action && actionKey) play(action); }, [actionKey]); // eslint-disable-line
  React.useEffect(() => () => sim.current.timers.forEach(clearTimeout), []);

  // Pointer tracking (eyes + slight head tilt)
  React.useEffect(() => {
    if (!interactive || calm) return;
    const onMove = (e) => {
      const el = svgRef.current; if (!el) return;
      const b = el.getBoundingClientRect();
      const dx = (e.clientX - (b.left + b.width * 0.47)) / Math.max(240, b.width);
      const dy = (e.clientY - (b.top + b.height * 0.4)) / Math.max(240, b.height);
      sim.current.lookT = { lx: Math.max(-1, Math.min(1, dx)) * 7, ly: Math.max(-1, Math.min(1, dy)) * 5 };
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [interactive, calm]);

  // Animation loop
  React.useEffect(() => {
    let raf, last = performance.now(), nextBlink = last + 2500;
    const S = sim.current.s;
    const frame = (now) => {
      const dt = Math.min(0.033, (now - last) / 1000); last = now;
      const time = now / 1000;
      const sleeping = sim.current.holding;
      if (!calm) {
        if (!sleeping) { S.lx.t = sim.current.lookT.lx; S.ly.t = sim.current.lookT.ly; } else { S.lx.t = 0; S.ly.t = 3; }
        if (now > nextBlink && !sleeping) { S.blink.t = 0.08; S.blink.k = 900; setTimeout(() => { S.blink.t = 1; }, 110); nextBlink = now + 2600 + Math.random() * 3200; }
        // Semi-implicit Euler, sub-stepped for stiff springs.
        const steps = 3, h = dt / steps;
        for (let i = 0; i < steps; i++) for (const key in S) {
          const sp = S[key];
          const damp = 2 * Math.sqrt(sp.k) * 0.42; // under-damped for a little bounce
          sp.v += ((sp.t - sp.x) * sp.k - sp.v * damp) * h;
          sp.x += sp.v * h;
        }
      }
      const v = (k) => S[k].x;
      const bob = calm ? 0 : Math.sin(time * (sleeping ? 1.1 : 1.8)) * (sleeping ? 2 : 4);
      const sway = calm ? 0 : Math.sin(time * 2.3) * 4;
      const y = v("y") + bob;
      r.root.current && r.root.current.setAttribute("transform", `translate(0 ${y.toFixed(2)}) translate(160 306) scale(${v("sx").toFixed(3)} ${v("sy").toFixed(3)}) translate(-160 -306)`);
      const lift = Math.max(0, -y);
      r.shadow.current && r.shadow.current.setAttribute("transform", `translate(160 322) scale(${(1 - lift / 160).toFixed(3)} 1)`);
      r.shadow.current && r.shadow.current.setAttribute("opacity", (0.22 - lift / 500).toFixed(3));
      r.head.current && r.head.current.setAttribute("transform", `rotate(${(v("head") + v("lx") * 0.35).toFixed(2)} 160 196)`);
      r.eyes.current && r.eyes.current.setAttribute("transform", `translate(${v("lx").toFixed(2)} ${v("ly").toFixed(2)}) translate(0 135) scale(1 ${Math.max(0.05, v("blink")).toFixed(3)}) translate(0 -135)`);
      r.arm.current && r.arm.current.setAttribute("transform", `rotate(${v("arm").toFixed(2)} 200 214)`);
      r.back.current && r.back.current.setAttribute("transform", `rotate(${v("wave").toFixed(2)} 120 214)`);
      r.ant.current && r.ant.current.setAttribute("transform", `rotate(${(v("ant") + sway * 0.8).toFixed(2)} 160 66)`);
      // Fishing line hangs from the rod tip.
      const [tx, ty] = bamRotate(302, 92, 200, 214, v("arm"));
      const len = Math.max(14, v("line"));
      const ex = tx + sway * 1.2, ey = ty + len;
      r.line.current && r.line.current.setAttribute("d", `M${tx.toFixed(1)} ${ty.toFixed(1)} Q${(tx + 6 + sway).toFixed(1)} ${(ty + len * 0.55).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`);
      r.star.current && r.star.current.setAttribute("transform", `translate(${ex.toFixed(1)} ${ey.toFixed(1)}) rotate(${(sway * 3 + v("catch") * 20).toFixed(1)}) scale(${(1 + v("catch") * 0.35).toFixed(3)})`);
      r.sparkle.current && r.sparkle.current.setAttribute("opacity", Math.max(0, Math.min(1, v("catch"))).toFixed(2));
      if (r.zzz.current) {
        const z = Math.max(0, Math.min(1, v("z")));
        r.zzz.current.setAttribute("opacity", z.toFixed(2));
        r.zzz.current.setAttribute("transform", `translate(0 ${(-((time * 8) % 10)).toFixed(1)})`);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [calm]);

  const expr = exprOverride || expression;
  const handleClick = interactive ? () => play(sim.current.holding ? "hop" : "hop") : undefined;

  return (
    <svg ref={svgRef} viewBox="0 0 340 340" width={size} height={size} role="img" aria-label={title} onClick={handleClick}
      style={{ display: "block", overflow: "visible", cursor: interactive ? "pointer" : "default", ...style }}>
      <title>{title}</title>
      <defs>
        <linearGradient id={ids.helmet} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.55" stopColor={BAM.chalk} />
          <stop offset="1" stopColor={BAM.chalkShade} />
        </linearGradient>
        <linearGradient id={ids.suit} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={BAM.chalk} />
          <stop offset="1" stopColor={BAM.chalkShade} />
        </linearGradient>
        <linearGradient id={ids.visor} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#2E2620" />
          <stop offset="0.6" stopColor={BAM.inkGlass} />
          <stop offset="1" stopColor="#2A1620" />
        </linearGradient>
        <radialGradient id={ids.shine} cx="0.32" cy="0.22" r="0.6">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={ids.beam}>
          <stop offset="0" stopColor={BAM.brassLt} stopOpacity="0.7" />
          <stop offset="1" stopColor={BAM.brassLt} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={ids.starGlow}>
          <stop offset="0" stopColor={BAM.brassLt} stopOpacity="0.55" />
          <stop offset="1" stopColor={BAM.brassLt} stopOpacity="0" />
        </radialGradient>
        <filter id={ids.glow} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* ground shadow */}
      <g ref={r.shadow} transform="translate(160 322)" opacity="0.22">
        <ellipse cx="0" cy="0" rx="70" ry="8" fill={BAM.ink} />
      </g>

      <g ref={r.root}>
        {/* fishing line + the catch of the day */}
        <g style={{ display: prop === "rod" ? undefined : "none" }}>
        <path ref={r.line} d="M302 92 Q308 150 302 196" fill="none" stroke={BAM.chalkEdge} strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
        <g ref={r.star} transform="translate(302 196)">
          <circle r="22" fill={`url(#${ids.starGlow})`} />
          <path d="M0 -2 C0 6 -6 8 -8 3" fill="none" stroke={BAM.brass} strokeWidth="1.8" strokeLinecap="round" />
          <path d={bamStar(0, 13, 12, 5.4)} fill={BAM.brassLt} stroke={BAM.brass} strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="-3" cy="12" r="1.3" fill={BAM.ink} /><circle cx="3" cy="12" r="1.3" fill={BAM.ink} />
          <g ref={r.sparkle} opacity="0">
            {[[-20, -4], [18, 2], [-12, 28], [14, 26]].map(([x, y], i) => (
              <path key={i} d={`M${x} ${y - 5} L${x + 1.4} ${y - 1.4} L${x + 5} ${y} L${x + 1.4} ${y + 1.4} L${x} ${y + 5} L${x - 1.4} ${y + 1.4} L${x - 5} ${y} L${x - 1.4} ${y - 1.4}Z`} fill={BAM.brassLt} />
            ))}
          </g>
        </g>
        </g>

        {/* back arm (waves) */}
        <g ref={r.back}>
          <path d="M120 214 L104 262" stroke={BAM.chalkEdge} strokeWidth="25" strokeLinecap="round" />
          <path d="M120 214 L104 262" stroke={`url(#${ids.suit})`} strokeWidth="21" strokeLinecap="round" />
          <rect x="92" y="254" width="22" height="7" rx="3" fill={BAM.clay} transform="rotate(18 103 257)" />
          <circle cx="101" cy="270" r="12" fill={BAM.chalk} stroke={BAM.chalkEdge} strokeWidth="2" />
        </g>

        {/* boots */}
        <rect x="126" y="272" width="28" height="36" rx="12" fill={`url(#${ids.suit})`} stroke={BAM.chalkEdge} strokeWidth="2" />
        <rect x="166" y="272" width="28" height="36" rx="12" fill={`url(#${ids.suit})`} stroke={BAM.chalkEdge} strokeWidth="2" />
        <path d="M127 299 H153 V302 a6 6 0 0 1 -6 6 H133 a6 6 0 0 1 -6 -6Z" fill={BAM.clay} />
        <path d="M167 299 H193 V302 a6 6 0 0 1 -6 6 H173 a6 6 0 0 1 -6 -6Z" fill={BAM.clay} />

        {/* torso */}
        <rect x="114" y="186" width="92" height="98" rx="32" fill={`url(#${ids.suit})`} stroke={BAM.chalkEdge} strokeWidth="2" />
        {/* chest panel: three little status lights */}
        <rect x="150" y="214" width="20" height="30" rx="6" fill={BAM.chalkShade} />
        <circle cx="160" cy="221" r="3" fill={BAM.clay} />
        <circle cx="160" cy="229" r="3" fill={BAM.brass} />
        <circle cx="160" cy="237" r="3" fill={BAM.forestLt} />
        <BAMWear wear={wear} />
        <rect x="116" y="266" width="88" height="9" rx="4" fill={BAM.ink} />
        <rect x="153" y="264" width="14" height="13" rx="3" fill="none" stroke={BAM.brass} strokeWidth="2.5" />

        {/* head (tilts / nods) */}
        <g ref={r.head}>
          <ellipse cx="160" cy="198" rx="46" ry="11" fill={BAM.chalkShade} stroke={BAM.chalkEdge} strokeWidth="2" />
          <circle cx="80" cy="134" r="13" fill={BAM.chalkShade} stroke={BAM.chalkEdge} strokeWidth="2" />
          <circle cx="80" cy="134" r="5" fill={BAM.brass} />
          <circle cx="240" cy="134" r="13" fill={BAM.chalkShade} stroke={BAM.chalkEdge} strokeWidth="2" />
          <circle cx="240" cy="134" r="5" fill={BAM.brass} />
          <path d={BAM_HELMET} fill={`url(#${ids.helmet})`} stroke={BAM.chalkEdge} strokeWidth="2" />
          <ellipse cx="128" cy="86" rx="34" ry="14" fill={`url(#${ids.shine})`} opacity="0.8" />

          {/* visor */}
          <rect x="98" y="102" width="124" height="66" rx="33" fill={BAM.chalkShade} />
          <rect x="100" y="104" width="120" height="62" rx="31" fill={`url(#${ids.visor})`} />
          <ellipse cx="118" cy="154" rx="9" ry="4" fill={BAM.clay300} opacity="0.35" />
          <ellipse cx="202" cy="154" rx="9" ry="4" fill={BAM.clay300} opacity="0.35" />
          <g ref={r.eyes}><BAMEyes expression={expr} glow={ids.glow} /></g>
          <path d="M116 113 C126 108 146 107 170 108" fill="none" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="5" strokeLinecap="round" />
          <path d="M196 112 C204 115 209 120 211 126" fill="none" stroke={BAM.brassLt} strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />

          <BAMOutfit outfit={outfit} ids={ids} />

          {/* antenna with a fishing bobber for a beacon */}
          <g ref={r.ant}>
            <line x1="160" y1="68" x2="160" y2="36" stroke={BAM.chalkEdge} strokeWidth="4" strokeLinecap="round" />
            <circle cx="160" cy="24" r="17" fill={BAM.clay} opacity="0.16" />
            {prop === "rod" ? <>
              <path d="M149 24 A11 11 0 0 1 171 24 Z" fill={BAM.clay} />
              <path d="M149 24 A11 11 0 0 0 171 24 Z" fill={BAM.chalk} stroke={BAM.chalkEdge} strokeWidth="1.2" />
              <rect x="148" y="22.5" width="24" height="3" rx="1.5" fill={BAM.ink} opacity="0.75" />
            </> : <circle cx="160" cy="24" r="10.5" fill={BAM.clay} />}
            <circle cx="155" cy="19" r="2.6" fill="#FFFFFF" opacity="0.7" />
          </g>

          <g ref={r.zzz} opacity="0" fontFamily="'Fraunces', Georgia, serif" fontStyle="italic" fill={BAM.plum}>
            <text x="232" y="70" fontSize="22">z</text>
            <text x="248" y="52" fontSize="16">z</text>
            <text x="260" y="38" fontSize="12">z</text>
          </g>
        </g>

        {/* rod arm (casts / reels) — drawn last so the rod sits in front */}
        <g ref={r.arm}>
          {prop === "rod" && <g>
          <path d="M210 288 L302 92" stroke={BAM.brass} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M276 147 L302 92" stroke={BAM.brassLt} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M210 288 L222 262" stroke={BAM.ink} strokeWidth="7" strokeLinecap="round" />
          <circle cx="302" cy="92" r="2.5" fill={BAM.brassLt} />
          </g>}
          <path d="M200 214 L218 258" stroke={BAM.chalkEdge} strokeWidth="25" strokeLinecap="round" />
          <path d="M200 214 L218 258" stroke={`url(#${ids.suit})`} strokeWidth="21" strokeLinecap="round" />
          <rect x="206" y="248" width="22" height="7" rx="3" fill={BAM.clay} transform="rotate(-22 217 251)" />
          {prop === "rod" && <g>
            <circle cx="232" cy="274" r="8" fill={BAM.brass} />
            <circle cx="232" cy="274" r="3" fill={BAM.ink} />
            <line x1="232" y1="274" x2="240" y2="284" stroke={BAM.ink} strokeWidth="2.5" strokeLinecap="round" />
          </g>}
          {prop === "clipboard" && <g transform="rotate(8 240 250)">
            <rect x="214" y="214" width="50" height="66" rx="4" fill={BAM.brass} stroke={BAM.ink} strokeWidth="2" />
            <rect x="220" y="222" width="38" height="52" rx="1.5" fill={BAM.chalk} />
            <rect x="230" y="208" width="18" height="10" rx="3" fill={BAM.ink} />
            {[232, 240, 248, 256].map((y, i) => <line key={y} x1="225" y1={y} x2={i === 3 ? 242 : 253} y2={y} stroke={BAM.ink} strokeWidth="1.6" opacity="0.45" />)}
            <path d="M225 264 l3 3 l6 -7" fill="none" stroke={BAM.clay} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>}
          <circle cx="221" cy="266" r="12" fill={BAM.chalk} stroke={BAM.chalkEdge} strokeWidth="2" />
        </g>
      </g>
    </svg>
  );
}

Object.assign(window, { BAMascot, BA_MASCOT_EXPRESSIONS, BA_MASCOT_OUTFITS, BA_MASCOT_ACTIONS, BA_MASCOT_ROLES });
