/* global React, BW, Reveal, MaskWords, Parallax, CountUp */
/* Case study block kit — modular, composition-driven.
   Every block:
     - is a section-level component
     - reads its props from the data file
     - wraps its content in <Reveal> primitives for scroll choreography
     - prefers white space and floating imagery over filled boxes
   Composition is data-driven via window.BW_CASE_DETAIL.blocks (array of {kind, ...}). */

const SECTION_PAD = "clamp(64px, 9vw, 120px) clamp(20px, 5vw, 64px)";
const MAX_W = 1200; // content width; the column is 1328 with the two 64px gutters
const GUTTER = "clamp(20px, 5vw, 64px)";
/* Narrower containers sit flush left inside the 1440 container rather than
   centring, so every section starts on the same left edge. */
const CASE_ALIGN = "0 auto 0 max(0px, calc((100% - 1200px) / 2))";
/* Keep a block's own vertical padding but always use the standard gutter. */
function padX(p) {
  const parts = String(p).match(/(?:[^\s(]+|\([^)]*\))+/g) || [];
  if (parts.length === 1) return `${parts[0]} ${GUTTER}`;
  if (parts.length === 2) return `${parts[0]} ${GUTTER}`;
  if (parts.length === 3) return `${parts[0]} ${GUTTER} ${parts[2]}`;
  return `${parts[0]} ${GUTTER} ${parts[2]} ${GUTTER}`;
}

/* =========================================================================
   HERO — quiet, centered. Eyebrow → big H1 → client logo → standfirst.
   ========================================================================= */
function CaseHero({ d }) {
  if (d.hero && d.hero.variant === "fullbleed") return <CaseHeroFullBleed d={d} />;
  return (
    <section style={{ background: BW.chalk50, color: BW.ink, padding: "clamp(56px, 8vw, 90px) clamp(20px, 5vw, 64px) clamp(72px, 10vw, 110px)", borderBottom: `1px solid ${BW.ruleL}`, fontFamily: BW.ffG }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
        <Reveal kind="rise" delay={0}>
          <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.32em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 28 }}>
            {d.hero.eyebrow || "Client Success Story"}
          </div>
        </Reveal>
        <Reveal kind="rise" delay={140}>
          <h1 style={{ fontFamily: BW.ffD, fontSize: "clamp(56px, 8vw, 120px)", fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 0.95, margin: "0 0 56px", color: BW.inkH, fontStyle: "normal" }}>
            {d.hero.title}
          </h1>
        </Reveal>
        {d.hero.clientLogo && (
          <Reveal kind="fadeIn" delay={420}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 56 }}>
              <img src={d.hero.clientLogo} alt={d.client} style={{ height: d.hero.clientLogoHeight || 88, maxWidth: "60%", objectFit: "contain" }} />
            </div>
          </Reveal>
        )}
        <Reveal kind="rise" delay={560}>
          <p style={{ fontFamily: BW.ffSerif, fontSize: 21, lineHeight: 1.62, color: BW.ink2, fontWeight: 400, margin: "0 auto", maxWidth: 760 }}>
            {d.hero.standfirst}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — full-bleed image variant. Editorial cover treatment:
     - viewport-tall image with multiply tint + subtle hatch
     - eyebrow + huge italic title pinned lower-left
     - standfirst column right of title
     - bottom ledger rail (industry / year / pillars / outcome) under the image
   Driven by d.hero.variant === "fullbleed" plus d.hero.image.
   ========================================================================= */
function CaseHeroFullBleed({ d }) {
  const h = d.hero;
  const isMobile = useMediaQuery("(max-width: 900px)");
  const isNarrow = useMediaQuery("(max-width: 560px)");
  const ledger = [
    { k: "Client",   v: d.client },
    { k: "Industry", v: d.industry },
    { k: "Pillars",  v: (d.pillars || []).join(" · ") },
    { k: "Outcome",  v: d.outcome },
  ];
  // Typographic cover plate. No photo. Ink ground, hatch overlay, editorial registration marks.
  // The site header overlays this section transparently — that's why we leave room at top
  // (~140px) and rely on the parent to absolutely-position the header above us.
  return (
    <section style={{
      position: "relative",
      background: h.bg || BW.ink,
      color: BW.chalk50,
      fontFamily: BW.ffG,
      minHeight: "100vh",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      borderBottom: `1px solid ${BW.ink}`,
    }}>
      {/* Background image — full bleed, behind everything. Uses h.image if provided. */}
      {h.image && (
        <div aria-hidden="true" style={{
          position: "absolute", inset: 0, zIndex: 0,
          backgroundImage: `url(${h.image})`,
          backgroundSize: (isMobile && h.imageSizeMobile) ? h.imageSizeMobile : (h.imageSize || "cover"),
          backgroundPosition: (isMobile && h.imagePositionMobile) ? h.imagePositionMobile : (h.imagePosition || "center"),
          backgroundRepeat: "no-repeat",
        }} />
      )}

      {/* Optional colored tint — radial / linear gradient layered over the image
          (e.g. a warm sunburst). Pass as h.tint (any CSS background value).
          Renders above the image but below the scrim so it gets darkened in
          the same areas the type sits over. */}
      {h.tint && (
        <div aria-hidden="true" style={{
          position: "absolute", inset: 0, zIndex: 0,
          background: h.tint,
          pointerEvents: "none",
          mixBlendMode: "screen",
        }} />
      )}

      {/* Editorial scrim — keeps type legible against the image.
          Default: full editorial wash (left-weighted + bottom + light top).
          h.scrim === "bottomOnly": single bottom-up gradient that stays clear of the
          top half of the image. Useful when the image is too rich/light for the
          full wash. */}
      {h.image && (
        <div aria-hidden="true" style={{
          position: "absolute", inset: 0, zIndex: 1,
          background: h.scrim === "none"
            ? "transparent"
            : h.scrim === "soft"
              ? "linear-gradient(180deg, transparent 0%, rgba(20,16,12,0.08) 50%, rgba(20,16,12,0.32) 80%, rgba(20,16,12,0.50) 100%)"
              : h.scrim === "bottomOnly"
                ? "linear-gradient(180deg, transparent 0%, rgba(20,16,12,0.18) 35%, rgba(20,16,12,0.55) 60%, rgba(20,16,12,0.78) 80%, rgba(20,16,12,0.88) 100%)"
                : "linear-gradient(95deg, rgba(20,16,12,0.62) 0%, rgba(20,16,12,0.42) 32%, rgba(20,16,12,0.22) 60%, rgba(20,16,12,0.30) 100%), linear-gradient(180deg, rgba(20,16,12,0.40) 0%, transparent 28%, transparent 70%, rgba(20,16,12,0.78) 100%)",
          pointerEvents: "none",
        }} />
      )}

      {/* Hatch overlay — matches site rhythm */}
      <div aria-hidden="true" style={{
        position: "absolute", inset: 0,
        background: "repeating-linear-gradient(45deg, rgba(244,236,218,0.045) 0 1.5px, transparent 1.5px 7px)",
        pointerEvents: "none", zIndex: 2,
      }} />

      {/* Subtle top-down chalk wash to soften the ink ground behind the header pill.
          Skipped when h.scrim === "bottomOnly" so the top of the image stays pristine. */}
      {h.scrim !== "bottomOnly" && (
        <div aria-hidden="true" style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(180deg, rgba(20,16,12,0.20) 0%, transparent 22%, transparent 78%, rgba(20,16,12,0.30) 100%)",
          pointerEvents: "none", zIndex: 2,
        }} />
      )}

      {/* Vertical case number — left margin */}
      <div aria-hidden="true" style={{
        position: "absolute", left: 28, top: "50%", zIndex: 2,
        transform: "translateY(-50%) rotate(-90deg)", transformOrigin: "left center",
        fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.34em", textTransform: "uppercase",
        color: "rgba(244,236,218,0.5)", fontWeight: 700, whiteSpace: "nowrap",
      }}>
        Case №{d.no}
      </div>

      {/* CONTENT — editorial grid, content begins below the floating header.
          Static layout (no entry animation) — hero is always above-the-fold. */}
      <div style={{
        position: "relative", zIndex: 3,
        flex: 1, display: "flex", flexDirection: "column",
        padding: isMobile ? "140px clamp(20px, 5vw, 48px) 0" : `150px ${GUTTER} 0 max(${GUTTER}, calc((100% - 1200px) / 2))`,
      }}>
        {/* Eyebrow row — left-side case label only */}
        <div style={{
          fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.32em", textTransform: "uppercase",
          color: BW.brass, fontWeight: 700, marginBottom: 36,
        }}>
          {h.eyebrow || "Client Success Story"}
        </div>

        {/* Top spacer — pushes the headline down into the lower-third of the hero.
            No minHeight so it can collapse when the H1 + ledger together would otherwise
            push the ledger below the fold. */}
        <div style={{ flex: 1 }} />

        {/* Display title — set huge, italic. Subtle entry: soft fade in
            with a small upward rise on load. */}
        <Reveal kind="rise" delay={120}>
          <h1 data-tight style={{
            fontFamily: BW.ffD,
            /* Scale with the room right of the shared left edge so the title
               keeps the same line breaks at every width (16ch ≈ 10.4em). */
            fontSize: "max(64px, min(9.5vw, 160px, calc((100vw - max(clamp(20px, 5vw, 64px), (100vw - 1200px) / 2) - clamp(20px, 5vw, 64px)) / 10.6)))",
            fontWeight: 400,
            letterSpacing: "-0.02em",
            lineHeight: 0.9,
            margin: "0 0 36px",
            color: h.titleColor || BW.chalk50,
            fontStyle: "italic",
            maxWidth: "16ch",
            textShadow: (h.image && h.titleShadow !== false) ? "0 2px 24px rgba(0,0,0,0.55), 0 1px 4px rgba(0,0,0,0.45)" : "none",
          }}>
            {h.title}
          </h1>
        </Reveal>

        {/* Lower row — logo + standfirst, two columns. Pinned above the ledger. */}
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1.1fr 1.4fr",
          gap: isMobile ? 28 : 64,
          alignItems: isMobile ? "start" : "end",
          paddingBottom: 32,
          borderBottom: `1px solid rgba(244,236,218,0.14)`,
        }}>
          <div>
            <div style={{
              fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase",
              color: "rgba(244,236,218,0.5)", fontWeight: 700, marginBottom: 22,
            }}>Client</div>
            {h.clientLogo ? (
              <img src={h.clientLogo} alt={d.client} style={{
                height: h.clientLogoHeight || 56,
                maxWidth: "100%", objectFit: "contain",
                filter: h.clientLogoInvert ? "brightness(0) invert(1)" : "none",
                opacity: 0.95, display: "block",
              }} />
            ) : (
              <div style={{ fontFamily: BW.ffD, fontSize: 36, fontStyle: "italic", color: BW.chalk50 }}>{d.client}</div>
            )}
          </div>
          <p style={{
            fontFamily: BW.ffSerif,
            fontSize: 19, lineHeight: 1.6,
            color: "rgba(244,236,218,0.88)",
            fontWeight: 400, margin: 0,
            maxWidth: 560,
            textWrap: "pretty",
          }}>
            {h.standfirst}
          </p>
        </div>
      </div>

      {/* Ledger rail at the very bottom of the cover plate */}
      <div style={{
        position: "relative", zIndex: 3,
        display: "grid", gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : `repeat(${ledger.length}, 1fr)`,
        borderTop: `1px solid rgba(244,236,218,0.14)`,
      }}>
        {ledger.map((row, i) => (
          <div key={row.k} style={{
            padding: "14px clamp(16px, 4vw, 28px)",
            borderRight: (isMobile ? i % 2 === 0 : i < ledger.length - 1) ? `1px solid rgba(244,236,218,0.14)` : "none",
            borderBottom: isMobile ? `1px solid rgba(244,236,218,0.14)` : "none",
          }}>
            <div style={{
              fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.28em", textTransform: "uppercase",
              color: "rgba(244,236,218,0.5)", fontWeight: 700, marginBottom: 8,
            }}>{row.k}</div>
            <div style={{
              fontFamily: BW.ffG, fontSize: 14, fontWeight: 700,
              color: i === ledger.length - 1 ? BW.brass : BW.chalk50,
              letterSpacing: "-0.005em",
            }}>{row.v}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   PROSE — descriptive copy. Optional H2, optional drop cap, 1- or 2-col.
   ========================================================================= */
function ProseBlock({ block }) {
  const { eyebrow, title, body = [], columns = 1, dropCap = false, align = "left", maxWidth = 760, accent = BW.clay, aside, followsProse } = block;
  // Back-to-back prose sections already have the previous section's bottom
  // padding between them, so the second one starts close.
  const pad = followsProse ? "clamp(8px, 2vw, 24px) clamp(20px, 5vw, 64px) clamp(64px, 9vw, 120px)" : SECTION_PAD;
  const isMobile = useMediaQuery("(max-width: 900px)");
  const header = (
      <>
        {eyebrow && (
          <Reveal kind="rise">
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: accent, fontWeight: 700, marginBottom: 28, justifyContent: align === "center" ? "center" : "flex-start" }}>
              <span>{eyebrow}</span>
              {align !== "center" && <span style={{ width: 36, height: 1, background: accent }} />}
            </div>
          </Reveal>
        )}
        {title && (
          <Reveal kind="rise" delay={120}>
            <h2 style={{ fontFamily: BW.ffD, fontSize: "clamp(36px, 4.4vw, 64px)", fontWeight: 400, fontStyle: "normal", letterSpacing: "-0.015em", lineHeight: 1.05, margin: "0 0 48px", color: BW.inkH, maxWidth: align === "center" ? "none" : "22ch", marginLeft: align === "center" ? "auto" : 0, marginRight: align === "center" ? "auto" : 0 }}>
              {title}
            </h2>
          </Reveal>
        )}
      </>
  );
  const bodyEl = (
        <Reveal kind="rise" delay={240}>
          <div style={{ columnCount: columns, columnGap: 56, fontFamily: BW.ffSerif, fontSize: 19, lineHeight: 1.7, color: BW.ink2, maxWidth: maxWidth, marginLeft: align === "center" ? "auto" : 0, marginRight: align === "center" ? "auto" : 0, textAlign: align }}>
            {body.map((p, i) => (
              <p key={i} style={{ margin: i === 0 ? 0 : "1.4em 0 0", breakInside: "avoid" }}>
                {i === 0 && dropCap ? (
                  <>
                    <span style={{ float: "left", fontFamily: BW.ffD, fontSize: 92, lineHeight: 0.85, fontWeight: 400, color: accent, paddingRight: 14, paddingTop: 8, marginBottom: -8 }}>
                      {p[0]}
                    </span>
                    {p.slice(1)}
                  </>
                ) : p}
              </p>
            ))}
          </div>
        </Reveal>
  );
  return (
    <section data-case-intro={aside ? "" : undefined} style={{ background: BW.chalk50, color: BW.ink, padding: pad, fontFamily: BW.ffG }}>
      {aside ? (
        /* The headline spans the full row; the brief and the Services list
           sit side by side beneath it. */
        <div style={{ maxWidth: MAX_W, margin: CASE_ALIGN }}>
          {header}
          <div style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 1fr) minmax(280px, 380px)",
            gap: isMobile ? 56 : "clamp(56px, 7vw, 120px)",
            alignItems: "start",
          }}>
            <div style={{ minWidth: 0 }}>{bodyEl}</div>
            <ServicesAside services={aside} accent={accent} topOffset={isMobile ? 0 : 6} />
          </div>
        </div>
      ) : (
        <div style={{ maxWidth: MAX_W, margin: align === "center" ? "0 auto" : CASE_ALIGN, textAlign: align, minWidth: 0 }}>
          {header}
          {bodyEl}
        </div>
      )}
    </section>
  );
}

