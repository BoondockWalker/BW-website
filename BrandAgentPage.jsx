/* global React, BW, SiteHeader, V3Footer, BAMascot, useMediaQuery */
/* Brand Agent — standalone page.
   Sections, in order:
     Hero (ink)
     §01 The problem + how we build it (chalk50 — prose, id="how")
     §02 The team of agents (chalk50 — 8 role cards, id="team")
     §03 It stays current (plum)
     §04 Extend it · Lab (forest, id="extend")
     §05 Fit / not fit (chalk50 — two columns)
     §06 FAQ (chalk50 — <details> accordion)
     §07 Closing CTA (clay — mailto)

   Reuses SiteHeader + V3Footer. Hero uses the ink + paper-grain treatment
   from CapHero so Brand Agent reads as a sibling of Capabilities, not a
   separate design.

   CTAs across the page use a single mailto target with a prefilled subject
   so inquiries land in the right thread. The ?reason=brand-agent query
   param from the spec would plug into a real inquiry form; one doesn't
   exist yet (see the audit note in the PR), so the subject carries the
   same signal for now.
*/

const BA_INQUIRY_HREF = "contact.html?reason=brand-agent";

/* ────────────────────────────────────────────────────────────────────
   HERO
   ──────────────────────────────────────────────────────────────────── */
function BAHero() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isWide = useMediaQuery("(min-width: 1024px)");
  // Bob and five of the specialists at work, instead of the site-wide mascot.
  const bob = (
    <div className="ba-bob-in" style={{ position: "relative", justifySelf: "end", alignSelf: "center", width: "min(440px, 100%)", margin: isWide ? "0" : "40px 0 0 auto" }}>
      {BA_HERO_STYLE === "org" ? <BAOrgChart /> : <BAOrbit />}
      <BAMoreTeam />
    </div>
  );
  return (
    <section data-bob-hero style={{ position: "relative", background: BW.ink, color: BW.chalk50, fontFamily: BW.ffG, overflow: "hidden", borderBottom: `1.5px solid ${BW.ink}` }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(244,236,218,0.025) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "screen", pointerEvents: "none" }} />
      <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none", display: "grid", gridTemplateColumns: "repeat(12, 1fr)", maxWidth: 1440, margin: "0 auto", opacity: 0.5 }}>
        {Array.from({ length: 11 }).map((_, i) => (
          <div key={i} style={{ borderRight: `1px solid rgba(244,236,218,0.06)`, gridColumn: i + 1 }} />
        ))}
      </div>

      <SiteHeader current="Capabilities" tone="dark" />

      <div style={{ position: "relative", padding: "clamp(48px, 8vw, 96px) clamp(20px, 5vw, 64px) clamp(56px, 8vw, 96px)", maxWidth: 1440, margin: "0 auto", zIndex: 3, display: isWide ? "grid" : "block", gridTemplateColumns: isWide ? "minmax(0, 1.45fr) minmax(0, 1fr)" : undefined, gap: isWide ? "clamp(24px, 4vw, 64px)" : undefined, alignItems: "center" }}>
        <div>
        <Reveal kind="fadeIn" className="ba-rail" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.brass, fontWeight: 700, marginBottom: 36, flexWrap: "wrap" }}>
          <span>Brand</span>
          <span style={{ width: 28, height: 1, background: BW.brass }} />
          <span>Brand Agent</span>
        </Reveal>

        <Reveal kind="rise" delay={120} as="h1" style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: isWide ? "clamp(80px, 8.6vw, 140px)" : "clamp(56px, 12vw, 156px)", lineHeight: 0.88, letterSpacing: "-0.04em", margin: 0, color: BW.chalk50, maxWidth: 1180 }}>
          Your super-<br />
          intelligent<br />
          <em style={{ color: BW.clay300, fontWeight: 400, fontStyle: "italic" }}>dream team.</em>
        </Reveal>

        <Reveal kind="rise" delay={300} as="p" style={{ fontFamily: BW.ffSerif, fontSize: "clamp(17px, 2.4vw, 22px)", lineHeight: 1.5, color: BW.chalk2, maxWidth: "52ch", margin: "44px 0 0" }}>
          A team of AI specialists, trained on your brand foundation, who know your business the way your best people do and never take a day off.
        </Reveal>

        <Reveal kind="rise" delay={440} style={{ marginTop: 44, display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center" }}>
          <a href={BA_INQUIRY_HREF} className="ba-btn" style={{ background: BW.clay, color: BW.chalk50, padding: "14px 24px", borderRadius: 999, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, textDecoration: "none" }}>
            Start an inquiry →
          </a>
          <a href="#how" className="ba-btn" style={{ background: "transparent", color: BW.chalk50, padding: "14px 24px", borderRadius: 999, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, textDecoration: "none", border: `1.5px solid rgba(244,236,218,0.45)` }}>
            How it&rsquo;s built →
          </a>
        </Reveal>
        </div>
        {bob}
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────
   The hero scenarios: an everyday ask, the specialists who pick it up,
   and Bob's answer. BAOrbit cycles through them.
   ──────────────────────────────────────────────────────────────────── */
const BA_ONCALL = [
  {
    ask: "Can you turn the launch brief into an email for current clients?",
    crew: [
      { k: "02", doing: "drafting in your voice", did: "drafted in your voice" },
      { k: "01", doing: "checking it against positioning", did: "checked against positioning" },
      { k: "03", doing: "dropping it into the email template", did: "dropped it into the email template" },
    ],
    reply: "Draft’s ready. Proof point up top, no “revolutionary,” and it’s in the email template, ready to send Tuesday.",
  },
  {
    ask: "A prospect asked how we compare to the big incumbent. What do I say?",
    crew: [
      { k: "08", doing: "pulling the account notes", did: "pulled the account notes" },
      { k: "01", doing: "framing the comparison", did: "framed the comparison" },
      { k: "02", doing: "writing the talk track", did: "wrote the talk track" },
    ],
    reply: "Lead with setup time: two weeks for us, about three months for them. Don’t name them; we never do. Talk track is in your notes.",
  },
  {
    ask: "We need a landing page for the spring webinar, by Friday.",
    crew: [
      { k: "02", doing: "writing the page", did: "wrote the page" },
      { k: "03", doing: "laying it out in the design system", did: "laid it out in the design system" },
      { k: "06", doing: "tuning it for search and AI answers", did: "tuned it for search and AI answers" },
    ],
    reply: "The page is drafted and laid out in the design system. Headline matches the invite, the form is two fields, and it’s set up to show in AI search answers.",
  },
];

/* short names for the specialists, keyed like BA_TEAM */
const BA_SHORT = { "01": "Strategist", "02": "Writer", "03": "Design", "04": "Developer", "05": "Ads", "06": "SEO", "07": "Lifecycle", "08": "Sales" };
/* the hero only shows five of the eight; the full team is lower on the page */
const BA_HERO_CREW = ["01", "02", "03", "06", "08"];
const BA_HERO_TEAM = () => BA_TEAM.filter((m) => BA_HERO_CREW.includes(m.k));

/* a quiet pointer from the hero down to the full team */
function BAMoreTeam() {
  const more = BA_TEAM.length - BA_HERO_CREW.length;
  return (
    <a href="#team" className="ba-more" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 14, fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 700, color: BW.chalk3, textDecoration: "none" }}>
      Plus {more === 3 ? "three" : more} more specialists on the team <span aria-hidden>↓</span>
    </a>
  );
}

