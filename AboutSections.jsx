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
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1.15fr", gap: isMobile ? 32 : 56, paddingTop: "clamp(28px, 4vw, 48px)", alignItems: "center" }}>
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

/* Un-agency figure for the About hero.
   Each engagement is its own team — distinct count, distinct sizes,
   distinct constellation around a fixed client at the centre. The
   figure forms one team, holds it, then the dots collapse behind
   the clay hub before the next team emerges from behind the hub.
   Behind the current team: a webbing — six ghost clusters linked
   to each other and to the client hub, so the backdrop reads as
   one connected network of possible team configurations.
   No box, no border, no caption — stands free on the hero bg.
   prefers-reduced-motion freezes the figure on the first team. */
const AB_HUB = { cx: 220, cy: 180, r: 42 };

/* Seven engagement teams — each a distinct shape, size mix, and
   count, so the cycle shows real variety per client. */
const AB_TEAMS = [
  { sats: [
    { ang:   0, r: 108, sz: 20 },
    { ang:  60, r: 108, sz: 20 },
    { ang: 120, r: 108, sz: 20 },
    { ang: 180, r: 108, sz: 20 },
    { ang: 240, r: 108, sz: 20 },
    { ang: 300, r: 108, sz: 20 },
  ] },
  { sats: [
    { ang:  25, r:  98, sz: 30 },
    { ang: 110, r: 116, sz: 12 },
    { ang: 200, r: 104, sz: 22 },
    { ang: 300, r: 108, sz: 17 },
  ] },
  { sats: [
    { ang:   0, r:  98, sz: 26 },
    { ang:  70, r: 112, sz: 17 },
    { ang: 142, r: 104, sz: 15 },
    { ang: 215, r: 112, sz: 20 },
    { ang: 290, r: 108, sz: 17 },
  ] },
  { sats: [
    { ang:  30, r: 128, sz: 30 },
    { ang: 150, r: 128, sz: 26 },
    { ang: 270, r: 128, sz: 22 },
  ] },
  { sats: [
    { ang:  10, r: 102, sz: 22 },
    { ang:  65, r: 112, sz: 16 },
    { ang: 118, r: 104, sz: 21 },
    { ang: 170, r: 112, sz: 14 },
    { ang: 220, r: 108, sz: 18 },
    { ang: 275, r: 108, sz: 14 },
    { ang: 320, r: 116, sz: 20 },
  ] },
  /* Dense specialist team — 8 smaller dots, close in */
  { sats: [
    { ang:  22, r: 104, sz: 13 },
    { ang:  67, r: 108, sz: 15 },
    { ang: 112, r: 104, sz: 12 },
    { ang: 157, r: 108, sz: 14 },
    { ang: 202, r: 104, sz: 13 },
    { ang: 247, r: 108, sz: 15 },
    { ang: 292, r: 104, sz: 12 },
    { ang: 337, r: 108, sz: 14 },
  ] },
  /* One-dominant team — a single large service with three supports */
  { sats: [
    { ang:   0, r:  94, sz: 34 },
    { ang: 120, r: 116, sz: 15 },
    { ang: 200, r: 108, sz: 17 },
    { ang: 310, r: 116, sz: 13 },
  ] },
];

/* Ghost clusters — static webbing behind the active team. Each is
   a small hub + a few outline satellites + spokes. The ghosts then
   connect to each other and to the main hub via extra web lines
   so the backdrop reads as one network, not a scatter. */
const AB_GHOSTS = [
  { cx:  58, cy:  48, hubR: 13, sats: [{ ang:  35, r: 38, sz:  9 }, { ang: 130, r: 32, sz:  6 }, { ang: 240, r: 40, sz: 11 }] },
  { cx: 395, cy:  58, hubR: 10, sats: [{ ang:   0, r: 30, sz:  7 }, { ang:  90, r: 34, sz:  5 }, { ang: 180, r: 28, sz:  8 }, { ang: 280, r: 32, sz:  6 }] },
  { cx:  48, cy: 300, hubR: 11, sats: [{ ang:  30, r: 32, sz:  7 }, { ang: 150, r: 36, sz:  9 }, { ang: 270, r: 30, sz:  6 }] },
  { cx: 405, cy: 308, hubR: 14, sats: [{ ang:  10, r: 40, sz: 10 }, { ang:  85, r: 32, sz:  6 }, { ang: 170, r: 36, sz:  9 }, { ang: 235, r: 30, sz:  6 }, { ang: 310, r: 38, sz:  8 }] },
  { cx: 220, cy:  22, hubR:  9, sats: [{ ang:  60, r: 24, sz:  6 }, { ang: 180, r: 26, sz:  7 }, { ang: 300, r: 24, sz:  5 }] },
  { cx: 220, cy: 340, hubR:  8, sats: [{ ang:  40, r: 22, sz:  6 }, { ang: 200, r: 24, sz:  7 }] },
];

/* Perimeter mesh — pairs of ghost indices that get a connecting
   line. Chosen so the lines don't cross the active hub. */
const AB_GHOST_LINKS = [
  [0, 1], [1, 3], [3, 2], [2, 0],  // corner perimeter
  [4, 0], [4, 1],                   // top centre to top corners
  [5, 2], [5, 3],                   // bottom centre to bottom corners
];

const AB_HOLD_MS = 3200;
const AB_SWAP_MS = 750;

