#!/usr/bin/env node
// Copies the built scene timings (index.html data-start / data-duration) back into
// content/it/tester-sau-ngay-phat-hanh/storyboard.json scenes[].start/duration and durationSeconds,
// as /career-build asks when the build drifts > 1 s from the storyboard. Text fields are untouched.
//   node tools/sync-timings.mjs      (run from videos/it/tester-sau-ngay-phat-hanh)
import { readFileSync, writeFileSync } from "node:fs";

const SBP = "../../../content/it/tester-sau-ngay-phat-hanh/storyboard.json";
const raw = readFileSync(SBP, "utf8");
const sb = JSON.parse(raw);
const html = readFileSync("index.html", "utf8");
const re = /data-composition-id="(\d\d)-([^"]+)" data-composition-src="[^"]+" data-start="([\d.]+)" data-duration="([\d.]+)"/g;
let m, n = 0;
while ((m = re.exec(html))) {
  const i = +m[1] - 1, s = sb.scenes[i];
  if (!s || s.id !== m[2]) throw new Error(`frame ${m[1]} ${m[2]} does not match storyboard scene ${s?.id}`);
  s.start = +m[3]; s.duration = +m[4]; n++;
}
if (n !== sb.scenes.length) throw new Error(`found ${n} frames for ${sb.scenes.length} scenes`);
const last = sb.scenes[n - 1];
sb.durationSeconds = Math.round((last.start + last.duration) * 100) / 100;
writeFileSync(SBP, JSON.stringify(sb, null, 2) + (raw.endsWith("\n") ? "\n" : ""));
console.log(`synced ${n} scene timings; durationSeconds = ${sb.durationSeconds}`);
