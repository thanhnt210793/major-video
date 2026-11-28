// Part 1 · the software development life cycle: vong-doi, buoc-1-2, buoc-3-4, buoc-5-7, den-noi.
// One ring card covers the monitor for four scenes: vong-doi draws the seven steps as they are read,
// then the three step scenes "walk" a camera inside the card from box to box (the box being read
// lights up, a small card with an icon pops beside it, the previous box and card dim). The end of
// buoc-5-7 pulls back to the whole ring with a dot on the steps the day will show; den-noi slides the
// card away and goes back to the desk. Beat times come from one function per scene, shared by the
// animation and the sound effects (sfx), so both follow the same words.

import { C, N, TAG, cue, r2 } from "./common.mjs";
import { CODE0, PHASES, SDLC_SRC, ed, office } from "./frames-core.mjs";
import { APPS } from "./office.mjs";

// ── the ring card (screen space, over the monitor) ─────────────────────────────
const CARD = { top: 300, h: 900 };          // card box on screen: x 60–1020, y 300–1200
const VIEW = { w: 954, h: 830 };            // ring viewport inside the card (the footer line sits below it)
const RC = { x: 480, y: 470, rx: 320, ry: 290 };
const Z = 1.25;                             // camera zoom when it walks the ring
const ang = (i) => (i / PHASES.length) * 2 * Math.PI - Math.PI / 2;
const BOX = PHASES.map((_, i) => [r2(RC.x + Math.cos(ang(i)) * RC.rx), r2(RC.y + Math.sin(ang(i)) * RC.ry)]);
// the small card beside each box (ring space): outward from the ring, clear of the neighbours; [x, y, xPercent]:
// above/below cards are centred on x, the side cards start just past their box's edge
const SC = [[480, 64, -50], [785, 173, -50], [918, 534, 0], [650, 847, -50], [310, 847, -50], [30, 534, -100], [195, 173, -50]];
const scMid = ([x, , a]) => x + (a === 0 ? 175 : a === -100 ? -175 : 0);
// the camera frames the box and its card, a little closer to the box so more of the ring shows
const FOCUS = BOX.map(([x, y], i) => [r2(x * 0.6 + scMid(SC[i]) * 0.4), r2(y * 0.6 + SC[i][1] * 0.4)]);
const camOf = (k) => (k < 0 ? { x: 0, y: 0, scale: 1 } : { x: r2(VIEW.w / 2 - Z * FOCUS[k][0]), y: r2(VIEW.h / 2 - Z * FOCUS[k][1]), scale: Z });
const DOTS = [0, 1, 2, 3, 4, 6];            // steps seen today (no deployment in the day)
const ARC = 1920;                           // ellipse perimeter (rx 320, ry 290 ≈ 1917.6)
const ink = C.ink, teal = C.teal, amber = C.warn;

