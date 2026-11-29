// The whiteboard world for "mot-ngay-lap-trinh-vien" (part 3): over the shoulder at the night
// desk, a small whiteboard on which we draw the career ladder while on a video call with the
// cousin (a propped phone, top right). One row per rung, bottom (thực tập) to top (trên 8 năm):
// years + level name, the median pay, one line on the work, a doodle. A stick figure climbs
// the ladder one rung per scene. Text is "written" left → right with the marker hand.

import { C, SKIN, SKIN_D, cue, esc, norm, r2, scene, voiceEnd } from "./common.mjs";
import { cousinFace } from "./home.mjs";
import { handShape } from "./pov.mjs";

export const BOARD = { x: 40, y: 292, w: 1000, h: 1290 };
export const ROW_H = 168;
export const rowTop = (k) => 1404 - k * ROW_H;      // k = 0 (bottom) … 5 (top)
const LAD = { x1: 112, x2: 262 };
const INK = "#1B2E4A", TEAL_INK = "#0E6B61", AMBER_INK = "#8A5208", MUTED_INK = "#5C6B82";

export const RUNGS = [
  { id: "bac-thuc-tap", years: "Thực tập", en: "Intern", pay: "học việc", work: "chọn nơi có người kèm", doodle: "follow" },
  { id: "bac-moi", years: "Dưới 1 năm", en: "Fresher", pay: "~12 triệu", work: "làm việc được giao, hỏi người đi trước", doodle: "ask" },
  { id: "bac-junior", years: "1–2 năm", en: "Junior", pay: "~25 triệu", work: "tự làm việc đơn giản", doodle: "box" },
  { id: "bac-middle", years: "3–4 năm", en: "Middle", pay: "~30 triệu", work: "làm độc lập, chỉ việc người mới", doodle: "teach" },
  { id: "bac-senior", years: "5–8 năm", en: "Senior", pay: "~40 triệu", work: "bài toán khó, xem code, kèm người", doodle: "system" },
  { id: "bac-tren-8", years: "Trên 8 năm", en: "", pay: "~55 triệu", work: "số năm không quyết định tất cả", doodle: "clock" },
];

export const stickFig = (x, y, s = 1, color = INK, arms = "down") => stick(x, y, s, color, arms);
const stick = (x, y, s = 1, color = INK, arms = "down") => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${color}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="0" cy="-86" r="16"/><path d="M0 -70 V-30 M0 -30 L-16 0 M0 -30 L16 0"/>${arms === "up" ? `<path d="M0 -60 L-22 -82 M0 -60 L22 -82"/>` : arms === "point" ? `<path d="M0 -60 L-18 -40 M0 -60 L30 -70"/>` : arms === "hold" ? `<path d="M0 -58 L-20 -46 M0 -58 L20 -46"/>` : `<path d="M0 -60 L-18 -38 M0 -60 L18 -38"/>`}</g>`;
const DOODLE = {
  follow: `${stick(28, 110, 0.9)}${stick(-30, 110, 0.6, MUTED_INK)}<path d="M-6 60 l14 0" stroke="${MUTED_INK}" stroke-width="4" stroke-dasharray="4 6"/>`,
  ask: `${stick(-24, 110, 0.75)}<path d="M8 20 q30 -24 50 0 q10 16 -10 28 l-10 10 l2 -14 q-26 -6 -32 -24 z" fill="none" stroke="${TEAL_INK}" stroke-width="5"/><text x="34" y="34" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="26" fill="${TEAL_INK}">?</text>`,
  box: `${stick(-20, 110, 0.8, INK, "hold")}<rect x="-40" y="42" width="42" height="34" rx="4" fill="none" stroke="${AMBER_INK}" stroke-width="5"/>`,
  teach: `${stick(-26, 110, 0.85, INK, "point")}${stick(36, 110, 0.6, MUTED_INK)}`,
  system: `<rect x="-50" y="0" width="40" height="28" rx="4" fill="none" stroke="${TEAL_INK}" stroke-width="5"/><rect x="14" y="0" width="40" height="28" rx="4" fill="none" stroke="${TEAL_INK}" stroke-width="5"/><rect x="-18" y="56" width="40" height="28" rx="4" fill="none" stroke="${TEAL_INK}" stroke-width="5"/><path d="M-30 28 L2 56 M34 28 L2 56" stroke="${TEAL_INK}" stroke-width="4"/>${stick(-44, 120, 0.45)}${stick(48, 120, 0.45)}`,
  clock: `<circle cx="0" cy="54" r="44" fill="none" stroke="${INK}" stroke-width="6"/><path d="M0 26 V54 L20 66" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
};

