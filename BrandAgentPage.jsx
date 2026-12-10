/* global React, BW, SiteHeader, V3Footer, BAMascot, useMediaQuery */
/* Brand Agent — standalone page.
   Sections, in order:
     §01 Hero (ink)
     §02 The problem (chalk50 — short two-paragraph prose)
     §03 What's in the build (chalk — 5 cards)
     §04 The team of agents (chalk50 — 8 role cards)
     §05 It stays current (plum)
     §06 Extend it · Lab (forest, id="extend")
     §07 Fit / not fit (chalk50 — two columns)
     §08 FAQ (chalk50 — <details> accordion)
     §09 Closing CTA (clay — mailto)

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
   §01 · HERO
   ──────────────────────────────────────────────────────────────────── */
function BAHero() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isWide = useMediaQuery("(min-width: 1024px)");
  const [poke, setPoke] = React.useState(0);
  // Bob himself, tucked small into the lower right: a utility, not the brand. Click him and he wiggles.
  const bob = (
    <div onClick={() => setPoke((n) => n + 1)} title="Say hello to Bob" className="ba-bob-in"
      style={{ position: "relative", justifySelf: "end", alignSelf: "end", cursor: "pointer", margin: isWide ? "0 0 -24px" : "36px 0 -16px auto", width: isWide ? "min(250px, 19.75vw)" : isMobile ? 120 : 152 }}>
      <BAMascot role="agent" tone="dark" glasses tie cast interactive size={460} style={{ width: "100%", height: "auto" }} action="wiggle" actionKey={poke} title="Bob, the Brand Agent" />
      <div style={{ textAlign: "center", marginTop: isWide ? "-14%" : "-12%", position: "relative", fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.26em", textTransform: "uppercase", color: BW.brass, fontWeight: 700 }}>
        Meet Bob, your brand agent
      </div>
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
          Your brand,<br />
          <em style={{ color: BW.clay300, fontWeight: 400, fontStyle: "italic" }}>on call.</em>
        </Reveal>

        <Reveal kind="rise" delay={300} as="p" style={{ fontFamily: BW.ffSerif, fontSize: "clamp(17px, 2.4vw, 22px)", lineHeight: 1.5, color: BW.chalk2, maxWidth: "52ch", margin: "44px 0 0" }}>
          An AI agent that knows your brand the way your best people do — and never has a day off.
        </Reveal>

        <Reveal kind="rise" delay={440} style={{ marginTop: 44, display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center" }}>
          <a href={BA_INQUIRY_HREF} className="ba-btn" style={{ background: BW.clay, color: BW.chalk50, padding: "14px 24px", borderRadius: 999, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, textDecoration: "none" }}>
            Start an inquiry →
          </a>
          <a href="#build" className="ba-btn" style={{ background: "transparent", color: BW.chalk50, padding: "14px 24px", borderRadius: 999, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, textDecoration: "none", border: `1.5px solid rgba(244,236,218,0.45)` }}>
            See what&rsquo;s in the build →
          </a>
        </Reveal>
        </div>
        {bob}
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────
   §02 · THE PROBLEM
   ──────────────────────────────────────────────────────────────────── */
function BAProblem() {
  return (
    <section style={{ background: BW.chalk50, color: BW.ink, padding: "clamp(72px, 10vw, 120px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG }}>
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
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────
   §03 · WHAT'S IN THE BUILD (5 cards)
   ──────────────────────────────────────────────────────────────────── */
const BA_BUILD = [
  { n: "01", t: "Foundation, encoded",   body: (<>We run your brand foundation through <a href="vesper.html" style={{ color: "inherit", textDecoration: "none", borderBottom: `1px solid currentColor` }}>Vesper</a> — our AI-guided brand foundation builder — to generate the agent’s core: voice, story, tenets, positioning, audience, and product language.</>) },
  { n: "02", t: "Knowledge curation",    body: "We add what the foundation doesn’t capture: product detail, proof points, case language, objections, competitive framing, the things only your team knows." },
  { n: "03", t: "Voice calibration",     body: "Senior principals test and tune the agent against real tasks until it sounds like you on a good day, not a template." },
  { n: "04", t: "Deployment",            body: "Set up and configured on up to two platforms your team already uses." },
  { n: "05", t: "Team training",         body: "Working sessions so your people know how to use it, when to trust it, and when to override it." },
];

function BABuild() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isTablet = useMediaQuery("(max-width: 1100px)");
  const cols = isMobile ? "1fr" : isTablet ? "1fr 1fr" : "repeat(5, 1fr)";
  return (
    <section id="build" style={{ background: BW.chalk, color: BW.ink, padding: "clamp(72px, 10vw, 120px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <Reveal kind="fadeIn" className="ba-rail" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 24 }}>
          <span>§02</span>
          <span style={{ width: 28, height: 1, background: BW.clay }} />
          <span>What&rsquo;s in the build</span>
        </Reveal>
        <Reveal kind="rise" as="h2" style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(40px, 7vw, 72px)", lineHeight: 0.95, letterSpacing: "-0.03em", margin: "0 0 56px", color: BW.inkH, maxWidth: 900 }}>
          Five pieces. <em style={{ color: BW.clay, fontStyle: "italic", fontWeight: 400 }}>Shipped together.</em>
        </Reveal>

        <Reveal kind="cascade" stagger={100} style={{ display: "grid", gridTemplateColumns: cols, gap: 20 }}>
          {BA_BUILD.map((c) => (
            <div key={c.n} style={{ display: "grid" }}>
            <div className="ba-build-card" style={{ background: BW.chalk50, border: `1px solid ${BW.ink}`, padding: "28px 24px 32px", display: "flex", flexDirection: "column", gap: 14, minHeight: 240 }}>
              <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.clay, fontWeight: 700 }}>{c.n}</div>
              <div style={{ fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(22px, 2.2vw, 26px)", lineHeight: 1.1, letterSpacing: "-0.015em", color: BW.inkH }}>{c.t}</div>
              <p style={{ fontFamily: BW.ffSerif, fontSize: 15, lineHeight: 1.55, color: BW.ink2, margin: 0 }}>{c.body}</p>
            </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────
   §04 · THE TEAM OF AGENTS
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
    <section data-bob-hero style={{ background: BW.chalk50, color: BW.ink, padding: "clamp(72px, 10vw, 120px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <Reveal kind="fadeIn" className="ba-rail" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 24 }}>
          <span>§03</span>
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
   §05 · IT STAYS CURRENT
   ──────────────────────────────────────────────────────────────────── */
function BAContinuity() {
  return (
    <section style={{ background: BW.plum, color: BW.chalk50, padding: "clamp(72px, 10vw, 120px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG, position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(20,16,12,0.08) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "multiply", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1180, margin: "0 auto", position: "relative" }}>
        <Reveal kind="fadeIn" className="ba-rail" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.brass, fontWeight: 700, marginBottom: 28 }}>
          <span>§04</span>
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
   §06 · EXTEND IT (Lab)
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
            <span>§05</span>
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
   §07 · FIT / NOT FIT
   ──────────────────────────────────────────────────────────────────── */
function BAFit() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  return (
    <section style={{ background: BW.chalk50, color: BW.ink, padding: "clamp(72px, 10vw, 120px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <Reveal kind="fadeIn" className="ba-rail" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 24 }}>
          <span>§06</span>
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
   §08 · FAQ (native accordion)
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
          <span>§07</span>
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
   §09 · CLOSING CTA
   ──────────────────────────────────────────────────────────────────── */
function BACTA() {
  return (
    <section style={{ background: BW.clay, color: BW.chalk50, padding: "clamp(72px, 12vw, 140px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG, position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(20,16,12,0.06) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "multiply", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1440, margin: "0 auto", position: "relative" }}>
        <Reveal kind="fadeIn" className="ba-rail" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.chalk2, fontWeight: 700, marginBottom: 36, flexWrap: "wrap" }}>
          <span>§08</span>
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
  .ba-build-card { transition: translate 260ms cubic-bezier(.2,.8,.2,1), box-shadow 260ms cubic-bezier(.2,.8,.2,1); }
  .ba-build-card:hover { translate: -4px -4px; box-shadow: 6px 6px 0 #C44A2A; }
  .ba-related { transition: color 200ms ease, padding-right 260ms cubic-bezier(.2,.7,.2,1); }
  .ba-related:hover { color: #C44A2A !important; padding-right: 6px; }
  @media (prefers-reduced-motion: reduce) {
    .ba-rail > span:nth-child(2) { transition: none; transform: none; }
    .ba-bob-in { animation: none; }
    .ba-btn, .ba-build-card, .ba-related { transition: none; }
    .ba-btn:hover, .ba-build-card:hover { translate: none; }
  }
`;

function BrandAgentPage() {
  return (
    <div>
      <style>{BA_MOTION_CSS}</style>
      <BAHero />
      <BAProblem />
      <BABuild />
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
