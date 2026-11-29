// Part 1 · opening and commute: hook, ban-do, di-lam, vao-may.
// The hook is a social post on our monitor ("Nghe nói: làm IT lương 100.000.000 đ/tháng?"); the camera
// creeps in, a "Thật / Đùa" poll appears and our cursor can't decide. The map answers "in part 3": its
// sticky note pops first with a "100 triệu?" sticker that docks onto part 3 of the corner strip.
// Then a big clock pops in at 7:30 and shrinks into the corner time tag as the screen splits in two:
// the motorbike ride to the office (left) and getting up at home (right). At 8:20 both halves switch a
// computer on; a card says where people work depends on the company; then the divider slides right and
// the office fills the frame (8:25), ready for vong-doi.

import { C, N, SB, SIM, STRIP_HTML, TAG, TAG_Y, cue, esc, r2, stripSlot, timeTag, voiceEnd } from "./common.mjs";
import { CODE0, OST, FR, ed, office } from "./frames-core.mjs";
import { officeCss, officeJs, officeWorld } from "./office.mjs";
import { handsPOV } from "./pov.mjs";
import { HALF, LID, VP, bikeHalf, deskHelmet, homeDesk, homeHalf, povArm } from "./commute.mjs";

// ── the big clock (di-lam's opening; screen space) ────────────────────────────
const hm = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
const M = { start: 8 * 60 + 20, wake: 7 * 60 + 30 };
const BC_TOP = 300;
const BC_CSS = `.$Pbc{position:absolute;left:0;right:0;margin:0 auto;width:fit-content;top:${BC_TOP}px;display:flex;align-items:center;gap:22px;padding:16px 40px 16px 28px;border-radius:34px;background:rgba(7,13,23,0.95);border:5px solid ${C.warn};box-shadow:0 24px 50px rgba(0,0,0,0.5);}
.$Pbc span{display:inline-block;width:490px;text-align:center;color:${C.warn};font-size:172px;font-weight:800;line-height:1.05;font-variant-numeric:tabular-nums;}`;
const bigClock = (P, m) => `<div id="${P}bc" class="${P}bc"><svg width="128" height="128" viewBox="-64 -64 128 128">
  <circle r="54" fill="none" stroke="${C.warn}" stroke-width="9"/>${[0, 90, 180, 270].map((a) => `<path d="M0 -44 V-36" stroke="${C.warn}" stroke-width="6" stroke-linecap="round" transform="rotate(${a})"/>`).join("")}
  <path id="${P}bch" d="M0 0 V-26" stroke="${C.warn}" stroke-width="9" stroke-linecap="round" transform="rotate(${(m * 0.5) % 360})"/>
  <path id="${P}bcm" d="M0 0 V-40" stroke="${C.text}" stroke-width="6" stroke-linecap="round" transform="rotate(${(m * 6) % 360})"/>
  <circle r="7" fill="${C.warn}"/></svg><span id="${P}bct">${hm(m)}</span></div>`;
const clockAt = (m) => `gsap.set($("bcm"), { rotation: ${m * 6}, svgOrigin: "0 0" }); gsap.set($("bch"), { rotation: ${m * 0.5}, svgOrigin: "0 0" });`;

