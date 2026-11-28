// Part 1 · requirements, design and tickets: doc-yeu-cau, giai-phap, viet-code, khach-bao, xem-log, tao-pr.
// The screen apps are in tools/flowui.mjs. Beat times live in one function per scene, shared by the
// animation and the sound effects (sfx below), so both land on the same word.

import { C, FACT, N, SB, cue, r2, tick } from "./common.mjs";
import { CODE0, ed, office } from "./frames-core.mjs";
import { quanPeekSvg } from "./office.mjs";
import { APP, FL, LOG_HITS, ORDER_FLOW, bugApp, bugCss, boardApp, checkApp, flowCss, logApp, logCss, nodeY, prApp, prCss, reqApp, reqCss, toWorld } from "./flowui.mjs";

const Dof = (n) => SB.scenes[n - 1].duration;
const mx = Math.max, mn = Math.min;

// anh Quân leaning in from the right edge (thumbs-up hidden), his name, his line
const quanLean = (P, text, chip = false) => quanPeekSvg(P)
  + (chip ? `<div id="${P}qchip" style="position:absolute;right:150px;top:446px;padding:6px 18px;border-radius:100px;background:#0B1424;border:2px solid ${C.teal};font-size:26px;font-weight:800;white-space:nowrap;opacity:0;">Anh Quân · trưởng nhóm</div>` : "")
  + `<div id="${P}qb" class="${P}bubble" style="right:330px;top:520px;opacity:0;">${text}</div>`;

// ── 9:00 · analyse the requirement: the cases typed beside the ticket, the unclear one asked ──
const T_DOC = (n, D) => {
  const tSo = cue(n, "điện", { f: 0.3 }), tNg = cue(n, "người", { f: 0.42 }), tTr = cue(n, "trường", { f: 0.55 });
  const tCho = cue(n, "chỗ", { f: 0.66 }), tHoi = cue(n, "hỏi", { f: 0.78 }), tPhu = cue(n, "phụ", { f: 0.9 });
  const r0 = r2(mx(1.6, tNg - 0.1)), r1 = r2(r0 + 0.45), rr = r2(mx(r1 + 0.45, tTr + 0.1));
  const tQ = r2(mx(rr + 0.65, tCho)), tA = r2(mx(tQ + 0.4, tHoi)), tAns = r2(mn(D - 0.75, mx(tA + 1.0, tPhu + 0.3)));
  return { tSo: r2(mx(0.6, tSo)), rows: [r0, r1, rr], tQ, tA, tAns };
};
office(N("doc-yeu-cau"), {
  tod: "morning", cup: "coffee", menu: ["Phiếu việc", "9:00"], zoom0: { s: 1, x: 540, y: 640 }, blinkIn: true, blinkOut: true, tagOld: "prev",
  css: reqCss,
  screen: (P) => reqApp(P),
  script: (P, n, D) => {
    const t = T_DOC(n, D);
    return `
  breathe(0, D);
  origin(420, 640, 0); zoom(1.04, 0.3, ${r2(D - 0.5)}, "sine.inOut");
  tl.to($("rqul"), { scaleX: 1, duration: 0.45, ease: "power2.out" }, ${t.tSo});
  fadeIn($("csh"), ${r2(t.rows[0] - 0.25)}, 0.3, 8);
  type(${t.rows[0]}, ${r2(t.rows[2] + 0.55)});
  ${t.rows.map((x, i) => `write($("cs-${i}"), ${x}, ${i === 2 ? 0.5 : 0.35});`).join(" ")}
  tl.to($("cs-2"), { backgroundColor: "rgba(242,169,59,0.22)", boxShadow: "inset 0 0 0 3px ${C.warn}", duration: 0.3 }, ${t.tQ}); pop($("csq"), ${t.tQ}, 0.6);
  fadeIn($("ask"), ${t.tA}, 0.3, 10); write($("askt"), ${r2(t.tA + 0.15)}, 0.8); type(${r2(t.tA + 0.1)}, ${r2(t.tA + 1.0)});
  pop($("ans"), ${t.tAns}, 0.85);
  tl.to($("csq"), { opacity: 0, duration: 0.15 }, ${r2(t.tAns + 0.3)}); pop($("csk"), ${r2(t.tAns + 0.3)}, 0.6);
  tl.to($("cs-2"), { backgroundColor: "rgba(63,182,139,0.25)", boxShadow: "inset 0 0 0 3px ${C.ok}", duration: 0.3 }, ${r2(t.tAns + 0.3)});`;
  },
});

