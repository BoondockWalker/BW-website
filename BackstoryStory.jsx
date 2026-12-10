/* global React, BW */
/* About — "The backstory". One continuous, scroll-driven scene that tells
   where the name comes from: a gear that turns into the sun, a lake and a
   cabin, a heavy boat, the boondocks, a machine that builds itself, the walk
   to the next lake, and the machine folding up to ride in the boat.

   Everything lives in one SVG "world"; scrolling moves a camera through it.
   Constructivist cues: flat geometric planes, one big diagonal word per beat,
   mono labels with leader lines, a halftone sun. Practice colours are not
   used as decoration here (clay is the site accent, sky/forest are scenery). */

const BS_B = [0, 0.14, 0.3, 0.46, 0.64, 0.82, 1];
const BS_BEATS = [
  { word: "Tinker.", text: "Like most good ideas, this one started with someone who [[couldn't stop tinkering]]." },
  { word: "The lake.", text: "He was a retired [[World War II engineer]], and the grandfather of one of our founding partners. When he wasn't in the workshop, he was at his [[summer cabin]], out on the water with his friends." },
  { word: "The boondocks.", text: "The fishing was better on the next lake over. Getting there meant hauling [[a heavy boat]] through a long stretch of overgrown backcountry, the kind people call [[the boondocks]]." },
  { word: "Build.", text: "So he [[built something]] to do the hauling: a steel frame, four wheels, a motor, a set of gears and a way to steer." },
  { word: "Portage.", text: "He and his friends walked the boat through the brush on it, and the contraption earned a name: [[the Boondock Walker]]." },
  { word: "New water.", text: "At the far shore it [[folded up small enough]] to ride along in the boat, ready for the next lake." },
];

const bsClamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const bsSeg = (p, a, b) => bsClamp((p - a) / (b - a));
const bsEase = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const bsLerp = (a, b, t) => a + (b - a) * t;
const bsIn = (p, a, b) => bsEase(bsSeg(p, a, b));

/* Camera keyframes: [progress, centre x, centre y, visible world width at 16:9] */
const BS_CAM = [
  [0.0, 2300, 270, 560],
  [0.12, 2300, 280, 660],
  [0.3, 2420, 450, 1600],
  [0.46, 3260, 450, 1600],
  [0.64, 3260, 450, 1600],
  [0.82, 4960, 450, 1600],
  [1.0, 5420, 450, 1600],
];
function bsCamera(p) {
  for (let i = 0; i < BS_CAM.length - 1; i++) {
    const [p0, x0, y0, w0] = BS_CAM[i];
    const [p1, x1, y1, w1] = BS_CAM[i + 1];
    if (p <= p1) {
      const t = bsEase(bsSeg(p, p0, p1));
      return { cx: bsLerp(x0, x1, t), cy: bsLerp(y0, y1, t), w: bsLerp(w0, w1, t) };
    }
  }
  const l = BS_CAM[BS_CAM.length - 1];
  return { cx: l[1], cy: l[2], w: l[3] };
}

function bsGearPath(r, teeth, depth) {
  const pts = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const q = step / 4;
    const ro = r + depth;
    pts.push([Math.cos(a - q * 1.4) * r, Math.sin(a - q * 1.4) * r]);
    pts.push([Math.cos(a - q * 0.8) * ro, Math.sin(a - q * 0.8) * ro]);
    pts.push([Math.cos(a + q * 0.8) * ro, Math.sin(a + q * 0.8) * ro]);
    pts.push([Math.cos(a + q * 1.4) * r, Math.sin(a + q * 1.4) * r]);
  }
  return "M" + pts.map((x) => x[0].toFixed(1) + "," + x[1].toFixed(1)).join("L") + "Z";
}

const BS_HZ = 520;     // horizon
const BS_SURF = 600;   // where boats float and wheels roll
const BS_LAKE_A = [1500, 3150];
const BS_LAKE_B = [4850, 9000];

