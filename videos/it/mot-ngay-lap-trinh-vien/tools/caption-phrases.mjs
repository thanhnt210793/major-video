#!/usr/bin/env node
// Regroups the captions at natural Vietnamese phrase breaks (the HyperFrames grouping caps fast
// speech at two syllables and splits words such as "lập | trình"). Each scene is phrased
// automatically: break after . ? ! … : and after a comma once a group has 2+ words; a group
// longer than 6 words splits before a linking word (và, nhưng, thì, để…) nearest its middle,
// never inside the word pairs in KEEP. PHRASES overrides a scene by hand ("/" = break).
// Word timings stay those of captions.mjs. Rewrites caption_groups.json and the GROUPS array
// in compositions/captions.html.
//
//   node tools/caption-phrases.mjs [--print]     (run from the HyperFrames project root, after captions.mjs build)

import { readFileSync, writeFileSync } from "node:fs";

const PHRASES = {
  "vong-doi": "Làm phần mềm / thường đi theo một vòng: / lập kế hoạch, / phân tích yêu cầu, / thiết kế, / lập trình, / kiểm thử, / triển khai, / bảo trì. / Ở mỗi bước, / lập trình viên làm gì?",
  "kho-khan-1": "Khó khăn? / Công nghệ đổi nhanh: / trên một trang việc làm, / số tin tuyển IT / cần kỹ năng AI / đã tăng gần gấp đôi / so với năm trước.",
  "kho-khan-2": "Cạnh tranh cũng cao: / cũng trên trang đó, / nửa đầu năm 2026, / việc làm IT / chỉ tăng khoảng 2,6%, / còn số đơn xin việc / tăng hơn 21%.",
  "kho-khan-3": "Và theo một khảo sát, / nhiều người làm IT thấy / việc viết code lặp lại / theo mẫu / đang ít được cần đến, / từ khi công ty dùng AI.",
  "thuan-loi-1": "Còn thuận lợi? / Ngành IT, phần mềm / có lương cao nhất / trong các ngành, / theo một báo cáo tuyển dụng.",
  "gioi-do-1": "Chênh lệch bao nhiêu? / Dưới 5 năm trong nghề, / báo cáo đó ghi / từ 23 đến 82 triệu / một tháng, / tuỳ kinh nghiệm, / kỹ năng, / trách nhiệm công việc / và công ty.",
  "hoc-cao-dang": "Cao đẳng, trung cấp / cũng có ngành / Lập trình máy tính. / Theo một báo cáo, / gần 8 trong 10 / người làm IT được hỏi / học đại học, / hơn 1 trong 10 / học cao đẳng.",
  "ky-nang-1": "Kỹ năng thì sao? / Ngoài chuyên môn, / tiếng Anh là / tiêu chí tuyển dụng quan trọng, / theo một báo cáo lương / mới đây.",
  "ky-nang-3": "Và dự án thật: / nhà tuyển dụng / ngày càng coi trọng / sản phẩm bạn đã làm được.",
  "viet-code": "Rồi viết code. / Trợ lý AI / gợi ý từng đoạn, / nhưng mình vẫn phải đọc kỹ, / vì gợi ý / không phải lúc nào cũng đúng.",
  "cuoi-ngay": "Năm rưỡi, / tắt máy. / Theo luật, / giờ làm bình thường / không quá 8 tiếng một ngày. / Làm thêm / phải được mình đồng ý.",
  "luong-mo": "Cụ thể bao nhiêu? / Mình lấy mức đứng giữa / của một khảo sát: / một nửa người được hỏi / lương cao hơn, / một nửa thấp hơn.",
  question: "Viết code / chỉ là một phần của nghề này. / Bạn muốn xem một ngày / của nghề nào tiếp theo? / Bình luận cho mình nhé!",
  "hai-huong": "Leo thêm một đoạn / sẽ gặp ngã rẽ: / làm chuyên gia, / thiết kế hệ thống / cho cả nhóm, / hay làm quản lý, / dẫn dắt và giúp / mọi người tiến bộ. / Chọn chưa hợp / thường vẫn đổi được.",
  "thuan-loi-2": "Dù cạnh tranh cao, / nhiều công ty / vẫn khó tuyển người giỏi, / trong đó có người làm / ứng dụng điện thoại / và thiết kế / hệ thống phần mềm.",
  "hoc-dai-hoc": "Học gì? / Ở đại học có các ngành như / Khoa học máy tính, / Kỹ thuật phần mềm, / Công nghệ thông tin, / Hệ thống thông tin.",
};
const STRONG = new Set(["cũng", "vẫn", "còn", "chỉ", "phải", "nhưng", "và", "hay", "để", "vì", "nên", "thì", "hoặc", "người"]);
const LINK = new Set(["và", "nhưng", "hay", "thì", "là", "để", "của", "cho", "trong", "với", "rồi", "mới", "vì", "nên", "khi", "như", "hoặc", "mà", "ở", "theo", "có", "không", "chỉ", "được", "về", "từ", "nhiều"]);
const KEEP = new Set(["lập trình", "trình viên", "công nghệ", "việc làm", "sức khoẻ", "tiếng anh", "dự án", "nhà tuyển", "tuyển dụng", "kỹ năng", "người mới", "ra trường", "phần mềm", "máy tính", "thông tin", "hệ thống", "tài liệu", "chính thức", "đồng nghiệp", "xem lại", "góp ý", "nhật ký", "cấu hình", "dấu cách", "đăng nhập", "điện thoại", "tin nhắn", "sản phẩm", "kiểm thử", "chị mai", "anh quân", "giờ chiều", "một ngày", "khó khăn", "thuận lợi", "khảo sát", "báo cáo", "trợ lý", "gợi ý", "chạy thử", "học thêm", "thường xuyên", "đồng ý", "giờ làm", "bình thường", "một tháng", "kinh nghiệm", "hai lăm", "tám giờ", "chín giờ", "ba giờ", "hai giờ", "bốn giờ", "năm giờ", "năm rưỡi", "tám rưỡi", "mười lăm", "bốn mươi", "hai mươi", "mười phút", "phụ trách", "lạc hậu", "tự do", "văn phòng", "ở nhà", "thực tập", "học việc", "chuyên gia", "quản lý", "trí tuệ", "nhân tạo", "dữ liệu", "trung cấp", "cao đẳng", "đại học", "giao tiếp", "làm việc", "trang web", "giới thiệu", "nghề nào", "bình luận", "tiếp theo", "anh chị", "đi trước", "hướng dẫn", "phức tạp", "đơn giản", "độc lập", "kèm sát", "giải pháp", "bài toán", "lên cấp", "quyết định", "tất cả",
  "gỡ lỗi", "điểm dừng", "ứng dụng", "dịch vụ", "thanh toán", "đặt hàng", "giá trị", "tên biến", "trưởng nhóm", "hoàn tiền", "hoá đơn", "yêu cầu", "gộp code",
  "xe máy", "cà phê", "đi làm", "tư thế", "thể thao", "thư giãn", "đứng dậy", "đi lại", "đau cổ", "đau lưng", "gù lưng", "bảy rưỡi", "mười một", "chín rưỡi", "kế hoạch",
  "ước lượng", "phân tích", "thiết kế", "triển khai", "bảo trì", "người dùng", "trường hợp", "120 nghìn", "120 triệu", "50 nghìn", "50 triệu", "một nghìn", "nghìn lần", "sáu bước", "bước một", "bước hai", "bước ba", "bước năm", "bước bốn"]);