// ── 9:30 · the solution sketched on a whiteboard: six boxes, three circled; anh Quân approves ──
const T_SOL = (n, D) => {
  const tNghi = cue(n, "nghĩ", { f: 0.14 }), tDau = cue(n, "đâu", { f: 0.45 }), tSua = cue(n, "sửa", { f: 0.55 });
  const tVe = cue(n, "vẽ", { f: 0.66 }), tQuan = cue(n, "quân", { f: 0.84 }), tChac = cue(n, "chắc", { f: 0.95 });
  const b0 = mx(0.5, tNghi - 0.1), span = mx(1.5, tDau + 0.2 - b0);
  const boxes = [0, 1, 2, 3, 4, 5].map((k) => r2(b0 + (k * span) / 5));
  const tFix = r2(mx(boxes[5] + 0.4, tSua - 0.1)), tDot = r2(mx(tFix + 0.9, tVe));
  const tP = r2(mn(D - 1.6, mx(tDot + 0.5, tQuan - 0.4))), tB = r2(mn(D - 0.6, mx(tP + 0.75, tChac - 0.1)));
  return { boxes, tFix, tDot, tP, tB };
};
office(N("giai-phap"), {
  tod: "morning", cup: "coffee", menu: ["Bảng vẽ", "9:30"], zoom0: { s: 1, x: 540, y: 640 }, blinkIn: true, tagOld: "prev",
  css: flowCss,
  screen: (P) => boardApp(P),
  overlay: (P) => quanLean(P, "Ổn, làm đi!", true),
  script: (P, n, D) => {
    const t = T_SOL(n, D);
    const nc = (k) => toWorld(FL.x + FL.w / 2 + 40, nodeY(k) + FL.h / 2 + 6);
    return `
  breathe(0, D);
  ${[0, 1, 2, 3, 4, 5].map((k) => `tl.set($("fl-n${k}"), { opacity: 0 }, 0);`).join(" ")} ${[0, 1, 2, 3, 4].map((k) => `tl.set($("fl-a${k}"), { opacity: 0 }, 0);`).join(" ")}
  tl.set($("cur"), { x: ${nc(0).x + 120}, y: ${nc(0).y - 60} }, 0); tl.to($("cur"), { opacity: 1, duration: 0.2 }, 0.2);
  ${t.boxes.map((b, k) => `curTo(${nc(k).x}, ${nc(k).y}, ${r2(mx(0.25, b - 0.28))}, 0.24); click(${b}); pop($("fl-n${k}"), ${b}, 0.6);${k ? ` tl.fromTo($("fl-a${k - 1}"), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.2, ease: "power3.out" }, ${r2(b - 0.06)});` : ""}`).join("\n  ")}
  curTo(${toWorld(620, nodeY(3) + 30).x}, ${toWorld(620, nodeY(3) + 30).y}, ${r2(t.boxes[5] + 0.15)}, 0.35);
  tl.to($("fix"), { strokeDashoffset: 0, duration: 0.55, ease: "power1.inOut" }, ${t.tFix});
  ${[2, 3, 4].map((k) => `tl.to($("fl-n${k}"), { borderColor: "${C.teal}", duration: 0.25 }, ${r2(t.tFix + 0.3)});`).join(" ")}
  tl.to($("fixa"), { strokeDashoffset: 0, duration: 0.3, ease: "power1.out" }, ${r2(t.tFix + 0.5)}); fadeIn($("fixl"), ${r2(t.tFix + 0.6)}, 0.3, 8);
  fadeOut($("cur"), ${r2(t.tFix + 0.5)}, 0.2); tl.to($("hand-r"), { x: 0, y: 0, duration: 0.3, ease: "sine.inOut" }, ${r2(t.tFix + 0.5)});
  // the data path, box to box
  tl.to($("dot"), { opacity: 1, duration: 0.15 }, ${t.tDot}); tl.to($("dot"), { attr: { cy: ${nodeY(5) + FL.h / 2} }, duration: 1.1, ease: "none" }, ${t.tDot}); tl.to($("dot"), { opacity: 0, duration: 0.2 }, ${r2(t.tDot + 1.1)});
  // anh Quân leans in, reads the sketch, nods, approves
  tl.set($("peek-thumb"), { opacity: 0 }, 0);
  tl.fromTo($("peek"), { opacity: 1, x: 340 }, { x: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, ${t.tP});
  fadeIn($("qchip"), ${r2(t.tP + 0.3)}, 0.3, 8);
  tl.to($("peek"), { y: 12, duration: 0.15, yoyo: true, repeat: 3, ease: "sine.inOut" }, ${r2(t.tB - 0.35)});
  pop($("qb"), ${t.tB}, 0.8);`;
  },
});