/* Services list, compact, for the right-hand column beside the brief. */
function ServicesAside({ services: block, accent = BW.clay, topOffset = 0 }) {
  const { eyebrow = "Our Services", services = [], note } = block;
  return (
    <Reveal kind="rise" delay={200}>
      <aside aria-label={eyebrow} style={{ marginTop: topOffset }}>
        <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: accent, fontWeight: 700, paddingBottom: 14, borderBottom: `1px solid ${BW.ink}` }}>
          {eyebrow}
        </div>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {services.map((sv) => (
            <li key={sv} style={{ padding: "13px 0", borderBottom: `1px solid ${BW.ruleL}`, fontFamily: BW.ffG, fontSize: 15.5, fontWeight: 500, color: BW.ink, letterSpacing: "-0.005em", lineHeight: 1.3 }}>
              {sv}
            </li>
          ))}
        </ul>
        {note && (
          <p style={{ fontFamily: BW.ffSerif, fontSize: 14, lineHeight: 1.55, color: BW.ink3, margin: "16px 0 0", fontStyle: "italic" }}>{note}</p>
        )}
      </aside>
    </Reveal>
  );
}

/* =========================================================================
   LOGO SHOWCASE — the identity we made, shown large. Optional `variants`
   (alternate lockups, reversed, icon) stack in a column to the right:
   variants: [{ src, alt, bg, label, padding }]
   ========================================================================= */
