/* global React, BW, AB_CODES, AB_TEAM, AB_BUILD, AB_LEDGER, AB_SHELF */

/* AboutHero — masthead, standfirst, origin, hero diagram */
function AboutHero({ showDiagram }) {
  const isMobile = useMediaQuery("(max-width: 900px)");
  return (
    <section style={{ background: BW.chalk, color: BW.ink, fontFamily: BW.ffG, borderBottom: `0.75px solid ${BW.ink}`, position: "relative", overflow: "hidden" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "clamp(24px, 4vw, 40px) clamp(20px, 5vw, 64px) clamp(48px, 6vw, 80px)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 14, borderBottom: `0.75px solid ${BW.ink}`, fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.ink2, fontWeight: 700, flexWrap: "wrap", gap: 12 }}>
          <span>About the bureau</span>
          <span>Vol. XII · No 04</span>
          <span>Cleveland · 41.49°N</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.5fr 1fr", gap: isMobile ? 32 : 80, paddingTop: "clamp(28px, 4vw, 48px)", alignItems: "end" }}>
          <div>
            <h1 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(56px, 12vw, 156px)", lineHeight: 0.88, letterSpacing: "-0.02em", margin: 0, color: BW.ink }}>
              A bureau,<br /><em style={{ fontStyle: "normal", fontWeight: 400, color: BW.clay }}>not an agency.</em>
            </h1>
            <p style={{ fontFamily: BW.ffSerif, fontSize: "clamp(18px, 2vw, 24px)", lineHeight: 1.45, margin: "clamp(28px, 3vw, 40px) 0 0", color: BW.ink2, maxWidth: "44ch" }}>
              Boondock Walker is a small, opinionated bureau for brand, demand, and lab work. Founded in 2015 in Cleveland on a single idea: the senior names you hire should be the senior hands on the file — every call, every revision, every shipped deliverable.
            </p>
          </div>
          {showDiagram && !isMobile && <AboutHeroDiagram />}
        </div>
        <div style={{ marginTop: "clamp(36px, 5vw, 64px)", paddingTop: 24, borderTop: `0.75px solid ${BW.ink}`, display: "flex", flexWrap: "wrap", gap: "clamp(20px, 3vw, 48px)", fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.ink2, fontWeight: 700 }}>
          <span>— Founded 2015</span>
          <span>— 11 years on the bench</span>
          <span>— Three principals, one bench, no B-team</span>
          <span style={{ color: BW.clay }}>— Booking Q3 2026</span>
        </div>
      </div>
    </section>
  );
}

/* Compact editorial diagram of bureau structure.
   The un-agency model flexes with each engagement — client at the
   centre, services morphing around it, the web shifting with them.
   One continuous animation: each satellite's radius, angle and
   size oscillate on its own slow sine-wave period and phase, so
   the composition never freezes or repeats exactly. Lines run from
   the hub to each satellite and between neighbours to form a web
   that breathes with the dots. No labels — the hero's heading and
   standfirst carry the meaning; the figure stays abstract.
   prefers-reduced-motion freezes the figure in its initial state. */
const AB_HUB = { cx: 160, cy: 125, r: 34 };

/* Satellite oscillation params. Each dot has its own base position
   (ang, r, sz) plus three independent sine oscillators (radius,
   angle, size) with distinct periods and phases, so no two dots
   move in lockstep and the morph feels organic. */
const AB_SATS = [
  { ang:   5, r: 78, sz: 15, rAmp: 10, rP:  8.0, rPhi: 0.0, aAmp: 6, aP: 11.0, aPhi: 0.2, sAmp: 5, sP:  9.3, sPhi: 0.0 },
  { ang:  54, r: 72, sz: 12, rAmp: 12, rP: 10.5, rPhi: 1.1, aAmp: 7, aP:  8.5, aPhi: 1.4, sAmp: 4, sP: 12.1, sPhi: 0.8 },
  { ang: 108, r: 80, sz: 14, rAmp:  9, rP:  7.3, rPhi: 2.3, aAmp: 5, aP: 13.2, aPhi: 2.1, sAmp: 6, sP:  8.7, sPhi: 1.6 },
  { ang: 156, r: 76, sz: 11, rAmp: 11, rP: 12.1, rPhi: 3.0, aAmp: 8, aP:  9.6, aPhi: 0.6, sAmp: 3, sP: 10.4, sPhi: 2.5 },
  { ang: 206, r: 82, sz: 13, rAmp:  8, rP:  9.1, rPhi: 0.7, aAmp: 6, aP:  7.9, aPhi: 2.8, sAmp: 5, sP: 11.7, sPhi: 3.1 },
  { ang: 256, r: 74, sz: 12, rAmp: 13, rP: 11.5, rPhi: 1.9, aAmp: 7, aP: 10.3, aPhi: 1.1, sAmp: 4, sP:  9.1, sPhi: 0.5 },
  { ang: 304, r: 78, sz: 14, rAmp: 10, rP:  8.7, rPhi: 2.6, aAmp: 5, aP: 12.9, aPhi: 0.9, sAmp: 6, sP: 10.9, sPhi: 2.0 },
];

function AboutHeroDiagram() {
  const svgRef = React.useRef(null);
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  /* Animation loop — mutates SVG attributes directly via refs, so
     React doesn't re-render every frame. Reads the sat params once
     at effect start; one setAttribute pass per satellite per frame. */
  React.useEffect(() => {
    if (reduced) return;
    const svg = svgRef.current;
    if (!svg) return;
    const dots = svg.querySelectorAll('[data-dot]');
    const spokes = svg.querySelectorAll('[data-spoke]');
    const ring = svg.querySelectorAll('[data-ring]');
    const start = performance.now();
    let raf = 0;
    const positions = new Array(AB_SATS.length);
    const tick = (now) => {
      const t = (now - start) / 1000;
      for (let i = 0; i < AB_SATS.length; i++) {
        const s = AB_SATS[i];
        const ang = s.ang + s.aAmp * Math.sin((2 * Math.PI * t) / s.aP + s.aPhi);
        const r   = s.r   + s.rAmp * Math.sin((2 * Math.PI * t) / s.rP + s.rPhi);
        const sz  = s.sz  + s.sAmp * Math.sin((2 * Math.PI * t) / s.sP + s.sPhi);
        const rad = (ang - 90) * Math.PI / 180;
        const x = AB_HUB.cx + r * Math.cos(rad);
        const y = AB_HUB.cy + r * Math.sin(rad);
        positions[i] = { x, y };
        const dot = dots[i], spoke = spokes[i];
        if (dot)   { dot.setAttribute('cx', x); dot.setAttribute('cy', y); dot.setAttribute('r', sz); }
        if (spoke) { spoke.setAttribute('x2', x); spoke.setAttribute('y2', y); }
      }
      // Ring lines between neighbouring satellites — the web.
      for (let i = 0; i < AB_SATS.length; i++) {
        const a = positions[i];
        const b = positions[(i + 1) % AB_SATS.length];
        const seg = ring[i];
        if (seg && a && b) {
          seg.setAttribute('x1', a.x); seg.setAttribute('y1', a.y);
          seg.setAttribute('x2', b.x); seg.setAttribute('y2', b.y);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  // Initial positions — what renders on first paint and under reduced motion.
  const initial = AB_SATS.map(s => {
    const rad = (s.ang - 90) * Math.PI / 180;
    return { x: AB_HUB.cx + s.r * Math.cos(rad), y: AB_HUB.cy + s.r * Math.sin(rad), sz: s.sz };
  });

  return (
    <svg ref={svgRef} viewBox="0 0 320 240" width="100%" style={{ display: "block", border: `0.75px solid ${BW.ink}` }} aria-hidden="true">
      <defs>
        <pattern id="abhatch" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="rgba(20,16,12,0.18)" strokeWidth="1.5" /></pattern>
      </defs>
      <rect x="0" y="0" width="100%" height="100%" fill={BW.chalk50} />
      <rect x="0" y="0" width="100%" height="100%" fill="url(#abhatch)" opacity="0.35" />
      <text x="14" y="22" fontFamily={BW.ffM} fontSize="9" letterSpacing="2" fill={BW.ink2} fontWeight="700">FIG · 01 — THE BUREAU</text>

      {/* Spokes — hub to each satellite */}
      {initial.map((p, i) => (
        <line key={`spoke-${i}`} data-spoke x1={AB_HUB.cx} y1={AB_HUB.cy} x2={p.x} y2={p.y} stroke={BW.ink} strokeWidth="0.75" opacity="0.35" />
      ))}

      {/* Ring — between neighbouring satellites — the web */}
      {initial.map((p, i) => {
        const q = initial[(i + 1) % initial.length];
        return <line key={`ring-${i}`} data-ring x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={BW.ink} strokeWidth="0.4" opacity="0.18" />;
      })}

      {/* Satellite dots */}
      {initial.map((p, i) => (
        <circle key={`dot-${i}`} data-dot cx={p.x} cy={p.y} r={p.sz} fill={BW.chalk} stroke={BW.ink} strokeWidth="0.75" />
      ))}

      {/* Hub — the client at the centre */}
      <circle cx={AB_HUB.cx} cy={AB_HUB.cy} r={AB_HUB.r} fill={BW.clay} />

      {/* Caption — a fixed editorial note, not a dot label */}
      <text x="306" y="230" textAnchor="end" fontFamily={BW.ffD} fontStyle="italic" fontSize="11" fill={BW.ink2}>brand at centre · bench around</text>
    </svg>
  );
}

/* The codes — numbered principles list */
function AboutCodes({ codes }) {
  const isMobile = useMediaQuery("(max-width: 900px)");
  return (
    <section style={{ background: BW.chalk50, color: BW.ink, padding: "clamp(56px, 7vw, 112px) clamp(20px, 5vw, 64px)", borderBottom: `0.75px solid ${BW.ink}` }}>
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingBottom: 14, borderBottom: `0.75px solid ${BW.ink}`, marginBottom: "clamp(36px, 4vw, 56px)", flexWrap: "wrap", gap: 12 }}>
          <Eyebrow color={BW.clay}>The codes we work by</Eyebrow>
          <span style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.24em", textTransform: "uppercase", color: BW.ink2, fontWeight: 700 }}>{codes.length} principles · revised yearly</span>
        </div>
        <h2 style={{ fontFamily: BW.ffD, fontWeight: 400, fontStyle: "normal", fontSize: "clamp(36px, 5.5vw, 72px)", lineHeight: 0.98, letterSpacing: "-0.015em", margin: "0 0 clamp(36px, 4vw, 56px)", color: BW.ink, maxWidth: "20ch" }}>
          Not a manifesto. Just the rules of the bench.
        </h2>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 0, borderTop: `0.75px solid ${BW.ink}`, borderLeft: `0.75px solid ${BW.ink}` }}>
          {codes.map((c, i) => (
            <li key={c.num} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 18, padding: "clamp(20px, 2.5vw, 32px) clamp(20px, 2.5vw, 32px)", borderRight: `0.75px solid ${BW.ink}`, borderBottom: `0.75px solid ${BW.ink}`, alignItems: "start" }}>
              <span style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.18em", color: BW.clay, fontWeight: 700, paddingTop: 6 }}>{c.num}</span>
              <div>
                <h3 style={{ fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(22px, 2.4vw, 30px)", lineHeight: 1.05, letterSpacing: "-0.02em", margin: "0 0 12px", color: BW.ink }}>{c.title}</h3>
                <p style={{ fontFamily: BW.ffSerif, fontSize: 15.5, lineHeight: 1.55, margin: 0, color: BW.ink2 }}>{c.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* How the bureau is built — three editorial panels */
function AboutBuild({ panels }) {
  const isMobile = useMediaQuery("(max-width: 900px)");
  return (
    <section style={{ background: BW.ink, color: BW.chalk50, padding: "clamp(56px, 7vw, 112px) clamp(20px, 5vw, 64px)", borderBottom: `0.75px solid ${BW.ink}` }}>
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingBottom: 14, borderBottom: `0.75px solid ${BW.ruleD}`, marginBottom: "clamp(36px, 4vw, 56px)", flexWrap: "wrap", gap: 12 }}>
          <Eyebrow color={BW.brass} light>How the bureau is built</Eyebrow>
          <span style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.24em", textTransform: "uppercase", color: BW.chalk3, fontWeight: 700 }}>The structural argument</span>
        </div>
        <h2 style={{ fontFamily: BW.ffD, fontWeight: 400, fontStyle: "normal", fontSize: "clamp(36px, 5.5vw, 72px)", lineHeight: 0.98, letterSpacing: "-0.015em", margin: "0 0 clamp(40px, 5vw, 64px)", color: BW.chalk50, maxWidth: "22ch" }}>
          The shape of the team is the value of the team.
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 0, borderTop: `0.75px solid ${BW.ruleD}`, borderLeft: `0.75px solid ${BW.ruleD}` }}>
          {panels.map((p) => (
            <div key={p.label} style={{ padding: "clamp(28px, 3vw, 40px)", borderRight: `0.75px solid ${BW.ruleD}`, borderBottom: `0.75px solid ${BW.ruleD}`, display: "flex", flexDirection: "column", gap: 22, minHeight: 360 }}>
              <span style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.brass, fontWeight: 700 }}>{p.label}</span>
              <h3 style={{ fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(26px, 2.6vw, 34px)", lineHeight: 1.04, letterSpacing: "-0.02em", margin: 0, color: BW.chalk50 }}>{p.title}</h3>
              <p style={{ fontFamily: BW.ffSerif, fontSize: 15.5, lineHeight: 1.55, margin: 0, color: BW.chalk2, flex: 1 }}>{p.body}</p>
              <div style={{ marginTop: "auto", paddingTop: 18, borderTop: `0.75px solid ${BW.ruleD}`, display: "flex", alignItems: "baseline", gap: 12 }}>
                <span style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 56, lineHeight: 0.9, color: BW.brass, fontWeight: 400 }}>{p.metric}</span>
                <span style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.chalk3, fontWeight: 700 }}>{p.metricLabel}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Principals — three senior leadership cards */
function AboutTeam({ team }) {
  const isMobile = useMediaQuery("(max-width: 900px)");
  return (
    <section style={{ background: BW.chalk, color: BW.ink, padding: "clamp(56px, 7vw, 112px) clamp(20px, 5vw, 64px)", borderBottom: `0.75px solid ${BW.ink}` }}>
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingBottom: 14, borderBottom: `0.75px solid ${BW.ink}`, marginBottom: "clamp(36px, 4vw, 56px)", flexWrap: "wrap", gap: 12 }}>
          <Eyebrow color={BW.clay}>The principals</Eyebrow>
          <span style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.24em", textTransform: "uppercase", color: BW.ink2, fontWeight: 700 }}>3 of 3 — the people on every call</span>
        </div>
        <h2 style={{ fontFamily: BW.ffD, fontWeight: 400, fontStyle: "normal", fontSize: "clamp(36px, 5.5vw, 72px)", lineHeight: 0.98, letterSpacing: "-0.015em", margin: "0 0 clamp(36px, 4vw, 56px)", color: BW.ink, maxWidth: "22ch" }}>
          The names on the proposal are the hands on the file.
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 0, borderTop: `0.75px solid ${BW.ink}`, borderLeft: `0.75px solid ${BW.ink}` }}>
          {team.map((p) => (
            <div key={p.initials} style={{ padding: "clamp(28px, 3vw, 40px)", borderRight: `0.75px solid ${BW.ink}`, borderBottom: `0.75px solid ${BW.ink}`, display: "flex", flexDirection: "column", gap: 20, background: BW.chalk50, minHeight: 380 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span style={{ width: 72, height: 72, borderRadius: "50%", background: BW.ink, color: BW.chalk50, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: BW.ffG, fontSize: 26, fontWeight: 700, letterSpacing: "0.05em" }}>{p.initials}</span>
                <div>
                  <div style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 30, lineHeight: 1, color: BW.ink }}>{p.name}</div>
                  <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: p.color, fontWeight: 700, marginTop: 6 }}>{p.role}</div>
                </div>
              </div>
              <p style={{ fontFamily: BW.ffSerif, fontSize: 15, lineHeight: 1.55, margin: 0, color: BW.ink2, flex: 1 }}>{p.bio}</p>
              <div style={{ paddingTop: 16, borderTop: `0.75px solid ${BW.ruleL}`, display: "flex", justifyContent: "space-between", alignItems: "baseline", fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.ink3, fontWeight: 600 }}>
                <span>{p.yrs} yrs in practice</span>
                <span style={{ color: p.color }}>{p.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Shelf + ledger — split rail */
function AboutShelfLedger({ shelf, ledger }) {
  const isMobile = useMediaQuery("(max-width: 900px)");
  return (
    <section style={{ background: BW.chalk50, color: BW.ink, padding: "clamp(56px, 7vw, 112px) clamp(20px, 5vw, 64px)", borderBottom: `0.75px solid ${BW.ink}` }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.5fr 1fr", gap: "clamp(36px, 4vw, 64px)" }}>
        {/* Shelf */}
        <div>
          <div style={{ paddingBottom: 14, borderBottom: `0.75px solid ${BW.ink}`, marginBottom: 32 }}>
            <Eyebrow color={BW.sky}>The shelf</Eyebrow>
          </div>
          <h2 style={{ fontFamily: BW.ffD, fontWeight: 400, fontStyle: "normal", fontSize: "clamp(32px, 4.5vw, 56px)", lineHeight: 0.98, letterSpacing: "-0.015em", margin: "0 0 36px", color: BW.ink, maxWidth: "20ch" }}>
            What we learn from.
          </h2>
          <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", borderTop: `0.75px solid ${BW.ruleL}` }}>
            {shelf.map((b, i) => (
              <li key={b.title} style={{ display: "grid", gridTemplateColumns: "18px 32px 1fr", gap: 14, padding: "18px 0", borderBottom: `0.75px solid ${BW.ruleL}`, alignItems: "start" }}>
                <span aria-hidden="true" title={b.title} style={{ display: "inline-block", width: 10, height: b.spineH || 50, background: b.spine || BW.ink, borderRadius: 1.5, marginTop: 2, boxShadow: `inset -1px 0 0 rgba(0,0,0,0.22), inset 1px 0 0 rgba(255,255,255,0.08), 0 1px 1.5px rgba(20,16,12,0.18)` }} />
                <span style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.18em", color: BW.sky, fontWeight: 700, paddingTop: 4 }}>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 16, marginBottom: 4, flexWrap: "wrap" }}>
                    {b.href ? (
                      <a href={b.href} target="_blank" rel="noopener noreferrer" style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 22, lineHeight: 1.1, color: BW.ink, textDecoration: "none", borderBottom: `1px solid ${BW.ruleL}` }}>{b.title}</a>
                    ) : (
                      <span style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 22, lineHeight: 1.1, color: BW.ink }}>{b.title}</span>
                    )}
                    <span style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: BW.ink3, fontWeight: 600 }}>— {b.author}</span>
                  </div>
                  <div style={{ fontFamily: BW.ffSerif, fontStyle: "italic", fontSize: 14, lineHeight: 1.55, color: BW.ink2 }}>{b.why}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Ledger */}
        <aside style={{ alignSelf: "start", border: `0.75px solid ${BW.ink}`, background: BW.ink, color: BW.chalk50, padding: "32px 28px", display: "flex", flexDirection: "column", gap: 20, position: isMobile ? "static" : "sticky", top: 32 }}>
          <Eyebrow color={BW.brass} light>Tenure ledger</Eyebrow>
          <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: BW.chalk3, fontWeight: 600 }}>Open ledger · revised quarterly</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, borderTop: `0.75px solid ${BW.ruleD}`, borderLeft: `0.75px solid ${BW.ruleD}`, marginTop: 8 }}>
            {ledger.map((row) => (
              <div key={row.label} style={{ padding: "20px 16px", borderRight: `0.75px solid ${BW.ruleD}`, borderBottom: `0.75px solid ${BW.ruleD}`, display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                  <span style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: 40, lineHeight: 0.9, color: BW.brass, letterSpacing: "-0.02em" }}>{row.value}</span>
                  <span style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: BW.chalk3, fontWeight: 700 }}>{row.unit}</span>
                </div>
                <span style={{ fontFamily: BW.ffM, fontSize: 9.5, letterSpacing: "0.2em", textTransform: "uppercase", color: BW.chalk2, fontWeight: 600 }}>{row.label}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

/* Engagement CTA + soft hiring list */
function AboutCTA() {
  const isMobile = useMediaQuery("(max-width: 900px)");
  const [email, setEmail] = React.useState("");
  const [done, setDone] = React.useState(false);
  return (
    <section style={{ background: BW.clay, color: BW.chalk50, padding: "clamp(64px, 8vw, 128px) clamp(20px, 5vw, 64px)", borderBottom: `0.75px solid ${BW.ink}`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(20,16,12,0.06) 0 1.5px, transparent 1.5px 6px)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1240, margin: "0 auto", position: "relative", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.5fr 1fr", gap: "clamp(36px, 4vw, 64px)", alignItems: "end" }}>
        <div>
          <Eyebrow color={BW.chalk50} light>Engagement</Eyebrow>
          <h2 style={{ fontFamily: BW.ffD, fontWeight: 400, fontStyle: "normal", fontSize: "clamp(40px, 7vw, 96px)", lineHeight: 0.98, letterSpacing: "-0.02em", margin: "24px 0 clamp(20px, 3vw, 32px)", color: BW.chalk50, maxWidth: "16ch" }}>
            We don't take projects.<br/>We take engagements.
          </h2>
          <p style={{ fontFamily: BW.ffSerif, fontSize: "clamp(17px, 1.8vw, 21px)", lineHeight: 1.5, margin: "0 0 32px", color: BW.chalk2, maxWidth: "52ch" }}>
            The bureau works at the full-engagement level — multi-quarter, embedded, with the principals on every call. If you're looking for a one-off deck, you're looking for someone else. If you're looking for the senior team that holds the brand for the next eighteen months, open the conversation.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a href="index.html#contact" style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 600, padding: "13px 22px", borderRadius: 999, cursor: "pointer", border: "1.5px solid transparent", textDecoration: "none", background: BW.ink, color: BW.chalk50 }}>Open the conversation →</a>
            <a href="work.html" style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 600, padding: "13px 22px", borderRadius: 999, cursor: "pointer", border: `1.5px solid rgba(244,236,218,0.4)`, textDecoration: "none", background: "transparent", color: BW.chalk50 }}>See recent engagements</a>
          </div>
        </div>

        {/* Soft hiring list */}
        <aside style={{ border: `0.75px solid ${BW.chalk50}`, background: "rgba(20,16,12,0.18)", padding: "26px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
          <Eyebrow color={BW.chalk50} light end="No openings · we keep a list">Bench list</Eyebrow>
          <h3 style={{ fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: 26, lineHeight: 1.05, letterSpacing: "-0.02em", margin: 0, color: BW.chalk50 }}>Want a seat on the bench?</h3>
          <p style={{ fontFamily: BW.ffSerif, fontSize: 14.5, lineHeight: 1.55, margin: 0, color: BW.chalk2 }}>We don't post openings. We keep a list of senior operators we want to call when the right engagement lands. Drop a line and a link to your work — if it fits, we'll reach out.</p>
          {!done ? (
            <form onSubmit={(e) => { e.preventDefault(); if (email) setDone(true); }} style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 4 }}>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@operator.co" style={{ padding: "12px 14px", borderRadius: 0, border: `0.75px solid rgba(244,236,218,0.5)`, background: "transparent", color: BW.chalk50, fontFamily: BW.ffG, fontSize: 14, outline: "none" }} />
              <button type="submit" style={{ padding: "12px 16px", background: BW.ink, color: BW.chalk50, border: "none", borderRadius: 0, fontFamily: BW.ffG, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", fontWeight: 700, cursor: "pointer" }}>On the list →</button>
            </form>
          ) : (
            <div style={{ padding: "12px 14px", border: `0.75px dashed ${BW.chalk50}`, color: BW.chalk50, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700 }}>✓ On the list. We reach out when the work fits.</div>
          )}
        </aside>
      </div>
    </section>
  );
}

window.AboutHero = AboutHero;
window.AboutCodes = AboutCodes;
window.AboutBuild = AboutBuild;
window.AboutTeam = AboutTeam;
window.AboutShelfLedger = AboutShelfLedger;
window.AboutCTA = AboutCTA;
