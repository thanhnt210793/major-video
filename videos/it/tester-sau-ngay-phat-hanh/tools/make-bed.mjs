#!/usr/bin/env node
// Bakes this video's ambient bed from the shared in-house room tone
// (repo assets/audio/music/room-tone-pad--inhouse-20261120.wav, row in assets/LICENSES.md)
// into assets/bgm/bed.wav, following the storyboard's sound notes:
//   - base level LUFS (≈ 20 dB under the −15 LUFS narration)
//   - "feedback": quiet ("yên lặng hẳn") → dip over the whole scene
//   - "why": bed settles while the mid-video question is asked → dip until "Vì"
//   - "payoff": bed lifts a little and holds after the last line
//   - fade-out over the last FADE s
// Run after `node tools/gen.mjs` (needs tools/timing.json).
import { readFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
const T = JSON.parse(readFileSync("tools/timing.json", "utf8"));
const SRC = "../../../assets/audio/music/room-tone-pad--inhouse-20261120.wav";
const OUT = "assets/bgm/bed.wav";
const LUFS = -35, SRC_LUFS = -26, FADE = 1.6;
mkdirSync("assets/bgm", { recursive: true });
const sc = Object.fromEntries(T.scenes.map((s) => [s.id, s]));
const f = (x) => x.toFixed(3);
const gain = Math.pow(10, (LUFS - SRC_LUFS) / 20);
// [from, to, factor] envelopes with 0.4 s ramps
const env = [
  [sc.feedback.start + 0.1, sc.feedback.start + sc.feedback.duration - 0.1, 0.4],
  [sc.why.start + 0.1, sc.why.start + 2.0, 0.45],
  [sc.payoff.start + 2.0, T.total - FADE, 1.5],
];
let expr = f(gain);
for (const [a, b, k] of env) expr += `*(1+(${f(k - 1)})*min(clip((t-${f(a)})/0.4\\,0\\,1)\\,clip((${f(b)}-t)/0.4\\,0\\,1)))`;
expr += `*clip((${f(T.total)}-t)/${FADE}\\,0\\,1)`;
execFileSync("ffmpeg", ["-v", "error", "-y", "-i", SRC, "-t", String(T.total), "-af", `volume='${expr}':eval=frame`, "-ar", "48000", "-c:a", "pcm_s16le", OUT], { stdio: "inherit" });
console.log(`bed: ${OUT} ${T.total}s, gain ${f(gain)}`);
