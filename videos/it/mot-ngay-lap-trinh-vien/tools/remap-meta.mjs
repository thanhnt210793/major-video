#!/usr/bin/env node
// Rebuilds audio_meta.json after scenes were added, removed or re-voiced, without re-transcribing
// the scenes whose narration didn't change: their Whisper word timings are carried over from the
// previous audio_meta.json (matched by scene id, renumbered to the new frame order); only the scenes
// listed with --redo are transcribed (scripts/build-audio-meta.mjs on a temporary storyboard).
//
//   node tools/remap-meta.mjs --old-meta <prev audio_meta.json> --old-storyboard <prev storyboard.json> --redo id,id,...
//
// Run from the HyperFrames project root, after tools/make-voice.mjs. HYPERFRAMES_WHISPER_PATH must be set.

import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const argv = process.argv.slice(2);
const flag = (n) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : undefined; };
const SBP = resolve("../../../content/it/mot-ngay-lap-trinh-vien/storyboard.json");
const SB = JSON.parse(readFileSync(SBP, "utf8"));
const OLD = JSON.parse(readFileSync(flag("old-meta"), "utf8"));
const OLDSB = JSON.parse(readFileSync(flag("old-storyboard"), "utf8"));
const REDO = new Set((flag("redo") ?? "").split(",").filter(Boolean));
const prev = JSON.parse(readFileSync("audio_meta.json", "utf8"));
const dur = (f) => Math.round(parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString()) * 1000) / 1000;
const nn = (i) => String(i).padStart(2, "0");

const voices = [];
const redo = [];
SB.scenes.forEach((s, i) => {
  const frame = i + 1, path = `assets/voice/${nn(frame)}.wav`;
  if (REDO.has(s.id)) { redo.push({ s, frame, path }); return; }
  const k = OLDSB.scenes.findIndex((x) => x.id === s.id);
  const v = OLD.voices.find((x) => x.frame === k + 1);
  if (k < 0 || !v) throw new Error(`no previous timings for ${s.id}: add it to --redo`);
  voices.push({ ...v, frame, path, duration_s: dur(path) });
});
if (redo.length) {
  const tmp = mkdtempSync(join(tmpdir(), "remap-meta-"));
  mkdirSync(join(tmp, "assets/voice"), { recursive: true });
  redo.forEach((r, j) => copyFileSync(r.path, join(tmp, `assets/voice/${nn(j + 1)}.wav`)));
  const sbTmp = join(tmp, "storyboard.json");
  writeFileSync(sbTmp, JSON.stringify({ ...SB, scenes: redo.map((r) => r.s) }, null, 2));
  execFileSync("node", [resolve("../../../scripts/build-audio-meta.mjs"), "--storyboard", sbTmp, "--hyperframes", tmp], { stdio: "inherit" });
  const got = JSON.parse(readFileSync(join(tmp, "audio_meta.json"), "utf8"));
  redo.forEach((r, j) => { const v = got.voices.find((x) => x.frame === j + 1); voices.push({ ...v, frame: r.frame, path: r.path }); });
  rmSync(tmp, { recursive: true, force: true });
}
voices.sort((a, b) => a.frame - b.frame);
writeFileSync("audio_meta.json", JSON.stringify({ bgm: prev.bgm ?? null, bgm_pending: false, voices, sfx: [] }, null, 2) + "\n");
console.log(`audio_meta.json: ${voices.length} voices (${voices.length - redo.length} carried over, ${redo.length} transcribed)`);
