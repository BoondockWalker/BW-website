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
   y 182; peg pivot (170,96); tilt pivot (170,264); shadow at y 292.
*/

const BA_MASCOT_EXPRESSIONS = ["neutral", "happy", "wink", "surprised", "thinking", "sleepy"];
const BA_MASCOT_ROLES = {
  bob:    { label: "Bob" },
  doctor: { label: "Dr. Bob" },
  agent:  { label: "Bob, brand agent" },
  angler: { label: "Bob, off duty" },
};
const BA_MASCOT_ACTIONS = ["bob", "nibble", "nod", "wiggle", "think", "sleep"];

const BAM = {
  ink: "#14100C", chalk: "#F4ECDA", plum: "#5E2638", brass: "#C8962B",
  orHi: "#E8896A", orMid: "#E25E2F", orLo: "#7A2810", orLip: "#F4A882", orPeg: "#F4A882", water: "#9CC3CF",
};

/* Per-expression pose: tilt (deg) and lift (px, negative = up). */
const BAM_POSE = {
  neutral:   { tilt: 0,  lift: 0 },
  happy:     { tilt: -4, lift: -6 },
  wink:      { tilt: 5,  lift: -2 },
  surprised: { tilt: 0,  lift: -10 },
  thinking:  { tilt: 7,  lift: 0 },
  sleepy:    { tilt: -8, lift: 5 },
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
    default:          return <path d={`M${x - 7 * s} ${y} Q${x} ${y + 6 * s} ${x + 7 * s} ${y}`} {...st} />;
  }
}

