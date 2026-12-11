/* global React, BW, BackstoryBuild, BBMarked, bbClamp, bbSeg, bbEase, bbOut, bbLerp */
/* The backstory — a long, scroll-driven parallax page in the patent-drawing
   and photo-collage style. Scenes flow down the page; the build, the portage
   and the fold pin briefly so the machine can move.

   Type: bold horizontal Fraunces headlines with one phrase dropped into a clay
   slab, Space Grotesk chapter tags, Copernicus captions with marker highlights.
   No angled type. Objects run big and often bleed off the edges. */

const BP_IMG = "assets/backstory/";

/* Progress of a section as it passes through the viewport (0 → 1), or across
   its pinned scroll when `pinned` is set. Also reports the section's height. */
function useBpProgress(pinned) {
  const ref = React.useRef(null);
  const [state, setState] = React.useState({ p: 0, vw: 1440, vh: 900, h: 900, on: false });
  React.useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight, vw = window.innerWidth;
      const p = pinned ? bbClamp(-r.top / Math.max(1, r.height - vh)) : bbClamp((vh - r.top) / (vh + r.height));
      const on = r.top < vh && r.bottom > 0;
      setState((s) => (Math.abs(s.p - p) < 0.0005 && s.vw === vw && s.vh === vh && s.h === r.height && s.on === on ? s : { p, vw, vh, h: r.height, on }));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [pinned]);
  return [ref, state];
}

const bpReduce = () => typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* A layer that drifts vertically against the scroll. speed > 0 moves slower
   than the page (further away), speed < 0 moves faster (closer). */
function BpLayer({ p, vh, speed = 0, style, children, z }) {
  const y = bpReduce() ? 0 : (0.5 - p) * speed * vh;
  const { transform, ...rest } = style || {};
  return <div style={{ position: "absolute", zIndex: z, ...rest, transform: `translate3d(0, ${y.toFixed(1)}px, 0) ${transform || ""}` }}>{children}</div>;
}

/* Engraved drawing on a cream cut-paper backing */
function BpDrawing({ name, alt = "", style }) {
  return (
    <div style={{ position: "relative", ...style }}>
      <img src={`${BP_IMG}${name}-paper.webp`} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", filter: "drop-shadow(0 10px 14px rgba(20,16,12,0.2))" }} />
      <img src={`${BP_IMG}${name}.webp`} alt={alt} style={{ position: "relative", display: "block", width: "100%", height: "auto" }} />
    </div>
  );
}

/* Torn photo */
function BpPhoto({ name, style }) {
  return <img src={`${BP_IMG}${name}.webp`} alt="" style={{ display: "block", width: "100%", height: "auto", filter: "drop-shadow(0 12px 18px rgba(20,16,12,0.22))", ...style }} />;
}

/* Old print: cream border, mounted with black album corners or with tape */
function BpPrint({ name, mount = "corners", style }) {
  const corner = (pos) => {
    const base = { position: "absolute", width: "9%", aspectRatio: "1", background: "#1d1813", boxShadow: "0 1px 2px rgba(0,0,0,0.35)", zIndex: 2 };
    const clip = { tl: "polygon(0 0, 100% 0, 0 100%)", tr: "polygon(0 0, 100% 0, 100% 100%)", bl: "polygon(0 0, 0 100%, 100% 100%)", br: "polygon(100% 0, 100% 100%, 0 100%)" }[pos];
    const at = { tl: { left: "-1.5%", top: "-2.5%" }, tr: { right: "-1.5%", top: "-2.5%" }, bl: { left: "-1.5%", bottom: "-2.5%" }, br: { right: "-1.5%", bottom: "-2.5%" } }[pos];
    return <span key={pos} aria-hidden="true" style={{ ...base, ...at, clipPath: clip }} />;
  };
  return (
    <div style={{ position: "relative", background: "#F3EAD6", padding: "3.2%", boxShadow: "0 14px 24px rgba(20,16,12,0.24), 0 1px 0 rgba(20,16,12,0.1)", ...style }}>
      <img src={`${BP_IMG}${name}-print.webp`} alt="" style={{ display: "block", width: "100%", height: "auto" }} />
      {mount === "corners" ? ["tl", "tr", "bl", "br"].map(corner) : (
        <>
          <img src={`${BP_IMG}tape-2.webp`} alt="" aria-hidden="true" style={{ position: "absolute", left: "-5%", top: "-6%", width: "26%", transform: "rotate(-28deg)", opacity: 0.9, zIndex: 2 }} />
          <img src={`${BP_IMG}tape-4.webp`} alt="" aria-hidden="true" style={{ position: "absolute", right: "-5%", top: "-5%", width: "26%", transform: "rotate(24deg)", opacity: 0.9, zIndex: 2 }} />
        </>
      )}
    </div>
  );
}

