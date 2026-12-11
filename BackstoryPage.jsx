/* global React, BW, BackstoryBuild, BBMarked, bbClamp, bbSeg, bbEase, bbOut, bbLerp */
/* The backstory — a long, scroll-driven parallax page in the patent-drawing
   and photo-collage style. Scenes flow down the page; the build, the portage
   and the fold pin briefly so the machine can move.

   Type: bold horizontal Fraunces headlines with one phrase dropped into a clay
   slab, Space Grotesk chapter tags, Copernicus captions with marker highlights.
   No angled type. */

const BP_IMG = "assets/backstory/";

/* Progress of a section as it passes through the viewport (0 → 1), or across
   its pinned scroll when `pinned` is set. */
function useBpProgress(pinned) {
  const ref = React.useRef(null);
  const [state, setState] = React.useState({ p: 0, vw: 1440, vh: 900 });
  React.useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = pinned ? bbClamp(-r.top / Math.max(1, r.height - vh)) : bbClamp((vh - r.top) / (vh + r.height));
      setState((s) => (Math.abs(s.p - p) < 0.0005 && s.vw === window.innerWidth && s.vh === vh ? s : { p, vw: window.innerWidth, vh }));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [pinned]);
  return [ref, state];
}

const bpReduce = () => typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* A layer that drifts vertically against the scroll. speed > 0 moves slower
   than the page (further away), speed < 0 moves faster (closer). */
function BpLayer({ p, vh, speed = 0, style, children, className }) {
  const y = bpReduce() ? 0 : (0.5 - p) * speed * vh;
  return <div className={className} style={{ position: "absolute", ...style, transform: `translate3d(0, ${y.toFixed(1)}px, 0) ${style && style.transform ? style.transform : ""}` }}>{children}</div>;
}

/* Engraved drawing on a cream cut-paper backing */
function BpDrawing({ name, alt, style, imgStyle }) {
  return (
    <div style={{ position: "relative", ...style }}>
      <img src={`${BP_IMG}${name}-paper.webp`} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", filter: "drop-shadow(0 8px 12px rgba(20,16,12,0.18))" }} />
      <img src={`${BP_IMG}${name}.webp`} alt={alt} style={{ position: "relative", display: "block", width: "100%", height: "auto", ...imgStyle }} />
    </div>
  );
}