/* ── Motion ───────────────────────────────────────────────────────── */
const BAM_REST = { y: 0, tilt: 0, sx: 1, sy: 1, blink: 1, lx: 0, ly: 0, z: 0 };
/* Each step sets spring targets (added on top of the expression pose). */
const BAM_TIMELINES = {
  // a fish tugs, he dips, then pops back up
  bob: [
    { at: 0,   t: { y: 14, sy: 0.94, sx: 1.04 }, k: 260 },
    { at: 180, t: { y: -22, sy: 1.05, sx: 0.97 }, k: 200, splash: true },
    { at: 420, t: { y: 0, sy: 1, sx: 1 }, k: 120 },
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

function BAMascot({ size = 200, role = "bob", expression = "neutral", action, actionKey = 0, interactive = false, still = false, style, title = "Bob, the Brand Agent mascot" }) {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (k) => `${k}${uid}`;
  const [exprOverride, setExprOverride] = React.useState(null);
  const svgRef = React.useRef(null);
  const r = { body: React.useRef(), eyes: React.useRef(), shadow: React.useRef(), zzz: React.useRef(), splL: React.useRef(), splR: React.useRef() };
  const sim = React.useRef(null);
  if (!sim.current) {
    sim.current = { s: {}, timers: [], holding: false, look: { lx: 0, ly: 0 } };
    for (const k in BAM_REST) sim.current.s[k] = { x: BAM_REST[k], v: 0, t: BAM_REST[k], k: 180 };
  }

  const reduced = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const calm = still || reduced;
  const expr = exprOverride || expression;
  const pose = BAM_POSE[expr] || BAM_POSE.neutral;
  const poseRef = React.useRef(pose);
  poseRef.current = pose;

  const play = React.useCallback((name) => {
    const S = sim.current;
    S.timers.forEach(clearTimeout);
    S.timers = [];
    const SS = S;
    for (const k in BAM_REST) if (k !== "lx" && k !== "ly" && k !== "blink") { S.s[k].t = BAM_REST[k]; S.s[k].k = 160; }
    S.holding = false;
    setExprOverride(null);
    const tl = BAM_TIMELINES[name];
    if (!tl) return;
    tl.forEach((step) => {
      S.timers.push(setTimeout(() => {
        if (step.t) for (const k in step.t) { S.s[k].t = step.t[k]; S.s[k].k = step.k || 180; }
        if ("expr" in step) setExprOverride(step.expr);
        if (step.hold) S.holding = true;
        if (step.splash) SS.splashNow = true;
      }, calm ? 0 : step.at));
    });
    if (calm) tl.forEach((step) => { if (step.t && step.hold) for (const k in step.t) S.s[k].x = step.t[k]; });
  }, [calm]);

  React.useEffect(() => { if (action && actionKey) play(action); }, [actionKey]); // eslint-disable-line
  React.useEffect(() => () => sim.current.timers.forEach(clearTimeout), []);

  // Eyes follow the pointer a little.
  React.useEffect(() => {
    if (!interactive || calm) return;
    const onMove = (e) => {
      const el = svgRef.current; if (!el) return;
      const b = el.getBoundingClientRect();
      const dx = (e.clientX - (b.left + b.width / 2)) / Math.max(240, b.width);
      const dy = (e.clientY - (b.top + b.height * 0.42)) / Math.max(240, b.height);
      sim.current.look = { lx: Math.max(-1, Math.min(1, dx)) * 6, ly: Math.max(-1, Math.min(1, dy)) * 4 };
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [interactive, calm]);

  // Animation loop
  React.useEffect(() => {
    let raf, last = performance.now(), nextBlink = last + 2400;
    const splash = { side: 0, t0: -1e9, next: last + 1200 + Math.random() * 2000, seed: 0 };
    const S = sim.current.s;
    const frame = (now) => {
      const dt = Math.min(0.033, (now - last) / 1000); last = now;
      const time = now / 1000;
      const sleeping = sim.current.holding;
      const P = poseRef.current;
      if (!calm) {
        const look = sleeping ? { lx: 0, ly: 0 } : sim.current.look;
        if (!sim.current.timers.length || S.lx.t === 0) { S.lx.t = look.lx; S.ly.t = look.ly; }
        const blinkable = !sleeping;
        if (now > nextBlink && blinkable) { S.blink.t = 0.08; S.blink.k = 900; setTimeout(() => { S.blink.t = 1; }, 110); nextBlink = now + 2600 + Math.random() * 3400; }
        const steps = 3, h = dt / steps;
        for (let i = 0; i < steps; i++) for (const key in S) {
          const sp = S[key];
          const damp = 2 * Math.sqrt(sp.k) * 0.45;
          sp.v += ((sp.t - sp.x) * sp.k - sp.v * damp) * h;
          sp.x += sp.v * h;
        }
      }
      const v = (k) => S[k].x;
      // A float is never quite still: a slow swell plus a slight rock.
      const swell = calm ? 0 : Math.sin(time * (sleeping ? 1.0 : 1.7)) * (sleeping ? 2.5 : 4.5) + Math.sin(time * 2.9 + 1.3) * 1.2;
      const rock = calm ? 0 : Math.sin(time * 1.1 + 0.6) * 2.2;
      const y = P.lift + v("y") + swell;
      const tilt = P.tilt + v("tilt") + rock;
      r.body.current && r.body.current.setAttribute("transform",
        `translate(0 ${y.toFixed(2)}) rotate(${tilt.toFixed(2)} 170 264) translate(170 264) scale(${v("sx").toFixed(3)} ${v("sy").toFixed(3)}) translate(-170 -264)`);
      const lift = Math.max(-12, Math.min(16, y));
      r.shadow.current && r.shadow.current.setAttribute("transform", `translate(170 292) scale(${(1 + lift / 90).toFixed(3)} 1)`);
      r.shadow.current && r.shadow.current.setAttribute("opacity", (0.95 + lift / 60).toFixed(3));
      r.eyes.current && r.eyes.current.setAttribute("transform",
        `translate(${v("lx").toFixed(2)} ${v("ly").toFixed(2)}) translate(0 138) scale(1 ${Math.max(0.06, v("blink")).toFixed(3)}) translate(0 -138)`);
      if (r.zzz.current) {
        const z = Math.max(0, Math.min(1, v("z")));
        r.zzz.current.setAttribute("opacity", z.toFixed(2));
        r.zzz.current.setAttribute("transform", `translate(0 ${(-((time * 8) % 10)).toFixed(1)})`);
      }
      // Small random splashes at the waterline, one side at a time.
      const SP = splash;
      if (!calm && !sleeping && now > SP.next) { SP.side = Math.random() < 0.5 ? -1 : 1; SP.t0 = now; SP.next = now + 2200 + Math.random() * 4200; SP.seed = Math.random(); }
      if (sim.current.splashNow) { sim.current.splashNow = false; SP.side = -SP.side || 1; SP.t0 = now; SP.seed = Math.random(); }
      for (const side of [-1, 1]) {
        const el = side < 0 ? r.splL.current : r.splR.current;
        if (!el) continue;
        const p = SP.side === side ? (now - SP.t0) / 820 : 2;
        if (p < 0 || p > 1) { el.setAttribute("opacity", "0"); continue; }
        el.setAttribute("opacity", (1 - p * p).toFixed(3));
        el.setAttribute("transform", `translate(0 ${(y * 0.6).toFixed(2)})`);
        const kids = el.firstElementChild.children; // ripple, then droplets
        kids[0].setAttribute("rx", (12 + p * 30).toFixed(2));
        kids[0].setAttribute("opacity", (0.8 * (1 - p)).toFixed(3));
        for (let i = 1; i < kids.length; i++) {
          const a = (i - 1) / (kids.length - 2 || 1);
          const vx = side * (10 + a * 34 + SP.seed * 10);
          const vy = 78 + (1 - a) * 34 + SP.seed * 12;
          kids[i].setAttribute("cx", (side * 4 + vx * p).toFixed(2));
          kids[i].setAttribute("cy", (-vy * p + 150 * p * p).toFixed(2));
        }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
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
        <radialGradient id={id("sh")} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor={BAM.ink} stopOpacity=".22" /><stop offset="1" stopColor={BAM.ink} stopOpacity="0" /></radialGradient>
        <clipPath id={id("top")}><rect x="0" y="0" width="340" height="182" /></clipPath>
        <clipPath id={id("bot")}><rect x="0" y="182" width="340" height="200" /></clipPath>
        <clipPath id={id("ball")}><circle cx="170" cy="178" r="86" /></clipPath>
      </defs>

      <g ref={r.shadow} transform="translate(170 292)"><ellipse cx="0" cy="0" rx="70" ry="11" fill={`url(#${id("sh")})`} /></g>

      <g ref={r.body}>
        {/* peg */}
        <g transform="rotate(-8 170 96)">
          <rect x="157" y="70" width="26" height="34" rx="4" fill={`url(#${id("peg")})`} />
          <ellipse cx="170" cy="71" rx="13" ry="4.5" fill={BAM.orPeg} />
          <ellipse cx="166" cy="70.5" rx="5" ry="1.6" fill="#fff" opacity=".7" filter={`url(#${id("b05")})`} />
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
          <g>
            <circle cx="226" cy="182" r="7.5" fill={`url(#${id("brass")})`} />
            <circle cx="223.6" cy="179.4" r="2.2" fill="#fff" opacity=".85" />
          </g>
        )}

        {/* face */}
        <g transform={`translate(0 ${faceY})`}>
          <g ref={r.eyes}><BAMEyes m={expr} y={138} /></g>
          <BAMMouth m={expr} y={163} />
        </g>

        <g ref={r.zzz} opacity="0" fontFamily="'Fraunces', Georgia, serif" fontStyle="italic" fill={BAM.plum}>
          <text x="244" y="104" fontSize="24">z</text>
          <text x="262" y="84" fontSize="18">z</text>
          <text x="276" y="68" fontSize="13">z</text>
        </g>
      </g>
      {[["splL", 112], ["splR", 228]].map(([k, x]) => (
        <g key={k} ref={r[k]} opacity="0">
          <g transform={`translate(${x} 246)`}>
            <ellipse cx="0" cy="4" rx="10" ry="3.5" fill="none" stroke={BAM.water} strokeWidth="2.4" />
            <circle cx="0" cy="0" r="5.2" fill={BAM.water} />
            <circle cx="0" cy="0" r="4.2" fill={BAM.water} />
            <circle cx="0" cy="0" r="3.4" fill={BAM.water} />
            <circle cx="0" cy="0" r="2.6" fill={BAM.water} />
          </g>
        </g>
      ))}
    </svg>
  );
}

Object.assign(window, { BAMascot, BA_MASCOT_EXPRESSIONS, BA_MASCOT_ROLES, BA_MASCOT_ACTIONS });
