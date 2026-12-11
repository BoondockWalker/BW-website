/* global React, BW */
/* Backstory motion test — beat 04, "Build."
   Patent-drawing + photo-collage style. Layers (paper, torn photos, sun,
   wedge, engraved machine, boat) move on scroll; the machine inks itself in
   part by part with numbered callouts, then the boat settles onto it. */

const BB_IMG = "assets/backstory/";
const bbClamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const bbSeg = (p, a, b) => bbClamp((p - a) / (b - a));
const bbEase = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const bbOut = (t) => 1 - Math.pow(1 - t, 3);
const bbIn = (p, a, b) => bbEase(bbSeg(p, a, b));
const bbLerp = (a, b, t) => a + (b - a) * t;

/* Machine parts, in % of the walker drawing (1342 × 684). Revealed in this
   order; each inks in from its own centre. */
const BB_PARTS = [
  { key: "wheels", label: "Four wheels", at: [0.3, 0.42], clips: ["circle(13% at 11.5% 77%)", "circle(12.5% at 81% 77%)"], origin: [[11.5, 77], [81, 77]], dot: [115, 395], to: [40, 486], side: "left" },
  { key: "motor", label: "Motor", at: [0.38, 0.5], clips: ["inset(37% 46% 21% 34%)"], origin: [[44, 58]], dot: [455, 235], to: [455, 70], side: "up" },
  { key: "gears", label: "Gears and chain", at: [0.46, 0.58], clips: ["inset(58% 60% 17% 9%)"], origin: [[24, 70]], dot: [300, 330], to: [300, 505], side: "down" },
  { key: "frame", label: "Steel frame", at: [0.54, 0.68], clips: ["inset(36% 19% 18% 3%)"], origin: [[40, 60]], dot: [190, 212], to: [300, 118], side: "up" },
  { key: "steer", label: "Steering", at: [0.64, 0.76], clips: ["inset(0% 0% 36% 74%)"], origin: [[88, 30]], dot: [930, 30], to: [800, -40], side: "left" },
];