// icons for the small step cards (64 × 64)
const ICON = [
  // 1 · a numbered to-do list, the first row chosen
  `<rect x="6" y="6" width="52" height="52" rx="10" fill="#0F1E33" stroke="${teal}" stroke-width="3"/>${[0, 1, 2].map((k) => `<circle cx="18" cy="${19 + k * 13}" r="4.5" fill="${k ? "#56739A" : amber}"/><path d="M28 ${19 + k * 13} h${k ? 20 : 24}" stroke="${k ? "#8796A9" : C.text}" stroke-width="4" stroke-linecap="round"/>`).join("")}`,
  // 2 · a page and a question bubble
  `<path d="M8 8 h28 l10 10 v38 h-38 z" fill="${C.paper}"/><path d="M36 8 v10 h10" fill="#D9D0BD"/>${[24, 32, 40].map((y) => `<path d="M14 ${y} h24" stroke="#8796A9" stroke-width="3" stroke-linecap="round"/>`).join("")}<path d="M38 30 h20 a4 4 0 0 1 4 4 v14 a4 4 0 0 1 -4 4 h-10 l-6 6 v-6 h-4 a4 4 0 0 1 -4 -4 v-14 a4 4 0 0 1 4 -4 z" fill="${amber}"/><text x="48" y="48" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="17" fill="${ink}">?</text>`,
  // 3 · two boxes joined by an arrow, and a database
  `<rect x="4" y="8" width="22" height="16" rx="4" fill="none" stroke="${teal}" stroke-width="3.5"/><rect x="38" y="8" width="22" height="16" rx="4" fill="none" stroke="${teal}" stroke-width="3.5"/><path d="M26 16 h9 M31 12 l4 4 -4 4" stroke="${C.text}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M49 24 v8" stroke="${C.text}" stroke-width="3" stroke-linecap="round"/><ellipse cx="49" cy="38" rx="11" ry="4.5" fill="${amber}"/><path d="M38 38 v14 a11 4.5 0 0 0 22 0 v-14" fill="${amber}"/><path d="M38 45 a11 4.5 0 0 0 22 0" stroke="${ink}" stroke-width="2" fill="none"/>`,
  // 4 · </> and a comment bubble
  `<rect x="2" y="8" width="44" height="34" rx="8" fill="#0F1E33" stroke="${teal}" stroke-width="3"/><path d="M14 18 l-6 7 6 7 M34 18 l6 7 -6 7 M27 15 l-6 20" stroke="${teal}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M34 40 h24 a4 4 0 0 1 4 4 v10 a4 4 0 0 1 -4 4 h-14 l-6 5 v-5 h-4 a4 4 0 0 1 -4 -4 v-10 a4 4 0 0 1 4 -4 z" fill="${amber}"/><path d="M40 48 h16 M40 53 h10" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>`,
  // 5 · a bug and a green tick
  `<g stroke="${C.text}" stroke-width="3" stroke-linecap="round"><path d="M10 22 l8 5 M8 34 h10 M10 46 l8 -5 M46 22 l-8 5 M48 34 h-10 M46 46 l-8 -5 M22 12 l4 6 M34 12 l-4 6"/></g><ellipse cx="28" cy="35" rx="11" ry="15" fill="${C.err}"/><circle cx="28" cy="20" r="7" fill="${C.err}"/><path d="M28 24 v24" stroke="#7A1E1A" stroke-width="2.5"/><circle cx="48" cy="48" r="13" fill="${C.ok}"/><path d="M42 48 l4 4 8 -8" stroke="${ink}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  // 6 · an arrow going into a phone
  `<rect x="28" y="16" width="30" height="46" rx="6" fill="#0F1E33" stroke="${C.text}" stroke-width="3"/><rect x="33" y="23" width="20" height="30" rx="2" fill="${teal}" fill-opacity="0.35"/><path d="M4 12 c 10 0 22 2 30 16" stroke="${amber}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M27 26 l8 4 1 -9" stroke="${amber}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  // 7 · a wrench
  `<g transform="translate(2 2) scale(2.5)"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.6 17.2a1.6 1.6 0 0 0 2.3 2.3l5.7-5.7a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.2-.6-.6-2.2z" fill="${C.ok}"/></g>`,
];
const SC_TEXT = ["Ước lượng, chọn<br>việc làm trước", "Đọc kỹ,<br>hỏi cho rõ", "Chọn cách làm,<br>phác thảo", "Viết code,<br>nhờ xem lại", "Thử, sửa lỗi<br>tìm ra", "Đưa bản mới<br>tới người dùng", "Sửa lỗi,<br>làm tốt hơn"];

const RING_CSS = `
.$Prcard{position:absolute;left:60px;right:60px;top:${CARD.top}px;height:${CARD.h}px;border-radius:26px;background:#0B1424;border:3px solid ${teal};box-shadow:0 24px 50px rgba(0,0,0,0.5);overflow:hidden;}
.$Prview{position:absolute;left:0;top:0;width:${VIEW.w}px;height:${VIEW.h}px;overflow:hidden;}
.$Prw{position:absolute;left:0;top:0;width:${VIEW.w}px;height:${VIEW.h}px;}
.$Pbx{position:absolute;}
.$Pbxb{padding:10px 22px;border-radius:100px;background:#16263D;border:3px solid ${teal};font-size:30px;font-weight:800;white-space:nowrap;color:${C.text};}
.$Pbxb i,.$Pbxl i{font-style:normal;margin-right:10px;}
.$Pbxb i{color:${amber};}
.$Pbxl{position:absolute;inset:0;border-radius:100px;background:${amber};border:3px solid ${amber};color:${ink};display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800;white-space:nowrap;}
.$Pdot{position:absolute;right:-10px;top:-12px;width:26px;height:26px;border-radius:50%;background:${amber};border:4px solid #0B1424;}
.$Psc{position:absolute;width:max-content;max-width:330px;padding:12px 16px;border-radius:18px;background:#16263D;border:3px solid ${teal};display:flex;gap:14px;align-items:center;font-size:22px;font-weight:700;line-height:1.25;color:${C.text};box-shadow:0 10px 22px rgba(0,0,0,0.4);}
.$Psc svg{flex:0 0 64px;}
.$Psc span{white-space:nowrap;}
.$Pfoot{position:absolute;left:0;right:0;top:${VIEW.h}px;bottom:0;display:flex;align-items:center;justify-content:center;font-size:25px;font-weight:600;color:${C.muted};border-top:2px solid rgba(245,239,228,0.08);}
`;