export const boardCss = (P) => `
.${P}bd{position:absolute;left:${BOARD.x}px;top:${BOARD.y}px;width:${BOARD.w}px;height:${BOARD.h}px;border-radius:22px;background:#F5EFE4;border:12px solid #B8C4D3;box-shadow:0 30px 60px rgba(0,0,0,0.5);box-sizing:border-box;}
.${P}bh{position:absolute;left:70px;width:760px;color:${INK};}
.${P}bt{top:318px;font-size:52px;font-weight:800;}
.${P}bs{font-size:25px;font-weight:600;line-height:1.3;color:${MUTED_INK};}
.${P}row{position:absolute;left:330px;width:690px;height:${ROW_H}px;color:${INK};}
.${P}ry{position:absolute;left:0;top:10px;font-size:38px;font-weight:800;white-space:nowrap;}
.${P}ry small{font-size:28px;font-weight:700;color:${MUTED_INK};margin-left:10px;}
.${P}rp{position:absolute;left:0;top:56px;font-size:54px;font-weight:800;color:${TEAL_INK};white-space:nowrap;font-variant-numeric:tabular-nums;}
.${P}rp small{font-size:25px;font-weight:700;color:${MUTED_INK};margin-left:16px;}
.${P}rw{position:absolute;left:0;top:124px;font-size:27px;font-weight:600;color:${MUTED_INK};white-space:nowrap;}
.${P}rd{position:absolute;left:530px;top:20px;width:120px;height:140px;}
.${P}pip{position:absolute;left:868px;top:300px;width:170px;height:250px;border-radius:30px;background:#070D17;border:5px solid #2C4262;overflow:hidden;box-shadow:0 18px 34px rgba(0,0,0,0.5);}
.${P}pip span{position:absolute;left:0;right:0;bottom:10px;text-align:center;font-size:22px;font-weight:800;color:${C.text};}
.${P}ycard{position:absolute;left:70px;right:70px;padding:30px 34px;border-radius:26px;background:#2B2210;border:4px solid ${C.warn};box-shadow:0 24px 50px rgba(0,0,0,0.5);}
.${P}ycard b{display:block;font-size:40px;font-weight:800;margin-bottom:14px;}
.${P}ycard p{margin:10px 0 0;font-size:33px;font-weight:600;line-height:1.3;}
.${P}ycard p em{font-style:normal;font-weight:800;color:${C.warn};}
.${P}ycard small{display:block;font-size:24px;font-weight:600;color:${C.muted};}
.${P}ic{position:absolute;width:250px;display:flex;flex-direction:column;align-items:center;gap:10px;font-size:32px;font-weight:800;color:${C.text};}
.${P}br{position:absolute;padding:20px 24px;border-radius:22px;background:#F5EFE4;border:5px solid;box-sizing:border-box;}
.${P}br b{display:block;font-size:36px;font-weight:800;line-height:1.2;}
.${P}br small{display:block;margin-top:6px;font-size:24px;font-weight:600;color:${MUTED_INK};}
.${P}toastc{position:absolute;left:470px;top:1180px;width:560px;padding:18px 24px;border-radius:24px 8px 24px 24px;background:#22344F;border:3px solid ${C.teal};font-size:32px;font-weight:700;color:${C.text};box-shadow:0 14px 28px rgba(0,0,0,0.45);}
.${P}toastc small{display:block;font-size:22px;font-weight:700;color:${C.teal};margin-bottom:4px;}
`;

