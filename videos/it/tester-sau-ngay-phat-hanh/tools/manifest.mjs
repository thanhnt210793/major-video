#!/usr/bin/env node
// Writes content/it/tester-sau-ngay-phat-hanh/audio-manifest.json from audio_meta.json (sfx actually used),
// assets/voice/vieneu-run.json (voices) and the rows in assets/LICENSES.md (license text copied verbatim).
//   node tools/manifest.mjs      (run from videos/it/tester-sau-ngay-phat-hanh)
import { readFileSync, writeFileSync } from "node:fs";

const META = JSON.parse(readFileSync("audio_meta.json", "utf8"));
const RUN = JSON.parse(readFileSync("assets/voice/vieneu-run.json", "utf8"));
const LIC = readFileSync("../../../assets/LICENSES.md", "utf8").split("\n");
const voices = [...new Set(Object.values(RUN.scenes).map((s) => s.voice))];
const byVoice = voices.map((v) => `${v} (cảnh ${Object.entries(RUN.scenes).filter(([, s]) => s.voice === v).map(([k]) => +k).join(", ")})`).join("; ");
const cells = (row) => row.split("|").slice(1, -1).map((c) => c.trim());
const items = [{
  type: "narration",
  files: "videos/it/tester-sau-ngay-phat-hanh/assets/voice/01.wav … 15.wav (gain-normalised to −15 LUFS, −1.5 dB limiter, from the raw VieNeu takes in voice-raw/; scenes 3, 6, 8, 12 use the 2nd take)",
  source: `VieNeu-TTS v3 Turbo, SDK ${RUN.sdkVersion}; giọng mẫu ${byVoice}`,
  sourceUrl: "https://github.com/pnnbao97/VieNeu-TTS",
  license: "Apache-2.0 (mã nguồn và trọng số); theo model card v3 Turbo, âm thanh từ giọng mẫu được dùng cho nội dung thương mại",
  attribution: "Không bắt buộc trong âm thanh",
  notes: "Tạo trên máy, 0 USD; chỉ giọng mẫu, không nhân bản giọng.",
}];
const used = new Map();
for (const s of META.sfx) used.set(s.source, (used.get(s.source) ?? []).concat(s.frame));
for (const [rel, frames] of used) {
  const row = LIC.find((l) => l.includes(`audio/sfx/${rel}\``));
  if (!row) throw new Error(`no LICENSES.md row for audio/sfx/${rel}`);
  const c = cells(row);
  items.push({ type: "sfx", file: `assets/audio/sfx/${rel}`, description: c[1], source: c[2], sourceUrl: c[3], license: c[4], attributionRequired: c[5], platformLimits: c[6], licenseRecorded: c[7], usedInFrames: [...new Set(frames)] });
}
// music bed (self-generated, channel-owned) — copy the LICENSES.md row
{ const row = LIC.find((l) => l.includes("audio/music/room-tone-pad--inhouse-20261120.wav`")); if (!row) throw new Error("no LICENSES.md row for the room-tone bed");
  const c = cells(row);
  items.push({ type: "music", file: "assets/audio/music/room-tone-pad--inhouse-20261120.wav", perVideo: "videos/it/tester-sau-ngay-phat-hanh/assets/bgm/bed.wav (cut to length, ≈ −35 LUFS, dips at the quiet feedback/why moments and a small lift at the payoff, baked in by tools/make-bed.mjs)", description: c[1], source: c[2], sourceUrl: c[3], license: c[4], attributionRequired: c[5], platformLimits: c[6], licenseRecorded: c[7] }); }
writeFileSync("../../../content/it/tester-sau-ngay-phat-hanh/audio-manifest.json", JSON.stringify({ items }, null, 2) + "\n");
console.log(`audio-manifest: ${items.length - 1} sfx files, voices: ${voices.join(", ")}`);