function LogoBlock({ block }) {
  const { src, alt, caption, variants = [], panel = "#F3ECDD", logoMaxWidth = "min(74%, 780px)" } = block;
  const isMobile = useMediaQuery("(max-width: 900px)");
  const hasVariants = variants.length > 0;
  const tileH = "clamp(300px, 34vw, 500px)";
  return (
    <section style={{ background: BW.chalk50, padding: "clamp(48px, 6vw, 88px) clamp(20px, 5vw, 64px) 0", fontFamily: BW.ffG }}>
      <div style={{ maxWidth: MAX_W, margin: CASE_ALIGN }}>
        <Reveal kind="wipe" threshold={0.05}>
          <div style={{
            display: "grid",
            gridTemplateColumns: hasVariants && !isMobile ? "minmax(0, 2fr) minmax(0, 1fr)" : "1fr",
            gap: 16,
          }}>
            <div style={{ background: panel, height: isMobile ? "clamp(220px, 56vw, 340px)" : tileH, display: "flex", alignItems: "center", justifyContent: "center", padding: "clamp(28px, 4vw, 56px)", boxSizing: "border-box" }}>
              <img src={src} alt={alt || ""} style={{ maxWidth: hasVariants ? "82%" : logoMaxWidth, maxHeight: "72%", width: "100%", height: "auto", objectFit: "contain", display: "block" }} />
            </div>
            {hasVariants && (
              <div style={{ display: "grid", gridTemplateRows: isMobile ? "none" : `repeat(${variants.length}, 1fr)`, gridTemplateColumns: isMobile ? `repeat(${Math.min(variants.length, 2)}, 1fr)` : "1fr", gap: 16, height: isMobile ? "auto" : tileH }}>
                {variants.map((v, i) => (
                  <div key={i} style={{ position: "relative", background: v.bg || panel, display: "flex", alignItems: "center", justifyContent: "center", padding: v.padding || "clamp(20px, 3vw, 36px)", boxSizing: "border-box", minHeight: isMobile ? 160 : 0, overflow: "hidden" }}>
                    <img src={v.src} alt={v.alt || ""} style={{ maxWidth: "78%", maxHeight: "70%", width: "100%", height: "auto", objectFit: "contain", display: "block", filter: v.filter || "none" }} />
                    {v.label && (
                      <span style={{ position: "absolute", left: 14, bottom: 12, fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", fontWeight: 700, color: v.labelColor || "rgba(20,16,12,0.5)" }}>{v.label}</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </Reveal>
        {caption && (
          <Reveal kind="rise" delay={200}>
            <div style={{ paddingTop: 16, display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 14, color: BW.ink3 }}>{caption.label || "fig."}</span>
              <span style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 18, color: BW.ink }}>{typeof caption === "string" ? caption : caption.title}</span>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* =========================================================================
   SERVICES — the technical box. Quiet, factual, vertical list.
   ========================================================================= */
function ServicesBlock({ block }) {
  const { eyebrow = "Our Services", services = [], note } = block;
  const isMobile = useMediaQuery("(max-width: 768px)");
  return (
    <section style={{ background: BW.chalk50, color: BW.ink, padding: "clamp(40px, 6vw, 60px) clamp(20px, 5vw, 64px) clamp(72px, 10vw, 120px)", fontFamily: BW.ffG }}>
      <div style={{ maxWidth: MAX_W, margin: CASE_ALIGN }}>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "260px 1fr", gap: isMobile ? 32 : 80, alignItems: "start" }}>
          <Reveal kind="rise">
            <div>
              <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 16, paddingBottom: 14, borderBottom: `1px solid ${BW.ruleL}` }}>
                {eyebrow}
              </div>
              {note && (
                <p style={{ fontFamily: BW.ffSerif, fontSize: 14, lineHeight: 1.55, color: BW.ink3, margin: 0, fontStyle: "italic" }}>{note}</p>
              )}
            </div>
          </Reveal>
          <Reveal kind="cascade" stagger={50} delay={120}>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)", gap: "0 56px" }}>
              {services.map((s, i) => (
                <div key={s} style={{ padding: "18px 0", borderTop: i < 2 ? `1px solid ${BW.ruleL}` : "none", borderBottom: `1px solid ${BW.ruleL}`, fontFamily: BW.ffG, fontSize: 17, fontWeight: 500, color: BW.ink, letterSpacing: "-0.005em", display: "flex", alignItems: "center", gap: 14 }}>
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   FULL-BLEED IMAGE — section bg fills edge-to-edge, image is contained
   within (no crop). Use surface to set the bg color (white, blue, ink, etc).
   ========================================================================= */
function FullBleedImage({ block }) {
  const { src, alt, caption, height = "min(82vh, 820px)", surface = BW.chalk50, surfaceGradient, parallax = 0, fit = "contain", position = "center", imagePadding = "clamp(32px, 5vw, 60px) clamp(20px, 5vw, 64px)", padTop = 0, padBottom = 60, imageMaxWidth, blend } = block;
  const bg = surfaceGradient || surface;
  const naturalHeight = height === "auto";
  return (
    <section style={{ background: bg, padding: `${padTop}px 0 ${padBottom}px` }}>
      <Reveal kind="wipe" threshold={0.05}>
        <div style={{ width: "100%", height: naturalHeight ? "auto" : height, overflow: "hidden", position: "relative", background: bg, padding: imagePadding, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {parallax > 0 ? (
            <Parallax amount={parallax} style={{ width: "100%", height: `calc(100% + ${parallax * 2}px)`, marginTop: -parallax }}>
              <img src={src} alt={alt} style={{ width: "100%", height: "100%", objectFit: fit, objectPosition: position, display: "block", mixBlendMode: blend || "normal" }} />
            </Parallax>
          ) : naturalHeight ? (
            <img src={src} alt={alt} style={{ width: "100%", height: "auto", maxWidth: imageMaxWidth || "100%", margin: imageMaxWidth ? "0 auto" : 0, display: "block", mixBlendMode: blend || "normal" }} />
          ) : (
            <img src={src} alt={alt} style={{ ...(fit === "cover" ? { width: "100%", height: "100%" } : { maxWidth: imageMaxWidth || "100%", maxHeight: "100%", width: "auto", height: "auto" }), objectFit: fit, objectPosition: position, display: "block", mixBlendMode: blend || "normal" }} />
          )}
        </div>
      </Reveal>
      {caption && (
        <Reveal kind="rise" delay={200}>
          <div style={{ maxWidth: 1328, margin: "0 auto", padding: "18px clamp(20px, 5vw, 64px) 0", display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 14, color: BW.ink3, fontWeight: 400, letterSpacing: "-0.005em" }}>{caption.label || "fig."}</span>
            <span style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 18, color: caption.fg || BW.ink, fontWeight: 400, letterSpacing: "-0.005em" }}>{typeof caption === "string" ? caption : caption.title}</span>
          </div>
        </Reveal>
      )}
    </section>
  );
}

/* =========================================================================
   FLOATING IMAGE — single image centered on chalk, generous margin.
   ========================================================================= */
function FloatingImage({ block }) {
  const { src, alt, caption, eyebrow, title, standfirst, maxHeight = 580, maxWidth = 1100, surface = BW.chalk50, padding = "clamp(56px, 8vw, 100px) clamp(20px, 5vw, 64px)", shadow = false, blend } = block;
  return (
    <section style={{ background: surface, padding: padX(padding), fontFamily: BW.ffG }}>
      <div style={{ maxWidth, margin: "0 auto", textAlign: "center" }}>
        {eyebrow && (
          <Reveal kind="rise">
            <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 18 }}>{eyebrow}</div>
          </Reveal>
        )}
        {title && (
          <Reveal kind="rise" delay={120}>
            <h2 style={{ fontFamily: BW.ffD, fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 400, fontStyle: "normal", letterSpacing: "-0.015em", lineHeight: 1.05, margin: standfirst ? "0 0 20px" : "0 0 40px", color: BW.inkH }}>{title}</h2>
          </Reveal>
        )}
        {standfirst && (
          <Reveal kind="rise" delay={240}>
            <p style={{ fontFamily: BW.ffSerif, fontSize: 18, lineHeight: 1.55, color: BW.ink2, margin: "0 auto 40px", maxWidth: 720 }}>{standfirst}</p>
          </Reveal>
        )}
        {blend ? (
          /* Skip Reveal when a blend mode is requested — Reveal applies a
             transform, which creates a new stacking context and prevents
             mix-blend-mode from compositing against the section surface. */
          <img src={src} alt={alt} style={{ width: "100%", maxHeight, objectFit: "contain", display: "block", margin: "0 auto", boxShadow: shadow ? "0 30px 60px -20px rgba(20,16,12,0.35), 0 18px 36px -14px rgba(20,16,12,0.20)" : "none", mixBlendMode: blend }} />
        ) : (
          <Reveal kind="wipe" threshold={0.15}>
            <img src={src} alt={alt} style={{ width: "100%", maxHeight, objectFit: "contain", display: "block", margin: "0 auto", boxShadow: shadow ? "0 30px 60px -20px rgba(20,16,12,0.35), 0 18px 36px -14px rgba(20,16,12,0.20)" : "none" }} />
          </Reveal>
        )}
        {caption && (
          <Reveal kind="rise" delay={300}>
            <div style={{ marginTop: 32, fontFamily: BW.ffD, fontStyle: "italic", fontSize: 15, color: "rgba(20,16,12,0.65)", fontWeight: 400, letterSpacing: "-0.005em" }}>
              {caption}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* =========================================================================
   IMAGE + TEXT — split: floating image one side, prose other side.
   ========================================================================= */
function ImageTextBlock({ block }) {
  const { side = "left", src, alt, eyebrow, title, body = [], surface = BW.chalk50, imageBg, imageRatio = 1.15, imageMaxHeight = 640, frame, aspect, fit, position, poster, layout, imageMaxWidth = 1180 } = block;
  const flip = side === "right";
  const isMobile = useMediaQuery("(max-width: 900px)");
  if (layout === "stacked") {
    // Text first, then the image at full width: for a screen that needs room to be seen.
    return (
      <section style={{ background: surface, color: BW.ink, padding: SECTION_PAD, fontFamily: BW.ffG }}>
        <div style={{ maxWidth: MAX_W, margin: CASE_ALIGN }}>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 1fr) minmax(0, 1fr)", gap: isMobile ? 24 : 64, alignItems: "end", marginBottom: isMobile ? 40 : 64 }}>
            <div>
              {eyebrow && (
                <Reveal kind="rise">
                  <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 22 }}>{eyebrow}</div>
                </Reveal>
              )}
              {title && (
                <Reveal kind="rise" delay={120}>
                  <h2 style={{ fontFamily: BW.ffD, fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 400, fontStyle: "normal", letterSpacing: "-0.015em", lineHeight: 1.08, margin: 0, color: BW.inkH, maxWidth: "16ch" }}>{title}</h2>
                </Reveal>
              )}
            </div>
            <Reveal kind="rise" delay={240}>
              <div style={{ fontFamily: BW.ffSerif, fontSize: 18, lineHeight: 1.65, color: BW.ink2, display: "flex", flexDirection: "column", gap: 18 }}>
                {body.map((p, i) => <p key={i} style={{ margin: 0 }}>{p}</p>)}
              </div>
            </Reveal>
          </div>
          <Reveal kind="rise" threshold={0.15}>
            <div style={{ maxWidth: imageMaxWidth, margin: "0 auto", padding: isMobile ? "0 4%" : "0 3%" }}>
              <LaptopFrame src={src} alt={alt} aspect={aspect || "16 / 10"} fit={fit || "cover"} position={position || "top"} bg={imageBg || "#FBF7EE"} poster={poster} shadow="0 40px 80px -40px rgba(20,16,12,0.4)" />
            </div>
          </Reveal>
        </div>
      </section>
    );
  }
  const imgCol = `${imageRatio}fr`;
  return (
    <section style={{ background: surface, color: BW.ink, padding: SECTION_PAD, fontFamily: BW.ffG }}>
      <div style={{ maxWidth: MAX_W, margin: CASE_ALIGN, display: "grid", gridTemplateColumns: isMobile ? "1fr" : `${imgCol} 1fr`, gap: isMobile ? 40 : 64, alignItems: "center" }}>
        <Reveal kind={flip && !isMobile ? "slideR" : "slideL"} threshold={0.2} style={{ order: !isMobile && flip ? 2 : 1 }}>
          {frame === "laptop" ? (
            <LaptopFrame src={src} alt={alt} aspect={aspect || "16 / 10"} fit={fit || "cover"} position={position || "top"} bg={imageBg || "#FBF7EE"} shadow="0 30px 60px -30px rgba(20,16,12,0.35)" />
          ) : (
            <div style={{ background: imageBg || "#FFFFFF", padding: "clamp(12px, 3vw, 28px)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: isMobile ? 320 : 560 }}>
              <img src={src} alt={alt} style={{ maxWidth: "100%", maxHeight: isMobile ? 420 : imageMaxHeight, width: "auto", height: "auto", objectFit: "contain", display: "block" }} />
            </div>
          )}
        </Reveal>
        <div style={{ order: !isMobile && flip ? 1 : 2 }}>
          {eyebrow && (
            <Reveal kind="rise">
              <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 22 }}>{eyebrow}</div>
            </Reveal>
          )}
          {title && (
            <Reveal kind="rise" delay={120}>
              <h2 style={{ fontFamily: BW.ffD, fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 400, fontStyle: "normal", letterSpacing: "-0.015em", lineHeight: 1.08, margin: "0 0 32px", color: BW.inkH, maxWidth: "16ch" }}>
                {title}
              </h2>
            </Reveal>
          )}
          <Reveal kind="rise" delay={240}>
            <div style={{ fontFamily: BW.ffSerif, fontSize: 18, lineHeight: 1.65, color: BW.ink2, display: "flex", flexDirection: "column", gap: 18 }}>
              {body.map((p, i) => <p key={i} style={{ margin: 0 }}>{p}</p>)}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   LAPTOP FRAME — brushed-silver aluminum chassis around a screenshot.
   Shared between MultiImageBlock (grid tiles with frame: "laptop") and
   ImageTextBlock (single screenshot column with frame: "laptop"). Bezel:
   subtle top-to-bottom silver gradient. Deck below: same gradient a shade
   deeper for a lit-from-above read, plus a trackpad-style notch.
   ========================================================================= */
function LaptopFrame({ src, alt, aspect = "16 / 10", fit = "cover", position = "top", bg = "#FBF7EE", shadow, poster }) {
  // A video src plays as a silent loop (a screen recording); reduced-motion visitors get the poster still.
  const isVideo = /\.(mp4|webm|mov)(\?|$)/i.test(src || "");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  return (
    <div style={{ width: "100%" }}>
      <div style={{ background: "linear-gradient(180deg, #D4D1CB 0%, #B4B0A9 55%, #928E88 100%)", borderRadius: "10px 10px 4px 4px", padding: "12px 12px 8px", boxShadow: shadow }}>
        <div style={{ width: "100%", aspectRatio: aspect, overflow: "hidden", background: bg, borderRadius: 2 }}>
          {isVideo && !(reduceMotion && poster) ? (
            <video src={src} poster={poster} autoPlay muted loop playsInline preload="auto" aria-label={alt || undefined}
              style={{ width: "100%", height: "100%", objectFit: fit, objectPosition: position, display: "block" }} />
          ) : (
            <img src={isVideo ? poster : src} alt={alt || ""} style={{ width: "100%", height: "100%", objectFit: fit, objectPosition: position, display: "block" }} />
          )}
        </div>
      </div>
      <div style={{ marginLeft: "-4%", marginRight: "-4%", height: 14, background: "linear-gradient(180deg, #B4B0A9 0%, #7E7A74 100%)", borderRadius: "0 0 18px 18px", position: "relative", boxShadow: "0 12px 20px -8px rgba(0,0,0,0.22)" }}>
        <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 84, height: 4, background: "#6E6A64", borderRadius: "0 0 8px 8px" }} />
      </div>
    </div>
  );
}

/* =========================================================================
   TWO-UP / THREE-UP — image grids with captions, generous gaps.
   ========================================================================= */
function MultiImageBlock({ block }) {
  const { items = [], cols = items.length, surface = BW.chalk50, surfaceGradient, gap = 40, padding = SECTION_PAD, maxWidth = MAX_W, eyebrow, title, titleMaxWidth = "20ch", fg, eyebrowColor, captionColor } = block;
  const isMobile = useMediaQuery("(max-width: 700px)");
  const isTablet = useMediaQuery("(max-width: 1000px)");
  const responsiveCols = isMobile ? 1 : (isTablet && cols > 2 ? 2 : cols);
  const bg = surfaceGradient || surface;
  const titleColor = fg || BW.inkH;
  const ebColor = eyebrowColor || (fg ? "rgba(244,236,218,0.85)" : BW.clay);
  const capColor = captionColor || (fg ? "rgba(244,236,218,0.78)" : BW.ink2);
  return (
    <section style={{ background: bg, color: titleColor, padding: padX(padding), fontFamily: BW.ffG }}>
      <div style={{ maxWidth: Math.min(maxWidth, MAX_W), margin: CASE_ALIGN }}>
        {(eyebrow || title) && (
          <div style={{ marginBottom: 56 }}>
            {eyebrow && (
              <Reveal kind="rise">
                <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: ebColor, fontWeight: 700, marginBottom: 18 }}>{eyebrow}</div>
              </Reveal>
            )}
            {title && (
              <Reveal kind="rise" delay={120}>
                <h2 style={{ fontFamily: BW.ffD, fontSize: "clamp(36px, 5.5vw, 56px)", fontWeight: 400, fontStyle: "normal", letterSpacing: "-0.015em", lineHeight: 1.05, margin: 0, color: titleColor, maxWidth: titleMaxWidth }}>{title}</h2>
              </Reveal>
            )}
          </div>
        )}
        <Reveal kind="cascade" stagger={120}>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${responsiveCols}, 1fr)`, gap: isMobile ? Math.min(gap, 24) : gap, alignItems: "start" }}>
            {items.map((it, i) => {
              const isVideo = it.video || /\.(mp4|webm|mov)(\?|$)/i.test(it.src || "");
              const shadowStyle = it.shadow ? "0 18px 40px -12px rgba(20,16,12,0.28), 0 4px 12px -4px rgba(20,16,12,0.18)" : "none";
              return (
                <figure key={i} style={{ margin: 0 }}>
                  {isVideo ? (
                    <video
                      src={it.src}
                      controls={it.controls !== false}
                      playsInline
                      preload="metadata"
                      poster={it.poster}
                      style={{ width: "100%", height: "auto", display: "block", aspectRatio: it.aspect || undefined, objectFit: it.fit || "cover", background: it.bg || "#000", boxShadow: shadowStyle }}
                    />
                  ) : it.frame === "laptop" ? (
                    <LaptopFrame src={it.src} alt={it.alt} aspect={it.aspect || "16 / 10"} fit={it.fit || "cover"} position={it.position || "top"} bg={it.bg || "#FBF7EE"} shadow={shadowStyle} />
                  ) : it.bg ? (
                    <div style={{ width: "100%", aspectRatio: it.aspect || "1 / 1", overflow: "hidden", background: it.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: it.tilePadding || 0, boxSizing: "border-box", boxShadow: shadowStyle }}>
                      <img src={it.src} alt={it.alt || ""} style={{ width: "100%", height: "100%", objectFit: it.fit || "cover", objectPosition: it.position || "center", display: "block" }} />
                    </div>
                  ) : (
                    <img src={it.src} alt={it.alt || ""} style={{ width: "100%", height: "auto", display: "block", boxShadow: shadowStyle }} />
                  )}
                  {it.caption && (
                    <figcaption style={{ marginTop: 16, fontFamily: BW.ffD, fontStyle: "italic", fontSize: 13, color: capColor, fontWeight: 400, letterSpacing: "-0.005em" }}>{it.caption}</figcaption>
                  )}
                </figure>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================================
   SLIDER — horizontal swipe carousel for campaign series.
   Uses scroll-snap; arrow buttons for desktop.
   ========================================================================= */
function SliderBlock({ block }) {
  const { items = [], eyebrow, title, surface = BW.chalk50, padding = SECTION_PAD, slideHeight: rawSlideHeight = 620, gap = 28, captionGap = 16 } = block;
  const isMobile = useMediaQuery("(max-width: 768px)");
  const slideHeight = isMobile ? Math.min(rawSlideHeight, 420) : rawSlideHeight;
  const trackRef = React.useRef(null);
  const [idx, setIdx] = React.useState(0);
  const isScrollingRef = React.useRef(false);
  const scrollTimerRef = React.useRef(null);

  const scrollTo = (n) => {
    const el = trackRef.current;
    if (!el) return;
    const target = Math.max(0, Math.min(items.length - 1, n));
    setIdx(target);
    isScrollingRef.current = true;
    const slide = el.querySelector(`[data-slide="${target}"]`);
    if (slide) {
      el.scrollTo({ left: slide.offsetLeft, behavior: "smooth" });
    }
    clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = setTimeout(() => { isScrollingRef.current = false; }, 700);
  };

  const onScroll = () => {
    if (isScrollingRef.current) return;
    const el = trackRef.current;
    if (!el) return;
    const slides = [...el.querySelectorAll("[data-slide]")];
    const left = el.scrollLeft;
    let best = 0, bestD = Infinity;
    slides.forEach((s, i) => {
      const d = Math.abs(s.offsetLeft - left);
      if (d < bestD) { bestD = d; best = i; }
    });
    setIdx(best);
  };

  return (
    <section style={{ background: surface, color: BW.ink, padding: padX(padding), fontFamily: BW.ffG }}>
      <div style={{ maxWidth: MAX_W, margin: "0 auto 40px", padding: "0 0", display: "flex", flexDirection: isMobile ? "column" : "row", justifyContent: "space-between", alignItems: isMobile ? "flex-start" : "flex-end", gap: isMobile ? 24 : 0 }}>
        <div>
          {eyebrow && (
            <Reveal kind="rise">
              <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 18 }}>{eyebrow}</div>
            </Reveal>
          )}
          {title && (
            <Reveal kind="rise" delay={120}>
              <h2 style={{ fontFamily: BW.ffD, fontSize: "clamp(36px, 5.5vw, 56px)", fontWeight: 400, fontStyle: "normal", letterSpacing: "-0.015em", lineHeight: 1.05, margin: 0, color: BW.inkH, maxWidth: "22ch" }}>{title}</h2>
            </Reveal>
          )}
        </div>
      </div>
      <div
        ref={trackRef}
        onScroll={onScroll}
        style={{
          display: "flex",
          gap,
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          padding: "8px clamp(20px, 5vw, 64px) 32px",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        <style>{`section [data-slider-track]::-webkit-scrollbar{display:none}`}</style>
        {items.map((it, i) => (
          <figure
            key={i}
            data-slide={i}
            style={{
              margin: 0,
              flex: `0 0 ${Math.min(it.width || slideHeight, isMobile ? 320 : (it.width || slideHeight))}px`,
              scrollSnapAlign: "start",
              transition: "transform .6s cubic-bezier(.22,.61,.36,1), opacity .6s",
              opacity: i === idx ? 1 : 0.82,
              transform: i === idx ? "scale(1)" : "scale(0.97)",
            }}
          >
            <div style={{ width: "100%", height: slideHeight, overflow: "hidden", background: it.bg || "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", padding: it.tilePadding || 0, boxSizing: "border-box" }}>
              <img src={it.src} alt={it.alt || ""} style={{ maxWidth: "100%", maxHeight: "100%", width: "auto", height: "auto", objectFit: it.fit || "contain", display: "block" }} />
            </div>
            {it.caption && (
              <figcaption style={{ marginTop: captionGap, fontFamily: BW.ffD, fontStyle: "italic", fontSize: 13, color: BW.ink2, fontWeight: 400, letterSpacing: "-0.005em" }}>{it.caption}</figcaption>
            )}
          </figure>
        ))}
      </div>
      {/* Controls sit below the slides, on the left, so the case index panel
          (fixed top-right) never covers them. */}
      <div style={{ maxWidth: MAX_W, margin: "4px auto 0", display: "flex", gap: 10, alignItems: "center" }}>
        <button onClick={() => scrollTo(idx - 1)} aria-label="Previous" disabled={idx === 0} style={sliderArrow(idx === 0)}>←</button>
        <button onClick={() => scrollTo(idx + 1)} aria-label="Next" disabled={idx === items.length - 1} style={sliderArrow(idx === items.length - 1)}>→</button>
        <span style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.22em", color: "rgba(20,16,12,0.55)", fontWeight: 700, marginLeft: 10 }}>
          {String(idx + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
}
function sliderArrow(disabled) {
  return {
    width: 44, height: 44, borderRadius: "50%",
    border: `1px solid ${BW.ink}`, background: "transparent",
    color: BW.ink, cursor: disabled ? "default" : "pointer",
    fontFamily: BW.ffG, fontSize: 16, opacity: disabled ? 0.3 : 1,
    transition: "all .24s cubic-bezier(.22,.61,.36,1)",
    display: "flex", alignItems: "center", justifyContent: "center",
  };
}

/* =========================================================================
   STAT CALLOUT — single large stat. Earned, rare.
   ========================================================================= */
function StatCalloutBlock({ block }) {
  const { eyebrow, value, prefix = "", suffix = "", numeric, label, body, surface = BW.chalk50, accent = BW.clay, valueSize = "clamp(96px, 14vw, 220px)" } = block;
  const isMobile = useMediaQuery("(max-width: 768px)");
  return (
    <section style={{ background: surface, color: BW.ink, padding: SECTION_PAD, fontFamily: BW.ffG }}>
      <div style={{ maxWidth: MAX_W, margin: CASE_ALIGN, display: "grid", gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 1.4fr) minmax(0, 1fr)", gap: isMobile ? 32 : 80, alignItems: "center" }}>
        <Reveal kind="rise">
          <div>
            {eyebrow && (
              <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: accent, fontWeight: 700, marginBottom: 28 }}>{eyebrow}</div>
            )}
            <div style={{ fontFamily: BW.ffG, fontWeight: 700, fontSize: valueSize, letterSpacing: "-0.05em", lineHeight: 0.85, color: accent, marginBottom: 18 }}>
              {numeric != null ? (
                <CountUp to={numeric} prefix={prefix} suffix={suffix} duration={1600} />
              ) : (
                value
              )}
            </div>
            {label && (
              <div style={{ fontFamily: BW.ffM, fontSize: 13, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.ink, fontWeight: 700, maxWidth: "26ch", lineHeight: 1.5 }}>
                {label}
              </div>
            )}
          </div>
        </Reveal>
        {body && (
          <Reveal kind="rise" delay={200}>
            <p style={{ fontFamily: BW.ffSerif, fontSize: 19, lineHeight: 1.65, color: BW.ink2, margin: 0, maxWidth: "36ch" }}>{body}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* =========================================================================
   STAGES — colored cards for a book/program's phased framework.
   Used to visualize how a set of rules or chapters splits into named stages
   (e.g. Fire · Forge · Foundation · Field). Each stage carries its own
   surface color, a part number, a big title, a subtitle, a body paragraph,
   and a rules-range label. 2-up on mobile, up to 4-up on desktop.
   ========================================================================= */
function StagesBlock({ block }) {
  const { eyebrow, title, standfirst, stages = [], surface = BW.chalk50, accent = BW.clay, maxWidth = MAX_W } = block;
  const isMobile = useMediaQuery("(max-width: 700px)");
  const isTablet = useMediaQuery("(max-width: 1100px)");
  const cols = isMobile ? 1 : isTablet ? 2 : Math.min(4, stages.length);
  return (
    <section style={{ background: surface, color: BW.ink, padding: SECTION_PAD, fontFamily: BW.ffG }}>
      <div style={{ maxWidth: Math.min(maxWidth, MAX_W), margin: CASE_ALIGN }}>
        {(eyebrow || title || standfirst) && (
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            {eyebrow && (
              <Reveal kind="rise">
                <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: accent, fontWeight: 700, marginBottom: 18 }}>{eyebrow}</div>
              </Reveal>
            )}
            {title && (
              <Reveal kind="rise" delay={120}>
                <h2 style={{ fontFamily: BW.ffD, fontSize: "clamp(36px, 5.5vw, 56px)", fontWeight: 400, fontStyle: "normal", letterSpacing: "-0.015em", lineHeight: 1.05, margin: 0, color: BW.inkH }}>{title}</h2>
              </Reveal>
            )}
            {standfirst && (
              <Reveal kind="rise" delay={240}>
                <p style={{ fontFamily: BW.ffSerif, fontSize: 18, lineHeight: 1.55, color: BW.ink2, margin: "20px auto 0", maxWidth: 720 }}>{standfirst}</p>
              </Reveal>
            )}
          </div>
        )}
        <Reveal kind="cascade" stagger={120}>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: isMobile ? 20 : 24 }}>
            {stages.map((s, i) => (
              <div key={i} style={{ background: s.color, color: BW.chalk50, padding: "36px 28px 32px", display: "flex", flexDirection: "column", gap: 14, borderRadius: 4, minHeight: 380 }}>
                <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.28em", textTransform: "uppercase", color: "rgba(251,247,238,0.7)", fontWeight: 700 }}>
                  Part {s.n}
                </div>
                <div style={{ fontFamily: BW.ffG, fontSize: "clamp(32px, 3.4vw, 44px)", fontWeight: 800, letterSpacing: "-0.01em", lineHeight: 1, textTransform: "uppercase", color: BW.chalk50 }}>
                  {s.title}
                </div>
                {s.subtitle && (
                  <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: "rgba(251,247,238,0.78)", fontWeight: 600, marginTop: -6 }}>
                    {s.subtitle}
                  </div>
                )}
                {s.body && (
                  <p style={{ fontFamily: BW.ffSerif, fontSize: 15, lineHeight: 1.55, color: "rgba(251,247,238,0.86)", margin: "8px 0 0" }}>
                    {s.body}
                  </p>
                )}
                {s.rules && (
                  <div style={{ marginTop: "auto", paddingTop: 20, fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(251,247,238,0.85)", fontWeight: 700, borderTop: `1px solid rgba(251,247,238,0.28)` }}>
                    {s.rules}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================================
   STAT ROW — small horizontal row of secondary metrics. Placeholders OK.
   ========================================================================= */
function StatRowBlock({ block }) {
  const { eyebrow, title, items = [], surface = BW.chalk50, accent = BW.clay } = block;
  const isMobile = useMediaQuery("(max-width: 700px)");
  const isTablet = useMediaQuery("(max-width: 1000px)");
  const cols = isMobile ? Math.min(2, items.length) : isTablet && items.length > 3 ? 3 : items.length;
  return (
    <section style={{ background: surface, color: BW.ink, padding: SECTION_PAD, fontFamily: BW.ffG }}>
      <div style={{ maxWidth: MAX_W, margin: CASE_ALIGN }}>
        {(eyebrow || title) && (
          <div style={{ marginBottom: 56 }}>
            {eyebrow && (
              <Reveal kind="rise">
                <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: accent, fontWeight: 700, marginBottom: 18 }}>{eyebrow}</div>
              </Reveal>
            )}
            {title && (
              <Reveal kind="rise" delay={120}>
                <h2 style={{ fontFamily: BW.ffD, fontSize: "clamp(36px, 5.5vw, 56px)", fontWeight: 400, fontStyle: "normal", letterSpacing: "-0.015em", lineHeight: 1.05, margin: 0, color: BW.inkH, maxWidth: "22ch" }}>{title}</h2>
              </Reveal>
            )}
          </div>
        )}
        <Reveal kind="cascade" stagger={120}>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, borderTop: `1px solid ${BW.ink}`, borderBottom: `1px solid ${BW.ink}` }}>
            {items.map((s, i, arr) => (
              <div key={i} style={{ padding: "28px clamp(16px, 4vw, 24px)", borderRight: (i + 1) % cols !== 0 && i < arr.length - 1 ? `1px solid ${BW.ruleL}` : "none", borderBottom: i + cols < arr.length ? `1px solid ${BW.ruleL}` : "none", display: "flex", flexDirection: "column", gap: 12, minHeight: 200 }}>
                <div style={{ fontFamily: BW.ffG, fontWeight: 700, fontSize: s.placeholder ? 36 : 48, letterSpacing: "-0.015em", color: s.placeholder ? "rgba(20,16,12,0.32)" : (s.color || accent), lineHeight: 0.95, fontStyle: s.placeholder ? "italic" : "normal", fontFamily: s.placeholder ? BW.ffD : BW.ffG }}>
                  {s.placeholder ? "—" : (s.numeric != null ? <CountUp to={s.numeric} prefix={s.prefix || ""} suffix={s.suffix || ""} duration={1400} /> : s.v)}
                </div>
                <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.ink, fontWeight: 700, lineHeight: 1.5, marginTop: "auto" }}>{s.k}</div>
                {s.placeholder && (
                  <div style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(20,16,12,0.4)", fontWeight: 600 }}>Awaiting metric</div>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================================
   PULLQUOTE — large italic on chalk with editorial rules above & below.
   Optionally takes `image` for a side-by-side editorial portrait/scene.
   ========================================================================= */
function PullquoteBlock({ block }) {
  const { quote, by, role, surface = BW.chalk50, dark = false, image, imageAlt, imageBg = "#0A1428" } = block;
  const fg = dark ? BW.chalk50 : BW.ink;
  const fgMuted = dark ? "rgba(251,247,238,0.7)" : BW.ink2;
  const ruleColor = dark ? BW.ruleD : BW.ruleL;

  const isMobile = useMediaQuery("(max-width: 900px)");
  if (image) {
    // Two-column editorial: image left, quote right
    return (
      <section style={{ background: surface, color: fg, padding: SECTION_PAD, fontFamily: BW.ffG, position: "relative" }}>
        <div style={{ maxWidth: MAX_W, margin: CASE_ALIGN, display: "grid", gridTemplateColumns: isMobile ? "1fr" : "0.95fr 1.05fr", gap: isMobile ? 40 : 80, alignItems: "stretch" }}>
          <Reveal kind="slideL" threshold={0.15}>
            <div style={{ position: "relative", background: imageBg, height: "100%", minHeight: 560, overflow: "hidden" }}>
              <img src={image} alt={imageAlt || ""} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(135deg, rgba(20,16,12,0.10) 0 1.5px, transparent 1.5px 7px)", mixBlendMode: "multiply", pointerEvents: "none" }} />
              <div style={{ position: "absolute", left: 20, top: 20, fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(244,236,218,0.7)", fontWeight: 700 }}>
                fig. 08 · Testimony
              </div>
            </div>
          </Reveal>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", paddingLeft: 8 }}>
            <Reveal kind="rise">
              <div style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 200, lineHeight: 0.5, color: BW.clay, fontWeight: 400, marginBottom: 8, opacity: 0.85 }}>"</div>
            </Reveal>
            <Reveal kind="wipeUp" delay={150} threshold={0.15}>
              <p style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: "clamp(28px, 3.4vw, 46px)", lineHeight: 1.22, fontWeight: 200, fontVariationSettings: '"wght" 200', letterSpacing: "-0.02em", color: fg, margin: "0 0 48px", maxWidth: "30ch" }}>
                {quote}
              </p>
            </Reveal>
            <Reveal kind="rise" delay={300}>
              <div style={{ display: "flex", alignItems: "center", gap: 16, paddingTop: 24, borderTop: `1px solid ${ruleColor}`, maxWidth: 520 }}>
                {by && (
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: BW.clay, color: BW.chalk50, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: BW.ffG, fontSize: 13, fontWeight: 700, letterSpacing: "0.05em", flexShrink: 0 }}>
                    {by.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                )}
                <div>
                  {by && <div style={{ fontFamily: BW.ffG, fontSize: 15, fontWeight: 700, color: fg, letterSpacing: "-0.005em" }}>{by}</div>}
                  {role && <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: fgMuted, fontWeight: 600, marginTop: 4 }}>{role}</div>}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section style={{ background: surface, color: fg, padding: "clamp(72px, 11vw, 140px) clamp(20px, 5vw, 64px)", fontFamily: BW.ffG, position: "relative" }}>
      <div style={{ maxWidth: 1100, margin: CASE_ALIGN }}>
        <Reveal kind="fadeIn">
          <div style={{ height: 1, background: ruleColor, marginBottom: 56 }} />
        </Reveal>
        <Reveal kind="rise" delay={150}>
          <div style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 200, lineHeight: 0.5, color: BW.clay, fontWeight: 400, marginBottom: 8, opacity: 0.85 }}>"</div>
        </Reveal>
        <Reveal kind="wipeUp" delay={300} threshold={0.15}>
          <p style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: "clamp(32px, 4vw, 56px)", lineHeight: 1.22, fontWeight: 400, letterSpacing: "-0.02em", color: fg, margin: "0 0 56px", maxWidth: "32ch" }}>
            {quote}
          </p>
        </Reveal>
        <Reveal kind="rise" delay={500}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, paddingTop: 28, borderTop: `1px solid ${ruleColor}` }}>
            {by && (
              <div style={{ width: 48, height: 48, borderRadius: "50%", background: BW.clay, color: BW.chalk50, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: BW.ffG, fontSize: 14, fontWeight: 700, letterSpacing: "0.05em" }}>
                {by.split(" ").map(n => n[0]).join("").slice(0, 2)}
              </div>
            )}
            <div>
              {by && <div style={{ fontFamily: BW.ffG, fontSize: 16, fontWeight: 700, color: fg, letterSpacing: "-0.005em" }}>{by}</div>}
              {role && <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: fgMuted, fontWeight: 600, marginTop: 4 }}>{role}</div>}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================================
   ADJACENT — prev / next case tiles + back-to-archive
   ========================================================================= */
function CaseAdjacent({ prev, next }) {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const Tile = ({ c, label, side }) => {
    if (!c) return <div />;
    const img = c.heroImage || c.image;
    return (
      <Reveal kind={side === "left" || isMobile ? "slideL" : "slideR"} threshold={0.2}>
        <a href={c.href || `case.html?id=${c.slug}`} className={`bw-adj ${side === "left" ? "bw-adj-prev" : "bw-adj-next"}`} style={{ position: "relative", overflow: "hidden", isolation: "isolate", minHeight: isMobile ? 380 : 460, padding: "clamp(36px, 6vw, 60px) clamp(24px, 5vw, 48px)", background: c.tone, color: BW.chalk50, textDecoration: "none", display: "flex", flexDirection: "column", justifyContent: "space-between", borderRight: !isMobile && side === "left" ? "1px solid rgba(244,236,218,0.18)" : "none" }}>
          {/* The case's own hero image, washed in its tone */}
          {img && <img className="bw-adj-img" src={img} alt="" loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: -3, filter: "grayscale(0.35) contrast(1.05)" }} />}
          <div aria-hidden="true" className="bw-adj-wash" style={{ position: "absolute", inset: 0, zIndex: -2, background: c.tone, mixBlendMode: "multiply", opacity: img ? 0.88 : 1 }} />
          <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: -1, background: "linear-gradient(180deg, rgba(10,8,6,0) 30%, rgba(10,8,6,0.55) 100%)" }} />
          <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: -1, background: "repeating-linear-gradient(135deg, rgba(20,16,12,0.14) 0 2px, transparent 2px 9px)", mixBlendMode: "multiply" }} />
          <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.chalk2, fontWeight: 700 }}>
            <span>{label}</span>
            <span>Case №{c.no}</span>
          </div>
          <div style={{ position: "relative" }}>
            {c.clientLogo ? (
              <img src={c.clientLogo} alt={c.client} style={{ display: "block", height: Math.min(c.clientLogoHeight || 44, 48), width: "auto", maxWidth: "60%", marginBottom: 18, filter: c.clientLogoInvert ? "brightness(0) invert(1)" : "none", opacity: 0.95 }} />
            ) : (
              <div style={{ fontFamily: BW.ffG, fontSize: 18, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: BW.chalk50, marginBottom: 10 }}>{c.client}</div>
            )}
            <p style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: "clamp(24px, 2.4vw, 32px)", lineHeight: 1.15, margin: "0 0 24px", color: BW.chalk50, fontWeight: 400, letterSpacing: "-0.015em", maxWidth: "22ch" }}>{c.pull}</p>
            <div className="bw-adj-cta" style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.brass, fontWeight: 700, paddingBottom: 4, borderBottom: `1.5px solid ${BW.brass}` }}>
              {side === "left" ? <><span className="bw-adj-arr">←</span> Read previous</> : <>Read next <span className="bw-adj-arr">→</span></>}
            </div>
          </div>
        </a>
      </Reveal>
    );
  };
  return (
    <section style={{ background: BW.ink, color: BW.chalk50, fontFamily: BW.ffG, borderTop: `1px solid ${BW.ruleL}` }}>
      <style>{`
        .bw-adj-img { transform: scale(1.04); transition: transform 900ms cubic-bezier(.2,.7,.2,1), filter 600ms ease; }
        .bw-adj:hover .bw-adj-img, .bw-adj:focus-visible .bw-adj-img { transform: scale(1.1); filter: grayscale(0) contrast(1.05); }
        .bw-adj-wash { transition: opacity 600ms ease; }
        .bw-adj:hover .bw-adj-wash, .bw-adj:focus-visible .bw-adj-wash { opacity: 0.72; }
        .bw-adj-arr { display: inline-block; transition: transform 240ms cubic-bezier(.2,.7,.2,1); }
        .bw-adj-next:hover .bw-adj-arr { transform: translateX(4px); }
        .bw-adj-prev:hover .bw-adj-arr { transform: translateX(-4px); }
        @media (prefers-reduced-motion: reduce) { .bw-adj-img, .bw-adj-arr { transition: none; } .bw-adj:hover .bw-adj-img { transform: scale(1.04); } }
      `}</style>
      <div style={{ maxWidth: 1328, margin: "0 auto", padding: "clamp(32px, 5vw, 44px) clamp(20px, 5vw, 64px) 0" }}>
        <Reveal kind="rise">
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.brass, fontWeight: 700, flexWrap: "wrap" }}>
            <span>Adjacent cases</span>
            <span style={{ width: 28, height: 1, background: BW.brass }} />
            <span>Keep walking</span>
          </div>
        </Reveal>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", marginTop: 44, borderTop: `1px solid rgba(244,236,218,0.18)` }}>
        <Tile c={prev} label="Previous" side="left" />
        <Tile c={next} label="Next up" side="right" />
      </div>
      <div style={{ background: BW.ink, padding: "32px clamp(20px, 5vw, 64px)", textAlign: "center", borderTop: `1px solid rgba(244,236,218,0.18)` }}>
        <a href="work.html" style={{ display: "inline-flex", alignItems: "center", gap: 12, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.chalk50, fontWeight: 700, textDecoration: "none", padding: "12px 22px", border: `1.5px solid rgba(244,236,218,0.45)`, borderRadius: 999 }}>
          ← Back to the archive
        </a>
      </div>
    </section>
  );
}

/* =========================================================================
   BLOCK ROUTER — renders the right component based on `kind`.
/* =========================================================================
   VIDEO — embedded video player. Native <video> with optional poster.
   Use for product demos, brand films, walkthroughs.
   Props: src (string or array of {src, type}), poster, caption, surface,
          surfaceGradient, aspect (default "16/9"), autoplay (default false),
          muted, loop, controls (default true), imagePadding.
   ========================================================================= */
function VideoBlock({ block }) {
  const { src, poster, caption, aspect = "16/9", surface = BW.chalk50, surfaceGradient, autoplay = false, muted = false, loop = false, controls = true, maxWidth = 1280, radius = 12, imagePadding = "clamp(32px, 4vw, 56px) clamp(20px, 5vw, 64px)" } = block;
  const bg = surfaceGradient || surface;
  const sources = Array.isArray(src) ? src : [{ src, type: "video/mp4" }];
  return (
    <section style={{ background: bg, padding: "0 0 60px" }}>
      <Reveal kind="wipe" threshold={0.05}>
        <div style={{ width: "100%", position: "relative", background: bg, padding: imagePadding, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <video
            style={{ width: "100%", maxWidth, aspectRatio: aspect, display: "block", background: BW.ink, borderRadius: radius, boxShadow: "0 18px 40px -16px rgba(20,16,12,0.35)" }}
            poster={poster}
            controls={controls}
            autoPlay={autoplay}
            muted={autoplay || muted}
            loop={loop}
            playsInline
            preload="metadata"
          >
            {sources.map((s, i) => <source key={i} src={s.src} type={s.type || "video/mp4"} />)}
          </video>
        </div>
      </Reveal>
      {caption && (
        <Reveal kind="rise" delay={200}>
          <div style={{ maxWidth: 1328, margin: "0 auto", padding: "18px clamp(20px, 5vw, 64px) 0", display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 14, color: BW.ink3, fontWeight: 400, letterSpacing: "-0.005em" }}>{caption.label || "fig."}</span>
            <span style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 18, color: caption.fg || BW.ink, fontWeight: 400, letterSpacing: "-0.005em" }}>{typeof caption === "string" ? caption : caption.title}</span>
          </div>
        </Reveal>
      )}
    </section>
  );
}

/* =========================================================================
   OVERLAP — editorial composition of 2–3 images that cascade with soft
   drop shadows. Used for product/UI screens that share a flow (entry →
   process → output). On mobile, falls back to a vertical stack.

   Props:
     items: [{src, alt, top, left, right, bottom, width, z}]
            Position values are CSS strings ("0%", "20%", etc.).
            One of top/bottom required; one of left/right required.
     eyebrow, title  — optional editorial rail above the figure
     caption         — { label, title } figure caption below
     surface         — section background (default chalk50)
     aspect          — container aspect ratio (default "16/11")
     maxWidth        — container max width (default 1100)
     padding         — section padding
   ========================================================================= */
function OverlapBlock({ block }) {
  const { items = [], eyebrow, title, caption, cta, id, surface = BW.chalk50, aspect = "16/11", maxWidth = 1100, padding = SECTION_PAD } = block;
  const isMobile = useMediaQuery("(max-width: 768px)");
  return (
    <section id={id} style={{ background: surface, color: BW.ink, padding: padX(padding), fontFamily: BW.ffG, scrollMarginTop: id ? 100 : undefined }}>
      <div style={{ maxWidth: Math.min(maxWidth, MAX_W), margin: CASE_ALIGN }}>
        {(eyebrow || title) && (
          <div style={{ marginBottom: 48 }}>
            {eyebrow && (
              <Reveal kind="rise">
                <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 18 }}>{eyebrow}</div>
              </Reveal>
            )}
            {title && (
              <Reveal kind="rise" delay={120}>
                <h2 style={{ fontFamily: BW.ffD, fontSize: "clamp(36px, 5.5vw, 56px)", fontWeight: 400, fontStyle: "normal", letterSpacing: "-0.015em", lineHeight: 1.05, margin: 0, color: BW.inkH, maxWidth: "22ch" }}>{title}</h2>
              </Reveal>
            )}
          </div>
        )}
        <Reveal kind="wipe" threshold={0.1}>
          {isMobile ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {items.map((it, i) => (
                <img key={i} src={it.src} alt={it.alt || ""} style={{ width: "100%", height: "auto", display: "block", borderRadius: 12, boxShadow: "0 20px 44px -18px rgba(20,16,12,0.35), 0 6px 16px -8px rgba(20,16,12,0.18)" }} />
              ))}
            </div>
          ) : (
            <div style={{ position: "relative", width: "100%", aspectRatio: aspect }}>
              {items.map((it, i) => (
                <img
                  key={i}
                  src={it.src}
                  alt={it.alt || ""}
                  style={{
                    position: "absolute",
                    top: it.top, left: it.left, right: it.right, bottom: it.bottom,
                    width: it.width,
                    zIndex: it.z != null ? it.z : (i + 1),
                    borderRadius: 12,
                    boxShadow: "0 28px 56px -20px rgba(20,16,12,0.40), 0 8px 20px -10px rgba(20,16,12,0.22)",
                    display: "block",
                  }}
                />
              ))}
            </div>
          )}
        </Reveal>
        {caption && (
          <Reveal kind="rise" delay={200}>
            <div style={{ padding: "26px 0 0", display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 14, color: BW.ink3, fontWeight: 400, letterSpacing: "-0.005em" }}>{caption.label || "fig."}</span>
              <span style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 18, color: caption.fg || BW.ink, fontWeight: 400, letterSpacing: "-0.005em" }}>{typeof caption === "string" ? caption : caption.title}</span>
            </div>
          </Reveal>
        )}
        {cta && cta.href && (
          <Reveal kind="rise" delay={260}>
            <div style={{ padding: "20px 0 0", display: "flex", justifyContent: "flex-end" }}>
              <a href={cta.href} style={{
                fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", fontWeight: 700,
                color: BW.ink, textDecoration: "none",
                borderBottom: `1px solid ${BW.ink}`, paddingBottom: 2,
              }}>
                {cta.label || "See the full demo →"}
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* =========================================================================
   AI TOOLS BLOCK — a grid of Lab-born AI tools delivered inside the
   engagement. Each tile links through to the Lab page's demo modal
   via a hash deep-link (`lab.html#tool-<slug>`).
   ========================================================================= */
function AiToolsBlock({ block }) {
  const b = block || {};
  const items = b.items || [];
  return (
    <section id={b.id || "ai-tools"} style={{ background: BW.chalk, borderBottom: `1.5px solid ${BW.ink}`, color: BW.ink, fontFamily: BW.ffG }}>
      <div style={{ maxWidth: 1328, margin: "0 auto", padding: "clamp(64px, 9vw, 112px) clamp(20px, 5vw, 64px)" }}>
        {b.eyebrow && (
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.forest, fontWeight: 700, marginBottom: 24 }}>
            <span>{b.eyebrow}</span>
            <span style={{ flex: 1, height: 1, background: BW.ruleL, maxWidth: 48 }} />
          </div>
        )}
        {b.title && (
          <h2 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(36px, 5.6vw, 64px)", lineHeight: 1.0, letterSpacing: "-0.02em", margin: "0 0 20px", color: BW.inkH, maxWidth: 900 }}>
            {b.title.pre}{b.title.italic && <em style={{ color: BW.forest, fontStyle: "normal", fontWeight: 400 }}>{b.title.italic}</em>}{b.title.post}
          </h2>
        )}
        {b.lede && (
          <p style={{ fontFamily: BW.ffSerif, fontSize: "clamp(17px, 2vw, 20px)", lineHeight: 1.55, color: BW.ink2, margin: "0 0 48px", maxWidth: "66ch" }}>
            {b.lede}
          </p>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {items.map((it, i) => (
            <article key={it.slug || i} style={{
              background: BW.chalk50,
              border: `1px solid ${BW.ink}`,
              padding: "28px 24px 26px",
              display: "flex", flexDirection: "column", gap: 14,
              minHeight: 240,
            }}>
              <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.forest, fontWeight: 700 }}>
                Tool · 0{i + 1}
              </div>
              <h3 style={{ fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(22px, 2.4vw, 28px)", lineHeight: 1.1, letterSpacing: "-0.015em", margin: 0, color: BW.inkH }}>
                {it.name}.
              </h3>
              <p style={{ fontFamily: BW.ffSerif, fontSize: 15, lineHeight: 1.55, color: BW.ink2, margin: 0, flex: 1 }}>
                {it.body}
              </p>
              {it.href && (
                <a href={it.href} style={{
                  marginTop: 4,
                  alignSelf: "flex-start",
                  fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", fontWeight: 700,
                  color: BW.ink, textDecoration: "none",
                  padding: "9px 14px",
                  border: `1px solid ${BW.ink}`,
                  borderRadius: 999,
                }}>
                  See the demo →
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   BLOCK ROUTER — renders the right component based on `kind`.
   ========================================================================= */
const CASE_BLOCKS = {
  prose:        ProseBlock,
  services:     ServicesBlock,
  fullbleed:    FullBleedImage,
  logo:         LogoBlock,
  floating:     FloatingImage,
  imagetext:    ImageTextBlock,
  multi:        MultiImageBlock,
  slider:       SliderBlock,
  stat:         StatCalloutBlock,
  stages:       StagesBlock,
  statrow:      StatRowBlock,
  pullquote:    PullquoteBlock,
  video:        VideoBlock,
  overlap:      OverlapBlock,
  aitools:      AiToolsBlock,
};

/* =========================================================================
   CASE INDEX / TOC — sticky right-rail list of §-marked sections.
   Pulled from each block's `eyebrow` field. Clicking an item jumps to
   the section. The item for whichever section is most visible gets
   highlighted via an IntersectionObserver on the real section anchors.
   Hidden on narrow screens so the content never has to fight it.
   ========================================================================= */
function slugifyEyebrow(s) {
  return (s || "")
    .toLowerCase()
    .replace(/§/g, "sec")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseEyebrow(eyebrow) {
  // "§07 · AI-Powered Assessment" → { num: "§07", label: "AI-Powered Assessment" }
  const parts = (eyebrow || "").split(/\s*·\s*/);
  if (parts.length <= 1) return { num: "", label: eyebrow || "" };
  const head = parts[0].trim();
  // Only section numbers ("§07") go in the marker column; a word prefix such
  // as "Category" or "Tagline" is dropped there so it never crowds the label.
  return { num: /^§\s*\d+/.test(head) ? head : "", label: parts.slice(1).join(" · ").trim() };
}

function CaseToc({ blocks }) {
  const [activeId, setActiveId] = React.useState(null);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const isNarrow = useMediaQuery("(max-width: 1200px)");
  // Desktop rail can be tucked away into a small tab; the choice is
  // remembered per visitor so it stays out of the way on every case.
  const [userCollapsed, setCollapsed] = React.useState(() => {
    try { return window.localStorage.getItem("bw-case-index") === "collapsed"; } catch (e) { return false; }
  });
  // While the brief and its Services list (which share the right column)
  // are on screen, the rail waits as the small tab; it slides out once the
  // reader has scrolled past them. Opening the tab overrides this.
  const [introPassed, setIntroPassed] = React.useState(true);
  const [forcedOpen, setForcedOpen] = React.useState(false);
  React.useEffect(() => {
    if (isNarrow) return undefined;
    const intro = document.querySelector("[data-case-intro]");
    if (!intro) { setIntroPassed(true); return undefined; }
    let raf = 0;
    const check = () => {
      raf = 0;
      // Passed once the bottom of the services column clears the rail's top.
      const aside = intro.querySelector("aside") || intro;
      setIntroPassed(aside.getBoundingClientRect().bottom < 140);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [isNarrow, items]);
  const toggleCollapsed = (next) => {
    setCollapsed(next);
    setForcedOpen(!next);
    try { window.localStorage.setItem("bw-case-index", next ? "collapsed" : "open"); } catch (e) { /* ignore */ }
  };

  const items = React.useMemo(() => (blocks || [])
    .filter((b) => b.eyebrow)
    .map((b) => {
      const id = b.id || slugifyEyebrow(b.eyebrow);
      const { num, label } = parseEyebrow(b.eyebrow);
      return { id, num, label };
    }), [blocks]);

  // Keep IntersectionObserver running at every width so the active
  // row is accurate on the mobile sheet when it opens.
  React.useEffect(() => {
    if (!items.length) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) setActiveId(visible[0].target.id);
    }, { rootMargin: "-120px 0px -55% 0px", threshold: 0 });
    items.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  // Body-scroll lock + Escape key while the sheet is open.
  React.useEffect(() => {
    if (!sheetOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") setSheetOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [sheetOpen]);

  if (!items.length) return null;

  // Shared row renderer — same for desktop sidebar and mobile sheet.
  const renderRow = (it, { onNav, compact = false } = {}) => {
    const active = it.id === activeId;
    const numColor = active ? BW.clay : BW.ink3;
    const labelColor = active ? BW.ink : BW.ink2;
    return (
      <li key={it.id}>
        <a href={`#${it.id}`} onClick={onNav} style={{
          display: "grid",
          gridTemplateColumns: "36px 1fr",
          gap: 10,
          alignItems: "baseline",
          textDecoration: "none",
          padding: compact ? "5px 0 5px 10px" : "8px 0 8px 10px",
          borderLeft: `2px solid ${active ? BW.clay : "transparent"}`,
          transition: "border-color .14s ease",
        }}>
          <span style={{
            fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.18em", fontWeight: 700,
            color: numColor, whiteSpace: "nowrap",
          }}>{it.num || "—"}</span>
          <span style={{
            fontFamily: BW.ffG, fontSize: 13, lineHeight: compact ? 1.25 : 1.35,
            fontWeight: active ? 600 : 500,
            color: labelColor,
          }}>{it.label}</span>
        </a>
      </li>
    );
  };

  // Desktop: sticky right rail, collapsible to a small tab
  if (!isNarrow) {
    const collapsed = userCollapsed || (!introPassed && !forcedOpen);
    const active = items.find((it) => it.id === activeId);
    const ease = "cubic-bezier(.2,.7,.2,1)";
    return (
      <>
      <button
        type="button"
        onClick={() => toggleCollapsed(false)}
        aria-label="Show case index"
        aria-hidden={!collapsed}
        tabIndex={collapsed ? 0 : -1}
        className="bw-toc-tab"
        style={{
          position: "fixed",
          top: 128,
          right: 20,
          zIndex: 40,
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 14px",
          background: "rgba(235,226,205,0.95)",
          border: "1px solid rgba(20,16,12,0.08)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          cursor: "pointer",
          fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.24em",
          textTransform: "uppercase", fontWeight: 700, color: BW.ink2,
          opacity: collapsed ? 1 : 0,
          transform: collapsed ? "none" : "translateX(12px)",
          pointerEvents: collapsed ? "auto" : "none",
          transition: `opacity .22s ease ${collapsed ? ".12s" : "0s"}, transform .32s ${ease} ${collapsed ? ".12s" : "0s"}`,
        }}
      >
        <span aria-hidden style={{ fontSize: 12, lineHeight: 1, color: BW.ink }}>☰</span>
        <span>Index</span>
        {active && active.num && (
          <span style={{ color: BW.clay }}>{active.num}</span>
        )}
      </button>
      <nav aria-label="Case sections" aria-hidden={collapsed} style={{
        position: "fixed",
        top: 128,
        right: 20,
        zIndex: 40,
        maxHeight: "calc(100vh - 180px)",
        width: 208,
        overflow: "auto",
        padding: "14px 14px 12px",
        background: "rgba(235,226,205,0.95)",
        border: "1px solid rgba(20,16,12,0.08)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        fontFamily: BW.ffG,
        opacity: collapsed ? 0 : 1,
        transform: collapsed ? "translateX(24px) scale(.97)" : "none",
        transformOrigin: "top right",
        visibility: collapsed ? "hidden" : "visible",
        pointerEvents: collapsed ? "none" : "auto",
        transition: `opacity .2s ease, transform .32s ${ease}, visibility 0s linear ${collapsed ? ".32s" : "0s"}`,
      }}>
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          paddingBottom: 10, marginBottom: 10, borderBottom: "1px solid rgba(20,16,12,0.14)",
        }}>
          <span style={{
            fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.26em", textTransform: "uppercase",
            color: BW.ink3, fontWeight: 700,
          }}>Case index</span>
          <button
            type="button"
            onClick={() => toggleCollapsed(true)}
            aria-label="Hide case index"
            className="bw-toc-hide"
            style={{
              background: "none", border: "none", padding: "2px 0 2px 8px", cursor: "pointer",
              fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase",
              fontWeight: 700, color: BW.ink3,
              display: "inline-flex", alignItems: "center", gap: 6,
            }}
          >Hide <span aria-hidden style={{ fontSize: 11, lineHeight: 1 }}>→</span></button>
        </div>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 0 }}>
          {items.map((it) => renderRow(it, { compact: true }))}
        </ul>
      </nav>
      <style>{`
        .bw-toc-hide:hover { color: ${BW.clay} !important; }
        .bw-toc-tab:hover { border-color: rgba(20,16,12,0.3) !important; color: ${BW.ink} !important; }
        nav[aria-label="Case sections"] a:hover span:last-child { color: ${BW.ink} !important; }
      `}</style>
      </>
    );
  }

  // Narrow (<= 1200px): floating "Index" button + bottom sheet
  return (
    <>
      <button
        type="button"
        onClick={() => setSheetOpen(true)}
        aria-label="Open case index"
        aria-expanded={sheetOpen}
        style={{
          position: "fixed",
          right: 16,
          bottom: `calc(16px + env(safe-area-inset-bottom, 0px))`,
          zIndex: 55,
          padding: "12px 18px",
          background: BW.ink,
          color: BW.chalk50,
          border: `1px solid rgba(244,236,218,0.3)`,
          borderRadius: 999,
          fontFamily: BW.ffM,
          fontSize: 10,
          letterSpacing: "0.24em",
          textTransform: "uppercase",
          fontWeight: 700,
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          boxShadow: "0 4px 16px rgba(20,16,12,0.28)",
        }}
      >
        <span aria-hidden style={{ fontSize: 14, lineHeight: 1 }}>☰</span>
        Index
      </button>

      {sheetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Case index"
          onClick={() => setSheetOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 60,
            background: "rgba(20,16,12,0.6)",
            backdropFilter: "blur(4px)",
            WebkitBackdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "flex-end",
          }}
        >
          <nav
            aria-label="Case sections"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: BW.chalk50,
              width: "100%",
              maxHeight: "78vh",
              overflowY: "auto",
              borderTop: `1px solid ${BW.ink}`,
              padding: `14px clamp(20px, 5vw, 32px) calc(28px + env(safe-area-inset-bottom, 0px))`,
              borderTopLeftRadius: 14,
              borderTopRightRadius: 14,
              fontFamily: BW.ffG,
            }}
          >
            {/* Grab handle */}
            <div aria-hidden style={{
              width: 44, height: 4,
              background: BW.ruleL,
              borderRadius: 999,
              margin: "0 auto 14px",
            }} />

            <div style={{
              display: "flex", justifyContent: "space-between", alignItems: "baseline",
              paddingBottom: 10, marginBottom: 8,
              borderBottom: `1px solid ${BW.ruleL}`,
            }}>
              <span style={{
                fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.26em",
                textTransform: "uppercase", color: BW.ink3, fontWeight: 700,
              }}>Case index</span>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                style={{
                  background: "none",
                  border: "none",
                  padding: "4px 2px",
                  fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em",
                  textTransform: "uppercase", fontWeight: 700,
                  color: BW.ink, cursor: "pointer",
                }}
              >Close</button>
            </div>

            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 2 }}>
              {items.map((it) => renderRow(it, {
                onNav: () => window.setTimeout(() => setSheetOpen(false), 60),
              }))}
            </ul>
          </nav>
        </div>
      )}
    </>
  );
}

/* The Services ledger sits beside the brief instead of in its own band:
   when a services block and the first prose block are neighbours near the
   top of a case, fold the services into that prose block's right column. */
function mergeBriefAndServices(blocks) {
  const list = blocks || [];
  const head = list.slice(0, 4);
  const si = head.findIndex((b) => b.kind === "services");
  const pi = head.findIndex((b) => b.kind === "prose" && !b.aside && (b.columns || 1) === 1);
  const merged = (si < 0 || pi < 0 || Math.abs(si - pi) !== 1) ? list : list
    .map((b, i) => (i === pi ? { ...b, aside: list[si] } : b))
    .filter((_, i) => i !== si);
  return merged.map((b, i) => (
    b.kind === "prose" && i > 0 && merged[i - 1].kind === "prose" && !b.surface ? { ...b, followsProse: true } : b
  ));
}

function CaseBlocks({ blocks: rawBlocks }) {
  const blocks = React.useMemo(() => mergeBriefAndServices(rawBlocks), [rawBlocks]);
  return (
    <>
      <CaseToc blocks={blocks} />
      {blocks.map((b, i) => {
        const Comp = CASE_BLOCKS[b.kind];
        if (!Comp) return null;
        // If the block renders its own id (e.g. OverlapBlock), let it; otherwise
        // wrap the block so the TOC still has an anchor to jump to.
        if (!b.id && b.eyebrow) {
          return (
            <div key={i} id={slugifyEyebrow(b.eyebrow)} style={{ scrollMarginTop: 100 }}>
              <Comp block={b} />
            </div>
          );
        }
        return <Comp key={i} block={b} />;
      })}
    </>
  );
}

Object.assign(window, {
  CaseHero, CaseHeroFullBleed, ProseBlock, ServicesBlock, FullBleedImage, FloatingImage,
  ImageTextBlock, MultiImageBlock, SliderBlock, StatCalloutBlock, StatRowBlock,
  PullquoteBlock, VideoBlock, OverlapBlock, AiToolsBlock, CaseAdjacent, CaseBlocks, CaseToc,
});