// st: { k: camera focus (-1 = whole ring), lit: lit box, dim: other boxes dimmed, cards: { i: "lit" | "dim" },
//       arc: drawn (bool), center: "" | "q" | "legend", dots, sub: subtitle shown, foot: "src" | "cav", boxes: shown }
const ringCard = (P, st) => {
  const chev = PHASES.map((_, i) => {
    const th = ang(i) + (ang(i + 1) - ang(i)) * (i === 0 ? 0.62 : 0.5), x = r2(RC.x + Math.cos(th) * RC.rx), y = r2(RC.y + Math.sin(th) * RC.ry);
    const rot = r2((Math.atan2(RC.ry * Math.cos(th), -RC.rx * Math.sin(th)) * 180) / Math.PI);
    return `<path id="${P}cv-${i}" d="M-9 -12 L5 0 L-9 12" transform="translate(${x} ${y}) rotate(${rot})" stroke="${i === 6 ? amber : teal}" stroke-width="${i === 6 ? 7 : 6}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${st.arc ? 1 : 0}"/>`;
  }).join("");
  const boxOp = (i) => (!st.boxes ? 0 : st.dim && i !== st.lit ? 0.35 : 1);
  return `
<div id="${P}rcard" class="${P}rcard">
  <div id="${P}rview" class="${P}rview">
    <div id="${P}rw" class="${P}rw">
      <svg width="${VIEW.w}" height="${VIEW.h}" viewBox="0 0 ${VIEW.w} ${VIEW.h}" style="position:absolute;left:0;top:0;overflow:visible;">
        <path id="${P}arc" d="M${RC.x} ${RC.y - RC.ry} A${RC.rx} ${RC.ry} 0 1 1 ${RC.x} ${RC.y + RC.ry} A${RC.rx} ${RC.ry} 0 1 1 ${RC.x} ${RC.y - RC.ry}" fill="none" stroke="#3A5374" stroke-width="10" stroke-dasharray="${ARC}" stroke-dashoffset="${st.arc ? 0 : ARC}"/>
        ${chev}
      </svg>
      <div id="${P}loop" style="position:absolute;left:${RC.x - 60}px;top:${RC.y - 60}px;width:120px;height:120px;opacity:0;"><svg width="120" height="120" viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 13.7-5.6M20 12a8 8 0 0 1-13.7 5.6" stroke="${teal}" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M18.5 2.8v4h-4M5.5 21.2v-4h4" stroke="${teal}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <div id="${P}q" style="position:absolute;left:${RC.x - 210}px;top:${RC.y - 62}px;width:420px;text-align:center;font-size:34px;font-weight:800;line-height:1.25;color:${C.text};opacity:${st.center === "q" ? 1 : 0};">Ở mỗi bước,<br>lập trình viên <span style="color:${amber};">làm gì?</span></div>
      <div id="${P}leg" style="position:absolute;left:${RC.x - 150}px;top:${RC.y - 30}px;width:300px;display:flex;align-items:center;justify-content:center;gap:14px;font-size:34px;font-weight:800;color:${C.text};opacity:${st.center === "legend" ? 1 : 0};"><i style="display:inline-block;width:26px;height:26px;border-radius:50%;background:${amber};"></i>hôm nay</div>
      ${PHASES.map((p, i) => `<div id="${P}bx-${i}" class="${P}bx" style="left:${BOX[i][0]}px;top:${BOX[i][1]}px;opacity:${boxOp(i)};"><div class="${P}bxb"><i>${i + 1}</i>${p}</div><div id="${P}bxl-${i}" class="${P}bxl" style="opacity:${st.lit === i ? 1 : 0};"><i>${i + 1}</i>${p}</div>${DOTS.includes(i) ? `<div id="${P}dt-${i}" class="${P}dot" style="opacity:${st.dots ? 1 : 0};"></div>` : ""}</div>`).join("")}
      ${PHASES.map((_, i) => `<div id="${P}sc-${i}" class="${P}sc" style="left:${SC[i][0]}px;top:${SC[i][1]}px;opacity:${st.cards?.[i] === "lit" ? 1 : st.cards?.[i] === "dim" ? 0.3 : 0};"><svg width="64" height="64" viewBox="0 0 64 64">${ICON[i]}</svg><span>${SC_TEXT[i]}</span></div>`).join("")}
    </div>
    <div id="${P}sub" style="position:absolute;left:0;right:0;top:26px;text-align:center;font-size:28px;font-weight:600;color:${C.muted};opacity:${st.sub ? 1 : 0};">thường gồm các bước, lặp lại nhiều vòng</div>
  </div>
  <div id="${P}fsrc" class="${P}foot" style="opacity:${st.foot === "src" ? 1 : 0};">${SDLC_SRC}</div>
  <div id="${P}fcav" class="${P}foot" style="opacity:${st.foot === "cav" ? 1 : 0};">Mỗi công ty chia việc khác nhau</div>
</div>`;
};

