/* global React, BW, SiteHeader, V3Footer, BAMascot, useMediaQuery */
/* Brand Agent — standalone page.
   Sections, in order:
     Hero (ink)
     §01 The problem + how we build it (chalk50 — prose, id="how")
     §02 The team of agents (chalk50 — 8 role cards, id="team")
     §03 It stays current (plum)
     §04 Extend it · Lab (forest, id="extend")
     §05 Fit check + FAQ (chalk50 — two tinted panels, then a split accordion)
     §06 Closing CTA (clay — mailto)

   Reuses SiteHeader + V3Footer. Hero uses the ink + paper-grain treatment
   from CapHero so Brand Agent reads as a sibling of Capabilities, not a
   separate design.

   CTAs across the page use a single mailto target with a prefilled subject
   so inquiries land in the right thread. The ?reason=brand-agent query
   param from the spec would plug into a real inquiry form; one doesn't
   exist yet (see the audit note in the PR), so the subject carries the
   same signal for now.
*/

/* Every section shares the hero's left edge: narrower sections keep their
   measure but sit flush with the 1440 container instead of centring. */
const BA_ALIGN = "0 auto 0 max(0px, calc((100% - 1440px) / 2))";

/* Aqua Splash: the page's light accent. It carries the hero's italic,
   the team headline, and the Continuity section's ground. */
const BA_AQUA = "#97CBD1";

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
      <BAOrgChart />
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

      <div style={{ position: "relative", padding: "clamp(48px, 8vw, 96px) clamp(20px, 5vw, 64px) clamp(56px, 8vw, 96px)", maxWidth: 1568, margin: "0 auto", zIndex: 3, display: isWide ? "grid" : "block", gridTemplateColumns: isWide ? "minmax(0, 1.45fr) minmax(0, 1fr)" : undefined, gap: isWide ? "clamp(24px, 4vw, 64px)" : undefined, alignItems: "center" }}>
        <div>
        <Reveal kind="fadeIn" className="ba-rail" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.brass, fontWeight: 700, marginBottom: 36, flexWrap: "wrap" }}>
          <span>Brand</span>
          <span style={{ width: 28, height: 1, background: BW.brass }} />
          <span>Brand Agent</span>
        </Reveal>

        <Reveal kind="rise" delay={120} as="h1" style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: isWide ? "clamp(80px, 8.6vw, 140px)" : "clamp(56px, 12vw, 156px)", lineHeight: 0.88, letterSpacing: "-0.04em", margin: 0, color: BW.chalk50, maxWidth: 1180 }}>
          Your super-<br />
          intelligent<br />
          <em style={{ color: BA_AQUA, fontWeight: 400, fontStyle: "italic" }}>dream team.</em>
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
   and Bob's answer. BAOrgChart cycles through them.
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
    <a href="#team" className="ba-more" style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, marginTop: 14, fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 700, color: BW.chalk3, textDecoration: "none" }}>
      Plus {more === 3 ? "three" : more} more specialists on the team <span aria-hidden>↓</span>
    </a>
  );
}

/* ────────────────────────────────────────────────────────────────────
   BAOrgChart — the hero scene. Bob sits at the top with
   the request pointing at him; the five specialists hang below him in a
   row, like an org chart. The branches to the ones on the job light up,
   each posts a short status, and Bob's answer lands underneath.
   ──────────────────────────────────────────────────────────────────── */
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
        {/* the resting chart, drawn once (trunk, crossbar, one drop per specialist) in a solid colour so no segment doubles up */}
        <path d={`M 50 0 V 22 M ${colX(0)} 22 H ${colX(team.length - 1)} ${team.map((_, idx) => `M ${colX(idx)} 22 V 46`).join(" ")}`} fill="none" stroke="#4A4640" strokeWidth={1} vectorEffect="non-scaling-stroke" strokeLinecap="square" />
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
          <div key={`reply${i}`} className="ba-pop" style={{ maxWidth: "96%", background: "rgba(20,16,12,0.55)", color: BW.chalk50, border: `1.5px solid ${BW.brass}`, padding: "12px 18px", borderRadius: 22, fontFamily: BW.ffSerif, fontSize: 15, lineHeight: 1.5 }}>
            {sc.reply}
            <div style={{ marginTop: 7, fontFamily: BW.ffM, fontSize: 9.5, letterSpacing: "0.16em", textTransform: "uppercase", color: BW.brass, fontWeight: 700 }}>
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
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isWide = useMediaQuery("(min-width: 1024px)");
  const link = { color: "inherit", textDecoration: "none", borderBottom: "1px solid currentColor" };
  return (
    <section id="how" style={{ background: BW.chalk50, color: BW.ink, padding: "clamp(72px, 10vw, 120px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG }}>
      <div style={{ maxWidth: 980, margin: BA_ALIGN }}>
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
      </div>

      {/* How we build it: staggered to the right of the problem copy, in two columns */}
      <div style={{ maxWidth: 1240, margin: BA_ALIGN }}>
        <Reveal kind="rise" delay={340} style={{ marginTop: "clamp(44px, 5vw, 72px)", marginLeft: isWide ? "clamp(0px, 16vw, 260px)" : 0, paddingTop: 36, borderTop: `1px solid ${BW.ruleL}` }}>
          <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.26em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 24 }}>How we build it</div>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 28 : "clamp(32px, 4vw, 64px)" }}>
            {[
              { k: "The foundation", body: (<>We start with your brand foundation, run through <a href="vesper.html" style={link}>Vesper</a>, our AI-guided brand foundation builder. That gives the agent its core: your voice, story, tenets, positioning, audience and product language. Then we add the things a foundation doesn&rsquo;t usually hold, like product detail, proof points, the objections you hear and how you answer them, and what only your team knows.</>) },
              { k: "Tuning and launch", body: (<>Before it goes live, our senior people test it on real tasks and tune it until it sounds like you on a good day rather than a template. We set it up on up to two platforms your team already uses, and run working sessions so everyone knows how to use it, when to trust it, and when to override it.</>) },
            ].map((col) => (
              <div key={col.k} style={{ borderLeft: isMobile ? "none" : `1.5px solid ${BW.clay}`, paddingLeft: isMobile ? 0 : 22 }}>
                <div style={{ fontFamily: BW.ffD, fontSize: "clamp(22px, 2.2vw, 28px)", lineHeight: 1.1, letterSpacing: "-0.015em", color: BW.inkH, marginBottom: 12 }}>{col.k}</div>
                <p style={{ fontFamily: BW.ffSerif, fontSize: "clamp(16px, 1.5vw, 18px)", lineHeight: 1.6, color: BW.ink2, margin: 0 }}>{col.body}</p>
              </div>
            ))}
          </div>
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
  { k: "04", role: "Web & app developer",         tag: "Brand",  body: "Turns approved copy and design into working pages and products — landing pages, site sections, email templates, and app screens built in your design system. Keeps them fast and accessible, and hands off code your team, or ours, can ship." },
  { k: "05", role: "Advertising planner",         tag: "Demand", body: "Shapes paid campaigns from brief to copy to channel. Reads the brand, writes the ad, and picks a hook that lands with the audience it's for." },
  { k: "06", role: "SEO & AI-search specialist",  tag: "Demand", body: "Writes for the searcher and the LLM at the same time. Keeps you findable where buyers actually look now — Google, ChatGPT, Perplexity, and the rest." },
  { k: "07", role: "Nurture & lifecycle operator", tag: "Demand", body: "Owns the stage-by-stage choreography — triggers, sequences, segmentation — so leads warm toward a conversation instead of cooling off in silence." },
  { k: "08", role: "Sales & ABM specialist",      tag: "Demand", body: "Preps account intel, outbound language, and talk tracks for named-account motions. Hands the rep what they need before the meeting, not after it." },
];