// ── 10:00 · writing code with an AI assistant: its suggestion has 9 digits, fixed to 10, then accepted ──
const CODE6 = [["", `<span class="$Pkw">function</span> kiemTraSo(so) {`], ["ghost", `  <span class="$Pkw">const</span> DO_DAI_SO = <span id="$Pnum" style="border-radius:6px;">9</span><span id="$Pnum2" style="display:none;border-radius:6px;color:#9BE3C3;background:rgba(63,182,139,0.3);">10</span>;`], ["ghost", "  <span class=\"$Pkw\">return</span> so.length === DO_DAI_SO;"], ["ghost", "}"],
  ["", ""], ["", `<span class="$Pkw">function</span> dangNhap(so) {`], ["", `  <span class="$Pkw">if</span> (!kiemTraSo(so)) <span class="$Pkw">return</span> baoLoi();`], ["", "  guiMa(so);"], ["", "}"]];
const T_CODE = (n, D) => {
  const tAI = cue(n, "AI", { f: 0.28 }), tK = cue(n, "kỹ", { f: 0.6 });
  const tFix = r2(tK + 0.95), tAcc = r2(mn(D - 1.2, tK + 1.45));
  return { tAI: r2(tAI), tK: r2(tK), tFix, tAcc, tMore: r2(tAcc + 0.35) };
};
office(N("viet-code"), {
  tod: "morning", cup: "coffee", menu: ["Trình soạn code", "9:30"], zoom0: { s: 1, x: 540, y: 640 }, tagOld: "prev", blinkOut: true,
  tagHtml: `<b>10:00</b> · Có AI gợi ý, vẫn phải tự kiểm tra`,
  screen: (P) => ed(P, { lines: CODE6 }),
  css: `.$Pcl.$Pghost{color:#6B7A90;}`,
  overlay: (P) => quanLean(P, "Ổn, làm đi!", true) + `
  <div id="${P}ailbl" style="position:absolute;left:600px;top:330px;padding:8px 18px;border-radius:100px;background:#3A5374;font-size:26px;font-weight:800;opacity:0;">Trợ lý AI gợi ý</div>
  <div id="${P}oops" class="${P}sticker" style="left:440px;top:560px;font-size:34px;background:${C.err};color:#FFF6F0;opacity:0;">Yêu cầu ghi 10 số mà!</div>
  <div id="${P}okb" style="position:absolute;left:520px;top:560px;display:flex;align-items:center;gap:12px;padding:10px 22px;border-radius:100px;background:rgba(11,20,36,0.94);border:3px solid ${C.ok};font-size:30px;font-weight:800;opacity:0;">${tick(38)}Đã sửa rồi mới nhận</div>
  ${FACT(P, "fact", "<b style=\"color:#5FE0CF;\">Hơn 93%</b> người làm IT – phần mềm được hỏi có dùng AI trong công việc (ở các mức khác nhau)", "TopCV 2025–2026", 1030)}`,
  script: (P, n, D) => {
    const t = T_CODE(n, D);
    const clockAt = (txt, at) => `clock("${txt}", ${r2(at)}); tl.set("#" + P + "tag b", { textContent: "${txt}" }, ${r2(at)});`;
    return `
  // anh Quân, still leaning in from the sketch, goes back to his desk
  tl.set($("peek-thumb"), { opacity: 0 }, 0); tl.set([$("peek"), $("qb"), $("qchip")], { opacity: 1 }, 0);
  fadeOut($("qb"), 0.05, 0.2); fadeOut($("qchip"), 0.05, 0.2);
  tl.to($("peek"), { x: 360, duration: 0.45, ease: "power2.in" }, 0.15); tl.set($("peek"), { opacity: 0 }, 0.6);
  ${clockAt("10:00", 0.1)}
  ${[1, 2, 3].map((i) => `tl.set($("cl-${i}"), { opacity: 0 }, 0);`).join(" ")} ${[4, 5, 6, 7, 8].map((i) => `tl.set($("cl-${i}"), { opacity: 0 }, 0);`).join(" ")}
  type(0.3, ${t.tAI});
  write($("cl-0"), 0.35, ${r2(mx(0.4, t.tAI - 0.5))});
  ${[1, 2, 3].map((i) => `tl.to($("cl-${i}"), { opacity: 1, duration: 0.25, ease: "power1.out" }, ${r2(t.tAI + 0.1 + (i - 1) * 0.08)});`).join(" ")}
  fadeIn($("ailbl"), ${r2(t.tAI + 0.1)});
  ${clockAt("10:10", t.tAI)}
  fadeIn($("fact"), ${r2(t.tAI + 0.5)});
  zoom(1.12, ${r2(t.tAI + 0.2)}, 1.4, "sine.inOut"); origin(420, 470, 0);
  // the mouse goes to the "9" (world 484,455 → zoomed 1.12 about 420,470) and clicks it
  tl.set($("cur"), { x: 660, y: 720 }, 0); tl.to($("cur"), { opacity: 1, duration: 0.2 }, ${r2(mx(t.tAI + 0.3, t.tK - 0.75))});
  curTo(487, 449, ${r2(mx(t.tAI + 0.35, t.tK - 0.65))}, 0.45); click(${r2(t.tK - 0.1)});
  fadeOut($("cur"), ${r2(t.tK + 0.55)}, 0.2); tl.to($("hand-r"), { x: 0, y: 0, duration: 0.3, ease: "sine.inOut" }, ${r2(t.tK + 0.5)});
  tl.to($("num"), { backgroundColor: "rgba(229,83,75,0.45)", duration: 0.2 }, ${t.tK});
  gsap.set($("oops"), { rotation: -3 }); pop($("oops"), ${r2(t.tK + 0.15)}, 0.7);
  ${clockAt("10:20", t.tK)}
  fadeOut($("oops"), ${r2(t.tFix - 0.1)}, 0.25);
  type(${r2(t.tFix - 0.2)}, ${r2(t.tFix + 0.25)});
  tl.set($("num"), { display: "none" }, ${t.tFix}); tl.set($("num2"), { display: "inline" }, ${t.tFix});
  ${[1, 2, 3].map((i) => `tl.to($("cl-${i}"), { color: "#D8DEE8", duration: 0.25 }, ${t.tAcc});`).join(" ")}
  fadeOut($("ailbl"), ${r2(t.tAcc - 0.05)}, 0.2);
  pop($("okb"), ${t.tAcc}, 0.8);
  ${clockAt("10:30", t.tAcc)}
  // the code keeps growing while the clock runs on
  zoom(1, ${r2(t.tAcc + 0.25)}, 0.7, "sine.inOut");
  fadeOut($("okb"), ${r2(mn(D - 0.5, t.tAcc + 1.1))}, 0.25);
  type(${t.tMore}, ${r2(D - 0.2)});
  ${[4, 5, 6, 7, 8].map((i, k) => `write($("cl-${i}"), ${r2(t.tMore + k * mx(0.12, (D - 0.35 - t.tMore) / 5))}, 0.25);`).join(" ")}
  ${clockAt("10:40", mn(D - 0.75, t.tMore + 0.35))}
  ${clockAt("10:50", D - 0.4)}`;
  },
});

