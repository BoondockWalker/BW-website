/* global React, BW, SiteHeader, BW_CAPABILITIES */
/* Capabilities — Hero + Pillars deep dive. */

/* The pillar's figure object. All three tilt toward the pointer on hover.
   mode "rest" (things lying on the table: the journal, the coffee) sets the
   object down as the section arrives, a little rotation settling out as it
   lands with its shadow tightening, then turns it a few degrees as you
   scroll past, shadow staying put underneath. mode "float" (the brain, a
   specimen) bobs gently in the air. `steam` adds wisps off the coffee. */
function CapFigTilt({ children, mode = "rest", steam = false }) {
  const ref = React.useRef(null);
  const [t, setT] = React.useState({ x: 0, y: 0, on: false });
  const still = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rest = mode === "rest";
  const [landed, setLanded] = React.useState(still || !rest);
  const [settled, setSettled] = React.useState(still || !rest);
  const [turn, setTurn] = React.useState(0);

  // set it down when it first comes into view
  React.useEffect(() => {
    if (landed) return undefined;
    const el = ref.current;
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { setLanded(true); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [landed]);
  React.useEffect(() => {
    if (!landed || settled) return undefined;
    const tm = setTimeout(() => setSettled(true), 1250);
    return () => clearTimeout(tm);
  }, [landed, settled]);

  // after it has settled, turn it a few degrees with the scroll
  React.useEffect(() => {
    if (!rest || still || !settled) return undefined;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = ref.current.getBoundingClientRect();
        const k = ((r.top + r.height / 2) - window.innerHeight / 2) / window.innerHeight; // about -1..1 across the screen
        setTurn(Math.max(-1, Math.min(1, k)) * 6);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, [rest, still, settled]);

  const move = (e) => {
    if (still) return;
    const r = ref.current.getBoundingClientRect();
    setT({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5, on: true });
  };

  const lift = rest && !landed;
  const shadow = lift
    ? "drop-shadow(-14px 42px 34px rgba(20,16,12,0.22))"
    : `drop-shadow(${(-t.x * 18).toFixed(1)}px ${(16 - t.y * 10).toFixed(1)}px ${t.on ? 24 : 16}px rgba(20,16,12,${t.on ? 0.36 : 0.42}))`;
  const place = rest
    ? (landed ? `rotate(${turn.toFixed(2)}deg)` : "translate(-6%, 9%) rotate(-9deg) scale(1.05)")
    : "none";
  const placeTx = !rest ? "none" : settled ? "transform 260ms linear" : "transform 1150ms cubic-bezier(.2,1.3,.35,1), opacity 600ms ease";

  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={() => setT({ x: 0, y: 0, on: false })} style={{ width: "100%", height: "100%", perspective: 900 }}>
      <div style={{ width: "100%", height: "100%", transform: `scale(${t.on ? 1.05 : 1}) rotateX(${(-t.y * 10).toFixed(2)}deg) rotateY(${(t.x * 12).toFixed(2)}deg)`, transition: t.on ? "transform 120ms ease-out" : "transform 700ms cubic-bezier(.2,.8,.2,1)", transformStyle: "preserve-3d" }}>
        <div style={{ width: "100%", height: "100%", filter: shadow, transition: "filter 900ms cubic-bezier(.2,.8,.2,1)" }}>
          <div className={rest ? "" : "cap-fig-float"} style={{ width: "100%", height: "100%", transform: rest ? place : undefined, opacity: lift ? 0 : 1, transition: placeTx }}>
            <div style={{ position: "relative", height: "100%", aspectRatio: "1 / 1", maxWidth: "100%", margin: "0 auto" }}>
              {children}
              {steam && !still && (
                <div className="cap-steam" aria-hidden="true" style={{ position: "absolute", left: "42%", top: "14%", width: "30%", height: "42%", pointerEvents: "none" }}>
                  <span /><span /><span /><span />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .cap-fig-float { animation: capFigFloat 7s ease-in-out infinite; }
        @keyframes capFigFloat { 0%, 100% { transform: translateY(0) rotate(-1.6deg); } 50% { transform: translateY(-12px) rotate(1.6deg); } }
        /* steam: soft, blurred puffs that drift up, sway and spread as they fade; no hard edges */
        .cap-steam span { position: absolute; left: 50%; bottom: 0; width: 44%; height: 34%; margin-left: -22%; border-radius: 50%; background: radial-gradient(closest-side, rgba(251,247,238,0.62), rgba(251,247,238,0)); filter: blur(8px); opacity: 0; animation: capSteam 6.4s ease-in-out infinite; }
        .cap-steam span:nth-child(2) { animation-delay: 1.6s; left: 44%; }
        .cap-steam span:nth-child(3) { animation-delay: 3.2s; left: 56%; }
        .cap-steam span:nth-child(4) { animation-delay: 4.8s; left: 48%; }
        @keyframes capSteam {
          0%   { opacity: 0;   transform: translate(0, 10%) scale(.55, .6); }
          20%  { opacity: .9; }
          55%  { opacity: .55; transform: translate(-14%, -120%) scale(.95, 1.05); }
          100% { opacity: 0;   transform: translate(12%, -230%) scale(1.5, 1.4); }
        }
        @media (prefers-reduced-motion: reduce) { .cap-fig-float, .cap-steam span { animation: none; } }
      `}</style>
    </div>
  );
}

function CapHero() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const d = BW_CAPABILITIES.hero;
  return (
    <section style={{ position: "relative", background: BW.ink, color: BW.chalk50, fontFamily: BW.ffG, overflow: "hidden", borderBottom: `1.5px solid ${BW.ink}` }}>
      {/* paper grain */}
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(244,236,218,0.025) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "screen", pointerEvents: "none" }} />
      {/* faint vertical 12-col rules */}
      <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none", display: "grid", gridTemplateColumns: "repeat(12, 1fr)", maxWidth: 1440, margin: "0 auto", opacity: 0.5 }}>
        {Array.from({ length: 11 }).map((_, i) => (
          <div key={i} style={{ borderRight: `1px solid rgba(244,236,218,0.06)`, gridColumn: i + 1 }} />
        ))}
      </div>

      {/* HERO BODY */}
      <div style={{ position: "relative", padding: "clamp(48px, 8vw, 96px) clamp(20px, 5vw, 64px) clamp(56px, 8vw, 96px)", maxWidth: 1328, margin: "0 auto", zIndex: 3 }}>
        <Reveal kind="rise">
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.brass, fontWeight: 700, marginBottom: 36, flexWrap: "wrap" }}>
            <span>Capabilities</span>
          </div>
        </Reveal>
        {/* Title reveals word-by-word on mask-up — each clause a beat. */}
        <h1 data-tight style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(56px, 12vw, 156px)", lineHeight: 0.88, letterSpacing: "-0.015em", margin: 0, color: BW.chalk50, maxWidth: 1180 }}>
          <MaskWords text={d.title} stagger={70} lineHeight={0.88} />
          <br />
          <em style={{ color: BW.clay300, fontWeight: 400, fontStyle: "normal" }}>
            <MaskWords text={d.titleItalic} stagger={70} lineHeight={0.88} />
          </em>
        </h1>
        <Reveal kind="rise" delay={520}>
          <p style={{ fontFamily: BW.ffSerif, fontSize: "clamp(17px, 2.4vw, 22px)", lineHeight: 1.5, color: BW.chalk2, maxWidth: "52ch", margin: "44px 0 0" }}>
            {d.standfirst}
          </p>
        </Reveal>

        {/* Three-pillar marker bar — each cell wears the actual
            section surface colour of its pillar (clay / plum / forest).
            Resting: a wash of that colour over ink. Hover: full flood
            to the pillar's section colour, so clicking previews the
            destination. Number + label match the section colour too,
            and flip to chalk on hover so they stay legible on the
            flooded surface. */}
        <style>{`
          .cap-pillar {
            position: relative;
            transition: background-color .36s cubic-bezier(.2,.7,.2,1);
          }
          .cap-pillar::before {
            content: "";
            position: absolute;
            top: -1px; left: 0; right: 0;
            height: 2px;
            background: #FBF7EE;
            transform: scaleX(0);
            transform-origin: left;
            transition: transform .4s cubic-bezier(.2,.7,.2,1);
            pointer-events: none;
          }
          .cap-pillar:hover::before,
          .cap-pillar:focus-visible::before { transform: scaleX(1); }

          /* Resting — subtle wash of the pillar's section colour over ink */
          .cap-pillar--brand  { background: rgba(196, 74, 42, 0.10); }   /* clay */
          .cap-pillar--demand { background: rgba(94, 38, 56, 0.20); }    /* plum */
          .cap-pillar--lab    { background: rgba(46, 70, 38, 0.22); }    /* forest */

          /* Hover — full flood with the section's own background */
          .cap-pillar--brand:hover,  .cap-pillar--brand:focus-visible  { background: #C44A2A; }
          .cap-pillar--demand:hover, .cap-pillar--demand:focus-visible { background: #5E2638; }
          .cap-pillar--lab:hover,    .cap-pillar--lab:focus-visible    { background: #2E4626; }

          /* Number + eyebrow pick up the pillar colour at rest, flip
             to chalk on hover so they still read on the flooded cell.
             The resting colour is set via inline React style, so the
             hover flip needs !important to win the specificity race. */
          .cap-pillar .cap-num,
          .cap-pillar .cap-label { transition: color .3s ease; }
          .cap-pillar:hover .cap-num,
          .cap-pillar:focus-visible .cap-num,
          .cap-pillar:hover .cap-label,
          .cap-pillar:focus-visible .cap-label { color: #FBF7EE !important; }
          /* the label pill is the same colour as the flooded cell, so outline it on hover */
          .cap-pillar:hover .cap-label,
          .cap-pillar:focus-visible .cap-label { border-color: rgba(251,247,238,0.7) !important; }

          .cap-pillar .cap-arrow {
            display: inline-block;
            transition: transform .3s cubic-bezier(.2,.7,.2,1), color .3s ease;
          }
          .cap-pillar:hover .cap-arrow,
          .cap-pillar:focus-visible .cap-arrow {
            transform: translateY(4px);
            color: #FBF7EE !important;
          }

          /* Pillar motif — small version of the fig image from the
             homepage pillar (field journal / coffee napkin / brain).
             Sits beside the ↓ at the right of the cell, half-opacity
             at rest, full on hover. */
          .cap-pillar .cap-icon {
            align-self: center;
            height: 90px;
            width: auto;
            display: block;
            opacity: 0.5;
            transition: opacity .3s ease, transform .3s cubic-bezier(.2,.7,.2,1);
          }
          .cap-pillar:hover .cap-icon,
          .cap-pillar:focus-visible .cap-icon {
            opacity: 1;
            transform: translateY(2px);
          }
          .cap-pillar--lab .cap-icon {
            /* Warm the brain graphic the way V3Pillars does so it reads on dark. */
            filter: sepia(0.55) saturate(0.55) hue-rotate(-10deg) brightness(1.18) contrast(0.92);
          }

          @media (prefers-reduced-motion: reduce) {
            .cap-pillar,
            .cap-pillar::before,
            .cap-pillar .cap-arrow,
            .cap-pillar .cap-icon,
            .cap-pillar .cap-num,
            .cap-pillar .cap-label { transition: none; }
          }
        `}</style>

        <Reveal kind="rise" delay={180} style={{ marginTop: 56, display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", borderTop: `1px solid rgba(244,236,218,0.18)`, borderBottom: `1px solid rgba(244,236,218,0.18)` }}>
          {[
            { n: "01", k: "Brand",  slug: "brand",  c: BW.clay,      t: "Story architecture",    img: "assets/field-journal.png?v=3",    imgAlt: "Field journal" },
            { n: "02", k: "Demand", slug: "demand", c: BW.plum,      t: "Nurture & engagement",  img: "assets/coffee-napkin-burg.png?v=3", imgAlt: "Coffee & napkin" },
            { n: "03", k: "Lab",    slug: "lab",    c: BW.forest,    t: "Applied AI",            img: "assets/brain.png",                 imgAlt: "Cortex" },
          ].map((p, i) => (
            <a
              key={p.n}
              href={`#${p.k.toLowerCase()}`}
              className={`cap-pillar cap-pillar--${p.slug}`}
              style={{
                padding: "22px clamp(16px, 3vw, 28px)",
                borderRight: !isMobile && i < 2 ? `1px solid rgba(244,236,218,0.18)` : "none",
                borderBottom: isMobile && i < 2 ? `1px solid rgba(244,236,218,0.18)` : "none",
                display: "flex", alignItems: "baseline", gap: 18,
                textDecoration: "none", color: BW.chalk50,
              }}
            >
              <span className="cap-num" style={{ fontFamily: BW.ffG, fontSize: 28, fontWeight: 700, color: BW.chalk2, letterSpacing: "-0.02em", lineHeight: 1 }}>{p.n}</span>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {/* the practice colour as a filled pill: true rust / plum / forest stay legible on the dark ground */}
                <span className="cap-label" style={{ alignSelf: "flex-start", fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.chalk50, background: p.c, border: `1px solid ${p.k === "Brand" ? p.c : "rgba(244,236,218,0.45)"}`, borderRadius: 999, padding: "3px 9px", fontWeight: 700 }}>{p.k}</span>
                <span style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 22, color: BW.chalk50, letterSpacing: "-0.02em" }}>{p.t}</span>
              </div>
              <img className="cap-icon" src={p.img} alt="" aria-hidden="true" style={{ marginLeft: "auto" }} />
              <span className="cap-arrow" style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", color: BW.chalk3 }}>↓</span>
            </a>
          ))}
        </Reveal>

        {/* Facts ledger */}
        <Reveal kind="rise" delay={300} style={{ marginTop: 36, display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)", gap: 0, borderTop: `1px solid rgba(244,236,218,0.18)` }}>
          {d.facts.map((f, i) => (
            <div key={f.k} style={{ padding: "20px 0 22px", borderRight: i < d.facts.length - 1 && !isMobile ? `1px solid rgba(244,236,218,0.18)` : "none", paddingLeft: i === 0 ? 0 : "clamp(16px, 2vw, 24px)", paddingRight: i < d.facts.length - 1 ? "clamp(16px, 2vw, 24px)" : 0, borderBottom: isMobile && i < 2 ? `1px solid rgba(244,236,218,0.18)` : "none" }}>
              <div style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.chalk3, fontWeight: 600, marginBottom: 6 }}>{f.k}</div>
              <div style={{ fontFamily: BW.ffG, fontSize: 14, fontWeight: 700, color: BW.chalk50, letterSpacing: "-0.005em" }}>{f.v}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================================
   PILLARS — alternating editorial deep dives. One per practice.
   Each pillar has its own surface color, an annotated fig. object,
   editorial copy, a service list, and a "see it in the wild" example.
   ========================================================================= */
function CapPillarSection({ pillar, idx }) {
  const isMobile = useMediaQuery("(max-width: 900px)");
  const surfaces = {
    clay:   { bg: BW.clay,   text: BW.chalk50, body: BW.chalk2, accent: BW.brass,   subtle: "rgba(244,236,218,0.18)", numCol: BW.chalk50 },
    plum:   { bg: BW.plum,   text: BW.chalk50, body: BW.chalk2, accent: BW.brass,   subtle: "rgba(244,236,218,0.18)", numCol: BW.chalk50 },
    forest: { bg: BW.forest, text: BW.chalk50, body: BW.chalk2, accent: BW.brass,   subtle: "rgba(244,236,218,0.18)", numCol: BW.chalk50 },
  };
  const s = surfaces[pillar.surface] || surfaces.clay;
  const reverse = idx % 2 === 1;

  return (
    <section id={pillar.key.toLowerCase()} style={{ background: s.bg, color: s.text, fontFamily: BW.ffG, borderBottom: `1.5px solid ${BW.ink}`, position: "relative", overflow: "hidden", scrollMarginTop: 80 }}>
      {/* subtle paper texture */}
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(20,16,12,0.04) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "multiply", pointerEvents: "none" }} />
      <div style={{ position: "relative", maxWidth: 1328, margin: "0 auto", padding: "clamp(64px, 9vw, 120px) clamp(20px, 5vw, 64px)" }}>
        {/* Top label rail — pillar #N */}
        <Reveal kind="rise" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: s.accent, fontWeight: 700, marginBottom: 28, flexWrap: "wrap" }}>
          <span>Pillar {pillar.n} · {pillar.tag}</span>
        </Reveal>

        {/* Each sub-element gets its own reveal beat on scroll — numeral
            drifts in from the outside margin, practice name mask-ups,
            italic title unrolls, paragraphs rise, services cascade
            tick-by-tick, example card wipes up. The figure wipes in,
            drifts on parallax, annotation marks cascade, caption
            mask-ups. The section composes itself as the reader hits it. */}
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : reverse ? "1fr 1.4fr" : "1.4fr 1fr", gap: isMobile ? 48 : 80, alignItems: "start" }}>
          {/* COPY COLUMN */}
          <div style={{ order: isMobile ? 2 : reverse ? 2 : 1 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 24, marginBottom: 8, flexWrap: "wrap" }}>
              <Reveal kind={reverse ? "slideR" : "slideL"} as="span" delay={100} style={{ fontFamily: BW.ffG, fontSize: "clamp(56px, 8vw, 96px)", fontWeight: 700, color: s.numCol, letterSpacing: "-0.05em", lineHeight: 0.85, opacity: 0.5, display: "inline-block" }}>
                {pillar.n}
              </Reveal>
              <Reveal kind="rise" delay={240} as="h2" style={{ fontFamily: BW.ffD, fontWeight: 400, fontStyle: "normal", fontSize: "clamp(64px, 10vw, 124px)", lineHeight: 0.95, letterSpacing: "-0.02em", margin: 0, color: s.numCol }}>
                {`${pillar.tag}.`}
              </Reveal>
            </div>
            <Reveal kind="wipeUp" delay={360} style={{ fontFamily: BW.ffD, fontWeight: 400, fontStyle: "italic", fontSize: "clamp(28px, 4vw, 44px)", lineHeight: 1.05, letterSpacing: "-0.02em", margin: "0 0 28px", color: s.text }}>
              {pillar.title}.
            </Reveal>
            <Reveal kind="rise" delay={520} as="p" style={{ fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(22px, 2.8vw, 30px)", lineHeight: 1.25, letterSpacing: "-0.015em", margin: "0 0 24px", color: s.text, maxWidth: "32ch" }}>
              {pillar.lede}
            </Reveal>
            <Reveal kind="fadeIn" delay={700} as="p" style={{ fontFamily: BW.ffSerif, fontSize: 17, lineHeight: 1.6, margin: 0, color: s.body, maxWidth: "44ch" }}>
              {pillar.body}
            </Reveal>

            {/* SERVICE LIST — row rule draws, header rises, items cascade */}
            <div style={{ marginTop: 40, paddingTop: 28, borderTop: `1px solid ${s.subtle}` }}>
              <Reveal kind="rise" delay={100} style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: s.body, fontWeight: 600, marginBottom: 18 }}>
                What we ship
              </Reveal>
              <Reveal kind="cascade" stagger={70} delay={200} as="ul" style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: "10px 28px", margin: 0, padding: 0, listStyle: "none" }}>
                {pillar.services.map((sv) => {
                  // Backwards-compatible item shape: plain string renders
                  // label-only; { label, href, note } renders as a link
                  // with an optional italic serif note below.
                  const isObj = typeof sv === "object" && sv !== null;
                  const label = isObj ? sv.label : sv;
                  const href  = isObj ? sv.href  : null;
                  const note  = isObj ? sv.note  : null;
                  return (
                    <li key={label} style={{ display: "flex", alignItems: "baseline", gap: 12, fontFamily: BW.ffSerif, fontSize: 16, color: s.text, paddingBottom: 10, borderBottom: `1px solid ${s.subtle}` }}>
                      <span style={{ fontFamily: BW.ffM, fontSize: 10, color: s.accent, letterSpacing: "0.18em", fontWeight: 700, paddingTop: 2 }}>—</span>
                      <span>
                        {href ? (
                          <a href={href} style={{ color: s.text, textDecoration: "none", borderBottom: `1px solid ${s.accent}`, paddingBottom: 1 }}>{label}</a>
                        ) : label}
                        {note && (
                          <div style={{ fontFamily: BW.ffSerif, fontStyle: "italic", fontSize: 14, color: s.body, marginTop: 4, lineHeight: 1.45 }}>{note}</div>
                        )}
                      </span>
                    </li>
                  );
                })}
              </Reveal>
              <CapFullList pillar={pillar} s={s} isMobile={isMobile} />
            </div>

            {/* EXAMPLE / SEE IT — wipes up as a whole card */}
            <Reveal kind="wipeUp" delay={160} style={{ marginTop: 32, padding: "20px 22px", border: `1px solid ${s.subtle}`, borderRadius: 12, display: "flex", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "flex-start" : "center", gap: 18, justifyContent: "space-between" }}>
              <div>
                <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: s.body, fontWeight: 600, marginBottom: 6 }}>See it in the wild</div>
                <div style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 22, color: s.text, letterSpacing: "-0.015em", marginBottom: 4 }}>{pillar.example.case}</div>
                <div style={{ fontFamily: BW.ffSerif, fontSize: 14, color: s.body, lineHeight: 1.5, maxWidth: "48ch" }}>{pillar.example.note}</div>
              </div>
              <a href={pillar.example.href || "work.html"} style={{ flexShrink: 0, fontFamily: BW.ffG, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: s.text, textDecoration: "none", borderBottom: `1.5px solid ${s.accent}`, paddingBottom: 4, fontWeight: 700 }}>See the work →</a>
            </Reveal>
          </div>

          {/* FIG. COLUMN — annotated object, animated piece-by-piece */}
          <div style={{ order: isMobile ? 1 : reverse ? 1 : 2, position: "relative", minHeight: isMobile ? 360 : 540 }}>
            <div style={{ position: "relative", aspectRatio: "1 / 1", maxWidth: isMobile ? 420 : "100%", margin: "0 auto" }}>
              {/* Bureau attribution — top right fades in */}
              <Reveal kind="fadeIn" delay={200} style={{ position: "absolute", top: 0, right: 0, textAlign: "right", fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: s.body, fontWeight: 600, lineHeight: 1.5 }}>
                BDW · 2026
              </Reveal>

              {/* Object — the journal and coffee are set down on the table; the brain floats */}
              <Reveal kind={pillar.surface === "forest" ? "wipe" : "fadeIn"} delay={80} style={{ position: "absolute", inset: "5% 0 11%", width: "100%", height: "84%", padding: "3% 2%", boxSizing: "border-box" }}>
                <Parallax amount={pillar.surface === "forest" ? 48 : 0} style={{ width: "100%", height: "100%" }}>
                  <CapFigTilt mode={pillar.surface === "forest" ? "float" : "rest"} steam={pillar.surface === "plum"}><img src={pillar.objectImg} alt={pillar.objectCap} style={{ width: "100%", height: "100%", objectFit: "contain", filter: pillar.surface === "forest" ? "sepia(0.55) saturate(0.5) hue-rotate(-10deg) brightness(1.18) contrast(0.92)" : "none", mixBlendMode: "normal" }} /></CapFigTilt>
                </Parallax>
              </Reveal>

              {/* Annotation marks (corner tickmarks) — cascade in one corner at a time */}
              <Reveal kind="cascade" stagger={110} delay={520} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
                {[ ["top", "left"], ["top", "right"], ["bottom", "left"], ["bottom", "right"] ].map(([y, x]) => (
                  <div key={`${y}${x}`} style={{ position: "absolute", [y]: 28, [x]: 28, width: 24, height: 24, [`border${y === "top" ? "Top" : "Bottom"}`]: `1px solid ${s.subtle}`, [`border${x === "left" ? "Left" : "Right"}`]: `1px solid ${s.subtle}` }} />
                ))}
              </Reveal>

              {/* Bottom caption — mask-ups into view */}
              <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", textAlign: "center", width: "60%", paddingTop: 10, borderTop: `1px solid ${s.subtle}` }}>
                <Reveal kind="maskUp" delay={900} as="span" style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 15, color: s.body, fontWeight: 400, letterSpacing: "-0.005em", display: "inline-block" }}>
                  {pillar.objectCap}
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CapPillars() {
  return (
    <>
      {BW_CAPABILITIES.pillars.map((p, i) => (
        <CapPillarSection key={p.n} pillar={p} idx={i} />
      ))}
    </>
  );
}