function BBMarked({ text, t }) {
  const parts = text.split(/(\[\[[^\]]+\]\])/);
  let k = 0;
  return parts.map((s, i) => {
    const m = s.match(/^\[\[(.+)\]\]$/);
    if (!m) return <React.Fragment key={i}>{s}</React.Fragment>;
    const n = k++;
    const sweep = bbClamp(t * 1.6 - n * 0.3);
    return (
      <span key={i} style={{ backgroundImage: "linear-gradient(transparent 58%, rgba(196,74,42,0.34) 58%, rgba(196,74,42,0.34) 92%, transparent 92%)", backgroundRepeat: "no-repeat", backgroundSize: `${(sweep * 100).toFixed(1)}% 100%`, WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" }}>{m[1]}</span>
    );
  });
}

function BackstoryBuild() {
  const ref = React.useRef(null);
  const [p, setP] = React.useState(0);
  const [m, setM] = React.useState({ x: 0, y: 0 });
  const [vp, setVp] = React.useState({ w: 1440, h: 900 });

  React.useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setP(bbClamp(-r.top / Math.max(1, r.height - window.innerHeight)));
      setVp({ w: window.innerWidth, h: window.innerHeight });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);

  const reduce = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const onMove = (e) => { if (!reduce) setM({ x: (e.clientX / vp.w) * 2 - 1, y: (e.clientY / vp.h) * 2 - 1 }); };
  const depth = (k) => `translate3d(${(m.x * k).toFixed(1)}px, ${(m.y * k * 0.6).toFixed(1)}px, 0)`;

  const narrow = vp.w < 760;
  // The collage is composed on a 16:9 sheet that always covers the viewport.
  const sheetW = narrow ? vp.w * 1.35 : Math.max(vp.w, vp.h * (16 / 9));
  const sheetH = sheetW * (9 / 16);

  // Slow camera push across the whole beat
  // ...then pull back a little when the longer boat lands, so the whole rig fits
  const push = bbLerp(1.08, 1, bbEase(bbSeg(p, 0, 0.7))) - 0.14 * bbIn(p, 0.74, 0.9);
  const pan = bbLerp(2, -1.5, p);

  const sun = bbIn(p, -0.3, 0.12);
  const lake = bbIn(p, -0.25, 0.1);
  const pines = bbIn(p, -0.2, 0.14);
  const wedge = bbIn(p, -0.15, 0.18);
  const bar = bbIn(p, 0.0, 0.16);
  const sheetIn = bbIn(p, 0.04, 0.2);
  const sketch = bbIn(p, 0.16, 0.28);
  const boat = bbIn(p, 0.78, 0.92);
  const settle = bbSeg(p, 0.88, 0.96);
  const word = 1;
  const caption = bbSeg(p, 0.08, 0.18);
  const mark = bbSeg(p, 0.14, 0.5);

  const machine = { left: 38, top: 41, width: 54 };   // % of sheet
  const machineH = machine.width * (684 / 1342) * (16 / 9); // in % of sheet height
  const cradleY = machine.top + machineH * 0.395;
  const boatW = machine.width * 1.36;   // the boat is longer than the cart and overhangs both ends
  const boatLeft = machine.left - machine.width * 0.18;
  const boatH = boatW * (378 / 1330) * (16 / 9);
  const boatTop = cradleY - boatH * 0.72;
  const calloutFade = 1 - bbSeg(p, 0.8, 0.9);

  return (
    <section ref={ref} id="backstory-build" data-bob-hero style={{ position: "relative", height: "380vh" }}>
      <div onMouseMove={onMove} style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden", background: BW.chalk, backgroundImage: `url(${BB_IMG}paper.webp)`, backgroundSize: "cover" }}>
        {/* The sheet */}
        <div style={{ position: "absolute", left: "50%", top: narrow ? "70%" : "50%", width: sheetW, height: sheetH, transform: `translate(-50%, -50%) translateX(${pan}%) scale(${push})`, transformOrigin: "55% 60%" }}>
          {/* Paper */}
          <div style={{ position: "absolute", inset: "-4%", backgroundImage: `url(${BB_IMG}paper.webp)`, backgroundSize: "cover", backgroundPosition: "center" }} />

          {/* Sun */}
          <div style={{ position: "absolute", right: "9%", top: "5%", width: "33%", aspectRatio: "1", borderRadius: "50%", background: BW.clay, transform: `${depth(10)} translateY(${(1 - sun) * 18}%) scale(${bbLerp(0.86, 1, sun)})`, opacity: bbLerp(0, 1, sun), mixBlendMode: "multiply" }} />

          <div aria-hidden="true" style={{ position: "absolute", right: "9%", top: "5%", width: "33%", aspectRatio: "1", borderRadius: "50%", backgroundImage: `radial-gradient(rgba(20,16,12,0.5) 28%, transparent 31%)`, backgroundSize: "9px 9px", mixBlendMode: "multiply", opacity: sun * 0.35, transform: `${depth(10)} translateY(${(1 - sun) * 18}%) scale(${bbLerp(0.86, 1, sun)})` }} />
          {/* Lake photo, torn */}
          <img src={`${BB_IMG}lake.webp`} alt="" style={{ position: "absolute", right: "-2%", top: "38%", width: "47%", transform: `${depth(16)} translateX(${(1 - lake) * 30}%) rotate(${bbLerp(4, 1.2, lake)}deg)`, opacity: lake, mixBlendMode: "multiply", filter: "contrast(1.05)" }} />

          {/* Pines photo, torn */}
          <img src={`${BB_IMG}pines.webp`} alt="" style={{ position: "absolute", left: "31%", top: "2%", width: "34%", transform: `${depth(22)} translate(${(1 - pines) * -26}%, ${(1 - pines) * -14}%) rotate(${bbLerp(-6, -2.2, pines)}deg)`, opacity: pines, mixBlendMode: "multiply" }} />

          {/* Red wedge */}
          <div style={{ position: "absolute", inset: 0, background: BW.clay, mixBlendMode: "multiply", opacity: 0.92, clipPath: `polygon(0% ${bbLerp(100, 70, wedge)}%, ${bbLerp(0, 40, wedge)}% 100%, 0% 100%)`, transform: depth(6) }} />

          {/* Brass bar */}
          <div style={{ position: "absolute", left: "48%", top: "9%", width: "44%", height: "1.4%", background: BW.brass, transformOrigin: "left center", transform: `${depth(12)} scaleX(${bar})`, mixBlendMode: "multiply" }} />

          {/* Graph-paper patent sheet behind the machine */}
          <img src={`${BB_IMG}graph.webp`} alt="" style={{ position: "absolute", left: "27%", top: "16%", width: "72%", transform: `${depth(8)} rotate(${bbLerp(4, -1.5, sheetIn)}deg) translateY(${(1 - sheetIn) * 30}%)`, opacity: sheetIn, filter: "drop-shadow(0 14px 22px rgba(20,16,12,0.22))" }} />
          <img src={`${BB_IMG}tape-1.webp`} alt="" style={{ position: "absolute", left: "26%", top: "14%", width: "8%", transform: `rotate(-24deg) ${depth(8)}`, opacity: sheetIn * 0.88 }} />
          <img src={`${BB_IMG}tape-3.webp`} alt="" style={{ position: "absolute", left: "91%", top: "13.5%", width: "8%", transform: `rotate(20deg) ${depth(8)}`, opacity: sheetIn * 0.88 }} />
          {/* Giant chapter numeral, halftone */}
          <div aria-hidden="true" style={{ position: "absolute", left: "1%", bottom: "-14%", fontFamily: BW.ffD, fontWeight: 800, fontSize: sheetW * 0.3, lineHeight: 0.8, letterSpacing: "-0.06em", backgroundImage: `radial-gradient(${BW.ink} 32%, transparent 34%)`, backgroundSize: "7px 7px", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", opacity: 0.55, transform: depth(3) }}>04</div>
          {/* Cut-paper backing for the machine (sits behind the boat) */}
          <div style={{ position: "absolute", left: `${machine.left}%`, top: `${machine.top}%`, width: `${machine.width}%`, aspectRatio: "1342 / 684", transform: depth(4) }}>
            <img src={`${BB_IMG}walker-paper.webp`} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: sketch, filter: "drop-shadow(0 6px 10px rgba(20,16,12,0.16))", WebkitMaskImage: `linear-gradient(90deg, #000 ${sketch * 100}%, transparent ${sketch * 100 + 8}%)`, maskImage: `linear-gradient(90deg, #000 ${sketch * 100}%, transparent ${sketch * 100 + 8}%)` }} />
          </div>
          {/* The boat settles onto the cradles */}
          <div style={{ position: "absolute", left: `${boatLeft}%`, top: `${boatTop}%`, width: `${boatW}%`, aspectRatio: "1330 / 378", opacity: boat, transform: `${depth(4)} translateY(${(1 - boat) * -55}%) rotate(${bbLerp(-3, 0, boat) + Math.sin(settle * Math.PI) * 0.6}deg)`, transformOrigin: "50% 100%" }}>
            <img src={`${BB_IMG}boat-paper.webp`} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", filter: "drop-shadow(0 8px 12px rgba(20,16,12,0.2))" }} />
            <img src={`${BB_IMG}boat.webp`} alt="Patent-style drawing of an aluminum fishing boat" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
          </div>
          {/* The Boondock Walker, inking itself in */}
          <div style={{ position: "absolute", left: `${machine.left}%`, top: `${machine.top}%`, width: `${machine.width}%`, aspectRatio: "1342 / 684", transform: depth(4) }}>
            <img src={`${BB_IMG}walker-sketch.webp`} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: sketch, WebkitMaskImage: `linear-gradient(90deg, #000 ${sketch * 100}%, transparent ${sketch * 100 + 8}%)`, maskImage: `linear-gradient(90deg, #000 ${sketch * 100}%, transparent ${sketch * 100 + 8}%)` }} />
            {BB_PARTS.map((part) => {
              const t = bbIn(p, part.at[0], part.at[1]);
              if (t <= 0) return null;
              return part.clips.map((clip, j) => {
                const [ox, oy] = part.origin[j];
                const r = t * 70;
                const mask = `radial-gradient(circle at ${ox}% ${oy}%, #000 ${r}%, transparent ${r + 6}%)`;
                return (
                  <div key={part.key + j} style={{ position: "absolute", inset: 0, clipPath: clip }}>
                    <img src={`${BB_IMG}walker.webp`} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", WebkitMaskImage: mask, maskImage: mask }} />
                  </div>
                );
              });
            })}
            {/* Final pass so nothing outside the part regions is missed */}
            <img src={`${BB_IMG}walker.webp`} alt="Patent-style drawing of the Boondock Walker: a steel frame on four spoked wheels, with a small motor, chain-driven gears and a steering tiller" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: bbIn(p, 0.72, 0.8) }} />

            {/* Callouts */}
            <svg viewBox="0 0 1000 510" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", opacity: calloutFade }} aria-hidden="true">
              {BB_PARTS.map((part, i) => {
                const t = bbSeg(p, part.at[0] + 0.04, part.at[1]);
                if (t <= 0) return null;
                const [x1, y1] = part.dot;
                const [x2, y2] = part.to;
                const len = Math.hypot(x2 - x1, y2 - y1);
                const anchor = part.side === "left" ? "end" : part.side === "right" ? "start" : "middle";
                const tx = x2 + (part.side === "left" ? -16 : part.side === "right" ? 16 : 0);
                const ty = y2 + (part.side === "up" ? -14 : part.side === "down" ? 30 : 6);
                return (
                  <g key={part.key}>
                    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={BW.ink} strokeWidth="1.4" strokeDasharray={len} strokeDashoffset={len * (1 - bbOut(t))} />
                    <circle cx={x1} cy={y1} r={6 * bbOut(bbSeg(t, 0, 0.3))} fill={BW.clay} />
                    {(() => {
                      const label = part.label.toUpperCase();
                      const w = label.length * 10.2 + 52;
                      const h = 30;
                      const bx = part.side === "left" ? x2 - w : part.side === "right" ? x2 : x2 - w / 2;
                      const by = part.side === "up" ? y2 - h : part.side === "down" ? y2 : y2 - h / 2;
                      const o = bbOut(bbSeg(t, 0.55, 0.85));
                      return (
                        <g opacity={o} transform={`translate(${bx},${by})`}>
                          <rect x="0" y="0" width={w * o} height={h} fill={BW.ink} />
                          <rect x="0" y="0" width="30" height={h} fill={BW.clay} />
                          <text x="15" y="20" textAnchor="middle" fontFamily={BW.ffG} fontSize="14" fontWeight="700" fill={BW.chalk50}>{i + 1}</text>
                          <text x="42" y="20.5" fontFamily={BW.ffG} fontSize="14" letterSpacing="1.6" fontWeight="700" fill={BW.chalk50} opacity={bbSeg(t, 0.75, 1)}>{label}</text>
                        </g>
                      );
                    })()}
                  </g>
                );
              })}
            </svg>
          </div>

        </div>

        {/* Type layer */}
        <div style={{ position: "absolute", left: "clamp(20px, 5vw, 64px)", ...(narrow ? { top: 96 } : { top: "24%" }), maxWidth: narrow ? "calc(100% - 40px)" : "min(27vw, 400px)", zIndex: 2 }}>
          <div style={{ fontFamily: BW.ffG, fontSize: narrow ? 12 : 13, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700, color: BW.ink, marginBottom: 18, opacity: word, display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ background: BW.ink, color: BW.chalk50, padding: "5px 8px 4px" }}>04</span> The build
          </div>
          <h2 style={{ margin: 0, fontFamily: BW.ffD, fontWeight: 650, fontVariationSettings: '"opsz" 144, "SOFT" 0, "wght" 650', fontSize: narrow ? 56 : "clamp(64px, 6.4vw, 112px)", lineHeight: 0.92, letterSpacing: "-0.035em", color: BW.ink }}>
            {["He", "built"].map((w, i) => {
              const t = bbOut(bbSeg(p, -0.12 + i * 0.03, -0.02 + i * 0.03));
              return (
                <span key={w} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom", padding: "0 0.06em 0.12em 0", margin: "0 0 -0.12em 0" }}>
                  <span style={{ display: "inline-block", transform: `translateY(${(1 - t) * 110}%)` }}>{w}&nbsp;</span>
                </span>
              );
            })}
            <br />
            <span style={{ position: "relative", display: "inline-block", marginTop: "0.08em", padding: "0.02em 0.14em 0.1em", lineHeight: 0.95 }}>
              <span aria-hidden="true" style={{ position: "absolute", inset: 0, background: BW.clay, transformOrigin: "left center", transform: `scaleX(${bbOut(bbSeg(p, 0.0, 0.08))})` }} />
              <span style={{ position: "relative", color: BW.chalk50, opacity: bbSeg(p, 0.05, 0.1), display: "inline-block", transform: `translateX(${(1 - bbOut(bbSeg(p, 0.05, 0.11))) * -10}px)` }}>something.</span>
            </span>
          </h2>
          <p style={{ margin: "28px 0 0", fontFamily: BW.ffSerif, fontSize: narrow ? 16 : "clamp(17px, 1.35vw, 20px)", lineHeight: 1.55, color: BW.inkH, opacity: caption * (1 - bbSeg(p, 0.76, 0.84)), transform: `translateY(${(1 - caption) * 14}px)`, background: "rgba(244,236,218,0.9)", padding: "12px 16px 14px", boxShadow: "0 1px 0 rgba(20,16,12,0.08)" }}>
            <BBMarked t={mark} text="To do the hauling, he put together [[four wheels]], a motor, a set of gears and a chain, a steel frame to carry the boat, and [[a way to steer]]." />
          </p>
        </div>
      </div>
    </section>
  );
}

window.BackstoryBuild = BackstoryBuild;