/* Giant chapter numeral, printed in halftone dots */
function BpNumeral({ n, size, color = BW.ink, opacity = 0.5, style }) {
  return (
    <div aria-hidden="true" style={{ position: "absolute", fontFamily: BW.ffD, fontWeight: 800, fontVariationSettings: '"opsz" 144, "wght" 800', fontSize: size, lineHeight: 0.78, letterSpacing: "-0.06em", backgroundImage: `radial-gradient(${color} 33%, transparent 35%)`, backgroundSize: "8px 8px", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", opacity, pointerEvents: "none", ...style }}>{n}</div>
  );
}

/* Clay circle with a halftone screen over it */
function BpSun({ style }) {
  return (
    <div aria-hidden="true" style={{ position: "absolute", aspectRatio: "1", borderRadius: "50%", background: BW.clay, mixBlendMode: "multiply", overflow: "hidden", ...style }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(20,16,12,0.55) 26%, transparent 29%)", backgroundSize: "10px 10px", opacity: 0.3 }} />
    </div>
  );
}

/* Water drops running down the glass. Built in CSS so they stay crisp;
   backdrop-filter gives them a little refraction. */
/* Three drip patterns: rest a while, then roll down in fits and starts, pause
   partway, roll on, fade at the bottom, and form again at the top. */
const BP_DRIP_PATTERNS = [
  // [percent of the loop, fraction of the fall]
  [[0, 0], [26, 0], [31, 0.14], [40, 0.18], [47, 0.55], [60, 0.6], [74, 1]],
  [[0, 0], [12, 0], [17, 0.22], [24, 0.25], [30, 0.62], [46, 0.66], [52, 1]],
  [[0, 0], [38, 0], [42, 0.1], [50, 0.12], [55, 0.34], [62, 0.37], [68, 0.8], [72, 0.82], [78, 1]],
];
function bpDripKeyframes() {
  return BP_DRIP_PATTERNS.map((stops, k) => {
    const end = stops[stops.length - 1][0];
    const drip = stops.map(([t, f]) => `${t}% { transform: translateY(calc(var(--fall) * ${f})); }`).join(" ");
    const trail = stops.map(([t, f]) => `${t}% { transform: scaleY(${f}); }`).join(" ");
    return `@keyframes bpDrip${k} { 0% { opacity: 0; } 4% { opacity: 1; } ${drip} ${Math.min(end + 8, 96)}% { opacity: 1; transform: translateY(var(--fall)); } ${Math.min(end + 16, 99)}%, 100% { opacity: 0; transform: translateY(var(--fall)); } }\n` +
      `@keyframes bpTrail${k} { 0% { opacity: 0; } ${stops[1][0]}% { opacity: 0; } ${stops[1][0] + 1}% { opacity: 1; } ${trail} ${Math.min(end + 10, 97)}% { opacity: 0.8; transform: scaleY(1); } 100% { opacity: 0; transform: scaleY(1); } }`;
  }).join("\n");
}

const BP_DROP_CSS = `
.bp-drop { position: absolute; border-radius: 48% 48% 50% 50% / 40% 40% 60% 60%;
  background:
    radial-gradient(circle at 34% 26%, rgba(255,255,255,0.95) 0 8%, rgba(255,255,255,0.3) 15%, rgba(255,255,255,0) 30%),
    radial-gradient(circle at 62% 78%, rgba(255,255,255,0.5) 0 6%, rgba(255,255,255,0) 18%),
    radial-gradient(ellipse at 50% 55%, rgba(255,255,255,0) 0 45%, rgba(20,16,12,0.18) 74%, rgba(20,16,12,0.38) 100%);
  box-shadow: 0 3px 3px -1px rgba(20,16,12,0.32), 0 0 0 0.5px rgba(20,16,12,0.12);
  -webkit-backdrop-filter: blur(1.4px) brightness(1.04) contrast(1.12) saturate(0.85);
  backdrop-filter: blur(1.4px) brightness(1.04) contrast(1.12) saturate(0.85); }
.bp-drop-run { position: absolute; animation-iteration-count: infinite; animation-timing-function: linear; }
.bp-drops-dark .bp-drop {
  background:
    radial-gradient(circle at 34% 26%, rgba(255,255,255,0.95) 0 8%, rgba(255,255,255,0.35) 16%, rgba(255,255,255,0) 32%),
    radial-gradient(circle at 60% 80%, rgba(255,255,255,0.55) 0 8%, rgba(255,255,255,0) 22%),
    radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.06) 0 50%, rgba(255,255,255,0.16) 78%, rgba(255,255,255,0.28) 100%);
  box-shadow: 0 3px 4px -1px rgba(0,0,0,0.6), inset 0 0 0 1px rgba(255,255,255,0.18);
  -webkit-backdrop-filter: blur(1.4px) brightness(1.35) contrast(1.1);
  backdrop-filter: blur(1.4px) brightness(1.35) contrast(1.1); }
.bp-drops-dark .bp-drop-trail { background: linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.05) 45%, rgba(255,255,255,0.1) 100%); }
/* The trail is just a faint wet streak: soft, narrow, broken up in places,
   and it dries off after the drop has passed. */
.bp-drop-trail { position: absolute; transform-origin: 50% 0; border-radius: 999px;
  background: linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.07) 45%, rgba(255,255,255,0.13) 100%);
  filter: blur(0.8px);
  -webkit-mask-image: repeating-linear-gradient(to bottom, #000 0 22px, rgba(0,0,0,0.35) 22px 27px, #000 27px 41px, rgba(0,0,0,0.15) 41px 46px);
  mask-image: repeating-linear-gradient(to bottom, #000 0 22px, rgba(0,0,0,0.35) 22px 27px, #000 27px 41px, rgba(0,0,0,0.15) 41px 46px);
  animation-iteration-count: infinite; animation-timing-function: linear; }
${bpDripKeyframes()}
@media (prefers-reduced-motion: reduce) { .bp-drop-run, .bp-drop-trail { animation: none !important; } .bp-drop-trail { display: none; } .bp-drop-run { opacity: 1 !important; } }
`;

function BpDrops({ count = 14, seed = 1, running = true, top = 0, height = 60, dark = false }) {
  const rnd = (i, k) => { const x = Math.sin(seed * 97.13 + i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const drops = React.useMemo(() => Array.from({ length: count }, (_, i) => ({
    x: 3 + rnd(i, 1) * 94, y: top + rnd(i, 2) * height, s: 9 + rnd(i, 3) * 17, dur: 11 + rnd(i, 4) * 12,
    delay: -rnd(i, 5) * 20, fall: 8 + rnd(i, 6) * 22, moving: rnd(i, 7) > 0.1, k: Math.floor(rnd(i, 8) * 3),
  })), [count, seed, top, height]);
  const play = running ? "running" : "paused";
  return (
    <div aria-hidden="true" className={dark ? "bp-drops-dark" : ""} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 6, overflow: "hidden" }}>
      {drops.map((d, i) => (
        <React.Fragment key={i}>
          {d.moving && <div className="bp-drop-trail" style={{ left: `calc(${d.x}% + ${d.s * 0.38}px)`, top: `calc(${d.y}% + ${d.s * 0.55}px)`, width: Math.max(2, d.s * 0.2), height: `${d.fall}vh`, animationName: `bpTrail${d.k}`, animationDuration: `${d.dur}s`, animationDelay: `${d.delay}s`, animationPlayState: play }} />}
          <div className={d.moving ? "bp-drop-run" : ""} style={{ position: "absolute", left: `${d.x}%`, top: `${d.y}%`, "--fall": `${d.fall}vh`, animationName: d.moving ? `bpDrip${d.k}` : "none", animationDuration: `${d.dur}s`, animationDelay: `${d.delay}s`, animationPlayState: play }}>
            <div className="bp-drop" style={{ position: "relative", width: d.s, height: d.s * 1.15 }} />
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}

function BpTag({ n, children, light }) {
  return (
    <div style={{ fontFamily: BW.ffG, fontSize: 13, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700, color: light ? BW.chalk50 : BW.ink, display: "flex", alignItems: "center", gap: 10 }}>
      {n ? <span style={{ background: light ? BW.chalk50 : BW.ink, color: light ? BW.ink : BW.chalk50, padding: "5px 8px 4px" }}>{n}</span> : null}
      {children}
    </div>
  );
}

/* Bold horizontal headline: lead words rise in, then the slab phrase wipes in. */
function BpHeadline({ lead, slab, t, size, as = "h2", light }) {
  const Tag = as;
  const words = lead.split(" ");
  return (
    <Tag style={{ margin: 0, fontFamily: BW.ffD, fontWeight: 650, fontVariationSettings: '"opsz" 144, "SOFT" 0, "wght" 650', fontSize: size || "clamp(56px, 6.4vw, 112px)", lineHeight: 0.94, letterSpacing: "-0.035em", color: light ? BW.chalk50 : BW.ink }}>
      {words.map((w, i) => {
        const k = bbOut(bbSeg(t, i * 0.1, 0.32 + i * 0.1));
        return (
          <span key={i} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom", padding: "0 0.06em 0.12em 0", margin: "0 0 -0.12em 0" }}>
            <span style={{ display: "inline-block", transform: `translateY(${(1 - k) * 110}%)` }}>{w}&nbsp;</span>
          </span>
        );
      })}
      <br />
      <span style={{ position: "relative", display: "inline-block", marginTop: "0.08em", padding: "0.02em 0.14em 0.1em", lineHeight: 0.95 }}>
        <span aria-hidden="true" style={{ position: "absolute", inset: 0, background: BW.clay, transformOrigin: "left center", transform: `scaleX(${bbOut(bbSeg(t, 0.4, 0.7))})` }} />
        <span style={{ position: "relative", color: BW.chalk50, opacity: bbSeg(t, 0.6, 0.8), display: "inline-block", transform: `translateX(${(1 - bbOut(bbSeg(t, 0.6, 0.85))) * -10}px)` }}>{slab}</span>
      </span>
    </Tag>
  );
}

function BpCaption({ text, t, maxWidth = 460, light }) {
  return (
    <p style={{ margin: "26px 0 0", maxWidth, fontFamily: BW.ffSerif, fontSize: "clamp(17px, 1.35vw, 20px)", lineHeight: 1.55, color: light ? BW.chalk50 : BW.inkH, opacity: bbSeg(t, 0, 0.3), transform: `translateY(${(1 - bbSeg(t, 0, 0.3)) * 14}px)`, background: light ? "transparent" : "rgba(244,236,218,0.92)", padding: light ? 0 : "12px 16px 14px", boxShadow: light ? "none" : "0 6px 14px rgba(20,16,12,0.08)" }}>
      <BBMarked t={bbSeg(t, 0.2, 1)} text={text} />
    </p>
  );
}

function BpText({ n, tag, lead, slab, text, t, style, size }) {
  return (
    <div style={{ position: "relative", zIndex: 5, ...style }}>
      <div style={{ opacity: bbSeg(t, 0, 0.15), marginBottom: 18 }}><BpTag n={n}>{tag}</BpTag></div>
      <BpHeadline lead={lead} slab={slab} t={bbSeg(t, 0.05, 0.6)} size={size} />
      <BpCaption text={text} t={bbSeg(t, 0.45, 1)} />
    </div>
  );
}

function BpMapTag({ n, children }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "stretch", fontFamily: BW.ffG, fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 4px 10px rgba(20,16,12,0.2)" }}>
      <span style={{ background: BW.clay, color: BW.chalk50, padding: "7px 10px 6px" }}>{n}</span>
      <span style={{ background: BW.ink, color: BW.chalk50, padding: "7px 12px 6px" }}>{children}</span>
    </span>
  );
}

/* ---------- Scenes ---------- */

function useBpLoad() {
  const [t, setT] = React.useState(0);
  React.useEffect(() => {
    if (bpReduce()) { setT(1); return; }
    let raf, start;
    const step = (ts) => {
      if (!start) start = ts;
      const k = Math.min(1, (ts - start) / 1800);
      setT(k);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);
  return t;
}

function BpIntro() {
  const [ref, { p, vw, vh }] = useBpProgress(false);
  const narrow = vw < 760;
  const load = useBpLoad();
  const flyIn = bbOut(bbSeg(load, 0.55, 0.9));
  return (
    <section ref={ref} style={{ position: "relative", minHeight: "100vh", overflow: "clip" }}>
      <BpLayer p={p} vh={vh} speed={0.55} style={{ right: narrow ? "-40%" : "-8%", top: narrow ? "6%" : "4%", width: narrow ? "95%" : "48%" }}><BpSun style={{ position: "relative", width: "100%", opacity: load }} /></BpLayer>
      <BpLayer p={p} vh={vh} speed={0.18} style={{ right: narrow ? "-28%" : "-6%", bottom: narrow ? "4%" : "-4%", width: narrow ? "120%" : "64%", opacity: bbSeg(load, 0.2, 0.7), transform: `translateX(${(1 - bbOut(bbSeg(load, 0.2, 0.9))) * 12}%)` }}>
        <BpDrawing name="walker" alt="Patent-style drawing of the Boondock Walker" />
      </BpLayer>
      <div style={{ position: "relative", zIndex: 5, padding: narrow ? "130px 20px 0" : "clamp(160px, 22vh, 230px) clamp(20px, 5vw, 64px) 0", maxWidth: 1440, margin: "0 auto" }}>
        <div style={{ opacity: load, marginBottom: 22 }}><BpTag>The backstory</BpTag></div>
        <div style={{ position: "relative", display: "inline-block" }}>
          <BpHeadline as="h1" lead="What's with" slab="the name?" t={load} size={narrow ? 60 : "clamp(80px, 9.4vw, 168px)"} />
          {/* a trout fly hooked on the corner of the slab */}
          <img src={`${BP_IMG}fly.webp`} alt="" aria-hidden="true" style={{ position: "absolute", right: narrow ? "-14%" : "-17%", bottom: narrow ? "-26%" : "-30%", width: narrow ? "30%" : "26%", transform: `rotate(${bbLerp(40, 12, flyIn)}deg) translateY(${(1 - flyIn) * -40}%)`, opacity: flyIn, filter: "drop-shadow(0 8px 10px rgba(20,16,12,0.25))" }} />
        </div>
        <p style={{ margin: "34px 0 0", maxWidth: 500, fontFamily: BW.ffSerif, fontSize: narrow ? 18 : "clamp(19px, 1.5vw, 22px)", lineHeight: 1.55, color: BW.inkH, opacity: bbSeg(load, 0.6, 1), background: "rgba(244,236,218,0.85)", padding: "10px 14px 12px", marginLeft: -14 }}>
          The short answer is a retired engineer, a heavy boat and two lakes. The longer answer is more fun, so keep scrolling.
        </p>
        <div style={{ marginTop: 40, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 700, color: BW.ink2, opacity: (1 - bbSeg(p, 0.3, 0.42)) * bbSeg(load, 0.8, 1) }}>Scroll ↓</div>
      </div>
    </section>
  );
}

function BpTinker() {
  const [ref, { p, vw, vh }] = useBpProgress(false);
  const narrow = vw < 760;
  const t = bbSeg(p, 0.1, 0.42);
  const inn = bbOut(bbSeg(p, 0.04, 0.36));
  const collage = (
    <>
      <BpLayer p={p} vh={vh} speed={0.55} z={0} style={{ right: narrow ? "-40%" : "-14%", top: narrow ? "-8%" : "-4%", width: narrow ? "90%" : "44%", opacity: inn }}>
        <div style={{ transform: bpReduce() ? "none" : `rotate(${p * 320}deg)` }}><BpDrawing name="gear" /></div>
      </BpLayer>
      <BpNumeral n="01" size={narrow ? "62vw" : "36vw"} style={{ right: narrow ? "-6%" : "2%", bottom: narrow ? "30%" : "-4%" }} />
      <BpLayer p={p} vh={vh} speed={0.2} z={1} style={{ right: narrow ? "4%" : "16%", top: narrow ? "40%" : "12%", width: narrow ? "86%" : "40%", transform: `rotate(2.5deg) translateX(${(1 - inn) * 20}%)`, opacity: inn }}>
        <BpPrint name="workshop" mount="corners" />
      </BpLayer>
      <BpLayer p={p} vh={vh} speed={-0.18} z={2} style={{ right: narrow ? "-10%" : "-4%", top: narrow ? "64%" : "50%", width: narrow ? "110%" : "56%", transform: `rotate(-5deg) translateY(${(1 - inn) * 24}%)`, opacity: inn }}>
        <BpDrawing name="tools" alt="Engraved drawing of hand tools: two wrenches, pliers, a screwdriver and a hammer" />
      </BpLayer>
    </>
  );
  const text = "Like most good ideas, this one was powered by a little obsession: a retired [[World War II engineer]] who couldn't leave a machine alone.";
  return (
    <section ref={ref} style={{ position: "relative", minHeight: narrow ? "190vw" : "112vh", overflow: "clip" }}>
      {collage}
      <BpText n="01" tag="The tinkerer" lead="He couldn't stop" slab="tinkering." t={t} text={text} size={narrow ? 46 : undefined}
        style={narrow ? { padding: "30px 20px 0" } : { position: "absolute", left: "clamp(20px, 5vw, 64px)", top: "16%", maxWidth: 720 }} />
    </section>
  );
}

function BpLake() {
  const [ref, { p, vw, vh, h, on }] = useBpProgress(false);
  const narrow = vw < 760;
  const t = bbSeg(p, 0.1, 0.42);
  const inn = bbOut(bbSeg(p, 0.04, 0.36));
  const sunRise = bbOut(bbSeg(p, 0.05, 0.5));
  const cast = bbOut(bbSeg(p, 0.3, 0.62));
  // Rod and line, laid out in px so the line meets the rod tip at any size.
  const rodW = vw * (narrow ? 1.1 : 0.62), rodH = rodW * (59 / 1200), ang = (-12 * Math.PI) / 180;
  const rodX = vw * (narrow ? -0.3 : -0.04), rodY = h * (narrow ? 0.9 : 0.86);
  const tipX = rodX + rodW * Math.cos(ang), tipY = rodY + rodW * Math.sin(ang);
  const lureW = vw * (narrow ? 0.5 : 0.24), lureH = lureW * (483 / 1200);
  const lureX = vw * (narrow ? 0.46 : 0.7), lureY = h * (narrow ? 0.55 : 0.6);
  const eyeX = lureX + lureW * 0.015, eyeY = lureY + lureH * 0.27;
  const sag = Math.max(60, (eyeX - tipX) * 0.35);
  const line = `M${tipX.toFixed(1)},${tipY.toFixed(1)} Q${((tipX + eyeX) / 2).toFixed(1)},${(Math.min(tipY, eyeY) - sag).toFixed(1)} ${eyeX.toFixed(1)},${eyeY.toFixed(1)}`;
  const text = "He was also the grandfather of one of our founding partners. When he wasn't in the workshop, he was at his [[summer cabin]], out on the water with his friends.";
  return (
    <section ref={ref} style={{ position: "relative", minHeight: narrow ? "200vw" : "120vh", overflow: "clip" }}>
      <BpLayer p={p} vh={vh} speed={0.45} z={0} style={{ left: narrow ? "-20%" : "22%", top: `${bbLerp(narrow ? 40 : 34, narrow ? 30 : 2, sunRise)}%`, width: narrow ? "80%" : "38%" }}><BpSun style={{ position: "relative", width: "100%" }} /></BpLayer>
      <BpNumeral n="02" size={narrow ? "62vw" : "34vw"} style={{ left: narrow ? "-4%" : "-1%", top: narrow ? "32%" : "-2%" }} />
      <BpLayer p={p} vh={vh} speed={0.14} z={1} style={{ left: narrow ? "4%" : "3%", top: narrow ? "40%" : "10%", width: narrow ? "70%" : "38%", transform: `rotate(-2.5deg) translateY(${(1 - inn) * -14}%)`, opacity: inn }}>
        <BpPrint name="cabin" mount="tape" />
      </BpLayer>
      <BpLayer p={p} vh={vh} speed={0.02} z={1} style={{ left: narrow ? "18%" : "22%", top: narrow ? "56%" : "40%", width: narrow ? "86%" : "44%", transform: `rotate(1.5deg) translateX(${(1 - inn) * -12}%)`, opacity: inn }}><BpPhoto name="lake" /></BpLayer>
      <BpLayer p={p} vh={vh} speed={-0.25} z={3} style={{ left: narrow ? "-12%" : "-5%", top: narrow ? "68%" : "50%", width: narrow ? "60%" : "30%", transform: `rotate(-8deg) scale(${bbLerp(0.9, 1, inn)})`, opacity: inn }}>
        <BpDrawing name="reel" alt="Engraved drawing of a bait-casting reel" />
      </BpLayer>
      {/* Rod, cast line and lure */}
      <img src={`${BP_IMG}rod.webp`} alt="" aria-hidden="true" style={{ position: "absolute", zIndex: 3, left: rodX, top: rodY - rodH / 2, width: rodW, transformOrigin: "0 50%", transform: `rotate(-12deg)`, opacity: inn, filter: "drop-shadow(0 6px 6px rgba(20,16,12,0.25))" }} />
      <svg aria-hidden="true" width={vw} height={h} viewBox={`0 0 ${vw} ${h}`} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, overflow: "visible", pointerEvents: "none" }}>
        <path d={line} fill="none" stroke={BW.ink} strokeWidth="1.6" pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - cast} />
      </svg>
      <div style={{ position: "absolute", zIndex: 4, left: lureX, top: lureY, width: lureW, opacity: bbSeg(cast, 0.85, 1), transform: `rotate(${bbLerp(-30, 6, bbOut(bbSeg(p, 0.55, 0.75)))}deg)`, transformOrigin: "2% 27%" }}>
        <BpDrawing name="lure" alt="Engraved drawing of a jointed wooden fishing lure" />
      </div>
      {/* Clay wedge */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: 2, background: BW.clay, opacity: 0.92, mixBlendMode: "multiply", clipPath: `polygon(100% ${bbLerp(100, 66, bbOut(bbSeg(p, 0.2, 0.6)))}%, 100% 100%, ${bbLerp(100, 58, bbOut(bbSeg(p, 0.2, 0.6)))}% 100%)` }} />
      <BpText n="02" tag="The cabin" lead="Summers" slab="on the lake." t={t} text={text} size={narrow ? 48 : undefined}
        style={narrow ? { padding: "30px 20px 0" } : { position: "absolute", right: "clamp(20px, 5vw, 64px)", top: "14%", maxWidth: 520 }} />
      <BpDrops count={narrow ? 9 : 16} seed={2} running={on} top={0} height={70} />
    </section>
  );
}

function BpBoondocks() {
  const [ref, { p, vw, vh }] = useBpProgress(false);
  const narrow = vw < 760;
  const t = bbSeg(p, 0.08, 0.4);
  const inn = bbOut(bbSeg(p, 0.04, 0.36));
  const route = bbSeg(p, 0.3, 0.62);
  const text = "The fishing was better on the next lake over. Getting there meant hauling a heavy boat through a long stretch of overgrown backcountry, the kind people call [[the boondocks]].";
  return (
    <section ref={ref} style={{ position: "relative", minHeight: narrow ? "200vw" : "122vh", overflow: "clip" }}>
      <BpNumeral n="03" size={narrow ? "62vw" : "34vw"} style={{ right: narrow ? "-4%" : "-1%", bottom: narrow ? "auto" : "-6%", top: narrow ? "4%" : "auto" }} />
      {/* Kraft strip behind the headline */}
      <BpLayer p={p} vh={vh} speed={0.1} z={1} style={{ left: narrow ? "-8%" : "-2%", top: narrow ? "1%" : "9%", width: narrow ? "120%" : "52%", transform: `rotate(-1.5deg) translateX(${(1 - inn) * -14}%)`, opacity: inn }}>
        <img src={`${BP_IMG}kraft.webp`} alt="" style={{ width: "100%", display: "block", filter: "drop-shadow(0 10px 16px rgba(20,16,12,0.2))" }} />
      </BpLayer>
      {/* The survey map with the route between the two lakes */}
      <BpLayer p={p} vh={vh} speed={-0.06} z={2} style={{ right: narrow ? "-24%" : "-4%", top: narrow ? "44%" : "20%", width: narrow ? "128%" : "66%", transform: `rotate(1.5deg) translateY(${(1 - inn) * 10}%)`, opacity: inn }}>
        <div style={{ position: "relative" }}>
          <img src={`${BP_IMG}topo.webp`} alt="An old survey map of two lakes with overgrown country between them" style={{ width: "100%", display: "block", filter: "drop-shadow(0 16px 24px rgba(20,16,12,0.24))" }} />
          <svg viewBox="0 0 1300 720" preserveAspectRatio="xMidYMid meet" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }} aria-hidden="true">
            <path d="M300,230 C380,330 470,250 560,330 S700,470 790,430 S930,520 990,500" fill="none" stroke={BW.clay} strokeWidth="9" strokeLinecap="round" strokeDasharray="22 16" pathLength="1000" style={{ clipPath: `inset(0 ${(1 - route) * 100}% 0 0)` }} />
            <circle cx="300" cy="230" r={16 * bbOut(bbSeg(p, 0.28, 0.34))} fill={BW.clay} stroke={BW.chalk50} strokeWidth="4" />
            <circle cx="990" cy="500" r={16 * bbOut(bbSeg(p, 0.6, 0.66))} fill={BW.clay} stroke={BW.chalk50} strokeWidth="4" />
          </svg>
          <div style={{ position: "absolute", left: "17%", top: "22%", opacity: bbSeg(p, 0.3, 0.38) }}><BpMapTag n="A">Lake one</BpMapTag></div>
          <div style={{ position: "absolute", left: "38%", top: "48%", opacity: bbSeg(p, 0.42, 0.5) }}><BpMapTag n="↓">The boondocks</BpMapTag></div>
          <div style={{ position: "absolute", left: "70%", top: "74%", opacity: bbSeg(p, 0.6, 0.68) }}><BpMapTag n="B">The next lake over</BpMapTag></div>
          <img src={`${BP_IMG}tape-1.webp`} alt="" aria-hidden="true" style={{ position: "absolute", left: "-3%", top: "-5%", width: "14%", transform: "rotate(-30deg)", opacity: 0.9 }} />
          <img src={`${BP_IMG}tape-3.webp`} alt="" aria-hidden="true" style={{ position: "absolute", right: "-2%", bottom: "-5%", width: "14%", transform: "rotate(-24deg)", opacity: 0.9 }} />
        </div>
      </BpLayer>
      <BpLayer p={p} vh={vh} speed={-0.24} z={3} style={{ left: narrow ? "2%" : "4%", top: narrow ? "128%" : "64%", width: narrow ? "62%" : "30%", transform: `rotate(-3.5deg)`, opacity: inn }}>
        <BpPrint name="brush" mount="corners" />
      </BpLayer>
      <BpText n="03" tag="The problem" lead="The fishing was" slab="better over there." t={t} text={text} size={narrow ? 44 : undefined}
        style={narrow ? { padding: "30px 20px 0" } : { position: "absolute", left: "clamp(20px, 5vw, 64px)", top: "11%", maxWidth: 640 }} />
    </section>
  );
}

/* The Boondock Walker carrying the boat. The boat is longer than the cart and
   overhangs both ends; the frame and tiller sit in front of the hull. */
function BpWalker({ roll = 0, boat = 1, walker = 1 }) {
  const spin = roll * 360;
  return (
    <div style={{ position: "relative", aspectRatio: "1342 / 684" }}>
      <img src={`${BP_IMG}walker-paper.webp`} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: walker, filter: "drop-shadow(0 10px 14px rgba(20,16,12,0.2))" }} />
      {boat > 0 && (
        <div style={{ position: "absolute", left: "-18%", top: "-15.1%", width: "136%", aspectRatio: "1330 / 378", opacity: boat }}>
          <img src={`${BP_IMG}boat-paper.webp`} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", filter: "drop-shadow(0 10px 14px rgba(20,16,12,0.2))" }} />
          <img src={`${BP_IMG}boat.webp`} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        </div>
      )}
      <div style={{ position: "absolute", inset: 0, opacity: walker }}>
        <img src={`${BP_IMG}walker-body.webp`} alt="The Boondock Walker carrying the boat" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        {[["rear", 150], ["front", 1087]].map(([k, cx]) => (
          <img key={k} src={`${BP_IMG}wheel-${k}.webp`} alt="" style={{ position: "absolute", left: `${((cx - 104) / 1342) * 100}%`, top: `${((528 - 104) / 684) * 100}%`, width: `${(208 / 1342) * 100}%`, transform: `rotate(${spin}deg)` }} />
        ))}
      </div>
    </div>
  );
}