window.CapHero = CapHero;
window.CapPillars = CapPillars;
window.CapPillarSection = CapPillarSection;

/* Full service list for one practice: the broad "What we ship" categories
   stay in view; this opens in place to show every service we offer under
   that practice (from BW_CAPABILITIES.catalog). */
function CapFullList({ pillar, s, isMobile }) {
  const col = ((BW_CAPABILITIES.catalog || {}).columns || []).find((c) => c.head === pillar.tag);
  const [open, setOpen] = React.useState(false);
  if (!col || !col.items || !col.items.length) return null;
  const id = `full-list-${String(pillar.tag).toLowerCase()}`;
  return (
    <div style={{ marginTop: 18 }}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}
        style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "transparent", border: 0, padding: "6px 0", cursor: "pointer", fontFamily: BW.ffG, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", fontWeight: 700, color: s.text }}>
        <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 22, height: 22, borderRadius: "50%", border: `1px solid ${s.accent}`, color: s.accent, fontSize: 14, lineHeight: 1, transition: "transform .3s ease", transform: open ? "rotate(45deg)" : "none" }}>+</span>
        {open ? `Hide the full list` : `See all ${col.items.length} ${pillar.tag} services`}
      </button>
      <div id={id} role="region" aria-label={`All ${pillar.tag} services`}
        style={{ display: "grid", gridTemplateRows: open ? "1fr" : "0fr", transition: "grid-template-rows .45s cubic-bezier(.22,.61,.36,1)" }}>
        <div style={{ overflow: "hidden" }}>
          <ol style={{ listStyle: "none", margin: 0, padding: "16px 0 4px", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: "0 28px", visibility: open ? "visible" : "hidden" }}>
            {col.items.map((it, j) => {
              const isObj = typeof it === "object" && it !== null;
              const label = isObj ? it.label : it;
              const href = isObj ? it.href : null;
              return (
                <li key={label} style={{ display: "flex", alignItems: "baseline", gap: 12, padding: "9px 0", borderBottom: `1px solid ${s.subtle}`, fontFamily: BW.ffSerif, fontSize: 15, color: s.text, lineHeight: 1.4 }}>
                  <span style={{ fontFamily: BW.ffM, fontSize: 10, color: s.accent, letterSpacing: "0.18em", fontWeight: 700, minWidth: 20 }}>{String(j + 1).padStart(2, "0")}</span>
                  {href ? <a href={href} style={{ color: s.text, textDecoration: "none", borderBottom: `1px solid ${s.accent}`, paddingBottom: 1 }}>{label}</a> : label}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