// ── 16:00 · a customer reports a wrong amount: the bug ticket, the two screenshots, then the order flow ──
const T_BUG = (n, D) => {
  const tKhach = cue(n, "khách", { f: 0.16 }), tNghin = cue(n, "nghìn", { f: 0.38 }), tThanh = cue(n, "thanh", { f: 0.52 });
  const tTrieu = cue(n, "triệu", { f: 0.68 }), tLoi2 = cue(n, "lỗi", { nth: 2, f: 0.8 }), tNhi = cue(n, "nhỉ", { f: 0.92 });
  const tPop = r2(mx(0.35, tKhach - 0.15)), tM1 = r2(mx(tPop + 0.5, tNghin - 0.2)), tM2 = r2(mx(tM1 + 0.6, tTrieu - 0.3));
  const tDia = r2(mn(D - 1.2, mx(tM2 + 1.0, tLoi2 - 0.15))), tQ = r2(mn(D - 0.75, mx(tDia + 0.45, tNhi - 0.3)));
  return { tPop, tM1, tThanh: r2(mx(tM1 + 0.3, tThanh)), tM2, tDia, tQ };
};
office(N("khach-bao"), {
  tod: "afternoon", cup: "tea", menu: ["Trình soạn code", "16:00"], zoom0: { s: 1, x: 540, y: 640 },
  tagHtml: `<b style="color:${C.errText};">16:00</b> · Khách báo lỗi!`,
  css: bugCss + flowCss,
  screen: (P) => ed(P, { lines: CODE0, dim: true }) + bugApp(P),
  script: (P, n, D) => {
    const t = T_BUG(n, D);
    return `
  breathe(0, D);
  origin(540, 640, 0); zoom(1.03, 0.4, ${r2(D - 0.6)}, "sine.inOut");
  tl.set($("app-bug"), { autoAlpha: 0 }, 0);
  flash("${C.err}", ${t.tPop}, 0.2, 0.4); shake(${t.tPop}, 6, 2);
  tl.to($("vig"), { opacity: 0.45, duration: 0.2 }, ${t.tPop}); tl.to($("vig"), { opacity: 0, duration: 0.8 }, ${r2(t.tPop + 0.35)});
  tl.fromTo($("app-bug"), { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: "power3.out", immediateRender: false }, ${t.tPop});
  tl.set($("app-editor"), { autoAlpha: 0 }, ${r2(t.tPop + 0.3)}); tl.set($("appname"), { textContent: "Phiếu báo lỗi" }, ${t.tPop});
  // 120 nghìn in the cart …
  tl.fromTo($("shot1"), { boxShadow: "0 0 0 0px rgba(20,184,166,0)" }, { boxShadow: "0 0 0 8px rgba(20,184,166,0.7)", duration: 0.3, ease: "power2.out" }, ${t.tM1});
  tl.to($("shot1"), { boxShadow: "0 0 0 0px rgba(20,184,166,0)", duration: 0.4 }, ${r2(t.tM2 - 0.2)});
  // … 120 triệu at the payment step: the three extra zeros circled
  tl.fromTo($("shot2"), { boxShadow: "0 0 0 0px rgba(229,83,75,0)" }, { boxShadow: "0 0 0 8px rgba(229,83,75,0.75)", duration: 0.3, ease: "power2.out" }, ${t.tThanh});
  fadeIn($("m2"), ${t.tM2}, 0.25, 0);
  tl.to($("m2c"), { strokeDashoffset: 0, duration: 0.45, ease: "power1.inOut" }, ${r2(t.tM2 + 0.3)});
  fadeIn($("stop"), ${r2(t.tM2 + 0.8)}, 0.35, 8);
  // where does it come from? the order flow slides in over the ticket details
  fadeOut($("meta"), ${r2(t.tDia - 0.05)}, 0.2);
  tl.fromTo($("fl-panel"), { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, ${t.tDia});
  ${[2, 3, 4, 5].map((k, i) => `pop($("fl-q${k}"), ${r2(t.tQ + i * 0.12)}, 0.6);`).join(" ")}`;
  },
});