/* The cart on its own, able to fold up for real. The left and right sections
   (each with its wheel) slide in toward the motor, telescoping behind it, then
   swing a full 90° toward the viewer on hinges at the motor's edges. As each
   side turns edge-on, its wheel becomes a single tyre seen straight on, so the
   folded cart is the motor flanked by two tyres. Perspective does the
   foreshortening. roll spins the spokes; slide and hinge run 0 → 1. */
const BP_MOTOR_L = 34, BP_MOTOR_R = 53;          // motor edges, % of cart width
function BpFoldingCart({ roll = 0, slide = 0, hinge = 0 }) {
  const spin = roll * 360;
  const W = 1342, H = 684;
  const pct = (v, d) => `${(v / d) * 100}%`;
  const halo = "drop-shadow(0 0 1.5px #FBF7EE) drop-shadow(0 0 1.5px #FBF7EE) drop-shadow(0 0 1.5px #FBF7EE)";
  const hub = (k, cx) => (
    <img src={`${BP_IMG}wheel-${k}.webp`} alt="" style={{ position: "absolute", left: pct(cx - 104, W), top: pct(528 - 104, H), width: pct(208, W), transform: `rotate(${spin}deg)` }} />
  );
  const angle = hinge * 90;
  const rad = (angle * Math.PI) / 180;
  const sideFade = 1 - bbSeg(angle, 58, 84);      // the flat side fades as it turns edge-on...
  const treadIn = bbSeg(angle, 52, 80);           // ...and the tyre, seen head-on, takes over
  const sL = slide * 10, sR = slide * 10;         // how far each end telescopes in (% of width)
  const wing = (originX, dx, sign) => ({
    position: "absolute", inset: 0, zIndex: hinge > 0.3 ? 3 : 1,
    transformOrigin: `${originX}% 60%`,
    transform: `perspective(1400px) translateX(${dx.toFixed(2)}%) rotateY(${(sign * angle).toFixed(1)}deg)`,
    filter: `${halo} brightness(${(1 - 0.3 * Math.sin(rad)).toFixed(3)}) drop-shadow(0 12px 14px rgba(20,16,12,0.2))`,
    opacity: sideFade,
  });
  // head-on tyre: about the wheel's height, a little larger as it comes toward us
  const tread = (x) => (
    <img src={`${BP_IMG}tread.webp`} alt="" style={{ position: "absolute", zIndex: 4, left: `${x}%`, top: `${(528 / H) * 100}%`, height: "50%", transform: `translate(-50%, -50%) scaleX(${bbLerp(0.35, 1, treadIn)})`, opacity: treadIn, filter: `${halo} drop-shadow(0 10px 12px rgba(20,16,12,0.25))` }} />
  );
  return (
    <div style={{ position: "relative", aspectRatio: "1342 / 684" }}>
      {/* left wing pivots on the motor's left edge, right wing on its right edge */}
      <div style={wing(BP_MOTOR_L - sL, sL, 1)}>
        <img src={`${BP_IMG}fold-left.webp`} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        {hub("rear", 150)}
      </div>
      <div style={wing(BP_MOTOR_R + sR, -sR, -1)}>
        <img src={`${BP_IMG}fold-right.webp`} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        {hub("front", 1087)}
      </div>
      <div style={{ position: "absolute", inset: 0, zIndex: 2, filter: `${halo} drop-shadow(0 10px 12px rgba(20,16,12,0.2))` }}>
        <img src={`${BP_IMG}fold-mid.webp`} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      </div>
      {treadIn > 0 && tread(BP_MOTOR_L - 1)}
      {treadIn > 0 && tread(BP_MOTOR_R + 1)}
    </div>
  );
}

