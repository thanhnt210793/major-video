// Part 1 · the rest of the day: sang, nhin-lai, trao-doi, hop-nhom, tu-hoc, cuoi-ngay.

import { BANNER, C, FACT, META, N, SB, SIM, STRIP_HTML, TAG, cross, cue, esc, r2, scene, stripSlot, tick, timeTag, voiceEnd } from "./common.mjs";
import { CODE0, FR, OST, PHASES, SDLC_SRC, ed, office, phaseJs, phaseOverlay, pillHtml, PHASE_CSS } from "./frames-core.mjs";
import { APPS, CAM, MON, SCR, boardScreen, officeCss, quanPeekSvg, roomCss, roomWorld } from "./office.mjs";
import { handsPOV } from "./pov.mjs";

// 10 — 8:30 stand-up: swivel to the team; a 15:00 timer runs; one short bubble each
office(N("sang"), {
  tod: "morning", cup: "coffee", menu: ["Chat nhóm", "8:25"], zoom0: { s: 1.06, x: 540, y: 640 },
  tagOld: "prev", blinkOut: true,
  screen: (P) => APPS.chat(P),
  overlay: (P) => `
  <div id="${P}timer" class="${P}bigclock" style="left:40px;right:auto;top:290px;font-size:56px;opacity:0;"><svg width="44" height="44" viewBox="0 0 24 24"><circle cx="12" cy="13" r="9" fill="none" stroke="${C.warn}" stroke-width="2.4"/><path d="M12 8v5l3 2 M9 2h6" stroke="${C.warn}" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg><span id="${P}tnum">15:00</span></div>
  <div id="${P}b-me" class="${P}bubble" style="left:0;right:0;margin:0 auto;width:fit-content;top:1300px;opacity:0;">Hôm nay: trang đăng nhập</div>
  <div id="${P}b-mai" class="${P}bubble" style="left:110px;top:470px;opacity:0;">Hôm nay: thử bản mới</div>
  <div id="${P}b-quan" class="${P}bubble" style="right:30px;top:340px;opacity:0;background:${C.warn};">Vướng: chờ thiết kế</div>
  <div id="${P}b-hop" class="${P}bubble" style="right:60px;top:1040px;opacity:0;font-size:34px;">Họp nhanh nào em!</div>`,
  script: (P, n, D) => {
    const tAi = cue(n, "ai", { f: 0.55 }), tV = cue(n, "vướng", { f: 0.85 });
    return `
  tl.set($("app-chat"), { autoAlpha: 1 }, 0);
  ["m-0", "m-1", "m-2", "task"].forEach(function (id) { tl.set($(id), { opacity: 1 }, 0); });
  // anh Quân has walked over: he stands closer, at the end of our desk, and looks at us
  gsap.set($("quanw"), { x: -60, scale: 1.16, transformOrigin: "50% 62%" });
  tl.set($("quan-eyes"), { x: 0 }, 0); tl.set($("mai-eyes"), { x: 0 }, 0);
  clock("8:30", 0.05);
  tap(0.02, 0.75); pop($("b-hop"), 0.12, 0.8); fadeOut($("b-hop"), 0.85, 0.2);
  zoom(1, 0.45, 0.6);
  hands(1, 0.5, 0.4); pan(${CAM.col}, 0.55, 0.8); headTurn(0.55, 0.8, 1);
  fadeIn($("timer"), 1.2);
  count($("tnum"), 900, 790, 1.2, D, function (v) { v = Math.round(v); return Math.floor(v / 60) + ":" + String(v % 60).padStart(2, "0"); });
  pop($("b-me"), ${r2(Math.max(1.3, tAi - 0.1))}, 0.8);
  pop($("b-mai"), ${r2(Math.max(1.6, tAi + 0.45))}, 0.8);
  talk("mai-talk", "mai-smile", [[${r2(Math.max(1.6, tAi + 0.45))}, ${r2(tAi + 0.65)}], [${r2(tAi + 0.75)}, ${r2(tAi + 0.95)}]]);
  tl.to($("mai-head"), { rotation: -3, svgOrigin: "1860 820", duration: 0.4, ease: "sine.inOut", yoyo: true, repeat: 1 }, ${r2(Math.max(1.6, tAi + 0.45))});
  pop($("b-quan"), ${r2(Math.max(2.2, tV - 0.1))}, 0.8);
  talk("quan-talk", "quan-mouth", [[${r2(tV)}, ${r2(tV + 0.2)}], [${r2(tV + 0.3)}, ${r2(tV + 0.5)}], [${r2(tV + 0.6)}, ${r2(tV + 0.8)}]]);
  tl.to($("quan-head"), { rotation: 4, svgOrigin: "2250 760", duration: 0.35, ease: "sine.inOut", yoyo: true, repeat: 1 }, ${r2(tV + 0.1)});`;
  },
});