function BpPhoto({ name, style }) {
  return <img src={`${BP_IMG}${name}.webp`} alt="" style={{ display: "block", width: "100%", height: "auto", filter: "drop-shadow(0 10px 16px rgba(20,16,12,0.2))", ...style }} />;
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
    <Tag style={{ margin: 0, fontFamily: BW.ffD, fontWeight: 650, fontVariationSettings: '"opsz" 144, "SOFT" 0, "wght" 650', fontSize: size || "clamp(56px, 6.2vw, 108px)", lineHeight: 0.94, letterSpacing: "-0.035em", color: light ? BW.chalk50 : BW.ink }}>
      {words.map((w, i) => {
        const k = bbOut(bbSeg(t, i * 0.12, 0.35 + i * 0.12));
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

function BpCaption({ text, t, maxWidth = 440, light }) {
  return (
    <p style={{ margin: "26px 0 0", maxWidth, fontFamily: BW.ffSerif, fontSize: "clamp(17px, 1.35vw, 20px)", lineHeight: 1.55, color: light ? BW.chalk50 : BW.inkH, opacity: bbSeg(t, 0, 0.3), transform: `translateY(${(1 - bbSeg(t, 0, 0.3)) * 14}px)`, background: light ? "transparent" : "rgba(244,236,218,0.9)", padding: light ? 0 : "12px 16px 14px" }}>
      <BBMarked t={bbSeg(t, 0.2, 1)} text={text} />
    </p>
  );
}

/* Text block used by the flowing (unpinned) scenes */
function BpText({ n, tag, lead, slab, text, t, style }) {
  return (
    <div style={{ position: "relative", zIndex: 3, ...style }}>
      <div style={{ opacity: bbSeg(t, 0, 0.15), marginBottom: 18 }}><BpTag n={n}>{tag}</BpTag></div>
      <BpHeadline lead={lead} slab={slab} t={bbSeg(t, 0.05, 0.6)} />
      <BpCaption text={text} t={bbSeg(t, 0.45, 1)} />
    </div>
  );
}

/* ---------- Scenes ---------- */

function BpIntro() {
  const [ref, { p, vw, vh }] = useBpProgress(false);
  const narrow = vw < 760;
  const load = useBpLoad();
  return (
    <section ref={ref} style={{ position: "relative", minHeight: narrow ? "100vh" : "112vh", overflow: "clip" }}>
      <BpLayer p={p} vh={vh} speed={0.5} style={{ right: narrow ? "-30%" : "-3%", top: narrow ? "8%" : "8%", width: narrow ? "80%" : "36%", aspectRatio: "1", borderRadius: "50%", background: BW.clay, mixBlendMode: "multiply", opacity: 0.95 }} />
      <BpLayer p={p} vh={vh} speed={0.25} style={{ right: narrow ? "-40%" : "-6%", top: narrow ? "52%" : "40%", width: narrow ? "130%" : "70%", opacity: 0.9 * load }}>
        <img src={`${BP_IMG}walker-sketch.webp`} alt="" style={{ width: "100%", display: "block" }} />
      </BpLayer>
      <div style={{ position: "relative", zIndex: 3, padding: narrow ? "140px 20px 0" : "clamp(170px, 22vh, 240px) clamp(20px, 5vw, 64px) 0", maxWidth: 1440, margin: "0 auto" }}>
        <div style={{ opacity: load, marginBottom: 22 }}><BpTag>The backstory</BpTag></div>
        <BpHeadline as="h1" lead="Where the name" slab="comes from." t={load} size={narrow ? 54 : "clamp(72px, 8.4vw, 148px)"} />
        <p style={{ margin: "30px 0 0", maxWidth: 520, fontFamily: BW.ffSerif, fontSize: narrow ? 18 : "clamp(19px, 1.5vw, 22px)", lineHeight: 1.55, color: BW.inkH, opacity: bbSeg(load, 0.6, 1) }}>
          It's a story about a retired engineer, a heavy boat, two lakes and a lot of brush in between.
        </p>
        <div style={{ marginTop: 48, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 700, color: BW.ink2, opacity: (1 - bbSeg(p, 0.3, 0.45)) * bbSeg(load, 0.8, 1) }}>Scroll to follow along ↓</div>
      </div>
    </section>
  );
}

/* A short load-in for the first screen */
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

function BpTinker() {
  const [ref, { p, vw, vh }] = useBpProgress(false);
  const narrow = vw < 760;
  const t = bbSeg(p, 0.12, 0.5);
  const inn = bbOut(bbSeg(p, 0.05, 0.4));
  const collage = (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <BpLayer p={p} vh={vh} speed={0.18} style={{ right: "2%", top: "4%", width: "78%", transform: `rotate(2deg) translateX(${(1 - inn) * 18}%)`, opacity: inn }}><BpPhoto name="workshop" /></BpLayer>
      <BpLayer p={p} vh={vh} speed={-0.12} style={{ left: "0%", top: "48%", width: "64%", transform: `rotate(-3deg) translateY(${(1 - inn) * 20}%)`, opacity: inn }}><BpDrawing name="tools" alt="Engraved drawing of hand tools: two wrenches, pliers, a screwdriver and a hammer" /></BpLayer>
      <BpLayer p={p} vh={vh} speed={-0.3} style={{ right: "6%", top: "58%", width: "26%", opacity: inn }}>
        <div style={{ transform: bpReduce() ? "none" : `rotate(${p * 300}deg)` }}><BpDrawing name="gear" alt="" /></div>
      </BpLayer>
      <BpLayer p={p} vh={vh} speed={0.3} style={{ left: "30%", top: "0%", width: "52%", height: "1.6%", minHeight: 6, background: BW.brass, transformOrigin: "left center", transform: `scaleX(${inn})` }} />
    </div>
  );
  return (
    <section ref={ref} style={{ position: "relative", minHeight: narrow ? "auto" : "135vh", padding: narrow ? "40px 20px 80px" : 0, overflow: "clip" }}>
      {narrow ? (
        <>
          <BpText n="01" tag="The tinkerer" lead="He couldn't stop" slab="tinkering." t={bbSeg(p, 0.05, 0.4)} text="Like most good ideas, this one was powered by a little obsession. A retired [[World War II engineer]] who couldn't leave a machine alone." />
          <div style={{ position: "relative", height: "90vw", marginTop: 30 }}>{collage}</div>
        </>
      ) : (
        <>
          <BpText n="01" tag="The tinkerer" lead="He couldn't stop" slab="tinkering." t={t} style={{ position: "absolute", left: "clamp(20px, 5vw, 64px)", top: "30%", maxWidth: 700 }} text="Like most good ideas, this one was powered by a little obsession. A retired [[World War II engineer]] who couldn't leave a machine alone." />
          <div style={{ position: "absolute", right: "3%", top: "14%", width: "52%", height: "72%" }}>{collage}</div>
        </>
      )}
    </section>
  );
}

function BpLake() {
  const [ref, { p, vw, vh }] = useBpProgress(false);
  const narrow = vw < 760;
  const t = bbSeg(p, 0.12, 0.5);
  const inn = bbOut(bbSeg(p, 0.05, 0.4));
  const sunRise = bbOut(bbSeg(p, 0.05, 0.55));
  const collage = (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <BpLayer p={p} vh={vh} speed={0.45} style={{ left: "38%", top: `${bbLerp(30, 0, sunRise)}%`, width: "46%", aspectRatio: "1", borderRadius: "50%", background: BW.clay, mixBlendMode: "multiply" }} />
      <BpLayer p={p} vh={vh} speed={0.2} style={{ left: "16%", top: "30%", width: "82%", transform: `rotate(1.5deg) translateX(${(1 - inn) * -14}%)`, opacity: inn }}><BpPhoto name="lake" /></BpLayer>
      <BpLayer p={p} vh={vh} speed={0.02} style={{ left: "0%", top: "8%", width: "62%", transform: `rotate(-2.5deg) translateY(${(1 - inn) * -16}%)`, opacity: inn }}><BpPhoto name="cabin" /></BpLayer>
      <BpLayer p={p} vh={vh} speed={-0.22} style={{ left: "34%", top: "66%", width: "56%", transform: `rotate(-4deg)`, opacity: bbSeg(p, 0.15, 0.35) }}><BpDrawing name="tackle" alt="Engraved drawing of fishing tackle: a reel, a jointed lure, line and a rod" /></BpLayer>
    </div>
  );
  const text = "He was also the grandfather of one of our founding partners. When he wasn't in the workshop, he was at his [[summer cabin]], out on the water with his friends.";
  return (
    <section ref={ref} style={{ position: "relative", minHeight: narrow ? "auto" : "140vh", padding: narrow ? "40px 20px 80px" : 0, overflow: "clip" }}>
      {/* a clay wedge sweeping up from the lower right */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: BW.clay, opacity: 0.92, mixBlendMode: "multiply", clipPath: `polygon(100% ${bbLerp(100, 72, bbOut(bbSeg(p, 0.2, 0.6)))}%, 100% 100%, ${bbLerp(100, 64, bbOut(bbSeg(p, 0.2, 0.6)))}% 100%)` }} />
      {narrow ? (
        <>
          <BpText n="02" tag="The cabin" lead="Summers" slab="on the lake." t={bbSeg(p, 0.05, 0.4)} text={text} />
          <div style={{ position: "relative", height: "100vw", marginTop: 30 }}>{collage}</div>
        </>
      ) : (
        <>
          <div style={{ position: "absolute", left: "4%", top: "12%", width: "52%", height: "76%" }}>{collage}</div>
          <BpText n="02" tag="The cabin" lead="Summers" slab="on the lake." t={t} style={{ position: "absolute", right: "clamp(20px, 5vw, 64px)", top: "30%", maxWidth: 520 }} text={text} />
        </>
      )}
    </section>
  );
}

function BpBoondocks() {
  const [ref, { p, vw, vh }] = useBpProgress(false);
  const narrow = vw < 760;
  const t = bbSeg(p, 0.1, 0.45);
  const inn = bbOut(bbSeg(p, 0.05, 0.4));
  const route = bbSeg(p, 0.3, 0.7);
  const tagO = bbSeg(p, 0.5, 0.6);
  const text = "The fishing was better on the next lake over. Getting there meant hauling a heavy boat through a long stretch of overgrown backcountry, the kind people call [[the boondocks]].";
  return (
    <section ref={ref} style={{ position: "relative", minHeight: narrow ? "auto" : "135vh", padding: narrow ? "40px 20px 60px" : 0, overflow: "clip" }}>
      <div style={narrow ? {} : { position: "absolute", left: "clamp(20px, 5vw, 64px)", top: "8%", maxWidth: 620, zIndex: 3 }}>
        <BpText n="03" tag="The problem" lead="The fishing was" slab="better over there." t={narrow ? bbSeg(p, 0.03, 0.3) : t} text={text} />
      </div>
      <div style={{ position: narrow ? "relative" : "absolute", left: 0, right: 0, top: narrow ? 0 : "30%", height: narrow ? "130vw" : "62%", marginTop: narrow ? 30 : 0 }}>
        <BpLayer p={p} vh={vh} speed={0.35} style={{ left: "-2%", top: "0%", width: narrow ? "80%" : "44%", transform: `rotate(-2deg) translateX(${(1 - inn) * -10}%)`, opacity: inn }}><BpPhoto name="pines" /></BpLayer>
        <BpLayer p={p} vh={vh} speed={0.05} style={{ left: narrow ? "8%" : "26%", top: narrow ? "22%" : "14%", width: narrow ? "92%" : "52%", transform: "rotate(1deg)", opacity: inn }}><BpPhoto name="brush" /></BpLayer>
        <BpLayer p={p} vh={vh} speed={-0.08} style={{ right: "-2%", top: narrow ? "56%" : "36%", width: narrow ? "78%" : "40%", transform: `rotate(-1.5deg) translateX(${(1 - inn) * 10}%)`, opacity: inn }}><BpPhoto name="lake2" /></BpLayer>
        {/* Map route across the collage */}
        <svg viewBox="0 0 1000 600" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", zIndex: 2 }} aria-hidden="true">
          <path d="M40,120 C220,60 300,330 470,300 S760,170 930,430" fill="none" stroke={BW.ink} strokeWidth="3.5" strokeDasharray="12 10" pathLength="1000" style={{ strokeDasharray: `12 10`, clipPath: `inset(0 ${(1 - route) * 100}% 0 0)` }} vectorEffect="non-scaling-stroke" />
          <circle cx="40" cy="120" r="9" fill={BW.clay} opacity={bbSeg(p, 0.28, 0.32)} />
          <circle cx="930" cy="430" r="9" fill={BW.clay} opacity={bbSeg(p, 0.66, 0.7)} />
        </svg>
        <div style={{ position: "absolute", left: narrow ? "10%" : "40%", top: narrow ? "46%" : "50%", zIndex: 3, opacity: tagO, transform: `translateY(${(1 - tagO) * 10}px)` }}><BpMapTag n="A">The boondocks</BpMapTag></div>
        <div style={{ position: "absolute", right: narrow ? "4%" : "6%", top: narrow ? "92%" : "88%", zIndex: 3, opacity: bbSeg(p, 0.62, 0.72) }}><BpMapTag n="B">The next lake over</BpMapTag></div>
      </div>
    </section>
  );
}

function BpMapTag({ n, children }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "stretch", fontFamily: BW.ffG, fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 700, whiteSpace: "nowrap" }}>
      <span style={{ background: BW.clay, color: BW.chalk50, padding: "7px 10px 6px" }}>{n}</span>
      <span style={{ background: BW.ink, color: BW.chalk50, padding: "7px 12px 6px" }}>{children}</span>
    </span>
  );
}

