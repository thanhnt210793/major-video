#!/usr/bin/env node
// Tidies a finished video: keeps the final render and everything needed to edit or rebuild the
// video later, deletes drafts and caches. Two steps, so nothing is deleted before a person has
// seen the list:
//
//   node scripts/hoan-thanh.mjs <video> [--final <render.mp4>] --plan <plan.json>   # dry run: writes the plan, deletes nothing
//   node scripts/hoan-thanh.mjs --apply <plan.json>                                 # deletes exactly the files in the plan
//
// <video> can be the slug (it/mot-ngay-lap-trinh-vien), the name alone, videos/<slug>, content/<slug>,
// or the video's kichban file. Run from the repo root.
//
// Kept: content/<slug>/ text files (storyboard, scripts, notes, research, logs, QA reports), the
// narration takes actually used (voice-build.json sources and each takes-log.json's chosen take),
// the final render and its QA folder, and the whole HyperFrames project except drafts and caches
// (index, compositions, assets incl. voice/sfx/bgm, tools, docs, audio_meta, captions,
// .hyperframes/caption-skin.html and state files). The kichban file is never touched.
// Deleted: other renders, snapshots/, .hyperframes/artifacts/, tools/__pycache__/, temp audio,
// unused narration takes and old take folders, and images/videos in the QA folders of other renders.

import { existsSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, join, relative, resolve, sep } from "node:path";

const ROOT = process.cwd();
const argv = process.argv.slice(2);
const flag = (n) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : undefined; };
const die = (m) => { console.error(`✗ hoan-thanh: ${m}`); process.exit(1); };
const rel = (p) => relative(ROOT, p).split(sep).join("/");
const MEDIA = /\.(wav|mp3|mp4|m4a|mov|webm|png|jpe?g|gif|webp)$/i;
const walk = (d) => (!existsSync(d) ? [] : !statSync(d).isDirectory() ? [d] : readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)])));
const size = (f) => { try { return statSync(f).size; } catch { return 0; } };
const mb = (b) => (b / 1048576).toFixed(1) + " MB";

// ── apply a reviewed plan ─────────────────────────────────────────────────────
if (flag("apply")) {
  const plan = JSON.parse(readFileSync(flag("apply"), "utf8"));
  const roots = [resolve(ROOT, "videos", plan.slug), resolve(ROOT, "content", plan.slug)];
  let n = 0, bytes = 0;
  for (const d of plan.delete) {
    const abs = resolve(ROOT, d.path);
    if (!roots.some((r) => abs.startsWith(r + sep))) die(`refusing to delete outside the video's folders: ${d.path}`);
    if (abs === resolve(ROOT, plan.final)) die("the plan lists the final render for deletion");
    if (!existsSync(abs)) continue;
    bytes += size(abs);
    rmSync(abs, { recursive: true, force: true });
    n++;
  }
  // drop folders the deletions left empty (never the two roots)
  const prune = (d) => { if (!existsSync(d) || !statSync(d).isDirectory()) return; for (const e of readdirSync(d)) prune(join(d, e)); if (!roots.includes(d) && readdirSync(d).length === 0) rmSync(d, { recursive: true }); };
  roots.forEach(prune);
  // record it in the production log
  const log = join(ROOT, "content", plan.slug, "production-log.md");
  if (existsSync(log)) {
    const row = `| ${new Date().toISOString().slice(0, 10)} | publish | — | 0 | 0 | 0 | /hoan-thanh: kept the final render \`${basename(plan.final)}\`; deleted ${n} drafts and caches (${mb(bytes)}). |`;
    let s = readFileSync(log, "utf8");
    const at = s.indexOf("\n## Publishing");
    s = at >= 0 ? s.slice(0, at).replace(/\n*$/, "\n") + row + "\n" + s.slice(at) : s + "\n" + row + "\n";
    writeFileSync(log, s);
  }
  console.log(JSON.stringify({ deleted: n, freed: mb(bytes), final: plan.final }));
  process.exit(0);
}

// ── find the video ────────────────────────────────────────────────────────────
const arg = argv.find((a, i) => !a.startsWith("--") && !argv[i - 1]?.startsWith("--"));
if (!arg) die("give the video: slug, name, videos/<slug>, content/<slug> or its kichban file");
let slug = null;
const a = arg.replace(/\\/g, "/").replace(/\/+$/, "");
const m = a.match(/(?:^|\/)(?:videos|content)\/([^/]+\/[^/]+)/);
if (m) slug = m[1];
else if (/^[^/]+\/[^/]+$/.test(a) && existsSync(join(ROOT, "content", a))) slug = a;
else {
  const name = a.match(/kichban_(.+)_final\.md$/)?.[1] ?? basename(a);
  const hits = readdirSync(join(ROOT, "content"), { withFileTypes: true }).filter((g) => g.isDirectory() && existsSync(join(ROOT, "content", g.name, name))).map((g) => `${g.name}/${name}`);
  if (hits.length !== 1) die(hits.length ? `"${name}" matches several videos: ${hits.join(", ")}` : `no video called "${name}" under content/`);
  slug = hits[0];
}
const V = join(ROOT, "videos", slug), C = join(ROOT, "content", slug), name = slug.split("/")[1];
if (!existsSync(C)) die(`no content/${slug}`);
if (!existsSync(V)) die(`no videos/${slug} (the video was never built)`);

