#!/usr/bin/env node
// Sound effects for "mot-ngay-lap-trinh-vien", following each scene's `sound` text.
// 1) Prepares assets/sfx/<cue>.mp3 from the channel's CC0 library (../../../assets/audio/sfx):
//    trims, fades, loops beds to length, and levels them (accents by peak, beds by loudness).
// 2) Writes audio_meta.json sfx[] (frame-relative offsets from the narration word timings, same
//    cue formulas as tools/gen-frames.mjs).
// 3) Writes ../../../content/it/mot-ngay-lap-trinh-vien/audio-manifest.json.
//
//   node tools/sfx-plan.mjs        (run from the HyperFrames project root, after audio_meta.json; ffmpeg on PATH)

import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { META, N, SB, cue, r2, voiceEnd } from "./common.mjs";
import { P1_MODULES } from "./frames-core.mjs";

const LIB = "../../../assets/audio/sfx";
rmSync("assets/sfx", { recursive: true, force: true });
mkdirSync("assets/sfx", { recursive: true });
const SRC = {
  "soft-pop": "soft-pop--freesound-447910.mp3", whoosh: "whoosh--freesound-585257.mp3", notification: "notification--freesound-740423.mp3",
  tap: "tap--freesound-332713.mp3", "chair-swivel": "chair-swivel--freesound-125139.mp3", "clock-tick": "clock-tick--freesound-212181.mp3",
  "typing-fast": "typing-fast--freesound-813214.mp3", "keyboard-typing": "keyboard-typing--freesound-152586.mp3", "comedic-huh": "comedic-huh--freesound-812300.mp3",
  "success-chime": "success-chime--freesound-538147.mp3", "error-beep": "error-beep--freesound-145287.mp3", "scroll-ticks": "scroll-ticks--freesound-256459.mp3",
  "record-scratch": "record-scratch--freesound-647583.mp3", "comedic-spring": "comedic-spring--freesound-540790.mp3", "relief-sigh": "relief-sigh--freesound-615223.mp3",
  "phone-buzz": "phone-buzz--freesound-173562.mp3", "pen-strike": "pen-strike--freesound-211247.mp3",
};
const MUSIC = ["relief-upbeat--freesound-561190.mp3", "comic-suspense--freesound-381531.mp3", "relief-upbeat--freesound-512340.mp3"];

