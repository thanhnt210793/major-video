#!/usr/bin/env node
// Rebuilds the playable project after any change to storyboard.json, the voice files or the
// generators: docs → frames → captions (+ Vietnamese phrase regrouping) → index → transitions.
// Audio is produced before this, in order: tools/expressive_takes.py → tools/pick-takes.mjs →
// tools/make-voice.mjs → tools/fit-durations.mjs → scripts/build-audio-meta.mjs → tools/sfx-plan.mjs
// → tools/music-bed.mjs.
//
//   node tools/build.mjs        (run from the HyperFrames project root; ffmpeg on PATH)

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const SK = join(homedir(), ".claude/plugins/cache/claude-plugins-official/hyperframes/0.8.61/skills/faceless-explainer/scripts");
const run = (cmd, args) => { console.log(`$ ${cmd} ${args.join(" ")}`); execFileSync(cmd, args, { stdio: "inherit" }); };

run("node", ["tools/gen-docs.mjs"]);
run("node", ["tools/gen-frames.mjs"]);
run("node", [join(SK, "captions.mjs"), "build", "--storyboard", "./STORYBOARD.md", "--audio-meta", "./audio_meta.json", "--hyperframes", ".", "--out", "./caption_groups.json"]);
run("node", ["tools/caption-phrases.mjs"]);
run("node", [join(SK, "assemble-index.mjs"), "--storyboard", "./STORYBOARD.md", "--hyperframes", "."]);
const idx = readFileSync("index.html", "utf8");
if (!idx.includes('data-track-kind="captions"')) writeFileSync("index.html", idx.replace('id="el-captions"', 'id="el-captions"\n        data-track-kind="captions"'));
run("node", [join(SK, "transitions.mjs"), "inject", "--storyboard", "./STORYBOARD.md", "--hyperframes", "."]);
run("node", [join(SK, "transitions.mjs"), "verify", "--storyboard", "./STORYBOARD.md", "--index", "./index.html"]);
// the registry crossfade fades both frames at once, which dips to the navy ground mid-way; keep the
// outgoing frame opaque until the incoming one (later in the DOM, so on top) has fully faded in
const idx2 = readFileSync("index.html", "utf8");
writeFileSync("index.html", idx2.replace(/tl\.to\("(#el-[\w-]+)", \{ opacity: 0, duration: ([\d.]+), ease: "power2\.inOut" \}, ([\d.]+)\);/g, (m, id, d, t) => `tl.to("${id}", { opacity: 0, duration: 0.02, ease: "none" }, ${Math.round((+t + +d - 0.02) * 1000) / 1000});`));
