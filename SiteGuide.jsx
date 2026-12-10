/* global React, ReactDOM, BW, BAMascot, useMediaQuery, BW_GUIDE */
/* Bob, the site guide.

   A small Bob floats in the lower-right corner of every page. He stays
   quiet until someone clicks him; then a panel opens where you can type
   what you're after (or tap a suggestion) and he points you to the right
   page. No AI: questions are matched against the hand-written list in
   SiteGuideData.jsx, so everything he says is something we wrote.

   Mounts itself (no page markup needed). It stays out of the way where
   Bob already has a job: the Brand Triage page, and the homepage quick
   check while it's on screen. */

const BG_STOP = new Set("a an and are as at be but by can do does for from get go have how i i'm im in is it me my of on or our please show so tell that the there this to us want was we what where which who why will with would you your about".split(" "));

function bgTokens(s) {
  return String(s || "").toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9&+ ]+/g, " ").split(/\s+/).filter((w) => w && !BG_STOP.has(w));
}
// A small stemmer so "websites", "branding" and "agencies" meet "website",
// "brand" and "agency". Both sides go through it, so it only has to be consistent.
function bgStem(w) {
  if (w.length <= 3) return w;
  if (/ies$/.test(w)) return w.slice(0, -3) + "y";
  if (/(ss|us|is)$/.test(w)) return w;
  if (/(sses|xes|ches|shes)$/.test(w)) return w.slice(0, -2);
  if (/s$/.test(w)) return w.slice(0, -1);
  if (w.length > 5 && /ing$/.test(w)) return w.slice(0, -3);
  if (w.length > 4 && /ed$/.test(w)) return w.slice(0, -2);
  return w;
}

// Score every destination against the question; best first.
function bgMatch(query, list) {
  const q = " " + String(query).toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9&+ ]+/g, " ").replace(/\s+/g, " ") + " ";
  const qt = bgTokens(query).map(bgStem);
  if (!q.trim()) return [];
  return list.map((d) => {
    let score = 0;
    for (const k of d.keywords) {
      const kl = k.toLowerCase();
      if (kl.includes(" ")) { if (q.includes(" " + kl + " ") || q.includes(" " + kl)) score += 3 * kl.split(" ").length; }
      else if (qt.includes(bgStem(kl))) score += 2;
    }
    for (const w of bgTokens(d.title)) if (qt.includes(bgStem(w))) score += 1;
    return { d, score };
  }).filter((r) => r.score >= 2).sort((a, b) => b.score - a.score).map((r) => r.d);
}

function bgHere(href) {
  const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const [file, hash] = href.split("#");
  return file.toLowerCase() === path && !hash;
}

