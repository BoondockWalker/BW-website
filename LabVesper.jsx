/* global React, BW, VesperMark */
/* Lab page — Vesper feature module. The first Lab specimen the bureau is
   releasing as its own product, not a client engagement. Sits between
   LabHero and LabThesis so it reads as a fresh-from-the-bench dispatch.
   Easy to retire post-launch: delete this file and the import in lab.html. */

function LabVesperFeature() {
  const isMobile = useMediaQuery("(max-width: 900px)");
  const isNarrow = useMediaQuery("(max-width: 560px)");

  return (
    <section style={{ background: BW.chalk, color: BW.ink, fontFamily: BW.ffG, borderBottom: `1.5px solid ${BW.ink}`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(20,16,12,0.04) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "multiply", pointerEvents: "none" }} />
      <div style={{ position: "relative", maxWidth: 1328, margin: "0 auto", padding: "clamp(48px, 7vw, 88px) clamp(20px, 5vw, 64px)" }}>
        {/* Dispatch eyebrow */}
        <Reveal kind="rise" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 28, flexWrap: "wrap" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 8, height: 8, background: BW.clay, borderRadius: "50%", boxShadow: `0 0 0 4px rgba(196,74,42,0.18)` }} />
            Announcement · May 21 · 2026
          </span>
          <span style={{ width: 28, height: 1, background: BW.clay }} />
          <span>Latest from the Lab · Coming soon</span>
        </Reveal>

        <Reveal kind="rise" delay={160} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.4fr 1fr", gap: isMobile ? 32 : 0, alignItems: "stretch", border: `1.5px solid ${BW.ink}`, background: BW.chalk50 }}>
          {/* Left — copy */}
          <div style={{ padding: "clamp(28px, 4vw, 44px) clamp(24px, 4vw, 44px)", borderRight: !isMobile ? `1.5px solid ${BW.ink}` : "none", borderBottom: isMobile ? `1.5px solid ${BW.ink}` : "none", display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
              <span style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.brass, fontWeight: 700 }}>Vesper · A bureau release</span>
              <span style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(20,16,12,0.55)", fontWeight: 600 }}>Early access · rolling</span>
            </div>

            <h2 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(36px, 6vw, 64px)", lineHeight: 0.98, letterSpacing: "-0.02em", margin: 0, color: BW.inkH }}>
              Introducing <em style={{ color: BW.clay, fontStyle: "italic", fontWeight: 400 }}>Vesper.</em>
              <br />Build a living brand foundation, AI-guided — <em style={{ color: "inherit", fontStyle: "italic", fontWeight: 400 }}>for founders and small businesses.</em>
            </h2>

            <p style={{ fontFamily: BW.ffSerif, fontSize: 17, lineHeight: 1.6, color: BW.ink2, margin: 0, maxWidth: "60ch" }}>
              A Lab project we're building into a product of its own, rather than a tool for one client. Vesper is an AI-guided brand strategy platform that extends Boondock Walker's expertise to the founders and small business owners who aren't ready for a full bureau engagement — but are ready to build something that lasts. The same engine encodes an existing brand foundation into <a href="brand-agent.html" style={{ color: BW.ink, borderBottom: `1px solid ${BW.clay}`, textDecoration: "none" }}>Brand Agent</a>, our on-call AI agent for established teams.
            </p>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", paddingTop: 8 }}>
              <a href="https://vesper.build/" target="_blank" rel="noopener noreferrer" style={{ background: BW.ink, color: BW.chalk50, padding: "14px 22px", borderRadius: 4, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, textDecoration: "none" }}>Join the waitlist at vesper.build →</a>
              <a href="note.html?slug=introducing-vesper" style={{ background: "transparent", color: BW.ink, padding: "14px 22px", borderRadius: 4, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, textDecoration: "none", border: `1.5px solid ${BW.ink}` }}>Read the announcement →</a>
            </div>

            {/* Tiny facts strip */}
            <div style={{ marginTop: 4, display: "grid", gridTemplateColumns: isNarrow ? "1fr 1fr" : "repeat(3, 1fr)", borderTop: `1px solid ${BW.ruleL}`, paddingTop: 18 }}>
              {[
                { k: "What", v: "An AI-guided brand strategy platform" },
                { k: "Built for", v: "Founders and small businesses without a defined brand" },
                { k: "Time and cost", v: "Days, not months. Fraction of agency cost." },
              ].map((s, i) => (
                <div key={s.k} style={{ paddingRight: i < 2 ? 14 : 0, paddingLeft: i > 0 && !isNarrow ? 14 : 0 }}>
                  <div style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 4 }}>{s.k}</div>
                  <div style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 14, lineHeight: 1.3, color: BW.inkH, fontWeight: 400, letterSpacing: "-0.005em" }}>{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — a preview of the Vesper page's night-sky treatment.
             Navy radial-gradient ground, twinkling star field + shooting
             stars overlaid via NightSky (shared with VesperTeaser.jsx),
             and the Vesper mark in dark-theme on top. Visually telegraphs
             what clicking through to vesper.build/the Vesper page looks
             like. */}
          <div style={{ position: "relative", padding: "clamp(28px, 4vw, 44px) clamp(24px, 4vw, 36px)", display: "flex", flexDirection: "column", gap: 24, alignItems: "center", justifyContent: "center", background: "radial-gradient(ellipse at 60% 0%, #233a52 0%, #1C2B3A 45%, #121c27 100%)", minHeight: isMobile ? 220 : 360, overflow: "hidden" }}>
            <NightSky />
            <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", gap: 24, alignItems: "center" }}>
              <VesperMark size={isMobile ? 140 : 180} theme="dark" />
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.brass, fontWeight: 700, marginBottom: 6 }}>From the Lab · Vol I · No 01</div>
                <div style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 17, lineHeight: 1.3, color: BW.chalk50, maxWidth: "26ch", margin: "0 auto" }}>
                  Coming soon from the Lab, as a product all its own.
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

window.LabVesperFeature = LabVesperFeature;
