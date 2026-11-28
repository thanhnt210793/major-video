#!/usr/bin/env node
// Generates compositions/frames/NN-*.html for "mot-ngay-lap-trinh-vien" (one frame per scene).
// Part 1 lives in tools/p1-*.mjs (the office world, the commute, the life-cycle ring, the debugger);
// parts 2–4 are below: the phone chat with the cousin at night (parts 2 and 4, home.mjs) and the
// whiteboard ladder on a video call (part 3, board.mjs). The corner strip of the four parts rides in
// every frame's overlay from the end of frame 2. Reveal cues come from audio_meta.json word timings.
//
//   node tools/gen-frames.mjs        (run from the HyperFrames project root)
//   FRAMES_ONLY=id,id FRAMES_OUT=<dir> node tools/gen-frames.mjs   (some frames only, into another folder; tools/solo.mjs uses it)
//
// Before a render, run tools/build.mjs instead: transitions.mjs pads the frames that cross-fade out,
// and running this generator alone afterwards removes that padding (the outgoing frame vanishes mid-fade).
// A scene without a generator gets a placeholder frame only with ALLOW_PLACEHOLDERS=1.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { BANNER, C, FACT, META, N, ROOT, SB, STRIP_HTML, TAG, cue, esc, frameFile, r2, scene, stripSlot, tick, voiceEnd } from "./common.mjs";
import { FR, OST, P1_MODULES, placeholder } from "./frames-core.mjs";
import { REACTS, VIEW, homeCss, homeJs, homeSway, homeWorld, layout } from "./home.mjs";
import { PIP, RUNGS, boardCss, boardJs, boardWorld, markerHand, rowTop, stickFig } from "./board.mjs";

const ONLY = (process.env.FRAMES_ONLY ?? "").split(",").map((s) => s.trim()).filter(Boolean);
// part 1 modules register their frames on import; with FRAMES_ONLY a broken module only costs its own frames
for (const m of P1_MODULES) {
  try { await import("./" + m); } catch (e) { if (!ONLY.length) throw e; console.warn(`WARN ${m}: ${e.message}`); }
}
const idOf = (n) => `${String(n).padStart(2, "0")}-${scene(n).id}`;

// ── parts 2 and 4 · the phone at night ────────────────────────────────────────
const est = (s, perLine) => Math.max(1, Math.ceil(s.replace(/<[^>]+>/g, "").length / perLine));
// card height from its content (fonts: title 42 px ≈ 24 chars/line, stat 31 px ≈ 33 chars/line)
const cardH = (it) => 54 + 41 + 12 + est(it.title, 23) * 50 + 12 + (it.illu ? 252 : 0) + (it.chips ? Math.ceil(it.chips.length / 2) * 74 + 12 : 0)
  + (it.stats ?? []).reduce((a, s) => a + est(s, 32) * 40 + 12, 0) + (it.src ? 32 : 0);
const bubbleH = (t) => 46 + est(t, 27) * 44;
const mk = (it) => ({ ...it, h: it.h ?? (it.kind === "in" ? bubbleH(it.text) : it.kind === "typing" ? 88 : it.kind === "sticker" ? 190 : cardH(it)) });

const CHAT2 = layout([
  { id: "q1", kind: "in", text: "Làm lập trình viên khó không ạ?" },
  { id: "k1", kind: "card", tone: "amber", chip: "KHÓ KHĂN 1/4", title: "Công nghệ đổi nhanh", illu: "chip", stats: ["Tin tuyển dụng IT cần kỹ năng AI: <b>+94,4%</b>", "6 tháng đầu 2026 so với 6 tháng đầu 2025"], src: "Saramin Vietnam (TopDev)", scene: "kho-khan-1", cueW: "công" },
  { id: "k2", kind: "card", tone: "amber", chip: "KHÓ KHĂN 2/4", title: "Cạnh tranh cao", illu: "door", stats: ["Việc làm IT <b>+2,58%</b>", "Đơn xin việc <b>+21,3%</b>"], src: "Saramin (TopDev) · 6 tháng đầu 2026", scene: "kho-khan-2", cueW: "cạnh" },
  { id: "k3", kind: "card", tone: "amber", chip: "KHÓ KHĂN 3/4", title: "Code theo mẫu ít được cần", illu: "repeat", stats: ["Người làm IT có dùng AI hằng ngày: viết code lặp lại theo mẫu ít được cần hơn sau khi công ty dùng AI"], src: "Khảo sát ITviec 2025", scene: "kho-khan-3", cueW: "và" },
  { id: "s1", kind: "sticker", sticker: "surprised", scene: "kho-khan-3", end: true },
  { id: "k4", kind: "card", tone: "amber", chip: "KHÓ KHĂN 4/4", title: "Sức khoẻ khi ngồi lâu", illu: "sitting", stats: ["Cứ ngồi 40–50 phút: đứng dậy đi lại 5 phút"], src: "NHS · CCOHS · WHO 2020", scene: "kho-khan-4", cueW: "cuối", reactEnd: true },
  { id: "t1", kind: "card", tone: "teal", chip: "THUẬN LỢI 1/3", title: "Lương cao", illu: "trophy", stats: ["Lương <b>cao nhất</b> các ngành"], src: "TopCV 2025–2026", scene: "thuan-loi-1", cueW: "thuận" },
  { id: "t2", kind: "card", tone: "teal", chip: "THUẬN LỢI 2/3", title: "Người giỏi vẫn thiếu", illu: "magnifier", stats: ["Khó tuyển nhất: kỹ sư AI, lập trình ứng dụng di động, kiến trúc sư phần mềm…"], src: "TopCV 2025–2026", scene: "thuan-loi-2", cueW: "nhiều" },
  { id: "t3", kind: "card", tone: "teal", chip: "THUẬN LỢI 3/3", title: "AI, dữ liệu, an ninh mạng được săn đón", illu: "growth", stats: ["Có trường hợp lương các mảng này tăng tới <b>30%</b>"], src: "Adecco Việt Nam 2026", scene: "thuan-loi-3", cueW: "AI" },
  { id: "ty1", kind: "typing", scene: "thuan-loi-3", end: true },
  { id: "q2", kind: "in", text: "Thế lương trăm triệu… thật hay đùa ạ?", scene: "thuan-loi-3", end: true, replaces: "ty1" },
].map(mk));

const CHAT4 = layout([
  { id: "q3", kind: "in", text: "Vậy em nên học ngành gì ạ?" },
  { id: "m1", kind: "list", tone: "teal", chip: "ĐẠI HỌC", title: "Ngành đại học (danh mục từ 2027)", chips: ["Khoa học máy tính", "Kỹ thuật phần mềm", "Công nghệ thông tin", "Hệ thống thông tin"], src: "Danh mục ngành của Bộ Giáo dục và Đào tạo, áp dụng tuyển sinh từ 2027", scene: "hoc-dai-hoc", cueW: "học?", chipW: [["khoa", 1], ["kỹ", 1], ["công", 1], ["hệ", 1]], h: 640 },
  { id: "m2", kind: "list", tone: "teal", chip: "CŨNG LÀ NGÀNH ĐẠI HỌC", title: "Thích AI, dữ liệu?", chips: ["Trí tuệ nhân tạo", "Khoa học dữ liệu"], src: "Cùng danh mục ngành", scene: "hoc-ai-du-lieu", cueW: "nếu", chipW: [["trí", 1], ["khoa", 1]], h: 400 },
  { id: "m3", kind: "card", tone: "navy", chip: "CAO ĐẲNG, TRUNG CẤP", title: "Lập trình máy tính", illu: "edu", stats: ["Người làm IT được hỏi đã học ở đâu (tổng hơn 100%) · TopCV 2025–2026"], src: "Tên ngành: Thông tư 77/2026", scene: "hoc-cao-dang", cueW: "cao" },
  { id: "sk1", kind: "card", tone: "teal", chip: "KỸ NĂNG 1/3", title: "Tiếng Anh", illu: "english", stats: ["Tiếng Anh: tiêu chí tuyển dụng quan trọng, bên cạnh chuyên môn"], src: "Adecco Việt Nam 2026", scene: "ky-nang-1", cueW: "tiếng" },
  { id: "sk2", kind: "card", tone: "teal", chip: "KỸ NĂNG 2/3", title: "Giao tiếp, làm việc nhóm", illu: "team", stats: ["Ứng viên IT hay thiếu: giao tiếp, truyền đạt · TopCV 2025–2026", "Nhà tuyển dụng coi trọng giao tiếp, làm việc nhóm · Adecco Việt Nam 2026"], src: "", scene: "ky-nang-2", cueW: "rồi" },
  { id: "sk3", kind: "card", tone: "teal", chip: "KỸ NĂNG 3/3", title: "Làm dự án thật", illu: "folder", stats: ["Nhà tuyển dụng ngày càng coi trọng sản phẩm đã làm (portfolio) · Adecco Việt Nam 2026", "Doanh nghiệp IT ưu tiên ứng viên có dự án cụ thể · TopCV 2025–2026"], src: "", scene: "ky-nang-3", cueW: "dự" },
  { id: "s2", kind: "sticker", sticker: "sparkle", scene: "bat-dau", at: 0.15 },
  { id: "fin", kind: "card", tone: "amber", chip: "BẮT ĐẦU TỪ BÂY GIỜ", title: "Tiếng Anh + 1 dự án nhỏ", illu: "website", stats: ["Nhớ xin phép trước khi đăng ảnh bạn bè"], src: "", scene: "bat-dau", cueW: "bắt" },
  { id: "q4", kind: "in", text: "Em cảm ơn ạ! Còn nghề khác thì sao?", scene: "question", at: 0.2 },
].map(mk));