function SiteGuide() {
  const G = window.BW_GUIDE || { destinations: [], suggestions: [] };
  const isNarrow = useMediaQuery("(max-width: 640px)");
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState("");
  const [answer, setAnswer] = React.useState(null); // { line, results, asked }
  const panelRef = React.useRef(null);
  // A new answer lands at the top of the panel, but the eye is down at the
  // chips; bring the panel back to the top so the answer is in view.
  React.useEffect(() => {
    if (!answer || !panelRef.current) return;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panelRef.current.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }, [answer]);
  const [mood, setMood] = React.useState({ expr: "neutral", action: null, n: 0 });
  const [hidden, setHidden] = React.useState(false);
  const inputRef = React.useRef(null);
  const btnRef = React.useRef(null);
  const panelId = "bob-guide-panel";

  // Step aside while Dr. Bob's quick check is on screen (homepage), or while
  // a section with its own Bobs is (marked data-bob-hero: the Brand Agent
  // hero and its team of specialist Bobs).
  React.useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    let tries = 0;
    const filling = new Map();
    // Sections can be taller than the screen, so measure how much of the
    // screen each one fills rather than how much of it is showing.
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        const vh = (e.rootBounds && e.rootBounds.height) || window.innerHeight;
        filling.set(e.target, e.isIntersecting && e.intersectionRect.height > vh * 0.3);
      }
      setHidden([...filling.values()].some(Boolean));
    }, { threshold: Array.from({ length: 21 }, (_, i) => i / 20) });
    // Page sections render after this script runs, so keep looking for a few
    // seconds before giving up.
    const t = setInterval(() => {
      const els = document.querySelectorAll("#triage, [data-bob-hero]");
      els.forEach((el) => { if (!filling.has(el)) { filling.set(el, false); io.observe(el); } });
      if (++tries > 40) clearInterval(t);
    }, 250);
    return () => { clearInterval(t); io.disconnect(); };
  }, []);

  const react = (expr, action) => setMood((m) => ({ expr, action, n: m.n + 1 }));

  const openPanel = () => { setOpen(true); react("happy", "wiggle"); };
  const closePanel = () => { setOpen(false); setAnswer(null); setQ(""); react("neutral", null); setTimeout(() => btnRef.current && btnRef.current.focus(), 0); };

  React.useEffect(() => { if (open && inputRef.current && !isNarrow) inputRef.current.focus(); }, [open]); // eslint-disable-line
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") closePanel(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]); // eslint-disable-line

  const ask = (text, presetIds) => {
    const asked = String(text || "").trim();
    if (!asked && !presetIds) return;
    let results = presetIds ? presetIds.map((id) => G.destinations.find((d) => d.id === id)).filter(Boolean) : bgMatch(asked, G.destinations);
    // A destination can bring a companion along (a case study brings Work).
    for (const d of results.slice(0, 1)) for (const id of d.also || []) {
      const extra = G.destinations.find((x) => x.id === id);
      if (extra && !results.includes(extra)) results = [...results, extra];
    }
    results = results.filter((d) => !bgHere(d.href)).slice(0, 3);
    if (results.length) {
      setAnswer({ asked, line: results[0].line, results, preset: !!presetIds });
      react("happy", "nod");
    } else {
      const fb = (G.fallback || []).map((id) => G.destinations.find((d) => d.id === id)).filter(Boolean);
      setAnswer({ asked, line: G.fallbackLine || "I'm not sure about that one.", results: fb, miss: true });
      react("thinking", "think");
    }
  };

  const submit = (e) => { e.preventDefault(); ask(q); setQ(""); };

  const W = isNarrow ? "calc(100vw - 24px)" : 360;
  const size = isNarrow ? 78 : 96;
  const mono = { fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", fontWeight: 700 };

  const panel = open && (
    <div ref={panelRef} id={panelId} role="dialog" aria-label="Ask Bob, the site guide" style={{ width: W, maxHeight: isNarrow ? "calc(100vh - 210px)" : "min(760px, calc(100vh - 215px))", overflowY: "auto", background: BW.chalk50, border: `1.5px solid ${BW.ink}`, boxShadow: "6px 6px 0 rgba(20,16,12,0.12)", padding: "20px 20px 16px", position: "relative", animation: "bobGuideIn 220ms ease-out" }}>
      <div style={{ ...mono, color: BW.clay, marginBottom: 8, paddingRight: 28 }}>Bob · Site guide</div>
      <button onClick={closePanel} aria-label="Close Bob's guide" style={{ position: "absolute", top: 8, right: 8, width: 32, height: 32, border: 0, background: "transparent", color: BW.ink3, fontSize: 20, lineHeight: 1, cursor: "pointer" }}>×</button>

      {answer && answer.asked && !answer.preset && <div style={{ fontFamily: BW.ffG, fontSize: 13, color: BW.ink3 || "rgba(20,16,12,0.6)", margin: "0 0 6px" }}>You asked: “{answer.asked}”</div>}
      <div key={answer ? "a:" + answer.asked + answer.line : "hello"} className={answer ? "bob-guide-answer" : undefined}>
      <p aria-live="polite" style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 17, lineHeight: 1.32, margin: "0 0 12px", color: BW.inkH, letterSpacing: "-0.01em", animation: "bobGuideLine 360ms ease-out" }}>
        {answer ? answer.line : G.greeting}
      </p>

      {answer && answer.results.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 8, margin: "0 0 14px" }}>
          {answer.results.map((d, i) => (
            <a key={d.id} href={d.href} className="bob-guide-link" style={{ animation: `bobGuideIn 420ms ${120 + i * 90}ms cubic-bezier(.2,.8,.2,1) both`, display: "block", textDecoration: "none", color: BW.ink, border: `1px solid ${BW.ink2 || "rgba(20,16,12,0.25)"}`, background: "#fff", padding: "10px 12px" }}>
              <span style={{ display: "flex", justifyContent: "space-between", gap: 8, fontFamily: BW.ffG, fontSize: 14, fontWeight: 700 }}>{d.title}<span aria-hidden style={{ color: BW.clay }}>→</span></span>
              <span style={{ display: "block", fontFamily: BW.ffSerif, fontSize: 14, lineHeight: 1.4, color: BW.ink3 || "rgba(20,16,12,0.65)", marginTop: 2 }}>{d.blurb}</span>
            </a>
          ))}
        </div>
      )}
      </div>

      <form onSubmit={submit} style={{ display: "flex", border: `1.5px solid ${BW.ink}`, background: "#fff", margin: "0 0 12px" }}>
        <label htmlFor="bob-guide-q" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Ask Bob where to find something</label>
        <input id="bob-guide-q" ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder={answer ? "Ask something else…" : "e.g. Do you do websites?"} autoComplete="off"
          style={{ flex: 1, minWidth: 0, border: 0, outline: "none", background: "transparent", padding: "11px 12px", fontFamily: BW.ffSerif, fontSize: 16, color: BW.ink }} />
        <button type="submit" style={{ border: 0, borderLeft: `1.5px solid ${BW.ink}`, background: BW.ink, color: BW.chalk50, padding: "0 14px", fontFamily: BW.ffG, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", fontWeight: 700, cursor: "pointer" }}>Ask</button>
      </form>

      <div style={{ ...mono, color: BW.ink3 || "rgba(20,16,12,0.55)", marginBottom: 8 }}>{answer ? "Or try" : "Popular"}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {(G.suggestions || []).filter((s) => !(s.hideOn || []).includes((location.pathname.split("/").pop() || "index.html").toLowerCase())).filter((s) => !(s.ids || []).every((id) => { const d = G.destinations.find((x) => x.id === id); return d && bgHere(d.href); })).map((s) => (
          <button key={s.label} onClick={() => { setQ(""); ask(s.label, s.ids); }} className="bob-guide-chip" style={{ border: `1px solid ${BW.ink}`, background: "transparent", color: BW.ink, padding: "6px 10px", fontFamily: BW.ffG, fontSize: 12, cursor: "pointer", borderRadius: 999 }}>{s.label}</button>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{ position: "fixed", right: isNarrow ? 8 : 16, bottom: isNarrow ? 4 : 8, zIndex: 9000, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 0, pointerEvents: "none", transition: "opacity 240ms ease, transform 240ms ease", opacity: hidden && !open ? 0 : 1, transform: hidden && !open ? "translateY(16px)" : "none", visibility: hidden && !open ? "hidden" : "visible" }}>
      <style>{"@keyframes bobGuideIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}@keyframes bobGuideLine{from{opacity:0;transform:translateY(3px)}to{opacity:1;transform:none}}.bob-guide-answer{margin:-8px -10px 0;padding:8px 10px 0;border-radius:6px;animation:bobGuideFlash 1600ms ease-out}@keyframes bobGuideFlash{0%{background:rgba(200,150,43,0);box-shadow:inset 3px 0 0 rgba(196,74,42,0)}15%{background:rgba(200,150,43,.18);box-shadow:inset 3px 0 0 #C44A2A}100%{background:rgba(200,150,43,0);box-shadow:inset 3px 0 0 rgba(196,74,42,0)}}.bob-guide-link:hover{border-color:#14100C!important}.bob-guide-chip:hover{background:#14100C!important;color:#FBF7EE!important}.bob-guide-btn:focus-visible{outline:2px solid #C8962B;outline-offset:2px;border-radius:50%}@media (prefers-reduced-motion: reduce){.bob-guide-answer{animation:none}@keyframes bobGuideIn{from{opacity:1}to{opacity:1}}@keyframes bobGuideLine{from{opacity:1}to{opacity:1}}}"}</style>
      {panel && <div style={{ pointerEvents: "auto", marginBottom: -6, marginRight: isNarrow ? 4 : 8 }}>{panel}</div>}
      <button ref={btnRef} className="bob-guide-btn" onClick={open ? closePanel : openPanel} aria-expanded={open} aria-controls={panelId}
        aria-label={open ? "Close Bob's guide" : "Ask Bob, the site guide, where to find something"} title={open ? undefined : "Ask Bob"}
        style={{ pointerEvents: "auto", border: 0, background: "transparent", padding: 0, cursor: "pointer", lineHeight: 0 }}>
        <BAMascot role="agent" cast size={size} expression={mood.expr} action={mood.action} actionKey={mood.n} interactive={open && !isNarrow} title="Bob, the site guide" />
      </button>
    </div>
  );
}

window.SiteGuide = SiteGuide;

(function mountSiteGuide() {
  if (window.__bobGuideMounted) return;
  // On the Brand Triage page Bob is already busy guiding the form.
  if (document.getElementById("brandTriageApp")) return;
  window.__bobGuideMounted = true;
  const host = document.createElement("div");
  host.id = "bobGuideRoot";
  document.body.appendChild(host);
  ReactDOM.createRoot(host).render(<SiteGuide />);
})();