// ── 16:10 · the logs: filter by the order code; every warning points at the payment service ──
const T_LOG = (n, D) => {
  const tLoc = cue(n, "lọc", { f: 0.2 }), tCanh = cue(n, "cảnh", { f: 0.45 }), tThanh = cue(n, "thanh", { f: 0.7 }), tNghi = cue(n, "nghi", { f: 0.88 });
  const tType = r2(mx(0.9, tLoc)), tHits = r2(tType + 0.75), tWarn = r2(mx(tHits + 0.7, tCanh)), tSus = r2(mn(D - 1.0, mx(tWarn + 0.6, tThanh - 0.1)));
  return { tType, tHits, tWarn, tSus, tNghi: r2(mn(D - 0.5, mx(tSus + 0.6, tNghi))) };
};
const FILTER = toWorld(376 + 20 + 120, 12 + 60 + 28);   // the filter box, world (= screen at zoom 1)
office(N("xem-log"), {
  tod: "afternoon", cup: "tea", menu: ["Nhật ký hệ thống", "16:10"], zoom0: { s: 1, x: 540, y: 640 }, tagOld: "prev",
  css: logCss + flowCss,
  screen: (P) => logApp(P),
  script: (P, n, D) => {
    const t = T_LOG(n, D);
    return `
  breathe(0, D);
  tl.set($("tea-ice"), { opacity: 1 }, 0); tl.to($("tea-ice"), { opacity: 0.75, duration: D, ease: "none" }, 0);
  ${[2, 3, 4, 5].map((k) => `tl.set($("fl-q${k}"), { opacity: 1 }, 0);`).join(" ")}
  // everything scrolls by until the filter is typed
  tl.to($("lgscroll"), { y: -1100, duration: ${r2(t.tType + 0.6)}, ease: "none" }, 0);
  tl.set($("cur"), { x: ${FILTER.x + 160}, y: ${FILTER.y + 300} }, 0); tl.to($("cur"), { opacity: 1, duration: 0.2 }, 0.2);
  curTo(${FILTER.x}, ${FILTER.y}, ${r2(mx(0.3, t.tType - 0.6))}, 0.4); click(${r2(t.tType - 0.15)});
  write($("lgq"), ${t.tType}, 0.6); type(${t.tType}, ${r2(t.tType + 0.7)});
  fadeOut($("cur"), ${r2(t.tType + 0.4)}, 0.2); tl.to($("hand-r"), { x: 0, y: 0, duration: 0.3, ease: "sine.inOut" }, ${r2(t.tType + 0.75)});
  fadeOut($("lgall"), ${r2(t.tHits - 0.1)}, 0.2); pop($("lgn"), ${t.tHits}, 0.7);
  ${LOG_HITS.map((_, i) => `fadeIn($("hit-${i}"), ${r2(t.tHits + i * 0.15)}, 0.3, 10);`).join(" ")}
  // the warnings: all tagged [thanh-toan]
  ${[1, 2, 3].map((i) => `tl.to($("hs-${i}"), { backgroundColor: "rgba(242,169,59,0.45)", duration: 0.25 }, ${r2(t.tWarn + (i - 1) * 0.12)});`).join(" ")}
  // suspect number one: the payment box circled; only "Đặt hàng" keeps a small question mark
  tl.to($("susp"), { strokeDashoffset: 0, duration: 0.55, ease: "power1.inOut" }, ${t.tSus});
  tl.to($("fl-n4"), { borderColor: "${C.err}", color: "${C.err}", duration: 0.25 }, ${r2(t.tSus + 0.2)});
  ${[2, 4, 5].map((k) => `fadeOut($("fl-q${k}"), ${r2(t.tSus + 0.1)}, 0.25);`).join(" ")}
  tl.to($("fl-q3"), { scale: 0.75, duration: 0.3, ease: "power2.out" }, ${r2(t.tSus + 0.1)});
  tl.to($("fl-n4"), { scale: 1.06, duration: 0.25, yoyo: true, repeat: 1, ease: "sine.inOut" }, ${t.tNghi});`;
  },
});

