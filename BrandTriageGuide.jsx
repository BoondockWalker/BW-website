/* global React, ReactDOM, BW, BAMascot, useMediaQuery */
/* Bob as the brand agent on the full Brand Triage (brand-triage.html).

   The intake itself is vanilla JS; it fires `bw:triage` CustomEvents on
   window ({ type, ... }) and this component turns them into a line of
   dialogue plus a motion. Wide screens: a rail beside the form (laid out
   by brand-triage.html), with Bob centred in the space below the header
   as the page scrolls. Narrow screens: an inline strip at the top of the form.
   The speech bubble can be tucked away; that choice is remembered for
   the session. */

/* Per-category reactions. The index is (count in that category) - 1,
   so first pick in a category uses lines[0], second pick lines[1],
   and the last line also covers any later picks. Keeps Bob from
   repeating himself when a visitor stacks up several in the same
   bucket. */
const BT_CATEGORY_LINES = {
  sales: [
    { expr: "neutral",   action: "write", line: "Sales trouble is often a brand question in disguise, so it's good to have that one on the list." },
    { expr: "thinking",  action: "nod",   line: "Uh oh, more sales pressure. These usually share a root cause." },
    { expr: "surprised", action: "write", line: "Three on the sales side now. The pattern's starting to tell its own story." },
  ],
  positioning: [
    { expr: "neutral",   action: "write", line: "Moments like that are a natural time to revisit how you tell the story. Noted." },
    { expr: "thinking",  action: "nod",   line: "Another positioning piece. These usually travel together — good instinct to flag both." },
    { expr: "surprised", action: "write", line: "Three positioning calls now. The story question is probably the real work here." },
  ],
  brand: [
    { expr: "neutral",   action: "write", line: "That one is right in my wheelhouse. Noted." },
    { expr: "thinking",  action: "nod",   line: "Another brand one. These stack fast if the foundation isn't set." },
    { expr: "surprised", action: "write", line: "Three brand items. That's enough to tell me where to start." },
  ],
  identity: [
    { expr: "neutral",   action: "write", line: "The look matters more than most people admit. I've added it." },
    { expr: "thinking",  action: "nod",   line: "Another one about how it looks. There's usually a system question underneath." },
    { expr: "surprised", action: "write", line: "Three identity calls — your visual language is probably doing less work than it should." },
  ],
  marketing: [
    { expr: "neutral",   action: "write", line: "When the message isn't landing, the foundation is usually where I'd look first." },
    { expr: "thinking",  action: "nod",   line: "More on the marketing side. Noted — these often share a root cause." },
    { expr: "surprised", action: "write", line: "Three marketing items. The channels might be doing the right thing, but the story isn't." },
  ],
  culture: [
    { expr: "neutral",   action: "write", line: "When the team isn't aligned, customers tend to feel it too. Good one to flag." },
    { expr: "thinking",  action: "nod",   line: "Another one on culture. Usually that's the brand showing up internally first." },
    { expr: "surprised", action: "write", line: "Three culture signals. That's how a brand breaks from the inside out." },
  ],
};

function btReact(e, catCounts) {
  catCounts = catCounts || {};
  switch (e.type) {
    case "step":
      if (e.step === 0) return { expr: "happy", action: "wave", line: "Hi, I'm Bob. I'll keep you company while you fill this in. It takes about two minutes." };
      if (e.step === 1) return { expr: "neutral", action: "nod", line: "Pick anything that sounds like your week. There aren't any wrong answers here." };
      if (e.step === 2) return { expr: "thinking", action: "think", line: "Now the harder part. If you could only fix one of these, which would it be?" };
      if (e.step === 4) return { expr: "happy", action: "wave", line: "Here's your read. If you'd like to talk it through with one of us, the button below books a call." };
      if (e.step === 3) return { expr: "happy", action: "write", line: "Last bit. Tell me where to send your report and I'll get it written up." };
      return null;
    case "select": {
      if (!e.added) return { expr: "neutral", action: "nod", line: "Crossed that one off." };
      if (e.count >= 6) return { expr: "surprised", action: "write", line: "That's a lot to carry at once. In the next step we'll narrow it down to what hurts most." };
      if (e.id === 27) return { expr: "thinking", action: "think", line: "That's more common than you'd think. We'll figure out what it is together." };
      if (e.id === 28) return { expr: "wink", action: "nod", line: "Fair enough. Leave your details at the end and a real person will give you a call." };
      const lines = BT_CATEGORY_LINES[e.category];
      if (lines && lines.length) {
        const n = catCounts[e.category] || 1;
        return lines[Math.min(n - 1, lines.length - 1)];
      }
      return { expr: "neutral", action: "write", line: "Noted." };
    }
    case "rank":
      if (!e.added) return { expr: "neutral", action: "nod", line: "Taken off the list. Reorder or swap as much as you like." };
      if (e.count === 1) return { expr: "neutral", action: "write", line: "That's your headline. Add a few more if they're close behind." };
      if (e.count >= 5) return { expr: "happy", action: "nod", line: "Five is the limit, and it's a good, focused list." };
      return { expr: "neutral", action: "write", line: "Got it, that's number " + e.count + "." };
    case "formComplete":
      return e.complete ? { expr: "happy", action: "hop", line: "All set. Whenever you're ready, I'll start writing." } : null;
    case "loading":
      return { expr: "thinking", action: "think", line: "Reading through everything you told me. This only takes a moment." };
    default: return null;
  }
}