// the board (camera layer); `done` = rungs already written at frame start; `head` = header lines shown
export const boardWorld = (P, { done = 0, head = 1, median = false, extra = "" }) => `
<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;">
  <defs><linearGradient id="${P}bw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#11223A"/><stop offset="1" stop-color="#0B1626"/></linearGradient></defs>
  <rect width="1080" height="1920" fill="url(#${P}bw)"/>
  <rect y="1560" width="1080" height="360" fill="#142640"/>
  <circle cx="160" cy="180" r="300" fill="#F5EFE4" fill-opacity="0.05"/>
</svg>
<div class="${P}bd"></div>
<div id="${P}h0" class="${P}bh ${P}bt">Bậc thang lương</div>
<div id="${P}h1" class="${P}bh ${P}bs" style="top:388px;opacity:${head === 1 || head === 1.5 ? 1 : 0};">Trung vị = mức đứng giữa: một nửa cao hơn, một nửa thấp hơn · khảo sát ITviec 2025–2026</div>
<div id="${P}h2" class="${P}bh ${P}bs" style="top:388px;opacity:${head === 2 ? 1 : 0};">Lương trung vị lập trình viên back-end (phần chạy trên máy chủ) · ITviec 2025–2026 · triệu đồng/tháng</div>
<div id="${P}h3" class="${P}bh ${P}bs" style="top:458px;font-size:23px;opacity:${head >= 1.5 ? 1 : 0};">Tên cấp bậc và việc từng bậc theo blog TopDev, ITviec, GitLab · mỗi công ty mỗi khác</div>
<svg id="${P}ladder" width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible;">
  <path id="${P}rail1" d="M${LAD.x1} 1560 V${rowTop(5) + 40}" stroke="${INK}" stroke-width="10" stroke-linecap="round" stroke-dasharray="1100" stroke-dashoffset="${done ? 0 : 1100}"/>
  <path id="${P}rail2" d="M${LAD.x2} 1560 V${rowTop(5) + 40}" stroke="${INK}" stroke-width="10" stroke-linecap="round" stroke-dasharray="1100" stroke-dashoffset="${done ? 0 : 1100}"/>
  ${RUNGS.map((r, k) => `<path id="${P}rung-${k}" d="M${LAD.x1} ${rowTop(k) + 112} H${LAD.x2}" stroke="${k < done ? TEAL_INK : INK}" stroke-width="10" stroke-linecap="round" stroke-dasharray="150" stroke-dashoffset="${k < done ? 0 : 150}"/>`).join("")}
  <g id="${P}climber" transform="translate(${(LAD.x1 + LAD.x2) / 2} ${rowTop(Math.max(0, done - 1)) + 106})" opacity="${done ? 1 : 0}">${stick(0, 0, 0.9, C.err, "up")}</g>
</svg>
${RUNGS.map((r, k) => `<div id="${P}row-${k}" class="${P}row" style="top:${rowTop(k)}px;opacity:${k < done ? 1 : 0};">
  <div id="${P}ry-${k}" class="${P}ry">${esc(r.years)}${r.en ? `<small>(${r.en})</small>` : ""}</div>
  <div id="${P}rp-${k}" class="${P}rp">${esc(r.pay)}${r.src ? `<small>${esc(r.src)}</small>` : ""}</div>
  <div id="${P}rw-${k}" class="${P}rw"${k === 5 && done > 5 ? ` style="color:${AMBER_INK};"` : ""}>${esc(r.work)}</div>
  <svg id="${P}rd-${k}" class="${P}rd" viewBox="-60 -10 120 140">${r.doodle ? DOODLE[r.doodle] : ""}</svg>
</div>`).join("")}
${median ? `<svg id="${P}median" width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;">
  ${[0, 1, 2, 3, 4].map((i) => `<g id="${P}md-${i}">${stick(300 + i * 130, 1180, 0.8 + i * 0.14, i === 2 ? TEAL_INK : INK)}</g>`).join("")}
  <ellipse id="${P}mdring" cx="560" cy="1090" rx="90" ry="150" fill="none" stroke="${C.err}" stroke-width="7" stroke-dasharray="800" stroke-dashoffset="800"/>
  <text id="${P}mdtxt" x="560" y="1300" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="40" fill="${TEAL_INK}" opacity="0">người đứng giữa</text>
</svg>` : ""}
${extra}`;

// cousin on the video call (propped phone, screen space)
export const PIP = (P, mood = "neutral", show = true) => `<div id="${P}pip" class="${P}pip" style="opacity:${show ? 1 : 0};"><div style="position:absolute;left:-15px;top:22px;">${cousinFace(P, "cz", 190, mood)}</div><span>Em họ</span></div>`;

