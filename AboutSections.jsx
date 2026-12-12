/* global React, BW, AB_CODES, AB_LEAD, AB_BUILD, AB_LEDGER, AB_SHELF */

/* Background pattern — a faint scatter of hub-and-spoke clusters
   across the whole About hero section, suggesting all the possible
   team configurations that live behind the one the figure shows.
   Very low opacity (ink on chalk) so it reads as texture, not
   focal content. Deterministic positions — stable across renders. */
const AB_BG_CLUSTERS = [
  // top band
  { cx:  70, cy:  80, hubR: 14, sats: [{ ang:  30, r: 42, sz: 10 }, { ang: 130, r: 38, sz: 8 }, { ang: 240, r: 44, sz: 12 }] },
  { cx: 320, cy:  60, hubR: 11, sats: [{ ang:   0, r: 34, sz:  9 }, { ang:  90, r: 38, sz: 7 }, { ang: 180, r: 32, sz: 10 }, { ang: 280, r: 36, sz: 8 }] },
  { cx: 580, cy: 110, hubR:  9, sats: [{ ang:  60, r: 28, sz:  7 }, { ang: 200, r: 30, sz: 8 }, { ang: 320, r: 26, sz: 6 }] },
  { cx: 840, cy:  55, hubR: 12, sats: [{ ang:  10, r: 36, sz: 10 }, { ang:  85, r: 32, sz: 7 }, { ang: 170, r: 36, sz: 9 }, { ang: 250, r: 28, sz: 6 }, { ang: 320, r: 34, sz: 7 }] },
  { cx:1100, cy:  95, hubR: 10, sats: [{ ang:  25, r: 32, sz:  8 }, { ang: 110, r: 36, sz: 6 }, { ang: 220, r: 30, sz: 9 }] },
  { cx:1340, cy:  75, hubR: 13, sats: [{ ang:  40, r: 40, sz: 11 }, { ang: 160, r: 36, sz: 8 }, { ang: 280, r: 42, sz: 7 }] },
  // mid band
  { cx: 150, cy: 310, hubR:  9, sats: [{ ang:   0, r: 28, sz:  7 }, { ang: 120, r: 30, sz: 6 }, { ang: 240, r: 26, sz: 8 }] },
  { cx: 420, cy: 280, hubR: 11, sats: [{ ang:  30, r: 34, sz:  9 }, { ang: 100, r: 30, sz: 7 }, { ang: 200, r: 36, sz: 8 }, { ang: 300, r: 32, sz: 6 }] },
  { cx: 700, cy: 320, hubR: 13, sats: [{ ang:  10, r: 40, sz: 11 }, { ang:  90, r: 34, sz: 8 }, { ang: 200, r: 38, sz: 9 }, { ang: 320, r: 32, sz: 10 }] },
  { cx: 960, cy: 260, hubR: 10, sats: [{ ang:  45, r: 32, sz:  7 }, { ang: 135, r: 36, sz: 8 }, { ang: 225, r: 30, sz: 6 }, { ang: 315, r: 34, sz: 9 }] },
  { cx:1240, cy: 290, hubR: 12, sats: [{ ang:  20, r: 38, sz: 10 }, { ang: 140, r: 34, sz: 7 }, { ang: 260, r: 36, sz: 8 }] },
  // mid-lower band
  { cx:  85, cy: 530, hubR: 11, sats: [{ ang:  15, r: 34, sz:  9 }, { ang: 110, r: 30, sz: 7 }, { ang: 200, r: 36, sz: 10 }, { ang: 300, r: 32, sz: 8 }] },
  { cx: 380, cy: 490, hubR:  8, sats: [{ ang:  60, r: 26, sz:  6 }, { ang: 180, r: 28, sz: 7 }, { ang: 300, r: 24, sz: 5 }] },
  { cx: 640, cy: 550, hubR: 13, sats: [{ ang:   0, r: 40, sz: 11 }, { ang:  80, r: 36, sz: 8 }, { ang: 170, r: 38, sz: 9 }, { ang: 240, r: 32, sz: 6 }, { ang: 310, r: 36, sz: 8 }] },
  { cx: 900, cy: 500, hubR: 10, sats: [{ ang:  40, r: 32, sz:  8 }, { ang: 150, r: 30, sz: 7 }, { ang: 260, r: 34, sz: 9 }] },
  { cx:1180, cy: 540, hubR: 12, sats: [{ ang:  25, r: 36, sz: 10 }, { ang: 115, r: 38, sz: 7 }, { ang: 220, r: 32, sz: 8 }, { ang: 320, r: 34, sz: 6 }] },
  // bottom band
  { cx: 200, cy: 700, hubR:  9, sats: [{ ang:  30, r: 28, sz:  7 }, { ang: 160, r: 30, sz: 8 }, { ang: 280, r: 26, sz: 6 }] },
  { cx: 480, cy: 680, hubR: 11, sats: [{ ang:  20, r: 34, sz:  9 }, { ang: 130, r: 36, sz: 7 }, { ang: 250, r: 32, sz: 10 }] },
  { cx: 760, cy: 720, hubR: 13, sats: [{ ang:  10, r: 40, sz: 11 }, { ang: 100, r: 36, sz: 8 }, { ang: 200, r: 38, sz: 9 }, { ang: 300, r: 32, sz: 7 }] },
  { cx:1040, cy: 670, hubR: 10, sats: [{ ang:  40, r: 32, sz:  8 }, { ang: 150, r: 30, sz: 6 }, { ang: 270, r: 34, sz: 9 }] },
  { cx:1300, cy: 710, hubR: 12, sats: [{ ang:  25, r: 36, sz: 10 }, { ang: 155, r: 34, sz: 8 }, { ang: 280, r: 36, sz: 7 }] },
];