function BpPortage() {
  const [ref, { p, vw, vh }] = useBpProgress(true);
  const narrow = vw < 760;
  const travel = bbEase(bbSeg(p, 0.05, 0.95));
  const bob = bpReduce() ? 0 : Math.sin(p * 80) * 0.6;
  const nameT = bbSeg(p, 0.3, 0.55);
  const track = [["pines", "tape"], ["brush-print", "corners"], ["pines-print", "tape"], ["brush", null], ["cabin-print", "corners"], ["pines", null]];
  return (
    <section ref={ref} data-bob-hero style={{ position: "relative", height: narrow ? "320vh" : "380vh" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: `url(${BP_IMG}paper.webp)`, backgroundSize: "cover" }} />
        <BpNumeral n="05" size={narrow ? "70vw" : "40vw"} style={{ right: "-2%", top: "-4%", transform: `translateX(${-travel * 10}vw)` }} />
        <BpSun style={{ right: narrow ? "-30%" : "6%", top: narrow ? "12%" : "4%", width: narrow ? "70vw" : "26vw", transform: `translateX(${-travel * 6}vw)` }} />
        {/* forest track, sliding past */}
        <div style={{ position: "absolute", left: "4vw", top: narrow ? "34%" : "20%", display: "flex", alignItems: "center", gap: "3vw", width: "max-content", transform: `translateX(${-travel * (narrow ? 260 : 130)}vw)` }}>
          {track.map(([n, mount], i) => {
            const style = { height: narrow ? "30vh" : "52vh", width: "auto", transform: `rotate(${i % 2 ? 2 : -2}deg) translateY(${i % 2 ? 5 : -4}%)` };
            if (n.endsWith("-print")) return <div key={i} style={{ ...style, aspectRatio: "1260 / 690", height: narrow ? "28vh" : "46vh" }}><BpPrint name={n.replace("-print", "")} mount={mount} style={{ height: "100%" }} /></div>;
            return (
              <div key={i} style={{ position: "relative", flex: "none" }}>
                <img src={`${BP_IMG}${n}.webp`} alt="" style={{ ...style, display: "block", filter: "drop-shadow(0 12px 18px rgba(20,16,12,0.22))" }} />
                {mount === "tape" && <img src={`${BP_IMG}tape-2.webp`} alt="" aria-hidden="true" style={{ position: "absolute", left: "40%", top: "-4%", width: "22%", transform: "rotate(-6deg)", opacity: 0.9 }} />}
              </div>
            );
          })}
        </div>
        {/* near layer: clay ground band and a dashed trail moving faster */}
        <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: narrow ? "22%" : "21%", background: BW.clay, mixBlendMode: "multiply", opacity: 0.94 }} />
        <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: narrow ? "22%" : "21%", backgroundImage: "radial-gradient(rgba(20,16,12,0.5) 26%, transparent 29%)", backgroundSize: "10px 10px", opacity: 0.22, transform: `translateX(${-(travel * 400) % 10}px)` }} />
        <div aria-hidden="true" style={{ position: "absolute", left: 0, bottom: narrow ? "21%" : "20%", width: "400vw", height: 5, backgroundImage: `repeating-linear-gradient(90deg, ${BW.ink} 0 26px, transparent 26px 46px)`, transform: `translateX(${-travel * 200}vw)` }} />
        {/* The walker with the boat aboard */}
        <div style={{ position: "absolute", left: narrow ? "14%" : "30%", bottom: narrow ? "20.5%" : "19.5%", width: narrow ? "74%" : "42%", transform: `translateY(${bob}%)` }}>
          <BpWalker roll={travel * 7} />
        </div>
        {/* Text */}
        <div style={{ position: "absolute", left: "clamp(20px, 5vw, 64px)", top: narrow ? 96 : "11%", zIndex: 5, maxWidth: narrow ? "calc(100% - 40px)" : 640 }}>
          <div style={{ opacity: bbSeg(p, 0, 0.06), marginBottom: 18 }}><BpTag n="05">The portage</BpTag></div>
          <BpHeadline lead="They called it" slab="the Boondock Walker." t={nameT} size={narrow ? 40 : "clamp(52px, 5.6vw, 98px)"} />
          <BpCaption t={bbSeg(p, 0.5, 0.7)} text="He and his friends [[walked the boat]] through the brush on it, and the contraption earned a name that stuck." />
        </div>
        {/* Progress along the route */}
        <div style={{ position: "absolute", right: "clamp(20px, 5vw, 64px)", bottom: "6%", left: narrow ? "clamp(20px, 5vw, 64px)" : "auto", width: narrow ? "auto" : 380, display: "flex", alignItems: "center", gap: 12, zIndex: 5 }}>
          <BpMapTag n="A">Lake one</BpMapTag>
          <div style={{ position: "relative", flex: 1, height: 4, background: "rgba(251,247,238,0.4)" }}>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${travel * 100}%`, background: BW.chalk50 }} />
            <div style={{ position: "absolute", top: "50%", left: `${travel * 100}%`, width: 14, height: 14, marginLeft: -7, marginTop: -7, borderRadius: "50%", background: BW.chalk50, border: `3px solid ${BW.ink}` }} />
          </div>
          <BpMapTag n="B">Lake two</BpMapTag>
        </div>
      </div>
    </section>
  );
}

/* The boat drawing split along its near rim (the sheer line), in % of the
   drawing. The outboard motor stays with the front layer. */
const BP_BOAT_RIM = "3% 33%, 8% 38%, 14% 45%, 20% 49.5%, 30% 51%, 82% 51%";
const BP_BOAT_FRONT = `polygon(0 33%, ${BP_BOAT_RIM}, 82% -10%, 110% -10%, 110% 110%, -10% 110%, -10% 33%)`;
const BP_BOAT_BACK = `polygon(-10% -10%, 82% -10%, 82% 51%, 30% 51%, 20% 49.5%, 14% 45%, 8% 38%, 3% 33%, -10% 33%)`;
/* Fade the hull into the water once it's afloat (applied to the boat drawings only). */
const bpWaterline = (launch) => {
  const m = `linear-gradient(to bottom, #000 ${bbLerp(100, 60, launch)}%, transparent ${bbLerp(100, 78, launch)}%)`;
  return { WebkitMaskImage: m, maskImage: m };
};