/* The Boondock Walker with the boat aboard, wheels turning */
function BpWalker({ roll = 0, boat = 1, boatY = 0, style }) {
  const spin = roll * 360;
  return (
    <div style={{ position: "relative", aspectRatio: "1342 / 684", ...style }}>
      <img src={`${BP_IMG}walker-paper.webp`} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", filter: "drop-shadow(0 8px 12px rgba(20,16,12,0.18))" }} />
      <img src={`${BP_IMG}walker-body.webp`} alt="The Boondock Walker carrying the boat" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      {[["rear", 150], ["front", 1087]].map(([k, cx]) => (
        <img key={k} src={`${BP_IMG}wheel-${k}.webp`} alt="" style={{ position: "absolute", left: `${((cx - 104) / 1342) * 100}%`, top: `${((528 - 104) / 684) * 100}%`, width: `${(208 / 1342) * 100}%`, transform: `rotate(${spin}deg)` }} />
      ))}
      <div style={{ position: "absolute", left: "1.5%", width: "80%", bottom: `${100 - 39.5 + 0}%`, aspectRatio: "1330 / 378", transform: `translateY(${28 + boatY}%)`, opacity: boat }}>
        <img src={`${BP_IMG}boat-paper.webp`} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", filter: "drop-shadow(0 8px 12px rgba(20,16,12,0.18))" }} />
        <img src={`${BP_IMG}boat.webp`} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      </div>
    </div>
  );
}