const SKILLS = ["Tiếng Anh", "Giao tiếp", "Dự án thật"];
const pinBar = (P, done, show) => `<div id="${P}pin" class="${P}pin" style="opacity:${show ? 1 : 0};"><b>Kỹ năng</b>${SKILLS.map((s, i) => `<span id="${P}box-${i}" class="${P}box${i < done ? ` ${P}boxon` : ""}"><em><span id="${P}boxt-${i}" style="position:absolute;left:-4px;top:-4px;opacity:${i < done ? 1 : 0};">${tick(32)}</span></em>${s}</span>`).join("")}</div>`;

// the chat camera alternates push-in / pull-out so cuts between chat frames stay continuous
const ZIN = (n) => (n - (n < N("luong-mo") ? N("kho-khan-1") : N("hoc-dai-hoc"))) % 2 === 0;
// the cousin reacts to my cards (Messenger-style badge on the card corner)
// scroll that keeps item `it` in view (its bottom near the viewport bottom)
const scrollFor = (it) => Math.max(0, it.y + it.h - (VIEW.h - 90));
function chatFrame(n, chat, o = {}) {
  const sid = scene(n).id;
  const mine = chat.filter((it) => it.scene === sid);
  const firstIdx = chat.indexOf(mine[0]);
  const before = chat.slice(0, firstIdx);
  const scroll0 = o.scroll0 ?? (before.length ? scrollFor(before[before.length - 1]) : 0);
  const goneBefore = new Set(chat.slice(0, firstIdx).filter((x) => x.replaces).map((x) => x.replaces));
  const items = chat.filter((it) => !goneBefore.has(it.id)).map((it) => ({ ...it, shown: chat.indexOf(it) < firstIdx, shownChips: chat.indexOf(it) < firstIdx ? 99 : 0 }));
  FR.push({
    n, css: (P) => homeCss(P),
    world: (P) => homeWorld(P, { items, scroll0, clock: o.clock ?? "21:00", pin: o.pin ? o.pin(P) : "" }),
    zoom0: { s: ZIN(n) ? 1 : 1.035, x: 540, y: 900 },
    pov: true, sway: homeSway, blinkClosed: o.blinkIn,
    overlay: (P) => STRIP_HTML(P, o.lit0 ?? o.part, true) + (o.banner ? BANNER(P, o.part) : "") + (o.overlay ? o.overlay(P) : ""),
    script: (P, nn, D) => {
      const lines = [homeJs(o.bg0 ?? 0, o.bg1 ?? -30)];
      if (o.blinkIn) lines.push("blinkOpen(0.04, 0.24);");
      if (o.banner) { const s = stripSlot(o.part); lines.push(`banner(${o.part}, ${s.x}, ${s.y});`); }
      let t0 = 0.3;
      for (const it of mine) {
        const at = it.end ? (it.replaces ? r2(D - 0.55) : r2(Math.max(voiceEnd(nn) + 0.05, D - (it.kind === "typing" ? 1.5 : 1.1)))) : r2(Math.max(t0, arrivalOf(it, nn)));
        const sc = scrollFor(it);
        lines.push(`scrollTo(${sc}, ${r2(Math.max(0, at - 0.15))}, 0.6);`);
        if (it.replaces) lines.push(`fadeOut($("it-${it.replaces}"), ${r2(at - 0.05)}, 0.15);`);
        lines.push(`arrive("${it.id}", ${at});`);
        if (it.kind === "card" || it.kind === "list") lines.push(`thumbTap(${r2(Math.max(0, at - 0.35))});`);
        if (it.kind === "typing") lines.push(`typingDots("${it.id}", ${r2(at + 0.2)}, ${r2(D)});`);
        if (it.chips) it.chipW.forEach(([w, nth], k) => lines.push(`pop($("cp-${it.id}-${k}"), ${r2(Math.max(at + 0.35 + k * 0.4, cue(nn, w, { nth, f: 0.3 + k * 0.15 })))}, 0.8);`));
        t0 = at + 0.6;
      }
      lines.push(`zoom(${ZIN(nn) ? 1.035 : 1}, 0, D, "sine.inOut");`);
      for (const it of mine) if (REACTS[it.id]) lines.push(`pop($("re-${it.id}"), ${r2(it.reactEnd ? D - 0.75 : Math.min(D - 0.5, (it.end ? D - 0.9 : Math.max(arrivalOf(it, nn), 0.3)) + 2.2))}, 0.4);`);
      lines.push(o.script ? o.script(P, nn, D) : "");
      return lines.join("\n  ");
    },
  });
}

// illustration motion per card, timed from the card's arrival A (seek-safe)
const illuJs = {
  chip: () => `[["${C.warn}", 0.6], ["${C.ok}", 1.4], ["${C.err}", 2.2], ["${C.teal}", 3.0]].forEach(function (c) { tl.to($("chipbody"), { fill: c[0], duration: 0.4, ease: "sine.inOut" }, A + c[1]); }); tl.fromTo($("spark"), { opacity: 0.3 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: 3, ease: "sine.inOut" }, A + 0.5);`,
  door: () => `tl.to($("queue"), { x: 16, duration: 0.7, ease: "sine.inOut", yoyo: true, repeat: 3 }, A + 0.6);`,
  hourglass: () => `tl.to($("hg"), { rotation: 180, svgOrigin: "200 120", duration: 0.9, ease: "power2.inOut" }, A + 1.0);`,
  trophy: () => `tl.fromTo($("shine"), { x: -40, opacity: 0 }, { x: 120, opacity: 1, duration: 0.8, ease: "sine.inOut" }, A + 0.7); tl.to($("shine"), { opacity: 0, duration: 0.2 }, A + 1.5);`,
  magnifier: () => `tl.fromTo($("mag"), { x: 0 }, { x: -110, y: -20, duration: 1.3, ease: "sine.inOut", yoyo: true, repeat: 1 }, A + 0.5);`,
  homework: () => `tl.fromTo($("bolt"), { opacity: 0.4 }, { opacity: 1, duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut" }, A + 0.5); tl.fromTo($("hwpath"), { strokeDashoffset: 40 }, { strokeDashoffset: 0, duration: 0.6, repeat: 4, ease: "none" }, A + 1.0);`,
  fork: () => `[0, 1, 2].forEach(function (i) { tl.to($("fk-" + i), { strokeDashoffset: 0, duration: 0.6, ease: "power2.out" }, A + 0.5 + i * 0.35); tl.fromTo($("fki-" + i), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.6)", transformOrigin: "50% 50%" }, A + 1.0 + i * 0.35); });`,
  donut: () => `[0, 1, 2].forEach(function (i) { tl.fromTo($("dl-" + i), { opacity: 0 }, { opacity: 1, duration: 0.3 }, A + 0.6 + i * 0.3); });`,
  english: () => `tl.fromTo($("eb-0"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.6)" }, A + 0.5); tl.fromTo($("eb-1"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.6)" }, A + 1.0);`,
  team: () => `[0, 1, 2].forEach(function (i) { tl.fromTo($("tm-" + i), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: "power3.out" }, A + 0.4 + i * 0.2); }); tl.fromTo($("tmb"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.6)", transformOrigin: "50% 100%" }, A + 1.2); tl.to($("tml"), { strokeDashoffset: 0, duration: 0.6, ease: "power1.inOut" }, A + 0.9);`,
  folder: () => `tl.fromTo($("badge"), { rotation: -10, opacity: 0 }, { rotation: 4, opacity: 1, duration: 0.4, ease: "back.out(1.6)", svgOrigin: "435 125" }, A + 0.7);`,
  website: () => `[0, 1, 2].forEach(function (i) { tl.fromTo($("ws-" + i), { opacity: 0 }, { opacity: 1, duration: 0.3 }, A + 0.6 + i * 0.25); });`,
  repeat: () => `[0, 1, 2].forEach(function (i) { tl.to($("rp-" + i), { opacity: 0.25, duration: 0.4, ease: "power1.inOut" }, A + 0.8 + i * 0.3); }); pop($("rp-x"), A + 1.8, 0.6);`,
  growth: () => `[0, 1, 2, 3].forEach(function (i) { tl.fromTo($("gr-" + i), { scaleY: 0, transformOrigin: "50% 100%" }, { scaleY: 1, transformOrigin: "50% 100%", duration: 0.4, ease: "power2.out" }, A + 0.5 + i * 0.15); }); tl.to($("gr-a"), { strokeDashoffset: 0, duration: 0.6, ease: "power1.inOut" }, A + 1.2);`,
  edu: () => `[0, 1, 2].forEach(function (i) { tl.fromTo($("ed-" + i), { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, transformOrigin: "0% 50%", duration: 0.5, ease: "power2.out" }, A + 0.5 + i * 0.25); });`,
};
const arrivalOf = (it, n) => r2(it.at ?? Math.max(0.3, n === N("kho-khan-1") || n === N("hoc-dai-hoc") ? 1.6 : 0, cue(n, it.cueW, { f: 0.08 }) - 0.15));
const withIllu = (chat, sid) => (P, n, D) => {
  const it = chat.find((x) => x.scene === sid && x.illu);
  return it ? `{ const A = ${arrivalOf(it, n)}; ${illuJs[it.illu]()} }` : "";
};