// ── the hook's social post (an app on our monitor; world coordinates) ──────────
// a generic post: no logo, no real name (a grey bar stands in for the name); teal / off-white on navy
const POST = { x: 108, y: 318 };                          // post card's top-left in the world (inside the screen)
const BTN = [{ x: 336, y: 848 }, { x: 744, y: 848 }];     // centres of "Thật" / "Đùa" (world)
const MID = { x: 540, y: 842 };
const Z = { x: 540, y: 620, s1: 1.08 };                   // the slow push-in: scale 1 → 1.08 about the post
const POST_CSS = `.$Ppostc{position:absolute;left:40px;top:26px;width:864px;height:638px;border-radius:26px;background:#12233A;border:2px solid rgba(245,239,228,0.12);}
.$Ppbtn{position:absolute;top:478px;width:360px;height:100px;border-radius:50px;border:4px solid ${C.teal};background:#16263D;color:${C.text};font-size:46px;font-weight:800;display:flex;align-items:center;justify-content:center;}`;
const postApp = (P, pollShown) => `
<div id="${P}app-post" class="${P}app" style="background:#0B1424;">
  <div class="${P}postc">
    <svg width="64" height="64" viewBox="0 0 64 64" style="position:absolute;left:36px;top:28px;"><circle cx="32" cy="32" r="32" fill="#2E6A6A"/><circle cx="32" cy="25" r="11" fill="${C.text}"/><path d="M12 56 C 14 42 22 38 32 38 C 42 38 50 42 52 56 Z" fill="${C.text}"/></svg>
    <div style="position:absolute;left:116px;top:36px;width:210px;height:20px;border-radius:10px;background:rgba(245,239,228,0.28);"></div>
    <div style="position:absolute;left:116px;top:66px;font-size:22px;font-weight:600;color:${C.light};">2 giờ trước</div>
    <div style="position:absolute;left:40px;top:128px;font-size:46px;font-weight:700;color:${C.text};">Nghe nói: làm IT lương</div>
    <div style="position:absolute;left:36px;top:192px;font-size:104px;font-weight:800;line-height:1.08;color:${C.text};white-space:nowrap;font-variant-numeric:tabular-nums;">100.000.000 đ</div>
    <div style="position:absolute;left:36px;top:316px;font-size:92px;font-weight:800;line-height:1.08;color:#5FE0CF;white-space:nowrap;">/tháng?</div>
    <div id="${P}pb-0" class="${P}pbtn" style="left:48px;opacity:${pollShown ? 1 : 0};">Thật</div>
    <div id="${P}pb-1" class="${P}pbtn" style="left:456px;opacity:${pollShown ? 1 : 0};">Đùa</div>
    <svg width="300" height="40" viewBox="0 0 300 40" style="position:absolute;left:40px;top:594px;" fill="none" stroke="${C.light}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 34 C 4 22 2 12 8 7 C 13 3 19 5 20 11 C 21 5 27 3 32 7 C 38 12 36 22 20 34 Z"/>
      <path d="M90 8 h30 a6 6 0 0 1 6 6 v12 a6 6 0 0 1 -6 6 h-18 l-8 7 v-7 h-4 a6 6 0 0 1 -6 -6 v-12 a6 6 0 0 1 6 -6 z"/>
      <path d="M172 22 L200 8 L200 16 C 212 16 220 24 220 34 C 214 28 208 27 200 27 L200 35 Z"/></svg>
  </div>
</div>`;
// where a world point is on screen while the camera is pushed in by s (about Z)
const onScreen = (p, s) => ({ x: Z.x + (p.x - Z.x) * s, y: Z.y + (p.y - Z.y) * s });
const sHook = (t, D) => 1 + (Z.s1 - 1) * Math.min(1, Math.max(0, t / D));
// the cursor's hesitation, in hook time: in from below → "Thật" → "Đùa" → back between the two.
// The path carries on into ban-do (which starts at hook time = the hook's duration).
const curKeys = (tIn, Dh) => {
  const at = (p, t) => { const q = onScreen(p, sHook(t, Dh)); return { x: r2(q.x + 6), y: r2(q.y + 12) }; };
  const b0 = at(BTN[0], tIn + 0.4), b1 = at(BTN[1], tIn + 1.05);
  return [[tIn, { x: 800, y: 1260 }], [tIn + 0.4, b0], [tIn + 0.7, b0], [tIn + 1.05, b1], [tIn + 1.3, b1], [r2(tIn + 1.6), at(MID, tIn + 1.6)]];
};
const HOVER = (tIn) => [[0, tIn + 0.32, tIn + 0.78], [1, tIn + 0.98, tIn + 1.38]];   // [button, from, to]
const ease2 = (p) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2);              // GSAP power2.inOut
const curAt = (keys, t) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i + 1 < keys.length; i++) {
    const [a, A] = keys[i], [b, B] = keys[i + 1];
    if (t <= b) { const e = ease2((t - a) / (b - a)); return { x: r2(A.x + (B.x - A.x) * e), y: r2(A.y + (B.y - A.y) * e) }; }
  }
  return keys[keys.length - 1][1];
};
// GSAP for the cursor and the hover state from hook time `off` on (frame time = hook time − off)
const cursorJs = (keys, hover, off) => {
  const tIn = keys[0][0], p0 = curAt(keys, Math.max(off, tIn));
  let s = `tl.set($("cur"), { x: ${p0.x}, y: ${p0.y} }, 0);`;
  s += off < tIn ? ` fadeIn($("cur"), ${r2(tIn - off)}, 0.2, 0);` : ` gsap.set($("cur"), { opacity: 1 }); gsap.set($("hand-r"), { x: ${r2((p0.x - 700) * 0.06)}, y: ${r2((p0.y - 700) * 0.03)} });`;
  for (let i = 0; i + 1 < keys.length; i++) {
    const [a, A] = keys[i], [b, B] = keys[i + 1];
    if (b <= off || (A.x === B.x && A.y === B.y)) continue;
    const st = Math.max(a, off);
    s += `\n  curTo(${B.x}, ${B.y}, ${r2(st - off)}, ${r2(b - st)}${a < off ? `, "power2.out"` : ""});`;
  }
  for (const [k, a, b] of hover) {
    const on = `{ backgroundColor: "#1E4A4A", borderColor: "#5FE0CF", duration: 0.12 }`, offc = `{ backgroundColor: "#16263D", borderColor: "${C.teal}", duration: 0.12 }`;
    if (b <= off) continue;
    if (a <= off) s += `\n  gsap.set($("pb-${k}"), { backgroundColor: "#1E4A4A", borderColor: "#5FE0CF" });`;
    else s += `\n  tl.to($("pb-${k}"), ${on}, ${r2(a - off)});`;
    s += `\n  tl.to($("pb-${k}"), ${offc}, ${r2(b - off)});`;
  }
  return s;
};
const hookTimes = (n, D) => {
  const tPoll = r2(Math.min(D - 0.35, Math.max(0.9, cue(n, "thật", { f: 0.7 }))));
  return { tPoll, tIn: r2(tPoll + 0.35) };
};

