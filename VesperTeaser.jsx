/* global React, BW */
/* Vesper — teaser page on the Boondock Walker site. Announces Vesper and
   routes all signups to the canonical waitlist at vesper.build. */

function VesperMark({ size = 72, theme = "light" }) {
  // Compact Vesper mark — the gold sparkle inside a circle outline.
  // "light" = navy circle on cream (default); "dark" = chalk circle on
  // the night-sky treatment, where the navy variant would disappear.
  const src = theme === "dark" ? "assets/vesper-mark-dark.svg" : "assets/vesper-mark.svg";
  return (
    <img
      src={src}
      alt="Vesper"
      style={{ display: "block", width: size, height: size }}
    />
  );
}

/* NightSky — the atmospheric layer for §01.
   A seeded star field of 4-point sparkles (same geometry as the
   Vesper mark) at varied sizes and opacities, and a few falling
   stars that cross down-left in under a second. The meteor rules
   are ported verbatim from the Vesper app
   (src/app/globals.css `.star-meteor` on branch claude/meteor-taper)
   so the two surfaces share the same look. Suppressed under
   prefers-reduced-motion. */
function NightSky() {
  const SPARKLE = "M50 10L54.5 45.5L90 50L54.5 54.5L50 90L45.5 54.5L10 50L45.5 45.5Z";

  // Deterministic placement — no randomness at render time, so the
  // field is stable across re-renders and between viewers.
  // [left%, top%, baseOpacity, sizePx]
  const stars = [
    [4,12,0.9,6],[9,38,0.6,4.5],[14,22,0.8,4.5],[18,64,0.7,5],[23,8,0.9,6],
    [27,46,0.5,4],[31,78,0.7,4.5],[36,18,0.6,4.5],[40,52,0.9,7],[45,30,0.7,5],
    [48,70,0.5,4],[53,14,0.8,5.5],[58,42,0.6,4.5],[62,82,0.9,6],[67,24,0.7,4.5],
    [71,58,0.8,5.5],[76,36,0.6,4.5],[80,74,0.9,5.5],[84,16,0.5,4],[88,48,0.7,4.5],
    [92,28,0.8,5],[95,66,0.6,4.5],[6,56,0.5,4],[12,86,0.7,4.5],[21,38,0.4,3.5],
    [34,62,0.4,3.5],[44,10,0.5,4],[55,88,0.6,4.5],[65,50,0.4,3.5],[73,12,0.7,4.5],
    [82,60,0.4,3.5],[91,84,0.5,4],[16,48,0.4,3.5],[29,28,0.6,4.5],[50,80,0.5,4],
    [60,20,0.4,3.5],[70,90,0.6,4.5],[78,52,0.4,3.5],[86,32,0.5,4],[20,76,0.7,4.5],
  ];

  // Falling stars. The Vesper app seeds these via mulberry32; here we
  // pin them deterministically to a handful of starting positions in
  // the right half of the hero, each with its own cycle length.
  // [top%, left%, every(s), delay(s)]
  const meteors = [
    [12, 72, 18, 2],
    [26, 82, 22, 11],
  ];

  return (
    <>
      <style>{`
        /* Star field twinkle */
        @keyframes bdw-vesper-twinkle {
          0%, 100% { opacity: var(--bdw-star-a, 0.7); }
          50%      { opacity: calc(var(--bdw-star-a, 0.7) * 0.35); }
        }
        .bdw-vesper-star { animation: bdw-vesper-twinkle 4.2s ease-in-out infinite; }

        /* .star-meteor — ported from vesper-app / globals.css
           (branch claude/meteor-taper). Trail is a ::after wedge
           clipped so it's full-height at the head and tapers to a
           point at the tail. Head is a ::before dot centred on the
           trail with a two-ring amber box-shadow. Must live on
           pseudo-elements: a clip-path on the element itself would
           clip the head too and kill its glow. */
        .bdw-star-meteor {
          position: absolute;
          width: 150px;
          height: 3.5px;
          opacity: 0;
          transform-origin: left center;
          pointer-events: none;
          animation: bdw-star-meteor var(--every, 16s) cubic-bezier(0.3, 0, 0.6, 1) var(--delay, 3s) infinite;
        }
        .bdw-star-meteor::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, rgba(255, 250, 240, 0.95) 0%, rgba(255, 244, 220, 0.55) 15%,
                      rgba(232, 192, 121, 0.26) 44%, rgba(232, 192, 121, 0) 100%);
          clip-path: polygon(0 0, 0 100%, 100% 50%);
          filter: blur(0.35px);
        }
        .bdw-star-meteor::before {
          content: "";
          position: absolute;
          left: -1.5px;
          top: 50%;
          transform: translateY(-50%);
          width: 4.5px;
          height: 4.5px;
          border-radius: 999px;
          background: #FFF8EC;
          box-shadow: 0 0 5px 1.5px rgba(255, 246, 228, 0.9), 0 0 14px 5px rgba(232, 192, 121, 0.34);
          z-index: 1;
        }
        @keyframes bdw-star-meteor {
          0%   { opacity: 0;   transform: rotate(-32deg) translateX(0); }
          1%   { opacity: 1; }
          5%   { opacity: 0.9; }
          7%   { opacity: 0;   transform: rotate(-32deg) translateX(-260px); }
          100% { opacity: 0;   transform: rotate(-32deg) translateX(-260px); }
        }

        @media (prefers-reduced-motion: reduce) {
          .bdw-star-meteor, .bdw-vesper-star { animation: none !important; }
          .bdw-star-meteor { display: none; }
        }
      `}</style>

      {/* Star field — each sparkle is its own absolutely-positioned
          SVG so the 4-point shape keeps 1:1 aspect at every width. */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {stars.map(([x, y, a, size], i) => (
          <svg
            key={i}
            className="bdw-vesper-star"
            viewBox="0 0 100 100"
            style={{ position: "absolute", left: `${x}%`, top: `${y}%`, width: size, height: size, "--bdw-star-a": a, animationDelay: `${(i % 7) * 0.6}s` }}
          >
            <path d={SPARKLE} fill="#FBF7EE" />
          </svg>
        ))}
      </div>

      {/* Falling stars */}
      {meteors.map(([top, left, every, delay], i) => (
        <span
          key={i}
          aria-hidden="true"
          className="bdw-star-meteor"
          style={{ top: `${top}%`, left: `${left}%`, "--every": `${every}s`, "--delay": `${delay}s` }}
        />
      ))}
    </>
  );
}

/* Sections share one left edge with the hero (the site's 1440 container);
   narrower measures sit flush left inside it rather than centring. */
const VS_ALIGN = "0 auto 0 max(0px, calc((100% - 1440px) / 2))";

function VesperPage() {
  const isMobile = useMediaQuery("(max-width: 900px)");
  const isNarrow = useMediaQuery("(max-width: 560px)");

  const Foot = () => (
    <footer style={{ background: BW.ink, color: BW.chalk50, fontFamily: BW.ffG, padding: "44px clamp(20px, 5vw, 64px)" }}>
      <div style={{ maxWidth: 1240, margin: VS_ALIGN, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 32, alignItems: "start" }}>
        <div>
          <img src="assets/BW-lockup-color.svg?v=8" alt="Boondock Walker" style={{ height: 39, display: "block" }} />
          <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.chalk3, marginTop: 14 }}>The bureau · est. 2015 · Cleveland</div>
        </div>
        <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: BW.chalk2, lineHeight: 2 }}>
          <a href="work.html" style={{ display: "block", color: BW.chalk2, textDecoration: "none" }}>Work</a>
          <a href="capabilities.html" style={{ display: "block", color: BW.chalk2, textDecoration: "none" }}>Capabilities</a>
          <a href="lab.html" style={{ display: "block", color: BW.chalk2, textDecoration: "none" }}>The Lab</a>
          <a href="field-notes.html" style={{ display: "block", color: BW.chalk2, textDecoration: "none" }}>Field Notes</a>
        </div>
        <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.chalk3, lineHeight: 1.8 }}>© 2026 BDW Bureau<br/>Vesper · A bureau release</div>
      </div>
    </footer>
  );

  return (
    <div style={{ minHeight: "100vh", fontFamily: BW.ffG, color: BW.ink }}>
      {/* bisect=false keeps the nav fully transparent so the night-sky
          navy (carried by the body) reads continuously through it;
          tone="dark" switches the top-rail text to chalk for the dark
          hero. The top rail scrolls off before the pill pins, so the
          dark tone only applies while the sky is in view. */}
      <SiteHeader current={null} sticky={true} bisect={false} tone="dark" />

      {/* §01 — Masthead / Hero · Vesper night-sky treatment.
          Dark navy ground (the lockup's navy), a quiet star field, and
          two gold shooting-star streaks that cross the sky on a long
          loop (suppressed under prefers-reduced-motion). The §02 band
          below returns to cream, so the sky reads as one atmospheric
          moment at the top of the page. */}
      <section style={{ background: "radial-gradient(ellipse at 60% 0%, #233a52 0%, #1C2B3A 45%, #121c27 100%)", borderBottom: `1.5px solid ${BW.ink}`, position: "relative", overflow: "hidden", color: BW.chalk50 }}>
        <NightSky />
        <div style={{ maxWidth: 1568, margin: "0 auto", padding: "clamp(48px, 8vw, 96px) clamp(20px, 5vw, 64px) clamp(48px, 6vw, 80px)", position: "relative", zIndex: 2 }}>
          {/* Editorial nameplate */}
          <Reveal kind="fadeIn" style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: isMobile ? 24 : 40, alignItems: isMobile ? "flex-start" : "flex-end", justifyContent: "space-between", paddingBottom: 28, borderBottom: `1px solid rgba(251,247,238,0.28)` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <VesperMark size={isMobile ? 56 : 80} theme="dark" />
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.brass, fontWeight: 700 }}>A bureau release · 2026</div>
                <div style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(251,247,238,0.6)", fontWeight: 600 }}>From the Lab at Boondock Walker</div>
              </div>
            </div>
            <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(251,247,238,0.6)", fontWeight: 600, textAlign: isMobile ? "left" : "right" }}>
              Vol I · No 01<br/>Early access · rolling
            </div>
          </Reveal>

          {/* Title — the signature single word. Plain text in a Reveal
             rise. MaskWords with overflow:hidden crops glyphs at this
             tight lineHeight 0.84. */}
          <Reveal kind="rise" delay={140} as="h1" style={{ fontFamily: BW.ffD, fontWeight: 400, fontStyle: "normal", fontSize: "clamp(72px, 18vw, 220px)", lineHeight: 0.84, letterSpacing: "-0.02em", margin: "clamp(36px, 5vw, 56px) 0 clamp(28px, 4vw, 40px)", color: BW.chalk50 }}>
            Vesper.
          </Reveal>

          {/* Tagline */}
          <Reveal kind="wipeUp" delay={320} as="p" style={{ fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(28px, 4.8vw, 56px)", lineHeight: 1.05, letterSpacing: "-0.015em", margin: "0 0 clamp(24px, 3vw, 32px)", color: BW.chalk50, maxWidth: "26ch" }}>
            Build a living brand foundation,<br/>AI-guided — <em style={{ color: BW.brass, fontStyle: "italic", fontWeight: 400 }}>for founders and small businesses.</em>
          </Reveal>

          {/* Standfirst */}
          <Reveal kind="rise" delay={560} as="p" style={{ fontFamily: BW.ffSerif, fontSize: "clamp(17px, 2.1vw, 22px)", lineHeight: 1.5, margin: "0 0 clamp(36px, 4vw, 48px)", color: "rgba(251,247,238,0.82)", maxWidth: "62ch" }}>
            Most brands are built on a foundation that's never been defined. Vesper fixes that. A new product from the Boondock Walker Lab, Vesper guides founders and small business owners through a proven brand strategy process — and delivers a living brand foundation that grows with the business. Built for companies that aren't ready for a full agency engagement, but are ready to build something that lasts.
          </Reveal>

          {/* Ledger row — dark tiles on the night sky, cascade in cell-by-cell */}
          <Reveal kind="cascade" stagger={110} delay={720} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)", borderTop: `1px solid rgba(251,247,238,0.28)`, borderLeft: `1px solid rgba(251,247,238,0.28)` }}>
            {[
              { k: "What it is", v: "An AI-guided brand strategy platform from Boondock Walker" },
              { k: "Who it's for", v: "Founders and small businesses without a defined brand foundation" },
              { k: "How fast", v: "Days, not months" },
              { k: "How much", v: "A fraction of agency cost" },
            ].map((s) => (
              <div key={s.k} style={{ padding: "18px 20px", borderRight: `1px solid rgba(251,247,238,0.28)`, borderBottom: `1px solid rgba(251,247,238,0.28)`, background: "rgba(10,16,24,0.35)", backdropFilter: "blur(4px)" }}>
                <div style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.brass, fontWeight: 700, marginBottom: 6 }}>{s.k}</div>
                <div style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 17, lineHeight: 1.25, color: BW.chalk50, fontWeight: 400, letterSpacing: "-0.01em" }}>{s.v}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* §02 — The methodology · GUIDE */}
      <section style={{ background: BW.chalk50, color: BW.ink, padding: "clamp(56px, 8vw, 100px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}` }}>
        <div style={{ maxWidth: 1240, margin: VS_ALIGN }}>
          <Reveal kind="rise" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 32, flexWrap: "wrap" }}>
            <span>§02</span><span style={{ width: 28, height: 1, background: BW.clay }} /><span>The methodology</span>
          </Reveal>
          <Reveal kind="rise" delay={120} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.2fr 1fr", gap: isMobile ? 28 : 64, alignItems: "start", marginBottom: 40 }}>
            <h2 style={{ fontFamily: BW.ffD, fontSize: "clamp(40px, 7vw, 72px)", fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 0.98, margin: 0, color: BW.inkH }}>
              Built on a proven framework. <em style={{ color: BW.clay, fontStyle: "italic", fontWeight: 400 }}>The GUIDE methodology.</em>
            </h2>
            <p style={{ fontFamily: BW.ffSerif, fontSize: 17, lineHeight: 1.6, color: BW.ink2, margin: 0, maxWidth: "44ch" }}>
              Vesper isn't just AI. It's AI guided by a framework Boondock Walker brand strategists have used for years. Five steps, applied in order, that take you from a blank page to a complete brand foundation.
            </p>
          </Reveal>

          {/* GUIDE — five steps */}
          <Reveal kind="rise" delay={280} style={{ border: `1.5px solid ${BW.ink}`, background: BW.chalk }}>
            <div style={{ padding: "14px 22px", borderBottom: `1px solid ${BW.ruleL}`, fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>The GUIDE framework</span>
              <span style={{ color: "rgba(20,16,12,0.55)", fontWeight: 600 }}>From discovery to delivery</span>
            </div>
            <Reveal kind="cascade" stagger={120} delay={200} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(5, 1fr)" }}>
              {[
                { letter: "G", k: "Gather",     v: "Discovery — your business, your market, your audience, and the story only you can tell." },
                { letter: "U", k: "Understand", v: "Finding the patterns, tensions, and truths that become your strategic raw material." },
                { letter: "I", k: "Identify",   v: "Pinpointing the core — your values, purpose, positioning, and personality." },
                { letter: "D", k: "Design",     v: "Designing the external expression of your foundation — voice, message, brand promise." },
                { letter: "E", k: "Execute",    v: "Everything comes together in your living brand foundation, ready from day one." },
              ].map((p, i) => (
                <div key={p.letter} style={{ padding: "22px 22px", borderRight: !isMobile && i < 4 ? `1px solid ${BW.ruleL}` : "none", borderBottom: isMobile && i < 4 ? `1px solid ${BW.ruleL}` : "none", display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ fontFamily: BW.ffD, fontStyle: "normal", fontSize: 52, lineHeight: 0.9, color: BW.clay, fontWeight: 700, letterSpacing: "-0.035em" }}>{p.letter}</div>
                  <div style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 20, lineHeight: 1.15, color: BW.inkH, fontWeight: 400, letterSpacing: "-0.015em" }}>{p.k}</div>
                  <div style={{ fontFamily: BW.ffSerif, fontSize: 14, lineHeight: 1.5, color: BW.ink2 }}>{p.v}</div>
                </div>
              ))}
            </Reveal>
          </Reveal>

          <Reveal kind="cascade" stagger={100} delay={200} style={{ marginTop: 18, display: "flex", flexWrap: "wrap", gap: 16, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.ink2, fontWeight: 700 }}>
            <span>● Days, not months</span>
            <span>● A fraction of agency cost</span>
            <span>● Evolves with your business</span>
          </Reveal>
        </div>
      </section>

      {/* §03 — The deliverable · Four buckets */}
      <section style={{ background: BW.chalk, color: BW.ink, padding: "clamp(56px, 8vw, 100px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}` }}>
        <div style={{ maxWidth: 1240, margin: VS_ALIGN }}>
          <Reveal kind="rise" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 32, flexWrap: "wrap" }}>
            <span>§03</span><span style={{ width: 28, height: 1, background: BW.clay }} /><span>The deliverable</span>
          </Reveal>
          <Reveal kind="rise" delay={120} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.2fr 1fr", gap: isMobile ? 28 : 64, alignItems: "start", marginBottom: 40 }}>
            <h2 style={{ fontFamily: BW.ffD, fontSize: "clamp(40px, 7vw, 72px)", fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 0.98, margin: 0, color: BW.inkH }}>
              Not a document.<br/><em style={{ color: BW.clay, fontStyle: "italic", fontWeight: 400 }}>A living foundation.</em>
            </h2>
            <p style={{ fontFamily: BW.ffSerif, fontSize: 17, lineHeight: 1.6, color: BW.ink2, margin: 0, maxWidth: "44ch" }}>
              Everything your brand needs to operate with clarity — in one place, always current, built to grow with you.
            </p>
          </Reveal>

          {/* Open 2-column layout — no outer box, no cross-rules; each
              bucket carries a thin top rule in its own colour for ID.
              align-items:start so the shorter bucket (02) doesn't get
              stretched to match the taller one, which is where the
              "hole" was coming from in the old windowpane version.
              Keeps editorial rhythm after the bordered GUIDE row.
              Cascades in bucket-by-bucket on scroll. */}
          <Reveal kind="cascade" stagger={140} delay={280} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", columnGap: 72, rowGap: isMobile ? 40 : 56, alignItems: "start" }}>
            {[
              { n: "01", eyebrow: "Who you are",          title: "Internal Identity",    items: ["Vision", "Core Purpose", "Mission", "Core Brand Values", "Brand Personality"], c: BW.clay },
              { n: "02", eyebrow: "What you communicate", title: "External Positioning", items: ["Brand Promise", "Value Proposition", "Position Statement"],                   c: BW.brass },
              { n: "03", eyebrow: "How you show up",      title: "Identity Guidelines",  items: ["Color Palette", "Typography", "Image and Illustration Style", "Usage Guidelines"], c: BW.plum },
              { n: "04", eyebrow: "Putting it to work",   title: "Messaging in Action",  items: ["Email templates", "Social Media Messaging", "Elevator Pitch Frameworks"],      c: BW.forest },
            ].map((b) => (
              <div key={b.n} style={{ borderTop: `3px solid ${b.c}`, paddingTop: 18, display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <div style={{ fontFamily: BW.ffG, fontSize: 32, fontWeight: 700, color: b.c, letterSpacing: "-0.02em", lineHeight: 0.9 }}>{b.n}</div>
                  <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: b.c, fontWeight: 700 }}>{b.eyebrow}</div>
                </div>
                <h3 style={{ fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: 28, lineHeight: 1.15, color: BW.inkH, margin: 0, letterSpacing: "-0.02em" }}>{b.title}</h3>
                <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
                  {b.items.map(it => (
                    <li key={it} style={{ fontFamily: BW.ffSerif, fontSize: 15.5, lineHeight: 1.5, color: BW.ink2, display: "flex", gap: 10, alignItems: "baseline" }}>
                      <span style={{ width: 5, height: 5, background: b.c, borderRadius: "50%", flexShrink: 0, transform: "translateY(-3px)" }} />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Pullquote band on ink — the thesis */}
      <section style={{ background: BW.ink, color: BW.chalk50, padding: "clamp(56px, 8vw, 96px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(${BW.chalk50} 1px, transparent 1px), linear-gradient(90deg, ${BW.chalk50} 1px, transparent 1px)`, backgroundSize: "60px 60px", opacity: 0.04, pointerEvents: "none" }} />
        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", textAlign: "center" }}>
          <Reveal kind="fadeIn" style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.brass, fontWeight: 700, marginBottom: 28 }}>★ The thesis</Reveal>
          <Reveal kind="rise" delay={160} as="blockquote" style={{ fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(28px, 4.6vw, 56px)", lineHeight: 1.08, letterSpacing: "-0.012em", margin: 0, color: BW.chalk50 }}>
            "It's not a design problem. It's not a marketing problem. It's a foundation problem."
          </Reveal>
          <Reveal kind="fadeIn" delay={420} style={{ marginTop: 32, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.24em", textTransform: "uppercase", color: BW.chalk3, fontWeight: 700 }}>— Field Notes № 22</Reveal>
        </div>
      </section>

      {/* §04 — Who it's for · Two audiences */}
      <section style={{ background: BW.chalk50, color: BW.ink, padding: "clamp(56px, 8vw, 100px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}` }}>
        <div style={{ maxWidth: 1240, margin: VS_ALIGN }}>
          <Reveal kind="rise" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 32, flexWrap: "wrap" }}>
            <span>§04</span><span style={{ width: 28, height: 1, background: BW.clay }} /><span>Who it's for</span>
          </Reveal>
          <Reveal kind="rise" delay={120} as="h2" style={{ fontFamily: BW.ffD, fontSize: "clamp(40px, 7vw, 72px)", fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 0.98, margin: "0 0 48px", color: BW.inkH, maxWidth: "26ch" }}>
            A rock-solid foundation.<br/><em style={{ color: BW.clay, fontStyle: "italic", fontWeight: 400 }}>Built for founders.</em>
          </Reveal>

          <Reveal kind="cascade" stagger={160} delay={280} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", border: `1.5px solid ${BW.ink}`, background: BW.chalk }}>
            {[
              {
                eyebrow: "Early-stage founders",
                head: "You know your business. You haven't defined your brand.",
                body: "You know your product and your market — but when someone asks what your brand stands for, you're still working it out. Vesper gives you the foundation before you build everything else, so every decision from here has something to stand on.",
                c: BW.clay,
              },
              {
                eyebrow: "Established small businesses",
                head: "You've grown. But growth without a foundation creates drift.",
                body: "You've grown organically, but inconsistent messaging and unclear positioning are holding you back. Vesper defines the foundation you've been operating without — and gives your next chapter something solid to build from.",
                c: BW.plum,
              },
            ].map((a, i) => (
              <div key={a.eyebrow} style={{ padding: "32px 30px 32px", borderRight: !isMobile && i === 0 ? `1px solid ${BW.ink}` : "none", borderBottom: isMobile && i === 0 ? `1px solid ${BW.ink}` : "none", display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: a.c, fontWeight: 700 }}>{a.eyebrow}</div>
                <h3 style={{ fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(24px, 3vw, 30px)", lineHeight: 1.15, color: BW.inkH, margin: 0, letterSpacing: "-0.02em" }}>{a.head}</h3>
                <p style={{ fontFamily: BW.ffSerif, fontSize: 16, lineHeight: 1.6, color: BW.ink2, margin: 0 }}>{a.body}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* §05 — Early access · Single CTA to vesper.build */}
      <section style={{ background: BW.plum, color: BW.chalk50, padding: "clamp(64px, 9vw, 120px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(${BW.chalk50} 1px, transparent 1px), linear-gradient(90deg, ${BW.chalk50} 1px, transparent 1px)`, backgroundSize: "60px 60px", opacity: 0.04, pointerEvents: "none" }} />
        <div style={{ maxWidth: 1240, margin: VS_ALIGN, position: "relative" }}>
          <Reveal kind="rise" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay300, fontWeight: 700, marginBottom: 32, flexWrap: "wrap" }}>
            <span>§05</span><span style={{ width: 28, height: 1, background: BW.clay300 }} /><span>Join the waitlist</span>
          </Reveal>

          <Reveal kind="rise" delay={120} as="h2" style={{ fontFamily: BW.ffD, fontSize: "clamp(44px, 8vw, 88px)", fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 0.96, margin: "0 0 28px", color: BW.chalk50, maxWidth: "22ch" }}>
            Be among the first to <em style={{ color: BW.brass, fontStyle: "italic", fontWeight: 400 }}>use Vesper.</em>
          </Reveal>
          <Reveal kind="rise" delay={260} as="p" style={{ fontFamily: BW.ffSerif, fontSize: "clamp(17px, 2vw, 21px)", lineHeight: 1.55, margin: "0 0 36px", color: "rgba(251,247,238,0.85)", maxWidth: "56ch" }}>
            The Vesper waitlist is open. Add your email at <strong style={{ color: BW.chalk50, fontWeight: 600 }}>vesper.build</strong> to be in line when access opens for your wave.
          </Reveal>

          <Reveal kind="rise" delay={400} style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
            <a href="https://vesper.build/" target="_blank" rel="noopener noreferrer" style={{ background: BW.brass, color: BW.ink, padding: "16px 26px", borderRadius: 4, fontFamily: BW.ffG, fontSize: 13, letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 700, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10 }}>
              Join the waitlist at vesper.build →
            </a>
            <span style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(251,247,238,0.6)", fontWeight: 600 }}>
              Opens in a new tab
            </span>
          </Reveal>
        </div>
      </section>

      {/* §06 — Learn more · Vesper site + Field Note recirc */}
      <section style={{ background: BW.chalk, color: BW.ink, padding: "clamp(56px, 8vw, 100px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}` }}>
        <div style={{ maxWidth: 1100, margin: VS_ALIGN }}>
          <Reveal kind="rise" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 28, flexWrap: "wrap" }}>
            <span>§06</span><span style={{ width: 28, height: 1, background: BW.clay }} /><span>Learn more</span>
          </Reveal>
          <Reveal kind="rise" delay={120} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.4fr 1fr", gap: isMobile ? 28 : 56, alignItems: "start" }}>
            <div>
              {/* Vesper marketing site — vesper.build */}
              <a href="https://vesper.build/" target="_blank" rel="noopener noreferrer" style={{ display: "block", border: `1.5px solid ${BW.ink}`, padding: "32px clamp(22px, 4vw, 36px) 28px", background: BW.chalk50, textDecoration: "none", color: BW.ink }}>
                <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.brass, fontWeight: 700, marginBottom: 14 }}>The Vesper site · Full product</div>
                <h3 style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.015em", margin: "0 0 16px", color: BW.inkH }}>
                  Visit Vesper for the full story.
                </h3>
                <p style={{ fontFamily: BW.ffSerif, fontSize: 17, lineHeight: 1.55, color: BW.ink2, margin: "0 0 20px" }}>
                  The complete walkthrough of the GUIDE methodology, what's in the deliverable, who Vesper is for, and how to get on the waitlist directly with the product team.
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 16, borderTop: `1px solid ${BW.ruleL}`, fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(20,16,12,0.6)", fontWeight: 600 }}>
                  <span>vesper.build</span>
                  <span style={{ color: BW.ink, fontWeight: 700, borderBottom: `1.5px solid ${BW.ink}`, paddingBottom: 2 }}>Visit the site →</span>
                </div>
              </a>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.ink2, fontWeight: 700 }}>From the Field Notes</div>
              <a href="note.html?slug=introducing-vesper" style={{ display: "block", padding: "16px 0", borderTop: `1px solid ${BW.ruleL}`, borderBottom: `1px solid ${BW.ruleL}`, textDecoration: "none", color: BW.ink }}>
                <div style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.brass, fontWeight: 700, marginBottom: 6 }}>№ 22 · Lab</div>
                <div style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 20, lineHeight: 1.18, color: BW.inkH }}>Introducing Vesper. An AI-guided brand foundation builder for founders and small businesses.</div>
                <div style={{ marginTop: 8, fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(20,16,12,0.55)", fontWeight: 600 }}>Boondock Walker's announcement note.</div>
              </a>
              <a href="note.html?slug=seven-years-unagency" style={{ display: "block", padding: "16px 0", borderBottom: `1px solid ${BW.ruleL}`, textDecoration: "none", color: BW.ink }}>
                <div style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.sky, fontWeight: 700, marginBottom: 6 }}>№ 19 · Voice</div>
                <div style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 20, lineHeight: 1.18, color: BW.inkH }}>Seven years unagency. What we learned, what's next.</div>
                <div style={{ marginTop: 8, fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(20,16,12,0.55)", fontWeight: 600 }}>The strategic shift behind Vesper.</div>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <Foot />
    </div>
  );
}

window.VesperPage = VesperPage;
window.VesperMark = VesperMark;
window.NightSky = NightSky;
