/* global React, BW, BW_CAPABILITIES */
/* Capabilities — Growth Loop, Catalog, Evidence, Process, CTA. */

/* §04 — The engagement loop. A quiet horizontal five-step strip
   framing BW across the whole modern-buyer arc, not just the top
   of the funnel. One editorial line + Discover → Attract → Engage
   → Convert → Retain. Chalk surface, clay step numbers.

   Animation: a light continuously pulses through 01 → 02 → 03 → 04
   → 05 on ~5s loop, so the "loop" visibly loops. Top accent bar
   brightens, number swells, arrow glides. Pauses on prefers-reduced-
   motion. */
function CapGrowthLoop() {
  const isMobile = useMediaQuery("(max-width: 900px)");
  const d = BW_CAPABILITIES.growthLoop;
  const stepColors = [BW.clay, BW.clay, BW.plum, BW.plum, BW.forest];
  const steps = d.steps.length;
  const loopDur = 5000;             // ms for a full lap
  const perStep = loopDur / steps;  // 1000ms per station
  return (
    <section style={{ background: BW.chalk, color: BW.ink, fontFamily: BW.ffG, borderBottom: `1.5px solid ${BW.ink}` }}>
      <style>{`
        /* Each step wears a shared pulse animation, delayed so the
           light hands off round the loop. Base state is quiet; the
           lit keyframe brightens the top bar, lifts the numeral, and
           drags a glint across the bottom rule. */
        .bdw-loop-step { position: relative; transition: background-color 600ms ease; }
        .bdw-loop-step.lit { background-color: #FBF7EE; }
        .bdw-loop-step .bdw-loop-bar   { transition: transform 420ms cubic-bezier(.2,.7,.2,1), filter 420ms; transform-origin: left; }
        .bdw-loop-step .bdw-loop-num   { transition: transform 420ms cubic-bezier(.2,.7,.2,1); }
        .bdw-loop-step .bdw-loop-arrow { transition: transform 420ms cubic-bezier(.2,.7,.2,1), opacity 420ms; }
        .bdw-loop-step .bdw-loop-glint {
          position: absolute; left: 0; bottom: -1.5px; height: 2px;
          width: 100%; background: linear-gradient(90deg, transparent 0%, currentColor 50%, transparent 100%);
          opacity: 0; transform: translateX(-30%);
        }
        .bdw-loop-step.lit .bdw-loop-bar   { transform: scaleX(1.18); filter: brightness(1.12) saturate(1.1); }
        .bdw-loop-step.lit .bdw-loop-num   { transform: translateY(-3px); }
        .bdw-loop-step.lit .bdw-loop-arrow { transform: translateX(6px); opacity: 1; }
        .bdw-loop-step .bdw-loop-glint { display: none; }

        @keyframes bdw-loop-glint {
          0%   { opacity: 0; transform: translateX(-30%); }
          40%  { opacity: 0.9; }
          100% { opacity: 0; transform: translateX(40%); }
        }

        /* Runner — tiny dot slides across the top rule, so the pulse
           is visible between stations too. */
        .bdw-loop-runner {
          position: absolute; top: -4px; left: 0; width: 8px; height: 8px;
          border-radius: 50%; background: currentColor;
          box-shadow: 0 0 0 4px rgba(20, 16, 12, 0.08);
          margin-left: -4px;
          pointer-events: none;
        }
        @keyframes bdw-loop-runner {
          0%   { left: 0%;    background: #C44A2A; box-shadow: 0 0 0 4px rgba(196,74,42,0.14); }
          20%  { left: 20%;   background: #C44A2A; box-shadow: 0 0 0 4px rgba(196,74,42,0.14); }
          40%  { left: 40%;   background: #5E2638; box-shadow: 0 0 0 4px rgba(94,38,56,0.14); }
          60%  { left: 60%;   background: #5E2638; box-shadow: 0 0 0 4px rgba(94,38,56,0.14); }
          80%  { left: 80%;   background: #2E4626; box-shadow: 0 0 0 4px rgba(46,70,38,0.14); }
          100% { left: 100%;  background: #2E4626; box-shadow: 0 0 0 4px rgba(46,70,38,0.14); }
        }

        @media (prefers-reduced-motion: reduce) {
          .bdw-loop-step, .bdw-loop-step .bdw-loop-bar, .bdw-loop-step .bdw-loop-num, .bdw-loop-step .bdw-loop-arrow { transition: none; transform: none; }
          .bdw-loop-step.lit { background-color: transparent; }
          .bdw-loop-step .bdw-loop-glint, .bdw-loop-runner { animation: none; opacity: 0; }
        }
      `}</style>

      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "clamp(64px, 9vw, 120px) clamp(20px, 5vw, 64px)" }}>
        <Reveal kind="rise" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 28, flexWrap: "wrap" }}>
          <span>{d.eyebrow.split(" / ")[0]}</span>
          <span style={{ width: 28, height: 1, background: BW.clay }} />
          <span>{d.eyebrow.split(" / ")[1]}</span>
        </Reveal>

        <Reveal kind="rise" delay={120} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.4fr 1fr", gap: isMobile ? 24 : 80, alignItems: "end", marginBottom: 56 }}>
          <h2 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(40px, 7vw, 80px)", lineHeight: 0.98, letterSpacing: "-0.02em", margin: 0, color: BW.inkH }}>
            {d.title} <em style={{ color: BW.clay, fontStyle: "italic", fontWeight: 400 }}>{d.italic}</em>
          </h2>
          <p style={{ fontFamily: BW.ffSerif, fontSize: 17, lineHeight: 1.6, color: BW.ink2, margin: 0, maxWidth: "42ch" }}>
            {d.standfirst}
          </p>
        </Reveal>

        <LoopBand steps={d.steps} stepColors={stepColors} isMobile={isMobile} perStep={perStep} loopDur={loopDur} />
      </div>
    </section>
  );
}

