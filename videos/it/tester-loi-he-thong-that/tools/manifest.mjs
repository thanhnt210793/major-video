#!/usr/bin/env node
// Writes content/it/tester-loi-he-thong-that/audio-manifest.json from audio_meta.json (sfx actually used),
// voice-raw/vieneu-run.json (voices) and the rows in assets/LICENSES.md (cells copied verbatim).
//   node tools/manifest.mjs      (run from videos/it/tester-loi-he-thong-that, after gen.mjs)
import { readFileSync, writeFileSync } from "node:fs";

const SLUG = "it/tester-loi-he-thong-that";
const META = JSON.parse(readFileSync("audio_meta.json", "utf8"));
const RUN = JSON.parse(readFileSync("voice-raw/vieneu-run.json", "utf8"));
const LIC = readFileSync("../../../assets/LICENSES.md", "utf8").split("\n");
const cells = (row) => row.split("|").slice(1, -1).map((c) => c.trim());
const scenes = RUN.scenes ?? {};
const voices = [...new Set(Object.values(scenes).map((s) => s.voice))];
const byVoice = voices.map((v) => `${v} (cảnh ${Object.entries(scenes).filter(([, s]) => s.voice === v).map(([k]) => +k).join(", ")})`).join("; ");
const items = [{
  type: "narration",
  files: `videos/${SLUG}/assets/voice/01.wav … 15.wav`,
  source: `VieNeu-TTS v3 Turbo, SDK ${RUN.sdkVersion ?? "3.8.3"}; giọng mẫu ${byVoice || "Hải Đăng (người kể), Trúc Ly (chị Mai)"}`,
  sourceUrl: "https://github.com/pnnbao97/VieNeu-TTS",
  license: "Apache-2.0 (code and weights); preset-voice output allowed for commercial use per model card",
  attribution: "not required in the audio",
  notes: `Tạo trên máy, 0 USD; chỉ giọng mẫu, không nhân bản giọng. Bản gốc ở videos/${SLUG}/voice-raw/; bản dùng trong video tăng lên −15 LUFS, giới hạn đỉnh −1,5 dB (tools/normalize-voice.sh).`,
}];
// SFX: map the normalized copy back to the repo source file
const SRC = (f) => {
  const base = f.split("/").pop().replace(/\.wav$/, "");
  const row = LIC.find((l) => l.includes(`audio/sfx/${base}.`) || l.includes(`audio/sfx/kenney/${base}.`));
  if (!row) throw new Error(`no LICENSES.md row for ${base}`);
  return row;
};
const used = new Map();
for (const s of META.sfx) used.set(s.file, (used.get(s.file) ?? []).concat(s.frame));
for (const [file, frames] of used) {
  const c = cells(SRC(file));
  items.push({ type: "sfx", file: c[0].replace(/`/g, "").replace(/^audio\//, "assets/audio/"), usedFile: `videos/${SLUG}/${file}`, description: c[1], source: c[2], sourceUrl: c[3], license: c[4], attributionRequired: c[5], platformLimits: c[6], licenseRecorded: c[7], usedInFrames: [...new Set(frames)], notes: "Video uses a derivative: peak-normalised to −3 dBFS, 48 kHz mono WAV (CC0 allows modification)." });
}
{
  const row = LIC.find((l) => l.includes("audio/music/room-tone-pad--inhouse-20261120.wav`"));
  if (!row) throw new Error("no LICENSES.md row for the room-tone pad");
  const c = cells(row);
  items.push({ type: "music", file: "assets/audio/music/room-tone-pad--inhouse-20261120.wav", usedFile: `videos/${SLUG}/assets/bgm/bed.wav`, description: c[1], source: c[2], sourceUrl: c[3], license: c[4], attributionRequired: c[5], platformLimits: c[6], licenseRecorded: c[7], notes: "Per-video copy baked by tools/make-bed.mjs: −35 LUFS (about 20 dB under the narration), dips at the deliberate pauses, fade-out at the end." });
}
writeFileSync(`../../../content/${SLUG}/audio-manifest.json`, JSON.stringify({ items }, null, 2) + "\n");
console.log(`audio-manifest: ${used.size} sfx files + narration + bed; voices: ${voices.join(", ")}`);
