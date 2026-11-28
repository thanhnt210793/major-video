#!/usr/bin/env node
// Writes STORYBOARD.md and SCRIPT.md for "mot-ngay-lap-trinh-vien" from the approved
// storyboard.json (frames map 1:1 to scenes; narration verbatim; durations from the storyboard).
// World changes get a short blur crossfade; everything else cuts inside one shared world.
//
//   node tools/gen-docs.mjs        (run from the HyperFrames project root)

import { readFileSync, writeFileSync } from "node:fs";

const SB = JSON.parse(readFileSync("../../../content/it/mot-ngay-lap-trinh-vien/storyboard.json", "utf8"));
const id = (s, i) => `${String(i + 1).padStart(2, "0")}-${s.id}`;
const t = (n) => String(Math.round(n * 100) / 100);
// world of each scene → the incoming frame of a world change crossfades
const WORLD = (s) => (s.id === "hop-nhom" ? "room" : s.id === "di-lam" || s.id === "vao-may" ? "commute" : s.part === "mot-ngay" || s.part === "hook" ? "office" : s.part === "thang-tien-luong" ? "board" : "phone");
const PART_VI = { hook: "Mở đầu", "mot-ngay": "Phần 1 · Một ngày", "kho-khan-thuan-loi": "Phần 2 · Khó khăn, thuận lợi", "thang-tien-luong": "Phần 3 · Lương từng bậc", "nganh-hoc": "Phần 4 · Học gì", "cau-hoi": "Kết" };

const sb = [];
sb.push("---", "format: 1080x1920", `duration: ${t(SB.durationSeconds)}s`, `message: "${SB.learningObjective.replaceAll('"', "'")}"`,
  "arc: Câu hỏi mở đầu (lương trăm triệu: thật hay đùa?) → bản đồ 4 phần (câu trả lời ở phần 3) → Một ngày (đi làm chia đôi màn hình, vòng đời phần mềm 7 bước, 9:00 → 17:30: phân tích, thiết kế, viết code, tự kiểm thử và gỡ lỗi, khách báo lỗi 120 nghìn thành 120 triệu) → Khó khăn, thuận lợi (chat với em họ) → Lương từng bậc (bảng trắng, gọi video; trăm triệu ở vị trí cao nhất, công ty nước ngoài, làm ở nước ngoài) → Học gì (chat) → Câu hỏi",
  "audience: Học sinh THCS/THPT", "mode: autonomous", "music: none", "---", "");
sb.push("## Video direction", "",
  "- **Bảng màu (assets/style.json):** nền #0F1E33, navy nhạt #1B2E4A, chữ #F5EFE4, nhấn #14B8A6; cảnh báo #F2A93B, lỗi #E5534B, thành công #3FB68B. Phông Be Vietnam Pro, code JetBrains Mono.",
  "- **Năm thế giới, một bộ dựng (tools/gen-frames.mjs + tools/p1-*.mjs):** đường đi làm và phòng ở nhà (chia đôi màn hình, khung 3–4), văn phòng (bàn mình, màn hình, bàn phím, ly cà phê sáng / trà sữa chiều, điện thoại trên bàn; bàn chị Mai có anh Quân đứng cạnh; máy quay lia x = 0 / 1320, tường parallax 55%), phòng họp (khung 20), điện thoại chat với em họ buổi tối (phần 2 và 4), bảng trắng vẽ bậc thang khi gọi video với em họ (phần 3).",
  "- **Dải bốn phần ở góc trên:** từ cuối khung 2 tới hết video, ô của phần đang xem sáng màu cam. Đầu khung 30, 37, 51: tờ giấy nhớ lớn \"Phần n\" hiện 1,5 giây trên hình đang chạy rồi bay về ô của nó; lời đọc chạy ngay bên dưới.",
  "- **Chuyển động (assets/style.json → motion):** vào power3.out, ra power2.in, máy quay sine.inOut, pop back.out(1.6) chỉ cho thẻ, sticker, dấu tick; số và biểu đồ không nảy. Mỗi phần tử hiện đúng lúc lời đọc nhắc tới (thời điểm từng chữ trong audio_meta.json).",
  "- **Chuyển cảnh:** cắt trong cùng một thế giới (trạng thái khung trước mang sang khung sau); đổi thế giới thì mờ chéo 0,4 giây. Nhảy giờ là một cái chớp mắt: khung trước nhắm mắt ở cuối, khung sau mở mắt ở đầu (kể cả 17:30 ở công ty → 21:00 ở nhà).",
  "- **Góc nhìn thứ nhất (tools/pov.mjs):** cẳng tay, bàn tay theo phối cảnh; máy quay rung nhẹ theo nhịp thở (tính theo thời gian tuyệt đối nên không giật ở chỗ cắt); quay đầu có chúi và nghiêng nhẹ; nền xa hơi mờ, góc khung hơi tối; chuột bấm, kéo bôi vàng; nhấp cà phê; đồng nghiệp vỗ vai, nhìn thẳng vào mình khi nói. Điện thoại cầm bằng hai tay, nghiêng nhẹ, thấy phòng phía sau, ngón cái lướt khi tin nhắn cuộn. Bảng trắng: cánh tay mình cầm bút viết từ góc dưới phải.",
  "- **Không có:** 3D, ảnh thật, emoji (biểu tượng vẽ SVG), thương hiệu thật, tên trường.",
  "");
