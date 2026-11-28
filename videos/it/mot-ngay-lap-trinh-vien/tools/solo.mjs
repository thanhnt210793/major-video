#!/usr/bin/env node
// Preview a few frames on their own, without touching the real project: generates only those frames
// into <out>/compositions/frames, writes <out>/index.html with them back to back (storyboard durations,
// no audio, no transitions), copies the fonts, then optionally snapshots them. Several people can
// work on different frames at once, each with their own <out>.
//
//   node tools/solo.mjs --out <dir> --only id,id,... [--at 0.3,1.5,-0.3] [--narration]
//
// --at: frame-relative times captured for every frame (a negative time counts back from the frame's end);
// stills land in <out>/snaps/<NN-id>@<t>.png. --narration also prints each frame's narration and word timings.
// Run from the HyperFrames project root.

import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const argv = process.argv.slice(2);
const flag = (n) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : undefined; };
const OUT = resolve(flag("out") ?? "");
const ONLY = (flag("only") ?? "").split(",").filter(Boolean);
const AT = flag("at") ? flag("at").split(",").map(Number) : [];
if (!flag("out") || !ONLY.length) throw new Error("usage: node tools/solo.mjs --out <dir> --only id,id [--at 0.3,1.5,-0.3]");

rmSync(join(OUT, "compositions"), { recursive: true, force: true });
mkdirSync(join(OUT, "compositions", "frames"), { recursive: true });
execFileSync("node", ["tools/gen-frames.mjs"], { stdio: "inherit", env: { ...process.env, FRAMES_ONLY: ONLY.join(","), FRAMES_OUT: join(OUT, "compositions", "frames") } });
if (!existsSync(join(OUT, "assets", "fonts"))) cpSync("assets/fonts", join(OUT, "assets", "fonts"), { recursive: true });
for (const f of ["hyperframes.json", "meta.json"]) cpSync(f, join(OUT, f));

const { SB, META } = await import("./common.mjs");
const N = (id) => SB.scenes.findIndex((s) => s.id === id) + 1;
let t = 0;
const rows = ONLY.map((id, k) => { const n = N(id), d = SB.scenes[n - 1].duration, r = { id, n, fid: `${String(n).padStart(2, "0")}-${id}`, start: Math.round(t * 1000) / 1000, d, k }; t += d; return r; });
const total = Math.round(t * 1000) / 1000;
writeFileSync(join(OUT, "index.html"), `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
    <style>* { margin: 0; padding: 0; box-sizing: border-box; } html, body { width: 1080px; height: 1920px; overflow: hidden; background: #000; }
      #root { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #0F1E33; } .scene { position: absolute; inset: 0; width: 100%; height: 100%; }</style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${total}" data-width="1080" data-height="1920">
${rows.map((r) => `      <div id="el-${r.fid}" class="scene" data-composition-id="${r.fid}" data-composition-src="compositions/frames/${r.fid}.html" data-start="${r.start}" data-duration="${r.d}" data-track-index="${r.k % 2}"></div>`).join("\n")}
    </div>
    <script>window.__timelines = window.__timelines || {}; const tl = gsap.timeline({ paused: true }); window.__timelines["main"] = tl;</script>
  </body>
</html>
`);
for (const r of rows) {
  console.log(`${r.fid.padEnd(22)} solo ${r.start}–${Math.round((r.start + r.d) * 1000) / 1000} s (${r.d} s)`);
  if (argv.includes("--narration")) {
    const s = SB.scenes[r.n - 1], v = META.voices.find((x) => x.frame === r.n);
    console.log(`   narration: ${s.narration}`);
    console.log(`   words: ${v ? v.words.map((w) => `${w.text}@${Math.round(w.start * 100) / 100}`).join(" ") : "(no voice yet — cue() falls back to shares of the duration)"}`);
  }
}

if (AT.length) {
  const snaps = join(OUT, "snaps");
  rmSync(snaps, { recursive: true, force: true });
  const times = [], names = [];
  for (const r of rows) for (const a of AT) {
    const rel = Math.min(r.d - 0.02, Math.max(0, a < 0 ? r.d + a : a));
    times.push(Math.round((r.start + rel) * 1000) / 1000);
    names.push(`${r.fid}@${Math.round(rel * 100) / 100}`);
  }
  execFileSync(process.platform === "win32" ? "npx.cmd" : "npx", ["--yes", "hyperframes@0.8.207", "snapshot", OUT, "--at", times.join(","), "--no-end", "--keep", "-o", snaps], { stdio: "inherit", shell: process.platform === "win32" });
  // --keep names stills at-<seconds>s.png; rename them to <frame>@<frame-relative time>.png
  const fmt = (x) => String(Math.round(x * 1000) / 1000);
  times.forEach((tt, i) => { const f = join(snaps, `at-${fmt(tt)}s.png`); if (existsSync(f)) renameSync(f, join(snaps, `${names[i]}.png`)); });
  console.log(`stills: ${readdirSync(snaps).filter((f) => f.endsWith(".png")).map((f) => join(snaps, f)).join("\n        ")}`);
}
