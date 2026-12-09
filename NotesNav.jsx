/* global React, BW */
/* NotesNav — sub-nav for the Field Notes umbrella.
   Two siblings under Field Notes: Blog (long-form editorial) and
   BenchMarks (daily personal). Renders a small pill-tab strip just
   below the SiteHeader on both pages.

   Props:
     current — "Blog" | "BenchMarks"  (which tab is active) */

function NotesNav({ current }) {
  const tabs = [
    { label: "Blog",       href: "field-notes.html", note: "Long-form" },
    { label: "BenchMarks", href: "benchmarks.html",  note: "Almost daily" },
  ];
  return (
    <div style={{ background: BW.chalk, borderBottom: `1px solid ${BW.ruleL}`, fontFamily: BW.ffG }}>
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "12px clamp(20px, 5vw, 64px)", display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <span style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.ink3, fontWeight: 700 }}>
          Field&nbsp;Notes /
        </span>
        <div style={{ display: "flex", gap: 6 }}>
          {tabs.map((t) => {
            const active = current === t.label;
            return (
              <a
                key={t.label}
                href={active ? undefined : t.href}
                aria-current={active ? "page" : undefined}
                style={{
                  fontFamily: BW.ffG,
                  fontSize: 11,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  padding: "8px 14px",
                  borderRadius: 999,
                  border: `1px solid ${active ? BW.ink : BW.ruleL}`,
                  background: active ? BW.ink : "transparent",
                  color: active ? BW.chalk50 : BW.ink,
                  textDecoration: "none",
                  cursor: active ? "default" : "pointer",
                  transition: "background 200ms, color 200ms, border-color 200ms",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span>{t.label}</span>
                <span style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.2em", opacity: active ? 0.7 : 0.55, fontWeight: 600 }}>· {t.note}</span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}

window.NotesNav = NotesNav;

/* ───────────────────────────────────────────────────────────────────
   PublicationSwitcher — the two Field Notes publications, side by side,
   inside each page's masthead. Replaces the small pill strip so
   BenchMarks can't be mistaken for one more filter.

   Props:
     current — "Blog" | "BenchMarks"
   ─────────────────────────────────────────────────────────────────── */
const PUB_SWITCH_CSS = `
  .bdw-pub { transition: translate 260ms cubic-bezier(.2,.7,.2,1), box-shadow 260ms ease, background-color 220ms ease; }
  .bdw-pub-off:hover, .bdw-pub-off:focus-visible { translate: 0 -3px; box-shadow: 0 18px 34px -22px rgba(20,16,12,0.5); background-color: #FFFFFF !important; }
  .bdw-pub-off:focus-visible { outline: 2px solid #14100C; outline-offset: 3px; }
  .bdw-pub-off .bdw-pub-name { transition: color 200ms ease; }
  .bdw-pub-off:hover .bdw-pub-name, .bdw-pub-off:focus-visible .bdw-pub-name { color: #C44A2A !important; }
  .bdw-pub-arrow { display: inline-block; transition: transform 260ms cubic-bezier(.2,.7,.2,1); }
  .bdw-pub-off:hover .bdw-pub-arrow, .bdw-pub-off:focus-visible .bdw-pub-arrow { transform: translateX(6px); }
  .bdw-pub-in { animation: bdwPubIn 800ms cubic-bezier(.2,.7,.2,1) both; }
  .bdw-pub-in:nth-child(2) { animation-delay: 120ms; }
  @keyframes bdwPubIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
  @media (prefers-reduced-motion: reduce) {
    .bdw-pub, .bdw-pub-arrow { transition: none; }
    .bdw-pub-off:hover { translate: none; }
    .bdw-pub-off:hover .bdw-pub-arrow { transform: none; }
    .bdw-pub-in { animation: none; }
  }
`;

function pubLatest() {
  const fmt = (iso) => {
    const m = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const [y, mo, d] = iso.split("-").map(Number);
    return `${m[mo - 1]} ${d}`;
  };
  const notes = window.FN_NOTES || [];
  const blog = notes[0] ? `Latest · ${notes[0].issue} · ${notes[0].date.split(" · ")[0]}` : null;
  const bm = window.BW_BENCHMARKS && window.BW_BENCHMARKS.artifacts;
  let bench = null;
  if (bm && bm.length) {
    const today = new Date().toISOString().slice(0, 10);
    const pub = bm.map(a => a.publishedAt).filter(d => d && d <= today).sort().reverse();
    if (pub.length) bench = `Latest · ${fmt(pub[0])} · ${pub.length} on the desk`;
  }
  return { blog, bench };
}

function PublicationSwitcher({ current, ruled }) {
  const isMobile = useMediaQuery("(max-width: 760px)");
  const latest = pubLatest();
  const pubs = [
    { key: "Blog", name: "Blog", href: "field-notes.html", cadence: "Long-form · twice a month",
      blurb: "Longer notes on brand, demand and the lab, written by the team that does the work.",
      meta: latest.blog },
    { key: "BenchMarks", name: "BenchMarks", href: "benchmarks.html", cadence: "Short · most days",
      blurb: "One thing on the desk most days: a photo, a quote or a link, with a short note on why it matters.",
      meta: latest.bench },
  ];
  return (
    <nav aria-label="Field Notes publications" style={ruled
      ? { paddingTop: 24, borderTop: `1.5px solid ${BW.ink}` }
      : { marginTop: "clamp(28px, 4vw, 44px)" }}>
      <style>{PUB_SWITCH_CSS}</style>
      <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.ink3, fontWeight: 700, marginBottom: 12 }}>
        Two publications · pick one
      </div>
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 12 : 16 }}>
        {pubs.map((p) => {
          const on = p.key === current;
          const Tag = on ? "div" : "a";
          return (
            <div key={p.key} className="bdw-pub-in" style={{ display: "flex" }}>
              <Tag
                href={on ? undefined : p.href}
                aria-current={on ? "page" : undefined}
                className={`bdw-pub ${on ? "bdw-pub-on" : "bdw-pub-off"}`}
                style={{
                  flex: 1, display: "flex", flexDirection: "column", gap: 10,
                  padding: "clamp(20px, 2.4vw, 28px) clamp(20px, 2.6vw, 32px)",
                  background: on ? BW.ink : BW.chalk50,
                  color: on ? BW.chalk50 : BW.ink,
                  border: `1.5px solid ${BW.ink}`,
                  borderRadius: 6,
                  textDecoration: "none",
                  cursor: on ? "default" : "pointer",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, fontFamily: BW.ffM, fontSize: 10, letterSpacing: isMobile ? "0.18em" : "0.24em", textTransform: "uppercase", fontWeight: 700 }}>
                  <span style={{ color: on ? BW.chalk3 : BW.ink3 }}>{p.cadence}</span>
                  {on
                    ? <span style={{ color: BW.brass, display: "inline-flex", alignItems: "center", gap: 8, whiteSpace: "nowrap", flexShrink: 0 }}><span style={{ width: 7, height: 7, borderRadius: "50%", background: BW.brass }} />You're reading</span>
                    : <span style={{ color: BW.clay, whiteSpace: "nowrap", flexShrink: 0 }}>Read <span className="bdw-pub-arrow" aria-hidden="true">→</span></span>}
                </div>
                <div className="bdw-pub-name" style={{ fontFamily: BW.ffD, fontWeight: 400, fontSize: "clamp(34px, 4.2vw, 52px)", lineHeight: 1, letterSpacing: "-0.02em", color: on ? BW.chalk50 : BW.inkH }}>
                  {p.name}<span style={{ color: BW.clay }}>.</span>
                </div>
                <p style={{ fontFamily: BW.ffSerif, fontSize: "clamp(15px, 1.5vw, 17px)", lineHeight: 1.5, margin: 0, color: on ? BW.chalk2 : BW.ink2, maxWidth: "44ch" }}>{p.blurb}</p>
                {p.meta && (
                  <div style={{ marginTop: "auto", paddingTop: 12, borderTop: `1px solid ${on ? "rgba(244,236,218,0.18)" : BW.ruleL}`, fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", fontWeight: 700, color: on ? BW.chalk3 : BW.ink3 }}>
                    {p.meta}
                  </div>
                )}
              </Tag>
            </div>
          );
        })}
      </div>
    </nav>
  );
}

window.PublicationSwitcher = PublicationSwitcher;