const TAIL_PAD = 0.12;

const SB = JSON.parse(readFileSync("../../../content/it/mot-ngay-lap-trinh-vien/storyboard.json", "utf8"));
const CG = JSON.parse(readFileSync("caption_groups.json", "utf8"));
const r3 = (n) => Math.round(n * 1000) / 1000;
const norm = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const low = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N} ]+/gu, "");

function autoPhrase(tokens) {
  const groups = [[]];
  tokens.forEach((t, i) => {
    const g = groups[groups.length - 1];
    g.push(t);
    const strong = /[.?!…:;”"]$/.test(t), comma = /,$/.test(t);
    if (i < tokens.length - 1 && (strong || (comma && g.length >= 2))) groups.push([]);
  });
  const out = [];
  const split = (g) => {
    if (g.length <= 6) { out.push(g); return; }
    let best = -1, bestScore = 1e9;
    for (let k = 2; k <= g.length - 2; k++) {
      const pair = low(`${g[k - 1]} ${g[k]}`);
      if (KEEP.has(pair)) continue;
      const w = low(g[k]);
      const score = Math.abs(k - g.length / 2) + (STRONG.has(w) ? -0.8 : LINK.has(w) ? 0 : 2.5);
      if (score < bestScore) { bestScore = score; best = k; }
    }
    if (best < 0) best = Math.round(g.length / 2);
    split(g.slice(0, best)); split(g.slice(best));
  };
  groups.filter((g) => g.length).forEach(split);
  return out;
}

const byFrame = new Map();
for (const g of CG.groups) for (const w of g.words) {
  if (!byFrame.has(g.frame)) byFrame.set(g.frame, []);
  byFrame.get(g.frame).push({ ...w, frame: g.frame });
}
const groups = [];
for (const [frame, words] of [...byFrame].sort((a, b) => a[0] - b[0])) {
  const sc = SB.scenes[frame - 1];
  const chunks = PHRASES[sc.id] ? PHRASES[sc.id].split(" / ").map((c) => c.split(/\s+/).filter((t) => norm(t))) : autoPhrase(sc.narration.split(/\s+/).filter((t) => norm(t)));
  const flat = chunks.flat();
  if (flat.length !== words.length || !flat.every((t, i) => norm(t) === norm(words[i].text))) {
    console.warn(`caption-phrases: frame ${frame} (${sc.id}) keeps the default grouping: phrasing does not match the words`);
    for (const g of CG.groups.filter((x) => x.frame === frame)) groups.push(g.words.map((w) => ({ ...w, frame })));
    continue;
  }
  let k = 0;
  for (const c of chunks) { groups.push(words.slice(k, k + c.length)); k += c.length; }
  if (process.argv.includes("--print")) console.log(`${String(frame).padStart(2, "0")} ${chunks.map((c) => c.join(" ")).join(" / ")}`);
}
const out = groups.map((ws, gi) => {
  const next = groups[gi + 1];
  let end = r3(ws[ws.length - 1].end + TAIL_PAD);
  if (next && next[0].start < end) end = r3(next[0].start);
  return {
    id: `caption-group-${gi}`, frame: ws[0].frame, start: r3(ws[0].start), end,
    text: ws.map((w) => w.text).join(" "),
    words: ws.map((w, wi) => ({ id: `caption-word-${gi}-${wi}`, text: w.text, start: w.start, end: w.end })),
  };
});
writeFileSync("caption_groups.json", JSON.stringify({ ...CG, groups: out }, null, 2));
const html = readFileSync("compositions/captions.html", "utf8");
const re = /var GROUPS = \[.*?\];\n/s;
if (!re.test(html)) throw new Error("caption-phrases: no GROUPS array in compositions/captions.html");
writeFileSync("compositions/captions.html", html.replace(re, () => `var GROUPS = ${JSON.stringify(out).replace(/</g, "\\u003c")};\n`));
console.log(`caption-phrases: ${out.length} groups (was ${CG.groups.length})`);