/* Sections share the hero's left edge: the 1240 measure sits flush left
   inside the site's 1440 container instead of centring. */
const AB_ALIGN = "0 auto 0 max(0px, calc((100% - 1440px) / 2))";

function AboutBgCluster({ cx, cy, hubR, sats }) {
  return (
    <g>
      {sats.map((s, i) => {
        const rad = (s.ang - 90) * Math.PI / 180;
        const x = cx + s.r * Math.cos(rad);
        const y = cy + s.r * Math.sin(rad);
        return (
          <g key={i}>
            <line x1={cx} y1={cy} x2={x} y2={y} />
            <circle cx={x} cy={y} r={s.sz} />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={hubR} strokeWidth="1.3" />
    </g>
  );
}

function AboutBgPattern() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    >
      <g opacity="0.08" fill="none" stroke={BW.ink} strokeWidth="0.8">
        {AB_BG_CLUSTERS.map((c, i) => <AboutBgCluster key={i} {...c} />)}
      </g>
    </svg>
  );
}

/* AboutHero — masthead, standfirst, origin, hero diagram */
function AboutHero({ showDiagram }) {
  const isMobile = useMediaQuery("(max-width: 900px)");
  return (
    <section style={{ background: BW.chalk, color: BW.ink, fontFamily: BW.ffG, borderBottom: `0.75px solid ${BW.ink}`, position: "relative", overflow: "hidden" , isolation: "isolate" }}>
      {/* Subtle diagonal texture, matching the Lab and Capabilities sections */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: -1, background: "repeating-linear-gradient(45deg, rgba(20,16,12,0.04) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "multiply", pointerEvents: "none" }} />
      <AboutBgPattern />
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "clamp(24px, 4vw, 40px) clamp(20px, 5vw, 64px) clamp(48px, 6vw, 80px)", position: "relative", zIndex: 1 }}>
        {/* Top editorial rail */}
        <Reveal kind="fadeIn" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 14, borderBottom: `0.75px solid ${BW.ink}`, fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.ink2, fontWeight: 700, flexWrap: "wrap", gap: 12 }}>
          <span>About the model</span>
          <span>Vol. XII · No 04</span>
          <span>Cleveland · 41.49°N</span>
        </Reveal>

        {/* Headline — full container width, two lines. Plain text in a
           Reveal rise. MaskWords with overflow:hidden crops italic
           descenders/swashes at this tight lineHeight 0.88. */}
        <Reveal kind="rise" delay={140} as="h1" style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(56px, 13vw, 200px)", lineHeight: 0.88, letterSpacing: "-0.02em", margin: "clamp(28px, 4vw, 48px) 0 0", color: BW.inkH }}>
          Not an agency.<br /><em style={{ fontStyle: "normal", fontWeight: 400, color: BW.clay }}>The right team.</em>
        </Reveal>

        {/* Paragraph (top-left, narrow) + Animation (bottom-right) */}
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap: isMobile ? 32 : 56,
          marginTop: "clamp(32px, 4vw, 56px)",
          alignItems: "end",
        }}>
          <Reveal kind="rise" delay={520} as="p" style={{ fontFamily: BW.ffSerif, fontSize: "clamp(18px, 2vw, 24px)", lineHeight: 1.45, margin: 0, color: BW.ink2, maxWidth: "44ch", alignSelf: "start" }}>
            Most agencies sell you a fixed team and ask the work to fit around it. We do it the other way: each engagement gets a team built around your brand — the right mix of strategy, voice, demand, and lab work, with the senior names you hired on the file from day one.
          </Reveal>
          {showDiagram && !isMobile && (
            <Reveal kind="fadeIn" delay={680} style={{ alignSelf: "end", justifySelf: "end", width: "100%", maxWidth: 600 }}>
              <AboutHeroDiagram />
            </Reveal>
          )}
        </div>

        <Reveal kind="cascade" stagger={120} delay={820} style={{ marginTop: "clamp(36px, 5vw, 64px)", paddingTop: 24, borderTop: `0.75px solid ${BW.ink}`, display: "flex", flexWrap: "wrap", gap: "clamp(20px, 3vw, 48px)", fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.ink2, fontWeight: 700 }}>
          <span>— Founded 2007</span>
          <span>— A team per engagement</span>
          <span>— Senior hands on the file, no B-team</span>
          <span style={{ color: BW.clay }}>— Booking Q3 2026</span>
        </Reveal>
      </div>
    </section>
  );
}

/* Un-agency figure for the About hero.
   Each engagement is its own team — distinct count, distinct sizes,
   distinct constellation around a fixed client at the centre. The
   figure morphs continuously and smoothly from one team into the
   next: satellite positions, sizes, and the white webbing that
   wraps the team all tween together. Dots that aren't in the next
   team shrink into the hub while fading; dots that are new to
   the next team grow out of the hub. The webbing is a soft, hand-
   drawn-looking white aura behind the team, produced by SVG's
   classic "goo" filter so overlapping white circles merge into
   one organic shape and that shape morphs with the team.
   No box, no ghost clusters — the figure stands free on the hero
   cream with its own atmosphere.
   prefers-reduced-motion freezes the figure on the first team. */
const AB_HUB = { cx: 220, cy: 180, rInner: 28, rRing: 36 };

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

const AB_SLOT_COUNT = 8; // max satellites across any team
const AB_CYCLE_MS = 3600; // time one team is held before morphing to the next
const AB_TWEEN_MS = 1500; // morph duration between teams

/* Resolve a team to a fixed-length slot array. Slots not present in
   the team collapse to the hub (r = 0, sz = 0) — the CSS attribute
   transition then shrinks them into the client as the team morphs. */
