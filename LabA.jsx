/* global React, BW, BW_LAB, useMediaQuery */
/* Lab — Hero, Thesis, How-it-runs. */

/* §01 — Hero. Ink surface. The spine line lives here. */
function LabHero() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const d = BW_LAB.hero;
  return (
    <section style={{ position: "relative", background: BW.ink, color: BW.chalk50, fontFamily: BW.ffG, overflow: "hidden", borderBottom: `1.5px solid ${BW.ink}` }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(244,236,218,0.025) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "screen", pointerEvents: "none" }} />
      <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none", display: "grid", gridTemplateColumns: "repeat(12, 1fr)", maxWidth: 1440, margin: "0 auto", opacity: 0.5 }}>
        {Array.from({ length: 11 }).map((_, i) => (
          <div key={i} style={{ borderRight: `1px solid rgba(244,236,218,0.06)`, gridColumn: i + 1 }} />
        ))}
      </div>

      <div style={{ position: "relative", padding: "clamp(48px, 8vw, 96px) clamp(20px, 5vw, 64px) clamp(56px, 8vw, 96px)", maxWidth: 1440, margin: "0 auto", zIndex: 3 }}>
        <Reveal kind="fadeIn" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay300, fontWeight: 700, marginBottom: 36, flexWrap: "wrap" }}>
          <span>{d.eyebrow.split(" / ")[0]}</span>
          <span style={{ width: 28, height: 1, background: BW.clay300 }} />
          <span>{d.eyebrow.split(" / ")[1]} · A bureau within the bureau</span>
        </Reveal>

        <h1 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(56px, 12vw, 156px)", lineHeight: 0.88, letterSpacing: "-0.015em", margin: 0, color: BW.chalk50, maxWidth: 1180 }}>
          <MaskWords text={d.title} stagger={80} lineHeight={0.88} /><br />
          <em style={{ color: BW.clay300, fontWeight: 400, fontStyle: "italic" }}>
            <MaskWords text={d.titleItalic} stagger={80} lineHeight={0.88} />
          </em>
        </h1>

        {/* The spine. Three beats. Keep the periods. */}
        <Reveal kind="wipeUp" delay={520} as="p" style={{ fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(24px, 3.4vw, 38px)", lineHeight: 1.18, letterSpacing: "-0.02em", color: BW.clay300, margin: "44px 0 0", maxWidth: "28ch" }}>
          {d.spine}
        </Reveal>

        <Reveal kind="rise" delay={700} as="p" style={{ fontFamily: BW.ffSerif, fontSize: "clamp(17px, 2.4vw, 22px)", lineHeight: 1.5, color: BW.chalk2, maxWidth: "52ch", margin: "28px 0 0" }}>
          {d.standfirst}
        </Reveal>

        {/* Facts ledger — cascades in cell-by-cell */}
        <Reveal kind="cascade" stagger={90} delay={820} style={{ marginTop: 56, display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)", gap: 0, borderTop: `1px solid rgba(244,236,218,0.18)`, borderBottom: `1px solid rgba(244,236,218,0.18)` }}>
          {d.facts.map((f, i) => (
            <div key={f.k} style={{ padding: "22px 0 24px", borderRight: i < d.facts.length - 1 && !isMobile ? `1px solid rgba(244,236,218,0.18)` : "none", paddingLeft: i === 0 ? 0 : "clamp(16px, 2vw, 24px)", paddingRight: i < d.facts.length - 1 ? "clamp(16px, 2vw, 24px)" : 0, borderBottom: isMobile && i < 2 ? `1px solid rgba(244,236,218,0.18)` : "none" }}>
              <div style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.chalk3, fontWeight: 600, marginBottom: 6 }}>{f.k}</div>
              <div style={{ fontFamily: BW.ffG, fontSize: 14, fontWeight: 700, color: BW.chalk50, letterSpacing: "-0.005em" }}>{f.v}</div>
            </div>
          ))}
        </Reveal>

        {/* Section jump rail */}
        <Reveal kind="rise" delay={1100} style={{ marginTop: 40, display: "flex", gap: 28, flexWrap: "wrap", fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", fontWeight: 700 }}>
          {[
            { k: "thesis", t: "Why the Lab" },
            { k: "rules", t: "House rules" },
            { k: "production", t: "In production" },
            { k: "specimens", t: "Specimens" },
          ].map((j) => (
            <a key={j.k} href={`#${j.k}`} style={{ color: BW.chalk2, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: BW.clay300 }}>↓</span>{j.t}
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* §02 — Thesis. Chalk surface. Three columns explaining why the Lab exists. */
function LabThesis() {
  const isMobile = useMediaQuery("(max-width: 900px)");
  const d = BW_LAB.thesis;

  return (
    <section id="thesis" style={{ background: BW.chalk50, color: BW.ink, fontFamily: BW.ffG, borderBottom: `1.5px solid ${BW.ink}`, position: "relative", overflow: "hidden", scrollMarginTop: 80 }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(20,16,12,0.04) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "multiply", pointerEvents: "none" }} />
      <div style={{ position: "relative", maxWidth: 1440, margin: "0 auto", padding: "clamp(64px, 9vw, 120px) clamp(20px, 5vw, 64px)" }}>
        <Reveal kind="rise" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 28, flexWrap: "wrap" }}>
          <span>{d.eyebrow.split(" / ")[0]}</span>
          <span style={{ width: 28, height: 1, background: BW.clay }} />
          <span>{d.eyebrow.split(" / ")[1]}</span>
        </Reveal>

        <Reveal kind="rise" delay={120} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.4fr 1fr", gap: isMobile ? 32 : 80, alignItems: "start", marginBottom: 56 }}>
          <h2 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(40px, 7vw, 80px)", lineHeight: 0.98, letterSpacing: "-0.02em", margin: 0, color: BW.inkH }}>
            {d.title}{d.italic ? <> <em style={{ color: BW.clay, fontStyle: "italic", fontWeight: 400 }}>{d.italic}</em></> : null}
          </h2>
          <p style={{ fontFamily: BW.ffSerif, fontSize: 17, lineHeight: 1.6, color: BW.ink2, margin: 0, maxWidth: "44ch" }}>
            {d.standfirst}
          </p>
        </Reveal>

        <Reveal kind="cascade" stagger={140} delay={280} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", borderTop: `1.5px solid ${BW.ink}` }}>
          {d.columns.map((c, i) => (
            <div key={c.n} style={{ borderRight: !isMobile && i < d.columns.length - 1 ? `1px solid ${BW.ruleL}` : "none", borderBottom: isMobile && i < d.columns.length - 1 ? `1px solid ${BW.ruleL}` : "none", padding: "36px clamp(16px, 3vw, 32px) 40px", display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                <span style={{ fontFamily: BW.ffG, fontSize: 36, fontWeight: 700, color: BW.clay, letterSpacing: "-0.02em", lineHeight: 1 }}>{c.n}</span>
                <span style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.ink3, fontWeight: 700 }}>Reason {c.n}</span>
              </div>
              <h3 style={{ fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(24px, 2.8vw, 32px)", lineHeight: 1.1, letterSpacing: "-0.02em", margin: 0, color: BW.inkH, maxWidth: "20ch" }}>
                {c.head}.
              </h3>
              <p style={{ fontFamily: BW.ffSerif, fontSize: 16, lineHeight: 1.6, color: BW.ink2, margin: 0, maxWidth: "44ch" }}>
                {c.body}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* The house rules pinned to the scroll (desktop), as on the About page:
   the big number and the rule stay put on the left and change as you
   scroll, while the notes move past on the right. */
function LabRulesPinned({ codes }) {
  const [cur, setCur] = React.useState(0);
  const refs = React.useRef([]);
  React.useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const line = window.innerHeight * 0.45;
        let best = 0, bestD = Infinity;
        refs.current.forEach((el, i) => {
          if (!el) return;
          const r = el.getBoundingClientRect();
          const d = Math.abs(r.top + r.height / 2 - line);
          if (d < bestD) { bestD = d; best = i; }
        });
        setCur(best);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);
  const c = codes[cur];
  const n = codes.length;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: "clamp(40px, 6vw, 96px)", borderTop: `0.75px solid ${BW.chalk50}` }}>
      <style>{`
        .lab-pin-swap { animation: labPinSwap 520ms cubic-bezier(.2,.8,.2,1) both; }
        @keyframes labPinSwap { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        .lab-pin-num { animation: labPinNum 700ms cubic-bezier(.2,.8,.2,1) both; }
        @keyframes labPinNum { from { color: transparent; transform: translateY(14px); } to { color: ${BW.clay300}; transform: none; } }
        .lab-pin-note { transition: color 300ms ease, box-shadow 300ms ease, background-color 400ms ease; }
        @media (prefers-reduced-motion: reduce) { .lab-pin-swap, .lab-pin-num { animation: none; } }
      `}</style>
      {/* left: pinned */}
      <div style={{ position: "relative" }}>
        <div style={{ position: "sticky", top: "clamp(110px, 18vh, 170px)", paddingTop: "clamp(28px, 3vw, 44px)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.24em", color: BW.chalk3, fontWeight: 700, marginBottom: 18 }}>
            <span>{c.n} / {String(n).padStart(2, "0")}</span>
            <span aria-hidden style={{ position: "relative", flex: "0 0 120px", height: 2, background: "rgba(244,236,218,0.18)" }}>
              <span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${((cur + 1) / n) * 100}%`, background: BW.clay300, transition: "width 500ms cubic-bezier(.2,.8,.2,1)" }} />
            </span>
          </div>
          <div key={c.n} aria-hidden="true" className="lab-pin-num" style={{ fontFamily: BW.ffD, fontSize: "clamp(96px, 11vw, 168px)", lineHeight: 0.8, letterSpacing: "-0.05em", color: BW.clay300, WebkitTextStroke: `1.25px ${BW.clay300}` }}>{c.n}</div>
          <div key={`t${c.n}`} className="lab-pin-swap" style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(32px, 3.4vw, 50px)", lineHeight: 1.04, letterSpacing: "-0.025em", color: BW.chalk50, marginTop: 22, maxWidth: "14ch" }}>{c.head}.</div>
        </div>
      </div>
      {/* right: the notes scroll past */}
      <ol style={{ listStyle: "none", margin: 0, padding: "clamp(28px, 3vw, 44px) 0 0" }}>
        {codes.map((r, i) => {
          const on = i === cur;
          return (
            <li key={r.n} ref={(el) => { refs.current[i] = el; }} className="lab-pin-note"
              style={{ padding: "clamp(22px, 2.6vw, 34px) 24px clamp(22px, 2.6vw, 34px) 24px", borderBottom: "0.75px solid rgba(244,236,218,0.18)", background: on ? "rgba(244,236,218,0.07)" : "transparent", boxShadow: on ? `inset 3px 0 0 ${BW.clay300}` : "inset 1px 0 0 rgba(244,236,218,0.18)" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 8 }}>
                <span style={{ fontFamily: BW.ffM, fontSize: 10.5, letterSpacing: "0.2em", color: on ? BW.clay300 : BW.chalk3, fontWeight: 700, transition: "color 300ms ease" }}>{r.n}</span>
                <h3 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(19px, 1.6vw, 22px)", lineHeight: 1.15, margin: 0, color: on ? BW.chalk50 : BW.chalk2, transition: "color 300ms ease" }}>{r.head}.</h3>
              </div>
              <p style={{ fontFamily: BW.ffSerif, fontSize: "clamp(16px, 1.3vw, 18px)", lineHeight: 1.6, margin: 0, color: on ? BW.chalk50 : BW.chalk2, transition: "color 300ms ease" }}>{r.body}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}


/* §03 — How the Lab runs. Forest surface. The six house rules.
   This is the section that does the differentiating work. */
function LabRules() {
  const isMobile = useMediaQuery("(max-width: 900px)");
  const d = BW_LAB.rules;

  return (
    <section id="rules" style={{ background: BW.forest, color: BW.chalk50, fontFamily: BW.ffG, borderBottom: `1.5px solid ${BW.ink}`, position: "relative", overflow: "clip", scrollMarginTop: 80 }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(244,236,218,0.04) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "screen", pointerEvents: "none" }} />
      <div style={{ position: "relative", maxWidth: 1440, margin: "0 auto", padding: "clamp(64px, 9vw, 120px) clamp(20px, 5vw, 64px)" }}>
        <Reveal kind="rise" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay300, fontWeight: 700, marginBottom: 28, flexWrap: "wrap" }}>
          <span>{d.eyebrow.split(" / ")[0]}</span>
          <span style={{ width: 28, height: 1, background: BW.clay300 }} />
          <span>{d.eyebrow.split(" / ")[1]}</span>
        </Reveal>

        {/* same two columns as the pinned rules below, so the standfirst lines up with the notes */}
        <Reveal kind="rise" delay={120} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 1fr) minmax(0, 1fr)", gap: isMobile ? 32 : "clamp(40px, 6vw, 96px)", alignItems: "end", marginBottom: 56 }}>
          <h2 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(40px, 7vw, 80px)", lineHeight: 0.98, letterSpacing: "-0.02em", margin: 0, color: BW.chalk50 }}>
            {d.title} <em style={{ color: BW.clay300, fontStyle: "italic", fontWeight: 400 }}>{d.italic}</em>
          </h2>
          <p style={{ fontFamily: BW.ffSerif, fontSize: 17, lineHeight: 1.6, color: BW.chalk2, margin: 0, maxWidth: "52ch", paddingLeft: isMobile ? 0 : 24 }}>
            {d.standfirst}
          </p>
        </Reveal>

        {isMobile ? (
          <ol style={{ listStyle: "none", padding: 0, margin: 0, borderTop: `1px solid rgba(244,236,218,0.18)` }}>
            {d.items.map((it) => (
              <li key={it.n} style={{ padding: "22px 0", borderBottom: `1px solid rgba(244,236,218,0.18)` }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                  <span style={{ fontFamily: BW.ffD, fontSize: 34, lineHeight: 0.9, color: BW.clay300, letterSpacing: "-0.03em" }}>{it.n}</span>
                  <h3 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: 24, lineHeight: 1.1, letterSpacing: "-0.015em", margin: 0, color: BW.chalk50 }}>{it.head}.</h3>
                </div>
                <p style={{ fontFamily: BW.ffSerif, fontSize: 16, lineHeight: 1.55, margin: "10px 0 0", color: BW.chalk2 }}>{it.body}</p>
              </li>
            ))}
          </ol>
        ) : (
          <LabRulesPinned codes={d.items} />
        )}

        <Reveal kind="fadeIn" delay={200} style={{ marginTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <span style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.chalk3, fontWeight: 600 }}>BDW · Lab · House rules v1</span>
          <span style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.clay300, fontWeight: 700 }}>Fig. 03 · The contract before the build</span>
        </Reveal>
      </div>
    </section>
  );
}

window.LabHero = LabHero;
window.LabThesis = LabThesis;
window.LabRules = LabRules;