chatFrame(N("kho-khan-1"), CHAT2, { part: 2, lit0: 1, banner: true, blinkIn: true, bg0: 0, bg1: -12, script: withIllu(CHAT2, "kho-khan-1") });
// a second beat in a long scene: each number lights up as it is read, and more applicants join the queue
chatFrame(N("kho-khan-2"), CHAT2, { part: 2, bg0: -12, bg1: -22, script: (P, n, D) => {
  const tJ = r2(cue(n, "việc", { f: 0.4 }) - 0.1), tA = r2(cue(n, "đơn", { f: 0.7 }) - 0.1), tOff = r2(Math.max(tA + 1.6, D - 0.6));
  return withIllu(CHAT2, "kho-khan-2")(P, n, D) + `
  tl.to($("st-k2-0"), { backgroundColor: "rgba(242,169,59,0.22)", duration: 0.3 }, ${tJ}); tl.to($("st-k2-0"), { backgroundColor: "rgba(242,169,59,0)", duration: 0.3 }, ${r2(tA - 0.1)});
  tl.to($("st-k2-1"), { backgroundColor: "rgba(229,83,75,0.3)", duration: 0.3 }, ${tA}); tl.to($("st-k2-1"), { backgroundColor: "rgba(229,83,75,0)", duration: 0.4 }, ${tOff});
  tl.fromTo($("qmore"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, ${r2(tA + 0.3)});`;
} });
chatFrame(N("kho-khan-3"), CHAT2, { part: 2, bg0: -22, bg1: -34, script: withIllu(CHAT2, "kho-khan-3") });
// sitting a lot: red dots on the neck and the lower back as they are named, then the figure stands up and steps
// away and the advice line appears (NHS · CCOHS · WHO 2020, fact-057)
chatFrame(N("kho-khan-4"), CHAT2, { part: 2, bg0: -34, bg1: -40, script: (P, n, D) => {
  const A = arrivalOf(CHAT2.find((x) => x.id === "k4"), n);
  const tC = r2(Math.max(A + 0.6, cue(n, "cổ", { f: 0.3 }))), tL = r2(Math.max(tC + 0.5, cue(n, "lưng", { f: 0.38 }))), tD = r2(Math.max(tL + 1.2, cue(n, "đứng", { f: 0.7 })));
  return `tl.set($("st-k4-0"), { opacity: 0 }, 0);
  pop($("dot-0"), ${tC}, 0.6); pop($("dot-1"), ${tL}, 0.6);
  tl.to([$("dot-0"), $("dot-1"), $("sit")], { opacity: 0, duration: 0.3, ease: "power2.in" }, ${tD});
  tl.fromTo($("stand"), { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.45, ease: "power3.out" }, ${r2(tD + 0.1)});
  fadeIn($("st-k4-0"), ${r2(tD + 0.35)}, 0.4, 10);`;
} });
chatFrame(N("thuan-loi-1"), CHAT2, { part: 2, bg0: -40, bg1: -46, script: withIllu(CHAT2, "thuan-loi-1") });
chatFrame(N("thuan-loi-2"), CHAT2, { part: 2, bg0: -46, bg1: -54, script: withIllu(CHAT2, "thuan-loi-2") });
chatFrame(N("thuan-loi-3"), CHAT2, { part: 2, bg0: -54, bg1: -66, script: withIllu(CHAT2, "thuan-loi-3") });

// ── part 3 · the whiteboard ladder on a video call ────────────────────────────
const { PAY_BEATS, mapSvg, MAP_PINS } = await import("./board.mjs");
const MKX = 330;   // text starts here (row left)
function boardFrame(n, o) {
  FR.push({
    n, css: (P) => boardCss(P) + (o.css ?? ""),
    world: (P) => boardWorld(P, { done: o.done, head: o.head, median: o.median, extra: o.extra ? o.extra(P) : "" }),
    hands: (P) => markerHand(P),
    zoom0: o.zoom0, pov: true, sway: 'sway([$("sw"), $("fg")], [1, 1]);',
    overlay: (P) => STRIP_HTML(P, o.lit0 ?? 3, true) + PIP(P, "neutral", o.pip !== false) + (o.banner ? BANNER(P, 3) : "") + (o.tag ? TAG(P, esc(OST(n))).replace('style="opacity:0;', `style="opacity:0;${OST(n).length > 44 ? "font-size:32px;" : ""}`) : "") + (o.overlay ? o.overlay(P) : ""),
    script: (P, nn, D) => boardJs() + `
  ${o.banner ? `banner(3, ${stripSlot(3).x}, ${stripSlot(3).y});` : ""}
  ${o.tag ? `fadeIn($("tag"), 0.2);` : ""}
  ${o.script(P, nn, D)}`,
  });
}
// write one rung: rung line, the climber steps up, years → pay → work, doodle
const rungJs = (k, tY, tP, tW, D) => {
  const y = rowTop(k);
  return `
  draw("rung-${k}", ${r2(tY - 0.3)}, 0.35);
  tl.set($("row-${k}"), { opacity: 1 }, 0); ["ry-${k}", "rp-${k}", "rw-${k}", "rd-${k}"].forEach(function (id) { tl.set($(id), { opacity: 0 }, 0); });
  writeAt("ry-${k}", ${MKX}, ${MKX + 300}, ${y + 40}, ${r2(tY)}, 0.5);
  writeAt("rp-${k}", ${MKX}, ${MKX + (k === 0 ? 560 : 260)}, ${y + 100}, ${r2(Math.max(tY + 0.7, tP))}, 0.45);
  writeAt("rw-${k}", ${MKX}, ${MKX + 480}, ${y + 150}, ${r2(Math.max(tY + 1.4, tW))}, 0.7);
  tl.fromTo($("rd-${k}"), { opacity: 0, scale: 0.7, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.6)" }, ${r2(Math.max(tY + 2.2, tW + 0.75))});
  tl.to($("climber"), { opacity: 1, duration: 0.2 }, ${r2(tY - 0.2)});
  tl.to($("climber"), { y: ${rowTop(k) + 106}, duration: 0.55, ease: "power2.inOut" }, ${r2(tY - 0.2)});
  tl.to($("rung-${k}"), { stroke: "#0E6B61", duration: 0.3 }, ${r2(tY + 0.3)});
  ${k === 0 ? "" : `mkRest(${r2(Math.min(D - 0.6, Math.max(tY + 2.4, tW + 1.0)))});`}
  ${k === 0 ? `origin(540, ${y + 80}, 0); zoom(1.05, 0.2, 1.6, "sine.inOut");` : `origin(540, ${y + 80}, 0.1, 1.4);`}`;
};