/* LoopBand — the animated row. Keeps the active index in a state
   that ticks through the stations, which drives the `.lit` class. */
function LoopBand({ steps, stepColors, isMobile, perStep, loopDur }) {
  // One clock drives both the runner dot and the lit step, so the
  // highlighted station is always the one the dot is crossing.
  const [lit, setLit] = React.useState(0);
  const runner = React.useRef(null);
  React.useEffect(() => {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t0 = performance.now();
    let raf = 0, last = -1;
    const tick = (now) => {
      const t = (now - t0) % loopDur;
      const i = Math.min(steps.length - 1, Math.floor(t / perStep));
      if (runner.current) {
        runner.current.style.left = `${(t / loopDur) * 100}%`;
        runner.current.style.background = stepColors[i] || BW.clay;
      }
      if (i !== last) { last = i; setLit(i); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [steps.length, perStep, loopDur]);

  return (
    <Reveal kind="cascade" delay={240} stagger={80} style={{
      position: "relative",
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "repeat(5, 1fr)",
      gap: isMobile ? 16 : 0,
      borderTop: `1px solid ${BW.ruleL}`,
    }}>
      {/* The traveling runner — rides along the top rule; desktop only. */}
      {!isMobile && <span aria-hidden ref={runner} className="bdw-loop-runner" />}

      {steps.map((s, i) => {
        const c = stepColors[i] || BW.clay;
        const last = i === steps.length - 1;
        const on = i === lit;
        return (
          <div
            key={s.n}
            className={`bdw-loop-step${on ? " lit" : ""}`}
            style={{
              color: c, // used by glint + runner currentColor
              padding: "28px clamp(16px, 2.5vw, 28px) 32px",
              borderRight: !isMobile && !last ? `1px solid ${BW.ruleL}` : "none",
              borderBottom: isMobile && !last ? `1px solid ${BW.ruleL}` : "none",
              display: "flex", flexDirection: "column", gap: 10,
            }}
          >
            <span aria-hidden className="bdw-loop-bar" style={{ position: "absolute", top: 0, left: 0, width: 56, height: 3, background: c }} />
            <span aria-hidden className="bdw-loop-glint" />
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
              <span className="bdw-loop-num" style={{ fontFamily: BW.ffG, fontSize: 26, fontWeight: 700, color: c, letterSpacing: "-0.02em", lineHeight: 0.9, display: "inline-block" }}>{s.n}</span>
              {!last && !isMobile && (
                <span aria-hidden className="bdw-loop-arrow" style={{ fontFamily: BW.ffM, fontSize: 18, color: on ? c : BW.ink3, lineHeight: 1, opacity: on ? 1 : 0.6, display: "inline-block" }}>→</span>
              )}
            </div>
            <h3 style={{ fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: 28, lineHeight: 1.05, letterSpacing: "-0.02em", margin: "6px 0 0", color: BW.inkH }}>
              {s.t}.
            </h3>
            <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.ink3, fontWeight: 700 }}>
              {s.sub}
            </div>
          </div>
        );
      })}
    </Reveal>
  );
}

/* §05 — Service catalog. Three columns, dense. Newspaper-classifieds vibe. */
function CapCatalog() {
  const isMobile = useMediaQuery("(max-width: 900px)");
  const d = BW_CAPABILITIES.catalog;
  const colorByHead = { Brand: BW.clay, Demand: BW.plum, Lab: BW.forest };

  return (
    <section style={{ background: BW.chalk50, color: BW.ink, fontFamily: BW.ffG, borderBottom: `1.5px solid ${BW.ink}` }}>
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "clamp(64px, 9vw, 120px) clamp(20px, 5vw, 64px)" }}>
        <Reveal kind="rise" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 28, flexWrap: "wrap" }}>
          <span>{d.eyebrow.split(" / ")[0]}</span>
          <span style={{ width: 28, height: 1, background: BW.clay }} />
          <span>{d.eyebrow.split(" / ")[1]}</span>
        </Reveal>

        <Reveal kind="rise" delay={120} style={{ display: "grid", gridTemplateColumns: isMobile || !d.note ? "1fr" : "1.4fr 1fr", gap: isMobile ? 32 : 80, alignItems: "end", marginBottom: 56 }}>
          <h2 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(40px, 7vw, 80px)", lineHeight: 0.98, letterSpacing: "-0.02em", margin: 0, color: BW.inkH }}>
            {d.title} Hire us for <em style={{ color: BW.clay, fontStyle: "italic", fontWeight: 400 }}>{d.italic}</em> {d.after}
          </h2>
          {d.note && (
            <p style={{ fontFamily: BW.ffSerif, fontSize: 17, lineHeight: 1.6, color: BW.ink2, margin: 0, maxWidth: "40ch" }}>
              {d.note}
            </p>
          )}
        </Reveal>

        <Reveal kind="rise" delay={240} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", borderTop: `1.5px solid ${BW.ink}` }}>
          {d.columns.map((col, i) => {
            const c = colorByHead[col.head] || BW.clay;
            return (
              <div key={col.head} style={{ borderRight: !isMobile && i < 2 ? `1px solid ${BW.ruleL}` : "none", borderBottom: isMobile && i < 2 ? `1px solid ${BW.ruleL}` : "none", padding: "32px clamp(16px, 3vw, 28px)" }}>
                <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 24 }}>
                  <h3 style={{ fontFamily: BW.ffG, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", fontWeight: 700, color: c, margin: 0 }}>{col.head}</h3>
                  <span style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", color: BW.ink3, fontWeight: 600 }}>{String(col.items.length).padStart(2, "0")} services</span>
                </div>
                <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                  {col.items.map((it, j) => {
                    const isObj = typeof it === "object" && it !== null;
                    const label = isObj ? it.label : it;
                    const href  = isObj ? it.href  : null;
                    return (
                      <li key={label} style={{ display: "flex", alignItems: "baseline", gap: 14, padding: "12px 0", borderBottom: j < col.items.length - 1 ? `1px solid ${BW.ruleL}` : "none" }}>
                        <span style={{ fontFamily: BW.ffM, fontSize: 10, color: c, letterSpacing: "0.18em", fontWeight: 700, minWidth: 20 }}>{String(j + 1).padStart(2, "0")}</span>
                        <span style={{ fontFamily: BW.ffSerif, fontSize: 17, color: BW.ink, lineHeight: 1.4 }}>
                          {href ? (
                            <a href={href} style={{ color: BW.ink, textDecoration: "none", borderBottom: `1px solid ${c}`, paddingBottom: 1 }}>{label}</a>
                          ) : label}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

/* AnimatedStat — parse a stat string ("3×", "+180%", "10") into
   prefix / number / suffix and hand the numeric part to CountUp.
   Falls back to the raw value when no number is found. */
function AnimatedStat({ value }) {
  const m = String(value).match(/^([^\d\-.]*)(-?[\d.,]+)(.*)$/);
  if (!m) return <>{value}</>;
  const prefix = m[1] || "";
  const num = parseFloat(m[2].replace(/,/g, ""));
  const suffix = m[3] || "";
  if (!isFinite(num)) return <>{value}</>;
  const decimals = (m[2].split(".")[1] || "").length;
  return <CountUp to={num} prefix={prefix} suffix={suffix} decimals={decimals} duration={1600} />;
}

/* §05 — Evidence. Stats + pull-quote on ink. */
function CapEvidence() {
  const isMobile = useMediaQuery("(max-width: 900px)");
  const d = BW_CAPABILITIES.evidence;
  const colors = { clay: BW.clay300, plum: BW.brass, forest: BW.clay300 };

  return (
    <section style={{ background: BW.ink, color: BW.chalk, fontFamily: BW.ffG, borderBottom: `1.5px solid ${BW.ink}`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(244,236,218,0.025) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "screen", pointerEvents: "none" }} />
      <div style={{ position: "relative", maxWidth: 1440, margin: "0 auto", padding: "clamp(64px, 9vw, 120px) clamp(20px, 5vw, 64px)" }}>
        <Reveal kind="rise">
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay300, fontWeight: 700, marginBottom: 28, flexWrap: "wrap" }}>
            <span>{d.eyebrow.split(" / ")[0]}</span>
            <span style={{ width: 28, height: 1, background: BW.clay300 }} />
            <span>{d.eyebrow.split(" / ")[1]}</span>
          </div>
          <h2 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(40px, 7vw, 80px)", lineHeight: 0.98, letterSpacing: "-0.02em", margin: "0 0 56px", color: BW.chalk, maxWidth: 1100 }}>
            {d.title} <em style={{ color: BW.clay300, fontStyle: "italic", fontWeight: 400 }}>{d.italic}</em>
          </h2>
        </Reveal>

        <style>{`
          /* Brass sweep lives in its own 2px-tall wrapper pinned to the
             bottom of each tile. That wrapper clips the translating
             gradient so it doesn't leak outside the tile — and the tile
             itself needs NO overflow:hidden, so tall glyphs like the
             % ascender aren't cropped. */
          .bdw-stat { position: relative; }
          .bdw-stat-sweep-track {
            position: absolute; left: 0; right: 0; bottom: 0; height: 2px;
            overflow: hidden; pointer-events: none;
          }
          .bdw-stat-sweep {
            position: absolute; inset: 0;
            background: linear-gradient(90deg, transparent 0%, #C8962B 50%, transparent 100%);
            transform: translateX(-110%);
            transition: transform 1400ms cubic-bezier(.22,.61,.36,1);
          }
          [data-rv].on .bdw-stat .bdw-stat-sweep { transform: translateX(110%); }
          @media (prefers-reduced-motion: reduce) {
            .bdw-stat-sweep-track { display: none; }
          }
        `}</style>
        <Reveal kind="rise" delay={140} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", borderTop: `1px solid rgba(244,236,218,0.18)`, borderBottom: `1px solid rgba(244,236,218,0.18)` }}>
          {d.stats.map((s, i) => (
            <div key={i} className="bdw-stat" style={{ borderRight: !isMobile && i < d.stats.length - 1 ? `1px solid rgba(244,236,218,0.18)` : "none", borderBottom: isMobile && i < d.stats.length - 1 ? `1px solid rgba(244,236,218,0.18)` : "none", padding: "44px clamp(16px, 3vw, 28px)", display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ fontFamily: BW.ffG, fontSize: "clamp(72px, 12vw, 144px)", fontWeight: 700, color: colors[s.c] || BW.clay300, letterSpacing: "-0.05em", lineHeight: 1.05, paddingTop: 6 }}>
                <AnimatedStat value={s.v} />
              </div>
              <div style={{ fontFamily: BW.ffSerif, fontSize: 16, lineHeight: 1.5, color: BW.chalk2, maxWidth: "32ch" }}>{s.k}</div>
              <div aria-hidden="true" className="bdw-stat-sweep-track"><span className="bdw-stat-sweep" /></div>
            </div>
          ))}
        </Reveal>

        {/* Pull-quote */}
        <Reveal kind="rise" delay={260} style={{ marginTop: 64, display: "grid", gridTemplateColumns: isMobile ? "1fr" : "auto 1fr", gap: isMobile ? 24 : 56, alignItems: "start" }}>
          <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.chalk3, fontWeight: 600, lineHeight: 1.5, paddingTop: 8 }}>
            From the<br />field<br />— 2025
          </div>
          <blockquote style={{ margin: 0, padding: 0, position: "relative" }}>
            <span aria-hidden="true" style={{ position: "absolute", right: "100%", top: 0, marginRight: "0.15em", fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(28px, 4.5vw, 48px)", lineHeight: 1.18, color: BW.clay300 }}>“</span>
            <p style={{ fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(28px, 4.5vw, 48px)", lineHeight: 1.18, letterSpacing: "-0.02em", color: BW.chalk, margin: 0, maxWidth: "30ch", textAlign: "left" }}>
              {d.pull.quote}
              <span style={{ color: BW.clay300, marginLeft: "0.15em" }}>”</span>
            </p>
            <footer style={{ marginTop: 24, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.brass, fontWeight: 700 }}>
              — {d.pull.attrib}
            </footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}

/* §06 — GUIDE process. Interactive: hover/click letters to focus a step.
   The five letters are oversized "tabs"; one is always active.
   Auto-progresses through all five on first view; pauses on user interaction. */
function CapProcess() {
  const isMobile = useMediaQuery("(max-width: 900px)");
  const d = BW_CAPABILITIES.process;
  const [active, setActive] = React.useState(0);
  const [userTouched, setUserTouched] = React.useState(false);

  // Auto-advance until user interacts
  React.useEffect(() => {
    if (userTouched) return;
    const id = setInterval(() => setActive(a => (a + 1) % d.steps.length), 3200);
    return () => clearInterval(id);
  }, [userTouched, d.steps.length]);

  const select = (i) => { setActive(i); setUserTouched(true); };

  const cur = d.steps[active];

  return (
    <section style={{ background: BW.chalk50, color: BW.ink, fontFamily: BW.ffG, borderBottom: `1.5px solid ${BW.ink}`, position: "relative", overflow: "hidden" }}>
      {/* paper grain */}
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(20,16,12,0.04) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "multiply", pointerEvents: "none" }} />
      <div style={{ position: "relative", maxWidth: 1440, margin: "0 auto", padding: "clamp(64px, 9vw, 120px) clamp(20px, 5vw, 64px)" }}>
        <Reveal kind="rise">
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 28, flexWrap: "wrap" }}>
            <span>{d.eyebrow.split(" / ")[0]}</span>
            <span style={{ width: 28, height: 1, background: BW.clay }} />
            <span>{d.eyebrow.split(" / ")[1]}</span>
          </div>

          {/* HEADER + INTRO */}
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.4fr 1fr", gap: isMobile ? 32 : 80, alignItems: "end", marginBottom: isMobile ? 40 : 64 }}>
            <h2 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(40px, 7vw, 80px)", lineHeight: 0.98, letterSpacing: "-0.02em", margin: 0, color: BW.inkH }}>
              {d.title} <em style={{ color: BW.clay, fontStyle: "italic", fontWeight: 400 }}>{d.italic}</em> {d.after}
            </h2>
            <p style={{ fontFamily: BW.ffSerif, fontSize: 17, lineHeight: 1.6, color: BW.ink2, margin: 0, maxWidth: "44ch" }}>
              {d.standfirst}
            </p>
          </div>
        </Reveal>

        {/* INTERACTIVE TABLET — big letters as tabs, detail panel below */}
        <Reveal kind="rise" delay={180} style={{ borderTop: `1.5px solid ${BW.ink}`, borderBottom: `1.5px solid ${BW.ink}` }}>
          {/* Letter tab row */}
          <div role="tablist" aria-label="GUIDE steps" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", borderBottom: `1px solid ${BW.ruleL}` }}>
            {d.steps.map((st, i) => {
              const isActive = i === active;
              return (
                <button
                  key={st.letter}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`guide-panel-${i}`}
                  onClick={() => select(i)}
                  onMouseEnter={() => select(i)}
                  onFocus={() => select(i)}
                  style={{
                    appearance: "none", border: "none", background: isActive ? BW.ink : "transparent",
                    color: isActive ? BW.chalk50 : BW.ink,
                    borderRight: i < d.steps.length - 1 ? `1px solid ${BW.ruleL}` : "none",
                    padding: isMobile ? "16px 4px 18px" : "28px 8px 32px",
                    display: "flex", flexDirection: "column", alignItems: "center", gap: isMobile ? 6 : 12,
                    cursor: "pointer",
                    transition: "background 240ms cubic-bezier(.2,.7,.2,1), color 240ms",
                    fontFamily: "inherit", outline: "none", position: "relative",
                  }}
                >
                  {/* progress hairline at bottom of active tab */}
                  {isActive && (
                    <span aria-hidden style={{
                      position: "absolute", left: 0, bottom: -1, height: 2, background: BW.clay,
                      animation: userTouched ? "none" : "guide-progress 3200ms linear forwards",
                      width: userTouched ? "100%" : 0,
                    }} />
                  )}
                  <span style={{ fontFamily: BW.ffM, fontSize: isMobile ? 9 : 10, letterSpacing: "0.22em", color: isActive ? BW.clay300 : BW.ink3, fontWeight: 600 }}>{st.n}</span>
                  <span style={{
                    fontFamily: BW.ffD, fontWeight: 400, fontStyle: "italic",
                    fontSize: "clamp(56px, 12vw, 168px)", lineHeight: 0.85, letterSpacing: "-0.015em",
                    color: isActive ? BW.clay300 : BW.clay,
                    transform: isActive ? "translateY(-2px)" : "translateY(0)",
                    transition: "transform 240ms cubic-bezier(.2,.7,.2,1), color 240ms",
                  }}>{st.letter}</span>
                  {!isMobile && (
                    <span style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: isActive ? BW.chalk50 : BW.ink, fontWeight: 700, textAlign: "center" }}>
                      {st.t}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Detail panel — animated swap on key change */}
          <div id={`guide-panel-${active}`} role="tabpanel" key={active} style={{
            display: "grid", gridTemplateColumns: isMobile ? "1fr" : "0.55fr 1fr 0.6fr",
            background: BW.ink, color: BW.chalk50,
            animation: "guide-panel-in 480ms cubic-bezier(.16,1,.3,1) both",
          }}>
            {/* Left — step number + brass title (the letter lives in the tab above; not repeated here) */}
            <div style={{ padding: isMobile ? "28px 24px 0" : "44px 36px", borderRight: !isMobile ? `1px solid rgba(244,236,218,0.18)` : "none", display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.chalk3, fontWeight: 600 }}>
                Step {cur.n} of 05
              </div>
              <div style={{ fontFamily: BW.ffG, fontSize: "clamp(20px, 2vw, 28px)", fontWeight: 700, color: BW.brass, letterSpacing: "0", lineHeight: 1.15, textTransform: "uppercase" }}>
                {cur.sub}
              </div>
              <div style={{ marginTop: "auto", paddingTop: 18, borderTop: `1px solid rgba(244,236,218,0.18)`, display: "flex", alignItems: "baseline", gap: 10, fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.chalk3, fontWeight: 600 }}>
                <span style={{ color: BW.clay300, fontWeight: 700 }}>{cur.letter}</span>
                <span style={{ width: 18, height: 1, background: "rgba(244,236,218,0.35)" }} />
                <span>GUIDE · Discipline</span>
              </div>
            </div>

            {/* Center — title + body */}
            <div style={{ padding: isMobile ? "20px 24px 28px" : "44px 36px", display: "flex", flexDirection: "column", gap: 18 }}>
              <h3 style={{ fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(40px, 5.5vw, 72px)", lineHeight: 0.95, letterSpacing: "-0.015em", margin: 0, color: BW.chalk50 }}>
                {cur.t}.
              </h3>
              <p style={{ fontFamily: BW.ffSerif, fontSize: "clamp(16px, 1.6vw, 19px)", lineHeight: 1.6, margin: 0, color: BW.chalk2, maxWidth: "52ch" }}>
                {cur.body}
              </p>
            </div>

            {/* Right — deliverables for the active step */}
            {!isMobile && (
              <div style={{ borderLeft: `1px solid rgba(244,236,218,0.18)`, padding: "44px 28px", display: "flex", flexDirection: "column", gap: 0 }}>
                <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.clay300, fontWeight: 700, marginBottom: 4 }}>What you get</div>
                <div style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.chalk3, fontWeight: 600, marginBottom: 18 }}>Deliverables · {String(cur.deliverables.length).padStart(2, "0")}</div>
                <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                  {cur.deliverables.map((dv, i) => (
                    <li key={dv} style={{ display: "flex", alignItems: "baseline", gap: 12, padding: "12px 0", borderBottom: i < cur.deliverables.length - 1 ? `1px solid rgba(244,236,218,0.12)` : "none" }}>
                      <span style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.18em", color: BW.brass, fontWeight: 700, minWidth: 20 }}>{String(i + 1).padStart(2, "0")}</span>
                      <span style={{ fontFamily: BW.ffSerif, fontSize: 15, color: BW.chalk50, lineHeight: 1.4 }}>{dv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Mobile — deliverables shown inline */}
            {isMobile && (
              <div style={{ borderTop: `1px solid rgba(244,236,218,0.18)`, padding: "20px 24px 28px", display: "flex", flexDirection: "column", gap: 0 }}>
                <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.clay300, fontWeight: 700, marginBottom: 12 }}>What you get</div>
                <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px 18px" }}>
                  {cur.deliverables.map((dv) => (
                    <li key={dv} style={{ fontFamily: BW.ffSerif, fontSize: 14, color: BW.chalk50, lineHeight: 1.4, display: "flex", alignItems: "baseline", gap: 8 }}>
                      <span style={{ color: BW.brass, fontFamily: BW.ffM, fontSize: 9 }}>—</span>
                      {dv}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Reveal>

        {/* Footnote */}
        <Reveal kind="rise" delay={320} style={{ marginTop: 32, paddingTop: 18, borderTop: `1px solid ${BW.ruleL}`, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <span style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.ink3, fontWeight: 600 }}>BDW · Field manual · GUIDE.v2</span>
          <span style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.clay, fontWeight: 700 }}>
            {userTouched ? "fig. 06 · interactive — hover or tap a letter" : "fig. 06 · auto-cycling — interact to pause"}
          </span>
        </Reveal>
      </div>

      <style>{`
        @keyframes guide-progress {
          from { width: 0%; }
          to   { width: 100%; }
        }
        @keyframes guide-panel-in {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}

/* §07 — Closing CTA. Clay surface, mirrors home. */
function CapCTA() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const d = BW_CAPABILITIES.cta;
  return (
    <section style={{ background: BW.clay, color: BW.chalk50, fontFamily: BW.ffG, borderBottom: `1.5px solid ${BW.ink}`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(20,16,12,0.06) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "multiply", pointerEvents: "none" }} />
      <Reveal kind="rise" style={{ position: "relative", maxWidth: 1440, margin: "0 auto", padding: "clamp(72px, 10vw, 140px) clamp(20px, 5vw, 64px)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.ink, fontWeight: 700, marginBottom: 28, flexWrap: "wrap" }}>
          <span>{d.eyebrow.split(" / ")[0]}</span>
          <span style={{ width: 28, height: 1, background: BW.ink }} />
          <span>{d.eyebrow.split(" / ")[1]}</span>
        </div>
        <h2 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(48px, 9vw, 124px)", lineHeight: 0.92, letterSpacing: "-0.015em", margin: 0, color: BW.chalk50, maxWidth: 1180 }}>
          {d.title} <em style={{ color: BW.ink, fontStyle: "normal", fontWeight: 400 }}>{d.italic}</em> {d.after}
        </h2>
        <div style={{ marginTop: 40, display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.2fr 1fr", gap: isMobile ? 32 : 64, alignItems: "end" }}>
          <p style={{ fontFamily: BW.ffSerif, fontSize: "clamp(17px, 2.4vw, 22px)", lineHeight: 1.5, color: BW.chalk50, margin: 0, maxWidth: "44ch" }}>
            {d.body}
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: isMobile ? "flex-start" : "flex-end" }}>
            <a href="index.html#contact" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "14px 22px", borderRadius: 999, background: BW.ink, color: BW.chalk50, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, textDecoration: "none" }}>Start a project →</a>
            <a href="work.html" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "14px 22px", borderRadius: 999, background: "transparent", color: BW.chalk50, border: `1.5px solid ${BW.chalk50}`, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, textDecoration: "none" }}>See the work</a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

window.CapGrowthLoop = CapGrowthLoop;
window.CapCatalog = CapCatalog;
window.CapEvidence = CapEvidence;
window.CapProcess = CapProcess;
window.CapCTA = CapCTA;
