# Boondock Walker — site notes for Claude

## Voice & tone

The bureau's voice is **conversational and approachable**.

- Avoid copy that reads as **clinical** (label-y, terse fragments, "Our X practice.").
- Avoid copy that reads as **punchy / manifesto** (staccato three-fragment riffs, dry rhetorical contrasts).
- Write in full sentences with natural rhythm. Let ideas breathe.
- Confident but warm. Specific without sounding like a brochure.
- We can be witty, but never hard-sell or dramatic.
- When tempted to write a one-line zinger, ask whether a fuller sentence would land more honestly.
- **Don't sell too hard.** No hype, no "transform your business," no closing-line pressure. The work speaks; we describe it plainly. If a sentence is trying to convince, soften it until it just informs.

If a draft sounds like it could be on the back of a B2B brochure or in a startup manifesto, rewrite it.

## Eyebrows

Eyebrows (the small mono labels above headlines) are part of the brand's technical, field-manual feel, but use them **sparingly**, not on every section.

- **Keep:** page mastheads (e.g. "Vol. XII · BDW Field Manual", "About the model · Cleveland 41.49°N"), labels that name something the headline doesn't ("The Lab", "Form 04-T · Brand Triage", "Featured case", "Co-Founder & President"), and status/metadata tags ("Tool 01 · Live", "Spec. 01 · In trial", "Pillar 01").
- **Drop:** eyebrows that just restate their headline ("Services" over "What you can hire us for", "Start" over a CTA headline).
- **§ section numbers** only where they do a job: case studies (they drive the case index) and the Brand Triage form steps. Not on other marketing pages.

## Headlines (don't let them drift)

- Never change headline leading, size or width with a site-wide rule. Fix the specific headline instead.
- Display headlines (page heroes, mastheads, case-study heroes) carry `data-tight` so they keep their designed leading exactly.
- Before merging any layout or container change, compare every large headline's line count and leading against the previous version at 1512px and 1920px, and fix any that changed.

## Field Notes (blog) art

Post images are generated in code: `scripts/field-notes-art/gen.html` (+ `render.js`). The current set is the `*O` functions (vesperO, tuesdayO, arcO, unagencyO).

- Simple line drawings (a starburst, a cracked wall, an arc, orbits) centred on a deep, flat ground, drawn with **bold strokes** (about 7–10px on the 2400px canvas) and a single accent colour.
- Behind each drawing sits one flat **focus shape** (a disc, a dome) in the ground colour nudged 6–8% toward chalk, marking the area of focus. Keep it flat: no blur or gradient.
- Finish every image with the fine, even film grain (`finish()`). No mottling, vignettes, glows or blur; those read as dirty.
- Grounds are deep colours that vary per post; line accents use brand tokens (brass, clay, chalk).
- Each image says something about its post. Keep the subject in the middle ~1300px of the 2400×1050 canvas (cards crop the sides). Export 1600px wide webp, and bump the file version so browsers fetch the new image.

## House terminology

- The firm is a **bureau**, not an agency.
- "Bench" refers only to the team — never use as a metaphor for catalog/sandbox.
- Email everywhere: **hello@boondockwalker.com**.
- Don't quantify engagements (avoid "X engagements since 2015"). "12 selected cases" / "12 featured cases" is fine.
- **Vesper** is an *AI-guided brand foundation builder* (a tool/app). It is not itself a brand foundation.

## Practice colours (fixed — never change)

The three pillars always use the same colour everywhere on the site (pills, tags, filters, headings, accents):

- **Brand** — clay `#C44A2A` (`BW.clay`)
- **Demand** — plum `#5E2638` (`BW.plum`)
- **Lab** — forest green `#2E4626` (`BW.forest`; `BW.forest300` only for text on dark backgrounds)

Brass/gold is never a practice colour. Other tags (e.g. Field Notes "Voice", "Receipts") must not reuse these three.

## Bob (the Brand Agent mascot)

- Bob is a **utility, not the brand**. Show him only at a small size, as a little helper tucked into a corner (the site guide, the team-card Bobs, the hero's lower right).
- Never make him a hero centrepiece, a large illustration, or a logo-like mark. If a placement makes him the first thing you notice, shrink or tuck him.