// our right arm, writing (screen space; owner feedback 2026-11-02: the POV needs our own arm, not a
// floating hand). #…mk is the marker tip at (0,0); inside it #…mka holds the fist, the marker and a
// long sleeve drawn along +x, and turns so the sleeve always points at the shoulder, off-screen at
// SHOULDER. The shadow falls on the board in screen space (drop-shadow on the unrotated parent).
export const SHOULDER = { x: 1300, y: 2500 };
export const MK_REST = { x: 1040, y: 1990 };  // lowered out of view (bottom right) between strokes
const SLEEVE = "#22385A", SLEEVE_D = "#16263D";
const armAngle = (x, y) => r2((Math.atan2(SHOULDER.y - y, SHOULDER.x - x) * 180) / Math.PI);
export const markerHand = (P) => `<div id="${P}mk" style="position:absolute;left:0;top:0;transform:translate(${MK_REST.x}px,${MK_REST.y}px);filter:drop-shadow(16px 24px 12px rgba(5,10,20,0.35));">
<div id="${P}mka" style="position:absolute;left:0;top:0;transform:rotate(${armAngle(MK_REST.x, MK_REST.y)}deg);transform-origin:0 0;">
<svg width="1800" height="400" viewBox="-20 -200 1800 400" style="position:absolute;left:-20px;top:-200px;overflow:visible;">
  <path d="M226 -64 L1760 -128 L1760 128 L226 64 Z" fill="${SLEEVE}"/>
  <path d="M226 18 L1760 40 L1760 128 L226 64 Z" fill="${SLEEVE_D}" opacity="0.55"/>
  <rect x="2" y="-17" width="150" height="34" rx="10" fill="${C.teal}" stroke="#0B1424" stroke-width="4"/>
  <path d="M2 -12 L-14 0 L2 12 Z" fill="${INK}"/>
  <g transform="translate(232 0) rotate(-90) scale(1 -1) scale(0.92)">${handShape(P, SKIN, SKIN_D, "#F2C8A6", 0.42)}</g>
  <path d="M246 -70 L246 70" stroke="${C.teal}" stroke-opacity="0.6" stroke-width="20" stroke-linecap="round"/>
</svg></div></div>`;

export const boardJs = () => `
  // the marker writes a text block: reveal left → right while the hand tip follows; the arm turns
  // towards the shoulder (${SHOULDER.x}, ${SHOULDER.y}) with the same timing
  const armAt = (x, y) => Math.atan2(${SHOULDER.y} - y, ${SHOULDER.x} - x) * 180 / Math.PI;
  gsap.set($("mk"), { x: ${MK_REST.x}, y: ${MK_REST.y} }); gsap.set($("mka"), { rotation: armAt(${MK_REST.x}, ${MK_REST.y}) });
  const mkTo = (x, y, at, dur, ease) => { tl.to($("mk"), { x: x, y: y, duration: dur || 0.35, ease: ease || "power2.inOut" }, at); tl.to($("mka"), { rotation: armAt(x, y), duration: dur || 0.35, ease: ease || "power2.inOut" }, at); };
  const writeAt = (id, x0, x1, y, at, dur) => { dur = dur || 0.6; mkTo(x0, y, at - 0.3, 0.3); write($(id), at, dur); mkTo(x1, y + 6, at, dur, "none"); };
  const draw = (id, at, dur) => tl.to($(id), { strokeDashoffset: 0, duration: dur || 0.4, ease: "power1.inOut" }, at);
  const mkRest = (at) => mkTo(${MK_REST.x}, ${MK_REST.y}, at, 0.5);
  const nod = (at) => { tl.to($("cz"), { y: 8, duration: 0.16, ease: "sine.inOut", yoyo: true, repeat: 3 }, at); };
  const wow = (at, dur) => { tl.set($("cz-wow"), { opacity: 1 }, at); tl.set($("cz-mouth"), { opacity: 0 }, at); tl.to($("cz-brows"), { y: -6, duration: 0.15 }, at); tl.set($("cz-wow"), { opacity: 0 }, at + (dur || 0.9)); tl.set($("cz-mouth"), { opacity: 1 }, at + (dur || 0.9)); tl.to($("cz-brows"), { y: 0, duration: 0.2 }, at + (dur || 0.9)); };`;