// world changes that happen behind closed eyes (the outgoing frame ends on a blink) are plain cuts
const BLINK_IN = new Set(["kho-khan-1"]);
SB.scenes.forEach((s, i) => {
  const prev = SB.scenes[i - 1];
  const tr = prev && WORLD(prev) !== WORLD(s) && !BLINK_IN.has(s.id) ? "crossfade 0.4s" : "cut";
  sb.push(`## Frame ${i + 1} — ${s.onScreenText.replaceAll('"', "'")}`, "",
    `- scene: ${PART_VI[s.part] ?? s.part} · ${s.visual.split(/[.;:]/)[0]}`,
    `- duration: ${t(s.duration)}s`,
    `- poster: ${t(Math.min(s.duration - 0.2, Math.max(1, s.duration * 0.6)))}`,
    `- transition_in: ${tr}`,
    "- status: animated",
    `- voiceover: "${s.narration.replaceAll('"', "'")}"`,
    `- src: compositions/frames/${id(s, i)}.html`,
    "- blueprint: compose",
    `- sfx: ${(s.sfx ?? []).join(", ") || "(không)"}`,
    "", `Hình ảnh: ${s.visual}`, "", `Chữ trên màn hình: ${s.onScreenText || "(không)"}`, "", `Âm thanh: ${s.sound ?? "(không)"}`, "");
});
writeFileSync("STORYBOARD.md", sb.join("\n"));

const sc = [];
sc.push("# SCRIPT — mot-ngay-lap-trinh-vien", "",
  "**Voice:** Hải Đăng (người kể). VieNeu-TTS 3.8.3, giọng có sẵn.",
  "**Voice direction:** Kể chuyện thân thiện, rõ ràng. Mỗi câu chọn lượt lên xuống giọng nhiều nhất trong 4 lượt mà Whisper nghe đúng chữ (tools/pick-takes.mjs).", "",
  "Lời dẫn khóa theo storyboard.json (VO_MODE verbatim); âm thanh đã tạo sẵn: assets/voice/NN.wav (tools/make-voice.mjs).", "", "---", "");
SB.scenes.forEach((s, i) => {
  sc.push(`## Line ${i + 1} — ${s.onScreenText} (Frame ${i + 1})`, "", `**Time:** ${t(s.start)} – ${t(s.start + s.duration)}s`, "", `    ${s.narration}`, "");
});
writeFileSync("SCRIPT.md", sc.join("\n"));
console.log("wrote STORYBOARD.md and SCRIPT.md:", SB.scenes.length, "frames,", SB.durationSeconds, "s");