const BP_WATER_CSS = `
.bp-bob { animation: bpBob 3.4s ease-in-out infinite; transform-origin: 50% 80%; }
@keyframes bpBob { 0%, 100% { transform: translateY(0) rotate(-0.7deg); } 50% { transform: translateY(-2.5%) rotate(0.7deg); } }
.bp-ripple { position: absolute; border: 1.5px solid rgba(251,247,238,0.4); border-radius: 50%; filter: blur(0.8px); animation: bpRipple 3s ease-out infinite; }
@keyframes bpRipple { 0% { transform: scale(0.2); opacity: 0.9; } 100% { transform: scale(1.6); opacity: 0; } }
.bp-wake { position: absolute; height: 7px; border-radius: 50%; background: radial-gradient(ellipse at 20% 50%, rgba(251,247,238,0.42), rgba(251,247,238,0) 70%); filter: blur(2px); animation: bpWake 2.4s ease-out infinite; }
@keyframes bpWake { 0% { transform: translateX(0) scaleX(0.4); opacity: 0; } 25% { opacity: 0.8; } 100% { transform: translateX(70px) scaleX(1.4); opacity: 0; } }
.bp-glint { position: absolute; height: 5px; border-radius: 50%; background: radial-gradient(ellipse at 50% 50%, rgba(255,246,226,0.55), rgba(255,246,226,0) 70%); filter: blur(1.6px); mix-blend-mode: screen; animation: bpGlint 5s ease-in-out infinite; }
@keyframes bpGlint { 0%, 100% { opacity: 0; transform: translateX(-6px) scaleX(0.7); } 50% { opacity: 0.9; transform: translateX(6px) scaleX(1); } }
@media (prefers-reduced-motion: reduce) { .bp-bob, .bp-ripple, .bp-wake, .bp-glint { animation: none !important; } }
`;