function abResolveSlots(team) {
  return Array.from({ length: AB_SLOT_COUNT }, (_, i) => {
    const sat = team.sats[i];
    if (sat) {
      const rad = (sat.ang - 90) * Math.PI / 180;
      return {
        x: AB_HUB.cx + sat.r * Math.cos(rad),
        y: AB_HUB.cy + sat.r * Math.sin(rad),
        sz: sat.sz,
        auraR: Math.max(32, sat.sz * 1.9),
        on: true,
      };
    }
    return { x: AB_HUB.cx, y: AB_HUB.cy, sz: 0, auraR: 0, on: false };
  });
}

function AboutHeroDiagram() {
  const [teamIdx, setTeamIdx] = React.useState(0);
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
    // First morph lands quickly so the viewer sees motion right away,
    // then the normal AB_CYCLE_MS hold between subsequent morphs.
    let timer;
    const advance = () => {
      setTeamIdx(i => (i + 1) % AB_TEAMS.length);
      timer = setTimeout(advance, AB_CYCLE_MS);
    };
    timer = setTimeout(advance, 1000);
    return () => clearTimeout(timer);
  }, [reduced]);

  const slots = abResolveSlots(AB_TEAMS[teamIdx]);

  return (
    <svg viewBox="0 0 440 360" width="100%" style={{ display: "block", overflow: "visible", transform: "scale(1.1)", transformOrigin: "center center" }} aria-hidden="true">
      <defs>
        {/* "Goo" filter — Gaussian blur then an alpha threshold.
            Overlapping white circles merge into one organic shape
            with a soft edge, which is exactly what the reference's
            hand-drawn white webbing looks like. Filter region is
            padded so the merged shape isn't clipped. */}
        <filter id="ab-goo" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b" />
          <feColorMatrix in="b" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 15 -6" />
        </filter>
      </defs>
      <style>{`
        /* Smooth tween on every geometry attribute that changes
           between team configurations. Spokes animate x2/y2, dots
           animate cx/cy/r, auras animate cx/cy/r. */
        .ab-sat, .ab-spoke, .ab-aura {
          transition: cx ${AB_TWEEN_MS}ms cubic-bezier(.4,.1,.3,1),
                      cy ${AB_TWEEN_MS}ms cubic-bezier(.4,.1,.3,1),
                      r  ${AB_TWEEN_MS}ms cubic-bezier(.4,.1,.3,1),
                      x2 ${AB_TWEEN_MS}ms cubic-bezier(.4,.1,.3,1),
                      y2 ${AB_TWEEN_MS}ms cubic-bezier(.4,.1,.3,1);
        }
        @media (prefers-reduced-motion: reduce) {
          .ab-sat, .ab-spoke, .ab-aura { transition: none !important; }
        }
      `}</style>

      {/* White webbing — all aura circles in one goo-filtered group
          so they merge into a single organic shape that morphs with
          the team. 80% opacity so the ghost pattern on the hero bg
          reads through the webbing. Hub aura always present; sat
          auras shrink to r=0 at the hub when their slot is inactive,
          so the merged shape smoothly contracts back to the hub. */}
      <g filter="url(#ab-goo)" opacity="0.8">
        <circle cx={AB_HUB.cx} cy={AB_HUB.cy} r="74" fill="#FFFFFF" />
        {slots.map((s, i) => (
          <circle key={`aura-${i}`} className="ab-aura" cx={s.x} cy={s.y} r={s.auraR} fill="#FFFFFF" />
        ))}
      </g>

      {/* Spokes — thin orange lines from hub to each satellite. */}
      {slots.map((s, i) => (
        <line key={`spoke-${i}`} className="ab-spoke" x1={AB_HUB.cx} y1={AB_HUB.cy} x2={s.x} y2={s.y} stroke={BW.clay} strokeWidth="1" opacity="0.55" />
      ))}

      {/* Satellite outlines — orange rings only, no fill. */}
      {slots.map((s, i) => (
        <circle key={`sat-${i}`} className="ab-sat" cx={s.x} cy={s.y} r={s.sz} fill="none" stroke={BW.clay} strokeWidth="2.2" />
      ))}

      {/* Hub — grey-blue centre set inside a thick clay ring, as
          in the reference tile. Drawn last so it paints over spokes
          and any satellite that collapses through the centre. */}
      <circle cx={AB_HUB.cx} cy={AB_HUB.cy} r={AB_HUB.rRing} fill="none" stroke={BW.clay} strokeWidth="4" />
      {/* Muted cool blue — uses the brand's sky300 token (also on the
          Lab specimen cards). Reads as distinct from BW's warm clay,
          so the hub says "client" rather than echoing the firm. */}
      <circle cx={AB_HUB.cx} cy={AB_HUB.cy} r={AB_HUB.rInner} fill={BW.sky300} />
    </svg>
  );
}

