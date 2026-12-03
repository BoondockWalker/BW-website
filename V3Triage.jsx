/* global React, BW, BAMascot */
/* §06 — Brand Triage. Patient-intake form from DS1.
   Left: chalk symptom checklist. Right: ink chart, fills as symptoms get checked. */

function V3Triage() {
  const isMobile = useMediaQuery("(max-width: 900px)");
  const isNarrow = useMediaQuery("(max-width: 640px)");
  const symptoms = [
    { id: "BR-01", text: "Can't articulate what we actually do", axis: "Positioning",     verdict: "REBUILD" },
    { id: "BR-02", text: "Name or identity is holding us back", axis: "Identity",         verdict: "TREAT"   },
    { id: "BR-03", text: "Sales deck and website tell two stories", axis: "Narrative",    verdict: "TREAT"   },
    { id: "BR-04", text: "We sound like every competitor", axis: "Differentiation",       verdict: "REBUILD" },
    { id: "DM-01", text: "Pipeline is flat or unpredictable", axis: "Demand",             verdict: "TREAT"   },
    { id: "DM-02", text: "Leads come in, none of them close", axis: "Funnel",             verdict: "REBUILD" },
    { id: "DM-03", text: "Nurture is a graveyard, not a system",  axis: "Lifecycle",       verdict: "REBUILD" },
    { id: "ST-01", text: "We publish, but nothing compounds", axis: "Content",            verdict: "WATCH"   },
    { id: "ST-02", text: "We're in a category buyers don't search", axis: "Category",     verdict: "REBUILD" },
    { id: "OR-01", text: "Our team can't sell the brand back to us", axis: "Internal",    verdict: "TREAT"   },
  ];

  const [selected, setSelected] = React.useState(new Set());

  // Dr. Bodie reacts to each change: { id, added, n } — n doubles as the mascot's actionKey.
  const [lastPick, setLastPick] = React.useState(null);
  const toggle = (id) => {
    const added = !selected.has(id);
    setSelected((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id); else n.add(id);
      return n;
    });
    setLastPick((p) => ({ id, added, n: (p ? p.n : 0) + 1 }));
  };

  const VERDICT_COLOR = { WATCH: BW.forest, TREAT: BW.brass, REBUILD: BW.clay };
  const VERDICT_NOTE = {
    WATCH:   "Track these quarterly. They're not what's blocking growth today — but if they're still here in a year, they're next up.",
    TREAT:   "Fixable in a focused 4-to-8-week sprint. The work is contained — usually a single surface like messaging, the sales deck, or a piece of the funnel.",
    REBUILD: "The cracks are in the foundation. Campaigns and patches will keep rolling off until the positioning is solid. Plan on a 90-day rebuild before downstream work starts compounding.",
  };

  // chart data — only show rows for verdicts present in the selection
  const presentVerdicts = ["WATCH", "TREAT", "REBUILD"].filter((v) =>
    [...selected].some((id) => symptoms.find((s) => s.id === id)?.verdict === v)
  );

  const doc = triageDoctorLine(selected, lastPick, symptoms);

  return (
    <section id="triage" style={{ background: BW.chalk50, color: BW.ink, padding: "clamp(56px, 8vw, 100px) clamp(20px, 5vw, 64px)", borderBottom: `1.5px solid ${BW.ink}`, fontFamily: BW.ffG, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(20,16,12,0.04) 0 1px, transparent 1px 5px)", mixBlendMode: "multiply", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1440, margin: "0 auto", position: "relative" }}>
        {/* Eyebrow */}
        <Reveal kind="rise" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 28, flexWrap: "wrap" }}>
          <span>§06</span><span style={{ width: 28, height: 1, background: BW.clay }} /><span>Form 04-T · Brand Triage</span>
        </Reveal>

        {/* Headline + intro side-by-side */}
        <Reveal kind="rise" style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.4fr 1fr", gap: isMobile ? 32 : 64, alignItems: "start", marginBottom: 44 }}>
          <h2 style={{ fontFamily: BW.ffD, fontSize: "clamp(48px, 9vw, 84px)", fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 0.96, margin: 0, color: BW.ink, fontStyle: "normal" }}>
            What's actually <em style={{ color: BW.clay, fontStyle: "normal", fontWeight: 400 }}>wrong</em> with the brand?
          </h2>
          <div>
            <p style={{ fontFamily: BW.ffSerif, fontSize: 17, lineHeight: 1.55, margin: "0 0 18px", color: BW.ink2 }}>
              Most founders feel the symptom long before they can name it. The quick check below maps ten common patterns to a single response — <em style={{ fontFamily: BW.ffSerif, color: BW.clay, fontStyle: "italic", fontWeight: 400 }}>watch</em>, <em style={{ fontFamily: BW.ffSerif, color: BW.clay, fontStyle: "italic", fontWeight: 400 }}>treat</em>, or <em style={{ fontFamily: BW.ffSerif, color: BW.clay, fontStyle: "italic", fontWeight: 400 }}>rebuild</em>. A useful starting point, not a diagnosis.
            </p>
            <p style={{ fontFamily: BW.ffSerif, fontSize: 14, lineHeight: 1.5, margin: 0, color: "rgba(20,16,12,0.65)" }}>
              For the diagnosis, run the <em style={{ fontFamily: BW.ffSerif, color: BW.ink, fontStyle: "italic", fontWeight: 400 }}>Brand Triage</em> — a deeper, guided intake that returns a personalized written report on what's driving the discomfort and a recommended path forward.
            </p>
          </div>
        </Reveal>

        {/* Tool */}
        <Reveal kind="rise" delay={120} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", border: `1.5px solid ${BW.ink}`, boxShadow: "0 30px 60px -28px rgba(20,16,12,0.25)" }}>
          {/* LEFT — checklist */}
          <div style={{ background: BW.chalk50, borderRight: !isMobile ? `1.5px solid ${BW.ink}` : "none", borderBottom: isMobile ? `1.5px solid ${BW.ink}` : "none", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "12px 22px", borderBottom: `1px solid ${BW.ruleM}`, display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.ink, fontWeight: 700 }}>
              <span>§ Symptom checklist</span>
              <span>{String(selected.size).padStart(2, "0")} / 10 selected</span>
            </div>

            <div style={{ flex: 1 }}>
              {symptoms.map((s) => {
                const on = selected.has(s.id);
                return (
                  <button key={s.id} onClick={() => toggle(s.id)} style={{ width: "100%", display: "grid", gridTemplateColumns: isNarrow ? "auto 1fr" : "auto 56px 1fr auto", gap: isNarrow ? 12 : 16, alignItems: "center", padding: "14px clamp(16px, 4vw, 22px)", borderBottom: `1px solid ${BW.ruleM}`, background: on ? "rgba(196,74,42,0.08)" : "transparent", border: "none", borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: BW.ruleM, cursor: "pointer", textAlign: "left", fontFamily: "inherit" }}>
                    <span style={{ width: 16, height: 16, border: `1.5px solid ${BW.ink}`, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", background: on ? BW.ink : "transparent", flexShrink: 0 }}>
                      {on && <span style={{ color: BW.chalk50, fontSize: 11, lineHeight: 1, fontWeight: 700 }}>✓</span>}
                    </span>
                    {!isNarrow && <span style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.18em", color: "rgba(20,16,12,0.55)", fontWeight: 600 }}>{s.id}</span>}
                    <span style={{ fontFamily: BW.ffSerif, fontSize: 16, color: BW.ink, lineHeight: 1.35 }}>{s.text}</span>
                    {!isNarrow && <span style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(20,16,12,0.55)", fontWeight: 600 }}>{s.axis}</span>}
                  </button>
                );
              })}
            </div>

            <div style={{ padding: "14px 22px", fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(20,16,12,0.5)", fontWeight: 600 }}>
              Multi-select · no data leaves the page
            </div>
          </div>

          {/* RIGHT — preliminary chart on ink */}
          <div style={{ background: BW.ink, color: BW.chalk, display: "flex", flexDirection: "column", position: "relative", minHeight: isMobile ? 360 : 580 }}>
            {/* faint grid */}
            <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(${BW.chalk} 1px, transparent 1px), linear-gradient(90deg, ${BW.chalk} 1px, transparent 1px)`, backgroundSize: "40px 40px", opacity: 0.04, pointerEvents: "none" }} />

            <div style={{ position: "relative", padding: "12px 22px", borderBottom: `1px solid rgba(244,236,218,0.18)`, display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.chalk, fontWeight: 700 }}>
              <span>§ Preliminary chart</span>
              <span style={{ display: "flex", alignItems: "center", gap: 8, color: selected.size ? BW.brass : "rgba(244,236,218,0.55)" }}>
                <span style={{ width: 7, height: 7, background: selected.size ? BW.brass : "rgba(244,236,218,0.4)", borderRadius: "50%" }} />
                {selected.size ? "drafting" : "awaiting"}
              </span>
            </div>

            {/* Body */}
            {selected.size === 0 ? (
              <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "40px 32px", gap: 28 }}>
                <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.brass, fontWeight: 600 }}>← Select a symptom to begin</div>
                <p style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 30, lineHeight: 1.18, color: "rgba(244,236,218,0.78)", margin: 0, fontWeight: 400, letterSpacing: "-0.02em", maxWidth: 420 }}>
                  The chart writes itself once the patient speaks up.
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "12px 18px", fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.04em", color: "rgba(244,236,218,0.7)", maxWidth: 480 }}>
                  {["WATCH", "TREAT", "REBUILD"].map((v) => (
                    <React.Fragment key={v}>
                      <span style={{ color: VERDICT_COLOR[v], fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase" }}>{v}</span>
                      <span style={{ fontFamily: BW.ffSerif, fontSize: 13.5, lineHeight: 1.45 }}>{VERDICT_NOTE[v]}</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{ position: "relative", flex: 1, padding: "26px 28px", display: "flex", flexDirection: "column", gap: 18 }}>
                {/* selected chips */}
                <div>
                  <div style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(244,236,218,0.55)", fontWeight: 600, marginBottom: 10 }}>Selected symptoms</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {[...selected].map((id) => (
                      <span key={id} style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", padding: "4px 8px", border: `1px solid rgba(244,236,218,0.32)`, color: BW.chalk, borderRadius: 3, fontWeight: 600 }}>{id}</span>
                    ))}
                  </div>
                </div>

                {/* triaged rows */}
                <div style={{ borderTop: `1px solid rgba(244,236,218,0.18)`, paddingTop: 18, display: "flex", flexDirection: "column", gap: 16 }}>
                  {presentVerdicts.map((v) => {
                    const matches = symptoms.filter((s) => s.verdict === v && selected.has(s.id));
                    return (
                      <div key={v} style={{ display: "grid", gridTemplateColumns: "92px 1fr", gap: 16, alignItems: "start" }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                          <span style={{ fontFamily: BW.ffM, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: VERDICT_COLOR[v], fontWeight: 700 }}>{v}</span>
                          <span style={{ fontFamily: BW.ffM, fontSize: 9, color: "rgba(244,236,218,0.45)", fontWeight: 600 }}>{String(matches.length).padStart(2, "0")} symptom{matches.length === 1 ? "" : "s"}</span>
                        </div>
                        <div>
                          <div style={{ fontFamily: BW.ffSerif, fontSize: 13.5, lineHeight: 1.45, color: "rgba(244,236,218,0.78)", marginBottom: 10 }}>{VERDICT_NOTE[v]}</div>
                          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 4 }}>
                            {matches.map((s) => (
                              <li key={s.id} style={{ fontFamily: BW.ffSerif, fontSize: 14, lineHeight: 1.4, color: BW.chalk }}>
                                <span style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.18em", color: "rgba(244,236,218,0.55)", fontWeight: 600, marginRight: 10 }}>{s.id}</span>
                                {s.text}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Dr. Bodie, on call */}
            <div style={{ position: "relative", borderTop: `1px solid rgba(244,236,218,0.18)`, display: "flex", alignItems: "flex-end", gap: isNarrow ? 4 : 10, padding: isNarrow ? "8px 16px 0 4px" : "8px 26px 0 10px" }}>
              <div style={{ flex: "0 0 auto", marginBottom: -4 }}>
                <BAMascot role="doctor" size={isNarrow ? 112 : 150} expression={doc.expr} action={doc.action} actionKey={lastPick ? lastPick.n : 0} interactive={!isMobile} title="Dr. Bodie, the Brand Agent mascot, reading your chart" />
              </div>
              <div aria-live="polite" style={{ flex: 1, alignSelf: "center", padding: "14px 0 18px" }}>
                <div style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.brass, fontWeight: 700, marginBottom: 6 }}>Dr. Bodie · On call</div>
                <p key={lastPick ? lastPick.n : 0} style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: isNarrow ? 16 : 18, lineHeight: 1.3, margin: 0, color: "rgba(244,236,218,0.86)", letterSpacing: "-0.01em", animation: "bodieLine 420ms ease-out" }}>{doc.line}</p>
              </div>
              <style>{"@keyframes bodieLine{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion: reduce){@keyframes bodieLine{from{opacity:1}to{opacity:1}}}"}</style>
            </div>
          </div>
        </Reveal>

        {/* Footer CTA bar — clay accent left rule */}
        <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: isMobile ? "1fr" : "6px 1fr auto auto", alignItems: isMobile ? "stretch" : "center", border: `1px solid ${BW.ink}`, background: BW.chalk50 }}>
          {isMobile ? (
            <>
              <div style={{ background: BW.clay, height: 6 }} />
              <div style={{ padding: "20px 22px 12px" }}>
                <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 6 }}>Beyond the quick check</div>
                <p style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 19, lineHeight: 1.3, margin: "0 0 14px", color: BW.ink, fontWeight: 400, letterSpacing: "-0.01em" }}>
                  The <em style={{ fontWeight: 700, fontStyle: "italic" }}>Brand Triage</em> is a guided intake that returns a personalized written report — naming the specific pain points and a recommended path to address them.
                </p>
                <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(20,16,12,0.6)", fontWeight: 600 }}>Free · No call required</div>
              </div>
              <div style={{ padding: "0 22px 20px" }}>
                <a href="brand-triage.html" style={{ display: "inline-flex", justifyContent: "center", alignItems: "center", background: BW.ink, color: BW.chalk50, padding: "14px 22px", borderRadius: 4, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, textDecoration: "none", cursor: "pointer", whiteSpace: "nowrap", minHeight: 44, width: "100%", boxSizing: "border-box" }}>Start Brand Triage →</a>
              </div>
            </>
          ) : (
            <>
              <div style={{ background: BW.clay, alignSelf: "stretch" }} />
              <div style={{ padding: "20px 22px" }}>
                <div style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 6 }}>Beyond the quick check</div>
                <p style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 19, lineHeight: 1.3, margin: 0, color: BW.ink, fontWeight: 400, letterSpacing: "-0.01em" }}>
                  The <em style={{ fontWeight: 700, fontStyle: "italic" }}>Brand Triage</em> is a guided intake that returns a personalized written report — naming the specific pain points and a recommended path to address them.
                </p>
              </div>
              <div style={{ padding: "20px 22px", textAlign: "right", fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(20,16,12,0.6)", fontWeight: 600, lineHeight: 1.6 }}>
                Free<br/>No call required
              </div>
              <div style={{ padding: "20px 22px 20px 0" }}>
                <a href="brand-triage.html" style={{ background: BW.ink, color: BW.chalk50, padding: "13px 22px", borderRadius: 4, fontFamily: BW.ffG, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, textDecoration: "none", cursor: "pointer", whiteSpace: "nowrap" }}>Start Brand Triage →</a>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/* What Dr. Bodie says and does, given the chart so far. */
function triageDoctorLine(selected, lastPick, symptoms) {
  const count = selected.size;
  if (!lastPick || count === 0) {
    return lastPick
      ? { expr: "happy", action: "nod", line: "A clean chart. If anything starts to sound familiar later, I'll be right here." }
      : { expr: "neutral", action: null, line: "Take your time. Tick anything that sounds familiar, and I'll start the chart as you go." };
  }
  if (!lastPick.added) return { expr: "neutral", action: "nod", line: "Crossed that one off. Nothing wrong with changing your mind." };
  const s = symptoms.find((x) => x.id === lastPick.id);
  if (count >= 5) return { expr: "thinking", action: "think", line: "That's a fuller chart than most. The full Brand Triage would give you a proper read on how these connect." };
  if (s.verdict === "REBUILD") return { expr: "thinking", action: "think", line: "Hmm. That one usually points back to the foundation, so I'd look there before treating anything downstream." };
  if (s.verdict === "TREAT") return { expr: "neutral", action: "write", line: "Noted. That's very treatable, and usually a focused sprint on one surface sorts it out." };
  return { expr: "happy", action: "write", line: "Worth keeping an eye on, though it isn't what's holding you back today." };
}

window.V3Triage = V3Triage;
