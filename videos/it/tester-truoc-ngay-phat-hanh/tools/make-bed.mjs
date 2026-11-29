#!/usr/bin/env node
// Bakes this video's ambient bed from the shared in-house room tone
// (repo assets/audio/music/room-tone-pad--inhouse-20261120.wav, recipe: videos/it/tester-manual-hay-auto/tools/make-bed.mjs)
// into assets/bgm/bed.wav: level CFG.bed.lufs (~21 dB under the −15 LUFS voice), dips at the deliberate
// pauses (after "vẫn bị trừ tiền!" in bug, and the "im bặt" silence from the end of send to the first word of wait),
// fade-out over the final CFG.bed.fadeOut s. Run after `node tools/gen.mjs` (needs tools/timing.json).
import { readFileSync, mkdirSync } from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
const CFG = JSON.parse(readFileSync("tools/config.json", "utf8"));
const T = JSON.parse(readFileSync("tools/timing.json", "utf8"));
const OUT = "assets/bgm/bed.wav";
mkdirSync("assets/bgm", { recursive: true });
const { src, lufs, dipDepth, fadeOut } = CFG.bed;
const m = [...spawnSync("ffmpeg", ["-v", "info", "-i", src, "-af", "ebur128", "-f", "null", "-"], { encoding: "utf8" }).stderr.matchAll(/^\s+I:\s+(-?[\d.]+) LUFS/gm)];
const srcLufs = Number(m[m.length - 1][1]);
const gain = Math.pow(10, (lufs - srcLufs) / 20);
const S = Object.fromEntries(T.scenes.map((s) => [s.id, s]));
const dips = [
  [S.bug.voiceEnd + 0.05, S.bug.start + S.bug.duration],
  [S.send.voiceEnd + 0.05, S.wait.voiceStart],
];
const f = (x) => x.toFixed(3);
let expr = `${f(gain)}`;
for (const [a, b] of dips) expr += `*(1-${dipDepth}*min(clip((t-${f(a)})/0.35\\,0\\,1)\\,clip((${f(b)}-t)/0.25\\,0\\,1)))`;
expr += `*clip((${f(T.total)}-t)/${fadeOut}\\,0\\,1)`;
execFileSync("ffmpeg", ["-v", "error", "-y", "-i", src, "-t", String(T.total), "-af", `volume='${expr}':eval=frame`, "-ac", "1", "-c:a", "pcm_s16le", OUT], { stdio: "inherit" });
console.log(`bed: ${OUT} ${T.total}s, src ${srcLufs} LUFS → ${lufs}, dips ${dips.map((d) => d.map(f).join("–")).join(", ")}`);