// GSAP for the ring (inserted into a frame script after the office helpers): the boxes and cards are
// centred on their points; the camera starts where the previous scene left it
const ringJs = (st) => {
  const c = camOf(st.k);
  return `
  gsap.set("." + P + "bx, ." + P + "sc", { xPercent: -50, yPercent: -50 });
  ${SC.map(([, , a], i) => (a === -50 ? "" : `gsap.set($("sc-${i}"), { xPercent: ${a} });`)).join(" ")}
  gsap.set($("rw"), { transformOrigin: "0px 0px", x: ${c.x}, y: ${c.y}, scale: ${c.scale} });
  ${st.lit >= 0 ? `gsap.set($("bx-${st.lit}"), { scale: 1.06 });` : ""}
  const CAM = ${JSON.stringify(PHASES.map((_, k) => camOf(k)))};
  const camTo = (k, at, dur) => { const v = k < 0 ? { x: 0, y: 0, scale: 1 } : CAM[k]; tl.to($("rw"), { x: v.x, y: v.y, scale: v.scale, duration: dur, ease: "sine.inOut" }, at); };
  const light = (i, at) => { tl.to($("bx-" + i), { opacity: 1, scale: 1.06, duration: 0.35, ease: "power3.out" }, at); tl.to($("bxl-" + i), { opacity: 1, duration: 0.3, ease: "power3.out" }, at); };
  const dimBox = (i, at) => { tl.to($("bx-" + i), { opacity: 0.35, scale: 1, duration: 0.35, ease: "power2.inOut" }, at); tl.to($("bxl-" + i), { opacity: 0, duration: 0.3, ease: "power2.in" }, at); };
  const dimCard = (i, at) => tl.to($("sc-" + i), { opacity: 0.3, duration: 0.35, ease: "power2.inOut" }, at);
  // the box being read lights, the previous box and its card dim
  const step = (i, at, prev) => { light(i, at); if (prev != null) { dimBox(prev, at); dimCard(prev, at); } };`;
};

