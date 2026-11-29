#!/usr/bin/env node
// Sets each scene's duration in content/.../storyboard.json from its narration WAV: the voice plus
// a tail, longer where the scene keeps going after the narration (a cliffhanger message, a
// thumbs-up, the closing question), and never shorter than a card needs to be read.
// Recomputes `start` and `durationSeconds`, so the storyboard matches the build (career-build).
//
//   node tools/fit-durations.mjs        (run from the HyperFrames project root, after tools/make-voice.mjs)

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const SBP = "../../../content/it/mot-ngay-lap-trinh-vien/storyboard.json";
const SB = JSON.parse(readFileSync(SBP, "utf8"));
const dur = (f) => parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString());
// tail after the narration (s): default 0.6
const TAIL = {
  hook: 0.3, "ban-do": 1.0, "vao-may": 1.6, "vong-doi": 0.8, "buoc-5-7": 1.2, "giai-phap": 1.1, "debug-buoc-3": 0.8, "chay-lai": 1.0, "nhin-lai": 2.0,
  "khach-bao": 0.9, "kiem-chung": 0.8, "sua-loi": 0.9, "tao-pr": 1.0, "cuoi-ngay": 1.7,
  "kho-khan-3": 1.3, "kho-khan-4": 1.0, "thuan-loi-3": 1.8, "gioi-do-1": 0.9, "gioi-do-2": 0.9, "hai-huong": 0.7, "tram-trieu": 1.1, "ra-nuoc-ngoai": 1.9, "bat-dau": 0.9, question: 2.4, "luu-y-luong": 0.9,
};
// shortest a scene may be (s): cards and rungs need reading time
const MIN = { default: 4.6, card: 5.4 };
const CARDS = new Set(["kho-khan-1", "kho-khan-2", "kho-khan-3", "kho-khan-4", "thuan-loi-1", "thuan-loi-2", "thuan-loi-3", "hoc-ai-du-lieu", "hoc-cao-dang", "ky-nang-1", "ky-nang-2", "ky-nang-3", "bat-dau"]);
const ceil1 = (x) => Math.ceil(x * 10 - 1e-6) / 10;

let t = 0;
SB.scenes.forEach((s, i) => {
  const v = dur(`assets/voice/${String(i + 1).padStart(2, "0")}.wav`);
  const d = ceil1(Math.max(v + (TAIL[s.id] ?? 0.6), s.part === "hook" && i === 0 ? 0 : CARDS.has(s.id) ? MIN.card : MIN.default));
  s.start = Math.round(t * 10) / 10;
  s.duration = d;
  t += d;
  console.log(`${String(i + 1).padStart(2, "0")} ${s.id.padEnd(16)} voice ${v.toFixed(2)}s → ${d}s`);
});
SB.durationSeconds = Math.round(t * 10) / 10;
writeFileSync(SBP, JSON.stringify(SB, null, 2) + "\n");
console.log(`total ${SB.durationSeconds}s (${Math.floor(SB.durationSeconds / 60)} min ${Math.round(SB.durationSeconds % 60)} s)`);