boardFrame(N("luong-mo"), {
  done: 0, head: 0, median: true, banner: true, lit0: 2, pip: false,
  script: (P, n, D) => {
    const tL = cue(n, "vẽ", { f: 0.2 }), tM = cue(n, "mức", { f: 0.36 }), tN = cue(n, "một", { nth: 2, f: 0.62 }), tC = cue(n, "cao", { f: 0.75 });
    return `
  tl.set($("h0"), { opacity: 0 }, 0); ["md-0", "md-1", "md-2", "md-3", "md-4"].forEach(function (id) { tl.set($(id), { opacity: 0 }, 0); });
  pop($("pip"), 0.5, 0.6);
  writeAt("h0", 70, 520, 350, ${r2(Math.max(1.6, tL + 0.2))}, 0.6);
  writeAt("h1", 70, 830, 410, ${r2(Math.max(2.4, tM))}, 0.9);
  [0, 1, 2, 3, 4].forEach(function (i) { tl.fromTo($("md-" + i), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, ${r2(Math.max(3.0, tN - 0.2))} + i * 0.12); });
  draw("mdring", ${r2(Math.max(3.8, tC))}, 0.5);
  tl.to($("mdtxt"), { opacity: 1, duration: 0.3 }, ${r2(Math.max(4.1, tC + 0.4))});
  mkRest(${r2(D - 0.7)});
  nod(${r2(Math.max(4.0, tC + 0.2))});`;
  },
});
RUNGS.forEach((r, k) => {
  const n = N(r.id);
  const W1 = { "bac-thuc-tap": ["thực", "học", "nên"], "bac-moi": ["dưới", "12", "làm"], "bac-junior": ["một", "25", "tự"], "bac-middle": ["ba", "30", "làm"], "bac-senior": ["năm", "40", "nhận"], "bac-tren-8": ["trên", "55", "khoan,"] }[r.id];
  boardFrame(n, {
    done: k, head: k === 0 ? 1 : k === 1 ? 1.5 : 2, median: k === 0, zoom0: k === 0 ? undefined : { s: 1.05, x: 540, y: rowTop(k - 1) + 80 },
    // top rung (55 triệu): the cousin holds a paper note up to the camera from the video-call tile, calm
    overlay: k === 5 ? (P) => `<div id="${P}note" style="position:absolute;left:600px;top:468px;width:300px;padding:14px 18px 16px;border-radius:6px;background:#FFF6DC;box-shadow:0 12px 24px rgba(0,0,0,0.45);color:#1B2E4A;font-size:30px;font-weight:800;line-height:1.2;text-align:center;opacity:0;"><i style="position:absolute;left:110px;top:-12px;width:80px;height:24px;background:rgba(242,169,59,0.55);transform:rotate(-3deg);"></i>Chưa tới 100 triệu ạ?</div>` : undefined,
    script: (P, nn, D) => {
      const tY = cue(nn, W1[0], { f: 0.02 }) + 0.1, tP = cue(nn, W1[1], { f: 0.3 }), tW = cue(nn, W1[2], { f: 0.55 });
      return (k === 0 ? `
  tl.set($("mdring"), { strokeDashoffset: 0 }, 0); tl.set($("mdtxt"), { opacity: 1 }, 0);
  ["md-0", "md-1", "md-2", "md-3", "md-4"].forEach(function (id) { tl.to($(id), { opacity: 0, duration: 0.3 }, 0.05); }); tl.to($("mdring"), { opacity: 0, duration: 0.3 }, 0); tl.to($("mdtxt"), { opacity: 0, duration: 0.3 }, 0);
  draw("rail1", 0.1, 0.5); draw("rail2", 0.2, 0.5);
  tl.set($("h3"), { opacity: 0 }, 0); writeAt("h3", 70, 830, 470, ${r2(Math.min(D - 1.6, tW + 0.9))}, 0.7); mkRest(${r2(D - 0.75)});` : "")
        + (k === 1 ? `
  tl.to($("h1"), { opacity: 0, duration: 0.3 }, ${r2(tP - 0.2)}); tl.set($("h2"), { opacity: 0 }, 0); tl.to($("h2"), { opacity: 1, duration: 0.4 }, ${r2(tP + 0.1)});` : "")
        + rungJs(k, Math.max(k === 0 ? 0.75 : 0.35, tY), tP, tW, D)
        + (k === 3 || k === 5 ? `\n  wow(${r2(tP + 0.2)});` : `\n  nod(${r2(tP + 0.3)});`)
        + (k === 5 ? `\n  tl.to($("rw-5"), { color: "#8A5208", duration: 0.3 }, ${r2(tW + 0.8)});
  tl.fromTo($("note"), { opacity: 0, x: 120, y: -40, rotation: 6, scale: 0.8 }, { opacity: 1, x: 0, y: 0, rotation: -4, scale: 1, duration: 0.4, ease: "power3.out" }, ${PAY_BEATS.note(nn, D)});
  tl.to($("cz"), { rotation: -6, transformOrigin: "50% 80%", duration: 0.3, ease: "sine.inOut" }, ${PAY_BEATS.note(nn, D)});` : "");
    },
  });
});

const ICONS = [["Công ty", `<svg width="110" height="110" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2" fill="${C.teal}"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2" stroke="#0F1E33" stroke-width="2" stroke-linecap="round"/></svg>`, "công"],
  ["Thành phố", `<svg width="110" height="110" viewBox="0 0 24 24"><path d="M12 22s7-7.6 7-13a7 7 0 0 0-14 0c0 5.4 7 13 7 13z" fill="${C.warn}"/><circle cx="12" cy="9" r="2.8" fill="#0F1E33"/></svg>`, "thành"],
  ["Tay nghề", `<svg width="110" height="110" viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.6 17.2a1.6 1.6 0 0 0 2.3 2.3l5.7-5.7a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.2-.6-.6-2.2z" fill="${C.ok}"/></svg>`, "tay"]];
