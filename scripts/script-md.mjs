#!/usr/bin/env node
// Writes content/<slug>/script.md (career-script step 4: the readable review copy) from storyboard.json,
// which stays the source of truth. Hand-written sections (TTS notes, uncertain claims, open issues,
// the approval line) live in content/<slug>/script-notes.md and are appended verbatim.
//
//   node scripts/script-md.mjs content/<slug>/storyboard.json

import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const STATUS = { verified: "đã kiểm chứng", simulation: "tình huống giả lập", unverified: "chưa kiểm chứng" };
const SB_STATUS = { draft: "bản nháp, chờ duyệt", approved: "đã duyệt", published: "đã đăng" };
// Vietnamese names for scene `part` ids (scripts/validate-storyboard.mjs SERIES).
const PARTS = {
  "hook": "Mở đầu", "mot-ngay": "Một ngày làm việc", "kho-khan-thuan-loi": "Khó khăn, thuận lợi",
  "thang-tien-luong": "Thăng tiến và lương", "nganh-hoc": "Học gì", "cau-hoi": "Câu hỏi cuối",
};

const n = (x) => String(Math.round(x * 10) / 10).replace(".", ",");
const cell = (s) => String(s ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");

function kichbanPath(group, name) {
  const dir = join(ROOT, "kichban", group);
  if (!existsSync(dir)) return null;
  for (const sub of readdirSync(dir, { withFileTypes: true }))
    if (sub.isDirectory() && existsSync(join(dir, sub.name, `kichban_${name}_final.md`)))
      return `kichban/${group}/${sub.name}/kichban_${name}_final.md`;
  return null;
}

const file = process.argv[2];
if (!file) {
  console.error("usage: node scripts/script-md.mjs content/<slug>/storyboard.json");
  process.exit(1);
}
const dir = dirname(resolve(file));
const sb = JSON.parse(readFileSync(file, "utf8"));
const [group, name] = relative(join(ROOT, "content"), dir).split(/[\\/]/);
const series = typeof sb.series === "string";

const out = [`# ${sb.title}`, ""];
const kb = kichbanPath(group, name);
out.push(`Bản tổng hợp được tạo từ \`storyboard.json\` bằng \`scripts/script-md.mjs\`; tệp JSON vẫn là nguồn chính. Trạng thái: **${SB_STATUS[sb.status] ?? sb.status}**.${kb ? ` Bản người duyệt đọc ở \`${kb}\`.` : ""}`, "");

out.push("## 1. Đối tượng và mục tiêu", "");
out.push("- **Đối tượng:** học sinh THCS/THPT đang tìm hiểu nghề nghiệp.");
out.push(`- **Mục tiêu:** ${sb.learningObjective}`);
out.push(`- **Định dạng:** ${n(sb.durationSeconds)} giây, ${sb.width}×${sb.height}, ${sb.scenes.length} cảnh. ${sb.format ?? ""}`.trimEnd());
out.push(`- **Câu hỏi kết:** ${sb.closingQuestion}`, "");

out.push("## 2. Các thông tin cần kiểm chứng", "");
out.push("| Mã | Nội dung | Nguồn | Trạng thái |", "|---|---|---|---|");
for (const r of sb.research ?? []) {
  const st = (STATUS[r.status] ?? r.status) + (r.status === "verified" && r.confidence ? ` (${r.confidence})` : "");
  out.push(`| ${r.id} | ${cell(r.claim)} | ${r.sourceUrl || "—"} | ${st} |`);
}

out.push("", "## 3. Kịch bản từng cảnh", "");
out.push(`| Thời gian (giây) |${series ? " Phần |" : ""} Lời đọc | Chữ trên màn hình | Hình ảnh | Âm thanh | Hiệu ứng (mã) | Nguồn |`);
out.push(`|---|${series ? "---|" : ""}---|---|---|---|---|---|`);
for (const s of sb.scenes) {
  out.push(`| ${n(s.start)}–${n(s.start + s.duration)} |${series ? ` ${PARTS[s.part] ?? s.part ?? "—"} |` : ""} ${cell(s.narration)}${s.voice ? ` _(giọng ${s.voice})_` : ""} | ${cell(s.onScreenText)} | ${cell(s.visual)} | ${cell(s.sound) || "—"} | ${(s.sfx ?? []).join(", ") || "—"} | ${(s.factIds ?? []).join(", ") || "—"} |`);
}

const h = sb.hook;
if (h) {
  out.push("", "## 4. Mở đầu", "");
  out.push(`- **Mẫu đã chọn:** \`${h.pattern}\`. Chi tiết và các phương án khác ở \`hook-options.md\`.`);
  out.push(`- **Điều hứa hẹn:** ${h.promise} Cảnh trả lời: \`${h.payoffSceneId}\`.`);
  if (h.alternatives?.length) out.push(`- **Phương án dự phòng:** ${h.alternatives.join(" · ")}`);
}

const notes = join(dir, "script-notes.md");
if (existsSync(notes)) out.push("", readFileSync(notes, "utf8").trim());

writeFileSync(join(dir, "script.md"), out.join("\n") + "\n");
console.log(`wrote ${relative(ROOT, join(dir, "script.md"))} (${sb.scenes.length} scenes, ${n(sb.durationSeconds)} s)`);