// ── the pay answer (20/11/2026): beat times shared by the frames (gen-frames.mjs) and the sound cues
// (sfx-plan.mjs). cw = cue() whose fallback is the word's place in the narration (before word timings exist).
const cw = (n, phrase, o = {}) => {
  const ws = scene(n).narration.split(/\s+/).map(norm).filter(Boolean), want = String(phrase).split(/\s+/).map(norm).filter(Boolean);
  let seen = 0, idx = -1;
  for (let i = 0; i + want.length <= ws.length; i++) if (want.every((w, k) => ws[i + k] === w) && ++seen === (o.nth ?? 1)) { idx = i; break; }
  return cue(n, phrase, { nth: o.nth ?? 1, f: idx < 0 ? (o.f ?? 0.5) : idx / ws.length });
};
export const PAY_BEATS = {
  // bac-tren-8: the cousin's note "Chưa tới 100 triệu ạ?" lands just before "Nhưng khoan"
  note: (n, D) => r2(Math.min(D - 0.9, Math.max(cw(n, "55") + 0.9, cw(n, "nhưng") - 0.15))),
  tram: (n, D) => {
    const tQ = r2(Math.max(0.9, cw(n, "thật") - 0.05)), tT = r2(Math.max(tQ + 0.6, cw(n, "thật", { nth: 2 })));
    const tG = r2(Math.max(tT + 0.9, cw(n, "giám") - 0.1)), tM = r2(Math.max(tG + 1.6, cw(n, "mới") - 0.1));
    return { tQ, tT, tG, tNum: r2(Math.max(tG + 0.7, cw(n, "nhỉnh"))), tM, tS: r2(Math.max(tG + 1.0, Math.min(tM - 0.3, tG + 1.8))), tOut: r2(D - 0.45) };
  },
  congty: (n, D) => {
    const tB = r2(Math.max(0.6, cw(n, "nước") - 0.2)), tTinh = r2(Math.max(tB + 1.6, cw(n, "tính")));
    return { tB, tTinh, tViet: r2(Math.max(tTinh + 0.4, cw(n, "việt") - 0.1)), tMy: r2(Math.max(tTinh + 1.2, cw(n, "mỹ") - 0.1)), tOut: r2(D - 0.45) };
  },
  ranuoc: (n, D) => {
    const tMap = r2(Math.max(0.35, cw(n, "nước") - 0.3)), tMy = r2(Math.max(tMap + 1.2, cw(n, "mỹ") - 0.1)), tNhat = r2(Math.max(tMy + 1.2, cw(n, "nhật") - 0.1));
    const tThue = r2(Math.max(tNhat + 1.0, cw(n, "chưa") - 0.1)), tGia = r2(Math.max(tThue + 0.8, cw(n, "giá") - 0.1));
    return { tMap, tMy, tNhat, tThue, tGia, tAsk: r2(Math.max(tGia + 1.2, Math.min(D - 0.9, Math.max(voiceEnd(n) + 0.05, D - 1.6)))) };
  },
};

// a hand-drawn world map for "ra-nuoc-ngoai" (rounded continent blobs in marker ink, not to scale); MAP_PINS in board px
export const MAP_PINS = { my: { x: 250, y: 700 }, nhat: { x: 905, y: 690 }, vn: { x: 790, y: 800 } };
export const mapSvg = (P) => `<svg id="${P}map" width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible;">
  <g fill="#E4DCCB" stroke="${INK}" stroke-width="6" stroke-linejoin="round">
    ${[
      "M120 610 C 150 560 260 545 340 560 C 420 575 450 620 430 670 C 412 712 380 735 350 790 C 330 830 300 840 270 820 C 230 795 190 760 160 720 C 130 680 100 650 120 610 Z",
      "M330 860 C 360 850 400 870 410 910 C 420 960 400 1030 370 1080 C 355 1105 335 1100 330 1070 C 322 1020 300 960 305 910 C 308 880 315 866 330 860 Z",
      "M520 600 C 545 570 600 565 630 585 C 650 600 640 630 620 640 C 600 650 560 650 540 640 C 520 630 508 615 520 600 Z",
      "M530 680 C 570 665 640 670 665 700 C 690 735 680 800 650 860 C 625 910 600 960 575 960 C 550 958 540 910 535 860 C 528 800 500 760 505 720 C 508 698 515 686 530 680 Z",
      "M660 580 C 720 548 830 548 880 575 C 910 592 905 630 880 660 C 860 684 840 700 820 740 C 805 772 780 790 755 780 C 725 768 700 730 680 700 C 660 668 640 610 660 580 Z",
      "M890 640 C 905 632 918 640 916 660 C 914 690 905 720 893 726 C 882 730 878 712 880 690 C 882 666 880 648 890 640 Z",
      "M820 900 C 860 880 930 885 950 915 C 966 940 950 975 915 985 C 880 995 840 985 822 960 C 808 940 805 912 820 900 Z",
    ].map((d, i) => `<path id="${P}cont-${i}" d="${d}" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="1.01" fill-opacity="0"/>`).join("")}
  </g>
  <g id="${P}vnpin" opacity="0"><circle cx="${MAP_PINS.vn.x}" cy="${MAP_PINS.vn.y}" r="9" fill="${C.err}"/><text x="${MAP_PINS.vn.x + 16}" y="${MAP_PINS.vn.y + 8}" text-anchor="start" font-family="Be Vietnam Pro" font-weight="800" font-size="24" fill="${INK}">Việt Nam</text></g>
  ${["my", "nhat"].map((k) => `<g transform="translate(${MAP_PINS[k].x} ${MAP_PINS[k].y})"><g id="${P}pin-${k}" opacity="0"><path d="M0 0 C -6 -18 -26 -34 -26 -56 A 26 26 0 1 1 26 -56 C 26 -34 6 -18 0 0 Z" fill="${TEAL_INK}" stroke="${INK}" stroke-width="4"/><circle cx="0" cy="-56" r="10" fill="#F5EFE4"/></g></g>`).join("")}
</svg>`;
