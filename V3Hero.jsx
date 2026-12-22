/* global React, BW, SiteHeader */
/* Homepage v3.1 — Hero. Nav lives in SiteHeader.jsx (used site-wide). */

function V3Hero() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const videoRef = React.useRef(null);
  const frontRef = React.useRef(null);   // boots-only copy layered over the headline (desktop)

  /* Honor prefers-reduced-motion: pause the walk loop and leave the poster
     frame visible. Re-apply if the user flips the preference at runtime.
     Also slow the playback rate slightly so each step lands with more weight. */
  React.useEffect(() => {
    const v = videoRef.current;
    if (!v || typeof window.matchMedia !== "function") return;
    v.playbackRate = 0.85;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const f = frontRef.current;
    if (f) f.playbackRate = 0.85;
    const apply = () => {
      if (mq.matches) { v.pause(); if (f) f.pause(); }
      else { v.play().catch(() => {}); if (f) f.play().catch(() => {}); }
    };
    // Keep the front copy on the same frame as the main loop.
    const sync = () => { if (f && Math.abs(f.currentTime - v.currentTime) > 0.04) f.currentTime = v.currentTime; };
    apply();
    mq.addEventListener("change", apply);
    v.addEventListener("timeupdate", sync);
    v.addEventListener("seeked", sync);
    v.addEventListener("play", sync);
    return () => {
      mq.removeEventListener("change", apply);
      v.removeEventListener("timeupdate", sync);
      v.removeEventListener("seeked", sync);
      v.removeEventListener("play", sync);
    };
  }, [isMobile]);

  return (
    <section style={{ position: "relative", background: BW.clay, color: BW.chalk50, minHeight: isMobile ? 640 : 920, fontFamily: BW.ffG, overflow: "hidden", borderBottom: `1.5px solid ${BW.ink}`, display: "flex", flexDirection: "column" }}>
      {/* paper texture — section hatch covers the area below the header */}
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(20,16,12,0.06) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "multiply", pointerEvents: "none" }} />

      {/* FLOATING HIKING BOOTS — 2s seamless walk loop, webm + mp4 sources.
          Multiply blends the white background into the clay; left-edge mask
          gradient feathers the image into the section. Reduced-motion pauses
          the video via the useEffect above so the poster frame stays put. */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="assets/boots-poster.jpg?v=2"
        width="960"
        height="960"
        aria-hidden="true"
        style={{ position: "absolute", right: isMobile ? "-20vw" : -40, top: isMobile ? 180 : 210, width: "min(720px, 92vw)", maxWidth: 720, height: "auto", mixBlendMode: "multiply", filter: "brightness(1.12) contrast(1.05) saturate(0.9)", transform: "rotate(-4deg)", pointerEvents: "none", zIndex: 1, opacity: 1, maskImage: "linear-gradient(to right, transparent 0%, black 22%, black 100%), linear-gradient(to bottom, transparent 0%, black 8%, black 100%)", maskComposite: "intersect", WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 22%, black 100%), linear-gradient(to bottom, transparent 0%, black 8%, black 100%)", WebkitMaskComposite: "source-in" }}
      >
        <source src="assets/boots-walk-loop.webm?v=2" type="video/webm" />
        <source src="assets/boots-walk-loop.mp4?v=2" type="video/mp4" />
      </video>

      {/* BOOTS IN FRONT (desktop): a boots-only copy of the loop, pre-tinted
          to match the multiply look, on white. "darken" makes the white
          vanish and keeps the boots solid over the headline (multiply let the
          cream letters show through). Same box as the main video; synced. */}
      {!isMobile && (
        <video
          ref={frontRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="assets/boots-front-poster.jpg?v=1"
          width="960"
          height="960"
          aria-hidden="true"
          style={{ position: "absolute", right: -40, top: 210, width: "min(720px, 92vw)", maxWidth: 720, height: "auto", mixBlendMode: "darken", transform: "rotate(-4deg)", pointerEvents: "none", zIndex: 4, maskImage: "linear-gradient(to right, transparent 0%, black 22%, black 100%), linear-gradient(to bottom, transparent 0%, black 8%, black 100%)", maskComposite: "intersect", WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 22%, black 100%), linear-gradient(to bottom, transparent 0%, black 8%, black 100%)", WebkitMaskComposite: "source-in" }}
        >
          <source src="assets/boots-walk-front.webm?v=1" type="video/webm" />
          <source src="assets/boots-walk-front.mp4?v=1" type="video/mp4" />
        </video>
      )}

      {/* MAIN PHRASE */}
      <div style={{ position: "relative", padding: "clamp(48px, 8vw, 80px) max(clamp(20px, 5vw, 64px), calc((100% - 1200px) / 2))", zIndex: 3 }}>
        <h1 data-tight style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: isMobile ? "clamp(64px, 16vw, 196px)" : "clamp(72px, calc(17vw - 61px), 196px)" /* desktop: full 196px from ~1512px up; smaller laptops scale down faster so "long road." clears the boots. Phone unchanged. */, lineHeight: 0.86, letterSpacing: "-0.015em", margin: 0, color: BW.chalk50, maxWidth: 1100 }}>
          {/* One colour and weight. On desktop "long road." gets its own line so it clears the boots. */}
          Brands built<br/>for the{isMobile ? " " : <br/>}long road.
        </h1>
      </div>

      {/* BOTTOM LEDGER — pinned to section bottom via margin-top: auto in the flex column */}
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.6fr 1fr 1fr 1fr 220px", borderTop: `1px solid rgba(244,236,218,0.35)`, background: "rgba(20,16,12,0.18)", backdropFilter: "blur(6px)", position: "relative", zIndex: 5, marginTop: "auto" }}>
        <div style={{ padding: "18px clamp(18px, 4vw, 28px)", borderRight: isMobile ? "none" : `1px solid rgba(244,236,218,0.25)`, borderBottom: isMobile ? `1px solid rgba(244,236,218,0.25)` : "none" }}>
          <p style={{ fontFamily: BW.ffSerif, fontSize: 14, lineHeight: 1.45, margin: 0, color: BW.chalk50, maxWidth: 380 }}>
            We partner with you to turn the story you're proud of into a pipeline you can count on.
          </p>
        </div>
        {isMobile ? (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", borderBottom: "none" }}>
            {[
              { k: "Discipline", v: "Brand · Demand · Lab", c: BW.chalk50 },
              { k: "Based", v: "Cleveland", c: BW.chalk50 },
              { k: "Practice", v: "Since 2007", c: BW.brass },
            ].map((s, i) => (
              <div key={s.k} style={{ padding: "16px 12px", borderRight: i < 2 ? `1px solid rgba(244,236,218,0.25)` : "none" }}>
                <div style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: BW.chalk2, fontWeight: 600, marginBottom: 5 }}>{s.k}</div>
                <div style={{ fontFamily: BW.ffG, fontSize: 12, fontWeight: 700, color: s.c, letterSpacing: "-0.005em", lineHeight: 1.25 }}>{s.v}</div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {[
              { k: "Discipline", v: "Brand · Demand · Lab", c: BW.chalk50 },
              { k: "Based", v: "Cleveland / Remote", c: BW.chalk50 },
              { k: "Practice", v: "Since 2007", c: BW.brass },
            ].map((s) => (
              <div key={s.k} style={{ padding: "18px clamp(16px, 3.5vw, 22px)", borderRight: `1px solid rgba(244,236,218,0.25)` }}>
                <div style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.chalk2, fontWeight: 600, marginBottom: 5 }}>{s.k}</div>
                <div style={{ fontFamily: BW.ffG, fontSize: 14, fontWeight: 700, color: s.c, letterSpacing: "-0.005em" }}>{s.v}</div>
              </div>
            ))}
            <div style={{ padding: "18px 22px", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, fontFamily: BW.ffD, fontStyle: "italic", fontSize: 18, letterSpacing: "-0.01em", color: BW.brass, fontWeight: 400 }}>
              Walk the Walk
            </div>
          </>
        )}
      </div>
    </section>
  );
}

window.V3Hero = V3Hero;
