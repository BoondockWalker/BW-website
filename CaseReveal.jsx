/* global React */
/* Reveal system — IntersectionObserver-based scroll choreography.
   Single editorial easing. prefers-reduced-motion respected.
   Usage:  <Reveal kind="rise" delay={120}>...</Reveal>
   Kinds:  rise · cascade · wipe · maskUp · countUp · parallax · fadeIn */

const REVEAL_EASE = "cubic-bezier(0.22, 0.61, 0.36, 1)";
const REVEAL_DUR  = 760;       // ms — base duration
const REVEAL_THR  = 0.12;      // intersection threshold

/* Inject reveal stylesheet once */
(function injectRevealCSS() {
  if (document.getElementById("bw-reveal-css")) return;
  const s = document.createElement("style");
  s.id = "bw-reveal-css";
  s.textContent = `
    [data-rv]{will-change:transform,opacity,clip-path}
    [data-rv="rise"]{opacity:0;transform:translate3d(0,28px,0);transition:opacity ${REVEAL_DUR}ms ${REVEAL_EASE},transform ${REVEAL_DUR}ms ${REVEAL_EASE}}
    [data-rv="rise"].on{opacity:1;transform:translate3d(0,0,0)}

    [data-rv="fadeIn"]{opacity:0;transition:opacity 900ms ${REVEAL_EASE}}
    [data-rv="fadeIn"].on{opacity:1}

    [data-rv="wipe"]{opacity:0;clip-path:inset(8% 8% 8% 8%);transform:scale(1.06);transition:opacity 900ms ${REVEAL_EASE},clip-path 1100ms ${REVEAL_EASE},transform 1400ms ${REVEAL_EASE}}
    [data-rv="wipe"].on{opacity:1;clip-path:inset(0 0 0 0);transform:scale(1)}

    [data-rv="wipeUp"]{opacity:0;clip-path:inset(100% 0 0 0);transform:translateY(40px);transition:opacity 900ms ${REVEAL_EASE},clip-path 1100ms ${REVEAL_EASE},transform 1100ms ${REVEAL_EASE}}
    [data-rv="wipeUp"].on{opacity:1;clip-path:inset(-0.3em -0.25em -0.45em -0.25em);transform:translateY(0)}
    /* wipeUp ends with the clip pushed a little past the box (negative inset):
       a plain inset(0) cropped italic descenders (y, g, p) and overhangs. */

    /* Mask-up uses the classic overflow-hidden wrapper + translate pattern
       instead of clip-path. The inner Reveal span translates 110% DOWN at
       rest (so it sits entirely below the mask wrapper's visible area)
       and back to 0 on reveal. The MaskWords wrapper handles the overflow
       clip and leaves room below for descenders. Transform-only means
       no clip-path unit interpolation issues. */
    [data-rv="maskUp"]{display:inline-block;transform:translateY(calc(110% + 0.3em));transition:transform 1000ms ${REVEAL_EASE}}
    [data-rv="maskUp"].on{transform:translateY(0)}

    [data-rv="cascade"] > *{opacity:0;transform:translate3d(0,18px,0);transition:opacity 720ms ${REVEAL_EASE},transform 720ms ${REVEAL_EASE}}
    [data-rv="cascade"].on > *{opacity:1;transform:translate3d(0,0,0)}

    [data-rv="slideL"]{opacity:0;transform:translate3d(-40px,0,0);transition:opacity 900ms ${REVEAL_EASE},transform 900ms ${REVEAL_EASE}}
    [data-rv="slideL"].on{opacity:1;transform:translate3d(0,0,0)}
    [data-rv="slideR"]{opacity:0;transform:translate3d(40px,0,0);transition:opacity 900ms ${REVEAL_EASE},transform 900ms ${REVEAL_EASE}}
    [data-rv="slideR"].on{opacity:1;transform:translate3d(0,0,0)}

    [data-rv].settled, [data-rv].settled > *{transition-delay:0s!important}

    @media (prefers-reduced-motion: reduce){
      [data-rv]{transition:none!important;clip-path:none!important;transform:none!important;opacity:1!important}
      [data-rv="cascade"] > *{transition:none!important;transform:none!important;opacity:1!important}
    }
  `;
  document.head.appendChild(s);
})();

/* Hook — fires `on` class when element enters viewport (once) */
function useReveal(opts = {}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let settleTimer = 0;
    // Once the entrance has played, drop the reveal's own transition delays
    // (including the per-child cascade stagger) so hover effects on the
    // revealed elements respond instantly instead of inheriting the stagger.
    const show = () => {
      if (el.classList.contains("on")) return;
      el.classList.add("on");
      settleTimer = setTimeout(() => el.classList.add("settled"), opts.settleMs ?? 1200);
    };
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("on", "settled");
      return;
    }
    // Reveals that start fully clipped (wipe, wipeUp, maskUp) never register as
    // intersecting, so they would never fire below the fold. Watch their
    // (unclipped) parent instead.
    const target = (opts.clipped && el.parentElement) || el;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          show();
          io.disconnect();
        }
      });
    }, { threshold: opts.clipped ? 0 : (opts.threshold ?? REVEAL_THR), rootMargin: opts.rootMargin || "0px 0px -8% 0px" });
    io.observe(target);
    // Fallback — if already in viewport at observe time, fire immediately.
    // Guards against IO callback skipping initial intersection in some contexts.
    const r = target.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      show();
      io.disconnect();
    }
    return () => { io.disconnect(); clearTimeout(settleTimer); };
  }, []);
  return ref;
}