// 1 — hook: the post is up from frame 0; the camera creeps in; on "thật" the poll pops once; the cursor hesitates
office(N("hook"), {
  tod: "morning", cup: "coffee", menu: ["Mạng xã hội", ""], strip: false, sim: false, tag: false, zoom0: { s: 1, x: Z.x, y: Z.y },
  screen: (P) => ed(P, { lines: CODE0, dim: true }) + postApp(P, false),
  css: POST_CSS,
  overlay: (P) => TAG(P, esc(OST(N("hook"))), { show: true }),
  script: (P, n, D) => {
    const { tPoll, tIn } = hookTimes(n, D);
    return `
  // the push-in is the only motion until the poll: keep the coffee's steam still
  tl.getTweensOf([$("steam-0"), $("steam-1"), $("steam-2")]).forEach(function (t) { t.kill(); });
  zoom(${Z.s1}, 0, D, "none");
  tl.fromTo([$("pb-0"), $("pb-1")], { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out" }, ${tPoll});
  ${cursorJs(curKeys(tIn, D), HOVER(tIn), 0)}`;
  },
});

// 2 — map: the post shrinks away and the camera eases back; note 3 pops first on "phần ba" with a
// "100 triệu?" sticker, then notes 1, 2, 4 as they are named; on "lương từng bậc" note 3 only glows.
// At the end the notes dock in the corner strip and the sticker flies onto part 3's badge (#…sn100).
const NOTES = [
  { x: 24, y: 430, r: -4, t: "1 · Một ngày" },
  { x: 756, y: 430, r: 3, t: "2 · Khó khăn,<br>thuận lợi" },
  { x: 24, y: 690, r: 3, t: "3 · Lương<br>từng bậc" },
  { x: 756, y: 690, r: -3, t: "4 · Học gì" },
];
const Q100 = { x: 196, y: 668, w: 200, h: 46 };            // the sticker on note 3
const BADGE = { x: stripSlot(3).x + 96 + 14 - 51, y: 112 - 20 + 18 };   // centre of #…sn100 (right:-14px, top:-20px on slot 3)
const banDoTimes = (n, D) => {
  const p3 = r2(Math.max(0.55, cue(n, "ba", { f: 0.22 })));
  const p1 = r2(Math.max(p3 + 0.45, cue(n, "một", { f: 0.39 })));
  const p2 = r2(Math.max(p1 + 0.35, cue(n, "khó", { f: 0.57 })));
  const glow = r2(Math.max(p2 + 0.3, cue(n, "lương", { f: 0.74 })));
  const p4 = r2(Math.min(D - 1.3, Math.max(p2 + 0.35, glow + 0.3, cue(n, "học", { f: 0.91 }))));
  return { p: [p1, p2, p3, p4], glow, tDock: r2(Math.min(D - 0.78, Math.max(p4 + 0.5, D - 1.0))) };
};
office(N("ban-do"), {
  tod: "morning", cup: "coffee", menu: ["Mạng xã hội", ""], strip: true, stripShown: false, sim: false, zoom0: { s: Z.s1, x: Z.x, y: Z.y },
  tagOld: "prev",
  screen: (P) => ed(P, { lines: CODE0, dim: true }) + postApp(P, true),
  css: POST_CSS + `.$Pnote{position:absolute;width:300px;height:150px;border-radius:10px;background:${C.warn};color:${C.ink};font-size:35px;font-weight:800;line-height:1.15;display:flex;align-items:center;padding:0 22px;box-shadow:0 14px 26px rgba(0,0,0,0.4);}
.$Pq100{position:absolute;width:${Q100.w}px;height:${Q100.h}px;border-radius:100px;background:${C.navySoft};border:3px solid ${C.teal};color:${C.text};font-size:28px;font-weight:800;display:flex;align-items:center;justify-content:center;white-space:nowrap;box-shadow:0 10px 20px rgba(0,0,0,0.4);}`,
  overlay: (P) => NOTES.map((t, i) => `<div id="${P}note-${i}" class="${P}note" style="left:${t.x}px;top:${t.y}px;opacity:0;">${t.t}</div>`).join("")
    + `<div id="${P}q100" class="${P}q100" style="left:${Q100.x}px;top:${Q100.y}px;opacity:0;">100 triệu?</div>`,
  script: (P, n, D) => {
    const Dh = SB.scenes[N("hook") - 1].duration;
    const { tIn } = hookTimes(N("hook"), Dh);
    const { p, glow, tDock } = banDoTimes(n, D);
    return `
  tl.getTweensOf([$("steam-0"), $("steam-1"), $("steam-2")]).forEach(function (t) { t.kill(); });
  breathe(0.6, D);
  // the hook's cursor finishes its move, then leaves; the post shrinks away; the camera eases back
  ${cursorJs(curKeys(tIn, Dh), HOVER(tIn), Dh)}
  fadeOut($("cur"), 0.3, 0.2); tl.to($("hand-r"), { x: 0, y: 0, duration: 0.35, ease: "sine.inOut" }, 0.35);
  tl.to($("app-post"), { scale: 0.15, opacity: 0, transformOrigin: "50% 45%", duration: 0.45, ease: "power2.in" }, 0.15);
  tl.set($("appname"), { textContent: "Trình soạn code" }, 0.6);
  zoom(1, 0.3, 1.2, "sine.inOut");
  fadeOut($("tag"), ${r2(p[0] - 0.1)}, 0.25);
  ${NOTES.map((t, i) => `gsap.set($("note-${i}"), { rotation: ${t.r} }); pop($("note-${i}"), ${p[i]}, 0.5);`).join("\n  ")}
  gsap.set($("q100"), { rotation: -6 }); pop($("q100"), ${r2(p[2] + 0.18)}, 0.6);
  // "lương từng bậc": note 3 only glows (it popped already)
  tl.to($("note-2"), { boxShadow: "0 0 0 12px rgba(20,184,166,0.6), 0 14px 26px rgba(0,0,0,0.4)", duration: 0.25, yoyo: true, repeat: 1, ease: "sine.inOut" }, ${glow});
  ${NOTES.map((t, i) => { const s = stripSlot(i + 1); return `tl.to($("note-${i}"), { x: ${r2(s.x - (t.x + 150))}, y: ${r2(s.y - (t.y + 75))}, scale: 0.42, rotation: 0, opacity: 0, duration: 0.45, ease: "power2.inOut" }, ${r2(tDock + i * 0.04)});`; }).join("\n  ")}
  // the sticker lands on part 3's badge as the strip appears
  tl.to($("q100"), { x: ${r2(BADGE.x - (Q100.x + Q100.w / 2))}, y: ${r2(BADGE.y - (Q100.y + Q100.h / 2))}, scale: 0.52, rotation: 0, duration: 0.45, ease: "power2.inOut" }, ${r2(tDock + 0.08)});
  tl.set($("q100"), { opacity: 0 }, ${r2(tDock + 0.53)});
  tl.to($("strip"), { opacity: 1, duration: 0.25 }, ${r2(tDock + 0.2)});
  tl.fromTo($("sn100"), { scale: 1.3 }, { scale: 1, duration: 0.3, ease: "back.out(1.6)", immediateRender: false }, ${r2(tDock + 0.53)});
  lightPart(1, ${r2(tDock + 0.3)});`;
  },
});