// ── 16:55 · check the related places, then open a pull request for anh Quân ──
const T_PR = (n, D) => {
  const tHoan = cue(n, "hoàn", { f: 0.25 }), tHoa = cue(n, "hoá", { f: 0.38 }), tTao = cue(n, "tạo", { f: 0.58 }), tNho = cue(n, "nhờ", { f: 0.72 }), tQuan = cue(n, "quân", { f: 0.8 });
  const k0 = r2(mx(0.8, tHoan + 0.15)), k1 = r2(mx(k0 + 0.7, tHoa + 0.15)), tPR = r2(mx(k1 + 0.6, tTao - 0.1));
  const tRev = r2(mx(tPR + 0.9, tNho)), tQ = r2(mn(D - 1.5, mx(tRev + 0.3, tQuan - 0.3)));
  return { k: [k0, k1], tPR, tRev, tQ, tB: r2(tQ + 0.4) };
};
const ROW = (i) => toWorld(486 + 430 - 46, 96 + 42 + i * 134 + 59);   // the check box of row i
office(N("tao-pr"), {
  tod: "afternoon", cup: "tea", menu: ["Kiểm tra", "16:55"], zoom0: { s: 1, x: 540, y: 640 }, tagOld: "prev",
  css: prCss,
  screen: (P) => checkApp(P) + prApp(P),
  overlay: (P) => quanLean(P, "Để anh xem!") + FACT(P, "fact", "<b style=\"color:#5FE0CF;\">Pull Request</b>: nhờ xem lại code trước khi gộp vào code chung", "", 1030),
  script: (P, n, D) => {
    const t = T_PR(n, D);
    return `
  breathe(0, D);
  tl.set($("tea-ice"), { opacity: 0 }, 0); tl.set($("tea-pale"), { opacity: 1 }, 0);
  tl.set($("app-pr"), { autoAlpha: 0 }, 0); tl.set($("peek-thumb"), { opacity: 0 }, 0);
  // run each related place once: refund, invoice
  tl.set($("cur"), { x: ${ROW(0).x - 200}, y: ${ROW(0).y + 160} }, 0); tl.to($("cur"), { opacity: 1, duration: 0.2 }, 0.25);
  ${t.k.map((k, i) => `curTo(${ROW(i).x}, ${ROW(i).y}, ${r2(mx(0.3, k - 0.45))}, 0.35); click(${r2(k - 0.08)});
  fadeIn($("ckr-${i}"), ${k}, 0.3, 6); pop($("ckt-${i}"), ${k}, 0.6); tl.to($("ck-${i}"), { borderColor: "${C.ok}", duration: 0.25 }, ${k});`).join("\n  ")}
  fadeOut($("cur"), ${r2(t.tPR - 0.2)}, 0.2); tl.to($("hand-r"), { x: 0, y: 0, duration: 0.3, ease: "sine.inOut" }, ${r2(t.tPR - 0.2)});
  // the pull request
  tl.to($("app-check"), { autoAlpha: 0, duration: 0.2 }, ${t.tPR});
  tl.fromTo($("app-pr"), { autoAlpha: 0, x: 40 }, { autoAlpha: 1, x: 0, duration: 0.35, ease: "power3.out", immediateRender: false }, ${t.tPR});
  tl.set($("appname"), { textContent: "Yêu cầu gộp code" }, ${t.tPR});
  write($("prt"), ${r2(t.tPR + 0.25)}, 0.6); type(${r2(t.tPR + 0.2)}, ${r2(t.tPR + 0.9)});
  fadeIn($("fact"), ${r2(t.tPR + 0.5)});
  fadeIn($("revn"), ${t.tRev}, 0.3, 6); tl.to($("rev"), { borderColor: "${C.teal}", duration: 0.25 }, ${t.tRev});
  pop($("prs"), ${r2(t.tRev + 0.4)}, 0.8);
  // anh Quân leans over from his desk
  tl.fromTo($("peek"), { opacity: 1, x: 340 }, { x: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, ${t.tQ});
  pop($("qb"), ${t.tB}, 0.8);
  fadeOut($("qb"), ${r2(D - 0.4)}, 0.2); tl.to($("peek"), { x: 360, duration: 0.4, ease: "power2.in" }, ${r2(D - 0.4)});`;
  },
});