/* Webbing colour — a darker tone of the chalk hero background so
   the mesh reads as atmosphere, not inkwork. Picked by shifting
   chalk (#F4ECDA) ~22% darker. */
const AB_WEB = "#CFC4A7";

function AboutGhost({ cx, cy, hubR, sats }) {
  return (
    <g>
      {sats.map((s, i) => {
        const rad = (s.ang - 90) * Math.PI / 180;
        const x = cx + s.r * Math.cos(rad);
        const y = cy + s.r * Math.sin(rad);
        return (
          <g key={i}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke={AB_WEB} strokeWidth="0.9" />
            <circle cx={x} cy={y} r={s.sz} fill="none" stroke={AB_WEB} strokeWidth="0.9" />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={hubR} fill="none" stroke={AB_WEB} strokeWidth="1.5" />
    </g>
  );
}

function AboutHeroDiagram() {
  const [currentIdx, setCurrentIdx] = React.useState(0);
  const [exitingIdx, setExitingIdx] = React.useState(null);
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  React.useEffect(() => {
    if (reduced) return;
    const t1 = setTimeout(() => {
      setExitingIdx(currentIdx);
      setCurrentIdx(i => (i + 1) % AB_TEAMS.length);
    }, AB_HOLD_MS);
    const t2 = setTimeout(() => setExitingIdx(null), AB_HOLD_MS + AB_SWAP_MS);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [currentIdx, reduced]);

  const renderTeam = (team, idx, mode) => (
    <g key={idx} className={`ab-team ab-${mode}`}>
      {team.sats.map((s, j) => {
        const rad = (s.ang - 90) * Math.PI / 180;
        const x = AB_HUB.cx + s.r * Math.cos(rad);
        const y = AB_HUB.cy + s.r * Math.sin(rad);
        return (
          <g key={j} className="ab-dot" style={{ "--stagger": `${j * 50}ms` }}>
            <line x1={AB_HUB.cx} y1={AB_HUB.cy} x2={x} y2={y} stroke={BW.ink} strokeWidth="0.9" opacity="0.35" />
            <circle cx={x} cy={y} r={s.sz} fill={BW.chalk} stroke={BW.ink} strokeWidth="0.9" />
          </g>
        );
      })}
    </g>
  );

  return (
    <svg viewBox="0 0 440 360" width="100%" style={{ display: "block", overflow: "visible" }} aria-hidden="true">
      <style>{`
        /* Dot + its spoke live in one <g>. Transform origin at the
           hub so scale(0) collapses the whole dot (circle + line)
           into the client at the centre — the dot goes BEHIND the
           hub, since the hub renders on top in document order. */
        .ab-dot { transform-origin: ${AB_HUB.cx}px ${AB_HUB.cy}px; transform-box: view-box; }
        .ab-enter .ab-dot { animation: ab-dot-enter ${AB_SWAP_MS}ms cubic-bezier(.2,.7,.2,1) both; animation-delay: var(--stagger, 0ms); }
        .ab-exit  .ab-dot { animation: ab-dot-exit  ${AB_SWAP_MS}ms cubic-bezier(.4,0,.6,1)  both; animation-delay: var(--stagger, 0ms); }
        @keyframes ab-dot-enter {
          from { opacity: 0; transform: scale(0); }
          60%  { opacity: 1; }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes ab-dot-exit {
          from { opacity: 1; transform: scale(1); }
          70%  { opacity: 1; }
          to   { opacity: 0; transform: scale(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .ab-enter .ab-dot, .ab-exit .ab-dot { animation: none !important; }
        }
      `}</style>

      {/* Ghost webbing — static, drawn in darker-chalk, behind
          everything. Three layers, back to front:
          1. Perimeter links between ghost cluster centres
          2. Radial spokes from every ghost cluster into the hub
          3. The ghost clusters themselves (hub + outline sats). */}
      {AB_GHOST_LINKS.map(([a, b], i) => {
        const g1 = AB_GHOSTS[a], g2 = AB_GHOSTS[b];
        return <line key={`glink-${i}`} x1={g1.cx} y1={g1.cy} x2={g2.cx} y2={g2.cy} stroke={AB_WEB} strokeWidth="0.9" />;
      })}
      {AB_GHOSTS.map((g, i) => (
        <line key={`ghub-${i}`} x1={g.cx} y1={g.cy} x2={AB_HUB.cx} y2={AB_HUB.cy} stroke={AB_WEB} strokeWidth="0.9" />
      ))}
      {AB_GHOSTS.map((g, i) => <AboutGhost key={i} {...g} />)}

      {/* Exiting team — collapses behind the hub */}
      {exitingIdx !== null && renderTeam(AB_TEAMS[exitingIdx], exitingIdx, "exit")}

      {/* Current team — emerges from behind the hub */}
      {renderTeam(AB_TEAMS[currentIdx], currentIdx, "enter")}

      {/* Hub — client at the centre. Paints over collapsing dots
          so they disappear behind it, and over emerging dots at
          scale(0) so they appear from behind it. A thin chalk
          ring reads like the reference — hub set in a halo. */}
      <circle cx={AB_HUB.cx} cy={AB_HUB.cy} r={AB_HUB.r + 6} fill="none" stroke={BW.chalk} strokeWidth="4" />
      <circle cx={AB_HUB.cx} cy={AB_HUB.cy} r={AB_HUB.r} fill={BW.clay} />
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