// ── the split screen (di-lam, vao-may) ───────────────────────────────────────
const SPLIT_CSS = `.$Phalf{position:absolute;top:0;width:${HALF}px;height:1920px;overflow:hidden;z-index:10;}
.$Pdim{position:absolute;inset:0;background:#04080F;opacity:0;}
.$Plbl{position:absolute;top:372px;left:0;right:0;margin:0 auto;width:fit-content;padding:10px 26px;border-radius:24px;background:rgba(11,20,36,0.9);border:3px solid ${C.teal};font-size:32px;font-weight:800;white-space:nowrap;text-align:center;line-height:1.15;color:${C.text};}
.$Plbl small{display:block;font-size:24px;font-weight:600;color:${C.muted};}
.$Pseam{position:absolute;z-index:11;left:${HALF - 3}px;top:0;width:6px;height:1920px;background:${C.text};box-shadow:0 0 18px rgba(0,0,0,0.55);}`;
const LBL_L = `<div class="$Plbl">Lên văn phòng</div>`;
const LBL_R = `<div class="$Plbl">Làm ở nhà<small>(nếu công ty cho)</small></div>`;
const lbl = (P, html, id) => html.replace('class="$Plbl"', `id="${P}${id}" class="${P}lbl"`);

// 3 — 7:30: a big clock pops in at 7:30 and shrinks into the time tag while the screen splits.
// Left: at a red light on the motorbike (countdown, then green, we roll on); right: the alarm by the
// bed is switched off, then the phin drips into the glass. The half being talked about is lit.
FR.push({
  n: N("di-lam"),
  css: (P) => (officeCss(P) + BC_CSS + SPLIT_CSS).replaceAll("$P", P),
  world: (P) => officeWorld(P, { tod: "morning", cup: "coffee", screen: ed(P, { lines: CODE0, dim: true }), menu: ["Trình soạn code", ""] }) + `
  <div id="${P}spL" class="${P}half" style="left:0;clip-path:inset(0% 0% 0% 100%);">${bikeHalf(P)}${lbl(P, LBL_L, "lblL")}<div id="${P}bkdim" class="${P}dim"></div></div>
  <div id="${P}spR" class="${P}half" style="left:${HALF}px;clip-path:inset(0% 100% 0% 0%);">${homeHalf(P)}${lbl(P, LBL_R, "lblR")}<div id="${P}hmdim" class="${P}dim"></div></div>
  <div id="${P}seam" class="${P}seam" style="transform:scaleY(0);"></div>`,
  hands: (P) => handsPOV(P), pov: true, zoom0: { s: 1, x: 540, y: 640 },
  overlay: (P) => `<div class="${P}scrim"></div>` + STRIP_HTML(P, 1) + SIM(P, false) + TAG(P, timeTag(OST(N("di-lam")))) + bigClock(P, M.wake),
  script: (P, n, D) => {
    const tOpen = 0.5;
    const tVP = r2(Math.max(1.0, cue(n, "hôm", { f: 0.11 })));
    const tGreen = r2(Math.max(tVP + 1.3, cue(n, "chạy", { f: 0.32 })));
    const tHome = r2(Math.max(tGreen + 0.9, cue(n, "hôm", { nth: 2, f: 0.5 })));
    const tOff = r2(Math.min(D - 1.4, Math.max(tHome + 0.7, cue(n, "dậy", { f: 0.82 }) - 0.2)));
    const tPan = r2(Math.min(D - 0.9, Math.max(tOff + 0.55, cue(n, "pha", { f: 0.86 }) - 0.45)));
    const ticks = [0, 1, 2].map((k) => r2(tOpen + (tGreen - tOpen) * k / 3));
    // the alarm phone shakes in short bursts until it is switched off
    let ring = "";
    for (let t = tOpen; t + 0.55 < tOff; t += 0.55) ring += `tl.to($("al-ph"), { rotation: 3, svgOrigin: "195 1176", duration: 0.05, yoyo: true, repeat: 5, ease: "sine.inOut" }, ${r2(t)}); tl.fromTo([$("al-w0"), $("al-w1")], { opacity: 1 }, { opacity: 0.25, duration: 0.25, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, ${r2(t)});\n  `;
    let drips = "";
    for (let t = tPan + 0.35, k = 0; t < D - 0.3; t += 0.36, k++) drips += `tl.fromTo($("drop-${k % 3}"), { y: 0, opacity: 1 }, { y: 100, duration: 0.3, ease: "power1.in", immediateRender: false }, ${r2(t)}); tl.set($("drop-${k % 3}"), { opacity: 0 }, ${r2(t + 0.3)});\n  `;
    const mv = r2(D - tGreen - 0.2);
    return `
  tl.getTweensOf([$("steam-0"), $("steam-1"), $("steam-2")]).forEach(function (t) { t.kill(); });
  ${clockAt(M.wake)}
  gsap.set($("hm-hand"), { x: 470, y: 2150, rotation: -24, transformOrigin: "0px 0px" });
  gsap.set($("cf-lvl"), { scaleY: 0.35, svgOrigin: "660 1172" });
  gsap.set($("bk-needle"), { rotation: -120, svgOrigin: "270 1540" });
  // 0–0.2 s: the big clock pops in at 7:30, then flies into the time tag by ~0.5 s
  tl.fromTo($("bc"), { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0);
  tl.to($("bc"), { y: ${TAG_Y + 35 - (BC_TOP + 104)}, scale: 0.26, opacity: 0, duration: 0.3, ease: "power2.in" }, 0.22);
  fadeIn($("tag"), 0.38, 0.25, -6);
  // the split opens from the seam
  tl.to($("fg"), { opacity: 0, duration: 0.25, ease: "power1.in" }, ${tOpen});
  tl.to($("seam"), { scaleY: 1, duration: 0.3, ease: "power3.out" }, ${tOpen - 0.08});
  tl.to($("spL"), { clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: "power3.out" }, ${tOpen});
  tl.to($("spR"), { clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: "power3.out" }, ${tOpen});
  fadeIn($("sim"), ${tOpen + 0.45}, 0.3, 0);
  gsap.set([$("lblL"), $("lblR")], { opacity: 0 }); fadeIn($("lblL"), 0.9, 0.3, 8); fadeIn($("lblR"), 0.9, 0.3, 8);
  // which half the narration is on
  tl.to($("hmdim"), { opacity: 0.5, duration: 0.3 }, ${tVP});
  tl.to($("hmdim"), { opacity: 0, duration: 0.3 }, ${tHome}); tl.to($("bkdim"), { opacity: 0.5, duration: 0.3 }, ${tHome});
  // left: red countdown 3 → 1, then green and we roll on (the street grows around the vanishing point)
  ${ticks.map((t, k) => `tl.set($("lt-n"), { textContent: "${3 - k}" }, ${t});`).join(" ")}
  tl.set([$("lt-r"), $("lt-rg")], { opacity: 0 }, ${tGreen}); tl.set($("lt-g"), { opacity: 1 }, ${tGreen}); tl.set($("lt-gg"), { opacity: 0.22 }, ${tGreen});
  tl.set($("lt-n"), { textContent: "25", fill: "#9BE3C3" }, ${tGreen});
  tl.to($("bk-others"), { scale: 0.7, svgOrigin: "${VP.x} ${VP.y}", duration: ${mv}, ease: "power1.in" }, ${r2(tGreen + 0.1)});
  tl.to($("bk-street"), { scale: 1.42, svgOrigin: "${VP.x} ${VP.y}", duration: ${mv}, ease: "power1.in" }, ${r2(tGreen + 0.3)});
  tl.to($("bk-needle"), { rotation: -60, svgOrigin: "270 1540", duration: ${mv}, ease: "power1.in" }, ${r2(tGreen + 0.3)});
  tl.to($("bk-fg"), { y: 2, duration: 0.07, yoyo: true, repeat: ${Math.max(1, Math.floor(mv / 0.07) - 1)}, ease: "none" }, ${r2(tGreen + 0.3)});
  // right: the alarm rings; our hand switches it off; then the table, the phin drips
  ${ring}
  tl.to($("hm-hand"), { x: 271, y: 1266, duration: 0.42, ease: "power3.out" }, ${r2(tOff - 0.42)});
  tl.to($("hm-hand"), { y: 1274, duration: 0.08, yoyo: true, repeat: 1, ease: "power1.inOut" }, ${tOff});
  tl.fromTo($("al-ring"), { opacity: 1, scale: 1, transformOrigin: "50% 50%" }, { opacity: 0, scale: 1.8, duration: 0.35, ease: "power2.out", immediateRender: false }, ${tOff});
  tl.set([$("al-w0"), $("al-w1"), $("al-glow")], { opacity: 0 }, ${r2(tOff + 0.05)}); tl.set($("al-btn"), { fill: "#5C6B82" }, ${r2(tOff + 0.05)});
  tl.to($("hm-hand"), { x: 470, y: 2150, duration: 0.4, ease: "power2.in" }, ${r2(tOff + 0.3)});
  tl.to($("hm-in"), { x: ${-HALF}, duration: 0.6, ease: "sine.inOut" }, ${tPan});
  tl.to($("cf-lvl"), { scaleY: 0.75, svgOrigin: "660 1172", duration: ${r2(D - tPan)}, ease: "none" }, ${tPan});
  ${drips}`;
  },
});