/* Deterministic scenery */
const BS_TREES_BACK = Array.from({ length: 30 }, (_, i) => ({ x: 3190 + i * 57 + ((i * 37) % 23), h: 70 + ((i * 53) % 70), w: 34 + ((i * 17) % 18) }));
const BS_TREES_FRONT = Array.from({ length: 19 }, (_, i) => ({ x: 3230 + i * 86 + ((i * 29) % 31), h: 120 + ((i * 61) % 110), w: 50 + ((i * 13) % 26) }));
const BS_CLOUDS = [[600, 150, 180], [1500, 210, 120], [2050, 120, 220], [2950, 190, 150], [3700, 140, 200], [4500, 220, 130], [5200, 130, 190], [6000, 200, 160]];
const BS_RIPPLES = Array.from({ length: 70 }, (_, i) => ({ x: 1520 + ((i * 397) % 7400), y: BS_HZ + 26 + ((i * 89) % 260), w: 18 + ((i * 7) % 34) }))
  .filter((r) => (r.x > BS_LAKE_A[0] + 10 && r.x < BS_LAKE_A[1] - 40) || r.x > BS_LAKE_B[0] + 20);

function BsFigure({ x, y, sit, walk = 0, color, flip }) {
  // Constructivist stick figure: circle head, slab torso, straight limbs.
  const legA = Math.sin(walk) * 18;
  const legB = -legA;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1)`}>
      <circle cx="0" cy={sit ? -66 : -112} r="13" fill={color} />
      <rect x="-9" y={sit ? -50 : -96} width="18" height={sit ? 40 : 52} fill={color} />
      {sit ? null : (
        <g stroke={color} strokeWidth="8" strokeLinecap="square">
          <line x1="-4" y1="-44" x2={-4 + legA} y2="0" />
          <line x1="4" y1="-44" x2={4 + legB} y2="0" />
        </g>
      )}
      <line x1="0" y1={sit ? -44 : -88} x2="26" y2={sit ? -30 : -66} stroke={color} strokeWidth="7" strokeLinecap="square" />
    </g>
  );
}

function BsBoat({ x, y, rot = 0, children }) {
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`}>
      {children}
      <polygon points="-118,-6 118,-6 90,36 -88,36" fill={BW.clay} />
      <rect x="-118" y="-6" width="236" height="7" fill={BW.ink} />
      <line x1="-96" y1="12" x2="102" y2="12" stroke={BW.chalk50} strokeWidth="3" opacity="0.6" />
      <line x1="-90" y1="22" x2="96" y2="22" stroke={BW.chalk50} strokeWidth="3" opacity="0.4" />
      <rect x="108" y="-30" width="16" height="30" fill={BW.ink} />
      <rect x="112" y="0" width="7" height="34" fill={BW.ink} />
    </g>
  );
}

function BsWheel({ x, y, r, angle, ghost }) {
  return (
    <g transform={`translate(${x},${y}) rotate(${angle})`} opacity={ghost ? 0.35 : 1}>
      <circle r={r} fill={BW.ink} />
      <circle r={r * 0.62} fill="none" stroke={BW.chalk50} strokeWidth="4" />
      <line x1={-r * 0.62} y1="0" x2={r * 0.62} y2="0" stroke={BW.chalk50} strokeWidth="4" />
      <line x1="0" y1={-r * 0.62} x2="0" y2={r * 0.62} stroke={BW.chalk50} strokeWidth="4" />
      <circle r={r * 0.16} fill={BW.brass} />
    </g>
  );
}

function BsLabel({ x, y, dx, dy, text, o }) {
  if (o <= 0.01) return null;
  return (
    <g opacity={o}>
      <line x1={x} y1={y} x2={x + dx} y2={y + dy} stroke={BW.ink} strokeWidth="1.5" />
      <circle cx={x} cy={y} r="4" fill={BW.clay} />
      <text x={x + dx + (dx >= 0 ? 8 : -8)} y={y + dy + 4} textAnchor={dx >= 0 ? "start" : "end"} fontFamily={BW.ffM} fontSize="15" letterSpacing="3" fontWeight="700" fill={BW.ink}>{text}</text>
    </g>
  );
}