// ── the final render ──────────────────────────────────────────────────────────
const renders = walk(join(V, "renders")).filter((f) => f.endsWith(".mp4")).sort((x, y) => statSync(y).mtimeMs - statSync(x).mtimeMs);
if (!renders.length) die("no render in videos/<slug>/renders");
const qaOf = (f) => join(C, "qa", basename(f, ".mp4"));
const passed = (f) => { const r = join(qaOf(f), "qa-report.md"); return existsSync(r) && /\bPASS\b/.test(readFileSync(r, "utf8")) && !/\*\*FAIL\*\*|result:\s*\**FAIL/i.test(readFileSync(r, "utf8")); };
// the final render is the one named with --final, or the newest render if (and only if) its QA passed;
// never an older render picked automatically, because that would delete the newer ones
let final = flag("final") ? resolve(ROOT, flag("final")) : passed(renders[0]) ? renders[0] : null;
const finalReason = flag("final") ? "given" : final ? "newest render, QA passed" : null;
if (flag("final") && !existsSync(final)) die(`final render not found: ${flag("final")}`);
const sb = JSON.parse(readFileSync(join(C, "storyboard.json"), "utf8"));
const warnings = [];
if (!["approved", "published"].includes(sb.status)) warnings.push(`storyboard status is "${sb.status}": the script is not approved`);
if (!final) warnings.push(`the newest render (${basename(renders[0])}) has no passing QA report: run /career-qa on it, or name the final render with --final`);
else if (resolve(final) !== resolve(renders[0])) warnings.push(`the final render is not the newest one: ${basename(renders[0])} would be deleted`);
else if (!passed(final)) warnings.push("the final render has no passing QA report");

// ── what to delete ────────────────────────────────────────────────────────────
const del = [];
const add = (p, why) => { if (existsSync(p)) del.push({ path: rel(p), bytes: walk(p).reduce((s, f) => s + size(f), 0) || size(p), why }); };
if (!final) { console.log(JSON.stringify({ slug, title: sb.title, status: sb.status, final: null, warnings, renders: renders.map((r) => ({ path: rel(r), qaPassed: passed(r) })) }, null, 2)); process.exit(2); }
for (const r of walk(join(V, "renders"))) if (resolve(r) !== resolve(final)) add(r, "bản dựng nháp");
add(join(V, "snapshots"), "ảnh chụp kiểm tra");
add(join(V, ".hyperframes", "artifacts"), "kết quả kiểm tra tự động");
add(join(V, ".hyperframes", "frame-packets"), "gói tạm của bước dựng");
add(join(V, "tools", "__pycache__"), "tệp tạm Python");
add(join(V, "assets", "bgm", "_tmp"), "nhạc tạm");
for (const f of walk(V)) if (/\.tmp\.(wav|mp3)$/.test(f)) add(f, "âm thanh tạm");
// narration: keep the takes that were used
const keepAudio = new Set();
const vb = join(V, "assets", "voice", "voice-build.json");
if (existsSync(vb)) for (const l of JSON.parse(readFileSync(vb, "utf8")).lines ?? []) if (l.source) keepAudio.add(resolve(ROOT, l.source));
for (const tl of walk(join(C, "audio")).filter((f) => basename(f) === "takes-log.json")) {
  const dir = join(tl, ".."), log = JSON.parse(readFileSync(tl, "utf8"));
  for (const [nn, e] of Object.entries(log)) {
    if (e.chosen == null) continue;
    const c = (e.candidates ?? []).find((x) => x.take === e.chosen);
    keepAudio.add(resolve(dir, "_takes", c?.file ?? `${nn}-t${e.chosen}.wav`));
    keepAudio.add(resolve(dir, `${nn}.wav`));
  }
}
for (const f of walk(join(C, "audio"))) if (MEDIA.test(f) && !keepAudio.has(resolve(f))) add(f, "lượt đọc không dùng");
// QA folders of other renders: keep the reports, drop the pictures
for (const d of existsSync(join(C, "qa")) ? readdirSync(join(C, "qa")) : []) {
  if (final && d === basename(final, ".mp4")) continue;
  for (const f of walk(join(C, "qa", d))) if (MEDIA.test(f)) add(f, "ảnh kiểm tra của bản nháp");
}

const total = del.reduce((s, d) => s + d.bytes, 0);
const plan = {
  slug, title: sb.title, status: sb.status, final: rel(final), finalReason, warnings,
  finalQa: final ? (existsSync(join(qaOf(final), "qa-report.md")) ? rel(join(qaOf(final), "qa-report.md")) : null) : null,
  renders: renders.map((r) => ({ path: rel(r), qaPassed: passed(r) })),
  keep: ["content/" + slug + "/ (kịch bản, nguồn, ghi chú, nhật ký, báo cáo kiểm tra)", "lượt đọc đã dùng (" + keepAudio.size + " tệp)", final ? rel(final) : "(chưa chọn bản cuối)", "videos/" + slug + "/ (dự án dựng: hình, giọng, hiệu ứng, nhạc, công cụ)", "kichban/ (không đụng tới)"],
  delete: del, deleteBytes: total, deleteSize: mb(total),
};
const out = flag("plan");
if (out) writeFileSync(out, JSON.stringify(plan, null, 2));
// short summary for the chat
const byWhy = {};
for (const d of del) { byWhy[d.why] ??= { n: 0, bytes: 0 }; byWhy[d.why].n++; byWhy[d.why].bytes += d.bytes; }
console.log(JSON.stringify({ slug, title: sb.title, status: sb.status, final: plan.final, finalReason, warnings, finalQa: plan.finalQa, renders: plan.renders, deleteSize: plan.deleteSize, groups: Object.fromEntries(Object.entries(byWhy).map(([k, v]) => [k, `${v.n} mục, ${mb(v.bytes)}`])) }, null, 2));
