#!/usr/bin/env node
// Picks one narration take per scene: the most expressive take (tools/expressive_takes.py score)
// that Whisper hears as the script. Transcribes the top takes of every scene in one whisper-cli
// run (the model loads once), compares each transcript with the scene's TTS text, and records the
// choice in takes-log.json ("chosen", "whisper"). Number tokens are skipped in the comparison,
// because Whisper writes them as digits.
//
//   node tools/pick-takes.mjs [--top 2] [--scene <id> ...]     (run from the HyperFrames project root;
//                                                                HYPERFRAMES_WHISPER_PATH must be set)

import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const argv = process.argv.slice(2);
const TOP = Number(argv[argv.indexOf("--top") + 1] || 0) || 2;
const ONLY = argv.flatMap((a, i) => (a === "--scene" ? [argv[i + 1]] : []));
const RAW = resolve("../../../content/it/mot-ngay-lap-trinh-vien/audio/tts-raw");
const LOGP = join(RAW, "takes-log.json");
const LOG = JSON.parse(readFileSync(LOGP, "utf8"));
const WHISPER = process.env.HYPERFRAMES_WHISPER_PATH;
const MODEL = join(homedir(), ".cache/hyperframes/whisper/models/ggml-large-v3-turbo.bin");
if (!WHISPER || !existsSync(WHISPER)) throw new Error("HYPERFRAMES_WHISPER_PATH is not set");

const words = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N} ]+/gu, " ").split(/\s+/).filter(Boolean);
// Whisper spells the borrowed words its own way; count these as heard
const SAME = { code: ["cốt", "cot", "côt", "coi", "cốc"], ai: ["ai"], ây: ["ây", "ay", "ấy", "ai"], i: ["i", "y"], meo: ["meo", "mail", "mèo"], phai: ["phai", "file", "phải"], oép: ["oép", "web", "wep", "quét"], ti: ["ti", "ty", "tí"] };
function match(want, got) {
  const w = words(want).filter((x) => !/\d/.test(x)), g = words(got);
  const pool = [...g];
  let hit = 0;
  for (const x of w) {
    const alts = [x, ...(SAME[x] ?? [])];
    const k = pool.findIndex((y) => alts.includes(y));
    if (k >= 0) { hit++; pool.splice(k, 1); }
  }
  const extra = pool.filter((y) => !/\d/.test(y) && !["giờ", "phần", "trăm", "h"].includes(y)).length;
  return { ratio: hit / Math.max(1, w.length), extra };
}

const jobs = [];
for (const [nn, e] of Object.entries(LOG)) {
  if (ONLY.length && !ONLY.includes(e.sceneId)) continue;
  const ranked = [...e.candidates].sort((a, b) => b.score - a.score).slice(0, TOP);
  for (const c of ranked) jobs.push({ nn, c, file: join(RAW, "_takes", c.file) });
}
console.log(`transcribing ${jobs.length} takes…`);
for (const j of jobs) rmSync(j.file + ".txt", { force: true });
const args = ["-m", MODEL, "-l", "vi", "-t", "12", "-np", "-nt", "-bs", "2", "-bo", "2", "-otxt", ...jobs.flatMap((j) => ["-f", j.file])];
const res = spawnSync(WHISPER, args, { encoding: "utf8", maxBuffer: 1 << 26 });
if (res.status !== 0) throw new Error("whisper-cli failed: " + res.stderr?.slice(-2000));

for (const j of jobs) {
  const got = existsSync(j.file + ".txt") ? readFileSync(j.file + ".txt", "utf8").trim() : "";
  j.c.whisper = { heard: got, ...match(LOG[j.nn].ttsText, got) };
  rmSync(j.file + ".txt", { force: true });
}
for (const [nn, e] of Object.entries(LOG)) {
  if (ONLY.length && !ONLY.includes(e.sceneId)) continue;
  const heard = e.candidates.filter((c) => c.whisper);
  const good = heard.filter((c) => c.whisper.ratio >= 0.88 && c.whisper.extra <= 1).sort((a, b) => b.score - a.score);
  const pick = good[0] ?? [...heard].sort((a, b) => b.whisper.ratio - a.whisper.ratio || a.whisper.extra - b.whisper.extra)[0];
  e.chosen = pick.take;
  e.chosenOk = !!good.length;
  console.log(`[${nn}] ${e.sceneId}: take ${pick.take} ${e.chosenOk ? "ok" : "CHECK"}  match ${(pick.whisper.ratio * 100).toFixed(0)}% extra ${pick.whisper.extra}  | ${pick.whisper.heard}`);
}
writeFileSync(LOGP, JSON.stringify(LOG, null, 2));