boardFrame(N("luu-y-luong"), {
  done: 6, head: 2, tag: true, zoom0: { s: 1.05, x: 540, y: rowTop(5) + 80 },   // where the last rung left the camera
  overlay: (P) => `
  <div id="${P}yc" class="${P}ycard" style="top:520px;opacity:0;"><b>Người mới vào nghề: hai con số</b>
    <p><em>~12,4 triệu</em> · dưới 1 năm<small>ITviec 2025–2026 (back-end, trung vị)</small></p>
    <p><em>13–32 triệu</em> · mới ra trường<small>Navigos 2026 (phát triển phần mềm, trước thuế)</small></p></div>
  <div id="${P}icons" style="position:absolute;left:0;top:640px;width:1080px;height:300px;">${ICONS.map(([t, svg], i) => `<div id="${P}ic-${i}" class="${P}ic" style="left:${40 + i * 340}px;opacity:0;"><div style="width:180px;height:180px;border-radius:40px;background:rgba(11,20,36,0.94);display:flex;align-items:center;justify-content:center;border:3px solid rgba(245,239,228,0.25);">${svg}</div><span style="padding:4px 16px;border-radius:100px;background:#0B1424;">${t}</span></div>`).join("")}</div>
  ${FACT(P, "names", "Tên cấp bậc và số năm mỗi công ty mỗi khác", "", 1000)}`,
  script: (P, n, D) => {
    const tB = cue(n, "báo", { f: 0.25 }), tT = cue(n, "tuỳ", { f: 0.72 });
    return `
  zoom(0.92, 0, 0.9, "sine.inOut"); origin(540, 900, 0, 0.9);
  tl.to(".${P}row, #${P}h0, #${P}h2, #${P}h3, #${P}ladder", { opacity: 0.22, duration: 0.5 }, 0.3);
  fadeIn($("yc"), 0.45, 0.45);
  tl.fromTo("#${P}yc p:last-of-type", { opacity: 0.25 }, { opacity: 1, duration: 0.35 }, ${r2(Math.max(1.4, tB))});
  tl.to($("yc"), { y: 500, opacity: 0, duration: 0.45, ease: "power2.in" }, ${r2(tT - 0.6)});
  ${ICONS.map(([, , w], i) => `pop($("ic-${i}"), ${r2(Math.max(tT - 0.1 + i * 0.35, cue(n, w, { f: 0.78 + i * 0.07 })))}, 0.6);`).join(" ")}
  fadeIn($("names"), ${r2(Math.min(D - 1.2, cue(n, "nghề.", { f: 0.97 }) + 0.25))});
  ["ic-0", "ic-1", "ic-2", "names", "tag"].forEach(function (id) { fadeOut($(id), ${r2(D - 0.45)}, 0.35); });`;
  },
});
// strong vs weaker developers: the pay spread at the same experience (Navigos 2026), then promotion speed
const dimBoard = (P) => `tl.set(".${P}row, #${P}h0, #${P}h2, #${P}h3, #${P}ladder", { opacity: 0.22 }, 0);`;
const WIPE = (P) => `<div id="${P}wipe" style="position:absolute;left:52px;top:304px;width:976px;height:1266px;border-radius:12px;background:#F5EFE4;opacity:0;"></div>`;
boardFrame(N("gioi-do-1"), {
  done: 6, head: 2, tag: true, zoom0: { s: 0.92, x: 540, y: 900 },
  css: `.$Pbig{position:absolute;font-weight:800;color:#1B2E4A;white-space:nowrap;}`,
  extra: (P) => WIPE(P),
  overlay: (P) => `
  <div id="${P}g1t" class="${P}big" style="left:0;right:0;text-align:center;top:640px;font-size:46px;opacity:0;">Đi làm dưới 5 năm</div>
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;">
    <rect id="${P}g1trk" x="130" y="900" width="820" height="56" rx="28" fill="#D9D0BD" opacity="0"/>
    <rect id="${P}g1bar" x="130" y="900" width="820" height="56" rx="28" fill="#14B8A6"/>
    <g id="${P}g1lo" opacity="0"><circle cx="160" cy="928" r="22" fill="#1B2E4A"/>${stickFig(160, 880, 0.8, "#1B2E4A", "hold")}<rect x="140" y="822" width="40" height="30" rx="4" fill="none" stroke="#8A5208" stroke-width="5"/></g>
    <g id="${P}g1hi" opacity="0"><circle cx="920" cy="928" r="22" fill="#1B2E4A"/>${stickFig(920, 880, 0.8, "#1B2E4A", "hold")}<rect x="880" y="770" width="80" height="80" rx="6" fill="none" stroke="#8A5208" stroke-width="5"/></g>
  </svg>
  <div id="${P}g1l" class="${P}big" style="left:90px;top:990px;font-size:56px;color:#0E6B61;opacity:0;">23 triệu</div>
  <div id="${P}g1r" class="${P}big" style="right:120px;top:990px;font-size:56px;color:#0E6B61;opacity:0;">82 triệu</div>
  <div id="${P}g1w" class="${P}big" style="left:0;right:0;text-align:center;top:1110px;font-size:34px;color:#5C6B82;opacity:0;">tuỳ kinh nghiệm · kỹ năng · trách nhiệm · công ty</div>
  <div id="${P}g1s" class="${P}big" style="left:110px;right:110px;text-align:center;white-space:normal;top:1200px;font-size:24px;font-weight:600;color:#5C6B82;opacity:0;">Phát triển phần mềm · dưới 5 năm kinh nghiệm · lương trung bình trước thuế, chưa gồm thưởng (mức thấp – mức cao, triệu đồng/tháng) · Navigos Group 2026</div>`,
  script: (P, n, D) => {
    const t23 = cue(n, "23", { f: 0.45 }), t82 = cue(n, "82", { f: 0.6 }), tT = cue(n, "tuỳ", { f: 0.78 });
    return `${dimBoard(P)}
  gsap.set($("g1bar"), { scaleX: 0, transformOrigin: "0% 50%" });
  tl.to($("wipe"), { opacity: 1, duration: 0.35, ease: "power1.inOut" }, 0.05);
  fadeIn($("g1t"), 0.3); fadeIn($("g1s"), 0.6);
  pop($("g1lo"), ${r2(Math.max(0.8, t23 - 0.1))}, 0.6); fadeIn($("g1l"), ${r2(Math.max(0.8, t23 - 0.1))});
  mkTo(150, 928, ${r2(Math.max(0.6, t23 - 0.3))}, 0.3);
  tl.to($("g1bar"), { scaleX: 1, transformOrigin: "0% 50%", duration: ${r2(Math.max(0.6, t82 - t23))}, ease: "power1.inOut" }, ${r2(Math.max(0.8, t23))});
  mkTo(930, 934, ${r2(Math.max(0.8, t23))}, ${r2(Math.max(0.6, t82 - t23))}, "power1.inOut");
  pop($("g1hi"), ${r2(Math.max(1.5, t82))}, 0.6); fadeIn($("g1r"), ${r2(Math.max(1.5, t82))});
  wow(${r2(Math.max(1.6, t82 + 0.1))}, 0.9);
  mkRest(${r2(Math.max(2.0, t82 + 0.5))});
  fadeIn($("g1w"), ${r2(Math.max(2.2, tT))});
  ["g1t", "g1bar", "g1lo", "g1hi", "g1l", "g1r", "g1w", "g1s", "tag"].forEach(function (id) { fadeOut($(id), ${r2(D - 0.45)}, 0.35); });
  tl.set($("g1trk"), { opacity: 1 }, 0); fadeOut($("g1trk"), ${r2(D - 0.45)}, 0.35);`;
  },
});
boardFrame(N("gioi-do-2"), {
  done: 6, head: 2, tag: true, zoom0: { s: 0.92, x: 540, y: 900 },
  css: `.$Pbig{position:absolute;font-weight:800;color:#1B2E4A;white-space:nowrap;}
.$Pyr{position:absolute;padding:4px 12px;border-radius:8px;background:#F2A93B;color:#0F1E33;font-size:26px;font-weight:800;}`,
  extra: (P) => WIPE(P).replace("opacity:0;", "opacity:1;"),
  overlay: (P) => `
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;">
    ${[160, 440].map((x, j) => `<g id="${P}g2l-${j}" opacity="0"><path d="M${x} 1180 V660 M${x + 120} 1180 V660" stroke="#1B2E4A" stroke-width="8" stroke-linecap="round"/>${[0, 1, 2, 3, 4].map((k) => `<path d="M${x} ${1130 - k * 100} H${x + 120}" stroke="#1B2E4A" stroke-width="7" stroke-linecap="round"/>`).join("")}</g>`).join("")}
    <g id="${P}g2c-0" opacity="0">${stickFig(220, 1025, 0.75, "#5C6B82", "up")}</g>
    <g id="${P}g2c-1" opacity="0">${stickFig(500, 825, 0.75, "#E5534B", "up")}</g>
  </svg>
  <div id="${P}g2y-0" class="${P}yr" style="left:186px;top:870px;opacity:0;">3 năm</div>
  <div id="${P}g2y-1" class="${P}yr" style="left:466px;top:670px;opacity:0;">3 năm</div>
  <div id="${P}g2k" class="${P}big" style="left:620px;top:740px;font-size:31px;display:flex;align-items:center;gap:10px;opacity:0;">${tick(48)}Giải quyết vấn đề</div>
  <div id="${P}g2s" class="${P}big" style="left:90px;right:90px;text-align:center;white-space:normal;top:1220px;font-size:24px;font-weight:600;color:#5C6B82;opacity:0;">Số năm không quyết định tất cả · blog ITviec<br>Nhà tuyển dụng coi trọng khả năng giải quyết vấn đề · Adecco Việt Nam 2026</div>`,
  script: (P, n, D) => {
    const tS = cue(n, "số", { f: 0.15 }), tG = cue(n, "giải", { f: 0.8 });
    return `${dimBoard(P)}
  fadeIn($("g2l-0"), 0.2); fadeIn($("g2l-1"), 0.3); fadeIn($("g2s"), 0.8);
  fadeIn($("g2c-0"), ${r2(Math.max(0.5, tS - 0.2))}); fadeIn($("g2c-1"), ${r2(Math.max(0.6, tS - 0.1))});
  pop($("g2y-0"), ${r2(Math.max(0.9, tS + 0.2))}, 0.6); pop($("g2y-1"), ${r2(Math.max(1.0, tS + 0.35))}, 0.6);
  pop($("g2k"), ${r2(Math.max(2.0, tG))}, 0.6);
  tl.to($("g2c-1"), { y: -14, duration: 0.18, yoyo: true, repeat: 1, ease: "sine.inOut" }, ${r2(Math.max(2.1, tG + 0.15))});
  nod(${r2(Math.max(2.3, tG + 0.3))});
  ["g2l-0", "g2l-1", "g2c-0", "g2c-1", "g2y-0", "g2y-1", "g2k", "g2s", "tag"].forEach(function (id) { fadeOut($(id), ${r2(D - 0.45)}, 0.35); });
  tl.to($("wipe"), { opacity: 0, duration: 0.4, ease: "power1.inOut" }, ${r2(D - 0.45)});`;
  },
});
boardFrame(N("hai-huong"), {
  done: 6, head: 2, tag: true, zoom0: { s: 0.92, x: 540, y: 900 },
  overlay: (P) => `
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;">
    <path id="${P}b1" d="M270 820 C 400 820 420 640 560 640" stroke="#0E6B61" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="420" stroke-dashoffset="420"/>
    <path id="${P}b2" d="M270 820 C 400 820 420 1040 560 1040" stroke="#8A5208" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="420" stroke-dashoffset="420"/>
    <path id="${P}bx" d="M800 790 V 900" stroke="#1B2E4A" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="8 12" opacity="0"/>
    <path id="${P}bxa" d="M786 806 l14 -18 l14 18 M786 884 l14 18 l14 -18" stroke="#1B2E4A" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
  </svg>
  <div id="${P}br1" class="${P}br" style="left:560px;top:540px;width:470px;border-color:#0E6B61;color:#0E6B61;opacity:0;"><b>Chuyên gia<br>thiết kế hệ thống</b><small>Tech Lead, Kiến trúc sư phần mềm</small></div>
  <div id="${P}br2" class="${P}br" style="left:560px;top:940px;width:470px;border-color:#8A5208;color:#8A5208;opacity:0;"><b>Quản lý<br>dẫn dắt nhóm</b><small>Trưởng nhóm, Quản lý kỹ thuật</small></div>
  <div id="${P}bxl" style="position:absolute;left:640px;top:818px;padding:6px 16px;border-radius:100px;background:#1B2E4A;color:#F5EFE4;font-size:28px;font-weight:800;opacity:0;">Đổi hướng được</div>
  `,
  script: (P, n, D) => {
    const tR = cue(n, "rẽ", { f: 0.12 }), tCG = cue(n, "chuyên", { f: 0.22 }), tQL = cue(n, "quản", { f: 0.55 }), tDoi = cue(n, "đổi", { f: 0.9 });
    return `
  tl.set(".${P}row", { opacity: 0.22 }, 0); tl.set(["#${P}h0", "#${P}h2", "#${P}h3"].join(", "), { opacity: 0.22 }, 0);
  tl.fromTo("#${P}ladder", { opacity: 0.22 }, { opacity: 1, duration: 0.5, ease: "power1.inOut" }, 0.2);
  zoom(0.96, 0, 0.8, "sine.inOut");
  mkTo(270, 820, ${r2(tR - 0.4)}, 0.35);
  draw("b1", ${r2(tR)}, 0.6); mkTo(560, 640, ${r2(tR)}, 0.6, "none");
  pop($("br1"), ${r2(Math.max(tR + 0.5, tCG))}, 0.85);
  mkTo(270, 820, ${r2(Math.max(tR + 0.9, tQL - 0.7))}, 0.35);
  draw("b2", ${r2(Math.max(tR + 1.3, tQL - 0.35))}, 0.6); mkTo(560, 1040, ${r2(Math.max(tR + 1.3, tQL - 0.35))}, 0.6, "none");
  pop($("br2"), ${r2(Math.max(tR + 1.8, tQL + 0.2))}, 0.85);
  tl.to([$("bx"), $("bxa")], { opacity: 1, duration: 0.3 }, ${r2(tDoi)}); pop($("bxl"), ${r2(tDoi + 0.15)}, 0.7);
  mkRest(${r2(Math.max(tR + 2.2, tQL + 0.9))});
  nod(${r2(Math.min(D - 0.9, Math.max(tR + 2.4, tDoi + 0.3)))});
  fadeOut($("tag"), ${r2(D - 0.45)}, 0.35);`;
  },
});

