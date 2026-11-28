#!/usr/bin/env node
// Builds assets/voice/NN.wav for "mot-ngay-lap-trinh-vien" from the take chosen per scene by
// tools/pick-takes.mjs (content/.../audio/tts-raw/_takes/NN-tK.wav): trims the silence VieNeu
// leaves at both ends, then levels every line to one loudness. Records it in assets/voice/voice-build.json.
//
//   node tools/make-voice.mjs        (run from the HyperFrames project root; ffmpeg on PATH)

import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RAW = "../../../content/it/mot-ngay-lap-trinh-vien/audio/tts-raw";
const LOG = JSON.parse(readFileSync(`${RAW}/takes-log.json`, "utf8"));
const OUT = "assets/voice", TARGET = -14.6;
mkdirSync(OUT, { recursive: true });
const ff = (args) => execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args]);
const dur = (f) => parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString());
function integrated(f) {
  const { stderr } = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", f, "-af", "ebur128", "-f", "null", "-"], { encoding: "utf8" });
  const m = [...stderr.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].pop();
  return m ? parseFloat(m[1]) : null;
}
const TRIM = "silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.04,areverse,silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.1,areverse";

const lines = [];
for (const [nn, e] of Object.entries(LOG).sort()) {
  if (e.chosen == null) throw new Error(`${nn} ${e.sceneId}: no take chosen (run tools/pick-takes.mjs)`);
  const src = join(RAW, "_takes", `${nn}-t${e.chosen}.wav`), tmp = join(OUT, `${nn}.tmp.wav`), out = join(OUT, `${nn}.wav`);
  ff(["-i", src, "-af", TRIM, "-ac", "1", tmp]);
  const L = integrated(tmp), gain = L == null ? 0 : TARGET - L;
  ff(["-i", tmp, "-af", `volume=${gain.toFixed(2)}dB,alimiter=limit=0.95`, "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", out]);
  rmSync(tmp);
  const d = dur(out);
  const c = e.candidates.find((x) => x.take === e.chosen);
  lines.push({ frame: Number(nn), sceneId: e.sceneId, file: `${OUT}/${nn}.wav`, take: e.chosen, whisperOk: e.chosenOk, heard: c?.whisper?.heard, loudness_in: L, gain_db: +gain.toFixed(2), duration_s: +d.toFixed(2) });
  console.log(`${nn}.wav  ${d.toFixed(2)}s  take ${e.chosen}${e.chosenOk ? "" : " (CHECK)"}  ${e.sceneId}`);
}
writeFileSync(join(OUT, "voice-build.json"), JSON.stringify({ voice: "Hải Đăng (VieNeu-TTS 3.8.3 preset)", target_lufs: TARGET, lines }, null, 2) + "\n");
