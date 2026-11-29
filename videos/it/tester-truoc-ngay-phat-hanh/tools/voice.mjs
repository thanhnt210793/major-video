#!/usr/bin/env node
// voice-raw/NN.wav (VieNeu output) -> assets/voice/NN.wav
//  1. inserts dramatic pauses at the gaps listed in tools/config.json "pauses" ({"07": [[atSec, addSec], ...]})
//  3. trims trailing silence to ~0.1 s (scene tails are set by tools/config.json pad, not by VieNeu tails)
//     (VieNeu reads "…" almost without a pause; the story needs real beats)
//  2. gain to -15 LUFS, then a -1.5 dB peak limiter (as in it/tester-manual-hay-auto tools/normalize-voice.sh)
// usage: node tools/voice.mjs [NN ...]   (from the HyperFrames project root; needs ffmpeg on PATH)
import { execFileSync, spawnSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";

const CFG = JSON.parse(readFileSync("tools/config.json", "utf8"));
const args = process.argv.slice(2);
const files = args.length ? args : readdirSync("voice-raw").filter((f) => f.endsWith(".wav")).map((f) => f.replace(".wav", ""));
const run = (a) => execFileSync("ffmpeg", a, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
const lufsOf = (f) => {
  const r = spawnSync("ffmpeg", ["-v", "info", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"], { encoding: "utf8" }).stderr;
  const m = [...r.matchAll(/^\s+I:\s+(-?[\d.]+) LUFS/gm)];
  return Number(m[m.length - 1][1]);
};
for (const n of files) {
  const inp = `voice-raw/${n}.wav`, tmp = `voice-raw/.${n}.paused.wav`, out = `assets/voice/${n}.wav`;
  const rate = execFileSync("ffprobe", ["-v", "error", "-select_streams", "a:0", "-show_entries", "stream=sample_rate", "-of", "csv=p=0", inp], { encoding: "utf8" }).trim();
  const P = (CFG.pauses?.[n] ?? []).slice().sort((a, b) => a[0] - b[0]);
  if (P.length) {
    // split at each point, concat with silence between
    const cuts = [0, ...P.map((p) => p[0])];
    let fc = "", labels = [];
    cuts.forEach((c, i) => {
      const end = i + 1 < cuts.length ? `:end=${cuts[i + 1]}` : "";
      fc += `[0:a]atrim=start=${c}${end},asetpts=PTS-STARTPTS[s${i}];`;
      labels.push(`[s${i}]`);
      if (i < P.length) { fc += `anullsrc=r=${rate}:cl=mono,atrim=duration=${P[i][1]}[z${i}];`; labels.push(`[z${i}]`); }
    });
    fc += `${labels.join("")}concat=n=${labels.length}:v=0:a=1[o]`;
    run(["-v", "error", "-y", "-i", inp, "-filter_complex", fc, "-map", "[o]", "-ac", "1", "-ar", rate, "-c:a", "pcm_s16le", tmp]);
  } else {
    run(["-v", "error", "-y", "-i", inp, "-ac", "1", "-c:a", "pcm_s16le", tmp]);
  }
  const I = lufsOf(tmp);
  const gain = -15 - I;
  run(["-v", "error", "-y", "-i", tmp, "-af", `areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.1,areverse,volume=${gain.toFixed(2)}dB,alimiter=limit=0.84:attack=2:release=40:level=disabled`, "-ar", rate, "-c:a", "pcm_s16le", out]);
  const d = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out], { encoding: "utf8" }).trim();
  console.log(`${n}: in ${I} LUFS, gain ${gain.toFixed(2)} dB, pauses ${JSON.stringify(P)} -> ${out} ${d}s, now ${lufsOf(out)} LUFS`);
}