function BrandTriageGuide() {
  const isWide = useMediaQuery("(min-width: 1180px)");
  const [say, setSay] = React.useState(() => ({ ...btReact({ type: "step", step: 0 }), n: 1 }));
  // The loading overlay (added by brand-triage.html while the report is
  // written) covers the page, so Bob joins it there instead.
  const [overlay, setOverlay] = React.useState(null);
  const [mull, setMull] = React.useState(0);
  const [open, setOpen] = React.useState(() => { try { return sessionStorage.getItem("bw-bodie-tucked") !== "1"; } catch (e) { return true; } });

  // Running tally of selections per category, so Bob can vary his
  // line on repeat picks. Ref so updates don't trigger re-renders;
  // btReact reads it on each select event. Resets when the visitor
  // moves back to the intro step.
  const catCountsRef = React.useRef({});

  React.useEffect(() => {
    const on = (ev) => {
      const d = ev.detail || {};
      if (d.type === "loading") setOverlay(document.querySelector("#brandTriageApp .loading-overlay"));
      if (d.type === "step") {
        setOverlay(null);
        if (d.step === 0) catCountsRef.current = {};
      }
      if (d.type === "select" && d.category) {
        const c = catCountsRef.current;
        if (d.added) c[d.category] = (c[d.category] || 0) + 1;
        else         c[d.category] = Math.max(0, (c[d.category] || 0) - 1);
      }
      const r = btReact(d, catCountsRef.current);
      if (r) setSay((p) => ({ ...r, n: p.n + 1 }));
    };
    window.addEventListener("bw:triage", on);
    return () => window.removeEventListener("bw:triage", on);
  }, []);

  // Keep him mulling it over while the overlay is up.
  React.useEffect(() => {
    if (!overlay) return;
    const t = setInterval(() => setMull((m) => m + 1), 2600);
    return () => clearInterval(t);
  }, [overlay]);

  const toggle = () => {
    setOpen((o) => { try { sessionStorage.setItem("bw-bodie-tucked", o ? "1" : "0"); } catch (e) {} return !o; });
  };

  const bubble = (
    <div style={{ position: "relative", background: BW.chalk50, border: `1.5px solid ${BW.ink}`, padding: "14px 36px 16px 16px", boxShadow: isWide ? "6px 6px 0 rgba(20,16,12,0.12)" : "none", maxWidth: "none" }}>
      <div style={{ fontFamily: BW.ffM, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.clay, fontWeight: 700, marginBottom: 6 }}>Bob · Brand agent</div>
      <p key={say.n} aria-live="polite" style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 17, lineHeight: 1.32, margin: 0, color: BW.inkH, letterSpacing: "-0.01em", animation: "bodieLine 420ms ease-out" }}>{say.line}</p>
      <button onClick={toggle} aria-label="Tuck Bob's notes away" style={{ position: "absolute", top: 6, right: 6, width: 28, height: 28, border: 0, background: "transparent", color: BW.ink3, fontSize: 18, lineHeight: 1, cursor: "pointer" }}>×</button>
      {isWide && <span aria-hidden style={{ position: "absolute", right: "calc(50% - 9px)", bottom: -11, width: 18, height: 18, background: BW.chalk50, borderRight: `1.5px solid ${BW.ink}`, borderBottom: `1.5px solid ${BW.ink}`, transform: "rotate(45deg)" }} />}
    </div>
  );

  const mascot = (
    <div onClick={open ? undefined : toggle} title={open ? undefined : "Show Bob's notes"} style={{ flex: "0 0 auto" }}>
      <BAMascot role="agent" cast size={isWide ? 190 : 96} expression={say.expr} action={say.action} actionKey={say.n} interactive={isWide && open} title="Bob, the Brand Agent mascot, guiding the Brand Triage" />
    </div>
  );

  const keyframes = <style>{"@keyframes bodieLine{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion: reduce){@keyframes bodieLine{from{opacity:1}to{opacity:1}}}"}</style>;

  const loadingBob = overlay && overlay.isConnected && ReactDOM.createPortal(
    <div style={{ order: -1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2, marginBottom: 18, maxWidth: 320, padding: "0 20px" }}>
      <p aria-live="polite" style={{ fontFamily: BW.ffD, fontStyle: "italic", fontSize: 18, lineHeight: 1.32, margin: 0, color: BW.inkH, letterSpacing: "-0.01em", textAlign: "center" }}>{say.line}</p>
      <BAMascot role="agent" size={180} expression="thinking" action="think" actionKey={mull + 1} title="Bob, the Brand Agent mascot, writing up your report" />
    </div>,
    overlay
  );

  if (isWide) {
    // Rendered into #bodieGuide, which brand-triage.html turns into a rail
    // beside the form on wide screens; the inner block stays centred in the
    // space below the 115px header.
    //
    // Bob sits at the rail's vertical centre no matter what. The bubble is
    // absolute-positioned above him, so opening or tucking it doesn't shift
    // the mascot — it just appears/disappears above a stationary Bob.
    return (
      <div style={{ position: "sticky", top: 115, visibility: loadingBob ? "hidden" : "visible", height: "calc(100vh - 115px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        {keyframes}
        <div style={{ position: "relative", alignSelf: "stretch", display: "flex", justifyContent: "center" }}>
          {open && (
            <div style={{ position: "absolute", left: 0, right: 0, bottom: "calc(100% + 16px)" }}>
              {bubble}
            </div>
          )}
          <div style={{ cursor: open ? "default" : "pointer" }}>{mascot}</div>
        </div>
        {loadingBob}
      </div>
    );
  }
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "0 0 28px", cursor: open ? "default" : "pointer" }}>
      {keyframes}
      {loadingBob}
      {mascot}
      {open ? <div style={{ flex: 1 }}>{bubble}</div> : <span style={{ fontFamily: BW.ffM, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: BW.ink3, fontWeight: 600 }} onClick={toggle}>Show Bob's notes</span>}
    </div>
  );
}

window.BrandTriageGuide = BrandTriageGuide;