// 18 — 11:45: looking back: in a normal week, out of 10 developers… four rows of ten people light up with the
// narration (counts of people, not hours; Stack Overflow 2026, fact-053). Opens on a blink after chay-lai.
const ROWS = [["Viết code", 9, "viết", 1], ["Gỡ lỗi", 8, "gỡ", 1], ["Xem lại code", 7, "xem", 1], ["Trả lời đồng nghiệp, khách hàng", 6, "trả", 1]];
const person = (id) => `<svg id="${id}" width="62" height="74" viewBox="0 0 62 74" style="color:#3A5374;"><circle cx="31" cy="17" r="14" fill="currentColor"/><path d="M8 74 C 8 46 18 36 31 36 C 44 36 54 46 54 74 Z" fill="currentColor"/></svg>`;
office(N("nhin-lai"), {
  tod: "noon", cup: "coffee", menu: ["Trình soạn code", "11:45"], zoom0: { s: 1, x: 540, y: 640 }, tagOld: "prev", blinkIn: true, blinkOut: true,
  screen: (P) => ed(P, { lines: CODE0, dim: true }),
  css: `.$Psvrow{margin-top:20px;opacity:0.45;}
.$Psvrow > div:first-child{display:flex;justify-content:space-between;font-size:34px;font-weight:800;}
.$Psvrow > div:first-child span:last-child{color:#5FE0CF;font-variant-numeric:tabular-nums;}
.$Psvppl{display:flex;gap:26px;margin-top:8px;}`,
  overlay: (P) => `
  <div id="${P}sv" class="${P}card" style="top:300px;padding:28px 34px 26px;opacity:0;">
    <div style="font-size:40px;font-weight:800;line-height:1.2;">Một tuần bình thường, cứ 10 người thì…</div>
    ${ROWS.map(([t], i) => `<div id="${P}svr-${i}" class="${P}svrow"><div><span>${t}</span><span id="${P}svn-${i}">0/10</span></div>
      <div class="${P}svppl">${Array.from({ length: 10 }, (_, j) => person(`${P}pp-${i}-${j}`)).join("")}</div></div>`).join("")}
    <div style="margin-top:22px;font-size:24px;font-weight:600;line-height:1.4;color:${C.muted};">Khảo sát Stack Overflow 2026 ở 169 nước<br>Câu này có 24.714 người trả lời · tính số người, không phải số giờ</div>
  </div>`,
  script: (P, n, D) => {
    const tN = cue(n, "nhìn", { f: 0.05 });
    const tr = ROWS.map(([, , w, nth], i) => r2(Math.max(1.1 + i * 0.7, cue(n, w, { nth, f: [0.22, 0.6, 0.72, 0.84][i] }))));
    return `
  breathe(0, D);
  // push in to the right side of the screen, where the survey opens
  origin(760, 640, 0); zoom(1.06, ${r2(Math.max(0.15, tN))}, 1.2, "sine.inOut");
  fadeIn($("sv"), ${r2(Math.max(0.35, tN + 0.25))}, 0.45, 24);
  ${ROWS.map(([, k], i) => `tl.to($("svr-${i}"), { opacity: 1, duration: 0.3 }, ${tr[i]}); ${Array.from({ length: k }, (_, j) => `tl.to($("pp-${i}-${j}"), { color: "${C.teal}", duration: 0.12, ease: "none" }, ${r2(tr[i] + j * 0.05)});`).join(" ")} count($("svn-${i}"), 0, ${k}, ${tr[i]}, ${r2(tr[i] + (k - 1) * 0.05 + 0.12)}, function (x) { return Math.round(x) + "/10"; });`).join("\n  ")}`;
  },
});