// ── the answer to the opening question (owner 20/11/2026) ──────────────────────
// hai-huong's two boxes, end state (the same markup, already drawn); tram-trieu rearranges them under one apex
const BRANCHES = (P, shown) => `
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;">
    <path id="${P}b1" d="M270 820 C 400 820 420 640 560 640" stroke="#0E6B61" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="420" stroke-dashoffset="${shown ? 0 : 420}"/>
    <path id="${P}b2" d="M270 820 C 400 820 420 1040 560 1040" stroke="#8A5208" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="420" stroke-dashoffset="${shown ? 0 : 420}"/>
    <path id="${P}bx" d="M800 790 V 900" stroke="#1B2E4A" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="8 12" opacity="${shown ? 1 : 0}"/>
    <path id="${P}bxa" d="M786 806 l14 -18 l14 18 M786 884 l14 18 l14 -18" stroke="#1B2E4A" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${shown ? 1 : 0}"/>
  </svg>
  <div id="${P}br1" class="${P}br" style="left:560px;top:540px;width:470px;border-color:#0E6B61;color:#0E6B61;opacity:${shown ? 1 : 0};"><b>Chuyên gia<br>thiết kế hệ thống</b><small>Tech Lead, Kiến trúc sư phần mềm</small></div>
  <div id="${P}br2" class="${P}br" style="left:560px;top:940px;width:470px;border-color:#8A5208;color:#8A5208;opacity:${shown ? 1 : 0};"><b>Quản lý<br>dẫn dắt nhóm</b><small>Trưởng nhóm, Quản lý kỹ thuật</small></div>
  <div id="${P}bxl" style="position:absolute;left:640px;top:818px;padding:6px 16px;border-radius:100px;background:#1B2E4A;color:#F5EFE4;font-size:28px;font-weight:800;opacity:${shown ? 1 : 0};">Đổi hướng được</div>`;
