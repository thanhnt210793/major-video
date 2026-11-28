#!/usr/bin/env node
// Music bed for "mot-ngay-lap-trinh-vien": CC0 beds from the channel library placed on the parts,
// ducked under the narration (sidechain compression against the voice timeline), written to
// assets/bgm/bgm.wav; audio_meta.json bgm points at it.
//   part 1: light upbeat → sneaky comic music for the morning debugging (cut on "xanh hết!") → upbeat →
//           comic again for the afternoon bug hunt (cut on "Chuẩn rồi!" at 16:50) → upbeat again
//   part 2: a second upbeat loop, quieter for the difficulties, back up for the advantages
//   part 3: the second loop on, quiet under the pay figures · part 4 + question: the first loop, fading out
//
//   node tools/music-bed.mjs        (run from the HyperFrames project root, after audio_meta.json; ffmpeg on PATH)

import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { META, N, SB, cue } from "./common.mjs";

const LIB = "../../../assets/audio/music";
const r2 = (n) => Math.round(n * 100) / 100;
const start = (id) => SB.scenes[N(id) - 1].start;
const TOTAL = SB.durationSeconds;
const tGreen = r2(start("chay-lai") + cue(N("chay-lai"), "hết!", { f: 0.95 }) + 0.15);
const tFix = r2(start("sua-loi") + cue(N("sua-loi"), "chuẩn", { f: 0.6 }) + 0.15);
const UP = "relief-upbeat--freesound-561190.mp3", UP2 = "relief-upbeat--freesound-512340.mp3", COMIC = "comic-suspense--freesound-381531.mp3";
const SEG = [
  { name: "day", file: UP, from: 0, to: start("debug-buoc-3") + 0.3, fadeIn: 0, fadeOut: 0.4, lufs: -15.6 },
  { name: "debug", file: COMIC, from: start("debug-buoc-3"), to: tGreen, fadeIn: 0.2, fadeOut: 0.05, lufs: -15.6 },
  { name: "noon", file: UP, from: tGreen, to: start("khach-bao") + 0.3, fadeIn: 0.1, fadeOut: 0.4, lufs: -16.1, offset: 30 },
  { name: "hunt", file: COMIC, from: start("khach-bao"), to: tFix, fadeIn: 0.2, fadeOut: 0.05, lufs: -14.6, offset: 12 },
  { name: "evening", file: UP, from: tFix, to: start("kho-khan-1") + 0.4, fadeIn: 0.1, fadeOut: 0.6, lufs: -16.6, offset: 8 },
  { name: "hard", file: UP2, from: start("kho-khan-1"), to: start("thuan-loi-1") + 0.3, fadeIn: 0.5, fadeOut: 0.3, lufs: -19.6 },
  { name: "good", file: UP2, from: start("thuan-loi-1"), to: start("luong-mo") + 0.4, fadeIn: 0.2, fadeOut: 0.6, lufs: -16.6, offset: 20 },
  { name: "ladder", file: UP2, from: start("luong-mo"), to: start("hoc-dai-hoc") + 0.4, fadeIn: 0.5, fadeOut: 0.6, lufs: -18.6, offset: 4 },
  { name: "study", file: UP, from: start("hoc-dai-hoc"), to: TOTAL, fadeIn: 0.5, fadeOut: 2.0, lufs: -16.6, offset: 0 },
];

const ff = (args) => execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args]);
const lufs = (f) => { const { stderr } = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", f, "-af", "ebur128", "-f", "null", "-"], { encoding: "utf8" }); return parseFloat([...stderr.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].pop()?.[1] ?? "-30"); };
mkdirSync("assets/bgm", { recursive: true });
const TMP = "assets/bgm/_tmp";
mkdirSync(TMP, { recursive: true });

const parts = SEG.map((s) => {
  const len = r2(s.to - s.from), raw = `${TMP}/${s.name}-raw.wav`, out = `${TMP}/${s.name}.wav`;
  ff(["-stream_loop", "-1", "-i", `${LIB}/${s.file}`, "-af",
    [`atrim=${s.offset ?? 0}:${r2((s.offset ?? 0) + len)}`, "asetpts=PTS-STARTPTS", s.fadeIn ? `afade=t=in:d=${s.fadeIn}` : null, `afade=t=out:st=${r2(len - s.fadeOut)}:d=${s.fadeOut}`].filter(Boolean).join(","),
    "-ar", "48000", "-ac", "2", raw]);
  ff(["-i", raw, "-af", `volume=${(s.lufs - lufs(raw)).toFixed(2)}dB`, "-ar", "48000", "-ac", "2", out]);
  return { ...s, out, len };
});
const inputs = parts.flatMap((p) => ["-i", p.out]);
const place = parts.map((p, i) => `[${i}:a]adelay=${Math.round(p.from * 1000)}|${Math.round(p.from * 1000)}[m${i}]`).join(";");
ff([...inputs, "-filter_complex", `${place};${parts.map((_, i) => `[m${i}]`).join("")}amix=inputs=${parts.length}:duration=longest:normalize=0,apad=whole_dur=${TOTAL},atrim=0:${TOTAL}[a]`,
  "-map", "[a]", "-ar", "48000", "-ac", "2", `${TMP}/music.wav`]);
// narration timeline (voice clips at their frame starts) as the sidechain key
const vin = META.voices.flatMap((v) => ["-i", v.path]);
const vplace = META.voices.map((v, i) => `[${i}:a]aresample=48000,aformat=channel_layouts=stereo,adelay=${Math.round(SB.scenes[v.frame - 1].start * 1000)}|${Math.round(SB.scenes[v.frame - 1].start * 1000)}[v${i}]`).join(";");
ff([...vin, "-filter_complex", `${vplace};${META.voices.map((_, i) => `[v${i}]`).join("")}amix=inputs=${META.voices.length}:duration=longest:normalize=0,apad=whole_dur=${TOTAL},atrim=0:${TOTAL}[a]`,
  "-map", "[a]", "-ar", "48000", "-ac", "2", `${TMP}/voice.wav`]);
ff(["-i", `${TMP}/music.wav`, "-i", `${TMP}/voice.wav`, "-filter_complex",
  "[0:a][1:a]sidechaincompress=threshold=0.03:ratio=3.5:attack=25:release=450:makeup=1[a]", "-map", "[a]", "-ar", "48000", "-ac", "2", "assets/bgm/bgm.wav"]);
rmSync(TMP, { recursive: true, force: true });

META.bgm = { path: "assets/bgm/bgm.wav", volume: 1 };
META.bgm_pending = false;
writeFileSync("audio_meta.json", JSON.stringify(META, null, 2) + "\n");
console.log(`bgm: ${parts.map((p) => `${p.name} ${r2(p.from)}–${r2(p.to)}s`).join(" · ")}; ducked → assets/bgm/bgm.wav`);
