/* global window */
/* Field Notes — archive content. 18 notes + tags + authors. */

const FN_TAGS = [
  { key: "Brand",     color: "#C44A2A", short: "Brand" },
  { key: "Demand",    color: "#5E2638", short: "Demand" },
  { key: "Lab",       color: "#2E4626", short: "Lab" },
  { key: "Voice",     color: "#3F6976", short: "Voice" },
];

const FN_AUTHORS = {
  "M. Nead":    { initials: "MN", role: "Principal" },
  "M. Kade":    { initials: "MK", role: "Demand Lead" },
  "J. Ortiz":   { initials: "JO", role: "Lab" },
  "S. Reaves":  { initials: "SR", role: "Strategy" },
  "P. Doyle":   { initials: "PD", role: "Editorial" },
};

const FN_NOTES = [
  { slug: "introducing-vesper", issue: "No 22", date: "May 21 · 2026", kicker: "Lab / Announcement", title: "Introducing Vesper. An AI-guided brand foundation builder for founders and small businesses.", dek: "An AI-guided brand foundation builder from Boondock Walker. Built for the founders and small business owners who aren't ready for a full bureau engagement, but are ready to build something that lasts.", author: "M. Nead", minutes: 6, tag: "Lab", art: "lab", size: "L", featured: true, image: "assets/field-notes/vesper-v6.webp", imageAlt: "Vesper mark: a bold brass starburst with dotted cardinal points, set on a slightly lighter disc on a textured deep-navy ground" },
  { slug: "brand-foundations-fail-tuesday", issue: "No 21", date: "May 20 · 2026", kicker: "Brand / Long read", title: "Most brand foundations fail on a Tuesday.", dek: "Built to win the presentation. Not to survive the workday.", author: "M. Nead",  minutes: 5, tag: "Brand",    art: "tuesday",  size: "L", image: "assets/field-notes/brand-foundations-fail-tuesday-v9.webp", imageAlt: "Two sections of brick wall drawn in bold grey lines on a textured charcoal ground, split by a jagged clay-red crack that has pushed the right side out of line" },
  { slug: "arc-that-closes",          issue: "No 20", date: "May 13 · 2026", kicker: "Voice / Long read",  title: "The story that closes. The story that wins awards.", dek: "Two kinds of stories. They look the same on paper. They do very different jobs.", author: "M. Nead",  minutes: 4, tag: "Voice",    art: "compass",  size: "L", image: "assets/field-notes/arc-that-closes-v6.webp", imageAlt: "Two story arcs on a textured plum ground from the same starting point: a faint dashed arc that drifts off toward a small award star, and a bold brass arc, framed by a soft dome, that moves through each beat and lands on a filled circle, with an arrow carrying on" },
  { slug: "seven-years-unagency",     issue: "No 19", date: "May 09 · 2026", kicker: "Operator's diary",   title: "The unagency, seven years in. What we learned, and what's next.", dek: "We bet on a model. The bet paid. The next one is bigger.", author: "M. Nead",  minutes: 4, tag: "Voice",    art: "compass",  size: "L", image: "assets/field-notes/seven-years-unagency-v6.webp", imageAlt: "Three dashed orbits in bold chalk lines around a marked core, set on a slightly lighter disc on a textured dark-teal ground, with a body travelling on each track" },
];

window.FN_NOTES = FN_NOTES;
window.FN_TAGS = FN_TAGS;
window.FN_AUTHORS = FN_AUTHORS;