// 19 — 14:00: code review; comments pile up to 8, then get ticked one by one; anh Quân leans in
office(N("trao-doi"), {
  tod: "afternoon", cup: "tea", menu: ["Xem lại code", "11:30"], zoom0: { s: 1.06, x: 420, y: 470 }, tagOld: "prev", blinkIn: true,
  screen: (P) => APPS.review(P),
  overlay: (P) => quanPeekSvg(P),
  script: (P, n, D) => {
    const tG = cue(n, "góp", { f: 0.45 }), tS = cue(n, "sửa", { f: 0.72 });
    const c0 = Math.max(0.8, tG - 0.2), c1 = Math.max(c0 + 1.0, tS - 0.2), k1 = Math.max(c1 + 1.4, D - 1.7);
    return `
  clock("14:00", 0.05);
  zoom(1, 0, 0.6);
  breathe(0, D);
  ${Array.from({ length: 8 }, (_, i) => `pop($("rc-${i}"), ${r2(c0 + i * (c1 - c0) / 8)}, 0.6); tl.set($("rvn"), { textContent: "${i + 1}" }, ${r2(c0 + i * (c1 - c0) / 8)});`).join("\n  ")}
  type(${r2(c1)}, ${r2(k1)});
  fadeIn($("rvdone"), ${r2(c1)}, 0.3);
  ${Array.from({ length: 8 }, (_, i) => `tl.to($("rcq-${i}"), { opacity: 0, duration: 0.1 }, ${r2(c1 + 0.1 + i * (k1 - c1) / 8)}); pop($("rck-${i}"), ${r2(c1 + 0.1 + i * (k1 - c1) / 8)}, 0.6); tl.set($("rvd"), { textContent: "${i + 1}" }, ${r2(c1 + 0.1 + i * (k1 - c1) / 8)});`).join("\n  ")}
  tl.fromTo($("peek"), { opacity: 1, x: 340 }, { x: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, ${r2(k1 + 0.15)});
  tl.fromTo($("peek-thumb"), { y: 30 }, { y: 0, duration: 0.3, ease: "back.out(1.6)" }, ${r2(k1 + 0.45)});`;
  },
});

// 20 — 15:00 meeting room: the task board on the wall screen, cards reordered, notes in the notebook
FR.push({
  n: N("hop-nhom"), css: (P) => officeCss(P) + roomCss(P) + PHASE_CSS,
  world: (P) => roomWorld(P, boardScreen(P)),
  hands: (P) => `<div style="position:absolute;inset:0;transform:translateY(120px);">${handsPOV(P)}</div>`, pov: true,
  overlay: (P) => `<div class="${P}scrim"></div>` + STRIP_HTML(P, 1) + SIM(P) + TAG(P, timeTag(OST(N("hop-nhom")))) + phaseOverlay(P, N("hop-nhom"))
    + `<div id="${P}mailbl" style="position:absolute;left:40px;top:1000px;padding:12px 20px;border-radius:18px;background:rgba(11,20,36,0.92);border:3px solid ${C.teal};font-size:28px;font-weight:700;line-height:1.3;opacity:0;"><b style="color:#5FE0CF;">Chị Mai · kiểm thử</b><br>tìm lỗi trước khi phát hành</div>`,
  script: (P, n, D) => {
    const tM = cue(n, "mai", { f: 0.25 }), tC = cue(n, "chốt", { f: 0.55 }), tT = cue(n, "tuần", { f: 0.85 });
    return `
  fadeIn($("tag"), 0.3);
  ${phaseJs(n)}
  zoom(1.05, 0, D, "sine.inOut"); origin(540, 700, 0);
  fadeIn($("mailbl"), ${r2(tM + 0.1)});
  tl.to($("seat-mai-head"), { rotation: -4, duration: 0.4, ease: "sine.inOut", yoyo: true, repeat: 1 }, ${r2(tM)});
  tl.set($("quan-armdown"), { opacity: 0 }, ${r2(tC - 0.3)}); tl.set($("quan-armup"), { opacity: 1 }, ${r2(tC - 0.3)});
  tl.fromTo($("quan-armup"), { y: 60 }, { y: 0, duration: 0.3, ease: "power2.out" }, ${r2(tC - 0.3)});
  tl.to($("kb-0"), { x: -306, y: 170, duration: 0.6, ease: "power2.inOut" }, ${r2(tC)});
  tl.to($("kb-2"), { x: 612, duration: 0.7, ease: "power2.inOut" }, ${r2(Math.max(tC + 0.7, tT))});
  tl.to($("kb-0"), { y: 0, duration: 0.4, ease: "power2.inOut" }, ${r2(Math.max(tC + 0.8, tT + 0.1))});
  tl.set($("pen"), { opacity: 1 }, 0);
  ${[0, 1, 2].map((i) => `tl.to($("nb-${i}"), { strokeDashoffset: 0, duration: 0.9, ease: "none" }, ${r2(0.6 + i * 1.5)});`).join(" ")}
  ${[0, 1, 2].map((i) => `tl.to($("hand-r"), { x: ${-40 + i * 30}, y: ${-120 + i * 60}, duration: 0.4, ease: "sine.inOut" }, ${r2(0.4 + i * 1.5)});`).join(" ")}
  ["tuan", "lan"].forEach(function (id, i) { tl.to($("seat-" + id + "-head"), { y: 8, duration: 0.18, repeat: 3, yoyo: true, ease: "sine.inOut" }, ${r2(tT + 0.4)} + i * 0.15); });`;
  },
});