// ── beat times (frame-relative), one function per scene; q(word, opts) = cue in this scene ──────
const WORDS = ["lập kế", "phân", "thiết", "lập trình", "kiểm", "triển", "bảo"];
const tVD = (q) => {
  const tp = WORDS.map((w, i) => r2(Math.max(0.6 + i * 0.4, q(w, { f: 0.1 + i * 0.08 }))));
  return { tp, tQ: r2(Math.max(tp[6] + 0.6, q("mỗi", { f: 0.8 }) - 0.1)) };
};
const t12 = (q) => {
  const t1 = r2(Math.max(0.8, q("kế", { f: 0.08 })));
  const c0 = r2(Math.max(t1 + 0.35, q("cùng", { f: 0.2 })));
  const t2 = r2(Math.max(c0 + 1.0, q("phân", { f: 0.6 })));
  return { t1, c0, t2, c1: r2(Math.max(t2 + 0.35, q("đọc", { f: 0.8 }))) };
};
const t34 = (q) => {
  const t3 = r2(Math.max(0.5, q("thiết", { f: 0.04 })));
  const c2 = r2(Math.max(t3 + 0.35, q("chọn", { f: 0.15 })));
  const t4 = r2(Math.max(c2 + 1.0, q("bước bốn", { f: 0.48 })));
  return { t3, c2, t4, c3: r2(Math.max(t4 + 0.35, q("viết", { f: 0.7 }))) };
};
const t57 = (q, D) => {
  const t5 = r2(Math.max(0.5, q("kiểm", { f: 0.03 })));
  const c4 = r2(Math.max(t5 + 0.35, q("nhiều", { f: 0.12 })));
  const t6 = r2(Math.max(c4 + 0.9, q("triển", { f: 0.42 })));
  const c5 = r2(Math.max(t6 + 0.35, q("đưa", { f: 0.5 })));
  const t7 = r2(Math.max(c5 + 0.9, q("bảo", { f: 0.66 })));
  const c6 = r2(Math.max(t7 + 0.35, q("sửa", { nth: 2, f: 0.74 })));
  // pull back on "Chờ tới chiều nhé!", dots and legend before the cut
  const tB = r2(Math.min(D - 1.55, Math.max(c6 + 0.9, q("chờ", { f: 0.85 }) - 0.05)));
  return { t5, c4, t6, c5, t7, c6, tB, tDots: r2(tB + 0.65), tLeg: r2(Math.min(D - 0.45, tB + 1.15)) };
};
const tDN = (q, D) => {
  const tT = q("tin", { f: 0.42 }), tG = q("giao", { f: 0.85 });
  const tC = r2(Math.max(2.4, tT - 0.35));
  return { tC, tG: r2(tG), tTask: r2(Math.max(tC + 1.0, tG - 0.35)), tCl2: r2(Math.max(tC + 1.1, tG - 0.15)), tCur2: r2(Math.max(tC + 0.6, tG - 0.6)) };
};

// ── frames ─────────────────────────────────────────────────────────────────────
const OFFICE = { tod: "morning", cup: "coffee", menu: ["Trình soạn code", "8:25"], zoom0: { s: 1, x: 540, y: 640 }, screen: (P) => ed(P, { lines: CODE0, dim: true }) };
const VD_TAG = `Vòng đời phát triển phần mềm <span style="font-size:28px;color:#5FE0CF;">(SDLC)</span>`;
const END_VD = { k: -1, lit: -1, dim: false, arc: true, center: "q", sub: true, foot: "src", boxes: true };
const END_12 = { k: 1, lit: 1, dim: true, cards: { 0: "dim", 1: "lit" }, arc: true, foot: "cav", boxes: true };
const END_34 = { k: 3, lit: 3, dim: true, cards: { 0: "dim", 1: "dim", 2: "dim", 3: "lit" }, arc: true, foot: "cav", boxes: true };
const END_57 = { k: -1, lit: -1, dim: false, arc: true, center: "legend", dots: true, foot: "cav", boxes: true };

// vong-doi: the card covers the monitor; the ring draws as the seven steps are read; a loop sign, then the question
office(N("vong-doi"), {
  ...OFFICE, css: RING_CSS, tagOld: "8:25 · Mở máy", tagHtml: VD_TAG,
  overlay: (P) => ringCard(P, { k: -1, lit: -1, arc: false, sub: true, foot: "src", boxes: false }),
  script: (P, n, D) => {
    const { tp, tQ } = tVD((w, o) => cue(n, w, o));
    return ringJs({ k: -1, lit: -1 }) + `
  breathe(0, D);
  fadeOut($("sim"), 0.1, 0.3);
  tl.fromTo($("rcard"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 0.05);
  // the loop draws on "đi theo một vòng", then the steps pop onto it as they are named
  tl.to($("arc"), { strokeDashoffset: 0, duration: ${r2(Math.max(0.8, tp[0] - 0.55))}, ease: "sine.inOut" }, 0.45);
  ${tp.map((t, i) => `pop($("bx-${i}"), ${t}, 0.7);`).join(" ")}
  ${tp.map((t, i) => `tl.to($("cv-${i}"), { opacity: 1, duration: 0.25 }, ${i < 6 ? r2((t + tp[i + 1]) / 2) : r2(tp[6] + 0.4)});`).join(" ")}
  ${tQ - tp[6] >= 1.2 ? `pop($("loop"), ${r2(tp[6] + 0.45)}, 0.7); tl.to($("loop"), { rotation: 180, duration: ${r2(tQ - tp[6] - 0.6)}, ease: "sine.inOut" }, ${r2(tp[6] + 0.6)}); fadeOut($("loop"), ${r2(tQ - 0.15)}, 0.2);` : ""}
  fadeIn($("q"), ${tQ}, 0.4, 10);
  zoom(1.02, 0, D, "sine.inOut");`;
  },
});

