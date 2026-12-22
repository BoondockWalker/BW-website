/* global React, BW */
/* Vesper — teaser page on the Boondock Walker site. Announces Vesper and
   collects emails for a one-time "Vesper is open" note (§05, #notify).
   Every Vesper link on the site points here rather than to vesper.build. */

/* ────────────────────────────────────────────────────────────────────
   ⚠  CONFIG — the launch list goes to a HubSpot form in the Boondock
   Walker portal. Create the form in HubSpot (Marketing → Forms, one
   Email field), then paste its form ID (a GUID such as
   1a2b3c4d-…) below. Until it's set, the form opens a ready-to-send
   email to hello@boondockwalker.com instead, so nobody's sign-up is lost.
   ──────────────────────────────────────────────────────────────────── */
const HUBSPOT_PORTAL_ID = "48298464";
const HUBSPOT_VESPER_FORM_ID = "2f25d5bf-4607-45a2-a58e-f86e2f657dcf"; // "Vesper launch list" form

function VesperNotifyForm() {
  const [state, setState] = React.useState("idle"); // idle | submitting | done | mailto | error
  const [error, setError] = React.useState(null);
  const isNarrow = useMediaQuery("(max-width: 560px)");

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    const form = e.target;
    const email = form.elements.email.value.trim();
    if (form.elements._gotcha.value) { setState("done"); return; } // bot: pretend it worked, send nothing
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("That email doesn't look quite right. Mind checking it?");
      return;
    }
    if (!HUBSPOT_VESPER_FORM_ID) {
      const subject = encodeURIComponent("Notify me when Vesper opens");
      const body = encodeURIComponent(`Please add ${email} to the Vesper launch list.`);
      window.location.href = `mailto:hello@boondockwalker.com?subject=${subject}&body=${body}`;
      setState("mailto");
      return;
    }
    setState("submitting");
    try {
      // HubSpot Forms submission API (no key needed; the form ID is public).
      const res = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${HUBSPOT_VESPER_FORM_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          fields: [{ objectTypeId: "0-1", name: "email", value: email }],
          context: { pageUri: window.location.href, pageName: document.title },
        }),
      });
      if (res.ok) { setState("done"); form.reset(); }
      else { setError("Something went wrong on our end. You can also email hello@boondockwalker.com and we'll add you."); setState("error"); }
    } catch (err) {
      setError("Couldn't send. Check your connection, or email hello@boondockwalker.com and we'll add you.");
      setState("error");
    }
  }

  const note = { fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(251,247,238,0.6)", fontWeight: 600 };

  if (state === "done" || state === "mailto") {
    return (
      <div role="status" style={{ border: `1.5px solid ${BW.brass}`, padding: "22px 26px", maxWidth: 620 }}>
        <div style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: "clamp(22px, 2.6vw, 28px)", lineHeight: 1.2, color: BW.chalk50 }}>
          {state === "done" ? "You're on the list." : "Almost there."}
        </div>
        <p style={{ fontFamily: BW.ffSerif, fontSize: 17, lineHeight: 1.55, margin: "8px 0 0", color: "rgba(251,247,238,0.85)" }}>
          {state === "done"
            ? "We'll let you know the moment Vesper opens."
            : "Your email app should have opened with a note ready to send. Hit send and we'll add you to the list."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate style={{ maxWidth: 620 }}>
      {/* Honeypot: bots fill hidden fields, people don't see them. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
      <label htmlFor="vesper-notify-email" style={{ ...note, display: "block", marginBottom: 10 }}>Your email</label>
      <div style={{ display: "flex", flexDirection: isNarrow ? "column" : "row", gap: 10 }}>
        <style>{`.bdw-vesper-email::placeholder { color: rgba(251,247,238,0.62); }`}</style>
        <input id="vesper-notify-email" className="bdw-vesper-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com"
          style={{ flex: 1, minWidth: 0, background: "rgba(251,247,238,0.12)", border: `1.5px solid rgba(251,247,238,0.55)`, borderRadius: 4, padding: "15px 16px", fontFamily: BW.ffG, fontSize: 16, color: BW.chalk50, outline: "none" }} />
        <button type="submit" disabled={state === "submitting"}
          style={{ background: BW.brass, color: BW.ink, border: 0, padding: "16px 26px", borderRadius: 4, fontFamily: BW.ffG, fontSize: 13, letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" }}>
          {state === "submitting" ? "Adding you…" : "Notify me →"}
        </button>
      </div>
      {error && <p role="alert" style={{ fontFamily: BW.ffSerif, fontSize: 15, lineHeight: 1.5, color: BW.clay300, margin: "12px 0 0" }}>{error}</p>}
    </form>
  );
}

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
function NightSky({ meteors: showMeteors = true } = {}) {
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
      {showMeteors && meteors.map(([top, left, every, delay], i) => (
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
const VS_ALIGN = "0 auto 0 max(0px, calc((100% - 1200px) / 2))";

/* §02 — GUIDE, walked through step by step. A bar runs across the top of
   the band and a light settles on each step in turn (letter fills and
   lifts, column brightens). Hovering or tapping a step takes over; the
   walk resumes a few seconds after you leave. */
const VS_GUIDE = [
  { letter: "G", k: "Gather",     v: "Discovery — your business, your market, your audience, and the story only you can tell." },
  { letter: "U", k: "Understand", v: "Finding the patterns, tensions, and truths that become your strategic raw material." },
  { letter: "I", k: "Identify",   v: "Pinpointing the core — your values, purpose, positioning, and personality." },
  { letter: "D", k: "Design",     v: "Designing the external expression of your foundation — voice, message, brand promise." },
  { letter: "E", k: "Execute",    v: "Everything comes together in your living brand foundation, ready from day one." },
];
function VsGuideBand({ isMobile }) {
  const ref = React.useRef(null);
  const [cur, setCur] = React.useState(0);
  const [held, setHeld] = React.useState(false);
  const [seen, setSeen] = React.useState(false);
  const still = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  React.useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }), { threshold: 0.35 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  React.useEffect(() => {
    if (still || held || !seen) return undefined;
    const t = setTimeout(() => setCur((x) => (x + 1) % VS_GUIDE.length), 2600);
    return () => clearTimeout(t);
  }, [cur, held, seen, still]);
  const leaveTimer = React.useRef(0);
  const take = (i) => { clearTimeout(leaveTimer.current); setHeld(true); setCur(i); };
  const release = () => { clearTimeout(leaveTimer.current); leaveTimer.current = setTimeout(() => setHeld(false), 3000); };
  return (
    <div ref={ref} onMouseLeave={release} style={{ border: `1.5px solid ${BW.ink}`, background: BW.chalk, position: "relative" }}>
      <style>{`
        .vs-step { transition: background-color 500ms ease; cursor: pointer; }
        .vs-step .vs-letter { display: inline-block; color: ${BW.sky}; opacity: 0.68; transform: translateY(0); transition: opacity 450ms ease, transform 500ms cubic-bezier(.2,.9,.3,1.25); }
        .vs-step.on { background-color: #FBF7EE; }
        .vs-step.on .vs-letter { opacity: 1; transform: translateY(-4px) scale(1.08); }
        .vs-step .vs-v { transition: color 400ms ease; }
        .vs-step.on .vs-v { color: ${BW.ink}; }
        .vs-drop { opacity: 0; transform: translateY(-26px); }
        .vs-seen .vs-drop { animation: vsDrop 620ms cubic-bezier(.2,1.25,.4,1) both; }
        @keyframes vsDrop { from { opacity: 0; transform: translateY(-26px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) {
          .vs-step, .vs-step .vs-letter { transition: none; }
          .vs-drop, .vs-seen .vs-drop { opacity: 1; transform: none; animation: none; }
        }
      `}</style>
      <div style={{ padding: "14px 22px", borderBottom: `1px solid ${BW.ruleL}`, fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.sky, fontWeight: 700, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <span>The GUIDE framework</span>
        <span style={{ color: "rgba(20,16,12,0.55)", fontWeight: 600 }}>Step {cur + 1} of 5 · {VS_GUIDE[cur].k}</span>
      </div>
      {/* the progress bar, filling step by step */}
      <div aria-hidden style={{ height: 3, background: BW.ruleL, position: "relative" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${((cur + 1) / VS_GUIDE.length) * 100}%`, background: BW.sky, transition: still ? "none" : "width 700ms cubic-bezier(.2,.8,.2,1)" }} />
      </div>
      <div className={seen ? "vs-seen" : ""} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(5, 1fr)" }}>
        {VS_GUIDE.map((p, i) => (
          <div key={p.letter} className={`vs-step${i === cur ? " on" : ""}`} onMouseEnter={() => take(i)} onClick={() => take(i)} onFocus={() => take(i)} tabIndex={0}
            style={{ padding: "22px 22px 26px", borderRight: !isMobile && i < 4 ? `1px solid ${BW.ruleL}` : "none", borderBottom: isMobile && i < 4 ? `1px solid ${BW.ruleL}` : "none", display: "flex", flexDirection: "column", gap: 10, outline: "none" }}>
            <div className="vs-drop" style={{ animationDelay: `${i * 140}ms` }}>
              <span className="vs-letter" style={{ fontFamily: BW.ffD, fontSize: 56, lineHeight: 0.9, fontWeight: 700, letterSpacing: "-0.035em" }}>{p.letter}</span>
            </div>
            <div style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 20, lineHeight: 1.15, color: BW.inkH, fontWeight: 400, letterSpacing: "-0.015em" }}>{p.k}</div>
            <div className="vs-v" style={{ fontFamily: BW.ffSerif, fontSize: 14, lineHeight: 1.5, color: BW.ink2 }}>{p.v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* §03 — The deliverable as a binder: the four sections are tabs on the
   left; the open one shows as a page on the right, its contents writing
   in line by line. It turns its own pages until you pick a tab. Phones
   get the four sections stacked as tinted cards. */
const VS_BUCKETS = [
  { n: "01", eyebrow: "Who you are",          title: "Internal Identity",    items: ["Vision", "Core Purpose", "Mission", "Core Brand Values", "Brand Personality"], c: BW.sky,   tint: "rgba(63,105,118,0.10)" },
  { n: "02", eyebrow: "What you communicate", title: "External Positioning", items: ["Brand Promise", "Value Proposition", "Position Statement"],                   c: BW.brass,  tint: "rgba(200,150,43,0.10)" },
  { n: "03", eyebrow: "How you show up",      title: "Identity Guidelines",  items: ["Color Palette", "Typography", "Image and Illustration Style", "Usage Guidelines"], c: BW.sky,    tint: "rgba(63,105,118,0.10)" },
  { n: "04", eyebrow: "Putting it to work",   title: "Messaging in Action",  items: ["Email templates", "Social Media Messaging", "Elevator Pitch Frameworks"],      c: BW.forest, tint: "rgba(46,70,38,0.08)" },
];
function VsBinder({ isMobile }) {
  const ref = React.useRef(null);
  const [cur, setCur] = React.useState(0);
  const [touched, setTouched] = React.useState(false);
  const [seen, setSeen] = React.useState(false);
  const still = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  React.useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }), { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  React.useEffect(() => {
    if (still || touched || !seen || isMobile) return undefined;
    const t = setTimeout(() => setCur((x) => (x + 1) % VS_BUCKETS.length), 4200);
    return () => clearTimeout(t);
  }, [cur, touched, seen, still, isMobile]);

  if (isMobile) {
    return (
      <Reveal kind="cascade" stagger={120} style={{ display: "grid", gap: 14 }}>
        {VS_BUCKETS.map((b) => (
          <div key={b.n} style={{ background: b.tint, borderTop: `3px solid ${b.c}`, borderRadius: "0 0 12px 12px", padding: "18px 18px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10 }}>
              <span style={{ fontFamily: BW.ffG, fontSize: 24, fontWeight: 700, color: b.c, lineHeight: 0.9 }}>{b.n}</span>
              <span style={{ fontFamily: BW.ffM, fontSize: 9.5, letterSpacing: "0.24em", textTransform: "uppercase", color: b.c, fontWeight: 700 }}>{b.eyebrow}</span>
            </div>
            <h3 style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: 24, lineHeight: 1.15, color: BW.inkH, margin: "10px 0 10px", letterSpacing: "-0.015em" }}>{b.title}</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {b.items.map((it) => <span key={it} style={{ fontFamily: BW.ffSerif, fontSize: 14.5, color: BW.ink, background: "rgba(255,255,255,0.65)", border: `1px solid ${BW.ruleL}`, borderRadius: 999, padding: "4px 11px" }}>{it}</span>)}
            </div>
          </div>
        ))}
      </Reveal>
    );
  }

  const b = VS_BUCKETS[cur];
  return (
    <Reveal kind="rise" delay={200}>
      <div ref={ref} style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.95fr) minmax(0, 1.35fr)", gap: 0, alignItems: "stretch" }}>
        <style>{`
          .vs-tab { all: unset; box-sizing: border-box; width: 100%; cursor: pointer; display: grid; grid-template-columns: 52px 1fr; gap: 0 14px; align-items: baseline; padding: 18px 20px 18px 18px; border-bottom: 1px solid ${BW.ruleL}; transition: background-color 300ms ease, box-shadow 300ms ease; }
          .vs-tab:hover { background-color: rgba(255,255,255,0.45); }
          .vs-tab:focus-visible { outline: 2px solid ${BW.brass}; outline-offset: -2px; }
          .vs-line { opacity: 0; transform: translateX(-10px); animation: vsLine 480ms cubic-bezier(.2,.8,.2,1) both; }
          @keyframes vsLine { to { opacity: 1; transform: none; } }
          .vs-page { animation: vsPage 520ms cubic-bezier(.2,.8,.2,1) both; }
          @keyframes vsPage { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
          @media (prefers-reduced-motion: reduce) { .vs-line, .vs-page { animation: none; opacity: 1; transform: none; } }
        `}</style>
        {/* the tabs */}
        <div role="tablist" aria-label="What's in the foundation" style={{ borderTop: `1px solid ${BW.ruleL}`, alignSelf: "start" }}>
          {VS_BUCKETS.map((t, i) => {
            const on = i === cur;
            return (
              <button key={t.n} role="tab" aria-selected={on} className="vs-tab" onClick={() => { setTouched(true); setCur(i); }} onMouseEnter={() => { setTouched(true); setCur(i); }}
                style={{ background: on ? "#FFFDF8" : undefined, boxShadow: on ? `inset 4px 0 0 ${t.c}` : "none" }}>
                <span style={{ fontFamily: BW.ffG, fontSize: 30, fontWeight: 700, color: t.c, letterSpacing: "-0.02em", lineHeight: 0.9, opacity: on ? 1 : 0.55, transition: "opacity 300ms ease" }}>{t.n}</span>
                <span>
                  <span style={{ display: "block", fontFamily: BW.ffD, fontStyle: "normal", fontSize: 22, lineHeight: 1.15, color: on ? BW.inkH : BW.ink2, letterSpacing: "-0.015em", transition: "color 300ms ease" }}>{t.title}</span>
                  <span style={{ display: "block", marginTop: 4, fontFamily: BW.ffM, fontSize: 9.5, letterSpacing: "0.26em", textTransform: "uppercase", color: t.c, fontWeight: 700 }}>{t.eyebrow}</span>
                </span>
              </button>
            );
          })}
          <div style={{ padding: "14px 18px 0", fontFamily: BW.ffM, fontSize: 9.5, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.ink3, fontWeight: 700 }}>
            {VS_BUCKETS.reduce((n, x) => n + x.items.length, 0)} pieces · one living foundation
          </div>
        </div>
        {/* the open page */}
        <div role="tabpanel" aria-label={b.title} style={{ position: "relative" }}>
          <div key={b.n} className="vs-page" style={{ height: "100%", boxSizing: "border-box", background: "#FFFDF8", borderTop: `4px solid ${b.c}`, boxShadow: "0 24px 48px -28px rgba(20,16,12,0.35), 0 0 0 1px rgba(20,16,12,0.08)", padding: "28px 34px 32px", position: "relative" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, marginBottom: 6 }}>
              <span style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.26em", textTransform: "uppercase", color: b.c, fontWeight: 700 }}>Section {b.n} · {b.eyebrow}</span>
              <span style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.ink3, fontWeight: 700 }}>{b.items.length} pieces</span>
            </div>
            <h3 style={{ fontFamily: BW.ffD, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(30px, 3vw, 40px)", lineHeight: 1.05, color: BW.inkH, margin: "0 0 18px", letterSpacing: "-0.02em" }}>{b.title}</h3>
            <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {b.items.map((it, k) => (
                <li key={it} className="vs-line" style={{ animationDelay: `${180 + k * 110}ms`, display: "grid", gridTemplateColumns: "36px 1fr", alignItems: "baseline", padding: "11px 0", borderBottom: `1px solid ${BW.ruleL}`, fontFamily: BW.ffSerif, fontSize: 18, lineHeight: 1.35, color: BW.inkH }}>
                  <span style={{ fontFamily: BW.ffM, fontSize: 10.5, letterSpacing: "0.12em", color: b.c, fontWeight: 700 }}>{b.n}.{k + 1}</span>
                  <span>{it}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function VesperPage() {
  const isMobile = useMediaQuery("(max-width: 900px)");
  const isNarrow = useMediaQuery("(max-width: 560px)");

  // The sections render after the browser has already tried to follow a link
  // like vesper.html#notify, so jump to the anchor once they exist.
  React.useEffect(() => {
    const id = decodeURIComponent((window.location.hash || "").slice(1));
    if (!id) return undefined;
    const t = setTimeout(() => { const el = document.getElementById(id); if (el) el.scrollIntoView({ block: "start" }); }, 120);
    return () => clearTimeout(t);
  }, []);

  const Foot = () => (
    <footer style={{ background: BW.ink, color: BW.chalk50, fontFamily: BW.ffG, padding: "44px clamp(20px, 5vw, 64px)" }}>
      <div style={{ maxWidth: 1240, margin: VS_ALIGN, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 32, alignItems: "start" }}>
        <div>
          <img src="assets/BW-lockup-color.svg?v=8" alt="Boondock Walker" style={{ height: 39, display: "block" }} />
          <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.chalk3, marginTop: 14 }}>Boondock Walker · est. 2007 · Cleveland</div>
        </div>
        <div style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: BW.chalk2, lineHeight: 2 }}>
          <a href="work.html" style={{ display: "block", color: BW.chalk2, textDecoration: "none" }}>Work</a>
          <a href="capabilities.html" style={{ display: "block", color: BW.chalk2, textDecoration: "none" }}>Capabilities</a>
          <a href="lab.html" style={{ display: "block", color: BW.chalk2, textDecoration: "none" }}>The Lab</a>
          <a href="field-notes.html" style={{ display: "block", color: BW.chalk2, textDecoration: "none" }}>Field Notes</a>
        </div>
        <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.chalk3, lineHeight: 1.8 }}>© 2026 Boondock Walker<br/>Vesper · A Boondock Walker release</div>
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
        <div style={{ maxWidth: 1328, margin: "0 auto", padding: "clamp(48px, 8vw, 96px) clamp(20px, 5vw, 64px) clamp(48px, 6vw, 80px)", position: "relative", zIndex: 2 }}>
          {/* Editorial nameplate */}
          <Reveal kind="fadeIn" style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: isMobile ? 24 : 40, alignItems: isMobile ? "flex-start" : "flex-end", justifyContent: "space-between", paddingBottom: 28, borderBottom: `1px solid rgba(251,247,238,0.28)` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <VesperMark size={isMobile ? 56 : 80} theme="dark" />
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.brass, fontWeight: 700 }}>A Boondock Walker release · 2026</div>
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
          <Reveal kind="rise" delay={140} as="h1" data-tight style={{ fontFamily: BW.ffD, fontWeight: 400, fontStyle: "normal", fontSize: "clamp(72px, 18vw, 220px)", lineHeight: 0.84, letterSpacing: "-0.02em", margin: "clamp(36px, 5vw, 56px) 0 clamp(28px, 4vw, 40px)", color: BW.chalk50 }}>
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
          <Reveal kind="rise" delay={120} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.2fr 1fr", gap: isMobile ? 28 : 64, alignItems: "start", marginBottom: 40 }}>
            <h2 style={{ fontFamily: BW.ffD, fontSize: "clamp(40px, 7vw, 72px)", fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 0.98, margin: 0, color: BW.inkH }}>
              Built on a proven framework. <span style={{ color: BW.sky }}>The GUIDE methodology.</span>
            </h2>
            <p style={{ fontFamily: BW.ffSerif, fontSize: 17, lineHeight: 1.6, color: BW.ink2, margin: 0, maxWidth: "44ch" }}>
              Vesper isn't just AI. It's AI guided by a framework Boondock Walker brand strategists have used for years. Five steps, applied in order, that take you from a blank page to a complete brand foundation.
            </p>
          </Reveal>

          {/* GUIDE — five steps, walked through one at a time */}
          <VsGuideBand isMobile={isMobile} />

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
          <Reveal kind="rise" delay={120} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.2fr 1fr", gap: isMobile ? 28 : 64, alignItems: "start", marginBottom: 40 }}>
            <h2 style={{ fontFamily: BW.ffD, fontSize: "clamp(40px, 7vw, 72px)", fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 0.98, margin: 0, color: BW.inkH }}>
              Not a document.<br/><em style={{ color: BW.sky, fontStyle: "normal", fontWeight: 400 }}>A living foundation.</em>
            </h2>
            <p style={{ fontFamily: BW.ffSerif, fontSize: 17, lineHeight: 1.6, color: BW.ink2, margin: 0, maxWidth: "44ch" }}>
              Everything your brand needs to operate with clarity — in one place, always current, built to grow with you.
            </p>
          </Reveal>

          {/* The foundation as a binder: four tabbed sections, one open at a time */}
          <VsBinder isMobile={isMobile} />
        </div>
      </section>

      {/* Pullquote band — the thesis, under the same night sky as the hero */}
      <section style={{ background: "radial-gradient(ellipse at 60% 0%, #233a52 0%, #1C2B3A 45%, #121c27 100%)", color: BW.chalk50, padding: "clamp(56px, 8vw, 96px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, position: "relative", overflow: "hidden" }}>
        <NightSky meteors={false} />
        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 2, textAlign: "center" }}>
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
          <Reveal kind="rise" delay={120} as="h2" style={{ fontFamily: BW.ffD, fontSize: "clamp(40px, 7vw, 72px)", fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 0.98, margin: "0 0 48px", color: BW.inkH, maxWidth: "26ch" }}>
            A rock-solid foundation.<br/><span style={{ color: BW.sky }}>Built for founders.</span>
          </Reveal>

          <Reveal kind="cascade" stagger={160} delay={280} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", border: `1.5px solid ${BW.ink}`, background: BW.chalk }}>
            {[
              {
                eyebrow: "Early-stage founders",
                head: "You know your business. You haven't defined your brand.",
                body: "You know your product and your market — but when someone asks what your brand stands for, you're still working it out. Vesper gives you the foundation before you build everything else, so every decision from here has something to stand on.",
                c: BW.sky,
              },
              {
                eyebrow: "Established small businesses",
                head: "You've grown. But growth without a foundation creates drift.",
                body: "You've grown organically, but inconsistent messaging and unclear positioning are holding you back. Vesper defines the foundation you've been operating without — and gives your next chapter something solid to build from.",
                c: BW.sky,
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

      {/* §05 — Launch list · the "notify me" form every Vesper link points to.
          Slate blue (sky), the colour of the page's headline accents, with a
          gentle radial glow rising from the bottom (deeper behind the
          headline, lighter low down like the last light on the horizon) and
          the same star field (no falling stars). */}
      <section id="notify" style={{ scrollMarginTop: 90, background: "radial-gradient(ellipse at 60% 100%, #4E7F8D 0%, #3F6976 48%, #31545F 100%)", color: BW.chalk50, padding: "clamp(64px, 9vw, 120px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, position: "relative", overflow: "hidden" }}>
        <NightSky meteors={false} />
        <div style={{ maxWidth: 1240, margin: VS_ALIGN, position: "relative", zIndex: 2 }}>

          <Reveal kind="rise" delay={120} as="h2" style={{ fontFamily: BW.ffD, fontSize: "clamp(44px, 8vw, 88px)", fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 0.96, margin: "0 0 28px", color: BW.chalk50, maxWidth: "22ch" }}>
            Be among the first to <em style={{ color: BW.brass, fontStyle: "normal", fontWeight: 400 }}>use Vesper.</em>
          </Reveal>
          <Reveal kind="rise" delay={260} as="p" style={{ fontFamily: BW.ffSerif, fontSize: "clamp(17px, 2vw, 21px)", lineHeight: 1.55, margin: "0 0 36px", color: "rgba(251,247,238,0.85)", maxWidth: "56ch" }}>
            Vesper isn't open yet. Register for early notification below, and we'll let you know the moment it is.
          </Reveal>

          <Reveal kind="rise" delay={400}>
            <VesperNotifyForm />
          </Reveal>
        </div>
      </section>

      {/* §06 — Learn more · Field Note recirc */}
      <section style={{ background: BW.chalk, color: BW.ink, padding: "clamp(56px, 8vw, 100px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}` }}>
        <div style={{ maxWidth: 760, margin: VS_ALIGN }}>
          <Reveal kind="rise" delay={120}>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.ink2, fontWeight: 700 }}>From the Field Notes</div>
              <a href="note.html?slug=introducing-vesper" style={{ display: "block", padding: "16px 0", borderTop: `1px solid ${BW.ruleL}`, borderBottom: `1px solid ${BW.ruleL}`, textDecoration: "none", color: BW.ink }}>
                <div style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.brass, fontWeight: 700, marginBottom: 6 }}>№ 22 · Lab</div>
                <div style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 20, lineHeight: 1.18, color: BW.inkH }}>Introducing Vesper. An AI-guided brand foundation builder for founders and small businesses.</div>
                <div style={{ marginTop: 8, fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(20,16,12,0.55)", fontWeight: 600 }}>Boondock Walker's announcement note.</div>
              </a>
              <a href="note.html?slug=seven-years-unagency" style={{ display: "block", padding: "16px 0", borderBottom: `1px solid ${BW.ruleL}`, textDecoration: "none", color: BW.ink }}>
                <div style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.sky, fontWeight: 700, marginBottom: 6 }}>№ 19 · Voice</div>
                <div style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 20, lineHeight: 1.18, color: BW.inkH }}>The unagency, seven years in. What we learned, and what's next.</div>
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