// 4 — 8:20: both halves switch a computer on at "ngồi vào máy" (left: the office monitor, helmet on the
// desk; right: the laptop beside the coffee); the card about where people work stays up until the
// narration ends; then the divider slides right and the office fills the frame, the time tag runs to 8:25.
const PWR = { x: 700, y: 991 };          // power button on the monitor's bottom bezel (world)
const CAM0 = 270;                          // the office is framed on its middle in the left half
const DESK_LID = { hx: LID.x + LID.w / 2 + 26, top: (s) => LID.y - LID.h * s };
FR.push({
  n: N("vao-may"),
  css: (P) => (officeCss(P) + SPLIT_CSS + `.$Pwcard{position:absolute;left:66px;right:66px;top:640px;padding:30px 36px 28px;border-radius:28px;background:#0B1424;border:4px solid ${C.teal};box-shadow:0 30px 60px rgba(0,0,0,0.55);text-align:center;}
.$Pwcard .$Pwi{display:flex;justify-content:center;align-items:center;gap:26px;margin-bottom:18px;}
.$Pwt{font-size:46px;font-weight:800;line-height:1.2;}
.$Pws{margin-top:16px;font-size:31px;font-weight:600;line-height:1.35;color:${C.text};}
.$Pwsrc{margin-top:14px;font-size:25px;font-weight:600;color:${C.muted};}`).replaceAll("$P", P),
  world: (P) => officeWorld(P, {
    tod: "morning", cup: "coffee", screen: ed(P, { lines: CODE0, dim: true }), menu: ["Trình soạn code", hm(M.start)],
    extra: deskHelmet(P, 296, 1226) + `<svg width="40" height="40" viewBox="-20 -20 40 40" style="position:absolute;left:${PWR.x - 20}px;top:${PWR.y - 20}px;overflow:visible;"><circle id="${P}pwr-glow" r="18" fill="${C.teal}" opacity="0"/><circle id="${P}pwr" r="9" fill="#3A5374" stroke="#5C6B82" stroke-width="2"/></svg>`,
  }) + `
  <div class="${P}half" style="left:0;"><div id="${P}lh" style="position:absolute;left:0;top:0;transform:translate(480px,2150px) rotate(-6deg);transform-origin:0 0;"><svg width="10" height="10" style="overflow:visible;position:absolute;left:0;top:0;">${povArm(P)}</svg></div>
    ${lbl(P, LBL_L, "lblL")}<div id="${P}ldim" class="${P}dim"></div></div>
  <div id="${P}spR" class="${P}half" style="left:${HALF}px;clip-path:inset(0% 0% 0% 0%);">${homeDesk(P)}${lbl(P, LBL_R, "lblR")}</div>
  <div id="${P}seam" class="${P}seam"></div>`,
  hands: (P) => handsPOV(P), pov: true, zoom0: { s: 1, x: 540, y: 640 },
  overlay: (P) => `<div class="${P}scrim"></div>` + STRIP_HTML(P, 1) + SIM(P, true)
    + TAG(P, timeTag(OST(N("di-lam"))), { id: "tagOld", show: true }) + TAG(P, `<b id="${P}tt">${hm(M.start)}</b> · ${esc(OST(N("vao-may")).replace(/^\d{1,2}:\d{2}\s*·\s*/, ""))}`)
    + `<div id="${P}wcard" class="${P}wcard" style="opacity:0;"><div class="${P}wi">${ICON_OFFICE}${ICON_SWAP}${ICON_HOME}</div>
      <div class="${P}wt">Văn phòng, ở nhà hay xen kẽ:<br><span style="color:#5FE0CF;">tuỳ công ty</span></div>
      <div class="${P}ws">Ở Việt Nam, nhiều công ty hơn trước yêu cầu làm toàn thời gian ở văn phòng</div>
      <div class="${P}wsrc">Nguồn: ITviec, 5/2025</div></div>`,
  script: (P, n, D) => {
    const tOn = r2(Math.max(1.8, cue(n, "máy", { f: 0.45 })));
    const tLid = r2(Math.max(0.75, tOn - 1.15));
    const tCard = r2(Math.max(tOn + 0.35, cue(n, "làm", { f: 0.52 })));
    // the card stays up through the whole narration; the slide and the 8:25 run play in the tail
    const tS = r2(Math.min(D - 1.25, Math.max(tCard + 1.6, voiceEnd(n) + 0.15)));
    const tHom = r2(tS - 0.1);
    const lidAt = (s) => r2(DESK_LID.top(s) + 181);    // wrist y with the fingertips on the lid's top edge
    return officeJs(CAM0, 1) + `
  fadeOut($("tagOld"), 0, 0.18); fadeIn($("tag"), 0.2);
  gsap.set($("off"), { opacity: 0.92 });
  gsap.set($("lh"), { x: 480, y: 2150, rotation: -6, transformOrigin: "0px 0px" });
  gsap.set($("hd-hand"), { x: ${DESK_LID.hx}, y: 2150, rotation: -8, transformOrigin: "0px 0px" });
  gsap.set($("lp-lid"), { scaleY: 0.05, svgOrigin: "${LID.x + LID.w / 2} ${LID.y}" });
  // the helmet has just been put down
  tl.fromTo($("helmet"), { y: -46 }, { y: 0, duration: 0.35, ease: "power2.out" }, 0.05);
  // right: the hand lifts the laptop lid; left: the hand reaches for the monitor's power button
  tl.to($("hd-hand"), { y: ${lidAt(0.05)}, duration: 0.45, ease: "power3.out" }, ${r2(tLid - 0.45)});
  tl.to($("lp-cover"), { opacity: 0, duration: 0.12 }, ${tLid});
  tl.to($("lp-lid"), { scaleY: 1, svgOrigin: "${LID.x + LID.w / 2} ${LID.y}", duration: ${r2(tOn - 0.2 - tLid)}, ease: "power2.inOut" }, ${tLid});
  tl.to($("hd-hand"), { y: ${lidAt(1)}, duration: ${r2(tOn - 0.2 - tLid)}, ease: "power2.inOut" }, ${tLid});
  tl.to($("lh"), { x: ${PWR.x - CAM0 + 20}, y: ${PWR.y + 190}, duration: 0.5, ease: "power3.out" }, ${r2(tOn - 0.62)});
  tl.to($("lh"), { y: ${PWR.y + 198}, duration: 0.07, yoyo: true, repeat: 1, ease: "power1.inOut" }, ${r2(tOn - 0.1)});
  // both machines come on together
  tl.to($("off"), { opacity: 0, duration: 0.35, ease: "power1.out" }, ${tOn});
  tl.set($("pwr"), { fill: "${C.teal}" }, ${tOn}); tl.fromTo($("pwr-glow"), { opacity: 0.8 }, { opacity: 0.35, duration: 0.5, immediateRender: false }, ${tOn});
  tl.to($("lp-on"), { opacity: 1, duration: 0.35, ease: "power1.out" }, ${tOn}); tl.to($("lp-glow"), { opacity: 1, duration: 0.35 }, ${tOn});
  tl.to($("lh"), { x: 480, y: 2150, duration: 0.45, ease: "power2.in" }, ${r2(tOn + 0.3)});
  tl.to($("hd-hand"), { y: 2150, duration: 0.45, ease: "power2.in" }, ${r2(tOn + 0.2)});
  // the card: where you work depends on the company
  tl.to([$("ldim"), $("hd-dim")], { opacity: 0.55, duration: 0.3 }, ${tCard});
  pop($("wcard"), ${r2(tCard + 0.1)}, 0.85);
  // "Hôm nay, mình lên văn phòng": the divider slides right, the office fills the frame
  fadeOut($("wcard"), ${tHom}, 0.25);
  tl.to([$("ldim"), $("hd-dim")], { opacity: 0, duration: 0.3 }, ${tHom});
  fadeOut($("lblL"), ${tHom}, 0.25); fadeOut($("lblR"), ${tHom}, 0.25);
  tl.to($("seam"), { x: ${HALF}, duration: 0.8, ease: "power2.inOut" }, ${tS});
  tl.to($("spR"), { clipPath: "inset(0% 0% 0% 100%)", duration: 0.8, ease: "power2.inOut" }, ${tS});
  tl.to($("pan"), { x: 0, duration: 0.8, ease: "power2.inOut" }, ${tS});
  tl.to($("wall"), { x: 0, duration: 0.8, ease: "power2.inOut" }, ${tS});
  tl.set($("seam"), { opacity: 0 }, ${r2(tS + 0.8)});
  // the power LED is part of this frame only (vong-doi has the plain monitor)
  tl.to([$("pwr"), $("pwr-glow")], { opacity: 0, duration: 0.4 }, ${r2(tS + 0.3)});
  tl.to($("helmet"), { y: 170, opacity: 0, duration: 0.45, ease: "power2.in" }, ${r2(tS + 0.1)});
  hands(0, ${r2(tS + 0.4)}, 0.5);
  ${[21, 22, 23, 24, 25].map((m, i) => `tl.set($("tt"), { textContent: "8:${m}" }, ${r2(tS + 0.2 + i * 0.2)});`).join(" ")}
  clock("8:25", ${r2(tS + 1.0)});
  breathe(${r2(tS + 1.0)}, D);`;
  },
});