/* ────────────────────────────────────────────────────────────────────
   BAOrgChart — preview alternative (?hero=org). Bob sits at the top with
   the request pointing at him; the five specialists hang below him in a
   row, like an org chart. The branches to the ones on the job light up,
   each posts a short status, and Bob's answer lands underneath.
   ──────────────────────────────────────────────────────────────────── */
const BA_HERO_STYLE = (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("hero") === "org") ? "org" : "orbit";

function useBAScenario() {
  const still = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [i, setI] = React.useState(0);
  const [ask, setAsk] = React.useState(still);
  const [shown, setShown] = React.useState(still ? 9 : 0);
  const [done, setDone] = React.useState(still ? 9 : 0);
  const [reply, setReply] = React.useState(still);
  const [poke, setPoke] = React.useState({});
  const [bobNod, setBobNod] = React.useState(0);
  React.useEffect(() => {
    if (still) return undefined;
    const sc = BA_ONCALL[i];
    const n = sc.crew.length;
    const plan = [[500, () => { setAsk(true); setBobNod((x) => x + 1); }]];
    sc.crew.forEach((c, k) => plan.push([1500 + k * 420, () => { setShown(k + 1); setPoke((p) => ({ ...p, [c.k]: (p[c.k] || 0) + 1 })); }]));
    const t0 = 1500 + n * 420 + 900;
    sc.crew.forEach((_, k) => plan.push([t0 + k * 600, () => setDone(k + 1)]));
    const tr = t0 + n * 600 + 300;
    plan.push([tr, () => { setReply(true); setBobNod((x) => x + 1); }]);
    plan.push([tr + 4300, () => { setAsk(false); setShown(0); setDone(0); setReply(false); setI((x) => (x + 1) % BA_ONCALL.length); }]);
    const timers = plan.map(([t, fn]) => setTimeout(fn, t));
    return () => timers.forEach(clearTimeout);
  }, [i, still]);
  const sc = BA_ONCALL[i];
  const activeIdx = {};
  sc.crew.slice(0, shown).forEach((c, k) => { activeIdx[c.k] = k; });
  return { i, sc, ask, done, reply, poke, bobNod, activeIdx };
}

