#!/usr/bin/env node
// Review sheets for self-QA: snapshots chosen moments of the project (or frames of a rendered MP4)
// and tiles them 4 × 2 into JPEG contact sheets, labelled with scene number and time.
//
//   node tools/sheet.mjs --scenes 1-8 [--at start,mid,end] [--out snapshots/sheets]
//   node tools/sheet.mjs --times 1.0,2.5,30 [--mp4 renders/x.mp4]
//
// Run from the HyperFrames project root (ffmpeg on PATH).

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { SB } from "./common.mjs";

const argv = process.argv.slice(2);
const flag = (n, d) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : d; };
const OUT = flag("out", "snapshots/sheets"), MP4 = flag("mp4");
const r2 = (n) => Math.round(n * 100) / 100;
let shots = [];
if (flag("times")) shots = flag("times").split(",").map(Number).map((t) => ({ t, label: `${t}s` }));
else {
  const [a, b] = flag("scenes", `1-${SB.scenes.length}`).split("-").map(Number);
  const at = flag("at", "early,late").split(",");
  for (let n = a; n <= (b || a); n++) {
    const s = SB.scenes[n - 1];
    for (const k of at) {
      const t = k === "start" ? s.start + 0.05 : k === "early" ? s.start + Math.min(1.6, s.duration * 0.3) : k === "mid" ? s.start + s.duration / 2 : k === "late" ? s.start + s.duration * 0.78 : s.start + s.duration - 0.12;
      shots.push({ t: r2(t), label: `${n} ${s.id} ${r2(t - s.start)}s` });
    }
  }
}
const RAW = join(OUT, "raw");
rmSync(RAW, { recursive: true, force: true }); mkdirSync(RAW, { recursive: true });
if (MP4) {
  shots.forEach((s, i) => execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-ss", String(s.t), "-i", MP4, "-frames:v", "1", join(RAW, `${String(i).padStart(3, "0")}.png`)]));
} else {
  execFileSync("npx", ["--yes", "hyperframes@0.8.207", "snapshot", ".", "--at", shots.map((s) => s.t).join(","), "--no-end", "--keep", "-o", RAW], { stdio: "ignore", shell: true, timeout: 900000 });
}
const files = MP4 ? readdirSync(RAW).sort() : shots.map((s) => `at-${String(s.t)}s.png`);
const PER = 8;
for (let p = 0; p * PER < shots.length; p++) {
  const part = shots.slice(p * PER, p * PER + PER);
  const ins = [], filt = [];
  part.forEach((s, i) => {
    const f = join(RAW, files[p * PER + i]);
    if (!existsSync(f)) { console.warn("missing", f); return; }
    ins.push("-i", f);
    filt.push(`[${ins.length / 2 - 1}:v]scale=405:720,drawtext=fontfile=assets/fonts/BeVietnamPro-Bold.ttf:text='${s.label.replace(/[':]/g, "")}':x=8:y=8:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.6[v${ins.length / 2 - 1}]`);
  });
  const n = ins.length / 2;
  const layout = Array.from({ length: n }, (_, i) => `${(i % 4) * 405}_${Math.floor(i / 4) * 720}`).join("|");
  const out = join(OUT, `sheet-${String(p + 1).padStart(2, "0")}.jpg`);
  execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...ins, "-filter_complex", `${filt.join(";")};${Array.from({ length: n }, (_, i) => `[v${i}]`).join("")}xstack=inputs=${n}:layout=${layout}:fill=black`, "-q:v", "3", out]);
  console.log(out);
}