/* Vox-style annotation: [[phrases]] get a clay marker that sweeps in. */
function BsMarked({ text, t }) {
  const parts = text.split(/(\[\[[^\]]+\]\])/);
  let k = 0;
  return parts.map((s, i) => {
    const m = s.match(/^\[\[(.+)\]\]$/);
    if (!m) return <React.Fragment key={i}>{s}</React.Fragment>;
    const n = k++;
    const sweep = bsClamp(t * 1.6 - n * 0.35);
    return (
      <span key={i} style={{ backgroundImage: `linear-gradient(transparent 58%, rgba(196,74,42,0.32) 58%, rgba(196,74,42,0.32) 92%, transparent 92%)`, backgroundRepeat: "no-repeat", backgroundSize: `${(sweep * 100).toFixed(1)}% 100%`, WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" }}>{m[1]}</span>
    );
  });
}

function AboutBackstory() {
  const secRef = React.useRef(null);
  const [p, setP] = React.useState(0);
  const [vp, setVp] = React.useState({ w: 1440, h: 900 });
  const [mouse, setMouse] = React.useState({ x: 0, y: 0 });
  const reduce = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  React.useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = secRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = Math.max(1, r.height - window.innerHeight);
      setP(bsClamp(-r.top / total));
      setVp({ w: window.innerWidth, h: window.innerHeight });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const onMove = (e) => {
    if (reduce) return;
    setMouse({ x: (e.clientX / vp.w) * 2 - 1, y: (e.clientY / vp.h) * 2 - 1 });
  };

  const jumpTo = (i) => {
    const el = secRef.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + total * (BS_B[i] + 0.02), behavior: "smooth" });
  };

  const isNarrow = vp.w < 760;
  const aspect = vp.w / Math.max(1, vp.h);
  const cam = bsCamera(p);
  const worldW = cam.w * (aspect < 1.1 ? 0.66 : 1) * (aspect > 1.9 ? 1.08 : 1);
  const worldH = worldW / aspect;
  // On tall screens, bias the camera down so the action sits below the caption.
  const cy = cam.cy - (aspect < 1.1 ? worldH * 0.08 : 0);
  const vb = `${(cam.cx - worldW / 2).toFixed(1)} ${(cy - worldH / 2).toFixed(1)} ${worldW.toFixed(1)} ${worldH.toFixed(1)}`;

  let beat = 5;
  for (let i = 0; i < 6; i++) { if (p < BS_B[i + 1]) { beat = i; break; } }
  const e1 = bsIn(p, 0.12, 0.3);

  // Sun: begins as the hub of a big gear at the camera centre, then drifts to the sky.
  const sunX = bsLerp(2300, cam.cx + 430, e1);
  const sunY = bsLerp(270, 230, e1);
  const sunR = bsLerp(120, 105, e1);
  const gearSpin = p * 900;
  const teeth = 1 - bsIn(p, 0.1, 0.24);

  // Boat path
  const bob = Math.sin(p * 90) * 3;
  const lift = bsIn(p, 0.59, 0.64);
  const travel = bsIn(p, 0.64, 0.82);
  const launch = bsIn(p, 0.83, 0.92);
  const mx = bsLerp(3240, 4960, travel);
  let boatX, boatY, boatRot = 0;
  if (p < 0.46) {
    const toShore = bsIn(p, 0.31, 0.44);
    boatX = bsLerp(2250, 3070, toShore);
    boatY = BS_SURF + bob * (1 - toShore);
    boatRot = toShore * -4;
  } else if (p < 0.82) {
    boatX = bsLerp(3070, mx, lift);
    boatY = bsLerp(BS_SURF, BS_SURF - 112, lift) + (travel > 0 && travel < 1 ? Math.sin(p * 260) * 2 : 0);
    boatRot = bsLerp(-4, 0, lift);
  } else {
    boatX = bsLerp(4960, 5190, launch);
    boatY = bsLerp(BS_SURF - 112, BS_SURF, launch) + bob * launch;
  }

  // Machine build-up (beat 4)
  const part = (a, b) => bsIn(p, a, b);
  const pFrame = part(0.47, 0.51), pWheels = part(0.5, 0.54), pMotor = part(0.52, 0.56), pGears = part(0.54, 0.58), pSteer = part(0.56, 0.6);
  const fold = bsIn(p, 0.84, 0.95);
  const machineScale = bsLerp(1, 0.24, fold);
  const machineX = fold > 0 ? bsLerp(mx, boatX + 30, fold) : mx;
  const machineY = fold > 0 ? bsLerp(BS_SURF, boatY - 4, fold) : BS_SURF;
  const wheelAngle = ((mx - 3240) / 34) * (180 / Math.PI);
  const labelO = (a) => bsSeg(p, a, a + 0.025) * (1 - bsSeg(p, 0.63, 0.66));

  // People
  const inBoat = (1 - bsSeg(p, 0.43, 0.46)) + bsSeg(p, 0.9, 0.95);
  const onLand = bsSeg(p, 0.45, 0.48) * (1 - bsSeg(p, 0.86, 0.9));
  const walkPhase = p * 260;

  // Route across the boondocks
  const routeReveal = bsIn(p, 0.33, 0.45);
  const routeDone = bsClamp((mx - 3150) / 1700);

  const par = (k) => `translate(${(cam.cx * k + mouse.x * 18 * k * 4).toFixed(1)},${(mouse.y * 8 * k * 4).toFixed(1)})`;

  // Overlay text per beat
  const local = (i) => bsSeg(p, BS_B[i], BS_B[i + 1]);
  const vis = (i) => {
    const t = local(i);
    const first = i === 0 ? 1 : bsSeg(t, 0, 0.18);
    const last = i === 5 ? 1 : 1 - bsSeg(t, 0.82, 1);
    return p >= BS_B[i] && p <= BS_B[i + 1] + 0.0001 ? Math.min(first, last) : 0;
  };
  const closing = bsIn(p, 0.93, 0.99);

  return (
    <section id="backstory" data-bob-hero ref={secRef} aria-label="The backstory" style={{ position: "relative", height: isNarrow ? "720vh" : "820vh", background: BW.chalk, borderBottom: `0.75px solid ${BW.ink}` }}>
      <div onMouseMove={onMove} style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden", background: BW.chalk }}>
        <svg viewBox={vb} preserveAspectRatio="xMidYMid slice" width="100%" height="100%" style={{ display: "block", position: "absolute", inset: 0 }} aria-hidden="true">
          <defs>
            <pattern id="bsDots" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
              <circle cx="4.5" cy="4.5" r="1.7" fill="rgba(20,16,12,0.22)" />
            </pattern>
            <clipPath id="bsRouteClip"><rect x="3150" y="0" width={1700 * routeReveal} height="2000" /></clipPath>
          </defs>

          {/* Sky + land + lakes */}
          <rect x="-4000" y="-4000" width="20000" height={4000 + BS_HZ} fill={BW.chalk} />
          <rect x="-4000" y={BS_HZ} width="20000" height="6000" fill="#E4D5B4" />
          <rect x={BS_LAKE_A[0]} y={BS_HZ} width={BS_LAKE_A[1] - BS_LAKE_A[0]} height="6000" fill={BW.sky300} />
          <rect x={BS_LAKE_B[0]} y={BS_HZ} width={BS_LAKE_B[1] - BS_LAKE_B[0]} height="6000" fill={BW.sky300} />
          <polygon points={`${BS_LAKE_A[1]},${BS_HZ} ${BS_LAKE_A[1] + 40},${BS_HZ} ${BS_LAKE_A[1] - 10},6000 ${BS_LAKE_A[1] - 60},6000`} fill="#E4D5B4" />
          <line x1="-4000" y1={BS_HZ} x2="16000" y2={BS_HZ} stroke={BW.ink} strokeWidth="2" />
          {BS_RIPPLES.map((r, i) => <rect key={i} x={r.x} y={r.y} width={r.w} height="3" fill={BW.sky} opacity="0.45" />)}

          {/* Far hills and clouds, on slower layers */}
          <g transform={par(0.25)}>
            {BS_CLOUDS.map(([x, y, w], i) => (
              <g key={i}>
                <rect x={x} y={y} width={w} height={w * 0.22} rx={w * 0.11} fill={BW.sky300} opacity="0.55" />
                <rect x={x + w * 0.25} y={y - w * 0.12} width={w * 0.5} height={w * 0.22} rx={w * 0.11} fill={BW.sky300} opacity="0.55" />
              </g>
            ))}
          </g>
          <g transform={par(0.12)}>
            <polygon points={`200,${BS_HZ} 700,${BS_HZ - 70} 1300,${BS_HZ}`} fill={BW.forest} opacity="0.18" />
            <polygon points={`2900,${BS_HZ} 3600,${BS_HZ - 95} 4300,${BS_HZ}`} fill={BW.forest} opacity="0.18" />
            <polygon points={`5400,${BS_HZ} 6100,${BS_HZ - 60} 6900,${BS_HZ}`} fill={BW.forest} opacity="0.18" />
          </g>

          {/* Sun, born as the hub of a gear */}
          <g transform={`translate(${sunX},${sunY})`}>
            <g transform={`rotate(${gearSpin}) scale(${0.8 + teeth * 0.2})`} opacity={teeth}>
              <path d={bsGearPath(sunR + 22, 18, 34 * teeth)} fill={BW.ink} />
            </g>
            <circle r={sunR} fill={BW.clay} />
            <circle r={sunR} fill="url(#bsDots)" />
            <circle r={sunR * 0.34} fill={BW.chalk} opacity={teeth} />
          </g>
          {/* Workshop gears and wrench that fly off as the scene opens */}
          <g opacity={1 - bsSeg(p, 0.12, 0.22)}>
            <g transform={`translate(${2300 - 250 - e1 * 600},${400 + e1 * 300}) rotate(${-gearSpin * 1.6})`}>
              <path d={bsGearPath(52, 12, 18)} fill={BW.brass} />
              <circle r="18" fill={BW.chalk} />
            </g>
            <g transform={`translate(${2300 + 190 + e1 * 700},${420 + e1 * 260}) rotate(${gearSpin * 2.2})`}>
              <path d={bsGearPath(36, 10, 14)} fill="none" stroke={BW.ink} strokeWidth="6" />
            </g>
            <g transform={`translate(${2300 + 170 + e1 * 500},${330 + e1 * 400}) rotate(${-38 + p * 60})`}>
              <rect x="-150" y="-9" width="240" height="18" fill={BW.ink} />
              <path d="M90,-30 h46 v18 h-26 v24 h26 v18 h-46 z" fill={BW.ink} />
            </g>
          </g>

          {/* Cabin on the near shore */}
          <g transform={`translate(1600,${BS_HZ + 4})`}>
            <rect x="-70" y="-74" width="140" height="74" fill={BW.ink} />
            <polygon points="-86,-74 0,-132 86,-74" fill={BW.clay} />
            <rect x="-14" y="-40" width="28" height="40" fill={BW.brass} />
            <rect x="34" y="-120" width="16" height="40" fill={BW.ink} />
          </g>

          {/* The boondocks */}
          <g transform={par(0.04)}>
            {BS_TREES_BACK.map((t, i) => <polygon key={i} points={`${t.x - t.w / 2},${BS_HZ} ${t.x},${BS_HZ - t.h} ${t.x + t.w / 2},${BS_HZ}`} fill={BW.forest} opacity="0.55" />)}
          </g>
          {BS_TREES_FRONT.map((t, i) => (
            <g key={i}>
              <rect x={t.x - 4} y={BS_SURF - 70} width="8" height="70" fill={BW.ink} opacity="0.75" />
              <polygon points={`${t.x - t.w / 2},${BS_SURF - 52} ${t.x},${BS_SURF - 52 - t.h} ${t.x + t.w / 2},${BS_SURF - 52}`} fill={i % 3 === 0 ? BW.forest300 : BW.forest} />
            </g>
          ))}

          {/* Route: dashed plan, then a solid line where they've walked */}
          <g clipPath="url(#bsRouteClip)">
            <path d={`M3150,${BS_SURF + 34} C3500,${BS_SURF + 6} 3800,${BS_SURF + 60} 4100,${BS_SURF + 30} S4600,${BS_SURF + 10} 4850,${BS_SURF + 34}`} fill="none" stroke={BW.ink} strokeWidth="4" strokeDasharray="14 12" />
          </g>
          <path d={`M3150,${BS_SURF + 34} C3500,${BS_SURF + 6} 3800,${BS_SURF + 60} 4100,${BS_SURF + 30} S4600,${BS_SURF + 10} 4850,${BS_SURF + 34}`} fill="none" stroke={BW.clay} strokeWidth="6" pathLength="1" strokeDasharray={`${routeDone} 1`} />

          {/* Map-style annotations (beat 3) */}
          {(() => {
            const o = bsSeg(p, 0.34, 0.38) * (1 - bsSeg(p, 0.45, 0.48));
            if (o <= 0.01) return null;
            return (
              <g opacity={o} fontFamily={BW.ffM} fontSize="15" letterSpacing="3" fontWeight="700" fill={BW.ink}>
                <path d={`M3190,${BS_SURF + 96} v14 h1620 v-14`} fill="none" stroke={BW.ink} strokeWidth="2" />
                <text x="4000" y={BS_SURF + 138} textAnchor="middle">THE BOONDOCKS</text>
                <line x1="4870" y1={BS_HZ + 30} x2="4980" y2={BS_HZ + 90} stroke={BW.ink} strokeWidth="1.5" />
                <circle cx="4870" cy={BS_HZ + 30} r="4" fill={BW.clay} />
                <text x="4990" y={BS_HZ + 96}>THE NEXT LAKE OVER</text>
              </g>
            );
          })()}
          {/* The Boondock Walker */}
          {p > 0.465 && (
            <g transform={`translate(${machineX},${machineY}) scale(${machineScale})`}>
              <g transform={`translate(${(1 - pFrame) * -700},${(1 - pFrame) * -500})`} opacity={pFrame}>
                <rect x="-130" y="-74" width="260" height="14" fill={BW.ink} />
                <line x1="-110" y1="-62" x2="-60" y2="-30" stroke={BW.ink} strokeWidth="9" />
                <line x1="110" y1="-62" x2="60" y2="-30" stroke={BW.ink} strokeWidth="9" />
                <rect x="-96" y="-34" width="192" height="9" fill={BW.ink} />
              </g>
              <g transform={`translate(0,${(1 - pWheels) * -600})`} opacity={pWheels}>
                <BsWheel x={-70} y={-34} r={30} angle={wheelAngle} ghost />
                <BsWheel x={106} y={-34} r={30} angle={wheelAngle} ghost />
                <BsWheel x={-88} y={-30} r={30} angle={wheelAngle} />
                <BsWheel x={88} y={-30} r={30} angle={wheelAngle} />
              </g>
              <g transform={`translate(${(1 - pMotor) * -700},0)`} opacity={pMotor}>
                <rect x="-190" y="-118" width="70" height="52" fill={BW.brass} />
                <rect x="-182" y="-108" width="54" height="6" fill={BW.ink} />
                <rect x="-182" y="-96" width="54" height="6" fill={BW.ink} />
                <rect x="-182" y="-84" width="54" height="6" fill={BW.ink} />
              </g>
              <g transform={`translate(0,${(1 - pGears) * 500})`} opacity={pGears}>
                <g transform={`translate(-108,-48) rotate(${wheelAngle * 1.5})`}><path d={bsGearPath(18, 10, 8)} fill={BW.clay} /></g>
                <g transform={`translate(-66,-46) rotate(${-wheelAngle * 2})`}><path d={bsGearPath(11, 8, 6)} fill={BW.ink} /></g>
                <line x1="-108" y1="-66" x2="-66" y2="-58" stroke={BW.ink} strokeWidth="3" />
              </g>
              <g transform={`translate(${(1 - pSteer) * 700},${(1 - pSteer) * -400})`} opacity={pSteer}>
                <line x1="126" y1="-70" x2="196" y2="-150" stroke={BW.ink} strokeWidth="9" />
                <rect x="180" y="-162" width="42" height="11" fill={BW.clay} transform="rotate(-20 200 -156)" />
              </g>
            </g>
          )}
          {/* Part labels while it assembles */}
          <BsLabel x={3240} y={BS_SURF - 68} dx={-150} dy={-150} text="STEEL FRAME" o={labelO(0.49)} />
          <BsLabel x={3240 + 88} y={BS_SURF - 30} dx={120} dy={70} text="FOUR WHEELS" o={labelO(0.52)} />
          <BsLabel x={3240 - 155} y={BS_SURF - 92} dx={-110} dy={-40} text="MOTOR" o={labelO(0.54)} />
          <BsLabel x={3240 - 108} y={BS_SURF - 48} dx={-150} dy={90} text="GEARS" o={labelO(0.56)} />
          <BsLabel x={3240 + 200} y={BS_SURF - 150} dx={110} dy={-70} text="STEERING" o={labelO(0.58)} />

          {/* People */}
          <g opacity={bsClamp(onLand)}>
            <BsFigure x={p < 0.64 ? 3500 : machineX - 270} y={BS_SURF} color={BW.ink} walk={p >= 0.64 ? walkPhase : 0} />
            <BsFigure x={p < 0.64 ? 3580 : machineX + 280} y={BS_SURF} color={BW.inkH2} walk={p >= 0.64 ? walkPhase + Math.PI : 0} flip />
          </g>

          {/* Boat (with fishing friends) */}
          <BsBoat x={boatX} y={boatY} rot={boatRot}>
            <g opacity={bsClamp(inBoat)}>
              <BsFigure x={-50} y={-4} sit color={BW.ink} />
              <BsFigure x={46} y={-4} sit color={BW.inkH2} flip />
              <path d={`M-24,-38 Q-120,-180 -220,${-120 + Math.sin(p * 60) * 8}`} fill="none" stroke={BW.ink} strokeWidth="2.5" opacity={1 - bsSeg(p, 0.3, 0.36) + bsSeg(p, 0.95, 1)} />
            </g>
          </BsBoat>
        </svg>

        {/* Subtle paper texture */}
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(20,16,12,0.035) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "multiply", pointerEvents: "none" }} />

        {/* Section label */}
        <div style={{ position: "absolute", left: "clamp(20px, 5vw, 64px)", top: isNarrow ? 96 : 116, display: "flex", alignItems: "center", gap: 12, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.28em", textTransform: "uppercase", fontWeight: 700, color: BW.ink }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: BW.clay }} />
          The backstory
          <span style={{ color: BW.ink3 }}>· {String(beat + 1).padStart(2, "0")} / 06</span>
        </div>

        {/* One big diagonal word and caption per beat */}
        {BS_BEATS.map((b, i) => {
          const o = vis(i);
          if (o <= 0.01) return null;
          const t = local(i);
          return (
            <div key={i} style={{ position: "absolute", left: "clamp(20px, 5vw, 64px)", top: isNarrow ? 128 : 160, maxWidth: isNarrow ? "calc(100% - 40px)" : 560, pointerEvents: "none" }}>
              <div style={{ transform: `rotate(-6deg) translateX(${i === 0 ? 0 : (1 - Math.min(1, t * 5)) * -60}px)`, transformOrigin: "left bottom", opacity: o, fontFamily: BW.ffD, fontWeight: 400, fontSize: isNarrow ? 54 : "clamp(64px, 7.5vw, 116px)", lineHeight: 0.9, letterSpacing: "-0.03em", color: i % 2 ? BW.ink : BW.clay, whiteSpace: "nowrap" }}>
                {b.word}
              </div>
              <p style={{ opacity: o, transform: `translateY(${(1 - Math.min(1, t * 4)) * 16}px)`, margin: isNarrow ? "22px 0 0" : "30px 0 0", fontFamily: BW.ffSerif, fontSize: isNarrow ? 17 : "clamp(18px, 1.5vw, 21px)", lineHeight: 1.55, color: BW.inkH, background: "rgba(244,236,218,0.82)", padding: "10px 14px 12px 0", boxShadow: "-14px 0 0 rgba(244,236,218,0.82)" }}>
                <BsMarked text={b.text} t={bsSeg(t, 0.12, 0.45)} />
              </p>
            </div>
          );
        })}

        {/* Closing */}
        {closing > 0.01 && (
          <div style={{ position: "absolute", right: "clamp(20px, 5vw, 64px)", bottom: isNarrow ? 40 : 72, maxWidth: isNarrow ? "calc(100% - 40px)" : 480, opacity: closing, transform: `translateY(${(1 - closing) * 20}px)`, background: BW.ink, color: BW.chalk50, padding: isNarrow ? "20px 20px 22px" : "28px 30px 30px" }}>
            <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.26em", textTransform: "uppercase", fontWeight: 700, color: BW.brass, marginBottom: 12 }}>Why the name stuck</div>
            <p style={{ margin: 0, fontFamily: BW.ffSerif, fontSize: isNarrow ? 16 : 18, lineHeight: 1.55 }}>
              It still describes the job. We help brands leave familiar water, find a way through the overgrown middle and arrive somewhere new, with the messaging and meaning to match.
            </p>
            <a href="contact.html" style={{ display: "inline-block", marginTop: 16, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 700, color: BW.chalk50, textDecoration: "none", borderBottom: `1px solid ${BW.clay300}`, paddingBottom: 3 }}>Tell us where you're headed →</a>
          </div>
        )}

        {/* Beat rail */}
        <nav aria-label="Backstory chapters" style={{ position: "absolute", right: isNarrow ? 10 : 28, top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: 10 }}>
          {BS_BEATS.map((b, i) => (
            <button key={i} type="button" onClick={() => jumpTo(i)} aria-label={`Chapter ${i + 1}: ${b.word}`} style={{ appearance: "none", border: 0, padding: 4, background: "transparent", cursor: "pointer" }}>
              <span style={{ display: "block", width: i === beat ? 22 : 10, height: 3, background: i === beat ? BW.clay : BW.ink3, transition: "width 240ms, background 240ms" }} />
            </button>
          ))}
        </nav>

        {/* Scroll hint at the very start */}
        <div aria-hidden="true" style={{ position: "absolute", left: "50%", bottom: 28, transform: "translateX(-50%)", opacity: 1 - bsSeg(p, 0.005, 0.03), fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", fontWeight: 700, color: BW.ink2 }}>
          Scroll to follow the story ↓
        </div>
      </div>
    </section>
  );
}

window.AboutBackstory = AboutBackstory;