function BpPortage() {
  const [ref, { p, vw, vh }] = useBpProgress(true);
  const narrow = vw < 760;
  const travel = bbEase(bbSeg(p, 0.05, 0.95));
  const bob = bpReduce() ? 0 : Math.sin(p * 80) * 0.6;
  const t = bbSeg(p, 0.02, 0.4);
  const nameT = bbSeg(p, 0.35, 0.6);
  // Forest strip: photos repeated along a wide track that slides left.
  const track = ["pines", "brush", "pines", "brush", "pines"];
  return (
    <section ref={ref} data-bob-hero style={{ position: "relative", height: narrow ? "320vh" : "380vh" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: `url(${BP_IMG}paper.webp)`, backgroundSize: "cover" }} />
        {/* far layer */}
        <div style={{ position: "absolute", left: 0, top: narrow ? "38%" : "22%", display: "flex", gap: "2vw", width: "max-content", transform: `translateX(${-travel * (narrow ? 140 : 60)}vw)` }}>
          {track.map((n, i) => (
            <img key={i} src={`${BP_IMG}${n}.webp`} alt="" style={{ height: narrow ? "30vh" : "46vh", width: "auto", display: "block", transform: `rotate(${i % 2 ? 1.5 : -1.5}deg) translateY(${i % 2 ? 4 : -4}%)`, filter: "drop-shadow(0 10px 16px rgba(20,16,12,0.2))" }} />
          ))}
        </div>
        {/* near layer: a clay ground band moving faster */}
        <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: narrow ? "22%" : "20%", background: BW.clay, mixBlendMode: "multiply", opacity: 0.92 }} />
        <div aria-hidden="true" style={{ position: "absolute", left: 0, bottom: narrow ? "20%" : "18%", width: "300vw", height: 4, backgroundImage: `repeating-linear-gradient(90deg, ${BW.ink} 0 22px, transparent 22px 40px)`, transform: `translateX(${-travel * 120}vw)` }} />
        {/* The walker */}
        <div style={{ position: "absolute", left: narrow ? "4%" : "34%", bottom: narrow ? "19%" : "17%", width: narrow ? "92%" : "48%", transform: `translateY(${bob}%)` }}>
          <BpWalker roll={travel * 6} />
        </div>
        {/* Text */}
        <div style={{ position: "absolute", left: "clamp(20px, 5vw, 64px)", top: narrow ? 100 : "14%", zIndex: 3, maxWidth: narrow ? "calc(100% - 40px)" : 620 }}>
          <div style={{ opacity: bbSeg(t, 0, 0.2), marginBottom: 18 }}><BpTag n="05">The portage</BpTag></div>
          <BpHeadline lead="They called it" slab="the Boondock Walker." t={nameT} size={narrow ? 40 : "clamp(48px, 5.4vw, 92px)"} />
          <BpCaption t={bbSeg(p, 0.55, 0.75)} text="He and his friends [[walked the boat]] through the brush on it, and the contraption earned a name that stuck." />
        </div>
        {/* Progress along the route */}
        <div style={{ position: "absolute", right: "clamp(20px, 5vw, 64px)", bottom: narrow ? "6%" : "6%", left: narrow ? "clamp(20px, 5vw, 64px)" : "auto", width: narrow ? "auto" : 340, display: "flex", alignItems: "center", gap: 12, zIndex: 3 }}>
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