/* Dark teal for the team section, to break up the run of paper-coloured
   sections: a mid teal ground with clearly darker borderless cards (about
   45% darker) that deepen again on hover, and an aqua accent in the headline. */
const BA_TEAM_THEME = {
  bg: "#264850", texture: true, rail: BA_AQUA, h: BW.chalk50, em: BA_AQUA, body: BW.chalk2,
  card: "#172E34", cardHi: "#12252A", cardText: BW.chalk50, cardBody: BW.chalk2, cardBodyHi: BW.chalk50, num: BW.chalk3, mascotTone: "dark",
  /* the practice colours: Brand rust, Demand plum, Lab forest */
  tag: (t) => (t === "Brand" ? BW.clay : t === "Lab" ? BW.forest : BW.plum), tagHiText: BW.chalk50,
};

function BATeam() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isTablet = useMediaQuery("(max-width: 1100px)");
  const cols = isMobile ? "1fr" : isTablet ? "1fr 1fr" : "repeat(4, 1fr)";
  const T = BA_TEAM_THEME;
  const tagColor = T.tag;
  return (
    <section id="team" data-bob-hero style={{ position: "relative", scrollMarginTop: 90, background: T.bg, color: T.h, padding: "clamp(72px, 10vw, 120px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG }}>
      {T.texture && <div aria-hidden style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(244,236,218,0.035) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "screen", pointerEvents: "none" }} />}
      <div style={{ maxWidth: 1440, margin: "0 auto", position: "relative" }}>
        <Reveal kind="fadeIn" className="ba-rail" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: T.rail, fontWeight: 700, marginBottom: 24 }}>
          <span>§02</span>
          <span style={{ width: 28, height: 1, background: T.rail }} />
          <span>The team</span>
        </Reveal>
        <Reveal kind="rise" as="h2" style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(40px, 7vw, 72px)", lineHeight: 0.95, letterSpacing: "-0.03em", margin: "0 0 24px", color: T.h, maxWidth: 1000 }}>
          You&rsquo;re not hiring one agent. <em style={{ color: T.em, fontStyle: "italic", fontWeight: 400 }}>You&rsquo;re hiring a team.</em>
        </Reveal>
        <Reveal kind="rise" delay={120} as="p" style={{ fontFamily: BW.ffSerif, fontSize: "clamp(17px, 2vw, 20px)", lineHeight: 1.55, color: T.body, margin: "0 0 48px", maxWidth: 820 }}>
          A brand agent isn&rsquo;t a chatbot with a persona bolted on. Underneath, it&rsquo;s a small roster of specialist agents — one for each job a senior team would normally cover — talking to each other and to the humans who use them. One drafts; another checks it against positioning; a third keeps the SEO and AI-search angles in view; a fourth sanity-checks the campaign framing. You get senior output because senior work was done by each specialist in the stack.
        </Reveal>

        <Reveal kind="fadeIn" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 14px", margin: "-16px 0 28px", fontFamily: BW.ffG, fontSize: 14, lineHeight: 1.5, color: T.body }}>
          <span>Every agent is built in our Lab. The tag shows which practice&rsquo;s craft it carries:</span>
          <span style={{ display: "inline-flex", gap: 6 }}>
            {["Brand", "Demand"].map((t) => <span key={t} style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.tagHiText, background: tagColor(t), fontWeight: 700, padding: "4px 10px", border: `1px solid ${t === "Demand" ? "rgba(244,236,218,0.45)" : tagColor(t)}`, borderRadius: 999 }}>{t}</span>)}
          </span>
        </Reveal>

        <Reveal kind="cascade" stagger={90} style={{ display: "grid", gridTemplateColumns: cols, gap: 20 }}>
          {BA_TEAM.map((m) => <div key={m.k} style={{ display: "grid" }}><BATeamCard m={m} tagColor={tagColor} /></div>)}
        </Reveal>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────
   §02 alternatives, for comparison only (?team=roster | ?team=spotlight)
   ──────────────────────────────────────────────────────────────────── */
const BA_TEAM_VARIANT = (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("team")) || "roster";

function BATeamHead({ c, intro = true }) {
  return (
    <>
      <Reveal kind="fadeIn" className="ba-rail" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: c.rail, fontWeight: 700, marginBottom: 24 }}>
        <span>§02</span>
        <span style={{ width: 28, height: 1, background: c.rail }} />
        <span>The team</span>
      </Reveal>
      <Reveal kind="rise" as="h2" style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(40px, 7vw, 72px)", lineHeight: 0.95, letterSpacing: "-0.03em", margin: "0 0 24px", color: c.h, maxWidth: 1000 }}>
        You&rsquo;re not hiring one agent. <em style={{ color: c.em, fontStyle: "italic", fontWeight: 400 }}>You&rsquo;re hiring a team.</em>
      </Reveal>
      {intro && (
        <Reveal kind="rise" delay={120} as="p" style={{ fontFamily: BW.ffSerif, fontSize: "clamp(17px, 2vw, 20px)", lineHeight: 1.55, color: c.body, margin: "0 0 clamp(40px, 5vw, 64px)", maxWidth: 820 }}>
          A brand agent isn&rsquo;t a chatbot with a persona bolted on. Underneath, it&rsquo;s a small roster of specialist agents, one for each job a senior team would normally cover, talking to each other and to the people who use them. Every one is built in our Lab, and each carries the craft of one of our practices.
        </Reveal>
      )}
    </>
  );
}