// 28 — 17:00: the pull request is waiting; the official docs of a new tool; highlight a couple of lines
office(N("tu-hoc"), {
  tod: "afternoon", cup: "tea", menu: ["Tài liệu", "16:55"], zoom0: { s: 1, x: 540, y: 640 }, tagOld: "prev", blinkOut: true,
  screen: (P) => APPS.docs(P),
  overlay: (P) => FACT(P, "fact", "Học kỹ năng AI liên tục: <b style=\"color:#5FE0CF;\">55,6%</b> người làm IT<br>được hỏi thấy ngày càng cần", "ITviec 2025 · khảo sát về AI", 1030),
  script: (P, n, D) => {
    const tT = cue(n, "tài", { f: 0.3 }), tCN = cue(n, "công", { nth: 2, f: 0.6 });
    const h0 = r2(Math.max(1.35, tT + 0.2)), h1 = r2(Math.max(2.2, tCN));
    // the docs scroll 0 → -260 px (sine.inOut from 1.2 s): where a highlighted line sits on screen at time t
    const scrollAt = (t) => { const p = Math.min(1, Math.max(0, (t - 1.2) / (D - 1.2))); return -260 * (1 - Math.cos(Math.PI * p)) / 2; };
    const lineY = (top, t) => r2(SCR.y + 34 + 64 + top + 19 + scrollAt(t));
    return `
  tl.set($("tea-ice"), { opacity: 0 }, 0); tl.set($("tea-pale"), { opacity: 1 }, 0);
  clock("17:00", 0.05);
  breathe(0, D);
  tl.to($("docscroll"), { y: -260, duration: ${r2(D - 1.2)}, ease: "sine.inOut" }, 1.2);
  // the mouse drags across each line as it gets highlighted
  tl.set($("cur"), { x: 560, y: 700 }, 0); tl.to($("cur"), { opacity: 1, duration: 0.2 }, 0.95);
  curTo(${SCR.x + 36}, ${lineY(110, h0)}, 1.0, ${r2(h0 - 1.05)});
  tl.fromTo($("hl-0"), { opacity: 0.45, scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power1.out" }, ${h0});
  curTo(${SCR.x + 34 + 720}, ${lineY(110, h0 + 0.45)}, ${h0}, 0.45, "power1.out");
  curTo(${SCR.x + 36}, ${lineY(554, h1)}, ${r2(h0 + 0.55)}, ${r2(Math.max(0.3, h1 - h0 - 0.6))});
  tl.fromTo($("hl-1"), { opacity: 0.45, scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power1.out" }, ${h1});
  curTo(${SCR.x + 34 + 600}, ${lineY(554, h1 + 0.45)}, ${h1}, 0.45, "power1.out");
  fadeIn($("fact"), ${r2(tCN)});
  fadeOut($("cur"), ${r2(D - 0.6)}, 0.2);
  tl.to($("hand-r"), { x: 0, y: 0, duration: 0.35, ease: "sine.inOut" }, ${r2(D - 0.55)});`;
  },
});

