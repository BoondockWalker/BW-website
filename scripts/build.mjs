#!/usr/bin/env node
/*
  Production build for boondockwalker.com.

  The repo stays exactly as it is for editing: pages load .jsx through
  Babel in the browser, which is handy for quick changes and previews.
  For the live site this script makes a copy in _site/ where:

    - every <script type="text/babel"> (external or inline) is compiled
      ahead of time with the SAME Babel version and the same default
      settings Babel uses in the browser ("react" + "env" presets and its
      default plugins), written to js/*.js and loaded with `defer` so the
      execution order is unchanged;
    - React and ReactDOM switch from the development builds on unpkg to
      the production builds, served from /vendor;
    - the in-browser Babel compiler (about 3 MB) is no longer loaded.

  Nothing about the design or behaviour changes; pages just arrive ready
  to run. Usage:  npm ci && node scripts/build.mjs   (output: _site/)
*/
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const Babel = require("@babel/standalone");

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "_site");

// Never publish build tooling, the Cloudflare worker source, or notes.
const SKIP = new Set([
  "_site", "node_modules", ".git", ".github", "scripts", "worker",
  "package.json", "package-lock.json", "CLAUDE.md", "CHANGELOG.md", "README.md", ".gitignore",
]);

function copyTree(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const name of fs.readdirSync(src)) {
    if (SKIP.has(name) || name === ".DS_Store") continue;
    const s = path.join(src, name), d = path.join(dst, name);
    const st = fs.statSync(s);
    if (st.isDirectory()) copyTree(s, d);
    else fs.copyFileSync(s, d);
  }
}

// Mirror @babel/standalone's buildBabelOptions() for classic script tags.
function compile(code, filename, presetsAttr) {
  const presets = presetsAttr ? presetsAttr.split(",").map((p) => p.trim()).filter(Boolean) : ["react", "env"];
  const plugins = ["transform-class-properties", "transform-object-rest-spread", "transform-flow-strip-types"];
  return Babel.transform(code, {
    filename,
    presets,
    plugins,
    sourceMaps: false,
    targets: { browsers: undefined },
  }).code;
}

const hash = (s) => crypto.createHash("sha1").update(s).digest("hex").slice(0, 10);

fs.rmSync(OUT, { recursive: true, force: true });
copyTree(ROOT, OUT);
fs.mkdirSync(path.join(OUT, "js"), { recursive: true });
fs.mkdirSync(path.join(OUT, "vendor"), { recursive: true });

// React production builds (same version the pages pin on unpkg).
for (const [pkg, file] of [["react", "react.production.min.js"], ["react-dom", "react-dom.production.min.js"]]) {
  fs.copyFileSync(path.join(path.dirname(require.resolve(`${pkg}/package.json`)), "umd", file), path.join(OUT, "vendor", file));
}

const compiled = new Map(); // "file|presets" -> output path
let pages = 0, externals = 0, inlines = 0;

for (const page of fs.readdirSync(ROOT).filter((f) => f.endsWith(".html"))) {
  let html = fs.readFileSync(path.join(ROOT, page), "utf8");
  if (!html.includes('type="text/babel"')) { continue; }
  pages++;

  // React dev UMD -> local production builds; drop in-browser Babel.
  html = html.replace(/<script[^>]+unpkg\.com\/react@[^"]+\/umd\/react\.development\.js"[^>]*><\/script>/g, '<script src="vendor/react.production.min.js"></script>');
  html = html.replace(/<script[^>]+unpkg\.com\/react-dom@[^"]+\/umd\/react-dom\.development\.js"[^>]*><\/script>/g, '<script src="vendor/react-dom.production.min.js"></script>');
  html = html.replace(/<script[^>]+unpkg\.com\/@babel\/standalone@[^"]+"[^>]*><\/script>\s*/g, "");

  // External Babel scripts.
  html = html.replace(/<script type="text\/babel"((?:\s+data-presets="[^"]*")?)\s+src="([^"]+)"\s*><\/script>/g, (m, attrs, src) => {
    const presets = (attrs.match(/data-presets="([^"]*)"/) || [])[1] || "";
    const file = src.split("?")[0];
    const key = `${file}|${presets}`;
    if (!compiled.has(key)) {
      const code = fs.readFileSync(path.join(ROOT, file), "utf8");
      const out = compile(code, file, presets);
      const name = `js/${path.basename(file).replace(/\.jsx?$/, "")}${presets ? "." + hash(presets) : ""}.${hash(out)}.js`;
      fs.writeFileSync(path.join(OUT, name), out);
      compiled.set(key, name);
      externals++;
    }
    return `<script defer src="${compiled.get(key)}"></script>`;
  });

  // Inline Babel scripts -> external deferred files (inline scripts can't defer).
  let n = 0;
  html = html.replace(/<script type="text\/babel"((?:\s+data-presets="[^"]*")?)>([\s\S]*?)<\/script>/g, (m, attrs, code) => {
    const presets = (attrs.match(/data-presets="([^"]*)"/) || [])[1] || "";
    const out = compile(code, `${page}#inline-${n}`, presets);
    const name = `js/${page.replace(/\.html$/, "")}.inline-${n++}.${hash(out)}.js`;
    fs.writeFileSync(path.join(OUT, name), out);
    inlines++;
    return `<script defer src="${name}"></script>`;
  });

  if (html.includes('type="text/babel"')) throw new Error(`${page}: a text/babel script was not converted`);
  fs.writeFileSync(path.join(OUT, page), html);
}

// Staging: if this build isn't for the live domain (per CNAME), put a plain
// noindex tag in every page that doesn't already have a robots tag. The
// pages' inline hostname check covers the same case before the build runs.
const LIVE = /^(www\.)?boondockwalker\.com$/;
const host = fs.existsSync(path.join(ROOT, "CNAME")) ? fs.readFileSync(path.join(ROOT, "CNAME"), "utf8").trim() : "";
let noindexed = 0;
if (!LIVE.test(host)) {
  const walk = (dir) => {
    for (const name of fs.readdirSync(dir)) {
      const f = path.join(dir, name);
      if (fs.statSync(f).isDirectory()) { walk(f); continue; }
      if (!name.endsWith(".html")) continue;
      const html = fs.readFileSync(f, "utf8");
      if (/<meta name="robots"/.test(html)) continue;
      fs.writeFileSync(f, html.replace(/<head>/i, '<head>\n<meta name="robots" content="noindex">'));
      noindexed++;
    }
  };
  walk(OUT);
  console.log(`Not the live domain (CNAME: ${host || "none"}): added noindex to ${noindexed} pages`);
}

console.log(`Built ${pages} pages: ${externals} shared scripts and ${inlines} page scripts compiled -> _site/`);