const ff = (args) => execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args]);
const peak = (f) => { const { stderr } = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", f, "-af", "volumedetect", "-f", "null", "-"], { encoding: "utf8" }); return parseFloat(/max_volume: (-?[\d.]+) dB/.exec(stderr)?.[1] ?? "0"); };
const lufs = (f) => { const { stderr } = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", f, "-af", "ebur128", "-f", "null", "-"], { encoding: "utf8" }); return parseFloat([...stderr.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].pop()?.[1] ?? "-30"); };
const fdur = (f) => parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString());

const made = {};
function make(name, cueName, { trim, fadeOut, loopTo, fadeIn = 0, target } = {}) {
  const src = `${LIB}/${SRC[cueName]}`, out = `assets/sfx/${name}.mp3`, tmp = `assets/sfx/${name}.tmp.wav`;
  const af = [], len = loopTo ?? trim;
  if (len) af.push(`atrim=0:${len}`, "asetpts=PTS-STARTPTS");
  if (fadeIn) af.push(`afade=t=in:d=${fadeIn}`);
  if (fadeOut && len) af.push(`afade=t=out:st=${r2(len - fadeOut)}:d=${fadeOut}`);
  ff([...(loopTo ? ["-stream_loop", "-1"] : []), "-i", src, "-af", af.join(",") || "anull", "-ar", "48000", "-ac", "2", tmp]);
  const gain = target != null ? target - lufs(tmp) : -3 - peak(tmp);
  ff(["-i", tmp, "-af", `volume=${gain.toFixed(2)}dB,alimiter=limit=0.95`, "-ar", "48000", "-ac", "2", "-b:a", "192k", out]);
  rmSync(tmp, { force: true });
  made[name] = { file: out, source: SRC[cueName], dur: fdur(out), processing: [len ? `trim ${len}s${loopTo ? " (looped)" : ""}` : null, fadeIn ? `fade in ${fadeIn}s` : null, fadeOut ? `fade out ${fadeOut}s` : null, target != null ? `${target} LUFS` : "peak −3 dBFS"].filter(Boolean).join(", ") };
}
const D = (id) => SB.scenes[N(id) - 1].duration;
for (const c of ["soft-pop", "whoosh", "notification", "tap", "chair-swivel", "comedic-huh", "success-chime", "error-beep", "record-scratch", "comedic-spring", "phone-buzz", "pen-strike"]) make(c, c);
make("typing", "typing-fast", { trim: 1.6, fadeOut: 0.3 });
make("typing-long", "keyboard-typing", { trim: 3.0, fadeOut: 0.4 });
make("scroll-ticks", "scroll-ticks", { trim: 1.6, fadeOut: 0.3 });
make("relief-sigh", "relief-sigh", { trim: 1.1, fadeOut: 0.3 });
make("timer-bed", "clock-tick", { loopTo: r2(D("sang") - 0.9), fadeIn: 0.2, fadeOut: 0.5, target: -30 });
make("clock-tick", "clock-tick", { trim: 1.5, fadeIn: 0.05, fadeOut: 0.3, target: -26 });
// no gentle wake-up alarm in the CC0 library (the two "alarm" files are klaxons): a phone alarm here is the 0.32 s notification chime, three times
make("alarm", "notification", { loopTo: 0.96, fadeOut: 0.12 });

const S = [];
const A = (id, name, offset, volume) => { if (!made[name]) throw new Error("sfx " + name); S.push({ frame: N(id), file: made[name].file, offset_s: r2(Math.max(0, Math.min(offset, D(id) - 0.05))), duration_s: r2(made[name].dur), volume }); };
const c = (id, w, o = {}) => cue(N(id), w, o);
const ve = (id) => voiceEnd(N(id));

// part 1: each tools/p1-*.mjs module exports sfx(A, c, D, ve) for its own scenes (same cue formulas as its frames)
for (const m of P1_MODULES) { const mod = await import("./" + m); if (mod.sfx) mod.sfx(A, c, D, ve); }
// part 2 · chat cards
const arrive = (id, w, banner) => Math.max(0.3, banner ? 1.6 : 0, c(id, w, { f: 0.08 }) - 0.15);
A("kho-khan-1", "whoosh", 0.02, 0.4);
[["kho-khan-1", "công", true], ["kho-khan-2", "cạnh"], ["kho-khan-3", "và"], ["kho-khan-4", "cuối"], ["thuan-loi-2", "nhiều"], ["thuan-loi-3", "AI"]].forEach(([id, w, b]) => A(id, "soft-pop", arrive(id, w, b), 0.4));
A("thuan-loi-1", "success-chime", arrive("thuan-loi-1", "thuận"), 0.4);
A("kho-khan-3", "phone-buzz", Math.max(ve("kho-khan-3") + 0.05, D("kho-khan-3") - 1.1), 0.4);
A("kho-khan-4", "soft-pop", c("kho-khan-4", "đứng", { f: 0.7 }), 0.35);
A("thuan-loi-3", "phone-buzz", Math.max(ve("thuan-loi-3") + 0.05, D("thuan-loi-3") - 1.5), 0.45);
A("thuan-loi-3", "notification", D("thuan-loi-3") - 0.55, 0.3);
// part 3 · whiteboard
A("luong-mo", "whoosh", 0.02, 0.4); A("luong-mo", "phone-buzz", 0.5, 0.4);
const RW = { "bac-thuc-tap": ["thực", "học"], "bac-moi": ["dưới", "12"], "bac-junior": ["một", "25"], "bac-middle": ["ba", "30"], "bac-senior": ["năm", "40"], "bac-tren-8": ["trên", "55"] };
for (const [id, [w0, w1]] of Object.entries(RW)) {
  const tY = Math.max(id === "bac-thuc-tap" ? 0.75 : 0.35, c(id, w0, { f: 0.02 }) + 0.1);
  A(id, "pen-strike", tY - 0.3, 0.18); A(id, "tap", Math.max(tY + 0.7, c(id, w1, { f: 0.3 })), 0.25);
}
const tB = c("luu-y-luong", "báo", { f: 0.25 }), tTuy = c("luu-y-luong", "tuỳ", { f: 0.72 });
A("luu-y-luong", "soft-pop", 0.45, 0.35);
["công", "thành", "tay"].forEach((w, i) => A("luu-y-luong", "soft-pop", Math.max(tTuy - 0.1 + i * 0.35, c("luu-y-luong", w, { f: 0.78 + i * 0.07 })), 0.3));
A("gioi-do-1", "pen-strike", Math.max(0.8, c("gioi-do-1", "23", { f: 0.45 })), 0.2); A("gioi-do-1", "soft-pop", Math.max(1.5, c("gioi-do-1", "82", { f: 0.6 })), 0.4);
A("gioi-do-2", "success-chime", Math.max(2.0, c("gioi-do-2", "giải", { f: 0.8 })), 0.3);
const tR = c("hai-huong", "rẽ", { f: 0.12 });
A("hai-huong", "whoosh", tR, 0.3); A("hai-huong", "whoosh", Math.max(tR + 1.3, c("hai-huong", "quản", { f: 0.55 }) - 0.35), 0.3);
// the answer to the opening question, foreign companies, working abroad (beats shared with the frames: board.mjs PAY_BEATS)
const { PAY_BEATS } = await import("./board.mjs");
A("bac-tren-8", "soft-pop", PAY_BEATS.note(N("bac-tren-8"), D("bac-tren-8")), 0.3);
const bT = PAY_BEATS.tram(N("tram-trieu"), D("tram-trieu"));
A("tram-trieu", "pen-strike", 0.75, 0.2); A("tram-trieu", "soft-pop", bT.tQ, 0.4); A("tram-trieu", "success-chime", bT.tT, 0.4);
A("tram-trieu", "pen-strike", bT.tG, 0.2); A("tram-trieu", "tap", bT.tM, 0.3);
const bC = PAY_BEATS.congty(N("cong-ty-nuoc-ngoai"), D("cong-ty-nuoc-ngoai"));
A("cong-ty-nuoc-ngoai", "pen-strike", bC.tB - 0.2, 0.2); A("cong-ty-nuoc-ngoai", "tap", bC.tViet, 0.25); A("cong-ty-nuoc-ngoai", "tap", bC.tMy, 0.25);
const bR = PAY_BEATS.ranuoc(N("ra-nuoc-ngoai"), D("ra-nuoc-ngoai"));
A("ra-nuoc-ngoai", "pen-strike", bR.tMap, 0.2); A("ra-nuoc-ngoai", "soft-pop", bR.tMy, 0.35); A("ra-nuoc-ngoai", "soft-pop", bR.tNhat, 0.35);
A("ra-nuoc-ngoai", "tap", bR.tGia, 0.25); A("ra-nuoc-ngoai", "soft-pop", bR.tAsk, 0.4);
// part 4 · chat
A("hoc-dai-hoc", "whoosh", 0.02, 0.4);
[["khoa", 1], ["kỹ", 1], ["công", 1], ["hệ", 1]].forEach(([w, nth], k) => A("hoc-dai-hoc", "tap", Math.max(1.6 + 0.35 + k * 0.4, c("hoc-dai-hoc", w, { nth, f: 0.3 + k * 0.15 })), 0.3));
A("hoc-ai-du-lieu", "tap", c("hoc-ai-du-lieu", "trí", { f: 0.5 }), 0.3); A("hoc-ai-du-lieu", "tap", c("hoc-ai-du-lieu", "khoa", { f: 0.7 }), 0.3);
A("hoc-cao-dang", "soft-pop", arrive("hoc-cao-dang", "cao"), 0.4);
A("ky-nang-1", "success-chime", c("ky-nang-1", "tiếng", { f: 0.45 }) + 0.3, 0.35); A("hoc-cao-dang", "tap", arrive("hoc-cao-dang", "cao") + 0.6, 0.25);
A("ky-nang-2", "success-chime", c("ky-nang-2", "giao", { f: 0.2 }) + 0.2, 0.35);
A("ky-nang-3", "success-chime", c("ky-nang-3", "dự", { f: 0.15 }) + 0.2, 0.35);
A("bat-dau", "phone-buzz", 0.15, 0.4); A("bat-dau", "soft-pop", arrive("bat-dau", "bắt"), 0.35);
A("question", "notification", 0.2, 0.35); A("question", "soft-pop", c("question", "bạn", { f: 0.35 }) - 0.1, 0.4);

META.sfx = S;
writeFileSync("audio_meta.json", JSON.stringify(META, null, 2) + "\n");

// ── audio manifest ──
const LICENSES = readFileSync("../../../assets/LICENSES.md", "utf8");
const rowFor = (src) => LICENSES.split("\n").find((l) => l.includes(`audio/sfx/${src}`) || l.includes(`audio/music/${src}`));
const cells = (row) => row.split("|").slice(1, -1).map((x) => x.trim());
const vb = JSON.parse(readFileSync("assets/voice/voice-build.json", "utf8"));
const items = [{
  type: "narration", files: "videos/it/mot-ngay-lap-trinh-vien/assets/voice/*.wav",
  source: "VieNeu-TTS v3 Turbo, SDK 3.8.3, preset voice Hải Đăng (narrator)", sourceUrl: "https://github.com/pnnbao97/VieNeu-TTS",
  license: "Apache-2.0 (code and weights); preset-voice output allowed for commercial use per model card",
  attribution: "not required in the audio; credit the project if redistributing the model",
  notes: `Most expressive of 4 takes per scene that Whisper heard as the script (tools/pick-takes.mjs); trimmed and levelled: videos/it/mot-ngay-lap-trinh-vien/assets/voice/voice-build.json (${vb.lines.length} lines at ${vb.target_lufs} LUFS).`,
}];
for (const m of Object.values(made)) {
  const row = rowFor(m.source), x = row ? cells(row) : [];
  items.push({ type: "sfx", file: `videos/it/mot-ngay-lap-trinh-vien/${m.file}`, source: x[2] ?? m.source, sourceUrl: x[3] ?? "", license: x[4] ?? "see assets/LICENSES.md", attribution: x[5] ?? "", notes: `from assets/audio/sfx/${m.source}; ${m.processing}${row ? "" : "; WARN no ledger row found"}` });
}
for (const m of MUSIC) { const row = rowFor(m), x = row ? cells(row) : []; items.push({ type: "music", file: `assets/audio/music/${m}`, source: x[2] ?? m, sourceUrl: x[3] ?? "", license: x[4] ?? "see assets/LICENSES.md", attribution: x[5] ?? "", notes: `placed, levelled and ducked under the narration by tools/music-bed.mjs into videos/it/mot-ngay-lap-trinh-vien/assets/bgm/bgm.wav${row ? "" : "; WARN no ledger row found"}` }); }
writeFileSync("../../../content/it/mot-ngay-lap-trinh-vien/audio-manifest.json", JSON.stringify({ items }, null, 2) + "\n");
console.log(`prepared ${Object.keys(made).length} sfx files, ${S.length} cues; manifest ${items.length} items`);
for (const i of items) if (i.notes.includes("WARN")) console.log("WARN", i.file);
