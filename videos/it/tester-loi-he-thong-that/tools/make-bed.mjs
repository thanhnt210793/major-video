#!/usr/bin/env node
// Bakes this video's ambient bed from the shared in-house room tone
// (repo assets/audio/music/room-tone-pad--inhouse-20261120.wav) into assets/bgm/bed.wav:
// level CFG.bed.lufs, dips at the deliberate pauses (CFG.bed.dipScenes: from the scene's last word
// to the scene end), fade-out over the final CFG.bed.fadeOut s. Run after `node tools/gen.mjs`.
import { readFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
const CFG = JSON.parse(readFileSync("tools/config.json", "utf8"));
const T = JSON.parse(readFileSync("tools/timing.json", "utf8"));
const SRC = "../../../assets/audio/music/room-tone-pad--inhouse-20261120.wav";
const OUT = "assets/bgm/bed.wav";
mkdirSync("assets/bgm", { recursive: true });
const { lufs, srcLufs, dipScenes, dipDepth, fadeOut } = CFG.bed;
const gain = Math.pow(10, (lufs - srcLufs) / 20);
const dips = T.scenes.filter((s) => dipScenes.includes(s.id)).map((s) => [s.voiceEnd + 0.05, s.start + s.duration]);
const f = (x) => x.toFixed(3);
let expr = `${f(gain)}`;
for (const [a, b] of dips) expr += `*(1-${dipDepth}*min(clip((t-${f(a)})/0.35\,0\,1)\,clip((${f(b)}-t)/0.25\,0\,1)))`;
expr += `*clip((${f(T.total)}-t)/${fadeOut}\,0\,1)`;
execFileSync("ffmpeg", ["-v", "error", "-y", "-i", SRC, "-t", String(T.total), "-af", `volume='${expr}':eval=frame`, "-c:a", "pcm_s16le", OUT], { stdio: "inherit" });
console.log(`bed: ${OUT} ${T.total}s, gain ${f(gain)}, dips ${dips.map((d) => d.map(f).join("–")).join(", ")}`);