// buoc-1-2: push in on box 1, then walk to box 2 on "phân tích yêu cầu"
office(N("buoc-1-2"), {
  ...OFFICE, zoom0: { s: 1.02, x: 540, y: 640 }, css: RING_CSS, sim: false, tagAt: 0.2,
  overlay: (P) => TAG(P, VD_TAG, { id: "tagV", show: true }) + ringCard(P, END_VD),
  script: (P, n, D) => {
    const b = t12((w, o) => cue(n, w, o));
    return ringJs(END_VD) + `
  breathe(0, D);
  fadeOut($("tagV"), 0, 0.18);
  fadeOut($("sub"), 0.05, 0.3); fadeOut($("fsrc"), 0.1, 0.3); tl.to($("fcav"), { opacity: 1, duration: 0.35, ease: "power1.out" }, 0.3);
  fadeOut($("q"), 0.1, 0.3);
  camTo(0, ${r2(Math.max(0.15, b.t1 - 0.7))}, 0.7);
  light(0, ${b.t1}); [1, 2, 3, 4, 5, 6].forEach(function (i) { tl.to($("bx-" + i), { opacity: 0.35, duration: 0.35, ease: "power2.inOut" }, ${b.t1}); });
  pop($("sc-0"), ${b.c0}, 0.8);
  camTo(1, ${r2(b.t2 - 0.6)}, 0.6); step(1, ${b.t2}, 0);
  pop($("sc-1"), ${b.c1}, 0.8);`;
  },
});

// buoc-3-4: walk to box 3, then to box 4 on "bước bốn"
office(N("buoc-3-4"), {
  ...OFFICE, zoom0: { s: 1.02, x: 540, y: 640 }, css: RING_CSS, sim: false, tagOld: "prev", tagAt: 0.2,
  overlay: (P) => ringCard(P, END_12),
  script: (P, n, D) => {
    const b = t34((w, o) => cue(n, w, o));
    return ringJs(END_12) + `
  breathe(0, D);
  camTo(2, 0, ${r2(Math.max(0.45, b.t3))}); step(2, ${b.t3}, 1);
  pop($("sc-2"), ${b.c2}, 0.8);
  camTo(3, ${r2(b.t4 - 0.6)}, 0.6); step(3, ${b.t4}, 2);
  pop($("sc-3"), ${b.c3}, 0.8);`;
  },
});

// buoc-5-7: boxes 5, 6, 7; then pull back to the whole ring, dots on the steps of today
office(N("buoc-5-7"), {
  ...OFFICE, zoom0: { s: 1.02, x: 540, y: 640 }, css: RING_CSS, sim: false, tagOld: "prev", tagAt: 0.2,
  overlay: (P) => ringCard(P, END_34),
  script: (P, n, D) => {
    const b = t57((w, o) => cue(n, w, o), D);
    return ringJs(END_34) + `
  breathe(0, D);
  camTo(4, 0, ${r2(Math.max(0.45, b.t5))}); step(4, ${b.t5}, 3);
  pop($("sc-4"), ${b.c4}, 0.8);
  camTo(5, ${r2(b.t6 - 0.6)}, 0.6); step(5, ${b.t6}, 4);
  pop($("sc-5"), ${b.c5}, 0.8);
  camTo(6, ${r2(b.t7 - 0.6)}, 0.6); step(6, ${b.t7}, 5);
  pop($("sc-6"), ${b.c6}, 0.8);
  camTo(-1, ${b.tB}, 0.8);
  [0, 1, 2, 3, 4, 5, 6].forEach(function (i) { tl.to($("sc-" + i), { opacity: 0, duration: 0.3, ease: "power2.in" }, ${b.tB}); tl.to($("bx-" + i), { opacity: 1, scale: 1, duration: 0.4, ease: "power2.inOut" }, ${r2(b.tB + 0.1)}); });
  tl.to($("bxl-6"), { opacity: 0, duration: 0.3 }, ${b.tB});
  ${DOTS.map((i, k) => `pop($("dt-${i}"), ${r2(b.tDots + k * 0.08)}, 0.4);`).join(" ")}
  fadeIn($("leg"), ${b.tLeg}, 0.35, 8);`;
  },
});