function BpNewWater() {
  const [ref, { p, vw, vh, on }] = useBpProgress(true);
  const narrow = vw < 760;
  const reduce = bpReduce();
  const arrive = bbEase(bbSeg(p, 0.0, 0.18));   // cart rolls in with the boat aboard
  const launch = bbEase(bbSeg(p, 0.2, 0.3));    // boat slides off the cart to the shoreline
  const fSlide = bbEase(bbSeg(p, 0.3, 0.38));   // ends telescope in toward the motor
  const fHinge = bbEase(bbSeg(p, 0.38, 0.46));  // and swing toward us on their hinges
  const stow = bbEase(bbSeg(p, 0.46, 0.58));    // folded cart is lifted over and lowered into the boat
  const cruise = bbSeg(p, 0.6, 1);              // only then does the boat head out
  const leap = bbSeg(p, 0.76, 0.94);            // a trout jumps
  const lakeIn = bbOut(bbSeg(p, 0.0, 0.25));
  const set = bbEase(bbSeg(p, 0.15, 1));        // the sun goes down
  const t = bbSeg(p, 0.3, 0.5);

  // Layout, in % of the stage.
  const waterH = narrow ? 38 : 44;              // water strip height, % from bottom
  const rigW = narrow ? 62 : 34;
  const rigLeft = bbLerp(-60, narrow ? 30 : 46, arrive);
  const shore = waterH + (narrow ? 1 : 2);      // cart wheels sit on the shoreline
  const boatW = rigW * 1.36;
  const rigH = rigW * (684 / 1342) * (vw / vh); // cart height in % of stage height
  const boatH = boatW * (378 / 1330) * (vw / vh);
  // On the cart the hull bottom (72% down the boat image) rests on the cradles (39.5% down the cart).
  const onCartBottom = shore + rigH * (1 - 0.395) - boatH * 0.28;
  // At the shoreline the hull sits just below the water's edge; once loaded it heads out, lower and closer.
  const shoreBottom = waterH - boatH * 0.62;
  const outBottom = waterH * 0.42 - boatH * 0.6;
  const go = bbEase(cruise);
  const boatBottom = bbLerp(bbLerp(onCartBottom, shoreBottom, launch), outBottom, bbEase(bbSeg(cruise, 0, 0.35)));
  const boatLeft = rigLeft - rigW * 0.18 + bbLerp(0, narrow ? -4 : -8, launch) - go * (narrow ? 150 : 115);
  const afloat = launch > 0.98;
  // The folded cart (motor + two tyres) sits in the middle of the boat; it is lifted from the
  // shore to a point above the boat, then lowered in behind the near side of the hull.
  const bundleCx = ((BP_MOTOR_L + BP_MOTOR_R) / 2) / 100;   // bundle centre, fraction of cart width
  const inBoatLeftPct = 50 - bundleCx * (rigW / boatW) * 100; // cart left inside the boat, % of boat width
  const hoverLeft = boatLeft + boatW * (inBoatLeftPct / 100);
  const hoverBottom = boatBottom + boatH * 0.95;
  const carry = bbEase(bbSeg(stow, 0, 0.6));                  // over to the boat
  const lower = bbEase(bbSeg(stow, 0.6, 1));                  // and down into it
  const cartLeft = bbLerp(rigLeft, hoverLeft, carry);
  const cartBottom = bbLerp(shore, hoverBottom, carry) + Math.sin(carry * Math.PI) * (narrow ? 4 : 8);
  const inBoat = stow >= 0.6;
  const cartEl = <BpFoldingCart roll={arrive * 3} slide={fSlide} hinge={fHinge} />;

  return (
    <section ref={ref} data-bob-hero style={{ position: "relative", height: narrow ? "340vh" : "360vh" }}>
      <style>{BP_WATER_CSS}</style>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id="bpWaterFx" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.004 0.05" numOctaves="2" seed="4">
            {!reduce && <animate attributeName="baseFrequency" dur="10s" values="0.004 0.05;0.005 0.062;0.004 0.05" repeatCount="indefinite" />}
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" scale="16" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: `url(${BP_IMG}paper.webp)`, backgroundSize: "cover" }} />
        {/* the sky warms as the sun sets */}
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 80% 60% at 70% ${100 - waterH}%, rgba(200,150,43,0.55), rgba(196,74,42,0.18) 45%, rgba(196,74,42,0) 75%)`, mixBlendMode: "multiply", opacity: set }} />
        <BpNumeral n="06" size={narrow ? "70vw" : "38vw"} style={{ left: "-1%", top: "-4%" }} />
        <BpSun style={{ zIndex: 1, right: narrow ? "-24%" : "8%", top: `${bbLerp(narrow ? 18 : 6, narrow ? 54 : 50, set)}%`, width: narrow ? "76vw" : "32vw" }} />
        {/* the far lake: water only, rippling, in front of the setting sun */}
        <div aria-hidden="true" style={{ position: "absolute", zIndex: 2, left: "-2%", right: "-2%", bottom: 0, height: `${waterH}%`, overflow: "hidden", transform: `translateY(${(1 - lakeIn) * 60}%)`, clipPath: "polygon(0 3%, 6% 0, 14% 2.5%, 23% 0.5%, 31% 3%, 40% 1%, 52% 3.5%, 61% 0.5%, 70% 2.5%, 79% 0, 88% 3%, 100% 1%, 100% 100%, 0 100%)" }}>
          <img src={`${BP_IMG}lake2-water.webp`} alt="" style={{ position: "absolute", left: "-2%", width: "104%", height: "104%", top: "-2%", objectFit: "cover", objectPosition: "center top", filter: reduce ? "none" : "url(#bpWaterFx)" }} />
          {/* sun glow on the water */}
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, rgba(196,74,42,${0.12 + set * 0.25}), rgba(196,74,42,0) 60%)`, mixBlendMode: "multiply" }} />
          {Array.from({ length: 16 }, (_, i) => (
            <span key={i} className="bp-glint" style={{ left: `${(narrow ? 66 : 74) + ((i * 37) % 18) - 9 + i * 0.4}%`, top: `${6 + i * 5.5}%`, width: `${18 + ((i * 53) % 44) + i * 3}px`, animationDelay: `${-i * 0.37}s`, opacity: 0.4 + set * 0.6 }} />
          ))}
        </div>
        {/* a trout jumps */}
        {leap > 0 && leap < 1 && (
          <img src={`${BP_IMG}trout.webp`} alt="" aria-hidden="true" style={{ position: "absolute", zIndex: 3, width: narrow ? "50%" : "24%", left: `${bbLerp(narrow ? 40 : 60, narrow ? 60 : 78, leap)}%`, bottom: `${waterH - 8 + Math.sin(leap * Math.PI) * (narrow ? 20 : 26)}%`, transform: `rotate(${bbLerp(-26, 36, leap)}deg)`, opacity: Math.min(1, Math.sin(leap * Math.PI) * 3), filter: "drop-shadow(0 10px 14px rgba(20,16,12,0.25))" }} />
        )}
        {/* the cart: arrives, folds on the shore, then is carried aboard */}
        {!inBoat && (
          <div style={{ position: "absolute", zIndex: stow > 0.2 ? 6 : 4, left: `${cartLeft}%`, bottom: `${cartBottom}%`, width: `${rigW}%` }}>{cartEl}</div>
        )}
        {/* the boat */}
        <div style={{ position: "absolute", zIndex: 5, left: `${boatLeft}%`, bottom: `${boatBottom}%`, width: `${boatW}%`, aspectRatio: "1330 / 378" }}>
          <div className={afloat ? "bp-bob" : ""} style={{ position: "absolute", inset: 0 }}>
            {/* The boat is split along its near rim: the far side, seats and floor sit
                behind the cart; the near side of the hull (and the outboard) sit in front. */}
            <img src={`${BP_IMG}boat-paper.webp`} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", filter: "drop-shadow(0 10px 14px rgba(20,16,12,0.2))", ...bpWaterline(launch) }} />
            <img src={`${BP_IMG}boat.webp`} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", clipPath: BP_BOAT_BACK, ...bpWaterline(launch) }} />
            {inBoat && (
              <div style={{ position: "absolute", inset: 0, zIndex: 1, isolation: "isolate", clipPath: "polygon(-20% -400%, 120% -400%, 120% 51%, -20% 51%)" }}>
                <div style={{ position: "absolute", left: `${inBoatLeftPct}%`, bottom: `${bbLerp(95, 22, lower)}%`, width: `${(rigW / boatW) * 100}%` }}>{cartEl}</div>
              </div>
            )}
            <img src={`${BP_IMG}boat-paper.webp`} alt="" style={{ position: "absolute", zIndex: 2, inset: 0, width: "100%", height: "100%", clipPath: BP_BOAT_FRONT, ...bpWaterline(launch) }} />
            <img src={`${BP_IMG}boat.webp`} alt="The boat on the far lake, with the folded walker riding aboard" style={{ position: "absolute", zIndex: 2, inset: 0, width: "100%", height: "100%", clipPath: BP_BOAT_FRONT, ...bpWaterline(launch) }} />
          </div>
          {/* waterline ripples and a wake off the stern while it motors away */}
          {afloat && (
            <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: "58%", height: "20%" }}>
              {[12, 44, 76].map((x, i) => <span key={i} className="bp-ripple" style={{ left: `${x}%`, top: 0, width: "18%", height: "60%", animationDelay: `${-i * 0.8}s` }} />)}
              {cruise > 0.02 && [0, 1, 2, 3].map((i) => <span key={`w${i}`} className="bp-wake" style={{ left: `${96 + i * 2}%`, top: `${10 + i * 18}%`, width: `${40 + i * 14}%`, animationDelay: `${-i * 0.4}s` }} />)}
            </div>
          )}
        </div>
        {/* Text */}
        <div style={{ position: "absolute", left: "clamp(20px, 5vw, 64px)", top: narrow ? 96 : "13%", zIndex: 6, maxWidth: narrow ? "calc(100% - 40px)" : 560 }}>
          <div style={{ opacity: bbSeg(p, 0.26, 0.32), marginBottom: 18 }}><BpTag n="06">New water</BpTag></div>
          <BpHeadline lead="Then it" slab="folded up." t={t} size={narrow ? 48 : undefined} />
          <BpCaption t={bbSeg(p, 0.46, 0.6)} text="At the far shore it folded up small enough to [[ride along in the boat]], and off they went to the next lake." />
        </div>
        <BpDrops count={narrow ? 8 : 14} seed={6} running={on} top={0} height={55} />
      </div>
    </section>
  );
}