// where the two boxes go (top-left, scale): side by side under the apex
const BOX = { s: 0.62, b1: { x: 300, y: 590 }, b2: { x: 664, y: 590 }, h: 176 };
const boxTop = (b) => ({ x: r2(b.x + (470 * BOX.s) / 2), y: b.y });
const PAY_CSS = `.$Pbig{position:absolute;font-weight:800;color:#1B2E4A;white-space:nowrap;}
.$Pnote3{position:absolute;font-size:23px;font-weight:600;line-height:1.35;color:#5C6B82;text-align:center;}
.$Ppaycard{position:absolute;padding:14px 22px;border-radius:20px;background:#F5EFE4;border:5px solid #1B2E4A;box-sizing:border-box;color:#1B2E4A;}
.$Ppill{display:inline-flex;align-items:center;gap:8px;padding:6px 18px;border-radius:100px;border:4px solid #1B2E4A;font-size:30px;font-weight:800;background:#F5EFE4;color:#1B2E4A;}
.$Pbubble3{position:absolute;padding:18px 26px;border-radius:26px 6px 26px 26px;background:#F5EFE4;color:#0F1E33;font-size:36px;font-weight:800;white-space:nowrap;box-shadow:0 14px 30px rgba(0,0,0,0.45);}`;
const POLL_TICK = `<svg width="30" height="30" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#0E6B61"/><path d="M6.5 12.5l3.5 3.5 7.5-8" stroke="#F5EFE4" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

boardFrame(N("tram-trieu"), {
  done: 6, head: 2, tag: true, zoom0: { s: 0.96, x: 540, y: 900 },   // where hai-huong left the camera
  css: PAY_CSS,
  overlay: (P) => {
    const t1 = boxTop(BOX.b1), t2 = boxTop(BOX.b2), bot1 = { x: t1.x, y: BOX.b1.y + BOX.h * BOX.s }, bot2 = { x: t2.x, y: BOX.b2.y + BOX.h * BOX.s };
    return `${BRANCHES(P, true)}
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;">
    <path id="${P}n1" d="M270 820 C 330 820 ${bot1.x - 30} 760 ${bot1.x} ${bot1.y + 4}" stroke="#0E6B61" stroke-width="12" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="1.01"/>
    <path id="${P}n2" d="M270 820 C 520 830 ${bot2.x - 60} 790 ${bot2.x} ${bot2.y + 4}" stroke="#8A5208" stroke-width="12" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="1.01"/>
    <path id="${P}a1" d="M${t1.x} ${t1.y - 4} L 575 528" stroke="#0E6B61" stroke-width="9" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="1.01"/>
    <path id="${P}a2" d="M${t2.x} ${t2.y - 4} L 700 528" stroke="#8A5208" stroke-width="9" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="1.01"/>
  </svg>
  <div id="${P}apex" class="${P}paycard" style="left:392px;top:326px;width:466px;padding:10px 12px;text-align:center;white-space:nowrap;opacity:0;">
    <div style="font-size:29px;font-weight:800;">Giám đốc công nghệ (CTO)</div>
    <div id="${P}apexn" style="font-size:54px;font-weight:800;color:#0E6B61;line-height:1.05;">~101 triệu</div>
    <div style="font-size:23px;font-weight:700;color:#5C6B82;">mức đứng giữa · ITviec 2025–2026</div>
  </div>
  <div id="${P}poll" class="${P}paycard" style="left:62px;top:322px;width:320px;padding:12px 16px;opacity:0;">
    <div style="display:flex;gap:12px;justify-content:center;"><span id="${P}pt" class="${P}pill"><span id="${P}ptk" style="display:inline-flex;width:0;overflow:hidden;">${POLL_TICK}</span>Thật</span><span id="${P}pd" class="${P}pill">Đùa</span></div>
    <div id="${P}ptxt" style="margin-top:8px;font-size:24px;font-weight:800;color:#0E6B61;text-align:center;opacity:0;">ở vị trí cao nhất</div>
  </div>
  <div id="${P}foot" class="${P}paycard" style="left:300px;top:1268px;width:600px;display:flex;align-items:baseline;gap:16px;opacity:0;"><span style="font-size:31px;font-weight:800;">Mới vào nghề:</span><span style="font-size:54px;font-weight:800;color:#0E6B61;">~12 triệu</span></div>
  <div id="${P}conf" class="${P}note3" style="left:70px;right:70px;top:1408px;padding:10px 18px;border-radius:14px;background:#E9E1CF;opacity:0;">Báo cáo khác · Adecco 2026, TP.HCM, trên 5 năm, lương cơ bản trước thuế (thấp–cao): <b style="color:#1B2E4A;">CTO 270–350 triệu</b> · mỗi báo cáo một cách tính</div>`;
  },
  script: (P, n, D) => {
    const b = PAY_BEATS.tram(n, D);
    const mv = (id, to) => `tl.to($("${id}"), { x: ${to.x - 560}, y: ${to.y - (id === "br1" ? 540 : 940)}, scale: ${BOX.s}, transformOrigin: "0 0", duration: 0.7, ease: "power2.inOut" }, 0.25);`;
    return `
  tl.set(".${P}row", { opacity: 0.22 }, 0); tl.set(["#${P}h0", "#${P}h2", "#${P}h3"].join(", "), { opacity: 0.22 }, 0);
  // clear the headers, fold the two branch boxes side by side under the place where the apex will go
  tl.to(["#${P}h0", "#${P}h2", "#${P}h3"].join(", "), { opacity: 0, duration: 0.3 }, 0.1);
  tl.to([$("b1"), $("b2"), $("bx"), $("bxa"), $("bxl")], { opacity: 0, duration: 0.3, ease: "power2.in" }, 0.15);
  ${mv("br1", BOX.b1)} ${mv("br2", BOX.b2)}
  mkTo(270, 820, 0.3, 0.4);
  draw("n1", 0.75, 0.45); mkTo(${boxTop(BOX.b1).x}, ${BOX.b1.y + BOX.h * BOX.s}, 0.75, 0.45, "none");
  draw("n2", 1.15, 0.5); mkTo(${boxTop(BOX.b2).x}, ${BOX.b2.y + BOX.h * BOX.s}, 1.15, 0.5, "none");
  mkRest(${r2(Math.min(b.tQ - 0.1, 1.9))});
  // "thật hay đùa?" → the poll from the opening comes back; "Thật" → it is ticked, and so is the strip badge
  pop($("poll"), ${b.tQ}, 0.8);
  tl.to($("ptk"), { width: 30, duration: 0.25, ease: "power2.out" }, ${b.tT}); tl.to($("pt"), { backgroundColor: "#CDEFEA", borderColor: "#0E6B61", color: "#0E6B61", duration: 0.25 }, ${b.tT});
  tl.fromTo($("ptk"), { scale: 0.4 }, { scale: 1, duration: 0.4, ease: "back.out(1.6)" }, ${b.tT}); tl.to($("pd"), { opacity: 0.4, duration: 0.3 }, ${b.tT});
  fadeIn($("ptxt"), ${r2(b.tT + 0.3)}, 0.3, 6);
  tl.to($("sn100ok"), { opacity: 1, duration: 0.3 }, ${b.tT});
  nod(${r2(b.tT + 0.2)});
  // "giám đốc công nghệ": both branches climb to one apex
  draw("a1", ${b.tG}, 0.35); draw("a2", ${r2(b.tG + 0.1)}, 0.35);
  mkTo(575, 528, ${r2(b.tG - 0.3)}, 0.3);
  tl.fromTo($("apex"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, ${r2(b.tG + 0.3)});
  write($("apexn"), ${b.tNum}, 0.5); mkTo(560, 420, ${b.tNum}, 0.5, "none");
  fadeIn($("conf"), ${b.tS}, 0.4, 10);
  // "còn mới vào nghề": the foot of the ladder, same size as the apex figure
  mkTo(330, 1320, ${r2(b.tM - 0.3)}, 0.35);
  tl.fromTo($("foot"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, ${b.tM});
  tl.fromTo($("foot"), { boxShadow: "0 0 0 0 rgba(20,184,166,0)" }, { boxShadow: "0 0 0 10px rgba(20,184,166,0.35)", duration: 0.35, yoyo: true, repeat: 1, ease: "sine.inOut" }, ${r2(b.tM + 0.35)});
  mkRest(${r2(Math.min(D - 0.6, b.tM + 0.9))});
  ["poll", "apex", "foot", "conf", "br1", "br2", "tag", "sn100"].forEach(function (id) { fadeOut($(id), ${b.tOut}, 0.35); });
  tl.to(["#${P}n1", "#${P}n2", "#${P}a1", "#${P}a2"].join(", "), { opacity: 0, duration: 0.35 }, ${b.tOut});`;
  },
});

// foreign-owned companies: average pay by company origin (ITviec 2024–25, all levels together)
const ORIGIN = [["Gốc Việt", 37], ["Gốc Nhật", 41], ["Gốc châu Âu", 55], ["Gốc Mỹ, Canada", 59]];
const BAR = { x0: 120, step: 220, w: 150, base: 1180, perM: 9.5 };
boardFrame(N("cong-ty-nuoc-ngoai"), {
  done: 6, head: 2, tag: true, zoom0: { s: 0.96, x: 540, y: 900 },
  css: PAY_CSS,
  extra: (P) => WIPE(P),
  overlay: (P) => `
  <div id="${P}ct1" class="${P}big" style="left:0;right:190px;text-align:center;top:345px;font-size:40px;opacity:0;">Lương trung bình theo gốc công ty</div>
  <div id="${P}ct1u" class="${P}big" style="left:0;right:190px;text-align:center;top:400px;font-size:26px;font-weight:700;color:#5C6B82;opacity:0;">triệu đồng/tháng</div>
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;">
    <path id="${P}axis" d="M90 ${BAR.base} H990" stroke="#1B2E4A" stroke-width="6" stroke-linecap="round" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="1.01"/>
    ${ORIGIN.map(([, v], i) => `<rect id="${P}bar-${i}" x="${BAR.x0 + i * BAR.step}" y="${r2(BAR.base - v * BAR.perM)}" width="${BAR.w}" height="${r2(v * BAR.perM)}" rx="10" fill="#B8C4D3" stroke="#1B2E4A" stroke-width="5"/>`).join("")}
  </svg>
  ${ORIGIN.map(([t, v], i) => `<div id="${P}bv-${i}" class="${P}big" style="left:${BAR.x0 + i * BAR.step - 25}px;width:${BAR.w + 50}px;text-align:center;top:${r2(BAR.base - v * BAR.perM - 70)}px;font-size:46px;color:#0E6B61;font-variant-numeric:tabular-nums;opacity:0;">~<span id="${P}bn-${i}">0</span></div>
  <div id="${P}bl-${i}" class="${P}big" style="left:${BAR.x0 + i * BAR.step - 30}px;width:${BAR.w + 60}px;text-align:center;white-space:normal;top:${BAR.base + 16}px;font-size:28px;line-height:1.15;opacity:0;">${t}</div>`).join("")}
  <div id="${P}ctn" class="${P}note3" style="left:90px;right:90px;top:1330px;opacity:0;">Lương trung bình, tính chung mọi bậc, chưa tách theo kinh nghiệm · ITviec, khảo sát 9–10/2024</div>`,
  script: (P, n, D) => {
    const b = PAY_BEATS.congty(n, D);
    return `${dimBoard(P)}
  ${ORIGIN.map((_, i) => `gsap.set($("bar-${i}"), { scaleY: 0, transformOrigin: "50% 100%" });`).join(" ")}
  tl.to($("wipe"), { opacity: 1, duration: 0.35, ease: "power1.inOut" }, 0.05);
  fadeIn($("ct1"), 0.3); fadeIn($("ct1u"), 0.45);
  draw("axis", ${r2(b.tB - 0.2)}, 0.4); mkTo(90, ${BAR.base}, ${r2(b.tB - 0.5)}, 0.3); mkTo(990, ${BAR.base}, ${r2(b.tB - 0.2)}, 0.4, "none");
  ${ORIGIN.map(([, v], i) => { const at = r2(b.tB + 0.3 + i * 0.32); return `tl.to($("bar-${i}"), { scaleY: 1, duration: 0.5, ease: "power2.out" }, ${at}); fadeIn($("bl-${i}"), ${at}, 0.3, 8); tl.set($("bv-${i}"), { opacity: 1 }, ${at}); count($("bn-${i}"), 0, ${v}, ${at}, ${r2(at + 0.5)});`; }).join("\n  ")}
  mkTo(${BAR.x0 + 3 * BAR.step + BAR.w / 2}, ${r2(BAR.base - 59 * BAR.perM)}, ${r2(b.tB + 0.3)}, ${r2(3 * 0.32 + 0.5)}, "power1.inOut");
  mkRest(${r2(b.tB + 1.9)});
  fadeIn($("ctn"), ${b.tTinh}, 0.4, 8);
  tl.to($("bar-0"), { fill: "#14B8A6", duration: 0.3 }, ${b.tViet}); tl.to($("bv-0"), { scale: 1.12, transformOrigin: "50% 100%", duration: 0.3, ease: "power2.out" }, ${b.tViet});
  tl.to($("bar-3"), { fill: "#14B8A6", duration: 0.3 }, ${b.tMy}); tl.to($("bv-3"), { scale: 1.12, transformOrigin: "50% 100%", duration: 0.3, ease: "power2.out" }, ${b.tMy});
  nod(${r2(b.tTinh + 0.2)}); nod(${r2(Math.min(D - 0.8, b.tMy + 0.4))});
  [${ORIGIN.map((_, i) => `"bar-${i}", "bv-${i}", "bl-${i}"`).join(", ")}, "axis", "ct1", "ct1u", "ctn", "tag"].forEach(function (id) { fadeOut($(id), ${b.tOut}, 0.35); });`;
  },
});

// working abroad: a doodle world map, two pins (US median, Japan mean incl. bonus), the price-level caveat,
// then the cousin's question that opens part 4
boardFrame(N("ra-nuoc-ngoai"), {
  done: 6, head: 2, tag: true, zoom0: { s: 0.96, x: 540, y: 900 },
  css: PAY_CSS,
  extra: (P) => WIPE(P).replace("opacity:0;", "opacity:1;"),
  overlay: (P) => `
  <div id="${P}rt" class="${P}big" style="left:0;right:190px;text-align:center;top:345px;font-size:40px;opacity:0;">Lương mỗi tháng, quy ra tiền Việt</div>
  ${mapSvg(P)}
  <div id="${P}lb-my" class="${P}paycard" style="left:80px;top:868px;width:330px;text-align:center;opacity:0;"><div style="font-size:30px;font-weight:800;">Mỹ</div><div style="font-size:52px;font-weight:800;color:#0E6B61;line-height:1.05;">~290 triệu</div><div style="font-size:23px;font-weight:600;color:#5C6B82;">mức đứng giữa</div></div>
  <div id="${P}lb-nhat" class="${P}paycard" style="left:640px;top:868px;width:330px;text-align:center;opacity:0;"><div style="font-size:30px;font-weight:800;">Nhật</div><div style="font-size:52px;font-weight:800;color:#0E6B61;line-height:1.05;">~76 triệu</div><div style="font-size:23px;font-weight:600;color:#5C6B82;">trung bình, gồm thưởng</div></div>
  <div id="${P}rgia" class="${P}paycard" style="left:110px;right:110px;top:1140px;text-align:center;border-color:#8A5208;opacity:0;"><div style="font-size:30px;font-weight:800;color:#8A5208;">Mặt bằng giá chung: gấp khoảng 2–3,5 lần Việt Nam</div><div style="font-size:23px;font-weight:600;color:#5C6B82;">World Bank, số liệu 2024</div></div>
  <div id="${P}rsrc" class="${P}note3" style="left:80px;right:80px;top:1318px;opacity:0;"><b id="${P}rthue" style="color:#1B2E4A;">Lương chưa trừ thuế</b>, quy ra tháng · tỷ giá Vietcombank 20/11/2026<br>Mỹ: BLS 5/2025 · Nhật: Bộ Y tế, Lao động và Phúc lợi, khảo sát 2025</div>
  <div id="${P}ask" class="${P}bubble3" style="right:232px;top:432px;border-radius:26px;opacity:0;"><span style="position:absolute;right:-20px;top:24px;width:0;height:0;border-top:16px solid transparent;border-bottom:16px solid transparent;border-left:22px solid #F5EFE4;"></span>Vậy em nên học ngành gì ạ?</div>`,
  script: (P, n, D) => {
    const b = PAY_BEATS.ranuoc(n, D), my = MAP_PINS.my, nh = MAP_PINS.nhat;
    return `${dimBoard(P)}
  fadeIn($("rt"), 0.2);
  // the marker sketches the continents, then Việt Nam as a small dot
  ${[0, 1, 2, 3, 4, 5, 6].map((i) => `tl.to($("cont-${i}"), { strokeDashoffset: 0, duration: 0.35, ease: "power1.inOut" }, ${r2(b.tMap + i * 0.14)}); tl.to($("cont-${i}"), { fillOpacity: 1, duration: 0.3 }, ${r2(b.tMap + 0.3 + i * 0.14)});`).join(" ")}
  mkTo(180, 640, ${r2(b.tMap - 0.3)}, 0.3); mkTo(900, 700, ${r2(b.tMap)}, ${r2(7 * 0.14 + 0.3)}, "power1.inOut");
  tl.to($("vnpin"), { opacity: 1, duration: 0.3 }, ${r2(b.tMap + 1.1)});
  mkRest(${r2(Math.min(b.tMy - 0.1, b.tMap + 1.5))});
  tl.fromTo($("pin-my"), { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.6)" }, ${b.tMy});
  tl.fromTo($("lb-my"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, ${r2(b.tMy + 0.15)});
  tl.fromTo($("pin-nhat"), { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.6)" }, ${b.tNhat});
  tl.fromTo($("lb-nhat"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, ${r2(b.tNhat + 0.15)});
  tl.to($("lb-my"), { opacity: 0.55, duration: 0.3 }, ${b.tNhat});
  tl.to($("lb-my"), { opacity: 1, duration: 0.3 }, ${b.tThue});
  fadeIn($("rsrc"), ${b.tThue}, 0.35, 8);
  tl.fromTo($("rthue"), { backgroundColor: "rgba(242,169,59,0)" }, { backgroundColor: "rgba(242,169,59,0.45)", duration: 0.3 }, ${r2(b.tThue + 0.1)});
  tl.fromTo($("rgia"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, ${b.tGia});
  // the cousin asks out loud from the call: part 4 opens with the same question in the chat
  fadeOut($("tag"), ${r2(b.tAsk - 0.1)}, 0.25);
  tl.fromTo($("ask"), { opacity: 0, scale: 0.85, transformOrigin: "100% 50%" }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.6)" }, ${b.tAsk});
  nod(${r2(b.tAsk + 0.1)});`;
  },
});

// ── part 4 · back to the chat ─────────────────────────────────────────────────
chatFrame(N("hoc-dai-hoc"), CHAT4, { part: 4, lit0: 3, banner: true, clock: "21:30", bg0: -20, bg1: -32 });
chatFrame(N("hoc-ai-du-lieu"), CHAT4, { part: 4, clock: "21:30", bg0: -32, bg1: -40 });
chatFrame(N("hoc-cao-dang"), CHAT4, { part: 4, clock: "21:31", bg0: -40, bg1: -50, script: withIllu(CHAT4, "hoc-cao-dang") });
chatFrame(N("ky-nang-1"), CHAT4, { part: 4, clock: "21:32", bg0: -50, bg1: -58, pin: (P) => pinBar(P, 0, false),
  script: (P, n, D) => withIllu(CHAT4, "ky-nang-1")(P, n, D) + `fadeIn($("pin"), 0.25, 0.4, -20); pop($("boxt-0"), ${r2(cue(n, "tiếng", { f: 0.45 }) + 0.3)}, 0.6); tl.set($("box-0"), { className: "${P}box ${P}boxon" }, ${r2(cue(n, "tiếng", { f: 0.45 }) + 0.3)});` });
chatFrame(N("ky-nang-2"), CHAT4, { part: 4, clock: "21:32", bg0: -58, bg1: -66, pin: (P) => pinBar(P, 1, true),
  script: (P, n, D) => withIllu(CHAT4, "ky-nang-2")(P, n, D) + `pop($("boxt-1"), ${r2(cue(n, "giao", { f: 0.2 }) + 0.2)}, 0.6); tl.set($("box-1"), { className: "${P}box ${P}boxon" }, ${r2(cue(n, "giao", { f: 0.2 }) + 0.2)});` });
chatFrame(N("ky-nang-3"), CHAT4, { part: 4, clock: "21:33", bg0: -66, bg1: -74, pin: (P) => pinBar(P, 2, true),
  script: (P, n, D) => withIllu(CHAT4, "ky-nang-3")(P, n, D) + `pop($("boxt-2"), ${r2(cue(n, "dự", { f: 0.15 }) + 0.2)}, 0.6); tl.set($("box-2"), { className: "${P}box ${P}boxon" }, ${r2(cue(n, "dự", { f: 0.15 }) + 0.2)});` });
chatFrame(N("bat-dau"), CHAT4, { part: 4, clock: "21:34", bg0: -74, bg1: -82, pin: (P) => pinBar(P, 3, true),
  script: (P, n, D) => withIllu(CHAT4, "bat-dau")(P, n, D) + `fadeOut($("pin"), 0.1, 0.3);` });
chatFrame(N("question"), CHAT4, { part: 4, clock: "21:35", bg0: -82, bg1: -90,
  overlay: (P) => `<div id="${P}qdim" style="position:absolute;inset:0;background:rgba(7,13,23,0.6);opacity:0;"></div>
  <div id="${P}qc" style="position:absolute;left:70px;right:70px;top:560px;padding:44px 40px;border-radius:34px;background:${C.paper};color:${C.ink};text-align:center;box-shadow:0 30px 60px rgba(0,0,0,0.5);opacity:0;">
    <div style="font-size:34px;font-weight:700;color:#3A5374;">Viết code chỉ là một phần của nghề này</div>
    <div style="font-size:70px;font-weight:800;line-height:1.15;margin-top:18px;">Muốn xem nghề nào tiếp theo?</div>
    <div style="display:flex;align-items:center;justify-content:center;gap:16px;margin-top:26px;font-size:40px;font-weight:800;color:${C.tealInk};"><svg id="${P}cmt" width="64" height="64" viewBox="0 0 24 24"><path d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-4 4v-4H5a2 2 0 0 1-2-2z" fill="${C.teal}"/><path d="M7 8h10M7 12h6" stroke="#0F1E33" stroke-width="2" stroke-linecap="round"/></svg>Bình luận cho mình nhé!</div>
  </div>`,
  script: (P, n, D) => {
    const tB = cue(n, "bạn", { f: 0.35 });
    return `
  tl.to($("qdim"), { opacity: 1, duration: 0.4 }, ${r2(tB - 0.2)});
  pop($("qc"), ${r2(tB - 0.1)}, 0.85);
  tl.to($("cmt"), { scale: 1.15, duration: 0.3, yoyo: true, repeat: 5, ease: "sine.inOut", transformOrigin: "50% 50%" }, ${r2(tB + 1.0)});`;
  },
});

// ── write ─────────────────────────────────────────────────────────────────────
const byN = new Map();
for (const f of FR) { if (byN.has(f.n)) throw new Error(`two generators for frame ${f.n} (${scene(f.n).id})`); byN.set(f.n, f); }
const want = ONLY.length ? ONLY.map((id) => N(id)) : SB.scenes.map((_, i) => i + 1);
const missing = want.filter((n) => !byN.has(n));
if (missing.length && (ONLY.length || process.env.ALLOW_PLACEHOLDERS !== "1")) throw new Error(`no generator for ${missing.map((n) => idOf(n)).join(", ")}${ONLY.length ? "" : " (ALLOW_PLACEHOLDERS=1 writes stand-ins)"}`);
const outDir = process.env.FRAMES_OUT ? process.env.FRAMES_OUT : join(ROOT, "compositions", "frames");
mkdirSync(outDir, { recursive: true });
for (const n of want) {
  const f = byN.get(n) ?? placeholder(n);
  f.id = idOf(n);
  const P = `f${String(n).padStart(2, "0")}-`;
  const css = typeof f.css === "function" ? f.css(P) : f.css;
  writeFileSync(join(outDir, `${f.id}.html`), frameFile({ ...f, css }));
}
console.log(`wrote ${want.length} frames${missing.length ? ` (WARN ${missing.length} placeholders: ${missing.map((n) => scene(n).id).join(", ")})` : ""} · ${META.voices.length ? `cues from audio_meta.json (${META.voices.length} voices)` : "WARN no audio_meta.json — fallback cue times"}`);