// den-noi: the ring card slides down out of view, the desk is back; then the team chat and the new task for @minh
office(N("den-noi"), {
  ...OFFICE, css: RING_CSS, simShown: false, tagOld: "prev",
  screen: (P) => ed(P, { lines: CODE0, dim: true }) + APPS.chat(P),
  overlay: (P) => ringCard(P, END_57),
  script: (P, n, D) => {
    const b = tDN((w, o) => cue(n, w, o), D);
    return ringJs(END_57) + `
  breathe(0, D);
  tl.to($("rcard"), { y: 1100, opacity: 0, duration: 0.4, ease: "power2.in" }, 0);
  fadeIn($("sim"), 0.25);
  tl.set($("app-chat"), { autoAlpha: 0 }, 0);
  sip(0.45);
  tl.set($("cur"), { x: 620, y: 760 }, 0); tl.to($("cur"), { opacity: 1, duration: 0.2 }, 2.15);
  curTo(200, 276, 2.2, ${r2(Math.max(0.2, b.tC - 2.2))}); click(${b.tC});
  tl.to($("app-chat"), { autoAlpha: 1, duration: 0.25 }, ${r2(b.tC + 0.08)}); tl.to($("app-editor"), { autoAlpha: 0, duration: 0.25 }, ${r2(b.tC + 0.08)}); tl.set($("appname"), { textContent: "Chat nhóm" }, ${r2(b.tC + 0.08)});
  zoom(1.06, 0.2, ${r2(D - 0.2)}, "sine.inOut");
  ${[0, 1, 2].map((i) => `fadeIn($("m-${i}"), ${r2(b.tC + 0.25 + i * 0.25)}, 0.3);`).join(" ")}
  curTo(930, 905, ${b.tCur2}, 0.45); click(${b.tCl2});
  pop($("task"), ${b.tTask}, 0.85);
  tl.fromTo($("task"), { boxShadow: "0 0 0 0 rgba(242,169,59,0)" }, { boxShadow: "0 0 0 12px rgba(242,169,59,0.35)", duration: 0.35, yoyo: true, repeat: 1, ease: "sine.inOut" }, ${r2(b.tG + 0.1)});
  fadeOut($("cur"), ${r2(D - 0.5)}, 0.2);
  tl.to($("hand-r"), { x: 0, y: 0, duration: 0.35, ease: "sine.inOut" }, ${r2(D - 0.45)});`;
  },
});

// ── sound effects (tools/sfx-plan.mjs): A(sceneId, cue, offset, volume); same beat functions as above ──
export const sfx = (A, c, D, ve) => {
  const q = (id) => (w, o) => c(id, w, o);
  const vd = tVD(q("vong-doi"));
  vd.tp.forEach((t) => A("vong-doi", "soft-pop", t, 0.3));
  A("vong-doi", "whoosh", 0.05, 0.25);
  const a = t12(q("buoc-1-2"));
  A("buoc-1-2", "whoosh", Math.max(0.15, a.t1 - 0.7), 0.22);
  A("buoc-1-2", "soft-pop", a.c0, 0.35); A("buoc-1-2", "soft-pop", a.c1, 0.35);
  const b = t34(q("buoc-3-4"));
  A("buoc-3-4", "soft-pop", b.c2, 0.35); A("buoc-3-4", "soft-pop", b.c3, 0.35);
  const e = t57(q("buoc-5-7"), D("buoc-5-7"));
  [e.c4, e.c5, e.c6].forEach((t) => A("buoc-5-7", "soft-pop", t, 0.35));
  A("buoc-5-7", "whoosh", e.tB, 0.25);
  A("buoc-5-7", "tap", e.tDots + 0.2, 0.3);
  const d = tDN(q("den-noi"), D("den-noi"));
  A("den-noi", "whoosh", 0, 0.25);
  A("den-noi", "notification", d.tC + 0.1, 0.35);
  A("den-noi", "soft-pop", d.tTask, 0.4);
};