function BpClose() {
  const [ref, { p, vw, vh, on }] = useBpProgress(false);
  const narrow = vw < 760;
  const t = bbSeg(p, 0.15, 0.5);
  return (
    <section ref={ref} style={{ position: "relative", backgroundColor: BW.ink, backgroundImage: `url(${BP_IMG}charcoal.webp)`, backgroundSize: "cover", color: BW.chalk50, padding: narrow ? "100px 20px 110px" : "clamp(120px, 16vh, 180px) clamp(20px, 5vw, 64px)", overflow: "clip", borderBottom: `1.5px solid ${BW.ink}` }}>
      <BpLayer p={p} vh={vh} speed={0.4} style={{ right: narrow ? "-40%" : "-10%", top: "-4%", width: narrow ? "100%" : "48%", opacity: 0.22 }}>
        <div style={{ transform: bpReduce() ? "none" : `rotate(${p * 160}deg)`, filter: "invert(1)" }}><img src={`${BP_IMG}gear.webp`} alt="" style={{ width: "100%", display: "block" }} /></div>
      </BpLayer>
      <BpLayer p={p} vh={vh} speed={-0.2} style={{ right: narrow ? "-20%" : "6%", bottom: narrow ? "-6%" : "4%", width: narrow ? "70%" : "34%", opacity: 0.9, transform: "rotate(-6deg)" }}>
        <BpDrawing name="net" alt="" />
      </BpLayer>
      <BpDrops count={narrow ? 6 : 10} seed={9} running={on} top={0} height={70} dark />
      <div style={{ position: "relative", zIndex: 2, maxWidth: 1440, margin: "0 auto" }}>
        <div style={{ opacity: bbSeg(t, 0, 0.2), marginBottom: 20 }}><BpTag light>Why the name stuck</BpTag></div>
        <BpHeadline lead="It still describes" slab="the job." t={t} light size={narrow ? 48 : "clamp(64px, 7.4vw, 132px)"} />
        <p style={{ margin: "32px 0 0", maxWidth: 620, fontFamily: BW.ffSerif, fontSize: narrow ? 18 : "clamp(19px, 1.5vw, 23px)", lineHeight: 1.55, color: "rgba(251,247,238,0.88)", opacity: bbSeg(t, 0.6, 1) }}>
          We help brands leave familiar water, find a way through the overgrown middle and arrive somewhere new, with the messaging and meaning to match. It's more than a name to us. It's how we like to work.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 40, opacity: bbSeg(t, 0.8, 1) }}>
          <a href="about.html" style={{ background: BW.clay, color: BW.chalk50, padding: "15px 24px", borderRadius: 999, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, textDecoration: "none" }}>Meet the bureau →</a>
          <a href="contact.html" style={{ border: "1px solid rgba(251,247,238,0.5)", color: BW.chalk50, padding: "14px 24px", borderRadius: 999, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, textDecoration: "none" }}>Tell us where you're headed</a>
        </div>
      </div>
    </section>
  );
}

function BackstoryPage() {
  return (
    <main style={{ position: "relative", backgroundImage: `url(${BP_IMG}paper.webp)`, backgroundSize: "1600px auto", backgroundRepeat: "repeat", backgroundColor: BW.chalk }}>
      <style>{BP_DROP_CSS}</style>
      <BpIntro />
      <BpTinker />
      <BpLake />
      <BpBoondocks />
      <BackstoryBuild />
      <BpPortage />
      <BpNewWater />
      <BpClose />
    </main>
  );
}

window.BackstoryPage = BackstoryPage;