// 29 — 17:30: notes for tomorrow, screen off; the law line; then the phone on the desk lights up: the cousin's question
office(N("cuoi-ngay"), {
  tod: "sunset", cup: "tea", menu: ["Ghi chú", "17:00"], zoom0: { s: 1, x: 540, y: 640 }, tagOld: "prev", blinkIn: true, blinkOut: true,
  tagHtml: `<b>17:30</b> · Tắt máy`,
  screen: (P) => APPS.notes(P),
  overlay: (P) => `
  <div id="${P}law" class="${P}card" style="top:420px;text-align:center;opacity:0;"><div style="font-size:30px;font-weight:700;color:${C.muted};">Theo luật · Bộ luật Lao động 2019</div><div style="font-size:52px;font-weight:800;line-height:1.2;margin-top:8px;">Giờ làm bình thường:<br>không quá <span style="color:#5FE0CF;">8 giờ/ngày</span></div></div>
  ${FACT(P, "ot", "Làm thêm: phải được người lao động đồng ý", "Bộ luật Lao động 2019", 770)}
  <div id="${P}ptoast" class="${P}toast" style="top:1010px;background:#12233A;border-color:${C.teal};opacity:0;"><i>E</i><div><b>Em họ · tin nhắn mới</b><span style="color:${C.text};font-size:36px;">Làm lập trình viên khó không ạ?</span></div></div>`,
  script: (P, n, D) => {
    const tTat = cue(n, "tắt", { f: 0.15 }), tL = cue(n, "luật,", { f: 0.3 }), tLT = cue(n, "làm", { nth: 2, f: 0.75 }), tE = r2(Math.max(voiceEnd(n) + 0.1, D - 1.3));
    return `
  tl.set($("tea-ice"), { opacity: 0 }, 0); tl.set($("tea-pale"), { opacity: 1 }, 0);
  clock("17:30", 0.05);
  type(0.2, ${r2(Math.max(0.9, tTat))});
  ${[0, 1, 2].map((i) => `tl.to("#${P}scr-${i} path", { strokeDashoffset: 0, duration: 0.35, ease: "none" }, ${r2(0.25 + i * 0.3)});`).join(" ")}
  tl.to($("off"), { opacity: 0.92, duration: 0.4, ease: "power2.in" }, ${r2(Math.max(1.2, tTat + 0.2))});
  fadeOut($("tag"), ${r2(tL - 0.2)}, 0.25);
  pop($("law"), ${r2(tL)}, 0.9);
  fadeIn($("ot"), ${r2(Math.max(tL + 1.5, tLT))});
  fadeOut($("law"), ${r2(tE - 0.2)}, 0.3); fadeOut($("ot"), ${r2(tE - 0.2)}, 0.3);
  tl.to($("dphone-glow"), { opacity: 0.9, duration: 0.25 }, ${r2(tE)});
  tl.to($("dphone-glow"), { opacity: 0.6, duration: 0.3, yoyo: true, repeat: 3 }, ${r2(tE + 0.25)});
  pop($("ptoast"), ${r2(tE + 0.1)}, 0.85);
  shake(${r2(tE + 0.1)}, 5, 3);
  zoom(1.06, ${r2(tE)}, 1.2, "sine.inOut"); origin(300, 1150, 0);
  // the left hand reaches for the phone (eyes close on the way: the evening skips ahead)
  tl.to($("hand-l"), { x: -110, y: -250, rotation: -16, svgOrigin: "340 1610", duration: 0.5, ease: "power2.inOut" }, ${r2(Math.min(D - 0.75, tE + 0.45))});`;
  },
});

// sound cues for these scenes (tools/sfx-plan.mjs): A(scene, cue, offset s, volume), same cue formulas as the frames above
export const sfx = (A, c, D, ve) => {
  A("sang", "chair-swivel", 0.1, 0.5); A("sang", "timer-bed", 0.9, 1);
  const tN = c("nhin-lai", "nhìn", { f: 0.05 });
  A("nhin-lai", "whoosh", Math.max(0.15, tN), 0.3);
  ROWS.forEach(([, , w, nth], i) => A("nhin-lai", "soft-pop", Math.max(1.1 + i * 0.7, c("nhin-lai", w, { nth, f: [0.22, 0.6, 0.72, 0.84][i] })), 0.3));
  const tG = c("trao-doi", "góp", { f: 0.45 }), tSu = c("trao-doi", "sửa", { f: 0.72 });
  const c0 = Math.max(0.8, tG - 0.2), c1 = Math.max(c0 + 1.0, tSu - 0.2), k1 = Math.max(c1 + 1.4, D("trao-doi") - 1.7);
  A("trao-doi", "notification", c0, 0.3);
  for (let i = 0; i < 8; i += 2) A("trao-doi", "tap", c1 + 0.1 + i * (k1 - c1) / 8, 0.3);
  A("trao-doi", "comedic-spring", k1 + 0.4, 0.35);
  const tC = c("hop-nhom", "chốt", { f: 0.55 });
  A("hop-nhom", "tap", tC + 0.5, 0.35); A("hop-nhom", "tap", Math.max(tC + 1.3, c("hop-nhom", "tuần", { f: 0.85 }) + 0.6), 0.35);
  A("tu-hoc", "scroll-ticks", 1.2, 0.2);
  const tLuat = c("cuoi-ngay", "luật,", { f: 0.3 }), tE = r2(Math.max(ve("cuoi-ngay") + 0.1, D("cuoi-ngay") - 1.3));
  A("cuoi-ngay", "typing", 0.2, 0.25); A("cuoi-ngay", "soft-pop", tLuat, 0.35); A("cuoi-ngay", "phone-buzz", tE, 0.55);
};