// ── sound effects (wired by tools/sfx-plan.mjs): A(sceneId, cue, offset, volume) ──
export const sfx = (A) => {
  let n = N("doc-yeu-cau"), t = T_DOC(n, Dof(n));
  A("doc-yeu-cau", "chair-swivel", 0.05, 0.35);
  A("doc-yeu-cau", "typing", t.rows[0], 0.28);
  A("doc-yeu-cau", "typing", t.tA + 0.1, 0.25);
  A("doc-yeu-cau", "notification", t.tAns, 0.35);
  n = N("giai-phap"); t = T_SOL(n, Dof(n));
  t.boxes.forEach((b, k) => { if (k % 2 === 0) A("giai-phap", "tap", b - 0.02, 0.25); });
  A("giai-phap", "pen-strike", t.tFix, 0.18);
  A("giai-phap", "soft-pop", t.tB, 0.4);
  n = N("viet-code"); t = T_CODE(n, Dof(n));
  A("viet-code", "typing-long", 0.3, 0.22);
  A("viet-code", "comedic-huh", t.tK + 0.1, 0.45);
  A("viet-code", "success-chime", t.tAcc, 0.35);
  A("viet-code", "typing", t.tMore, 0.22);
  n = N("khach-bao"); t = T_BUG(n, Dof(n));
  A("khach-bao", "error-beep", t.tPop, 0.45);
  A("khach-bao", "comedic-huh", t.tM2 + 0.1, 0.5);
  A("khach-bao", "soft-pop", t.tQ, 0.3);
  n = N("xem-log"); t = T_LOG(n, Dof(n));
  A("xem-log", "scroll-ticks", 0.05, 0.25);
  A("xem-log", "typing", t.tType, 0.28);
  A("xem-log", "pen-strike", t.tSus, 0.2);
  n = N("tao-pr"); t = T_PR(n, Dof(n));
  t.k.forEach((k) => A("tao-pr", "tap", k - 0.08, 0.3));
  A("tao-pr", "notification", t.tRev + 0.4, 0.35);
  A("tao-pr", "soft-pop", t.tB, 0.35);
};