/* Reveal — single primitive */
function Reveal({ kind = "rise", delay = 0, stagger, threshold, as = "div", style, children, ...rest }) {
  const count = stagger ? React.Children.count(children) : 0;
  const ref = useReveal({
    threshold,
    clipped: kind === "wipe" || kind === "wipeUp" || kind === "maskUp",
    settleMs: (delay || 0) + count * (stagger || 0) + 1300,
  });
  const Tag = as;
  const inner = stagger
    ? React.Children.map(children, (c, i) =>
        React.isValidElement(c)
          ? React.cloneElement(c, { style: { ...(c.props.style || {}), transitionDelay: `${i * stagger}ms` } })
          : c
      )
    : children;
  return (
    <Tag
      ref={ref}
      data-rv={kind}
      style={{ ...(style || {}), transitionDelay: delay ? `${delay}ms` : undefined }}
      {...rest}
    >
      {inner}
    </Tag>
  );
}

/* CountUp — animates from 0 → target when in view. Supports prefix/suffix. */
function CountUp({ to, prefix = "", suffix = "", duration = 1400, decimals = 0, style }) {
  const ref = React.useRef(null);
  const [v, setV] = React.useState(0);
  const [started, setStarted] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(to);
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting && !started) {
          setStarted(true);
          io.unobserve(el);
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setV(to * eased);
            if (t < 1) requestAnimationFrame(tick);
            else setV(to);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  const fmt = decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString();
  return <span ref={ref} style={style}>{prefix}{fmt}{suffix}</span>;
}

/* Parallax — slow vertical drift while element is in viewport */
function Parallax({ amount = 60, children, style }) {
  const ref = React.useRef(null);
  const [y, setY] = React.useState(0);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const center = r.top + r.height / 2;
      const progress = (vh / 2 - center) / (vh + r.height); // -0.5 .. 0.5
      setY(progress * amount);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { update(); raf = 0; }); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [amount]);
  return <div ref={ref} style={{ ...(style || {}), transform: `translate3d(0, ${y}px, 0)`, willChange: "transform" }}>{children}</div>;
}

/* MaskWords — split a string into spans, each maskUp-revealed in sequence.
   Each word gets an outer inline-block wrapper with overflow:hidden that
   acts as the mask; the inner Reveal translates up from 110% below.
   The mask gets a little padding below and to the right so descenders
   (y/g/p/q) and italic overhangs aren't cropped, with matching negative
   margins so line spacing still follows the h-element's own lineHeight.
   verticalAlign is baseline so each word sits naturally on the line. */
function MaskWords({ text, stagger = 60, style, lineHeight = 0.9 }) {
  const words = (text || "").split(/(\s+)/);
  return (
    <span style={{ ...(style || {}), display: "inline" }}>
      {words.map((w, i) => {
        if (/^\s+$/.test(w)) return w;
        return (
          <span key={i} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "baseline", lineHeight, padding: "0 0.08em 0.22em 0", margin: "0 -0.08em -0.22em 0" }}>
            <Reveal kind="maskUp" delay={i * stagger} as="span" style={{ display: "inline-block" }}>
              {w}
            </Reveal>
          </span>
        );
      })}
    </span>
  );
}

Object.assign(window, { useReveal, Reveal, CountUp, Parallax, MaskWords });

/* No widows in display headlines. After layout (and on resize), any Fraunces
   h1/h2 whose last line would hold a single word gets its last two words glued
   with a non-breaking space, so a short line never sits alone. Headlines with
   deliberate <br>s or block-level parts are left as designed. */
(function bwNoWidows() {
  if (typeof window === "undefined" || window.__bwNoWidows) return;
  window.__bwNoWidows = true;
  const NBSP = " ";
  const fix = (h) => {
    if (h.querySelector("br")) return;
    if ([...h.querySelectorAll("*")].some((c) => getComputedStyle(c).display === "block")) return;
    // Find the last whitespace run that separates two words.
    const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) texts.push(walker.currentNode);
    for (let i = texts.length - 1; i >= 0; i--) {
      const t = texts[i];
      const trimmedEnd = t.data.replace(/\s+$/, "");
      const idx = trimmedEnd.search(/\s(?=\S*$)/);
      const before = texts.slice(0, i).some((x) => /\S/.test(x.data)) || /\S\s+\S/.test(trimmedEnd);
      if (idx > 0 && /\S/.test(trimmedEnd.slice(0, idx))) {
        t.data = trimmedEnd.slice(0, idx) + NBSP + trimmedEnd.slice(idx + 1) + t.data.slice(trimmedEnd.length);
        return;
      }
      if (/^\s+$/.test(t.data) && before) { t.data = NBSP; return; }
      // The gap sits at the start of this node (e.g. " partners." after an <em>).
      if (idx === 0 && before) { t.data = NBSP + t.data.replace(/^\s+/, ""); return; }
      if (/\S/.test(t.data)) continue;
    }
  };
  let raf = 0;
  const run = () => {
    raf = 0;
    document.querySelectorAll("h1, h2").forEach((h) => {
      if (!/Fraunces/.test(h.getAttribute("style") || "")) return;
      if (h.textContent.trim().split(/\s+/).length < 4) return;
      fix(h);
    });
  };
  const schedule = () => { if (!raf) raf = requestAnimationFrame(run); };
  const start = () => {
    [400, 1200, 2500].forEach((ms) => setTimeout(schedule, ms));
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", schedule);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