function BAOrgChart() {
  const isNarrow = useMediaQuery("(max-width: 520px)");
  const { i, sc, ask, done, reply, poke, bobNod, activeIdx } = useBAScenario();
  const team = BA_HERO_TEAM();
  const credit = sc.crew.map((c) => BA_SHORT[c.k]);
  const creditLine = credit.length > 1 ? `${credit.slice(0, -1).join(", ")} & ${credit[credit.length - 1]}` : credit[0];
  const av = isNarrow ? 50 : 66;
  const bobSize = isNarrow ? 84 : 104;
  const anyOn = Object.keys(activeIdx).length > 0;
  const colX = (idx) => 10 + idx * 20; // five equal columns: centres at 10, 30, 50, 70, 90
  const branch = (idx) => `M 50 0 V 22 H ${colX(idx)} V 46`;

  return (
    <div className="ba-org" style={{ position: "relative", color: BW.chalk50, fontFamily: BW.ffG }}>
      <style>{`
        .ba-org .ba-pop { animation: baPop 480ms cubic-bezier(.2,.9,.3,1.2) both; }
        @keyframes baPop { from { opacity: 0; transform: translateY(8px) scale(.95); } to { opacity: 1; transform: none; } }
        .ba-org .ba-float { animation: baFloat 5.5s ease-in-out infinite; }
        @keyframes baFloat { 0%, 100% { translate: 0 0; } 50% { translate: 0 -4px; } }
        .ba-org .ba-agent { transition: opacity 420ms ease, transform 520ms cubic-bezier(.2,.9,.3,1.2), filter 420ms ease; }
        .ba-org .ba-branch { transition: stroke 420ms ease; }
        .ba-org .ba-branch.on { stroke-dasharray: 2.2 2.6; animation: baFlow 1.1s linear infinite; }
        @keyframes baFlow { to { stroke-dashoffset: -9.6; } }
        .ba-org .ba-spin { width: 9px; height: 9px; border-radius: 50%; border: 1.5px solid rgba(200,150,43,0.3); border-top-color: #C8962B; animation: baSpin .8s linear infinite; display: inline-block; flex-shrink: 0; }
        @keyframes baSpin { to { transform: rotate(360deg); } }
        .ba-org .ba-glow { transition: opacity 500ms ease, transform 700ms cubic-bezier(.2,.8,.2,1); }
        .ba-org .ba-live { animation: baLive 2s ease-in-out infinite; }
        @keyframes baLive { 0%, 100% { box-shadow: 0 0 0 0 rgba(200,150,43,0.55); } 70% { box-shadow: 0 0 0 7px rgba(200,150,43,0); } }
        @media (prefers-reduced-motion: reduce) { .ba-org .ba-pop, .ba-org .ba-float, .ba-org .ba-branch.on, .ba-org .ba-spin, .ba-org .ba-live { animation: none; } }
      `}</style>

      {/* the request, pointed at Bob */}
      <div style={{ minHeight: isNarrow ? 96 : 78, display: "flex", justifyContent: "center", alignItems: "flex-end" }}>
        {ask && (
          <div key={`ask${i}`} className="ba-pop" style={{ position: "relative", maxWidth: "88%", background: BW.chalk50, color: BW.ink, padding: "11px 18px", borderRadius: 22, fontFamily: BW.ffSerif, fontSize: 15, lineHeight: 1.45, textAlign: "center", boxShadow: "0 18px 40px -22px rgba(0,0,0,0.7)" }}>
            {sc.ask}
            <span aria-hidden style={{ position: "absolute", left: "50%", bottom: -7, width: 16, height: 16, marginLeft: -8, background: BW.chalk50, transform: "rotate(45deg)", borderRadius: 3 }} />
          </div>
        )}
      </div>

      {/* Bob, at the top of the chart */}
      <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", marginTop: 10 }}>
        <span className="ba-glow" aria-hidden style={{ position: "absolute", left: "50%", top: "45%", width: 190, height: 190, marginLeft: -95, marginTop: -95, borderRadius: "50%", background: "radial-gradient(circle, rgba(200,150,43,0.28) 0%, rgba(200,150,43,0) 65%)", opacity: reply || anyOn ? 1 : 0.4, transform: reply ? "scale(1.1)" : "scale(.92)" }} />
        <div style={{ width: bobSize, height: bobSize - 8, position: "relative" }}>
          <BAMascot role="bob" size={bobSize} tone="dark" glasses tie bites={false} action="nod" actionKey={bobNod} title="Bob, the Brand Agent" />
        </div>
        <span style={{ marginTop: -2, display: "inline-flex", alignItems: "center", gap: 7, fontFamily: BW.ffM, fontSize: 9.5, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.brass, fontWeight: 700, whiteSpace: "nowrap", position: "relative" }}>
          <span className="ba-live" style={{ width: 7, height: 7, borderRadius: "50%", background: BW.brass }} /> Bob · on call
        </span>
      </div>

      {/* the branches */}
      <svg viewBox="0 0 100 46" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: isNarrow ? 34 : 44, marginTop: 8, overflow: "visible" }} aria-hidden>
        {team.map((m, idx) => !(m.k in activeIdx) && <path key={m.k} d={branch(idx)} className="ba-branch" fill="none" stroke="rgba(244,236,218,0.2)" strokeWidth={1} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />)}
        {team.map((m, idx) => (m.k in activeIdx) && <path key={m.k} d={branch(idx)} className="ba-branch on" fill="none" stroke={BW.brass} strokeWidth={1.6} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />)}
      </svg>

      {/* the team, in a row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", marginTop: 4 }}>
        {team.map((m, idx) => {
          const on = m.k in activeIdx;
          const fin = on && activeIdx[m.k] < done;
          const crew = on ? sc.crew[activeIdx[m.k]] : null;
          const { move = "wiggle", ...look } = BA_TEAM_BOB[m.k] || {};
          return (
            <div key={m.k} style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: 0 }}>
              <div className="ba-agent" style={{ opacity: on ? 1 : 0.42, filter: on ? "none" : "saturate(.6)", transform: `translateY(${on ? -4 : 0}px) scale(${on ? 1.1 : 1})`, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div className="ba-float" style={{ width: av, height: av - 4, animationDelay: `${-idx * 0.9}s` }} title={m.role}>
                  <BAMascot role="bob" size={av} tone="dark" bites={false} action={move} actionKey={poke[m.k] || 0} {...look} />
                </div>
                <span style={{ marginTop: -1, fontFamily: BW.ffM, fontSize: isNarrow ? 8 : 9, letterSpacing: isNarrow ? "0.12em" : "0.2em", textTransform: "uppercase", fontWeight: 700, color: on ? BW.chalk50 : BW.chalk3, whiteSpace: "nowrap" }}>
                  {BA_SHORT[m.k]}
                </span>
              </div>
              <div style={{ minHeight: isNarrow ? 22 : 54, marginTop: 7, padding: "0 3px", textAlign: "center" }}>
                {on && (isNarrow ? (
                  <span key={`${i}-${m.k}`} className="ba-pop" style={{ display: "inline-flex", width: 18, height: 18, borderRadius: "50%", alignItems: "center", justifyContent: "center", border: `1px solid ${fin ? BW.brass : "rgba(244,236,218,0.25)"}`, color: BW.brass, fontSize: 10, fontWeight: 700 }}>
                    {fin ? "✓" : <span className="ba-spin" />}
                  </span>
                ) : (
                  <span key={`${i}-${m.k}`} className="ba-pop" style={{ display: "block", fontFamily: BW.ffG, fontSize: 11, lineHeight: 1.3, color: fin ? BW.chalk50 : BW.chalk2 }}>
                    {fin ? <span style={{ color: BW.brass, fontWeight: 700, marginRight: 4 }}>✓</span> : <span className="ba-spin" style={{ marginRight: 5, verticalAlign: "-1px" }} />}
                    {fin ? crew.did : crew.doing + "…"}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bob's answer */}
      <div style={{ minHeight: isNarrow ? 150 : 120, marginTop: isNarrow ? 12 : 16, display: "flex", justifyContent: "center", alignItems: "flex-start" }} aria-live="polite">
        {reply && (
          <div key={`reply${i}`} className="ba-pop" style={{ maxWidth: "96%", background: BW.chalk, color: BW.ink, padding: "12px 18px", borderRadius: 22, fontFamily: BW.ffSerif, fontSize: 15, lineHeight: 1.5, boxShadow: "0 18px 40px -22px rgba(0,0,0,0.7)" }}>
            {sc.reply}
            <div style={{ marginTop: 7, fontFamily: BW.ffM, fontSize: 9.5, letterSpacing: "0.16em", textTransform: "uppercase", color: BW.ink3, fontWeight: 700 }}>
              — Bob, with {creditLine}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────────
   BAOrbit — the organic version of the hero: no panel. Five of the
   specialists float loosely around Bob on the dark ground, joined to him
   by faint threads. A request arrives as a speech bubble; the specialists
   it needs brighten, lean in and light their threads; Bob answers below.
   ──────────────────────────────────────────────────────────────────── */
/* [x%, y%] — a loose pentagon around Bob; status pills hang below each */
const BA_ORBIT_POS = {
  "01": [50, 8], "02": [90, 37], "03": [80, 82],
  "06": [20, 82], "08": [10, 37],
};

function BAOrbit() {
  const still = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isNarrow = useMediaQuery("(max-width: 520px)");
  const [i, setI] = React.useState(0);
  const [ask, setAsk] = React.useState(still);
  const [shown, setShown] = React.useState(still ? 9 : 0);
  const [done, setDone] = React.useState(still ? 9 : 0);
  const [reply, setReply] = React.useState(still);
  const [poke, setPoke] = React.useState({});
  const [bobNod, setBobNod] = React.useState(0);
  React.useEffect(() => {
    if (still) return undefined;
    const sc = BA_ONCALL[i];
    const n = sc.crew.length;
    const plan = [[500, () => setAsk(true)]];
    sc.crew.forEach((c, k) => plan.push([1400 + k * 420, () => { setShown(k + 1); setPoke((p) => ({ ...p, [c.k]: (p[c.k] || 0) + 1 })); }]));
    const t0 = 1400 + n * 420 + 900;
    sc.crew.forEach((_, k) => plan.push([t0 + k * 600, () => setDone(k + 1)]));
    const tr = t0 + n * 600 + 300;
    plan.push([tr, () => { setReply(true); setBobNod((x) => x + 1); }]);
    plan.push([tr + 4300, () => { setAsk(false); setShown(0); setDone(0); setReply(false); setI((x) => (x + 1) % BA_ONCALL.length); }]);
    const timers = plan.map(([t, fn]) => setTimeout(fn, t));
    return () => timers.forEach(clearTimeout);
  }, [i, still]);
  const sc = BA_ONCALL[i];
  const activeIdx = {};
  sc.crew.slice(0, shown).forEach((c, k) => { activeIdx[c.k] = k; });
  const credit = sc.crew.map((c) => BA_SHORT[c.k]);
  const creditLine = credit.length > 1 ? `${credit.slice(0, -1).join(", ")} & ${credit[credit.length - 1]}` : credit[0];
  const av = isNarrow ? 54 : 74;
  const thread = (k) => {
    const [x, y] = BA_ORBIT_POS[k];
    const cx = 50, cy = 50;
    // bow each thread a little, alternating sides, so they read hand-drawn
    const mx = (x + cx) / 2, my = (y + cy) / 2;
    const dx = cy - y, dy = x - cx; const len = Math.hypot(dx, dy) || 1;
    const bow = (parseInt(k, 10) % 2 ? 1 : -1) * 6;
    return `M ${x} ${y} Q ${mx + (dx / len) * bow} ${my + (dy / len) * bow} ${cx} ${cy}`;
  };

  return (
    <div className="ba-orbit" style={{ position: "relative", color: BW.chalk50, fontFamily: BW.ffG }}>
      <style>{`
        .ba-orbit .ba-pop { animation: baPop 480ms cubic-bezier(.2,.9,.3,1.2) both; }
        @keyframes baPop { from { opacity: 0; transform: translateY(10px) scale(.94); } to { opacity: 1; transform: none; } }
        .ba-orbit .ba-float { animation: baFloat 5.5s ease-in-out infinite; }
        @keyframes baFloat { 0%, 100% { translate: 0 0; } 50% { translate: 0 -6px; } }
        .ba-orbit .ba-agent { transition: opacity 420ms ease, transform 520ms cubic-bezier(.2,.9,.3,1.2), filter 420ms ease; }
        .ba-orbit .ba-thread { transition: stroke 420ms ease, opacity 420ms ease; }
        .ba-orbit .ba-thread.on { stroke-dasharray: 2.2 2.6; animation: baFlow 1.1s linear infinite; }
        @keyframes baFlow { to { stroke-dashoffset: -9.6; } }
        .ba-orbit .ba-spin { width: 9px; height: 9px; border-radius: 50%; border: 1.5px solid rgba(200,150,43,0.3); border-top-color: #C8962B; animation: baSpin .8s linear infinite; display: inline-block; }
        @keyframes baSpin { to { transform: rotate(360deg); } }
        .ba-orbit .ba-glow { transition: opacity 500ms ease, transform 700ms cubic-bezier(.2,.8,.2,1); }
        .ba-orbit .ba-live { animation: baLive 2s ease-in-out infinite; }
        @keyframes baLive { 0%, 100% { box-shadow: 0 0 0 0 rgba(200,150,43,0.55); } 70% { box-shadow: 0 0 0 7px rgba(200,150,43,0); } }
        @media (prefers-reduced-motion: reduce) { .ba-orbit .ba-pop, .ba-orbit .ba-float, .ba-orbit .ba-thread.on, .ba-orbit .ba-spin, .ba-orbit .ba-live { animation: none; } }
      `}</style>

      {/* the ask */}
      <div style={{ minHeight: isNarrow ? 78 : 70, display: "flex", justifyContent: "flex-end", alignItems: "flex-end", marginBottom: 16 }}>
        {ask && (
          <div key={`ask${i}`} className="ba-pop" style={{ maxWidth: "80%", background: BW.chalk50, color: BW.ink, padding: "11px 16px", borderRadius: "22px 22px 6px 22px", fontFamily: BW.ffSerif, fontSize: 15, lineHeight: 1.45, boxShadow: "0 18px 40px -22px rgba(0,0,0,0.7)" }}>
            {sc.ask}
          </div>
        )}
      </div>

      {/* the team, loose around Bob */}
      <div style={{ position: "relative", width: "100%", aspectRatio: isNarrow ? "1 / 0.92" : "1 / 0.82" }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }} aria-hidden>
          {BA_HERO_TEAM().map((m) => {
            const on = m.k in activeIdx;
            return <path key={m.k} d={thread(m.k)} className={`ba-thread${on ? " on" : ""}`} fill="none" stroke={on ? BW.brass : "rgba(244,236,218,0.16)"} strokeWidth={on ? 1.6 : 1} vectorEffect="non-scaling-stroke" strokeLinecap="round" />;
          })}
        </svg>

        {/* Bob at the centre */}
        <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <span className="ba-glow" aria-hidden style={{ position: "absolute", left: "50%", top: "42%", width: 176, height: 176, marginLeft: -88, marginTop: -88, borderRadius: "50%", background: "radial-gradient(circle, rgba(200,150,43,0.28) 0%, rgba(200,150,43,0) 65%)", opacity: reply ? 1 : 0.35, transform: reply ? "scale(1.1)" : "scale(.9)" }} />
          <div style={{ width: isNarrow ? 86 : 116, position: "relative" }}>
            <BAMascot role="bob" size={isNarrow ? 86 : 116} tone="dark" glasses tie bites={false} action="nod" actionKey={bobNod} title="Bob, the Brand Agent" />
          </div>
          <span style={{ marginTop: -4, display: "inline-flex", alignItems: "center", gap: 7, fontFamily: BW.ffM, fontSize: 9.5, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.brass, fontWeight: 700, whiteSpace: "nowrap", position: "relative" }}>
            <span className="ba-live" style={{ width: 7, height: 7, borderRadius: "50%", background: BW.brass }} /> Bob · on call
          </span>
        </div>

        {/* the specialists */}
        {BA_HERO_TEAM().map((m, idx) => {
          const [x, y] = BA_ORBIT_POS[m.k];
          const on = m.k in activeIdx;
          const fin = on && activeIdx[m.k] < done;
          const crew = on ? sc.crew[activeIdx[m.k]] : null;
          const { move = "wiggle", ...look } = BA_TEAM_BOB[m.k] || {};
          // lean in toward Bob when working
          const lx = on ? (50 - x) * 0.06 : 0, ly = on ? (50 - y) * 0.06 : 0;
          const labelLeft = x > 62 ? "auto" : x < 38 ? 0 : "50%";
          return (
            <div key={m.k} style={{ position: "absolute", left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}>
              <div className="ba-agent" style={{ opacity: on ? 1 : 0.42, filter: on ? "none" : "saturate(.6)", transform: `translate(${lx}%, ${ly}%) scale(${on ? 1.14 : 1})`, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div className="ba-float" style={{ width: av, height: av - 4, animationDelay: `${-idx * 0.7}s` }} title={m.role}>
                  <BAMascot role="bob" size={av} tone="dark" bites={false} action={move} actionKey={poke[m.k] || 0} {...look} />
                </div>
                <span style={{ marginTop: -2, fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 700, color: on ? BW.chalk50 : BW.chalk3, whiteSpace: "nowrap" }}>
                  {BA_SHORT[m.k]}
                </span>
              </div>
              {on && !isNarrow && (
                <span key={`${i}-${m.k}`} className="ba-pop" style={{ position: "absolute", top: "100%", marginTop: 6, left: labelLeft, right: x > 62 ? 0 : "auto", transform: labelLeft === "50%" ? "translateX(-50%)" : "none",
                  display: "inline-flex", alignItems: "center", gap: 6, width: "max-content", maxWidth: labelLeft === "50%" ? 240 : 154, fontFamily: BW.ffG, fontSize: 11.5, lineHeight: 1.3, color: fin ? BW.chalk50 : BW.chalk2,
                  background: "rgba(20,16,12,0.78)", border: `1px solid ${fin ? BW.brass : "rgba(244,236,218,0.2)"}`, padding: "5px 11px", borderRadius: 12 }}>
                  {fin ? <span style={{ color: BW.brass, fontWeight: 700, flexShrink: 0 }}>✓</span> : <span className="ba-spin" style={{ flexShrink: 0 }} />}
                  {fin ? crew.did : crew.doing + "…"}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Bob's answer */}
      <div style={{ minHeight: isNarrow ? 150 : 118, marginTop: isNarrow ? 10 : 44, display: "flex", alignItems: "flex-start" }} aria-live="polite">
        {reply && (
          <div key={`reply${i}`} className="ba-pop" style={{ maxWidth: "92%", background: BW.chalk, color: BW.ink, padding: "12px 16px 12px", borderRadius: "22px 22px 22px 6px", fontFamily: BW.ffSerif, fontSize: 15, lineHeight: 1.5, boxShadow: "0 18px 40px -22px rgba(0,0,0,0.7)" }}>
            {sc.reply}
            <div style={{ marginTop: 7, fontFamily: BW.ffM, fontSize: 9.5, letterSpacing: "0.16em", textTransform: "uppercase", color: BW.ink3, fontWeight: 700 }}>
              — Bob, with {creditLine}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────────
   §01 · THE PROBLEM + HOW WE BUILD IT
   ──────────────────────────────────────────────────────────────────── */
function BAProblem() {
  const link = { color: "inherit", textDecoration: "none", borderBottom: "1px solid currentColor" };
  return (
    <section id="how" style={{ background: BW.chalk50, color: BW.ink, padding: "clamp(72px, 10vw, 120px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG }}>
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <Reveal kind="fadeIn" className="ba-rail" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 32 }}>
          <span>§01</span>
          <span style={{ width: 28, height: 1, background: BW.clay }} />
          <span>The problem</span>
        </Reveal>
        <Reveal kind="rise" delay={100} as="p" style={{ fontFamily: BW.ffSerif, fontSize: "clamp(19px, 2.4vw, 24px)", lineHeight: 1.55, color: BW.ink, margin: "0 0 1.1em" }}>
          Most brand foundations live in a deck. The deck wins the presentation and then sits in a folder while the actual work — the email, the sales deck, the support reply, the LinkedIn post — gets written from memory. Every one of those is a small drift.
        </Reveal>
        <Reveal kind="rise" delay={220} as="p" style={{ fontFamily: BW.ffSerif, fontSize: "clamp(19px, 2.4vw, 24px)", lineHeight: 1.55, color: BW.ink2, margin: 0 }}>
          Brand Agent puts the foundation where the work happens. It answers in your voice, holds your positioning, knows what you say and what you don&rsquo;t, and gives every person on the team the same brand sense your founder has.
        </Reveal>
        <Reveal kind="rise" delay={340} style={{ marginTop: 44, paddingTop: 36, borderTop: `1px solid ${BW.ruleL}` }}>
          <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.26em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 16 }}>How we build it</div>
          <p style={{ fontFamily: BW.ffSerif, fontSize: "clamp(17px, 2vw, 20px)", lineHeight: 1.6, color: BW.ink2, margin: "0 0 1em" }}>
            We start with your brand foundation, run through <a href="vesper.html" style={link}>Vesper</a>, our AI-guided brand foundation builder. That gives the agent its core: your voice, story, tenets, positioning, audience and product language. Then we add the things a foundation doesn&rsquo;t usually hold, like product detail, proof points, the objections you hear and how you answer them, and what only your team knows.
          </p>
          <p style={{ fontFamily: BW.ffSerif, fontSize: "clamp(17px, 2vw, 20px)", lineHeight: 1.6, color: BW.ink2, margin: 0 }}>
            Before it goes live, our senior people test it on real tasks and tune it until it sounds like you on a good day rather than a template. We set it up on up to two platforms your team already uses, and run working sessions so everyone knows how to use it, when to trust it, and when to override it.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────
   §02 · THE TEAM OF AGENTS
   ──────────────────────────────────────────────────────────────────── */
const BA_TEAM = [
  { k: "01", role: "Brand strategist & researcher", tag: "Brand",  body: "Grounds every output in real customer language and competitive context, and keeps it honest to your positioning, tenets, and audience. Flags the moments a brief would quietly push the brand off-brief." },
  { k: "02", role: "Content manager & writer",    tag: "Brand",  body: "Drafts emails, posts, pages, and sales enablement in your voice. Owns the editorial pipeline so nothing ships without a careful pass." },
  { k: "03", role: "Design director",             tag: "Brand",  body: "Holds the identity system — the way the brand looks, lays out, and sounds visually — so every surface the agent produces still reads as yours." },
  { k: "04", role: "Web & app developer",         tag: ["Brand", "Lab"], accent: "Lab", body: "Turns approved copy and design into working pages and products — landing pages, site sections, email templates, and app screens built in your design system. Keeps them fast and accessible, and hands off code your team, or ours, can ship." },
  { k: "05", role: "Advertising planner",         tag: "Demand", body: "Shapes paid campaigns from brief to copy to channel. Reads the brand, writes the ad, and picks a hook that lands with the audience it's for." },
  { k: "06", role: "SEO & AI-search specialist",  tag: "Demand", body: "Writes for the searcher and the LLM at the same time. Keeps you findable where buyers actually look now — Google, ChatGPT, Perplexity, and the rest." },
  { k: "07", role: "Nurture & lifecycle operator", tag: "Demand", body: "Owns the stage-by-stage choreography — triggers, sequences, segmentation — so leads warm toward a conversation instead of cooling off in silence." },
  { k: "08", role: "Sales & ABM specialist",      tag: "Demand", body: "Preps account intel, outbound language, and talk tracks for named-account motions. Hands the rep what they need before the meeting, not after it." },
];

function BATeam() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isTablet = useMediaQuery("(max-width: 1100px)");
  const cols = isMobile ? "1fr" : isTablet ? "1fr 1fr" : "repeat(4, 1fr)";
  const tagColor = (t) => (t === "Brand" ? BW.clay : t === "Lab" ? BW.forest : BW.plum);
  return (
    <section id="team" data-bob-hero style={{ background: BW.chalk50, color: BW.ink, padding: "clamp(72px, 10vw, 120px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <Reveal kind="fadeIn" className="ba-rail" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 24 }}>
          <span>§02</span>
          <span style={{ width: 28, height: 1, background: BW.clay }} />
          <span>The team</span>
        </Reveal>
        <Reveal kind="rise" as="h2" style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(40px, 7vw, 72px)", lineHeight: 0.95, letterSpacing: "-0.03em", margin: "0 0 24px", color: BW.inkH, maxWidth: 1000 }}>
          You&rsquo;re not hiring one agent. <em style={{ color: BW.clay, fontStyle: "italic", fontWeight: 400 }}>You&rsquo;re hiring a team.</em>
        </Reveal>
        <Reveal kind="rise" delay={120} as="p" style={{ fontFamily: BW.ffSerif, fontSize: "clamp(17px, 2vw, 20px)", lineHeight: 1.55, color: BW.ink2, margin: "0 0 48px", maxWidth: 820 }}>
          A brand agent isn&rsquo;t a chatbot with a persona bolted on. Underneath, it&rsquo;s a small roster of specialist agents — one for each job a senior team would normally cover — talking to each other and to the humans who use them. One drafts; another checks it against positioning; a third keeps the SEO and AI-search angles in view; a fourth sanity-checks the campaign framing. You get senior output because senior work was done by each specialist in the stack.
        </Reveal>

        <Reveal kind="cascade" stagger={90} style={{ display: "grid", gridTemplateColumns: cols, gap: 20 }}>
          {BA_TEAM.map((m) => <div key={m.k} style={{ display: "grid" }}><BATeamCard m={m} tagColor={tagColor} /></div>)}
        </Reveal>
      </div>
    </section>
  );
}

/* Which small Bob turns up for each role, and how he moves when you hover. */
const BA_TEAM_BOB = {
  "01": { glasses: true, tie: true, move: "nod" },
  "02": { accessory: "writer", move: "wiggle" },
  "03": { accessory: "design", move: "spin" },
  "04": { accessory: "web", glasses: true, move: "leap" },
  "05": { accessory: "ads", move: "twirl" },
  "06": { accessory: "seo", move: "dive" },
  "07": { accessory: "nurture", move: "bob" },
  "08": { accessory: "sales", move: "wiggle" },
};

function BATeamCard({ m, tagColor }) {
  const [hi, setHi] = React.useState(0);
  const [over, setOver] = React.useState(false);
  const tags = [].concat(m.tag);
  const c = tagColor(m.accent || tags[0]); // hover shadow, number and underline
  const ease = "cubic-bezier(.2,.8,.2,1)";
  const still = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
            <div
              onMouseEnter={() => { setHi((n) => n + 1); setOver(true); }}
              onMouseLeave={() => setOver(false)}
              className="ba-team-card"
              style={{ background: over ? BW.chalk50 : BW.chalk, border: `1px solid ${BW.ink}`, padding: "26px 22px 14px", display: "flex", flexDirection: "column", gap: 12, minHeight: 240, position: "relative",
                transform: over && !still ? "translate(-4px, -4px)" : "none", boxShadow: over ? `6px 6px 0 ${c}` : `0 0 0 ${c}`,
                transition: `transform 260ms ${ease}, box-shadow 260ms ${ease}, background 260ms ${ease}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                <span style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: over ? c : BW.ink3, fontWeight: 700, transition: `color 260ms ${ease}` }}>{m.k}</span>
                <span style={{ display: "flex", gap: 6 }}>
                  {tags.map((t) => { const tc = tagColor(t); return (
                    <span key={t} style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: over ? BW.chalk50 : tc, background: over ? tc : "transparent", fontWeight: 700, padding: "4px 10px", border: `1px solid ${tc}`, borderRadius: 999, transition: `color 260ms ${ease}, background 260ms ${ease}` }}>{t}</span>
                  ); })}
                </span>
              </div>
              <div style={{ fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(20px, 2vw, 24px)", lineHeight: 1.1, letterSpacing: "-0.015em", color: BW.inkH }}>
                <span style={{ backgroundImage: `linear-gradient(${c}, ${c})`, backgroundRepeat: "no-repeat", backgroundPosition: "0 100%", backgroundSize: over ? "100% 1.5px" : "0% 1.5px", transition: `background-size 420ms ${ease}`, paddingBottom: 2 }}>{m.role}</span>
              </div>
              <p style={{ fontFamily: BW.ffSerif, fontSize: 14.5, lineHeight: 1.55, color: over ? BW.ink : BW.ink2, margin: 0, transition: `color 260ms ${ease}` }}>{m.body}</p>
              {/* his specialist self, bobbing in the corner; wiggles when you hover */}
              <div aria-hidden style={{ marginTop: "auto", alignSelf: "flex-end", width: 92, marginRight: -8, marginBottom: -10, pointerEvents: "none" }}>
                {(() => { const { move = "wiggle", ...bob } = BA_TEAM_BOB[m.k] || {}; return <BAMascot role="bob" size={92} bites={false} glance action={move} actionKey={hi} title={`Bob as the ${m.role.toLowerCase()}`} {...bob} />; })()}
              </div>
            </div>
  );
}

/* ────────────────────────────────────────────────────────────────────
   §03 · IT STAYS CURRENT
   ──────────────────────────────────────────────────────────────────── */
function BAContinuity() {
  return (
    <section style={{ background: BW.plum, color: BW.chalk50, padding: "clamp(72px, 10vw, 120px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG, position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(20,16,12,0.08) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "multiply", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1180, margin: "0 auto", position: "relative" }}>
        <Reveal kind="fadeIn" className="ba-rail" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.brass, fontWeight: 700, marginBottom: 28 }}>
          <span>§03</span>
          <span style={{ width: 28, height: 1, background: BW.brass }} />
          <span>Continuity</span>
        </Reveal>
        <Reveal kind="rise" as="h2" style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(40px, 7vw, 72px)", lineHeight: 0.95, letterSpacing: "-0.03em", margin: "0 0 32px", color: BW.chalk50, maxWidth: 920 }}>
          A brand agent is only as good <em style={{ color: BW.brass, fontStyle: "italic", fontWeight: 400 }}>as its last update.</em>
        </Reveal>
        <Reveal kind="rise" delay={150} as="p" style={{ fontFamily: BW.ffSerif, fontSize: "clamp(18px, 2.3vw, 22px)", lineHeight: 1.55, color: BW.chalk2, margin: 0, maxWidth: 820 }}>
          Brand Agent is maintained on a retainer, not shipped and forgotten. Quarterly refreshes, new knowledge ingestion as products and messaging change, platform updates, and a usage review so we can see what your team actually asks it and sharpen the answers. If the agent stops being maintained, it keeps working — it just stops learning.
        </Reveal>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────
   §04 · EXTEND IT (Lab)
   ──────────────────────────────────────────────────────────────────── */
function BAExtend() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const items = [
    "Additional platform deployments",
    "Role-specific variants: sales, support, social, internal comms",
    "Integrations with your CRM, CMS, help desk, or sales tools",
    "Custom workflows and multi-agent setups",
  ];
  return (
    <section id="extend" style={{ background: BW.forest, color: BW.chalk50, padding: "clamp(72px, 10vw, 120px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG, position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(244,236,218,0.04) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "screen", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1180, margin: "0 auto", position: "relative", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.1fr 1fr", gap: isMobile ? 40 : 72, alignItems: "start" }}>
        <div>
          <Reveal kind="fadeIn" className="ba-rail" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.brass, fontWeight: 700, marginBottom: 28 }}>
            <span>§04</span>
            <span style={{ width: 28, height: 1, background: BW.brass }} />
            <span>Extend it · Lab</span>
          </Reveal>
          <Reveal kind="rise" as="h2" style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(40px, 7vw, 72px)", lineHeight: 0.95, letterSpacing: "-0.03em", margin: "0 0 24px", color: BW.chalk50 }}>
            Built to <em style={{ color: BW.brass, fontStyle: "italic", fontWeight: 400 }}>grow with you.</em>
          </Reveal>
          <p style={{ fontFamily: BW.ffSerif, fontSize: "clamp(17px, 2.2vw, 20px)", lineHeight: 1.55, color: BW.chalk2, margin: "0 0 32px" }}>
            Brand Agent is the starting point. Through <strong style={{ color: BW.chalk50, fontWeight: 600 }}>Lab</strong>, we extend it into your systems and your roles.
          </p>
          <a href="lab.html" className="ba-btn" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: BW.brass, color: BW.ink, padding: "14px 24px", borderRadius: 999, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, textDecoration: "none" }}>
            Explore Lab →
          </a>
        </div>

        <Reveal kind="cascade" stagger={110} delay={150} as="ul" style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 0, borderTop: `1px solid rgba(244,236,218,0.22)` }}>
          {items.map((it) => (
            <li key={it} style={{ display: "flex", alignItems: "baseline", gap: 16, padding: "18px 0", borderBottom: `1px solid rgba(244,236,218,0.22)`, fontFamily: BW.ffSerif, fontSize: "clamp(17px, 2.1vw, 19px)", lineHeight: 1.45, color: BW.chalk50 }}>
              <span style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", color: BW.brass, fontWeight: 700, paddingTop: 2 }}>—</span>
              <span>{it}</span>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────
   §05 · FIT / NOT FIT
   ──────────────────────────────────────────────────────────────────── */
function BAFit() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  return (
    <section style={{ background: BW.chalk50, color: BW.ink, padding: "clamp(72px, 10vw, 120px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <Reveal kind="fadeIn" className="ba-rail" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 24 }}>
          <span>§05</span>
          <span style={{ width: 28, height: 1, background: BW.clay }} />
          <span>Fit check</span>
        </Reveal>
        <Reveal kind="rise" as="h2" style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(40px, 7vw, 72px)", lineHeight: 0.95, letterSpacing: "-0.03em", margin: "0 0 56px", color: BW.inkH, maxWidth: 900 }}>
          Who it&rsquo;s for, <em style={{ color: BW.clay, fontStyle: "italic", fontWeight: 400 }}>and who it isn&rsquo;t.</em>
        </Reveal>

        <Reveal kind="cascade" stagger={160} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 32 : 56 }}>
          <div>
            <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.forest, fontWeight: 700, marginBottom: 18 }}>A fit if</div>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 14, fontFamily: BW.ffSerif, fontSize: 17, lineHeight: 1.5, color: BW.ink }}>
              {["Your brand already does real work.",
                "You have a team producing content, answers, and decisions daily.",
                "Consistency is costing you time or trust."
              ].map((t) => (
                <li key={t} style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                  <span style={{ fontFamily: BW.ffM, fontSize: 11, color: BW.forest, fontWeight: 700, paddingTop: 2 }}>+</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 18 }}>Not a fit if</div>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 14, fontFamily: BW.ffSerif, fontSize: 17, lineHeight: 1.5, color: BW.ink }}>
              {["You don’t have a brand foundation yet — start with Brand.",
                "You want a generic chatbot.",
                "You’re looking for a self-serve tool — that’s what Vesper is for."
              ].map((t) => (
                <li key={t} style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                  <span style={{ fontFamily: BW.ffM, fontSize: 11, color: BW.clay, fontWeight: 700, paddingTop: 2 }}>−</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────
   §06 · FAQ (native accordion)
   ──────────────────────────────────────────────────────────────────── */
const BA_FAQ = [
  { q: "Is this a chatbot?", a: "No. It’s a working brand system in agent form. It knows your positioning, voice, and language, and it’s calibrated by senior people until it holds up on real tasks." },
  { q: "What does it run on?", a: "The platforms your team already uses. We deploy on up to two in the build and add more through Lab." },
  { q: "Do we need a brand foundation first?", a: "Yes. If you don’t have one, the Brand engagement builds it and the agent comes out the other end." },
  { q: "What’s Vesper?", a: "Our tool for encoding a brand foundation into a form AI can use. It generates the agent’s core; our team does everything after that." },
  { q: "What happens if we stop the retainer?", a: "The agent keeps working on the last version. It stops receiving refreshes and new knowledge." },
  { q: "How do we start?", a: "An inquiry. We’ll look at your foundation, what your team produces, and where the drift is, and scope from there." },
];

function BAFaq() {
  return (
    <section style={{ background: BW.chalk50, color: BW.ink, padding: "clamp(72px, 10vw, 120px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG }}>
      <style>{`
        .ba-faq summary { list-style: none; cursor: pointer; }
        .ba-faq summary::-webkit-details-marker { display: none; }
        .ba-faq summary::after {
          content: "+"; margin-left: auto; font-family: ${BW.ffM};
          font-size: 20px; font-weight: 700; color: ${BW.clay};
          transition: transform 0.18s ease; line-height: 1;
        }
        .ba-faq details[open] > summary::after { content: "−"; transform: rotate(180deg); }
        .ba-faq details[open] > div { animation: baFaqOpen 380ms cubic-bezier(.2,.7,.2,1) both; }
        @keyframes baFaqOpen { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
        .ba-faq summary { transition: color 200ms ease; }
        .ba-faq summary:hover { color: ${BW.clay} !important; }
        .ba-faq details { border-bottom: 1px solid ${BW.ruleL}; }
        .ba-faq details:first-of-type { border-top: 1px solid ${BW.ruleL}; }
      `}</style>
      <div style={{ maxWidth: 880, margin: "0 auto" }} className="ba-faq">
        <Reveal kind="fadeIn" className="ba-rail" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 24 }}>
          <span>§06</span>
          <span style={{ width: 28, height: 1, background: BW.clay }} />
          <span>Common questions</span>
        </Reveal>
        <Reveal kind="rise" as="h2" style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(40px, 7vw, 64px)", lineHeight: 0.95, letterSpacing: "-0.03em", margin: "0 0 48px", color: BW.inkH }}>
          FAQ.
        </Reveal>
        <Reveal kind="cascade" stagger={70}>
        {BA_FAQ.map((f, i) => (
          <details key={i}>
            <summary style={{ display: "flex", alignItems: "center", gap: 16, padding: "22px 0", fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(22px, 2.6vw, 28px)", lineHeight: 1.2, letterSpacing: "-0.015em", color: BW.inkH }}>
              <span style={{ flex: 1 }}>{f.q}</span>
            </summary>
            <div style={{ padding: "0 0 24px", fontFamily: BW.ffSerif, fontSize: 17, lineHeight: 1.55, color: BW.ink2, maxWidth: "60ch" }}>
              {f.a}
            </div>
          </details>
        ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────
   §08.5 · RELATED READING
   Thin strip between FAQ and closing CTA. Links the Field Notes post
   whose argument the whole page extends — "Most brand foundations
   fail on a Tuesday."
   ──────────────────────────────────────────────────────────────────── */
function BARelated() {
  return (
    <section style={{ background: BW.chalk50, color: BW.ink, padding: "clamp(40px, 6vw, 72px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG }}>
      <div style={{ maxWidth: 980, margin: "0 auto", display: "flex", alignItems: "baseline", gap: 20, flexWrap: "wrap", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 20, flexWrap: "wrap" }}>
          <span style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.clay, fontWeight: 700 }}>Related reading</span>
          <a href="note.html?slug=brand-foundations-fail-tuesday" className="ba-related" style={{ fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(20px, 2.4vw, 26px)", lineHeight: 1.2, letterSpacing: "-0.015em", color: BW.inkH, textDecoration: "none", borderBottom: `1px solid ${BW.clay}`, paddingBottom: 2 }}>
            Most brand foundations fail on a Tuesday. →
          </a>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────
   §07 · CLOSING CTA
   ──────────────────────────────────────────────────────────────────── */
function BACTA() {
  return (
    <section style={{ background: BW.clay, color: BW.chalk50, padding: "clamp(72px, 12vw, 140px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG, position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(20,16,12,0.06) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "multiply", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1440, margin: "0 auto", position: "relative" }}>
        <Reveal kind="fadeIn" className="ba-rail" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.chalk2, fontWeight: 700, marginBottom: 36, flexWrap: "wrap" }}>
          <span>§07</span>
          <span style={{ width: 28, height: 1, background: BW.chalk2 }} />
          <span>Start</span>
        </Reveal>
        <Reveal kind="rise" as="h2" style={{ fontFamily: BW.ffD, fontSize: "clamp(56px, 13vw, 124px)", fontWeight: 400, letterSpacing: "-0.03em", lineHeight: 0.9, margin: "0 0 40px", color: BW.chalk50, maxWidth: 1200 }}>
          Put your brand <em style={{ color: BW.ink, fontStyle: "italic", fontWeight: 400 }}>to work.</em>
        </Reveal>
        <a href={BA_INQUIRY_HREF} className="ba-btn" style={{ background: BW.ink, color: BW.chalk50, padding: "14px 24px", borderRadius: 999, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10 }}>
          Start an inquiry →
        </a>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────
   App shell — composes the whole page
   ──────────────────────────────────────────────────────────────────── */
const BA_MOTION_CSS = `
  .ba-rail > span:nth-child(2) { transform: scaleX(0); transform-origin: left center; transition: transform 800ms cubic-bezier(.2,.7,.2,1) 250ms; }
  .ba-rail.on > span:nth-child(2) { transform: scaleX(1); }
  .ba-bob-in { animation: baBobIn 900ms cubic-bezier(.2,.9,.3,1.25) 650ms both; }
  @keyframes baBobIn { from { opacity: 0; transform: translateY(40px) scale(.9); } to { opacity: 1; transform: none; } }
  .ba-btn { transition: translate 220ms cubic-bezier(.2,.7,.2,1), box-shadow 220ms ease, filter 200ms ease; }
  .ba-btn:hover, .ba-btn:focus-visible { translate: 0 -2px; box-shadow: 0 12px 22px -14px rgba(20,16,12,0.6); filter: brightness(1.06); }
  .ba-more { transition: color 200ms ease; }
  .ba-more span { transition: translate 220ms ease; }
  .ba-more:hover, .ba-more:focus-visible { color: #C8962B !important; }
  .ba-more:hover span { translate: 0 3px; }
  .ba-related { transition: color 200ms ease, padding-right 260ms cubic-bezier(.2,.7,.2,1); }
  .ba-related:hover { color: #C44A2A !important; padding-right: 6px; }
  @media (prefers-reduced-motion: reduce) {
    .ba-rail > span:nth-child(2) { transition: none; transform: none; }
    .ba-bob-in { animation: none; }
    .ba-btn, .ba-related { transition: none; }
    .ba-btn:hover { translate: none; }
  }
`;

function BrandAgentPage() {
  return (
    <div>
      <style>{BA_MOTION_CSS}</style>
      <BAHero />
      <BAProblem />
      <BATeam />
      <BAContinuity />
      <BAExtend />
      <BAFit />
      <BAFaq />
      <BARelated />
      <BACTA />
      <V3Footer />
    </div>
  );
}

window.BrandAgentPage = BrandAgentPage;