/* Backstory teaser: points to the full scroll story on backstory.html */
function AboutBackstoryTeaser() {
  const isMobile = useMediaQuery("(max-width: 900px)");
  return (
    <section style={{ position: "relative", overflow: "clip", backgroundColor: BW.chalk, backgroundImage: "url(assets/backstory/paper.webp)", backgroundSize: "1600px auto", borderBottom: `0.75px solid ${BW.ink}`, padding: "clamp(56px, 7vw, 104px) clamp(20px, 5vw, 64px)" }}>
      <style>{`
        .ab-bs-link { display: inline-flex; align-items: center; gap: 10px; background: ${BW.ink}; color: ${BW.chalk50}; padding: 15px 24px; border-radius: 999px; font-family: ${BW.ffG}; font-size: 12px; letter-spacing: 0.18em; text-transform: uppercase; font-weight: 700; text-decoration: none; transition: background-color 200ms, translate 220ms cubic-bezier(.2,.7,.2,1); }
        .ab-bs-link:hover, .ab-bs-link:focus-visible { background: ${BW.clay}; translate: 0 -2px; }
        .ab-bs-link .arr { display: inline-block; transition: transform 220ms cubic-bezier(.2,.7,.2,1); }
        .ab-bs-link:hover .arr { transform: translateX(4px); }
      `}</style>
      <div style={{ maxWidth: 1240, margin: AB_ALIGN, display: "grid", gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 5fr) minmax(0, 6fr)", gap: isMobile ? 36 : "clamp(40px, 5vw, 80px)", alignItems: "center" }}>
        <div>
          <Reveal kind="rise" style={{ fontFamily: BW.ffG, fontSize: 13, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700, color: BW.ink, display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
            <span style={{ background: BW.ink, color: BW.chalk50, padding: "5px 8px 4px" }}>Story</span> The backstory
          </Reveal>
          <Reveal kind="rise" delay={120} as="h2" style={{ margin: 0, fontFamily: BW.ffD, fontWeight: 650, fontSize: "clamp(44px, 5vw, 84px)", lineHeight: 0.96, letterSpacing: "-0.035em", color: BW.ink }}>
            What's with<br />
            <span style={{ display: "inline-block", marginTop: "0.08em", padding: "0.02em 0.14em 0.1em", background: BW.clay, color: BW.chalk50 }}>the name?</span>
          </Reveal>
          <Reveal kind="rise" delay={240} as="p" style={{ margin: "24px 0 30px", maxWidth: 460, fontFamily: BW.ffSerif, fontSize: "clamp(17px, 1.35vw, 20px)", lineHeight: 1.55, color: BW.inkH }}>
            A retired engineer, a heavy boat, two lakes and the machine he built to get between them. It's a short story, and it's best told with a little scrolling.
          </Reveal>
          <Reveal kind="rise" delay={340}>
            <a className="ab-bs-link" href="backstory.html">Read the backstory <span className="arr">→</span></a>
          </Reveal>
        </div>
        <Reveal kind="rise" delay={200} style={{ position: "relative" }}>
          <div aria-hidden="true" style={{ position: "absolute", right: "4%", top: "-12%", width: "46%", aspectRatio: "1", borderRadius: "50%", background: BW.clay, mixBlendMode: "multiply" }} />
          <Parallax amount={-40}>
            <div style={{ position: "relative", aspectRatio: "1342 / 684" }}>
              <img src="assets/backstory/walker-paper.webp" alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", filter: "drop-shadow(0 8px 12px rgba(20,16,12,0.18))" }} />
              <img src="assets/backstory/walker.webp" alt="Patent-style drawing of the Boondock Walker" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
            </div>
          </Parallax>
        </Reveal>
      </div>
    </section>
  );
}

/* Rules, pinned to the scroll (desktop): the big number and the rule's
   title stay put on the left and change as you scroll, while the notes move
   past on the right. The note nearest the reading line is the active one. */
function AboutRulesPinned({ codes }) {
  const [cur, setCur] = React.useState(0);
  const refs = React.useRef([]);
  React.useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const line = window.innerHeight * 0.45;
        let best = 0, bestD = Infinity;
        refs.current.forEach((el, i) => {
          if (!el) return;
          const r = el.getBoundingClientRect();
          const d = Math.abs(r.top + r.height / 2 - line);
          if (d < bestD) { bestD = d; best = i; }
        });
        setCur(best);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);
  const c = codes[cur];
  const n = codes.length;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: "clamp(40px, 6vw, 96px)", borderTop: `0.75px solid ${BW.ruleD}` }}>
      <style>{`
        .ab-pin-swap { animation: abPinSwap 520ms cubic-bezier(.2,.8,.2,1) both; }
        @keyframes abPinSwap { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        .ab-pin-num { animation: abPinNum 700ms cubic-bezier(.2,.8,.2,1) both; }
        @keyframes abPinNum { from { color: transparent; transform: translateY(14px); } to { color: ${BW.clay300}; transform: none; } }
        .ab-pin-note { transition: color 300ms ease, box-shadow 300ms ease, background-color 400ms ease; }
        @media (prefers-reduced-motion: reduce) { .ab-pin-swap, .ab-pin-num { animation: none; } }
      `}</style>
      {/* left: pinned */}
      <div style={{ position: "relative" }}>
        <div style={{ position: "sticky", top: "clamp(110px, 18vh, 170px)", paddingTop: "clamp(28px, 3vw, 44px)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.24em", color: "rgba(244,236,218,0.5)", fontWeight: 700, marginBottom: 18 }}>
            <span>{c.num} / {String(n).padStart(2, "0")}</span>
            <span aria-hidden style={{ position: "relative", flex: "0 0 120px", height: 2, background: "rgba(244,236,218,0.14)" }}>
              <span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${((cur + 1) / n) * 100}%`, background: BW.clay300, transition: "width 500ms cubic-bezier(.2,.8,.2,1)" }} />
            </span>
          </div>
          <div key={c.num} aria-hidden="true" className="ab-pin-num" style={{ fontFamily: BW.ffD, fontSize: "clamp(96px, 11vw, 168px)", lineHeight: 0.8, letterSpacing: "-0.05em", color: BW.clay300, WebkitTextStroke: `1.25px ${BW.clay300}` }}>{c.num}</div>
          <div key={`t${c.num}`} className="ab-pin-swap" style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(32px, 3.4vw, 50px)", lineHeight: 1.04, letterSpacing: "-0.025em", color: BW.chalk50, marginTop: 22, maxWidth: "14ch" }}>{c.title}</div>
        </div>
      </div>
      {/* right: the notes scroll past */}
      <ol style={{ listStyle: "none", margin: 0, padding: "clamp(28px, 3vw, 44px) 0 0" }}>
        {codes.map((r, i) => {
          const on = i === cur;
          return (
            <li key={r.num} ref={(el) => { refs.current[i] = el; }} className="ab-pin-note"
              style={{ padding: "clamp(22px, 2.6vw, 34px) 24px clamp(22px, 2.6vw, 34px) 24px", borderBottom: `0.75px solid rgba(244,236,218,0.14)`, background: on ? "rgba(244,236,218,0.07)" : "transparent", boxShadow: on ? `inset 3px 0 0 ${BW.clay300}` : `inset 1px 0 0 rgba(244,236,218,0.14)` }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 8 }}>
                <span style={{ fontFamily: BW.ffM, fontSize: 10.5, letterSpacing: "0.2em", color: on ? BW.clay300 : "rgba(244,236,218,0.5)", fontWeight: 700, transition: "color 300ms ease" }}>{r.num}</span>
                <h3 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(19px, 1.6vw, 22px)", lineHeight: 1.15, margin: 0, color: on ? BW.chalk50 : "rgba(244,236,218,0.74)", transition: "color 300ms ease" }}>{r.title}</h3>
              </div>
              <p style={{ fontFamily: BW.ffSerif, fontSize: "clamp(16px, 1.3vw, 18px)", lineHeight: 1.6, margin: 0, color: on ? BW.chalk : "rgba(244,236,218,0.74)", transition: "color 300ms ease" }}>{r.body}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* The codes — numbered principles list */
function AboutCodes({ codes }) {
  const isMobile = useMediaQuery("(max-width: 900px)");
  return (
    <section style={{ background: BW.ink, color: BW.chalk50, padding: "clamp(56px, 7vw, 112px) clamp(20px, 5vw, 64px)", borderBottom: `0.75px solid ${BW.ink}` , isolation: "isolate", position: "relative" }}>
      {/* Subtle diagonal texture, matching the Lab and Capabilities sections */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: -1, background: "repeating-linear-gradient(45deg, rgba(244,236,218,0.035) 0 1.5px, transparent 1.5px 6px)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1240, margin: AB_ALIGN }}>
        <Reveal kind="rise" style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingBottom: 14, borderBottom: `0.75px solid ${BW.ruleD}`, marginBottom: "clamp(36px, 4vw, 56px)", flexWrap: "wrap", gap: 12 }}>
          <Eyebrow color={BW.clay300} light>The codes we work by</Eyebrow>
          <span style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.24em", textTransform: "uppercase", color: "rgba(244,236,218,0.74)", fontWeight: 700 }}>{codes.length} principles · revised yearly</span>
        </Reveal>
        <Reveal kind="rise" delay={120} as="h2" style={{ fontFamily: BW.ffD, fontWeight: 400, fontStyle: "normal", fontSize: "clamp(36px, 5.5vw, 72px)", lineHeight: 0.98, letterSpacing: "-0.015em", margin: "0 0 clamp(36px, 4vw, 56px)", color: BW.chalk50, maxWidth: "20ch" }}>
          Rules of the <span style={{ color: BW.clay300 }}>Boondock Bench.</span>
        </Reveal>
        {isMobile ? (
          <ol style={{ listStyle: "none", padding: 0, margin: 0, borderTop: `0.75px solid ${BW.ruleD}` }}>
            {codes.map((c) => (
              <li key={c.num} style={{ padding: "22px 0", borderBottom: `0.75px solid rgba(244,236,218,0.14)` }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                  <span style={{ fontFamily: BW.ffD, fontSize: 34, lineHeight: 0.9, color: BW.clay300, letterSpacing: "-0.03em" }}>{c.num}</span>
                  <h3 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: 24, lineHeight: 1.1, letterSpacing: "-0.015em", margin: 0, color: BW.chalk50 }}>{c.title}</h3>
                </div>
                <p style={{ fontFamily: BW.ffSerif, fontSize: 16, lineHeight: 1.55, margin: "10px 0 0", color: "rgba(244,236,218,0.74)" }}>{c.body}</p>
              </li>
            ))}
          </ol>
        ) : (
          <AboutRulesPinned codes={codes} />
        )}
      </div>
    </section>
  );
}

/* How the bureau is built — three editorial panels */
function AboutBuild({ panels }) {
  const isMobile = useMediaQuery("(max-width: 900px)");
  return (
    <section style={{ background: BW.ink, color: BW.chalk50, padding: "clamp(56px, 7vw, 112px) clamp(20px, 5vw, 64px)", borderBottom: `0.75px solid ${BW.ink}` }}>
      <div style={{ maxWidth: 1240, margin: AB_ALIGN }}>
        <Reveal kind="rise" style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingBottom: 14, borderBottom: `0.75px solid ${BW.ruleD}`, marginBottom: "clamp(36px, 4vw, 56px)", flexWrap: "wrap", gap: 12 }}>
          <Eyebrow color={BW.brass} light>How the bureau is built</Eyebrow>
          <span style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.24em", textTransform: "uppercase", color: BW.chalk3, fontWeight: 700 }}>The structural argument</span>
        </Reveal>
        <Reveal kind="rise" delay={120} as="h2" style={{ fontFamily: BW.ffD, fontWeight: 400, fontStyle: "normal", fontSize: "clamp(36px, 5.5vw, 72px)", lineHeight: 0.98, letterSpacing: "-0.015em", margin: "0 0 clamp(40px, 5vw, 64px)", color: BW.chalk50, maxWidth: "22ch" }}>
          The shape of the team is the value of the team.
        </Reveal>
        <Reveal kind="cascade" stagger={160} delay={280} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 0, borderTop: `0.75px solid ${BW.ruleD}`, borderLeft: `0.75px solid ${BW.ruleD}` }}>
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
        </Reveal>
      </div>
    </section>
  );
}

/* Leadership — a single founder profile with portrait */
function AboutLeader({ lead }) {
  const isMobile = useMediaQuery("(max-width: 900px)");
  /* The portrait (clip-path wipe) and the masked name start fully clipped,
     so their own observers never see them intersect below the fold. Watch
     the unclipped grid instead and switch every reveal inside it on. */
  const gridRef = React.useRef(null);
  React.useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const fire = () => el.querySelectorAll("[data-rv]").forEach((n) => n.classList.add("on"));
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { fire(); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section style={{ background: BW.chalk, color: BW.ink, padding: "clamp(56px, 7vw, 112px) clamp(20px, 5vw, 64px)", borderBottom: `0.75px solid ${BW.ink}`, isolation: "isolate", position: "relative", overflow: "clip" }}>
      <style>{`
        .ab-lead-photo img { transition: transform 1200ms cubic-bezier(.2,.7,.2,1); }
        .ab-lead-photo:hover img { transform: scale(1.04); }
        .ab-lead-link { color: ${BW.inkH}; text-decoration: none; border-bottom: 1px solid ${BW.ruleL}; padding-bottom: 3px; transition: border-color 200ms, color 200ms; }
        .ab-lead-link:hover { color: ${BW.clay}; border-color: ${BW.clay}; }
        .ab-lead-link .arr { display: inline-block; transition: transform 200ms; }
        .ab-lead-link:hover .arr { transform: translateX(4px); }
      `}</style>
      {/* Subtle diagonal texture, matching the Lab and Capabilities sections */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: -1, background: "repeating-linear-gradient(45deg, rgba(20,16,12,0.04) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "multiply", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1240, margin: AB_ALIGN }}>
        <Reveal kind="rise" style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingBottom: 14, borderBottom: `0.75px solid ${BW.ink}`, marginBottom: "clamp(36px, 4vw, 56px)", flexWrap: "wrap", gap: 12 }}>
          <Eyebrow color={BW.clay}>Leadership</Eyebrow>
        </Reveal>

        <div ref={gridRef} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 5fr) minmax(0, 7fr)", gap: isMobile ? 40 : "clamp(48px, 6vw, 96px)", alignItems: "center" }}>
          {/* Portrait */}
          <div style={{ position: "relative", maxWidth: isMobile ? 420 : 500, width: "100%", paddingRight: 18, paddingBottom: 18 }}>
            <Reveal kind="fadeIn" delay={500} aria-hidden="true" style={{ position: "absolute", top: 18, left: 18, right: 0, bottom: 0, background: BW.clay, opacity: 0.9 }} />
            <Reveal kind="wipeUp" delay={120} className="ab-lead-photo" style={{ position: "relative", overflow: "hidden", aspectRatio: "896 / 1088", background: BW.chalk2, boxShadow: "0 1px 2px rgba(20,16,12,0.12), 0 18px 40px -24px rgba(20,16,12,0.45)" }}>
              <Parallax amount={-50} style={{ position: "absolute", inset: "-6% 0" }}>
                <img src={lead.photo} alt={lead.photoAlt} loading="lazy" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 20%" }} />
              </Parallax>
              <span style={{ position: "absolute", left: 14, bottom: 14, background: "rgba(251,247,238,0.92)", color: BW.ink, fontFamily: BW.ffM, fontSize: 9.5, letterSpacing: "0.22em", textTransform: "uppercase", fontWeight: 700, padding: "7px 10px" }}>Boondock Walker · Cleveland, OH</span>
            </Reveal>
          </div>

          {/* Profile */}
          <div>
            <Reveal kind="rise" delay={200} style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.24em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 14 }}>{lead.role}</Reveal>
            <h2 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(48px, 6.4vw, 92px)", lineHeight: 0.95, letterSpacing: "-0.02em", margin: "0 0 clamp(24px, 3vw, 36px)", color: BW.inkH }}>
              <MaskWords text={lead.name} stagger={90} />
            </h2>
            {lead.roles && (
              <Reveal kind="rise" delay={300} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 12px", margin: "calc(-1 * clamp(10px, 1.5vw, 18px)) 0 clamp(24px, 3vw, 32px)", fontFamily: BW.ffD, fontStyle: "italic", fontSize: "clamp(18px, 1.6vw, 22px)", color: BW.ink2 }}>
                {lead.roles.map((r, i) => (
                  <React.Fragment key={r}>
                    {i > 0 && <span aria-hidden="true" style={{ width: 4, height: 4, borderRadius: "50%", background: BW.clay, display: "inline-block" }} />}
                    <span>{r}</span>
                  </React.Fragment>
                ))}
              </Reveal>
            )}
            <Reveal kind="cascade" stagger={140} delay={360} style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: "56ch" }}>
              {lead.bio.map((para, i) => (
                <p key={i} style={{ fontFamily: BW.ffSerif, fontSize: i === 0 ? "clamp(18px, 1.5vw, 21px)" : 17, lineHeight: 1.55, margin: 0, color: i === 0 ? BW.inkH : BW.ink2 }}>{para}</p>
              ))}
            </Reveal>

            <Reveal kind="cascade" stagger={110} delay={520} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "auto auto 1fr", gap: 0, marginTop: "clamp(32px, 4vw, 48px)", borderTop: `0.75px solid ${BW.ink}` }}>
              {lead.facts.map((f, i) => (
                <div key={f.label} style={{ padding: isMobile ? "18px 16px 4px 0" : (i < lead.facts.length - 1 ? "20px 36px 4px 0" : "20px 0 4px 0"), marginRight: !isMobile && i < lead.facts.length - 1 ? 36 : 0, borderRight: !isMobile && i < lead.facts.length - 1 ? `0.75px solid ${BW.ruleL}` : "none", gridColumn: isMobile && f.pills ? "1 / -1" : "auto" }}>
                  {f.pills ? (
                    <div style={{ minHeight: 46, display: "flex", alignItems: "flex-end", flexWrap: "wrap", gap: 8 }}>
                      {f.pills.map(([t, c]) => (
                        <span key={t} style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, color: c, border: `1px solid ${c}`, borderRadius: 999, padding: "6px 12px 5px" }}>{t}</span>
                      ))}
                    </div>
                  ) : (
                    <div style={{ fontFamily: BW.ffD, fontSize: "clamp(36px, 3.4vw, 48px)", lineHeight: 0.95, letterSpacing: "-0.02em", color: BW.inkH, minHeight: isMobile ? 0 : 46, display: "flex", alignItems: "flex-end" }}>
                      {f.plain ? f.value : <CountUp to={f.value} suffix={f.suffix} duration={1400} />}
                    </div>
                  )}
                  <div style={{ marginTop: 8, fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.ink3, fontWeight: 700 }}>{f.label}</div>
                </div>
              ))}
            </Reveal>

            <Reveal kind="rise" delay={700} style={{ display: "flex", flexWrap: "wrap", gap: "14px 32px", marginTop: "clamp(28px, 3vw, 40px)", fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 700 }}>
              <a className="ab-lead-link" href="field-notes.html">Read his Field Notes <span className="arr">→</span></a>
              <a className="ab-lead-link" href="mailto:hello@boondockwalker.com">hello@boondockwalker.com <span className="arr">→</span></a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Shelf + ledger — split rail */
function AboutShelfLedger({ shelf, ledger }) {
  const isMobile = useMediaQuery("(max-width: 900px)");
  return (
    <section style={{ background: BW.chalk50, color: BW.ink, padding: "clamp(56px, 7vw, 112px) clamp(20px, 5vw, 64px)", borderBottom: `0.75px solid ${BW.ink}` , isolation: "isolate", position: "relative" }}>
      {/* Subtle diagonal texture, matching the Lab and Capabilities sections */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: -1, background: "repeating-linear-gradient(45deg, rgba(20,16,12,0.04) 0 1.5px, transparent 1.5px 6px)", mixBlendMode: "multiply", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1240, margin: AB_ALIGN, display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.5fr 1fr", gap: "clamp(36px, 4vw, 64px)" }}>
        {/* Shelf */}
        <div>
          <Reveal kind="rise" style={{ paddingBottom: 14, borderBottom: `0.75px solid ${BW.ink}`, marginBottom: 32 }}>
            <Eyebrow color={BW.sky}>The shelf</Eyebrow>
          </Reveal>
          <Reveal kind="rise" delay={120} as="h2" style={{ fontFamily: BW.ffD, fontWeight: 400, fontStyle: "normal", fontSize: "clamp(32px, 4.5vw, 56px)", lineHeight: 0.98, letterSpacing: "-0.015em", margin: "0 0 36px", color: BW.inkH, maxWidth: "20ch" }}>
            What we learn from.
          </Reveal>
          <Reveal kind="cascade" stagger={60} delay={240} as="ol" style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", borderTop: `0.75px solid ${BW.ruleL}` }}>
            {shelf.map((b, i) => (
              <li key={b.title} style={{ display: "grid", gridTemplateColumns: "18px 32px 1fr", gap: 14, padding: "18px 0", borderBottom: `0.75px solid ${BW.ruleL}`, alignItems: "start" }}>
                <span aria-hidden="true" title={b.title} style={{ display: "inline-block", width: 10, height: b.spineH || 50, background: b.spine || BW.ink, borderRadius: 1.5, marginTop: 2, boxShadow: `inset -1px 0 0 rgba(0,0,0,0.22), inset 1px 0 0 rgba(255,255,255,0.08), 0 1px 1.5px rgba(20,16,12,0.18)` }} />
                <span style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.18em", color: BW.sky, fontWeight: 700, paddingTop: 4 }}>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 16, marginBottom: 4, flexWrap: "wrap" }}>
                    {b.href ? (
                      <a href={b.href} target="_blank" rel="noopener noreferrer" style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 22, lineHeight: 1.1, color: BW.inkH, textDecoration: "none", borderBottom: `1px solid ${BW.ruleL}` }}>{b.title}</a>
                    ) : (
                      <span style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 22, lineHeight: 1.1, color: BW.inkH }}>{b.title}</span>
                    )}
                    <span style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: BW.ink3, fontWeight: 600 }}>— {b.author}</span>
                  </div>
                  <div style={{ fontFamily: BW.ffSerif, fontStyle: "italic", fontSize: 14, lineHeight: 1.55, color: BW.ink2 }}>{b.why}</div>
                </div>
              </li>
            ))}
          </Reveal>
        </div>

        {/* Ledger */}
        <Reveal kind="rise" delay={180} as="aside" style={{ alignSelf: "start", border: `0.75px solid ${BW.ink}`, background: BW.ink, color: BW.chalk50, padding: "32px 28px", display: "flex", flexDirection: "column", gap: 20, position: isMobile ? "static" : "sticky", top: 32 }}>
          <Eyebrow color={BW.brass} light>Tenure ledger</Eyebrow>
          <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: BW.chalk3, fontWeight: 600 }}>Open ledger · revised quarterly</div>
          <Reveal kind="cascade" stagger={90} delay={120} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, borderTop: `0.75px solid ${BW.ruleD}`, borderLeft: `0.75px solid ${BW.ruleD}`, marginTop: 8 }}>
            {ledger.map((row) => (
              <div key={row.label} style={{ padding: "20px 16px", borderRight: `0.75px solid ${BW.ruleD}`, borderBottom: `0.75px solid ${BW.ruleD}`, display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                  <span style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: 40, lineHeight: 0.9, color: BW.brass, letterSpacing: "-0.02em" }}>
                    <AnimatedLedger value={row.value} />
                  </span>
                  <span style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: BW.chalk3, fontWeight: 700 }}>{row.unit}</span>
                </div>
                <span style={{ fontFamily: BW.ffM, fontSize: 9.5, letterSpacing: "0.2em", textTransform: "uppercase", color: BW.chalk2, fontWeight: 600 }}>{row.label}</span>
              </div>
            ))}
          </Reveal>
        </Reveal>
      </div>
    </section>
  );
}

/* AnimatedLedger — parse the ledger's value string ("11", "3×", "48")
   into prefix / number / suffix and count up when it scrolls in. Falls
   back to the raw value when the number isn't parseable. */
function AnimatedLedger({ value }) {
  const m = String(value).match(/^([^\d\-.]*)(-?[\d.,]+)(.*)$/);
  if (!m) return <>{value}</>;
  const prefix = m[1] || "";
  const num = parseFloat(m[2].replace(/,/g, ""));
  const suffix = m[3] || "";
  if (!isFinite(num)) return <>{value}</>;
  const decimals = (m[2].split(".")[1] || "").length;
  return <CountUp to={num} prefix={prefix} suffix={suffix} decimals={decimals} duration={1600} />;
}

/* Engagement CTA + soft hiring list */
function AboutCTA() {
  const isMobile = useMediaQuery("(max-width: 900px)");
  const [email, setEmail] = React.useState("");
  const [done, setDone] = React.useState(false);
  return (
    <section style={{ background: BW.clay, color: BW.chalk50, padding: "clamp(64px, 8vw, 128px) clamp(20px, 5vw, 64px)", borderBottom: `0.75px solid ${BW.ink}`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(20,16,12,0.06) 0 1.5px, transparent 1.5px 6px)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1240, margin: AB_ALIGN, position: "relative", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.5fr 1fr", gap: "clamp(36px, 4vw, 64px)", alignItems: "end" }}>
        <div>
          <Reveal kind="rise"><Eyebrow color={BW.chalk50} light>Engagement</Eyebrow></Reveal>
          <Reveal kind="rise" delay={120} as="h2" style={{ fontFamily: BW.ffD, fontWeight: 400, fontStyle: "normal", fontSize: "clamp(40px, 7vw, 96px)", lineHeight: 0.98, letterSpacing: "-0.02em", margin: "24px 0 clamp(20px, 3vw, 32px)", color: BW.chalk50, maxWidth: "16ch" }}>
            We don't take projects. We take engagements.
          </Reveal>
          <Reveal kind="rise" delay={260} as="p" style={{ fontFamily: BW.ffSerif, fontSize: "clamp(17px, 1.8vw, 21px)", lineHeight: 1.5, margin: "0 0 32px", color: BW.chalk2, maxWidth: "52ch" }}>
            The bureau works at the full-engagement level — multi-quarter, embedded, with the principals on every call. If you're looking for a one-off deck, you're looking for someone else. If you're looking for the senior team that holds the brand for the next eighteen months, open the conversation.
          </Reveal>
          <Reveal kind="rise" delay={380} style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a href="index.html#contact" style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 600, padding: "13px 22px", borderRadius: 999, cursor: "pointer", border: "1.5px solid transparent", textDecoration: "none", background: BW.ink, color: BW.chalk50 }}>Open the conversation →</a>
            <a href="work.html" style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 600, padding: "13px 22px", borderRadius: 999, cursor: "pointer", border: `1.5px solid rgba(244,236,218,0.4)`, textDecoration: "none", background: "transparent", color: BW.chalk50 }}>See recent engagements</a>
          </Reveal>
        </div>

        {/* Soft hiring list */}
        <Reveal kind="rise" delay={240} as="aside" style={{ border: `0.75px solid ${BW.chalk50}`, background: "rgba(20,16,12,0.18)", padding: "26px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Placeholder color — default is browser-dark which disappears
             into the clay background. Override to a soft chalk tone. */}
          <style>{`
            .bdw-bench-input::placeholder { color: rgba(244,236,218,0.55); opacity: 1; }
            .bdw-bench-input::-webkit-input-placeholder { color: rgba(244,236,218,0.55); }
            .bdw-bench-input::-moz-placeholder { color: rgba(244,236,218,0.55); opacity: 1; }
          `}</style>
          <Eyebrow color={BW.chalk50} light end="No openings · we keep a list">Bench list</Eyebrow>
          <h3 style={{ fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: 26, lineHeight: 1.05, letterSpacing: "-0.02em", margin: 0, color: BW.chalk50 }}>Want a seat on the bench?</h3>
          <p style={{ fontFamily: BW.ffSerif, fontSize: 14.5, lineHeight: 1.55, margin: 0, color: BW.chalk2 }}>We don't post openings. We keep a list of senior operators we want to call when the right engagement lands. Drop a line and a link to your work — if it fits, we'll reach out.</p>
          {!done ? (
            <form onSubmit={(e) => { e.preventDefault(); if (email) setDone(true); }} style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 4 }}>
              <input className="bdw-bench-input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@operator.co" style={{ padding: "12px 14px", borderRadius: 0, border: `0.75px solid rgba(244,236,218,0.5)`, background: "transparent", color: BW.chalk50, fontFamily: BW.ffG, fontSize: 14, outline: "none" }} />
              <button type="submit" style={{ padding: "12px 16px", background: BW.ink, color: BW.chalk50, border: "none", borderRadius: 0, fontFamily: BW.ffG, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", fontWeight: 700, cursor: "pointer" }}>On the list →</button>
            </form>
          ) : (
            <div style={{ padding: "12px 14px", border: `0.75px dashed ${BW.chalk50}`, color: BW.chalk50, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700 }}>✓ On the list. We reach out when the work fits.</div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

window.AboutHero = AboutHero;
window.AboutCodes = AboutCodes;
window.AboutBuild = AboutBuild;
window.AboutLeader = AboutLeader;
window.AboutBackstoryTeaser = AboutBackstoryTeaser;
window.AboutShelfLedger = AboutShelfLedger;
window.AboutCTA = AboutCTA;