const ICON_OFFICE = `<svg width="78" height="78" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2" fill="${C.teal}"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2" stroke="#0F1E33" stroke-width="2" stroke-linecap="round"/></svg>`;
const ICON_HOME = `<svg width="78" height="78" viewBox="0 0 24 24"><path d="M3 11 L12 3 L21 11 V21 H3 Z" fill="${C.warn}"/><rect x="10" y="14" width="4" height="7" fill="#0F1E33"/></svg>`;
const ICON_SWAP = `<svg width="64" height="64" viewBox="0 0 24 24"><path d="M4 8 H18 M14 4 L18 8 L14 12 M20 16 H6 M10 12 L6 16 L10 20" stroke="${C.text}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// sound cues for these four scenes (tools/sfx-plan.mjs): same cue formulas as the animation
export const sfx = (A, c, D, ve) => {
  // hook: one pop as the poll appears
  A("hook", "soft-pop", hookTimes(N("hook"), D("hook")).tPoll, 0.5);
  // ban-do: one pop per sticky note (note 3 first, on "phần ba")
  const bd = banDoTimes(N("ban-do"), D("ban-do"));
  [...bd.p].sort((x, y) => x - y).forEach((t) => A("ban-do", "soft-pop", t, 0.4));
  // di-lam: the alarm when the home half lights up, a tap when it is switched off
  const tVP = Math.max(1.0, c("di-lam", "hôm", { f: 0.11 }));
  const tGreen = Math.max(tVP + 1.3, c("di-lam", "chạy", { f: 0.32 }));
  const tHome = Math.max(tGreen + 0.9, c("di-lam", "hôm", { nth: 2, f: 0.5 }));
  const tOff = Math.min(D("di-lam") - 1.4, Math.max(tHome + 0.7, c("di-lam", "dậy", { f: 0.82 }) - 0.2));
  A("di-lam", "alarm", tHome, 0.3);
  A("di-lam", "tap", tOff, 0.35);
  // vao-may: the power button, a pop for the card, a whoosh as the divider slides
  const tOn = Math.max(1.8, c("vao-may", "máy", { f: 0.45 }));
  const tCard = Math.max(tOn + 0.35, c("vao-may", "làm", { f: 0.52 }));
  const tS = Math.min(D("vao-may") - 1.25, Math.max(tCard + 1.6, ve("vao-may") + 0.15));
  A("vao-may", "tap", tOn - 0.1, 0.4);
  A("vao-may", "soft-pop", tCard + 0.1, 0.35);
  A("vao-may", "whoosh", tS, 0.35);
};