function BpNewWater() {
  const [ref, { p, vw, vh }] = useBpProgress(true);
  const narrow = vw < 760;
  const arrive = bbEase(bbSeg(p, 0.0, 0.3));
  const fold = bbEase(bbSeg(p, 0.35, 0.65));
  const launch = bbEase(bbSeg(p, 0.6, 0.85));
  const lakeIn = bbOut(bbSeg(p, 0.0, 0.35));
  const bob = bpReduce() ? 0 : Math.sin(p * 60) * 0.5 * launch;
  const t = bbSeg(p, 0.3, 0.6);
  return (
    <section ref={ref} data-bob-hero style={{ position: "relative", height: narrow ? "300vh" : "320vh" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: `url(${BP_IMG}paper.webp)`, backgroundSize: "cover" }} />
        {/* setting sun */}
        <div aria-hidden="true" style={{ position: "absolute", right: narrow ? "-20%" : "8%", top: `${bbLerp(6, 18, p)}%`, width: narrow ? "70vw" : "30vw", aspectRatio: "1", borderRadius: "50%", background: BW.clay, mixBlendMode: "multiply" }} />
        {/* the far lake: water only, rising up from the bottom */}
        <div aria-hidden="true" style={{ position: "absolute", left: "-2%", right: "-2%", bottom: 0, height: narrow ? "34%" : "44%", overflow: "hidden", transform: `translateY(${(1 - lakeIn) * 60}%)`, clipPath: "polygon(0 3%, 6% 0, 14% 2.5%, 23% 0.5%, 31% 3%, 40% 1%, 52% 3.5%, 61% 0.5%, 70% 2.5%, 79% 0, 88% 3%, 100% 1%, 100% 100%, 0 100%)" }}>
          <img src={`${BP_IMG}lake2-water.webp`} alt="" style={{ position: "absolute", left: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
        </div>
        {/* the walker arrives, folds, and the boat launches */}
        <div style={{ position: "absolute", left: `${bbLerp(-50, narrow ? 4 : 30, arrive)}%`, bottom: narrow ? "32%" : "42%", width: narrow ? "92%" : "46%", transform: `translateY(${bbLerp(0, narrow ? 30 : 38, launch) + bob}%)` }}>
          <div style={{ position: "relative", aspectRatio: "1342 / 684" }}>
            {/* the frame folds down into the boat */}
            <div style={{ position: "absolute", inset: 0, transformOrigin: "50% 42%", transform: `scale(${bbLerp(1, 0.22, fold)}) translateY(${fold * -40}%)`, opacity: 1 - bbSeg(p, 0.6, 0.66) }}>
              <BpWalker roll={arrive * 2} boat={0} />
            </div>
            <div style={{ position: "absolute", left: "1.5%", width: "80%", bottom: "60.5%", aspectRatio: "1330 / 378", transform: `translateY(${bbLerp(28, 70, fold)}%)` }}>
              <img src={`${BP_IMG}boat-paper.webp`} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", filter: "drop-shadow(0 8px 12px rgba(20,16,12,0.18))" }} />
              <img src={`${BP_IMG}boat.webp`} alt="The boat on the water, with the folded walker aboard" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
              {/* folded walker riding inside */}
              <img src={`${BP_IMG}walker.webp`} alt="" style={{ position: "absolute", left: "38%", top: "4%", width: "22%", opacity: bbSeg(p, 0.6, 0.66) }} />
            </div>
          </div>
        </div>
        {/* Text */}
        <div style={{ position: "absolute", left: "clamp(20px, 5vw, 64px)", top: narrow ? 100 : "14%", zIndex: 3, maxWidth: narrow ? "calc(100% - 40px)" : 560 }}>
          <div style={{ opacity: bbSeg(t, 0, 0.2), marginBottom: 18 }}><BpTag n="06">New water</BpTag></div>
          <BpHeadline lead="Then it" slab="folded up." t={t} size={narrow ? 48 : undefined} />
          <BpCaption t={bbSeg(p, 0.6, 0.8)} text="At the far shore it folded up small enough to [[ride along in the boat]], ready for the next lake." />
        </div>
      </div>
    </section>
  );
}

function BpClose() {
  const [ref, { p, vw, vh }] = useBpProgress(false);
  const narrow = vw < 760;
  const t = bbSeg(p, 0.15, 0.5);
  return (
    <section ref={ref} style={{ position: "relative", background: BW.ink, color: BW.chalk50, padding: narrow ? "100px 20px 110px" : "clamp(120px, 16vh, 180px) clamp(20px, 5vw, 64px)", overflow: "clip", borderBottom: `1.5px solid ${BW.ink}` }}>
      <BpLayer p={p} vh={vh} speed={0.4} style={{ right: narrow ? "-30%" : "-4%", top: "6%", width: narrow ? "80%" : "36%", opacity: 0.16 }}>
        <div style={{ transform: bpReduce() ? "none" : `rotate(${p * 160}deg)`, filter: "invert(1)" }}><img src={`${BP_IMG}gear.webp`} alt="" style={{ width: "100%", display: "block" }} /></div>
      </BpLayer>
      <div style={{ position: "relative", maxWidth: 1440, margin: "0 auto" }}>
        <div style={{ opacity: bbSeg(t, 0, 0.2), marginBottom: 20 }}><BpTag light>Why the name stuck</BpTag></div>
        <BpHeadline lead="It still describes" slab="the job." t={t} light size={narrow ? 48 : "clamp(60px, 7vw, 124px)"} />
        <p style={{ margin: "32px 0 0", maxWidth: 620, fontFamily: BW.ffSerif, fontSize: narrow ? 18 : "clamp(19px, 1.5vw, 23px)", lineHeight: 1.55, color: "rgba(251,247,238,0.86)", opacity: bbSeg(t, 0.6, 1) }}>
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