/* A — Roster: light paper, the team split into its two practices */
const BA_PRACTICE_NOTE = {
  Brand: "Keeps everything sounding, looking and reading like you.",
  Demand: "Turns that brand into pipeline, from first click to signed deal.",
};
function BATeamRoster({ live = false }) {
  const isMobile = useMediaQuery("(max-width: 900px)");
  const [grp, setGrp] = React.useState(null);
  const groups = ["Brand", "Demand"].map((t) => ({ t, col: t === "Brand" ? BW.clay : BW.plum, members: BA_TEAM.filter((m) => [].concat(m.tag)[0] === t) }));
  return (
    <section id="team" data-bob-hero style={{ position: "relative", scrollMarginTop: 90, background: BW.chalk, color: BW.ink, padding: "clamp(72px, 10vw, 120px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG }}>
      <style>{`
        .ba-ros-row { transition: background 220ms ease; }
        .ba-ros-row:hover { background: rgba(20,16,12,0.035); }
        /* when a row lifts into a card, hide the divider above it so no hairline pokes out beside the card */
        .ba-ros-cell:has(+ .ba-ros-cell > .ba-ros-row:hover) > .ba-ros-row { border-bottom-color: transparent !important; }
      `}</style>
      <div style={{ maxWidth: 1440, margin: "0 auto", position: "relative" }}>
        <BATeamHead c={{ rail: BW.clay, h: BW.inkH, em: BW.clay, body: BW.ink2 }} />
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 56 : "clamp(40px, 5vw, 88px)" }}>
          {groups.map((g) => (
            <div key={g.t}>
              <Reveal kind="rise" style={{ borderTop: `3px solid ${g.col}`, paddingTop: 18, marginBottom: 8, cursor: live ? "default" : undefined }}>
                <div onMouseEnter={() => live && setGrp(g.t)} onMouseLeave={() => live && setGrp(null)}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap" }}>
                  <span style={{ fontFamily: BW.ffD, fontSize: "clamp(30px, 3vw, 40px)", color: g.col, letterSpacing: "-0.02em", lineHeight: 1 }}>{g.t}</span>
                  <span style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: BW.ink3, fontWeight: 700 }}>{g.members.length} specialists</span>
                </div>
                <p style={{ fontFamily: BW.ffSerif, fontSize: 16, lineHeight: 1.5, color: BW.ink2, margin: "8px 0 0" }}>{BA_PRACTICE_NOTE[g.t]}</p>
                </div>
              </Reveal>
              <Reveal kind="cascade" stagger={90}>
                {g.members.map((m) => {
                  const { move = "wiggle", ...look } = BA_TEAM_BOB[m.k] || {};
                  return (
                    <div key={m.k} className="ba-ros-cell">
                      <BARosterRow m={m} move={move} look={look} live={live} col={g.col} lit={live && grp === g.t} />
                    </div>
                  );
                })}
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function BARosterRow({ m, move, look, live = false, col, lit = false }) {
  const [hi, setHi] = React.useState(0);
  const [over, setOver] = React.useState(false);
  React.useEffect(() => { if (lit) setHi((n) => n + 1); }, [lit]);
  const on = live && (over || lit);
  // the row under the pointer lifts off the page as a bright card; a whole lit column gets a softer tint
  const big = live && over;
  const tint = col === BW.clay ? "rgba(196,74,42,0.07)" : "rgba(94,38,56,0.07)";
  return (
    <div className="ba-ros-row" onMouseEnter={() => { setHi((n) => n + 1); setOver(true); }} onMouseLeave={() => setOver(false)}
      style={{ position: "relative", zIndex: big ? 2 : 0, display: "grid", gridTemplateColumns: "72px 1fr", gap: 18, alignItems: "start", padding: live ? "22px 16px 22px 12px" : "22px 10px 22px 0", borderBottom: `1px solid ${big ? "transparent" : BW.ruleL}`, borderRadius: big ? 10 : 0,
        background: big ? BW.chalk50 : on ? tint : "transparent",
        boxShadow: big ? `inset 5px 0 0 ${col}, 0 22px 44px -22px rgba(20,16,12,0.45)` : on ? `inset 3px 0 0 ${col}` : "none",
        transform: big ? "translateX(10px) scale(1.02)" : "none", transformOrigin: "left center",
        transition: "background 260ms ease, box-shadow 320ms ease, transform 380ms cubic-bezier(.2,.9,.3,1.2), border-radius 260ms ease" }}>
      <div aria-hidden style={{ width: 80, marginLeft: -8, marginTop: -6, transform: big ? "translateX(4px) scale(1.3)" : on ? "translateX(6px) scale(1.12)" : "none", transformOrigin: "50% 80%", transition: "transform 380ms cubic-bezier(.2,.9,.3,1.25)" }}>
        <BAMascot role="bob" size={80} bites={false} glance action={move} actionKey={hi} {...look} />
      </div>
      <div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <span style={{ fontFamily: BW.ffM, fontSize: 10.5, letterSpacing: "0.2em", color: on ? col : BW.ink3, fontWeight: 700, transition: "color 260ms ease" }}>{m.k}</span>
          <h3 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(21px, 1.9vw, 25px)", lineHeight: 1.12, letterSpacing: "-0.015em", margin: 0, color: on ? col : BW.inkH, transition: "color 260ms ease" }}>{m.role}</h3>
        </div>
        <p style={{ fontFamily: BW.ffSerif, fontSize: 15.5, lineHeight: 1.55, margin: "8px 0 0", color: big ? BW.ink : BW.ink2, transition: "color 260ms ease" }}>{m.body}</p>
      </div>
    </div>
  );
}

/* B — Spotlight: the roster as a list, one specialist featured at a time */
function BATeamSpotlight() {
  const isMobile = useMediaQuery("(max-width: 900px)");
  const still = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [cur, setCur] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [poke, setPoke] = React.useState(0);
  React.useEffect(() => {
    if (still || paused || isMobile) return undefined;
    const t = setTimeout(() => { setCur((x) => (x + 1) % BA_TEAM.length); setPoke((x) => x + 1); }, 4200);
    return () => clearTimeout(t);
  }, [cur, paused, still, isMobile]);
  const bg = "#1F3E45";
  const m = BA_TEAM[cur];
  const tagCol = (t) => (t === "Brand" ? BW.clay : BW.plum);
  const { move = "wiggle", ...look } = BA_TEAM_BOB[m.k] || {};
  const pick = (i) => { setCur(i); setPoke((x) => x + 1); };
  return (
    <section id="team" data-bob-hero style={{ position: "relative", scrollMarginTop: 90, background: bg, color: BW.chalk50, padding: "clamp(72px, 10vw, 120px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(244,236,218,0.035) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "screen", pointerEvents: "none" }} />
      <style>{`
        .ba-spot-item { transition: color 220ms ease, padding-left 300ms cubic-bezier(.2,.7,.2,1); }
        .ba-spot-item:hover { color: #FBF7EE !important; }
        .ba-spot-in { animation: baSpotIn 520ms cubic-bezier(.2,.8,.2,1) both; }
        @keyframes baSpotIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        .ba-spot-bar { transform-origin: left; animation: baSpotBar 4200ms linear both; }
        @keyframes baSpotBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @media (prefers-reduced-motion: reduce) { .ba-spot-in, .ba-spot-bar { animation: none; } }
      `}</style>
      <div style={{ maxWidth: 1440, margin: "0 auto", position: "relative" }}>
        <BATeamHead c={{ rail: BA_AQUA, h: BW.chalk50, em: BA_AQUA, body: BW.chalk2 }} />
        {isMobile ? (
          <div>
            {BA_TEAM.map((p) => (
              <div key={p.k} style={{ padding: "20px 0", borderTop: `1px solid rgba(244,236,218,0.16)` }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                  <span style={{ fontFamily: BW.ffM, fontSize: 10.5, color: BW.chalk3 }}>{p.k}</span>
                  <h3 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: 22, margin: 0 }}>{p.role}</h3>
                </div>
                <p style={{ fontFamily: BW.ffSerif, fontSize: 15.5, lineHeight: 1.55, margin: "8px 0 0", color: BW.chalk2 }}>{p.body}</p>
              </div>
            ))}
          </div>
        ) : (
          <div onMouseLeave={() => setPaused(false)} style={{ display: "grid", gridTemplateColumns: "minmax(280px, 0.9fr) 1.1fr", gap: "clamp(40px, 6vw, 96px)", alignItems: "start" }}>
            <ol style={{ listStyle: "none", margin: 0, padding: 0, borderTop: `1px solid rgba(244,236,218,0.16)` }}>
              {BA_TEAM.map((p, i) => {
                const on = i === cur;
                return (
                  <li key={p.k} style={{ position: "relative", borderBottom: `1px solid rgba(244,236,218,0.16)` }}>
                    <button className="ba-spot-item" onMouseEnter={() => { setPaused(true); if (!on) pick(i); }} onFocus={() => { setPaused(true); pick(i); }} onClick={() => pick(i)}
                      style={{ all: "unset", cursor: "pointer", boxSizing: "border-box", width: "100%", display: "flex", alignItems: "baseline", gap: 14, padding: `14px 0 14px ${on ? 14 : 0}px`, color: on ? BW.chalk50 : BW.chalk3 }}>
                      <span style={{ fontFamily: BW.ffM, fontSize: 10.5, letterSpacing: "0.18em", fontWeight: 700, color: on ? BA_AQUA : "inherit" }}>{p.k}</span>
                      <span style={{ fontFamily: BW.ffD, fontSize: "clamp(20px, 1.8vw, 24px)", letterSpacing: "-0.015em", lineHeight: 1.15 }}>{p.role}</span>
                      <span aria-hidden style={{ marginLeft: "auto", width: 9, height: 9, borderRadius: "50%", background: tagCol([].concat(p.tag)[0]), boxShadow: "0 0 0 1px rgba(244,236,218,0.45)", flexShrink: 0, alignSelf: "center" }} />
                    </button>
                    {on && <span aria-hidden style={{ position: "absolute", left: 0, top: 10, bottom: 10, width: 2, background: BA_AQUA }} />}
                    {on && !paused && !still && <span key={`bar${cur}`} className="ba-spot-bar" aria-hidden style={{ position: "absolute", left: 0, right: 0, bottom: -1, height: 1, background: BA_AQUA }} />}
                  </li>
                );
              })}
            </ol>
            <div key={m.k} className="ba-spot-in" aria-live="polite" style={{ position: "relative", minHeight: 360, paddingTop: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 22 }}>
                <span style={{ fontFamily: BW.ffD, fontSize: "clamp(64px, 7vw, 104px)", lineHeight: 0.8, color: "transparent", WebkitTextStroke: `1.25px ${BA_AQUA}`, letterSpacing: "-0.04em" }}>{m.k}</span>
                <span style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.chalk50, background: tagCol([].concat(m.tag)[0]), border: "1px solid rgba(244,236,218,0.35)", fontWeight: 700, padding: "4px 10px", borderRadius: 999 }}>{[].concat(m.tag)[0]}</span>
              </div>
              <h3 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(34px, 3.6vw, 52px)", lineHeight: 1.02, letterSpacing: "-0.025em", margin: "0 0 18px", color: BW.chalk50, maxWidth: "16ch" }}>{m.role}</h3>
              <p style={{ fontFamily: BW.ffSerif, fontSize: "clamp(17px, 1.6vw, 20px)", lineHeight: 1.55, margin: 0, color: BW.chalk2, maxWidth: "40ch" }}>{m.body}</p>
              <div aria-hidden style={{ position: "absolute", right: 0, bottom: 0, width: 120 }}>
                <BAMascot role="bob" size={120} tone="dark" bites={false} glance action={move} actionKey={poke} {...look} />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* C — Lineup: the whole team stands in a row; roll over (or tap) one and
   they step forward while the rest fall back, and their profile pops up. */
function BATeamLineup() {
  const isMobile = useMediaQuery("(max-width: 760px)");
  const [cur, setCur] = React.useState(null);
  const [poke, setPoke] = React.useState({});
  const cols = isMobile ? 4 : 8;
  const av = isMobile ? 72 : 118;
  const m = cur === null ? null : BA_TEAM[cur];
  const tagCol = (t) => (t === "Brand" ? BW.clay : BW.plum);
  const pick = (i) => { setCur(i); setPoke((p) => ({ ...p, [i]: (p[i] || 0) + 1 })); };
  const col = cur === null ? 0 : cur % cols;
  const row = cur === null ? 0 : Math.floor(cur / cols);
  return (
    <section id="team" data-bob-hero style={{ position: "relative", scrollMarginTop: 90, background: "#1F3E45", color: BW.chalk50, padding: "clamp(72px, 10vw, 120px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG, overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(244,236,218,0.035) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "screen", pointerEvents: "none" }} />
      <style>{`
        .ba-line-mem { transition: transform 420ms cubic-bezier(.2,.9,.3,1.25), opacity 320ms ease, filter 320ms ease; }
        .ba-line-pop { animation: baLinePop 380ms cubic-bezier(.2,.9,.3,1.2) both; }
        @keyframes baLinePop { from { opacity: 0; transform: translateY(-10px) scale(.97); } to { opacity: 1; transform: none; } }
        .ba-line-hint { animation: baHint 2.4s ease-in-out infinite; }
        @keyframes baHint { 0%,100% { opacity: .55; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ba-line-mem { transition: opacity 200ms ease; } .ba-line-pop, .ba-line-hint { animation: none; } }
      `}</style>
      <div style={{ maxWidth: 1440, margin: "0 auto", position: "relative" }}>
        <BATeamHead c={{ rail: BA_AQUA, h: BW.chalk50, em: BA_AQUA, body: BW.chalk2 }} />
        <div onMouseLeave={() => { if (!isMobile) setCur(null); }}>
          {/* the lineup */}
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, rowGap: isMobile ? 26 : 0 }}>
            {BA_TEAM.map((p, i) => {
              const on = cur === i;
              const { move = "wiggle", ...look } = BA_TEAM_BOB[p.k] || {};
              return (
                <button key={p.k} onMouseEnter={() => { if (!isMobile && cur !== i) pick(i); }} onFocus={() => pick(i)} onClick={() => pick(i)} aria-label={`${p.role}: show profile`}
                  style={{ all: "unset", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, paddingTop: isMobile ? 8 : 28, position: "relative" }}>
                  <div className="ba-line-mem" style={{ transform: on ? `translateY(${isMobile ? -6 : -16}px) scale(${isMobile ? 1.12 : 1.22})` : "none", transformOrigin: "50% 90%", width: av, height: av - 8 }}>
                    <BAMascot role="bob" size={av} tone="dark" bites={false} glance action={move} actionKey={poke[i] || 0} {...look} />
                  </div>
                  <span style={{ fontFamily: BW.ffM, fontSize: isMobile ? 8.5 : 10, letterSpacing: isMobile ? "0.12em" : "0.2em", textTransform: "uppercase", fontWeight: 700, color: on ? BA_AQUA : BW.chalk2, transition: "color 300ms ease", whiteSpace: "nowrap" }}>{BA_SHORT[p.k]}</span>
                  <span aria-hidden style={{ width: 6, height: 6, borderRadius: "50%", background: tagCol([].concat(p.tag)[0]), boxShadow: "0 0 0 1px rgba(244,236,218,0.4)", }} />
                </button>
              );
            })}
          </div>
          {/* the floor they stand on */}
          <div aria-hidden style={{ height: 1, background: "rgba(244,236,218,0.2)", margin: "14px 0 0" }} />

          {/* the profile */}
          <div style={{ position: "relative", minHeight: isMobile ? 230 : 210, marginTop: 22 }} aria-live="polite">
            {m ? (
              <div key={m.k} className="ba-line-pop" style={{ position: "relative", background: BW.chalk50, color: BW.ink, borderRadius: 18, padding: isMobile ? "22px 20px" : "26px 32px", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "auto 1fr 1.3fr", gap: isMobile ? 10 : "0 32px", alignItems: "start", boxShadow: "0 30px 60px -30px rgba(0,0,0,0.6)" }}>
                <span aria-hidden style={{ position: "absolute", top: -8, left: `calc(${((col + 0.5) / cols) * 100}% - 8px)`, width: 16, height: 16, background: BW.chalk50, transform: "rotate(45deg)", borderRadius: 3, display: row === 0 || isMobile ? "block" : "none" }} />
                <span style={{ fontFamily: BW.ffD, fontSize: isMobile ? 44 : 64, lineHeight: 0.85, color: "transparent", WebkitTextStroke: `1.25px ${tagCol([].concat(m.tag)[0])}`, letterSpacing: "-0.04em" }}>{m.k}</span>
                <div>
                  <span style={{ display: "inline-block", fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.chalk50, background: tagCol([].concat(m.tag)[0]), fontWeight: 700, padding: "4px 10px", borderRadius: 999, marginBottom: 10 }}>{[].concat(m.tag)[0]}</span>
                  <h3 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: isMobile ? 26 : "clamp(28px, 2.6vw, 38px)", lineHeight: 1.04, letterSpacing: "-0.02em", margin: 0, color: BW.inkH }}>{m.role}</h3>
                </div>
                <p style={{ fontFamily: BW.ffSerif, fontSize: isMobile ? 16 : 17.5, lineHeight: 1.55, margin: isMobile ? "4px 0 0" : "4px 0 0", color: BW.ink2 }}>{m.body}</p>
              </div>
            ) : (
              <div className="ba-line-hint" style={{ display: "flex", justifyContent: "center", paddingTop: 30, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.24em", textTransform: "uppercase", color: BW.chalk2, fontWeight: 700 }}>
                {isMobile ? "Tap anyone to meet them" : "Roll over anyone to meet them"}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* C2 — Lineup split into the two practices: Brand on the left, Demand on
   the right, each on its own coloured stretch of floor. Roll over a
   practice name and that whole group steps up; roll over a person and
   they step forward with their profile. */
function BATeamLineupSplit() {
  const isMobile = useMediaQuery("(max-width: 900px)");
  const [cur, setCur] = React.useState(null);
  const [grp, setGrp] = React.useState(null);
  const [poke, setPoke] = React.useState({});
  const av = isMobile ? 70 : 110;
  const GAP = 56;
  const groups = ["Brand", "Demand"].map((t) => ({ t, col: t === "Brand" ? BW.clay : BW.plum, members: BA_TEAM.map((m, i) => ({ m, i })).filter(({ m }) => [].concat(m.tag)[0] === t) }));
  const pick = (i) => { setGrp(null); setCur(i); setPoke((p) => ({ ...p, [i]: (p[i] || 0) + 1 })); };
  const pickGroup = (t) => {
    setCur(null); setGrp(t);
    setPoke((p) => { const n = { ...p }; BA_TEAM.forEach((m, i) => { if ([].concat(m.tag)[0] === t) n[i] = (n[i] || 0) + 1; }); return n; });
  };
  const m = cur === null ? null : BA_TEAM[cur];
  const mg = m ? [].concat(m.tag)[0] : null;
  const gi = mg === "Demand" ? 1 : 0;
  const ci = m ? groups[gi].members.findIndex((x) => x.i === cur) : 0;
  const caretLeft = isMobile ? `calc(${((ci + 0.5) / 4) * 100}% - 8px)` : `calc(${gi} * ((100% - ${GAP}px) / 2 + ${GAP}px) + ${(ci + 0.5) / 4} * ((100% - ${GAP}px) / 2) - 8px)`;
  const g = grp ? groups.find((x) => x.t === grp) : null;
  return (
    <section id="team" data-bob-hero style={{ position: "relative", scrollMarginTop: 90, background: "#1F3E45", color: BW.chalk50, padding: "clamp(72px, 10vw, 120px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG, overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(244,236,218,0.035) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "screen", pointerEvents: "none" }} />
      <style>{`
        .ba-line-mem { transition: transform 420ms cubic-bezier(.2,.9,.3,1.25), opacity 320ms ease, filter 320ms ease; }
        .ba-line-pop { animation: baLinePop 380ms cubic-bezier(.2,.9,.3,1.2) both; }
        @keyframes baLinePop { from { opacity: 0; transform: translateY(-10px) scale(.97); } to { opacity: 1; transform: none; } }
        .ba-line-hint { animation: baHint 2.4s ease-in-out infinite; }
        @keyframes baHint { 0%,100% { opacity: .55; } 50% { opacity: 1; } }
        .ba-grp-label { transition: opacity 260ms ease; }
        .ba-grp-floor { transition: height 300ms ease, opacity 300ms ease; }
        @media (prefers-reduced-motion: reduce) { .ba-line-mem { transition: opacity 200ms ease; } .ba-line-pop, .ba-line-hint { animation: none; } }
      `}</style>
      <div style={{ maxWidth: 1440, margin: "0 auto", position: "relative" }}>
        <BATeamHead c={{ rail: BA_AQUA, h: BW.chalk50, em: BA_AQUA, body: BW.chalk2 }} />
        <div onMouseLeave={() => { if (!isMobile) { setCur(null); setGrp(null); } }}>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 36 : GAP }}>
            {groups.map((G) => {
              const groupOn = grp === G.t || mg === G.t;
              return (
                <div key={G.t}>
                  <button className="ba-grp-label" onMouseEnter={() => { if (!isMobile) pickGroup(G.t); }} onFocus={() => pickGroup(G.t)} onClick={() => pickGroup(G.t)}
                    style={{ all: "unset", cursor: "pointer", display: "flex", alignItems: "baseline", gap: 12, marginBottom: 6 }}>
                    <span aria-hidden style={{ width: 12, height: 12, borderRadius: 3, background: G.col, boxShadow: "0 0 0 1px rgba(244,236,218,0.4)", alignSelf: "center" }} />
                    <span style={{ fontFamily: BW.ffD, fontSize: "clamp(28px, 2.8vw, 38px)", lineHeight: 1, letterSpacing: "-0.02em", color: BW.chalk50 }}>{G.t}</span>
                    <span style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: BW.chalk3, fontWeight: 700 }}>{G.members.length} specialists</span>
                  </button>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
                    {G.members.map(({ m: p, i }) => {
                      const on = cur === i || (grp === G.t && cur === null);
                      const lift = cur === i;
                      const { move = "wiggle", ...look } = BA_TEAM_BOB[p.k] || {};
                      return (
                        <button key={p.k} onMouseEnter={() => { if (!isMobile && cur !== i) pick(i); }} onFocus={() => pick(i)} onClick={() => pick(i)} aria-label={`${p.role}: show profile`}
                          style={{ all: "unset", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, paddingTop: isMobile ? 22 : 48 }}>
                          <div className="ba-line-mem" style={{ transform: lift ? `translateY(${isMobile ? -6 : -16}px) scale(${isMobile ? 1.12 : 1.22})` : on ? "translateY(-6px) scale(1.06)" : "none", transformOrigin: "50% 90%", width: av, height: av - 8 }}>
                            <BAMascot role="bob" size={av} tone="dark" bites={false} glance action={move} actionKey={poke[i] || 0} {...look} />
                          </div>
                          <span style={{ fontFamily: BW.ffM, fontSize: isMobile ? 8.5 : 10, letterSpacing: isMobile ? "0.12em" : "0.2em", textTransform: "uppercase", fontWeight: 700, color: lift ? BA_AQUA : BW.chalk2, transition: "color 300ms ease", whiteSpace: "nowrap" }}>{BA_SHORT[p.k]}</span>
                        </button>
                      );
                    })}
                  </div>
                  {/* this practice's stretch of floor */}
                  <div aria-hidden className="ba-grp-floor" style={{ height: groupOn ? 4 : 2, background: G.col, boxShadow: "0 0 0 0.5px rgba(244,236,218,0.25)", marginTop: 14, borderRadius: 2 }} />
                </div>
              );
            })}
          </div>

          <div style={{ position: "relative", minHeight: isMobile ? 230 : 190, marginTop: 22 }} aria-live="polite">
            {m ? (
              <div key={m.k} className="ba-line-pop" style={{ position: "relative", background: BW.chalk50, color: BW.ink, borderRadius: 18, padding: isMobile ? "22px 20px" : "26px 32px", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "auto 1fr 1.3fr", gap: isMobile ? 10 : "0 32px", alignItems: "start", boxShadow: "0 30px 60px -30px rgba(0,0,0,0.6)", borderTop: `4px solid ${mg === "Brand" ? BW.clay : BW.plum}` }}>
                <span aria-hidden style={{ position: "absolute", top: -12, left: caretLeft, width: 16, height: 16, background: mg === "Brand" ? BW.clay : BW.plum, transform: "rotate(45deg)", borderRadius: 3, display: isMobile && gi === 0 ? "none" : "block" }} />
                <span style={{ fontFamily: BW.ffD, fontSize: isMobile ? 44 : 64, lineHeight: 0.85, color: "transparent", WebkitTextStroke: `1.25px ${mg === "Brand" ? BW.clay : BW.plum}`, letterSpacing: "-0.04em" }}>{m.k}</span>
                <div>
                  <span style={{ display: "inline-block", fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.chalk50, background: mg === "Brand" ? BW.clay : BW.plum, fontWeight: 700, padding: "4px 10px", borderRadius: 999, marginBottom: 10 }}>{mg}</span>
                  <h3 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: isMobile ? 26 : "clamp(28px, 2.6vw, 38px)", lineHeight: 1.04, letterSpacing: "-0.02em", margin: 0, color: BW.inkH }}>{m.role}</h3>
                </div>
                <p style={{ fontFamily: BW.ffSerif, fontSize: isMobile ? 16 : 17.5, lineHeight: 1.55, margin: "4px 0 0", color: BW.ink2 }}>{m.body}</p>
              </div>
            ) : g ? (
              <div key={g.t} className="ba-line-pop" style={{ paddingTop: 18, textAlign: isMobile ? "left" : (g.t === "Brand" ? "left" : "right") }}>
                <div style={{ fontFamily: BW.ffD, fontSize: "clamp(24px, 2.4vw, 32px)", lineHeight: 1.2, color: BW.chalk50, letterSpacing: "-0.015em" }}>{BA_PRACTICE_NOTE[g.t]}</div>
                <div style={{ marginTop: 10, fontFamily: BW.ffM, fontSize: 10.5, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.chalk3, fontWeight: 700 }}>{g.members.map(({ m: p }) => BA_SHORT[p.k]).join(" · ")}</div>
              </div>
            ) : (
              <div className="ba-line-hint" style={{ display: "flex", justifyContent: "center", paddingTop: 30, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.24em", textTransform: "uppercase", color: BW.chalk2, fontWeight: 700, textAlign: "center" }}>
                {isMobile ? "Tap a practice or anyone in it" : "Roll over a practice, or anyone in it"}
              </div>
            )}
          </div>
        </div>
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
  const T = BA_TEAM_THEME;
  return (
            <div
              onMouseEnter={() => { setHi((n) => n + 1); setOver(true); }}
              onMouseLeave={() => setOver(false)}
              className="ba-team-card"
              style={{ background: over ? T.cardHi : T.card, padding: "26px 22px 14px", display: "flex", flexDirection: "column", gap: 12, minHeight: 240, position: "relative",
                transition: `background 260ms ${ease}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                <span style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: over ? T.cardText : T.num, fontWeight: 700, transition: `color 260ms ${ease}` }}>{m.k}</span>
                <span style={{ display: "flex", gap: 6 }}>
                  {tags.map((t) => { const tc = tagColor(t); return (
                    <span key={t} style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.tagHiText, background: tc, fontWeight: 700, padding: "4px 10px", border: `1px solid ${t === "Demand" ? "rgba(244,236,218,0.45)" : tc}`, borderRadius: 999, transition: `color 260ms ${ease}, background 260ms ${ease}` }}>{t}</span>
                  ); })}
                </span>
              </div>
              <div style={{ fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(20px, 2vw, 24px)", lineHeight: 1.1, letterSpacing: "-0.015em", color: T.cardText }}>
                <span style={{ backgroundImage: `linear-gradient(${c}, ${c})`, backgroundRepeat: "no-repeat", backgroundPosition: "0 100%", backgroundSize: over ? "100% 1.5px" : "0% 1.5px", transition: `background-size 420ms ${ease}`, paddingBottom: 2 }}>{m.role}</span>
              </div>
              <p style={{ fontFamily: BW.ffSerif, fontSize: 14.5, lineHeight: 1.55, color: over ? T.cardBodyHi : T.cardBody, margin: 0, transition: `color 260ms ${ease}` }}>{m.body}</p>
              {/* his specialist self, bobbing in the corner; wiggles when you hover */}
              <div aria-hidden style={{ marginTop: "auto", alignSelf: "flex-end", width: 92, marginRight: -8, marginBottom: -10, pointerEvents: "none" }}>
                {(() => { const { move = "wiggle", ...bob } = BA_TEAM_BOB[m.k] || {}; return <BAMascot role="bob" size={92} tone={T.mascotTone} bites={false} glance action={move} actionKey={hi} title={`Bob as the ${m.role.toLowerCase()}`} {...bob} />; })()}
              </div>
            </div>
  );
}

/* ────────────────────────────────────────────────────────────────────
   §03 · IT STAYS CURRENT
   ──────────────────────────────────────────────────────────────────── */
const BA_CONT_THEME = { bg: BA_AQUA, tex: "rgba(20,16,12,0.05)", rail: "#1F3E45", h: BW.inkH, em: "#1F5560", body: BW.ink2 };

function BAContinuity() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isWide = useMediaQuery("(min-width: 1024px)");
  const C = BA_CONT_THEME;
  return (
    <section style={{ background: C.bg, color: C.h, padding: "clamp(72px, 10vw, 120px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG, position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, background: `repeating-linear-gradient(45deg, ${C.tex} 0 1.5px, transparent 1.5px 6px)`, mixBlendMode: "multiply", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1240, margin: BA_ALIGN, position: "relative" }}>
        <Reveal kind="fadeIn" className="ba-rail" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: C.rail, fontWeight: 700, marginBottom: 28 }}>
          <span>§03</span>
          <span style={{ width: 28, height: 1, background: C.rail }} />
          <span>Continuity</span>
        </Reveal>
        <Reveal kind="rise" as="h2" style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(40px, 7vw, 72px)", lineHeight: 0.95, letterSpacing: "-0.03em", margin: "0 0 clamp(40px, 5vw, 64px)", color: C.h, maxWidth: 920 }}>
          A brand agent is only as good <em style={{ color: C.em, fontStyle: "italic", fontWeight: 400 }}>as its last update.</em>
        </Reveal>
        {/* the retainer copy, staggered to the right in two short columns (matches "How we build it" in §01) */}
        <Reveal kind="rise" delay={150} style={{ marginLeft: isWide ? "clamp(0px, 16vw, 260px)" : 0, paddingTop: 32, borderTop: `1px solid rgba(20,16,12,0.22)`, display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 28 : "clamp(32px, 4vw, 64px)" }}>
          {[
            { k: "Kept current", body: "Brand Agent is maintained on a retainer, not shipped and forgotten. Each quarter we refresh it, feed it new knowledge as your products and messaging change, and keep it up to date on the platforms your team uses." },
            { k: "Getting sharper", body: "A regular usage review shows us what your team actually asks it, so we can sharpen the answers. If the maintenance ever stops, the agent keeps working. It just stops learning." },
          ].map((col) => (
            <div key={col.k} style={{ borderLeft: isMobile ? "none" : `1.5px solid ${C.rail}`, paddingLeft: isMobile ? 0 : 22 }}>
              <div style={{ fontFamily: BW.ffD, fontSize: "clamp(22px, 2.2vw, 28px)", lineHeight: 1.1, letterSpacing: "-0.015em", color: C.h, marginBottom: 12 }}>{col.k}</div>
              <p style={{ fontFamily: BW.ffSerif, fontSize: "clamp(16px, 1.5vw, 18px)", lineHeight: 1.6, color: C.body, margin: 0 }}>{col.body}</p>
            </div>
          ))}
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
      <div style={{ maxWidth: 1180, margin: BA_ALIGN, position: "relative", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.1fr 1fr", gap: isMobile ? 40 : 72, alignItems: "start" }}>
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
   §05 · FIT CHECK + FAQ (native accordion)
   ──────────────────────────────────────────────────────────────────── */
const BA_FAQ = [
  { q: "Is this a chatbot?", a: "No. It’s a working brand system in agent form. It knows your positioning, voice, and language, and it’s calibrated by senior people until it holds up on real tasks." },
  { q: "What does it run on?", a: "The platforms your team already uses. We deploy on up to two in the build and add more through Lab." },
  { q: "Do we need a brand foundation first?", a: "Yes. If you don’t have one, the Brand engagement builds it and the agent comes out the other end." },
  { q: "What’s Vesper?", a: "Our tool for encoding a brand foundation into a form AI can use. It generates the agent’s core; our team does everything after that." },
  { q: "What happens if we stop the retainer?", a: "The agent keeps working on the last version. It stops receiving refreshes and new knowledge." },
  { q: "How do we start?", a: "An inquiry. We’ll look at your foundation, what your team produces, and where the drift is, and scope from there." },
];

/* §05 — Fit check and FAQ, one section: both answer "is this right for us?"
   Two tinted panels on top (a fit / not a fit), then the questions in a
   split: a pinned intro on the left, the accordion on the right with the
   first answer open. */
const BA_FIT = [
  { t: "Your brand already does real work." },
  { t: "You have a team producing content, answers, and decisions every day." },
  { t: "Consistency is costing you time or trust." },
];
const BA_NOT_FIT = [
  { t: (<>You don&rsquo;t have a brand foundation yet. <a href="capabilities.html#brand">Start with Brand.</a></>) },
  { t: "You want a generic chatbot." },
  { t: (<>You&rsquo;re after a self-serve tool. <a href="vesper.html">That&rsquo;s what Vesper is for.</a></>) },
];

function BAFitFaq() {
  const isMobile = useMediaQuery("(max-width: 900px)");
  const panel = (tone) => ({
    background: tone === "fit" ? "rgba(46,70,38,0.08)" : "rgba(196,74,42,0.08)",
    borderTop: `3px solid ${tone === "fit" ? BW.forest : BW.clay}`,
    borderRadius: "0 0 14px 14px",
    padding: isMobile ? "26px 22px 28px" : "32px 36px 36px",
  });
  const mark = (tone) => ({
    flexShrink: 0, width: 24, height: 24, borderRadius: "50%", display: "inline-flex", alignItems: "center", justifyContent: "center",
    fontFamily: BW.ffG, fontSize: 13, fontWeight: 700, color: BW.chalk50, background: tone === "fit" ? BW.forest : BW.clay, marginTop: 3,
  });
  return (
    <section id="fit" style={{ background: BW.chalk50, color: BW.ink, padding: "clamp(72px, 9vw, 112px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG }}>
      <style>{`
        .ba-fit li a { color: inherit; text-decoration: none; border-bottom: 1px solid ${BW.clay}; transition: color 200ms ease; }
        .ba-fit li a:hover { color: ${BW.clay}; }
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
        .ba-faq-mail { color: ${BW.inkH}; text-decoration: none; border-bottom: 1px solid ${BW.clay}; transition: color 200ms ease; }
        .ba-faq-mail:hover { color: ${BW.clay}; }
      `}</style>
      <div style={{ maxWidth: 1240, margin: BA_ALIGN }}>
        <Reveal kind="fadeIn" className="ba-rail" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 24 }}>
          <span>§05</span>
          <span style={{ width: 28, height: 1, background: BW.clay }} />
          <span>Fit check</span>
        </Reveal>
        <Reveal kind="rise" as="h2" style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(40px, 7vw, 72px)", lineHeight: 0.95, letterSpacing: "-0.03em", margin: "0 0 clamp(32px, 4vw, 48px)", color: BW.inkH, maxWidth: 900 }}>
          Who it&rsquo;s for, <em style={{ color: BW.clay, fontStyle: "italic", fontWeight: 400 }}>and who it isn&rsquo;t.</em>
        </Reveal>

        {/* the two panels */}
        <Reveal kind="cascade" stagger={160} className="ba-fit" style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 18 : 24 }}>
          {[{ tone: "fit", label: "A fit if", items: BA_FIT, sym: "✓" }, { tone: "not", label: "Not a fit if", items: BA_NOT_FIT, sym: "✕" }].map((g) => (
            <div key={g.tone} style={{ display: "grid" }}>
              <div style={panel(g.tone)}>
                <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: g.tone === "fit" ? BW.forest : BW.clay, fontWeight: 700, marginBottom: 22 }}>{g.label}</div>
                <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 18 }}>
                  {g.items.map((it, k) => (
                    <li key={k} style={{ display: "flex", alignItems: "flex-start", gap: 14, fontFamily: BW.ffSerif, fontSize: "clamp(18px, 1.6vw, 20px)", lineHeight: 1.45, color: BW.inkH }}>
                      <span aria-hidden style={mark(g.tone)}>{g.sym}</span>
                      <span>{it.t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </Reveal>

        {/* the questions */}
        <div className="ba-faq" style={{ marginTop: "clamp(56px, 7vw, 96px)", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 0.8fr) minmax(0, 1.5fr)", gap: isMobile ? 24 : "clamp(40px, 5vw, 88px)", alignItems: "start" }}>
          <div style={{ position: isMobile ? "static" : "sticky", top: 120 }}>
            <Reveal kind="fadeIn" style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 16 }}>Common questions</Reveal>
            <Reveal kind="rise" as="h3" style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(32px, 4vw, 48px)", lineHeight: 1, letterSpacing: "-0.025em", margin: "0 0 16px", color: BW.inkH }}>
              The questions we hear most.
            </Reveal>
            <Reveal kind="rise" delay={100} as="p" style={{ fontFamily: BW.ffSerif, fontSize: 17, lineHeight: 1.55, color: BW.ink2, margin: 0, maxWidth: "32ch" }}>
              Still curious about something? Write to us at <a className="ba-faq-mail" href="mailto:hello@boondockwalker.com">hello@boondockwalker.com</a> and a principal will reply.
            </Reveal>
          </div>
          <Reveal kind="cascade" stagger={70}>
            {BA_FAQ.map((f, i) => (
              <details key={i} open={i === 0}>
                <summary style={{ display: "flex", alignItems: "center", gap: 16, padding: "22px 0", fontFamily: BW.ffD, fontStyle: "normal", fontWeight: 400, fontSize: "clamp(21px, 2.2vw, 26px)", lineHeight: 1.2, letterSpacing: "-0.015em", color: BW.inkH }}>
                  <span style={{ flex: 1 }}>{f.q}</span>
                </summary>
                <div style={{ padding: "0 0 24px", fontFamily: BW.ffSerif, fontSize: 17, lineHeight: 1.55, color: BW.ink2, maxWidth: "60ch" }}>
                  {f.a}
                </div>
              </details>
            ))}
          </Reveal>
        </div>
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
      <div style={{ maxWidth: 980, margin: BA_ALIGN, display: "flex", alignItems: "baseline", gap: 20, flexWrap: "wrap", justifyContent: "space-between" }}>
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
   §06 · CLOSING CTA
   ──────────────────────────────────────────────────────────────────── */
function BACTA() {
  return (
    <section style={{ background: BW.clay, color: BW.chalk50, padding: "clamp(72px, 12vw, 140px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG, position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(20,16,12,0.06) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "multiply", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1440, margin: "0 auto", position: "relative" }}>
        <Reveal kind="fadeIn" className="ba-rail" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.chalk2, fontWeight: 700, marginBottom: 36, flexWrap: "wrap" }}>
          <span>§06</span>
          <span style={{ width: 28, height: 1, background: BW.chalk2 }} />
          <span>Start</span>
        </Reveal>
        <Reveal kind="rise" as="h2" style={{ fontFamily: BW.ffD, fontSize: "clamp(44px, 8.4vw, 124px)", fontWeight: 400, letterSpacing: "-0.03em", lineHeight: 0.9, margin: "0 0 40px", color: BW.chalk50 }}>
          Put your brand <em style={{ color: BW.ink, fontStyle: "normal", fontWeight: 400 }}>to work.</em>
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
  // The sections render after the browser has already tried to follow a
  // link like brand-agent.html#team, so jump to the anchor once they exist.
  React.useEffect(() => {
    const id = decodeURIComponent((window.location.hash || "").slice(1));
    if (!id) return undefined;
    const t = setTimeout(() => { const el = document.getElementById(id); if (el) el.scrollIntoView({ block: "start" }); }, 120);
    return () => clearTimeout(t);
  }, []);
  return (
    <div>
      <style>{BA_MOTION_CSS}</style>
      <BAHero />
      <BAProblem />
      {BA_TEAM_VARIANT === "cards" ? <BATeam /> : BA_TEAM_VARIANT === "spotlight" ? <BATeamSpotlight /> : BA_TEAM_VARIANT === "lineup" ? <BATeamLineup /> : BA_TEAM_VARIANT === "lineup2" ? <BATeamLineupSplit /> : <BATeamRoster live />}
      <BAContinuity />
      <BAExtend />
      <BAFitFaq />
      <BARelated />
      <BACTA />
      <V3Footer />
    </div>
  );
}

window.BrandAgentPage = BrandAgentPage;
