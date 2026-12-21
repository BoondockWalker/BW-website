/* Renders the Field Notes post images from gen.html.
   Usage (from this folder):  node render.js vesper,tuesday
   Then export for the site, e.g.:
     convert tuesday.png -resize 1600x -quality 76 -define webp:method=6 ../../assets/field-notes/<slug>-v3.webp
   Add a new piece by writing a function in gen.html and listing it in ARTS. */
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 2400, height: 1050 } });
  for (const a of (process.argv[2] || 'vesper,tuesday,arc,unagency').split(',')) {
    await p.goto('file://' + process.cwd() + '/gen.html?art=' + a); await p.waitForTimeout(500);
    await p.screenshot({ path: a + '.png' }); }
  await b.close(); })();
