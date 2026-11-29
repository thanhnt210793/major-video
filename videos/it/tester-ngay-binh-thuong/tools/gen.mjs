#!/usr/bin/env node
// Generates the whole HyperFrames project for "it/tester-ngay-binh-thuong":
//   compositions/frames/NN-<id>.html, compositions/captions.html, index.html
// from content/<slug>/storyboard.json (scenes, narration, onScreenText) and
// audio_meta.json (voice word timings → reveal cues + captions; sfx[] → audio clips).
//
// One shared world (office wall + desks, parallax pan between "my" monitor and
// chị Mai's desk) built from the repo's shared assets/2d art; a phone layer for the
// phone scenes; a screen-space HUD (clock pill + on-screen text tag).
// Motion language = assets/style.json → motion (eases, 0.4 s unit, pop only on
// stickers/ticks/icons, never on numbers).
//
//   node tools/gen.mjs            (run from videos/it/tester-ngay-binh-thuong)

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const SB = JSON.parse(readFileSync(join(ROOT, "../../../content/it/tester-ngay-binh-thuong/storyboard.json"), "utf8"));
const META = existsSync(join(ROOT, "audio_meta.json")) ? JSON.parse(readFileSync(join(ROOT, "audio_meta.json"), "utf8")) : { voices: [], sfx: [] };
// Whisper word-timing fixes (see tools/timing-overrides.json)
const OVR = existsSync(join(ROOT, "tools/timing-overrides.json")) ? JSON.parse(readFileSync(join(ROOT, "tools/timing-overrides.json"), "utf8")) : {};
for (const v of META.voices) { const o = OVR[String(v.frame)]; if (o && o.length === v.words.length) v.words.forEach((w, i) => { w.start = o[i][0]; w.end = o[i][1]; }); }
const STYLE = JSON.parse(readFileSync(join(ROOT, "../../../assets/style.json"), "utf8"));
const W = 1080, H = 1920;
const PAL = STYLE.palette;
const C = { bg: PAL.navy, soft: PAL.navySoft, teal: PAL.teal, text: PAL.offWhite, warn: PAL.warning, err: PAL.error, ok: PAL.success,
  muted: "#B8C4D3", dim: "#8796A9", desk: "#22344F", deskEdge: "#2C4262", ink: "#0F1E33", paper: "#FBF6EC", sticky: "#F7B54A" };
const E = STYLE.motion.ease;

const norm = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const r2 = (n) => Math.round(n * 100) / 100;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// ── timing ────────────────────────────────────────────────────────────────────
// Frame n plays scenes[n-1]; its voice starts VO_OFF[id] s after the frame starts.
const VO_OFF = { hook: 0.05 };
const VO_DEFAULT = 0.04;
const TAIL = 0.08; // silence after the clip before the cut (clips carry ~0.1–0.19 s of their own tail) → cut gaps ≤ 0.3 s
// minimum scene lengths where the picture needs the time (guess = viewer pause; found = payoff hold)
const MIN = { guess: 3.8, standup: 4.5, found: 4.85, question: 4.1, takeaway: 5.9 };
const FRAMES = SB.scenes.map((s, i) => {
  const n = i + 1;
  const v = META.voices.find((x) => x.frame === n);
  const off = VO_OFF[s.id] ?? VO_DEFAULT;
  const D = r2(Math.max(MIN[s.id] ?? 0, v ? off + v.duration_s + TAIL : s.duration));
  return { n, id: `${String(n).padStart(2, "0")}-${s.id}`, scene: s, voice: v, off, D };
});
let acc = 0;
for (const f of FRAMES) { f.start = r2(acc); acc = r2(acc + f.D); }
const TOTAL = acc;

/** time (frame-relative, s) at which the nth spoken occurrence of `word` starts */
function cue(n, word, nth = 1, fallback = 0) {
  const f = FRAMES[n - 1];
  if (!f.voice) return fallback;
  let seen = 0;
  for (const w of f.voice.words) if (norm(w.text) === norm(word) && ++seen === nth) return r2(f.off + Math.max(0, w.start));
  return fallback;
}
const vEnd = (n) => { const f = FRAMES[n - 1]; return f.voice ? r2(f.off + f.voice.duration_s) : f.D; };

// ── shared art (repo assets/2d, copied to ./assets/2d) ──────────────────────────
const art = (rel) => readFileSync(join(ROOT, "assets/2d", rel), "utf8").replace(/<!--[\s\S]*?-->/g, "").trim();
const prefixIds = (svg, P) => svg.replace(/id="([^"]+)"/g, `id="${P}$1"`).replace(/url\(#([^)]+)\)/g, `url(#${P}$1)`);
const place = (svg, style) => svg.replace("<svg ", `<svg style="${style}" `);
const WALL = art("backgrounds/office-wall-wide.svg");
const DESK = art("backgrounds/office-desk-band.svg");
const MONITOR = art("devices/desktop-monitor.svg");
const KEYBOARD = art("devices/keyboard-mouse.svg");
const HANDS_KB = art("hands/pov-hands-keyboard.svg");
const PHONE = art("devices/smartphone.svg");
const HANDS_PH = art("hands/pov-hands-phone.svg");
// seated chị Mai: give the off-white sleeves and blouse a soft outline so her arms read
// (done at build time; the shared asset file is unchanged)
const MAI = art("characters/coworker-mai.svg")
  .replace('<path d="M1690 1180 C 1700 980 1760 900 1860 890 C 1960 900 2020 980 2030 1180 Z" fill="#F5EFE4"/>',
    '<path d="M1690 1180 C 1700 980 1760 900 1860 890 C 1960 900 2020 980 2030 1180 Z" fill="#F5EFE4" stroke="#AEB9C8" stroke-width="5"/>')
  .replace('<path d="M1712 1000', '<path d="M1712 1000 C 1690 1060 1690 1120 1720 1160 L1800 1164" stroke="#AEB9C8" stroke-width="62" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M1712 1000')
  .replace('<path d="M2008 1000', '<path d="M2008 1000 C 2034 1060 2040 1110 2030 1150 L2090 1150" stroke="#AEB9C8" stroke-width="62" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M2008 1000');
// Skin "backs" of the POV phone hands, drawn under the phone so the finger capsules of
// hands/pov-hands-phone.svg read as one hand wrapped round the phone edge (no floating fingers).
// chị Mai standing at the board (scenes 02, 14, 15): the head group is reused verbatim from
// characters/coworker-mai.svg; body, legs and arms drawn here in the same coordinate frame, so the
// asset's svgOrigins (head 1860 820) still apply. Placed 300 px right / 150 px up of the seated pose.
const MAI_HEAD = MAI.slice(MAI.indexOf('<g id="mai-head">'), MAI.indexOf('<path d="M1712 1000'));
const MAI_SK = "#D9A07A", MAI_SKD = "#BF845F";
const maiStand = (P) => prefixIds(`<svg width="1280" height="1920" viewBox="1220 0 1280 1920" style="position:absolute;left:1520px;top:-150px;">
  <path d="M1772 1160 L1948 1160 L1938 1590 L1876 1590 L1862 1270 L1846 1590 L1784 1590 Z" fill="#2C4262"/>
  <ellipse cx="1814" cy="1598" rx="42" ry="16" fill="#0A1424"/><ellipse cx="1908" cy="1598" rx="42" ry="16" fill="#0A1424"/>
  <path d="M1952 912 C 1986 985 1996 1065 1990 1150" stroke="#F5EFE4" stroke-width="46" fill="none" stroke-linecap="round"/>
  <ellipse cx="1990" cy="1172" rx="24" ry="28" fill="${MAI_SK}" stroke="${MAI_SKD}" stroke-width="3"/>
  <path d="M1758 922 C 1772 878 1948 878 1962 922 L 1972 1192 L 1748 1192 Z" fill="#F5EFE4"/>
  <path d="M1748 1150 L1972 1150" stroke="#2C4262" stroke-width="10"/>
  <path d="M1810 892 L1860 960 L1910 892" stroke="#B8C4D3" stroke-width="6" fill="none" stroke-linejoin="round"/>
  <path d="M1792 890 C 1802 962 1918 962 1928 890" stroke="${C.teal}" stroke-width="12" fill="none" stroke-linecap="round"/>
  <rect x="1840" y="982" width="40" height="54" rx="8" fill="${C.teal}"/><rect x="1848" y="992" width="24" height="8" rx="3" fill="#F5EFE4" fill-opacity="0.8"/>
  ${MAI_HEAD}
  <g id="mai-arm"><path d="M1772 918 C 1700 880 1560 722 1432 572" stroke="#F5EFE4" stroke-width="44" fill="none" stroke-linecap="round"/>
    <ellipse cx="1420" cy="558" rx="26" ry="31" fill="${MAI_SK}" stroke="${MAI_SKD}" stroke-width="3" transform="rotate(-40 1420 558)"/></g>
</svg>`, P);
const HAND_BACKS = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;">
  ${[false, true].map((flip) => `<g ${flip ? 'transform="translate(1080 0) scale(-1 1)"' : ""}>
    <path d="M30 1720 C 60 1540 92 1330 112 1160 C 116 1128 150 1118 176 1130 L 200 1400 L 190 1650 Z" fill="#D9A07E" stroke="#CF9572" stroke-width="3"/>
  </g>`).join("")}
</svg>`;

// ── world geometry ────────────────────────────────────────────────────────────
const CAM = { mon: 0, mai: 1320 };
const PARALLAX = 0.55;
const SCR = { x: 68, y: 258, w: 944, h: 724 };
const PSCR = { x: 196, y: 176, w: 688, h: 1388 };
const STICKY = { x: 600, y: 600, w: 410, h: 470, rot: -3 }; // world coords (on the monitor's lower-right corner)
const BOARD = { x: 1350, y: 260, w: 640, h: 330 };          // kanban board on the wall; chị Mai stands to its right

// ── small drawings ────────────────────────────────────────────────────────────
const SKIN = "#E8B48F", SKIN_D = "#CF9572";
function avatar(kind, size = 96) {
  const hair = { tu: "#1A1412", mai: "#2A2320", minh: "#3A2A22" }[kind];
  const skin = kind === "mai" ? "#D9A07A" : kind === "tu" ? "#E2A983" : SKIN;
  const ring = { tu: C.warn, mai: C.teal, minh: C.ok }[kind];
  const hairPath = kind === "mai"
    ? `<path d="M20 52 C 20 18 76 18 76 52 L76 78 C 70 80 66 74 66 66 L30 66 C 30 74 26 80 20 78 Z" fill="${hair}"/>`
    : kind === "tu"
      ? `<path d="M24 46 C 22 22 74 18 74 44 C 66 36 52 34 40 36 C 32 38 28 42 24 46 Z" fill="${hair}"/>`
      : `<path d="M23 48 C 20 20 76 16 74 48 C 70 40 60 30 46 32 C 36 34 28 40 23 48 Z" fill="${hair}"/>`;
  const glasses = kind === "tu" ? `<circle cx="38" cy="54" r="8" fill="none" stroke="#0F1E33" stroke-width="2.5"/><circle cx="58" cy="54" r="8" fill="none" stroke="#0F1E33" stroke-width="2.5"/><path d="M46 54h4" stroke="#0F1E33" stroke-width="2.5"/>` : "";
  return `<svg width="${size}" height="${size}" viewBox="0 0 96 96"><circle cx="48" cy="48" r="46" fill="${C.soft}" stroke="${ring}" stroke-width="4"/>
    <path d="M18 92 C 22 74 34 70 48 70 C 62 70 74 74 78 92 Z" fill="${ring}" fill-opacity="0.85"/>
    <ellipse cx="48" cy="52" rx="22" ry="24" fill="${skin}"/>${hairPath}
    <circle cx="40" cy="55" r="2.6" fill="#1A1412"/><circle cx="56" cy="55" r="2.6" fill="#1A1412"/>
    <path d="M41 64 q7 6 14 0" stroke="#7A3B2E" stroke-width="2.6" fill="none" stroke-linecap="round"/>${glasses}</svg>`;
}
const tickSvg = (id, size = 64, style = "") => `<svg id="${id}" width="${size}" height="${size}" viewBox="0 0 24 24" style="${style}"><circle cx="12" cy="12" r="11" fill="${C.ok}"/><path d="M6.5 12.5l3.5 3.5 7.5-8" stroke="#0F1E33" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const lunchBox = (label, color) => `<div class="$Plunch"><svg width="230" height="150" viewBox="0 0 230 150">
  <rect x="6" y="20" width="218" height="124" rx="22" fill="#F5EFE4" stroke="#B8C4D3" stroke-width="4"/>
  <rect x="20" y="34" width="110" height="96" rx="14" fill="#FFFFFF"/><ellipse cx="75" cy="82" rx="44" ry="34" fill="#FFFDF8" stroke="#E8E2D6" stroke-width="3"/>
  <rect x="140" y="34" width="70" height="44" rx="12" fill="${C.ok}"/><rect x="140" y="86" width="70" height="44" rx="12" fill="${color}"/>
  <path d="M30 14 L200 4 M34 22 L204 12" stroke="#8A6A4A" stroke-width="6" stroke-linecap="round"/></svg><span>${label}</span></div>`;
const shrugIcon = (id) => `<svg id="${id}" width="160" height="124" viewBox="0 0 90 70"><path d="M8 40 L22 22 L34 34" stroke="${C.warn}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M82 40 L68 22 L56 34" stroke="${C.warn}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="45" cy="36" r="13" fill="${C.warn}"/><path d="M39 40 q6 -4 12 0" stroke="#0F1E33" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
// anh Tú shrugging (avatar-style head, both palms up) — reads at a glance, no emoji font needed
const tuShrug = (id) => `<svg id="${id}" width="230" height="184" viewBox="0 0 200 160">
  <path d="M48 160 C 52 120 74 104 100 104 C 126 104 148 120 152 160 Z" fill="${C.warn}"/>
  <path d="M62 126 L34 104 L22 72" stroke="#E2A983" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M138 126 L166 104 L178 72" stroke="#E2A983" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <ellipse cx="20" cy="66" rx="13" ry="9" fill="#E2A983" transform="rotate(-20 20 66)"/><ellipse cx="180" cy="66" rx="13" ry="9" fill="#E2A983" transform="rotate(20 180 66)"/>
  <ellipse cx="100" cy="66" rx="30" ry="33" fill="#E2A983"/>
  <path d="M70 58 C 68 26 132 22 130 56 C 120 46 104 42 90 44 C 80 46 74 52 70 58 Z" fill="#1A1412"/>
  <circle cx="88" cy="68" r="10" fill="none" stroke="#0F1E33" stroke-width="3"/><circle cx="112" cy="68" r="10" fill="none" stroke="#0F1E33" stroke-width="3"/><path d="M98 68h4" stroke="#0F1E33" stroke-width="3"/>
  <circle cx="88" cy="69" r="3" fill="#1A1412"/><circle cx="112" cy="69" r="3" fill="#1A1412"/>
  <path d="M80 52 q8 -7 16 -2 M104 50 q8 -5 16 2" stroke="#1A1412" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <path d="M90 86 q5 -3 10 0 q5 3 10 0" stroke="#7A3B2E" stroke-width="3" fill="none" stroke-linecap="round"/>
</svg>`;
const thumbIcon = (id) => `<svg id="${id}" width="74" height="74" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11.5" fill="${C.teal}"/><path d="M7 11h2.5v7H7z M10.5 18h5.2c.7 0 1.2-.4 1.4-1l1.3-4.2c.3-.9-.4-1.8-1.3-1.8h-3.3l.6-2.8c.1-.6-.3-1.2-.9-1.3l-.4-.1-2.6 4z" fill="#0F1E33"/></svg>`;
const sheepIcon = (id) => `<svg id="${id}" width="74" height="74" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11.5" fill="${C.warn}"/><circle cx="8.5" cy="10" r="1.2" fill="#0F1E33"/><circle cx="15.5" cy="10" r="1.2" fill="#0F1E33"/><path d="M8 15 q4 3 8 0" stroke="#0F1E33" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M18 5.5 q1.6 2.4 0 3.6 q-1.6-1.2 0-3.6z" fill="#7FD3F7"/><ellipse cx="6" cy="13.5" rx="1.6" ry="0.9" fill="#E5534B" fill-opacity="0.5"/><ellipse cx="18" cy="13.5" rx="1.6" ry="0.9" fill="#E5534B" fill-opacity="0.5"/></svg>`;
const scooter = `<svg width="300" height="170" viewBox="0 0 300 170"><path d="M10 150 H290" stroke="#2C4262" stroke-width="6" stroke-dasharray="18 14"/>
  <circle cx="80" cy="128" r="24" fill="#0F1E33" stroke="#B8C4D3" stroke-width="6"/><circle cx="220" cy="128" r="24" fill="#0F1E33" stroke="#B8C4D3" stroke-width="6"/>
  <path d="M70 120 H200 L230 70 H250" stroke="${C.teal}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="96" y="58" width="78" height="58" rx="10" fill="${C.warn}"/><circle cx="150" cy="34" r="20" fill="${C.teal}"/><path d="M140 52 L130 98" stroke="#F5EFE4" stroke-width="16" stroke-linecap="round"/></svg>`;

// ── screen contents (monitor, 944×724) ─────────────────────────────────────────
const menubar = (clock) => `<div class="$Pmenubar" data-layout-ignore><span style="font-weight:700;">Bảng việc · Nhóm Kiểm thử</span><span id="$Pclock">${clock}</span></div>`;
const ticket = ({ answered = false, compact = false } = {}) => `
<div id="$Pticket" class="$Pticket${compact ? " $Pcompact" : ""}">
  <div class="$Pthead"><span class="$Pchip">Thẻ #142</span><span class="$Pchip $Pchip2">Người thử: mình</span></div>
  <div class="$Ptkicker">Tính năng mới:</div>
  <div class="$Pttitle">Miễn phí giao hàng cho đơn từ <span id="$Pamt" class="$Pamt">200.000đ</span></div>
  <div id="$Ptnote" class="$Ptnote" style="opacity:${answered ? 1 : 0};">(tính sau khi trừ mã giảm giá)</div>
  <div class="$Ptbars"><i style="width:82%"></i><i style="width:64%"></i></div>
</div>`;
const sticky = ({ calc = "none", done = false, blank = false } = {}) => `
<div id="$Psticky" class="$Psticky">
  <div class="$Pstape"></div>
  ${blank ? `<div style="height:200px;"></div><div class="$Psq" style="font-size:170px;right:auto;left:0;width:100%;text-align:center;top:40px;">?</div>` : `
  <div class="$Pstext">Trước hay sau mã giảm giá?</div>
  <div id="$Psq" class="$Psq">?</div>
  ${calc === "none" ? "" : `<div id="$Pcalc" class="$Pcalc" style="opacity:${calc === "shown" ? 1 : 0};">`}
    ${calc === "none" ? "" : `<div id="$Pc1">210.000đ</div><div id="$Pc2">− mã 20.000đ</div><div id="$Pc3">= 190.000đ<br>→ miễn phí?</div>
  </div>`}
  ${tickSvg("$Pstick", 120, `position:absolute;right:22px;top:180px;opacity:${done ? 1 : 0};`)}`}
</div>`;
const groupChat = () => `
<div id="$Pchat" class="$Pchat" style="left:20px;top:330px;width:520px;height:376px;">
  <div class="$Pchead"><span class="$Pdot2"></span>Nhóm Kiểm thử</div>
  <div class="$Pcbody">
    <div id="$Pmsg1" class="$Pmsg $Pmine" style="opacity:0;">Chị ơi, 200.000đ tính trước hay sau khi trừ mã giảm giá ạ?</div>
  </div>
  <div class="$Pcinput"><span id="$Ptyping" class="$Ptyping">Chị ơi, 200.000đ tính trước hay sau khi trừ mã giảm giá ạ?</span><span class="$Psend">Gửi</span></div>
</div>`;
const dmChat = (msgs) => `
<div id="$Pdm" class="$Pchat" style="left:20px;top:46px;width:904px;height:660px;">
  <div class="$Pchead $Pdmhead">${avatar("tu", 64)}<div><b>Anh Tú</b><small>lập trình viên</small></div></div>
  <div class="$Pcbody $Pdmbody">${msgs}</div>
</div>`;
const numberLine = () => {
  // axis 0 → 500.000đ across 800 px; mark 200.000đ at 40 %
  const X0 = 72, LEN = 800, mark = X0 + LEN * 0.4;
  const chips = [["c100", "100.000đ", 70, 76], ["c150", "150.000đ", 330, 76], ["c500", "500.000đ", 640, 76], ["c199", "199.000đ", 190, 156], ["c200", "200.000đ", 470, 156]];
  return `
<div id="$Pplan" class="$Pwin" style="left:20px;top:46px;width:904px;height:660px;">
  <div class="$Pwhead">Kế hoạch thử · Miễn phí giao hàng</div>
  <div class="$Paxis" style="left:${X0}px;top:300px;width:${LEN}px;"></div>
  <div class="$Paxlab" style="left:${X0 - 20}px;top:318px;">0đ</div><div class="$Paxlab" style="left:${X0 + LEN - 110}px;top:318px;">500.000đ</div>
  <div id="$Pmark" class="$Pmark" style="left:${mark - 4}px;top:256px;height:50px;"></div><div class="$Pmarklab" style="left:${mark - 90}px;top:318px;">200.000đ</div>
  ${chips.map(([id, t, x, y]) => `<div id="$P${id}" class="$Pnchip" style="left:${x}px;top:${y}px;">${t}</div>`).join("")}
  <svg id="$Pcursor" width="46" height="60" viewBox="0 0 46 60" style="position:absolute;left:420px;top:246px;"><path d="M4 4 L4 48 L16 38 L26 58 L34 54 L24 34 L40 34 Z" fill="#F5EFE4" stroke="#0F1E33" stroke-width="3" stroke-linejoin="round"/></svg>
  <div id="$Plist" class="$Plist" style="top:372px;">
    <div class="$Pli"><span id="$Pl1" style="opacity:0;"><b>199.000đ</b> → phí giao hàng 15.000đ</span></div>
    <div class="$Pli"><span id="$Pl2" style="opacity:0;"><b>200.000đ</b> → miễn phí</span></div>
    <div class="$Pli"><span id="$Pl3" style="opacity:0;"><b>210.000đ − mã 20.000đ = 190.000đ</b> → phí 15.000đ</span></div>
  </div>
  <div id="$Plq" class="$Plq" style="opacity:0;">?</div>
</div>`;
};
const bugReport = () => `
<div id="$Prep" class="$Pwin" style="left:20px;top:46px;width:904px;height:660px;">
  <div class="$Pwhead">Phiếu báo lỗi mới</div>
  <div id="$Pr1" class="$Prow"><small>Tiêu đề</small><b>Đơn còn 190.000đ sau mã giảm vẫn được miễn phí giao hàng</b></div>
  <div id="$Pr2" class="$Prow"><small>Các bước</small><span>1. Thêm món 210.000đ<br>2. Nhập mã giảm 20.000đ<br>3. Xem phí giao hàng</span></div>
  <div class="$Prow2">
    <div id="$Pr3" class="$Prow"><small>Mong đợi</small><b style="color:${C.ok}">15.000đ</b></div>
    <div id="$Pr4" class="$Prow"><small>Thực tế</small><b style="color:${C.err}">Miễn phí</b></div>
    <div id="$Pr5" class="$Pshot"><div class="$Pshotin"><i></i><i></i><i style="background:${C.err};width:60%"></i></div><small data-layout-ignore>anh-chup.png</small></div>
  </div>
  <div id="$Psendbtn" class="$Psendbtn">Gửi</div>
</div>`;
const banner = () => `<div id="$Pbanner" class="$Pbanner" data-layout-allow-overlap style="opacity:0;"><span class="$Pbdot"></span><div><small>Bản thử mới</small><b>Miễn phí giao hàng</b></div></div>`;

// ── phone screen contents (688×1388) ──────────────────────────────────────────
const pStatus = (t) => `<div class="$Ppstat"><span>${t}</span><span class="$Pbadge">Bản thử</span></div>`;
const cart = ({ circled = false, pre = false, time = "15:00" } = {}) => `
<div class="$Ppapp">
  ${pStatus(time)}
  <div class="$Pphead">Giỏ hàng</div>
  ${pre ? `<div id="$Ppre" class="$Ppre"><div id="$Ppre1"><span>199.000đ → tính phí</span>${tickSvg("$Ppt1", 54, "opacity:0")}</div><div id="$Ppre2"><span>200.000đ → miễn phí</span>${tickSvg("$Ppt2", 54, "opacity:0")}</div></div>` : ""}
  <div id="$Pcart" class="$Pcartbox">
    <div class="$Pcrow"><span>Món ăn</span><b>210.000đ</b></div>
    <div id="$Pcrow2" class="$Pcrow"><span>Mã giảm</span><b style="color:${C.teal}">−20.000đ</b></div>
    <div id="$Pcrow3" class="$Pcrow $Pcsum"><span>Tạm tính</span><b>190.000đ</b></div>
    <div id="$Pfee" class="$Pcrow $Pcfee"><span>Phí giao hàng</span><b id="$Pfeev">Miễn phí</b><div id="$Pring" class="$Pring" style="opacity:${circled ? 1 : 0};"></div></div>
  </div>
  <div class="$Ppbtn">Đặt hàng</div>
</div>`;
const tracking = () => `
<div class="$Ppapp">
  ${pStatus("12:05")}
  <div class="$Pphead">Đơn của bạn đang được giao</div>
  <div class="$Pscoot">${scooter}</div>
  <div class="$Pprog"><i id="$Pprogbar"></i></div>
  <div class="$Pplab"><span>Đã nhận</span><span>Đang giao</span><span>Đã tới</span></div>
  <div class="$Pcartbox" style="margin-top:36px;"><div class="$Pcrow"><span>3 hộp cơm</span><b>Nhóm Kiểm thử</b></div></div>
</div>`;
const rerun = () => `
<div class="$Ppapp">
  ${pStatus("17:00")}
  <div class="$Pphead">Thử lại sau khi sửa</div>
  <div class="$Prr">
    <div id="$Prr1" class="$Prrow"><div><b>199.000đ</b><span>→ tính phí</span></div>${tickSvg("$Prt1", 70, "opacity:0")}</div>
    <div id="$Prr2" class="$Prrow"><div><b>200.000đ</b><span>→ miễn phí</span></div>${tickSvg("$Prt2", 70, "opacity:0")}</div>
    <div id="$Prr3" class="$Prrow $Prr3"><div><b>190.000đ sau mã</b><span>→ Phí giao hàng: <em id="$Prfee">15.000đ</em></span></div>${tickSvg("$Prt3", 70, "opacity:0")}<div id="$Prq" class="$Prq">?</div></div>
  </div>
</div>`;

// ── CSS ───────────────────────────────────────────────────────────────────────
const FONT_FACE = [["Regular", 400], ["Medium", 500], ["SemiBold", 600], ["Bold", 700], ["ExtraBold", 800]]
  .map(([f, w]) => `@font-face{font-family:"Be Vietnam Pro";font-weight:${w};font-style:normal;font-display:block;src:url("assets/fonts/BeVietnamPro-${f}.ttf") format("truetype");}`).join("\n");
const css = (P) => `
${FONT_FACE}
#root{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;font-family:"Be Vietnam Pro";color:${C.text};}
.${P}layer{position:absolute;inset:0;}
.${P}ground{background:${C.bg};}
.${P}pan{position:absolute;left:0;top:0;width:2400px;height:${H}px;}
.${P}screen{position:absolute;left:${SCR.x}px;top:${SCR.y}px;width:${SCR.w}px;height:${SCR.h}px;border-radius:8px;overflow:hidden;background:linear-gradient(160deg,#16314F,#0E1D31);}
.${P}menubar{position:absolute;left:0;right:0;top:0;height:34px;padding:0 18px;display:flex;justify-content:space-between;align-items:center;font-size:19px;font-weight:600;color:${C.text};background:rgba(7,13,23,0.55);}
.${P}ticket{position:absolute;left:20px;top:50px;width:904px;padding:22px 30px 24px;border-radius:16px;background:${C.soft};border:2px solid rgba(245,239,228,0.14);}
.${P}thead{display:flex;gap:12px;margin-bottom:14px;}
.${P}chip{font-size:22px;font-weight:700;padding:4px 14px;border-radius:100px;background:rgba(20,184,166,0.18);color:${C.teal};}
.${P}chip2{background:rgba(245,239,228,0.1);color:${C.muted};}
.${P}tkicker{font-size:30px;font-weight:600;color:${C.muted};}
.${P}ttitle{font-size:50px;font-weight:800;line-height:1.22;letter-spacing:-0.01em;}
.${P}amt{display:inline-block;padding:0 12px;border-radius:10px;background:${C.warn};color:${C.ink};}
.${P}tnote{margin-top:10px;font-size:34px;font-weight:700;color:${C.teal};}
.${P}tbars{margin-top:18px;display:flex;flex-direction:column;gap:12px;}
.${P}tbars i{display:block;height:14px;border-radius:7px;background:rgba(245,239,228,0.12);}
.${P}compact .${P}tbars{display:none;}
.${P}sticky{position:absolute;left:${STICKY.x}px;top:${STICKY.y}px;width:${STICKY.w}px;min-height:250px;padding:44px 30px 28px;background:${C.sticky};color:${C.ink};border-radius:6px 6px 18px 6px;box-shadow:0 18px 36px rgba(0,0,0,0.45);transform:rotate(${STICKY.rot}deg);transform-origin:50% 0%;}
.${P}stape{position:absolute;left:140px;top:-16px;width:130px;height:36px;background:rgba(245,239,228,0.55);transform:rotate(2deg);}
.${P}stext{font-size:44px;font-weight:800;line-height:1.15;width:270px;}
.${P}sq{position:absolute;right:26px;top:30px;font-size:130px;font-weight:800;line-height:1;color:${C.err};}
.${P}calc{margin-top:22px;padding-top:16px;border-top:3px dashed rgba(15,30,51,0.35);font-size:34px;font-weight:700;line-height:1.35;}
.${P}chat{position:absolute;border-radius:16px;background:#0B1424;border:2px solid rgba(245,239,228,0.14);overflow:hidden;box-shadow:0 18px 40px rgba(0,0,0,0.45);}
.${P}chead{height:56px;display:flex;align-items:center;gap:12px;padding:0 20px;background:#16263D;font-size:26px;font-weight:700;}
.${P}dot2{width:14px;height:14px;border-radius:50%;background:${C.ok};}
.${P}dmhead{height:96px;}
.${P}dmhead b{display:block;font-size:34px;line-height:1.1;}
.${P}dmhead small{display:block;font-size:24px;font-weight:600;color:${C.muted};}
.${P}cbody{position:absolute;left:0;right:0;top:56px;bottom:92px;padding:16px;display:flex;flex-direction:column;justify-content:flex-end;gap:14px;}
.${P}dmbody{top:96px;bottom:20px;justify-content:flex-start;gap:20px;padding:24px;}
.${P}msg{max-width:84%;padding:16px 22px;border-radius:22px;font-size:30px;font-weight:600;line-height:1.3;}
.${P}mine{align-self:flex-end;background:${C.teal};color:${C.ink};border-bottom-right-radius:6px;}
.${P}theirs{align-self:flex-start;background:${C.text};color:${C.ink};border-bottom-left-radius:6px;}
.${P}big{font-size:38px;font-weight:700;}
.${P}cinput{position:absolute;left:12px;right:12px;bottom:12px;min-height:68px;padding:10px 100px 10px 16px;border-radius:14px;background:#16263D;font-size:27px;font-weight:600;line-height:1.3;color:${C.text};}
.${P}typing{display:block;}
.${P}send{position:absolute;right:10px;bottom:10px;padding:8px 16px;border-radius:10px;background:${C.teal};color:${C.ink};font-weight:800;font-size:24px;}
.${P}win{position:absolute;border-radius:16px;background:#0B1424;border:2px solid rgba(245,239,228,0.14);overflow:hidden;}
.${P}whead{height:56px;display:flex;align-items:center;padding:0 22px;background:#16263D;font-size:26px;font-weight:700;color:${C.muted};}
.${P}axis{position:absolute;height:6px;border-radius:3px;background:${C.muted};}
.${P}axlab{position:absolute;font-size:24px;font-weight:600;color:${C.muted};}
.${P}mark{position:absolute;width:8px;height:80px;border-radius:4px;background:${C.warn};}
.${P}marklab{position:absolute;width:180px;text-align:center;font-size:26px;font-weight:800;color:${C.warn};}
.${P}nchip{position:absolute;padding:10px 20px;border-radius:14px;background:${C.soft};border:3px solid rgba(245,239,228,0.3);font-size:36px;font-weight:800;}
.${P}list{position:absolute;left:30px;right:30px;display:flex;flex-direction:column;gap:14px;}
.${P}li{min-height:62px;padding:12px 96px 12px 18px;border-radius:12px;background:rgba(245,239,228,0.06);border:2px dashed rgba(245,239,228,0.16);font-size:28px;font-weight:600;line-height:1.3;}
.${P}li b{font-weight:800;}
.${P}lq{position:absolute;right:44px;top:540px;width:70px;height:70px;border-radius:6px;background:${C.sticky};color:${C.ink};font-size:56px;font-weight:800;text-align:center;line-height:70px;transform:rotate(5deg);box-shadow:0 8px 18px rgba(0,0,0,0.4);}
.${P}row{margin:14px 26px 0;padding:10px 18px;border-radius:12px;background:rgba(245,239,228,0.06);font-size:27px;line-height:1.32;}
.${P}row small{display:block;font-size:20px;font-weight:700;color:${C.dim};text-transform:uppercase;letter-spacing:0.04em;}
.${P}row b{font-weight:800;}
.${P}row2{display:flex;gap:0;align-items:stretch;}
.${P}row2 .${P}row{flex:1;margin-right:0;}
.${P}row2 .${P}row b{font-size:34px;}
.${P}shot{margin:14px 26px 0 14px;width:150px;padding:10px;border-radius:12px;background:rgba(245,239,228,0.06);text-align:center;}
.${P}shotin{height:76px;border-radius:8px;background:#16263D;padding:8px;display:flex;flex-direction:column;gap:7px;}
.${P}shotin i{display:block;height:10px;border-radius:5px;background:rgba(245,239,228,0.3);}
.${P}shot small{font-size:16px;color:${C.muted};}
.${P}sendbtn{position:absolute;right:26px;bottom:20px;padding:10px 40px;border-radius:12px;background:${C.teal};color:${C.ink};font-size:30px;font-weight:800;}
.${P}banner{position:absolute;left:470px;top:40px;width:450px;display:flex;align-items:center;gap:14px;padding:12px 18px;border-radius:16px;background:${C.text};color:${C.ink};box-shadow:0 18px 36px rgba(0,0,0,0.5);}
.${P}banner small{display:block;font-size:22px;font-weight:700;color:#4A5A70;}
.${P}banner b{display:block;font-size:32px;font-weight:800;}
.${P}bdot{width:44px;height:44px;border-radius:12px;background:${C.teal};flex:none;}
.${P}board{position:absolute;left:${BOARD.x}px;top:${BOARD.y}px;width:${BOARD.w}px;height:${BOARD.h}px;border-radius:18px;background:#F5EFE4;box-shadow:0 14px 30px rgba(0,0,0,0.35);color:${C.ink};}
.${P}bcol{position:absolute;top:16px;bottom:16px;width:194px;border-radius:12px;background:rgba(15,30,51,0.07);}
.${P}bcol h4{margin:10px 0 0;text-align:center;font-size:27px;font-weight:800;color:#33465F;}
.${P}bcard{position:absolute;width:174px;padding:10px 12px;border-radius:12px;background:#FFFFFF;box-shadow:0 6px 12px rgba(15,30,51,0.18);font-size:25px;font-weight:800;line-height:1.15;}
.${P}bcard small{display:inline-block;margin-top:6px;padding:2px 12px;border-radius:100px;background:${C.teal};font-size:20px;font-weight:800;color:${C.ink};}
.${P}bghost{position:absolute;width:174px;height:50px;border-radius:12px;background:rgba(15,30,51,0.12);}
.${P}timer{position:absolute;right:16px;top:-28px;padding:6px 16px;border-radius:100px;background:${C.ink};color:${C.text};font-size:24px;font-weight:800;}
.${P}de{position:absolute;padding:10px 28px;border-radius:18px;background:${C.warn};color:${C.ink};font-size:76px;font-weight:800;box-shadow:0 10px 20px rgba(0,0,0,0.35);}
.${P}name{position:absolute;padding:10px 24px;border-radius:100px;background:${C.soft};border:3px solid ${C.teal};font-size:32px;font-weight:700;white-space:nowrap;}
.${P}hud{position:absolute;left:0;right:0;top:118px;display:flex;justify-content:center;align-items:center;gap:14px;padding:0 40px;}
.${P}clockpill{flex:none;padding:10px 22px;border-radius:100px;background:${C.ink};border:3px solid ${C.teal};font-size:38px;font-weight:800;color:${C.text};}
.${P}tag{padding:12px 28px;border-radius:100px;background:${C.soft};border:3px solid rgba(245,239,228,0.25);font-size:40px;font-weight:800;line-height:1.2;text-align:center;}
.${P}dimmer{position:absolute;inset:-200px;background:rgba(7,13,23,0.6);}
.${P}phone{position:absolute;inset:0;}
.${P}pscreen{position:absolute;left:${PSCR.x}px;top:${PSCR.y}px;width:${PSCR.w}px;height:${PSCR.h}px;border-radius:74px;overflow:hidden;background:#0E1A2C;}
.${P}papp{position:absolute;inset:0;padding:70px 40px 40px;}
.${P}pstat{display:flex;justify-content:space-between;align-items:center;font-size:28px;font-weight:700;color:${C.muted};padding:0 24px;}
.${P}badge{padding:4px 16px;border-radius:100px;background:${C.warn};color:${C.ink};font-size:24px;font-weight:800;}
.${P}phead{margin:38px 0 26px;font-size:50px;font-weight:800;line-height:1.15;}
.${P}cartbox{border-radius:26px;background:${C.soft};padding:10px 30px;}
.${P}crow{position:relative;display:flex;justify-content:space-between;align-items:center;padding:24px 0;font-size:38px;font-weight:600;border-bottom:2px solid rgba(245,239,228,0.1);}
.${P}crow b{font-weight:800;}
.${P}csum b{font-size:44px;}
.${P}cfee{border-bottom:none;}
.${P}ring{position:absolute;left:-22px;right:-22px;top:4px;bottom:4px;border:7px solid ${C.warn};border-radius:40px;}
.${P}pbtn{margin-top:40px;padding:26px;border-radius:24px;background:${C.teal};color:${C.ink};text-align:center;font-size:40px;font-weight:800;}
.${P}pre{margin-bottom:24px;display:flex;flex-direction:column;gap:12px;}
.${P}pre>div{display:flex;justify-content:space-between;align-items:center;padding:12px 22px;border-radius:18px;background:rgba(245,239,228,0.07);font-size:34px;font-weight:700;}
.${P}scoot{margin:30px 0 20px;display:flex;justify-content:center;}
.${P}prog{height:22px;border-radius:11px;background:rgba(245,239,228,0.14);overflow:hidden;}
.${P}prog i{display:block;height:100%;width:40%;border-radius:11px;background:${C.teal};}
.${P}plab{display:flex;justify-content:space-between;margin-top:14px;font-size:28px;font-weight:600;color:${C.muted};}
.${P}rr{display:flex;flex-direction:column;gap:22px;}
.${P}rrow{position:relative;display:flex;justify-content:space-between;align-items:center;padding:26px 28px;border-radius:24px;background:${C.soft};}
.${P}rrow b{display:block;font-size:42px;font-weight:800;}
.${P}rrow span{display:block;font-size:34px;font-weight:600;color:${C.muted};}
.${P}rrow em{font-style:normal;font-weight:800;color:${C.ok};}
.${P}rq{position:absolute;right:28px;top:50%;margin-top:-40px;width:80px;height:80px;border-radius:8px;background:${C.sticky};color:${C.err};font-size:62px;font-weight:800;text-align:center;line-height:80px;transform:rotate(5deg);}
.${P}lunchset{position:absolute;left:0;right:0;top:220px;height:440px;overflow:hidden;background:linear-gradient(180deg,#1A2D48 0%,#16283F 62%,#22344F 62%,#22344F 100%);border-top:3px solid rgba(245,239,228,0.08);border-bottom:6px solid #2C4262;}
.${P}steps{position:absolute;left:214px;right:214px;top:1090px;padding:22px 30px;border-radius:24px;background:rgba(11,20,36,0.92);border:3px solid ${C.teal};display:flex;flex-direction:column;gap:8px;}
.${P}step{font-size:38px;font-weight:700;color:${C.text};opacity:0.3;}
.${P}lunch{position:absolute;display:flex;flex-direction:column;align-items:center;gap:6px;}
.${P}lunch span{padding:4px 18px;border-radius:100px;background:${C.soft};border:2px solid rgba(245,239,228,0.25);font-size:30px;font-weight:700;}
.${P}pill3{position:absolute;padding:14px 28px;border-radius:100px;background:${C.soft};border:4px solid ${C.teal};font-size:50px;font-weight:800;white-space:nowrap;}
.${P}team{position:absolute;left:0;right:0;display:flex;flex-direction:column;align-items:center;gap:18px;}
.${P}team .${P}avs{display:flex;gap:30px;}
.${P}team .${P}avs div{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:30px;font-weight:700;}
.${P}team b{padding:14px 36px;border-radius:100px;background:${C.teal};color:${C.ink};font-size:52px;font-weight:800;}
.${P}qcard{position:absolute;left:70px;right:70px;padding:30px 36px;border-radius:28px;background:${C.soft};border:4px solid ${C.teal};text-align:center;font-size:58px;font-weight:800;line-height:1.2;box-shadow:0 20px 40px rgba(0,0,0,0.45);}
.${P}bigq{position:absolute;font-size:260px;font-weight:800;color:${C.warn};opacity:0;}
`;

// ── frame assembly ────────────────────────────────────────────────────────────
// start state: cam (pan x), zoom {s,x,y}, hands (0 up / 1 dropped), phone (0 hidden / 1 up)
function frameFile(f, spec) {
  const P = `f${String(f.n).padStart(2, "0")}-`;
  const D = f.D;
  const st = spec.start;
  const hudIn = typeof spec.hudIn === "function" ? spec.hudIn(f) : spec.hudIn;
  const sub = (s) => (s ?? "").replaceAll("$P", P);
  const hud = `<div class="${P}hud">${spec.clock ? `<div id="${P}clockpill" class="${P}clockpill">${spec.clock}</div>` : ""}${spec.tag ? `<div id="${P}tag" class="${P}tag">${esc(spec.tag)}</div>` : ""}</div>`;
  return `<template>
<style>
${css(P)}
</style>
<div id="root" data-composition-id="${f.id}" data-width="${W}" data-height="${H}" data-duration="${D}">
  <div id="${P}ground" class="${P}layer ${P}ground clip" data-start="0" data-duration="${D}" data-track-index="0"></div>
  <div id="${P}zoom" class="${P}layer clip" data-start="0" data-duration="${D}" data-track-index="1">
    <div id="${P}pan" class="${P}pan">
      <div id="${P}wall" style="position:absolute;left:0;top:0;">${prefixIds(WALL, P)}</div>
      ${place(DESK, "position:absolute;left:0;top:0;")}
      ${sub(spec.board ?? "")}
      ${spec.maiStanding ? maiStand(P) : place(prefixIds(MAI, P), "position:absolute;left:1220px;top:0;")}
      ${place(MONITOR, "position:absolute;left:0;top:0;")}
      <div id="${P}screen" class="${P}screen">${sub(menubar(spec.menuClock ?? spec.clock ?? "9:00"))}${sub(spec.screen)}</div>
      ${place(prefixIds(KEYBOARD, P), "position:absolute;left:0;top:0;")}
      ${sub(spec.world)}
    </div>
    <div id="${P}dimmer" class="${P}dimmer" style="opacity:0;"></div>
  </div>
  <div id="${P}fg" class="${P}layer clip" data-start="0" data-duration="${D}" data-track-index="2">${place(prefixIds(HANDS_KB, P), "position:absolute;left:0;top:0;")}</div>
  <div id="${P}phone" class="${P}layer clip" data-layout-allow-overlap data-start="0" data-duration="${D}" data-track-index="3">
    ${HAND_BACKS}
    ${place(PHONE, "position:absolute;left:0;top:0;")}
    <div id="${P}pscreen" class="${P}pscreen">${sub(spec.phone ?? "")}</div>
    ${place(HANDS_PH, "position:absolute;left:0;top:0;")}
  </div>
  <div id="${P}ov" class="${P}layer clip" data-layout-allow-overlap data-start="0" data-duration="${D}" data-track-index="4">${sub(spec.overlay)}${hud}</div>
</div>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
<script>
(function () {
  const P = "${P}";
  const $ = (s) => document.getElementById(P + s);
  const tl = gsap.timeline({ paused: true });
  const PAR = ${PARALLAX};
  const E = ${JSON.stringify(E)};
  // camera / layer state at frame start
  gsap.set($("zoom"), { scale: ${st.zoom.s}, transformOrigin: "${st.zoom.x}px ${st.zoom.y}px" });
  gsap.set($("pan"), { x: ${-st.cam} });
  gsap.set($("wall"), { x: ${r2(st.cam * (1 - PARALLAX))} });
  gsap.set($("fg"), { y: ${(st.hands ?? 0) * 900} });
  gsap.set($("phone"), { y: ${st.phone ? 0 : 1500}, opacity: ${st.phone ? 1 : 0} });
  gsap.set($("dimmer"), { opacity: ${st.phone ? 1 : 0} });
  gsap.set($("zoom"), { filter: "${st.phone ? "blur(6px)" : "blur(0px)"}" });
  // helpers (channel motion language: assets/style.json → motion)
  const pan = (to, at, dur = 1.0) => {
    tl.to($("pan"), { x: -to, duration: dur, ease: E.move }, at);
    tl.to($("wall"), { x: to * (1 - PAR), duration: dur, ease: E.move }, at);
    tl.to($("zoom"), { filter: "blur(6px)", duration: dur * 0.45, ease: "power1.in" }, at);
    tl.to($("zoom"), { filter: "blur(0px)", duration: dur * 0.55, ease: "power1.out" }, at + dur * 0.45);
  };
  const hands = (to, at, dur = 0.5) => tl.to($("fg"), { y: to * 900, duration: dur, ease: to ? E.exit : E.enter }, at);
  const zoom = (sc, at, dur = 1.2, ox, oy) => { if (ox !== undefined) tl.set($("zoom"), { transformOrigin: ox + "px " + oy + "px" }, at); tl.to($("zoom"), { scale: sc, duration: dur, ease: E.camera }, at); };
  const phoneUp = (at, dur = 0.6) => { tl.to($("phone"), { y: 0, opacity: 1, duration: dur, ease: E.enter }, at); tl.to($("dimmer"), { opacity: 1, duration: dur }, at); tl.to($("zoom"), { filter: "blur(6px)", duration: dur }, at); };
  const phoneDown = (at, dur = 0.5) => { tl.to($("phone"), { y: 1500, opacity: 0, duration: dur, ease: E.exit }, at); tl.to($("dimmer"), { opacity: 0, duration: dur }, at); tl.to($("zoom"), { filter: "blur(0px)", duration: dur }, at); };
  const typing = (at, dur) => { for (let k = 0, t = at; t < at + dur; k++, t += 0.12) { const h = $(k % 2 ? "hand-l" : "hand-r"); tl.to(h, { y: -16, duration: 0.05 }, t); tl.to(h, { y: 0, duration: 0.06 }, t + 0.06); const key = $("key-" + (1 + (k * 2) % 3) + "-" + ((k * 5 + 3) % 14)); if (key) { tl.to(key, { fill: "${C.teal}", duration: 0.03 }, t); tl.to(key, { fill: "#2E4566", duration: 0.08 }, t + 0.08); } } };
  const breathe = (from, to) => { for (let t = from; t < to - 1.4; t += 3) { tl.to([$("hand-l"), $("hand-r")], { y: -3, duration: 1.5, ease: "sine.inOut" }, t); tl.to([$("hand-l"), $("hand-r")], { y: 0, duration: 1.5, ease: "sine.inOut" }, t + 1.5); } };
  const pop = (el, at, from = 0.6) => tl.fromTo(el, { opacity: 0, scale: from }, { opacity: 1, scale: 1, duration: 0.4, ease: E.pop }, at);
  const fadeIn = (el, at, dur = 0.4, dy = 14) => tl.fromTo(el, { opacity: 0, y: dy }, { opacity: 1, y: 0, duration: dur, ease: E.enter }, at);
  const fadeOut = (el, at, dur = 0.3) => tl.to(el, { opacity: 0, duration: dur, ease: E.exit }, at);
  const setText = (el, txt, at) => tl.set(el, { textContent: txt }, at);
  const pulse = (el, at) => tl.fromTo(el, { scale: 1.12 }, { scale: 1, duration: 0.4, ease: E.enter }, at);
  // HUD: clock + tag are up from the first frame and cut with the scene (no fade → never an empty pill);
  // a scene may hold its tag back until its reveal (hudIn)
  ${hudIn ? `if ($("tag")) { tl.set($("tag"), { opacity: 0 }, 0); fadeIn($("tag"), ${r2(hudIn)}, 0.3, 10); }` : ""}
${spec.script(f, D)}
  window.__timelines["${f.id}"] = tl;
})();
</script>
</template>
`;
}

// ── per-scene specs ───────────────────────────────────────────────────────────
const S0 = { cam: CAM.mon, zoom: { s: 1, x: 560, y: 640 }, hands: 0, phone: 0 };
const board = ({ cardIn = "todo" } = {}) => {
  const cols = [["Cần làm", 16], ["Đang làm", 226], ["Xong", 436]];
  const cardX = { todo: 26, doing: 236, done: 446 }[cardIn];
  return `<div id="$Pboard" class="$Pboard">
    ${cols.map(([t, x]) => `<div class="$Pbcol" style="left:${x}px;"><h4>${t}</h4></div>`).join("")}
    <div class="$Pbghost" style="left:26px;top:200px;"></div><div class="$Pbghost" style="left:236px;top:200px;"></div><div class="$Pbghost" style="left:446px;top:70px;"></div><div class="$Pbghost" style="left:446px;top:134px;"></div><div class="$Pbghost" style="left:446px;top:198px;"></div><div class="$Pbghost" style="left:446px;top:262px;"></div>
    <div id="$Pbcard" class="$Pbcard" style="left:${cardX}px;top:64px;">Miễn phí giao hàng<br><small>mình</small></div>
    <div id="$Ptimer" class="$Ptimer">15 phút</div>
  </div>`;
};
const SPECS = {
  hook: { start: S0, tag: SB.scenes[0].onScreenText, menuClock: "",
    screen: ticket(), world: sticky(),
    script: (f, D) => `
  // frame 0 fully composed (ticket + highlighted 200.000đ + POV tag); at 0.5 s the sticky slaps onto the
  // monitor (the hook event), camera pushes in on number + question (the number never bounces)
  tl.fromTo($("sticky"), { opacity: 0, scale: 1.6, rotation: -14, y: -60 }, { opacity: 1, scale: 1, rotation: 0, y: 0, duration: 0.22, ease: "power3.in" }, 0.48);
  tl.fromTo($("zoom"), { x: 0 }, { x: 7, duration: 0.04, repeat: 3, yoyo: true, ease: "none" }, 0.7);
  tl.fromTo($("sq"), { rotation: -18, scale: 0.7 }, { rotation: 0, scale: 1, duration: 0.4, ease: E.pop }, 0.7);
  zoom(1.14, 0.75, 1.3);
  tl.fromTo($("amt"), { boxShadow: "0 0 0 0px rgba(242,169,59,0.0)" }, { boxShadow: "0 0 0 10px rgba(242,169,59,0.35)", duration: 0.6, ease: E.enter }, 0.2);
  breathe(0.2, ${D});` },

  standup: { start: { ...S0, zoom: { s: 1.14, x: 560, y: 640 } }, clock: null, menuClock: "", tag: SB.scenes[1].onScreenText, maiStanding: true,
    screen: ticket(), world: sticky(), board: board(),
    overlay: `<div id="$Pname" class="$Pname" style="left:500px;top:1462px;opacity:0;">Chị Mai · trưởng nhóm kiểm thử</div>
      <div id="$Pde" class="$Pde" style="left:250px;top:612px;opacity:0;transform:rotate(-5deg);">Dễ?</div>`,
    script: (f, D) => {
      const tMove = Math.max(2.0, cue(2, "nhận", 1, 2.2));
      const tDe = cue(2, "dễ", 1, 3.6);
      return `
  zoom(1, 0, 0.5); hands(1, 0, 0.5);
  pan(${CAM.mai}, 0.15, 1.1);
  tl.fromTo($("mai-head"), { rotation: 5, svgOrigin: "1860 820" }, { rotation: 0, duration: 0.5, ease: E.enter }, 1.1);
  fadeIn($("name"), 1.2);
  { const tH = ${r2(Math.max(1.65, cue(2, "họp", 1, 1.6)))}; [0, 0.36].forEach((d) => { tl.to($("mai-head"), { rotation: -3, y: 8, svgOrigin: "1860 820", duration: 0.18, ease: "sine.inOut" }, tH + d); tl.to($("mai-head"), { rotation: 0, y: 0, duration: 0.18, ease: "sine.inOut" }, tH + d + 0.18); }); }
  // chị Mai drags the card from "Cần làm" to "Đang làm" — her reaching arm travels with it
  tl.set($("mai-arm"), { rotation: -6, svgOrigin: "1772 918" }, 0);
  tl.to($("mai-arm"), { rotation: 0, svgOrigin: "1772 918", duration: 0.6, ease: E.move }, ${r2(tMove)});
  tl.to($("bcard"), { x: 210, duration: 0.6, ease: E.move }, ${r2(tMove)});
  tl.fromTo($("bcard"), { boxShadow: "0 6px 12px rgba(15,30,51,0.18)" }, { boxShadow: "0 16px 26px rgba(15,30,51,0.35)", duration: 0.3, yoyo: true, repeat: 1 }, ${r2(tMove)});
  pop($("de"), ${r2(tDe)}, 0.5);
  tl.to($("mai-eyes"), { scaleY: 0.1, svgOrigin: "1860 716", duration: 0.06, yoyo: true, repeat: 1 }, ${r2(D - 1.2)});`;
    } },

  ask: { start: { cam: CAM.mai, zoom: { s: 1, x: 560, y: 640 }, hands: 1, phone: 0 }, clock: "9:05", tag: SB.scenes[2].onScreenText,
    screen: ticket({ compact: true }) + groupChat(), world: sticky({ calc: "hidden" }), board: board({ cardIn: "doing" }),
    script: (f, D) => {
      const t1 = cue(3, "210", 1, 1.6), t2 = cue(3, "dùng", 1, 2.4), t3 = cue(3, "được", 1, 3.2), tAsk = cue(3, "chưa", 1, 4.2);
      const tSend = Math.min(D - 0.6, vEnd(3) - 0.2);
      return `
  pan(${CAM.mon}, 0, 0.9); hands(0, 0.5, 0.5);
  zoom(1.12, 0.9, 1.4, 760, 760);
  tl.set($("calc"), { opacity: 1 }, 0); tl.set([$("c1"), $("c2"), $("c3")], { opacity: 0 }, 0);
  ${[[1, "t1"], [2, "t2"], [3, "t3"]].map(([i, v]) => `tl.fromTo($("c${i}"), { opacity: 0, clipPath: "inset(0 100% 0 0)" }, { opacity: 1, clipPath: "inset(0 0% 0 0)", duration: 0.5, ease: "none" }, ${r2({ t1, t2, t3 }[v])});`).join("\n  ")}
  zoom(1.08, ${r2(tAsk - 0.2)}, 1.0, 300, 760);
  tl.fromTo($("chat"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.4, ease: E.enter }, ${r2(tAsk - 0.3)});
  tl.fromTo($("typing"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: ${r2(Math.max(0.6, tSend - tAsk - 0.2))}, ease: "steps(6)" }, ${r2(tAsk)});
  typing(${r2(tAsk)}, ${r2(Math.max(0.6, tSend - tAsk - 0.2))});
  tl.set($("typing"), { opacity: 0, display: "none" }, ${r2(tSend)});
  tl.fromTo($("msg1"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3, ease: E.enter }, ${r2(tSend)});`;
    } },

  answer: { start: { cam: CAM.mon, zoom: { s: 1.08, x: 300, y: 760 }, hands: 0, phone: 0 }, clock: "9:05", tag: SB.scenes[3].onScreenText,
    screen: ticket({ compact: true }) + groupChat(), world: sticky({ calc: "shown" }), board: board({ cardIn: "doing" }),
    overlay: `<div id="$Pname" class="$Pname" style="left:250px;top:1268px;opacity:0;">Chị Mai · trưởng nhóm kiểm thử</div>`,
    script: (f, D) => {
      const tBack = Math.max(2.3, Math.min(D - 1.7, cue(4, "chị", 1, 2.0) + 0.6));
      return `
  tl.set($("msg1"), { opacity: 1 }, 0); tl.set($("typing"), { opacity: 0, display: "none" }, 0);
  zoom(1, 0, 0.5); hands(1, 0, 0.45);
  pan(${CAM.mai}, 0.05, 0.8);
  tl.fromTo($("mai-head"), { rotation: 5, svgOrigin: "1860 820" }, { rotation: 0, duration: 0.4, ease: E.enter }, 0.75);
  tl.to($("mai-smile"), { opacity: 0, duration: 0.1 }, 0.8); tl.to($("mai-laugh"), { opacity: 1, duration: 0.1 }, 0.8);
  fadeIn($("name"), 0.85);
  tl.to($("mai-head"), { rotation: -3, y: 8, svgOrigin: "1860 820", duration: 0.18, ease: "sine.inOut" }, 1.0);
  tl.to($("mai-head"), { rotation: 0, y: 0, duration: 0.18, ease: "sine.inOut" }, 1.18);
  pop($("mai-thumb"), 1.2, 0.5);
  // closer crop than the standing shots: face + thumbs-up
  zoom(1.22, 0.85, 0.9, 560, 820);
  zoom(1, ${r2(tBack - 0.15)}, 0.45, 560, 820);
  fadeOut($("name"), ${r2(tBack - 0.2)}, 0.2);
  pan(${CAM.mon}, ${r2(tBack)}, 0.8); hands(0, ${r2(tBack + 0.4)}, 0.4);
  fadeOut($("chat"), ${r2(tBack + 0.4)}, 0.3);
  fadeIn($("tnote"), ${r2(tBack + 0.6)}, 0.4, 8);
  pop($("stick"), ${r2(tBack + 0.85)}, 0.4);`;
    } },

  guess: { start: { cam: CAM.mon, zoom: { s: 1, x: 540, y: 640 }, hands: 0, phone: 0 }, clock: "10:00", tag: SB.scenes[4].onScreenText,
    screen: numberLine(), world: "",
    script: (f, D) => `
  zoom(1.1, 0.1, 1.6, 540, 560);
  tl.from($("plan"), { opacity: 0, duration: 0.3 }, 0);
  // the cursor wanders between the five chips (viewer guesses)
  tl.fromTo($("cursor"), { x: 0, y: 0 }, { x: -280, y: -150, duration: 0.8, ease: E.move }, 0.4);
  tl.to($("cursor"), { x: 260, y: -150, duration: 0.9, ease: E.move }, 1.25);
  tl.to($("cursor"), { x: -120, y: -60, duration: 0.8, ease: E.move }, 2.2);
  tl.to($("cursor"), { x: 120, y: -60, duration: 0.7, ease: E.move }, 3.05);
  breathe(0.2, ${D});` },

  checks: { start: { cam: CAM.mon, zoom: { s: 1.1, x: 540, y: 560 }, hands: 0, phone: 0 }, clock: "10:00", tag: SB.scenes[5].onScreenText,
    screen: numberLine(), world: "",
    script: (f, D) => {
      const t199 = cue(6, "199", 1, 2.0), t200 = cue(6, "200", 1, 2.8), tMa = cue(6, "mã", 1, 3.8);
      return `
  tl.set($("cursor"), { x: 120, y: -60 }, 0);
  tl.to([$("c100"), $("c150"), $("c500")], { opacity: 0.0, y: -40, duration: 0.4, ease: E.exit, stagger: 0.06 }, 0.2);
  fadeOut($("cursor"), 0.2, 0.3);
  // 199 / 200 hug the mark (axis mark at x = 72 + 320 = 392)
  tl.to($("c199"), { x: -26, y: 66, duration: 0.6, ease: E.move }, 0.45);
  tl.to($("c200"), { x: -56, y: 66, duration: 0.6, ease: E.move }, 0.45);
  zoom(1.14, 0.6, 1.6, 540, 760);
  fadeIn($("l1"), ${r2(t199)}, 0.3, 8); typing(${r2(t199)}, 0.5);
  fadeIn($("l2"), ${r2(t200)}, 0.3, 8); typing(${r2(t200)}, 0.5);
  fadeIn($("l3"), ${r2(tMa)}, 0.3, 8); typing(${r2(tMa)}, 0.5);
  pop($("lq"), ${r2(tMa + 0.6)}, 0.5);`;
    } },

  // onScreenText "12:00 Cơm trưa · 15:00 Bản thử mới" is shown in its two halves: the 15:00 half only at the jump
  routine: { start: { cam: CAM.mon, zoom: { s: 1.14, x: 540, y: 760 }, hands: 0, phone: 0 }, clock: null, menuClock: "15:00", tag: SB.scenes[6].onScreenText.split(" · ")[0],
    screen: numberLine() + banner(), world: "",
    phone: tracking(),
    overlay: `<div id="$Plunch" class="$Plunchset" style="opacity:0;">
      <div style="position:absolute;left:60px;top:40px;font-size:34px;font-weight:700;color:${C.muted};">Cơm trưa cả nhóm</div>
      <div id="$Plb1" style="position:absolute;left:60px;top:170px;">${lunchBox("chị Mai", C.warn)}</div>
      <div id="$Plb2" style="position:absolute;left:425px;top:150px;">${lunchBox("anh Tú", C.err)}</div>
      <div id="$Plb3" style="position:absolute;left:790px;top:170px;">${lunchBox("mình", C.teal)}</div></div>`,
    script: (f, D) => {
      const t3 = cue(7, "3", 1, 3.4);
      return `
  tl.set([$("l1"), $("l2"), $("l3"), $("lq")], { opacity: 1 }, 0);
  tl.set($("c100"), { opacity: 0 }, 0); tl.set($("c150"), { opacity: 0 }, 0); tl.set($("c500"), { opacity: 0 }, 0); tl.set($("cursor"), { opacity: 0 }, 0);
  tl.set($("c199"), { x: -26, y: 66 }, 0); tl.set($("c200"), { x: -56, y: 66 }, 0);
  // 12:00 — one clean lunch beat: the desk with three lunch boxes, my phone tracking our order
  tl.set($("dimmer"), { backgroundColor: "rgba(7,13,23,0.9)" }, 0);
  tl.set($("phone"), { scale: 0.62, transformOrigin: "540px 1920px" }, 0);
  hands(1, 0, 0.3); phoneUp(0, 0.45);
  tl.fromTo($("lunch"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.05);
  ${[1, 2, 3].map((i) => `tl.fromTo($("lb${i}"), { y: -50 }, { y: 0, duration: 0.4, ease: E.pop }, ${r2(0.5 + i * 0.18)});`).join("\n  ")}
  tl.fromTo($("progbar"), { width: "20%" }, { width: "62%", duration: ${r2(Math.max(1, t3 - 1))}, ease: E.move }, 0.8);
  // 15:00 — hard cut back to the desk; the new test build arrives
  tl.set($("lunch"), { opacity: 0 }, ${r2(t3)});
  tl.set($("phone"), { opacity: 0, y: 1500 }, ${r2(t3)}); tl.set($("dimmer"), { opacity: 0 }, ${r2(t3)}); tl.set($("zoom"), { filter: "blur(0px)" }, ${r2(t3)});
  hands(0, ${r2(t3)}, 0.3);
  setText($("tag"), ${JSON.stringify(SB.scenes[6].onScreenText.split(" · ")[1])}, ${r2(t3)}); pulse($("tag"), ${r2(t3)});
  tl.fromTo($("banner"), { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: 0.35, ease: E.enter }, ${r2(t3 + 0.1)});
  zoom(1.12, ${r2(t3)}, 1.4, 540, 340);`;
    } },

  found: { start: { cam: CAM.mon, zoom: { s: 1.12, x: 540, y: 340 }, hands: 0, phone: 0 }, clock: "15:00", tag: SB.scenes[7].onScreenText,
    hudIn: () => Math.max(1.8, cue(8, "miễn", 1, 2.4) - 0.1),
    screen: numberLine() + banner(), world: "",
    phone: cart({ pre: true }),
    overlay: `${sticky().replace('class="$Psticky"', 'class="$Psticky" style="left:620px;top:1175px;width:400px;height:260px;opacity:0;"')}
      <svg id="$Parrow2" width="200" height="200" viewBox="0 0 200 200" style="position:absolute;left:745px;top:1020px;opacity:0;transform:scale(0.75);"><path id="$Parrowp" d="M120 190 C 90 140 110 70 170 30" stroke="${C.warn}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M140 30 L172 26 L166 60" stroke="${C.warn}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    script: (f, D) => {
      const tFree = Math.max(1.8, cue(8, "miễn", 1, 2.4) - 0.1), tSang = cue(8, "đúng", 1, 3.6);
      return `
  tl.set($("banner"), { opacity: 1 }, 0); tl.set([$("l1"), $("l2"), $("l3"), $("lq")], { opacity: 1 }, 0);
  ${["c100", "c150", "c500", "cursor"].map((x) => `tl.set($("${x}"), { opacity: 0 }, 0);`).join(" ")}
  tl.set($("c199"), { x: -26, y: 66 }, 0); tl.set($("c200"), { x: -56, y: 66 }, 0);
  hands(1, 0, 0.35); phoneUp(0, 0.55);
  pop($("pt1"), 0.6, 0.5); pop($("pt2"), 0.9, 0.5);
  tl.to($("ppre"), { opacity: 0.45, duration: 0.3 }, 1.2);
  // the wow: circle the free-shipping line, push in on it
  tl.fromTo($("ring"), { opacity: 0, scale: 1.25 }, { opacity: 1, scale: 1, duration: 0.4, ease: E.enter }, ${r2(tFree)});
  tl.to($("feev"), { color: "${C.warn}", duration: 0.2 }, ${r2(tFree)});
  tl.to($("phone"), { scale: 1.1, transformOrigin: "540px 240px", duration: 1.2, ease: E.camera }, ${r2(tFree - 0.1)});
  // the morning sticky slides in, arrow links it to the ring
  gsap.set($("sticky"), { rotation: -5 });
  tl.fromTo($("sticky"), { opacity: 0, x: 420 }, { opacity: 1, x: 0, duration: 0.5, ease: E.enter }, ${r2(tSang - 0.1)});
  tl.fromTo($("arrow2"), { opacity: 0 }, { opacity: 1, duration: 0.01 }, ${r2(tSang + 0.35)});
  tl.fromTo($("arrowp"), { strokeDasharray: 260, strokeDashoffset: 260 }, { strokeDashoffset: 0, duration: 0.4, ease: E.enter }, ${r2(tSang + 0.35)});`;
    } },

  pushback: { start: { cam: CAM.mon, zoom: { s: 1, x: 540, y: 640 }, hands: 0, phone: 0 }, clock: "15:10", tag: SB.scenes[8].onScreenText,
    screen: dmChat(`<div class="$Pmsg $Pmine $Pbig">Anh ơi, đơn còn 190.000đ sau mã vẫn được miễn phí giao hàng ạ</div>
      <div id="$Preply" class="$Pmsg $Ptheirs $Pbig" style="opacity:0;">Anh thử rồi, phí giao vẫn đúng mà em!</div>
      <div id="$Pshrug" style="align-self:flex-start;opacity:0;margin-left:20px;">${tuShrug("$Pshrugi")}</div>`),
    world: "", overlay: `<div id="$Pbq" class="$Pbigq" style="left:410px;top:1070px;">?</div>`,
    script: (f, D) => `
  tl.from($("dm"), { opacity: 0, duration: 0.15 }, 0);
  tl.fromTo($("reply"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.25, ease: E.enter }, 0.05);
  pop($("shrug"), 0.35, 0.5);
  zoom(1.14, 0, 0.8, 540, 560);
  // hands freeze; the big question mark (who is right?) lands early in the beat
  tl.fromTo($("bq"), { opacity: 0, scale: 0.6 }, { opacity: 0.85, scale: 1, duration: 0.4, ease: E.pop }, 0.5);` },

  doubt: { start: { cam: CAM.mon, zoom: { s: 1.14, x: 540, y: 560 }, hands: 0, phone: 0 }, clock: "15:10", tag: SB.scenes[9].onScreenText,
    screen: dmChat(`<div class="$Pmsg $Pmine $Pbig">Anh ơi, đơn còn 190.000đ sau mã vẫn được miễn phí giao hàng ạ</div>
      <div class="$Pmsg $Ptheirs $Pbig">Anh thử rồi, phí giao vẫn đúng mà em!</div>`),
    world: "", phone: cart({ time: "15:10" }),
    overlay: `<div id="$Psteps" class="$Psteps" style="opacity:0;"><div id="$Ps1" class="$Pstep">1. Thêm món 210.000đ</div><div id="$Ps2" class="$Pstep">2. Nhập mã giảm 20.000đ</div><div id="$Ps3" class="$Pstep">3. Xem phí giao hàng</div></div>`,
    script: (f, D) => {
      const tStart = cue(10, "làm", 1, 1.4), tSlow = cue(10, "chậm", 1, 2.2), tStill = Math.max(tSlow + 0.9, cue(10, "vẫn", 1, 3.0));
      return `
  hands(1, 0, 0.35); phoneUp(0.05, 0.55);
  tl.set([$("crow2"), $("crow3"), $("fee")], { opacity: 0.15 }, 0);
  tl.to($("phone"), { scale: 1.06, transformOrigin: "540px 240px", duration: ${r2(D - 0.4)}, ease: "none" }, 0.3);
  fadeIn($("steps"), ${r2(Math.max(0.6, tStart - 0.3))});
  tl.to($("s1"), { opacity: 1, duration: 0.3 }, ${r2(tStart)});
  tl.to($("s2"), { opacity: 1, duration: 0.3 }, ${r2(tSlow)}); tl.to($("crow2"), { opacity: 1, duration: 0.3 }, ${r2(tSlow)}); tl.to($("crow3"), { opacity: 1, duration: 0.3 }, ${r2(tSlow + 0.2)});
  tl.to($("s3"), { opacity: 1, duration: 0.3 }, ${r2(tStill - 0.4)}); tl.to($("fee"), { opacity: 1, duration: 0.3 }, ${r2(tStill - 0.4)});
  tl.to($("feev"), { color: "${C.warn}", duration: 0.2 }, ${r2(tStill)});
  tl.fromTo($("ring"), { opacity: 0, scale: 1.25 }, { opacity: 1, scale: 1, duration: 0.4, ease: E.enter }, ${r2(tStill)});`;
    } },

  report: { start: { cam: CAM.mon, zoom: { s: 1, x: 540, y: 620 }, hands: 1, phone: 1 }, clock: "15:20", tag: SB.scenes[10].onScreenText,
    screen: bugReport(), world: "", phone: cart({ circled: true, time: "15:10" }),
    script: (f, D) => {
      const tB = cue(11, "các", 1, 2.0), tM = cue(11, "mong", 1, 2.8), tT = cue(11, "thực", 1, 3.3), tA = cue(11, "ảnh", 1, 3.9);
      return `
  tl.set($("feev"), { color: "${C.warn}" }, 0);
  phoneDown(0, 0.5); hands(0, 0.3, 0.4);
  zoom(1.14, 0.4, ${r2(D - 0.6)}, 540, 620);
  fadeIn($("r1"), 0.5, 0.3, 8); typing(0.5, ${r2(Math.max(0.6, tB - 0.6))});
  fadeIn($("r2"), ${r2(tB)}, 0.3, 8); typing(${r2(tB)}, 0.6);
  fadeIn($("r3"), ${r2(tM)}, 0.3, 8); fadeIn($("r4"), ${r2(tT)}, 0.3, 8); pop($("r5"), ${r2(tA)}, 0.6);
  tl.from($("sendbtn"), { opacity: 0, duration: 0.2 }, 0);
  tl.fromTo($("sendbtn"), { scale: 1 }, { scale: 0.9, duration: 0.08, yoyo: true, repeat: 1 }, ${r2(Math.min(D - 0.5, vEnd(11) + 0.05))});
  tl.to($("sendbtn"), { backgroundColor: "${C.ok}", duration: 0.2 }, ${r2(Math.min(D - 0.4, vEnd(11) + 0.15))});
  setText($("sendbtn"), "Đã gửi", ${r2(Math.min(D - 0.4, vEnd(11) + 0.15))});
  [0, 1, 2, 3, 4].forEach(i => tl.set($("r" + (i + 1)), { opacity: 0 }, 0));` },
    },

  repro: { start: { cam: CAM.mon, zoom: { s: 1.14, x: 540, y: 620 }, hands: 0, phone: 0 }, clock: "15:30", tag: SB.scenes[11].onScreenText,
    screen: dmChat(`<div class="$Pmsg $Pmine" style="font-size:30px;">Phiếu báo lỗi: Đơn còn 190.000đ sau mã giảm vẫn được miễn phí giao hàng</div>
      <div id="$Pshot2" style="align-self:flex-start;display:flex;gap:16px;align-items:flex-end;opacity:0;">
        <div style="width:270px;border-radius:24px;background:#0E1A2C;border:4px solid #2C4262;padding:14px 16px;display:flex;flex-direction:column;gap:6px;font-size:21px;font-weight:700;color:${C.text};" data-layout-ignore>
          <div style="font-size:20px;color:${C.muted};">Giỏ hàng · Bản thử</div>
          <div style="display:flex;justify-content:space-between;"><span>Món ăn</span><span>210.000đ</span></div>
          <div style="display:flex;justify-content:space-between;"><span>Mã giảm</span><span style="color:${C.teal}">−20.000đ</span></div>
          <div style="display:flex;justify-content:space-between;"><span>Tạm tính</span><span>190.000đ</span></div>
          <div style="display:flex;justify-content:space-between;border:4px solid ${C.warn};border-radius:12px;padding:2px 8px;color:${C.warn};"><span>Phí giao</span><span>Miễn phí</span></div></div>
        ${sheepIcon("$Psheep")}</div>
      <div id="$Preply2" class="$Pmsg $Ptheirs $Pbig" style="opacity:0;">À, anh quên nhập mã! Ra lỗi rồi. Phiếu rõ quá, cảm ơn em.</div>`),
    world: "",
    script: (f, D) => `
  tl.from($("dm"), { opacity: 0, duration: 0.25 }, 0);
  tl.fromTo($("shot2"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.35, ease: E.enter }, 0.15);
  pop($("sheep"), 0.5, 0.5);
  tl.fromTo($("reply2"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.35, ease: E.enter }, ${r2(Math.max(0.7, cue(12, "anh", 1, 0.8)))});
  breathe(0.2, ${D});` },

  fix: { start: { cam: CAM.mon, zoom: { s: 1.14, x: 540, y: 620 }, hands: 0, phone: 0 }, clock: "17:00", tag: SB.scenes[12].onScreenText,
    screen: dmChat(`<div class="$Pmsg $Ptheirs $Pbig" style="opacity:0.55;">À, anh quên nhập mã! Ra lỗi rồi. Phiếu rõ quá, cảm ơn em.</div>
      <div id="$Pfixmsg" style="align-self:flex-start;display:flex;gap:14px;align-items:center;opacity:0;"><div class="$Pmsg $Ptheirs $Pbig" style="max-width:none;">Anh sửa xong rồi, em thử lại nhé!</div>${thumbIcon("$Pthumb")}</div>`),
    world: "", phone: rerun(),
    script: (f, D) => {
      const tRun = Math.max(1.8, cue(13, "mình", 1, 2.2) - 0.2), t190 = cue(13, "190", 1, 4.0), tOk = cue(13, "đạt", 1, 5.6);
      const t1 = r2(tRun + 0.6), t2 = r2(tRun + 1.0);
      return `
  pulse($("clockpill"), 0.05);
  tl.fromTo($("fixmsg"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.35, ease: E.enter }, 0.2);
  pop($("thumb"), 0.55, 0.5);
  hands(1, ${r2(tRun - 0.3)}, 0.35); phoneUp(${r2(tRun - 0.2)}, 0.55);
  pop($("rt1"), ${t1}, 0.5); pop($("rt2"), ${t2}, 0.5);
  tl.fromTo($("rfee"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, ${r2(t190)});
  tl.to($("rq"), { opacity: 0, scale: 0.6, duration: 0.25, ease: E.exit }, ${r2(tOk - 0.15)});
  pop($("rt3"), ${r2(tOk)}, 0.4);
  tl.to($("rr3"), { boxShadow: "0 0 0 6px ${C.ok}", duration: 0.3 }, ${r2(tOk)});
  tl.to($("phone"), { scale: 1.06, transformOrigin: "540px 1000px", duration: 1.4, ease: E.camera }, ${r2(tRun + 0.2)});`;
    } },

  takeaway: { start: { cam: CAM.mon, zoom: { s: 1, x: 540, y: 620 }, hands: 1, phone: 1 }, clock: "17:30", tag: SB.scenes[13].onScreenText, maiStanding: true,
    screen: ticket({ answered: true }), world: sticky({ calc: "shown", done: true }), board: board({ cardIn: "doing" }),
    phone: rerun(),
    overlay: `<div id="$Pp1" class="$Ppill3" style="left:50px;top:690px;opacity:0;">Đọc kỹ</div>
      <div id="$Pp2" class="$Ppill3" style="left:50px;top:820px;opacity:0;">Hỏi sớm</div>
      <div id="$Pp3" class="$Ppill3" style="left:50px;top:950px;opacity:0;">Báo rõ</div>
      <div id="$Pteam" class="$Pteam" style="top:1170px;opacity:0;"><div class="$Pavs"><div>${avatar("minh", 190)}mình</div><div>${avatar("mai", 190)}chị Mai</div><div>${avatar("tu", 190)}anh Tú</div></div><b>Cả đội cùng thắng</b></div>`,
    script: (f, D) => {
      const tD = cue(14, "đọc", 1, 2.2), tH = cue(14, "hỏi", 1, 2.7), tB = cue(14, "báo", 1, 3.2), tC = cue(14, "cả", 1, 5.0);
      return `
  ${["rt1", "rt2", "rt3"].map((x) => `tl.set($("${x}"), { opacity: 1 }, 0);`).join(" ")} tl.set($("rq"), { opacity: 0 }, 0); tl.set($("rfee"), { opacity: 1 }, 0);
  phoneDown(0, 0.45);
  pan(${CAM.mai}, 0.3, 1.0);
  tl.to($("bcard"), { x: 210, duration: 0.6, ease: E.move }, 1.3);
  // she lets the card go to "Xong", then points at the three habits as they pop
  tl.to($("mai-arm"), { rotation: -32, svgOrigin: "1772 918", duration: 0.6, ease: E.move }, ${r2(Math.max(1.95, tD - 0.45))});
  tl.to($("mai-smile"), { opacity: 0, duration: 0.1 }, 1.6); tl.to($("mai-laugh"), { opacity: 1, duration: 0.1 }, 1.6);
  pop($("p1"), ${r2(tD)}, 0.6); pop($("p2"), ${r2(tH)}, 0.6); pop($("p3"), ${r2(tB)}, 0.6);
  tl.to($("dimmer"), { opacity: 0.75, duration: 0.4 }, ${r2(tC - 0.3)});

  fadeIn($("team"), ${r2(tC - 0.1)}, 0.5, 30);`;
    } },

  question: { start: { cam: CAM.mai, zoom: { s: 1, x: 560, y: 640 }, hands: 1, phone: 0 }, clock: null, menuClock: "17:30", tag: null, maiStanding: true,
    screen: ticket({ answered: true }), world: sticky({ blank: true }), board: board({ cardIn: "done" }),
    overlay: `<div id="$Pq" class="$Pqcard" style="top:1170px;opacity:0;">${esc(SB.scenes[14].onScreenText)}</div>`,
    script: (f, D) => `
  tl.fromTo($("q"), { opacity: 0, y: 40, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: E.pop }, ${r2(Math.max(1.3, cue(15, "bạn", 2, 1.4)))});
  tl.set($("dimmer"), { opacity: 0.75 }, 0); tl.to($("dimmer"), { opacity: 0, duration: 0.4 }, 0.1);
  pan(${CAM.mon}, 0.1, 0.9); hands(0, 0.6, 0.4);
  tl.set($("sticky"), { opacity: 0 }, 0);
  zoom(1.14, 0.8, 1.6, 560, 640);
  tl.fromTo($("sticky"), { opacity: 0, scale: 1.3, rotation: 6 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.4, ease: E.pop }, 1.1);
  breathe(1.2, ${D});` },
};

// ── SFX (repo assets/audio/sfx, CC0; copied to ./assets/sfx) ────────────────────
// [cue name, frame-relative start, duration, volume]; files chosen per cue, volumes
// set from each file's peak level so all effects sit well under the narration.
const SFXF = {
  pop: ["soft-pop--freesound-447910.mp3", 0.24, 0.2],
  chair: ["chair-swivel--freesound-125139.mp3", 0.56, 1.0],
  whoosh: ["whoosh--freesound-585257.mp3", 0.45, 0.22],
  pen: ["pen-strike--freesound-667399.mp3", 0.49, 1.0],
  typing: ["keyboard-typing--freesound-447909.mp3", 3.8, 0.4],
  ting: ["notification--freesound-740423.mp3", 0.32, 0.15],
  clock: ["clock-tick--freesound-212181.mp3", 3.98, 0.9],
  tock: ["clock-tick--freesound-403001.mp3", 2.0, 0.9],
  tap: ["kenney/tap--kenney-interface-sounds-click_001.ogg", 0.1, 0.6],
  chime: ["success-chime--freesound-538147.mp3", 1.6, 0.4],
  beep: ["error-beep--freesound-145287.mp3", 0.37, 0.18],
  huh: ["comedic-huh--freesound-812300.mp3", 0.35, 0.13],
  heart: ["heartbeat--freesound-22440.mp3", 0.66, 0.08],
};
const SFX = {
  hook: () => [["pop", 0.62]],
  standup: () => [["chair", 0.15], ["whoosh", Math.max(2.0, cue(2, "nhận", 1, 2.2))], ["pop", cue(2, "dễ", 1, 3.6)]],
  ask: (f, D) => { const tAsk = cue(3, "chưa", 1, 4.2), tSend = Math.min(D - 0.6, vEnd(3) - 0.2);
    return [["pen", cue(3, "210", 1, 1.6)], ["pen", cue(3, "dùng", 1, 2.4)], ["pen", cue(3, "được", 1, 3.2)], ["typing", tAsk, Math.max(0.6, tSend - tAsk - 0.2)], ["ting", tSend]]; },
  answer: (f, D) => { const tBack = Math.max(2.3, Math.min(D - 1.7, cue(4, "chị", 1, 2.0) + 0.6)); return [["ting", tBack + 0.6], ["pop", tBack + 0.85]]; },
  guess: (f, D) => [["clock", 0.2, D - 0.3], ["tock", 0.95, Math.min(2.0, D - 1.0)], ["tock", 2.95, D - 3.0]],
  checks: () => [["typing", cue(6, "199", 1, 2.0), 0.5], ["pen", cue(6, "199", 1, 2.0) + 0.3], ["typing", cue(6, "200", 1, 2.8), 0.5], ["pen", cue(6, "200", 1, 2.8) + 0.3], ["typing", cue(6, "mã", 1, 3.8), 0.5], ["pen", cue(6, "mã", 1, 3.8) + 0.3]],
  routine: () => { const t3 = cue(7, "3", 1, 3.4); return [["tap", 0.6], ["pop", 0.68], ["pop", 0.86], ["pop", 1.04], ["ting", t3 + 0.15]]; },
  found: () => { const tFree = Math.max(1.8, cue(8, "miễn", 1, 2.4) - 0.1), tSang = cue(8, "đúng", 1, 3.6); return [["tap", 0.6], ["tap", 0.9], ["beep", tFree], ["whoosh", tSang - 0.1]]; },
  pushback: (f, D) => [["ting", 0.1], ["huh", Math.min(D - 0.4, vEnd(9) + 0.05)]],
  doubt: () => { const tStart = cue(10, "làm", 1, 1.4), tSlow = cue(10, "chậm", 1, 2.2), tStill = Math.max(tSlow + 0.9, cue(10, "vẫn", 1, 3.0));
    return [["heart", 0.4], ["heart", 1.2], ["heart", 2.0], ["heart", 2.8], ["tap", tStart], ["tap", tSlow], ["tap", tStill - 0.4], ["beep", tStill]]; },
  report: (f, D) => { const tA = cue(11, "ảnh", 1, 3.9); return [["typing", 0.5, Math.max(0.8, tA - 0.6)], ["whoosh", Math.min(D - 0.5, vEnd(11) + 0.05)]]; },
  repro: () => [["ting", 0.15], ["chime", cue(12, "cảm", 1, 2.2), 1.2]],
  fix: () => { const tRun = Math.max(1.8, cue(13, "mình", 1, 2.2) - 0.2); return [["ting", 0.2], ["tap", tRun + 0.6], ["tap", tRun + 1.0], ["tap", cue(13, "190", 1, 4.0)], ["chime", cue(13, "đạt", 1, 5.6), 1.4]]; },
  takeaway: () => [["whoosh", 1.3], ["pop", cue(14, "đọc", 1, 2.2)], ["pop", cue(14, "hỏi", 1, 2.7)], ["pop", cue(14, "báo", 1, 3.2)]],
  question: () => [["pop", 1.1]],
};
function buildSfx() {
  const out = [];
  for (const f of FRAMES) {
    for (const [k, at, dur, vol] of (SFX[f.scene.id]?.(f, f.D) ?? [])) {
      const [file, len, v] = SFXF[k];
      const d = r2(Math.min(dur ?? len, len, f.D - at));
      if (d <= 0.05) continue;
      out.push({ frame: f.n, cue: k, file: `assets/sfx/${file.split("/").pop()}`, source: file, offset_s: r2(at), duration_s: d, volume: vol ?? v });
    }
  }
  return out;
}
// Room-tone bed (channel-owned, self-generated: assets/audio/music/room-tone-bed--inhouse-tester-20261120.wav).
// tools/make-bed.sh cuts it to the video length and bakes the level: ~20 dB under the voice,
// dipping in the deliberate pauses (guess, payoff hold) and fading out on the end card.
const BED = "assets/bgm/bed.wav";
const holdOf = (id) => { const f = FRAMES.find((x) => x.scene.id === id); return f && f.voice ? [r2(f.start + f.off + f.voice.duration_s - 0.1), r2(f.start + f.D)] : null; };
writeFileSync(join(ROOT, "tools/bed-plan.json"), JSON.stringify({ total: TOTAL, dips: [holdOf("guess"), holdOf("found")].filter(Boolean), fadeOut: [r2(TOTAL - 1.0), TOTAL] }, null, 2) + "\n");
if (existsSync(join(ROOT, "audio_meta.json"))) {
  META.sfx = buildSfx();
  META.bgm = { path: BED, volume: 1, source: "assets/audio/music/room-tone-bed--inhouse-tester-20261120.wav", note: "level and dips baked in by tools/make-bed.sh" };
  META.bgm_pending = false;
  writeFileSync(join(ROOT, "audio_meta.json"), JSON.stringify(META, null, 2) + "\n");
  mkdirSync(join(ROOT, "assets/sfx"), { recursive: true });
  for (const rel of new Set(META.sfx.map((s) => s.source))) {
    const src = join(ROOT, "../../../assets/audio/sfx", rel), dst = join(ROOT, "assets/sfx", rel.split("/").pop());
    if (!existsSync(dst)) writeFileSync(dst, readFileSync(src));
  }
}

// ── captions ──────────────────────────────────────────────────────────────────
function captionGroups() {
  const groups = [];
  for (const f of FRAMES) {
    if (!f.voice) continue;
    let cur = null;
    const flush = () => { if (cur && cur.words.length) groups.push(cur); cur = null; };
    f.voice.words.forEach((w, i) => {
      if (!cur) cur = { frame: f.n, words: [] };
      // captions drop the quote marks (the voice change already shows who speaks)
      cur.words.push({ text: w.text.replace(/[“”"]/g, ""), start: r2(f.start + f.off + w.start), end: r2(f.start + f.off + w.end) });
      const chars = cur.words.map((x) => x.text).join(" ").length;
      const punct = /[,.!?…:;”]$/.test(w.text);
      const next = f.voice.words[i + 1];
      if (punct || cur.words.length >= 5 || chars >= 24 || (next && chars + next.text.length > 28)) flush();
    });
    flush();
  }
  // no one-word orphans: merge a single-word group into a neighbour in the same scene if the line
  // stays one line (≤ 24 chars), otherwise borrow the neighbour's nearest word (→ two 2+ word groups)
  const len = (x) => x.words.map((w) => w.text).join(" ").length;
  for (let i = 0; i < groups.length; i++) {
    const g = groups[i];
    if (g.words.length !== 1) continue;
    const prev = groups[i - 1]?.frame === g.frame ? groups[i - 1] : null;
    const next = groups[i + 1]?.frame === g.frame ? groups[i + 1] : null;
    const END = /[.!?…]$/;
    const prevOk = prev && !END.test(prev.words[prev.words.length - 1].text); // same sentence as g
    const nextOk = next && !END.test(g.words[0].text);
    if (prevOk && len(prev) + len(g) + 1 <= 24) { prev.words.push(...g.words); groups.splice(i--, 1); }
    else if (nextOk && len(next) + len(g) + 1 <= 24) { next.words.unshift(...g.words); groups.splice(i--, 1); }
    else if (/,$/.test(g.words[0].text)) continue; // a comma opener ("Trưa,") is a natural spoken chunk
    else if (prevOk && prev.words.length >= 3) g.words.unshift(prev.words.pop());
    else if (nextOk && next.words.length >= 3) g.words.push(next.words.shift());
  }
  return groups.map((g, i) => ({ ...g, id: i, start: g.words[0].start, end: g.words[g.words.length - 1].end }));
}
function captionsFile() {
  const G = captionGroups();
  return `<template id="captions-template" data-composition-id="captions" data-width="${W}" data-height="${H}">
<style>
${FONT_FACE}
#cap-root{position:absolute;inset:0;pointer-events:none;}
.cap-stage{position:absolute;left:0;right:0;top:1585px;height:220px;display:flex;align-items:center;justify-content:center;}
.cap-group{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:0;}
.cap-pill{max-width:960px;padding:16px 30px 20px;border-radius:22px;background:rgba(11,20,36,0.88);border:2px solid rgba(20,184,166,0.45);}
.cap-line{display:flex;flex-wrap:wrap;justify-content:center;gap:0.06em 0.28em;font-family:"Be Vietnam Pro";font-weight:800;font-size:56px;line-height:1.2;letter-spacing:-0.01em;}
.cap-w{display:inline-block;padding:0.02em 0.14em;border-radius:0.25em;color:rgba(245,239,228,0.55);}
.cap-w.on{color:${C.ink};background:${C.teal};}
.cap-w.done{color:${C.text};}
</style>
<div id="cap-root" data-composition-id="captions" data-timeline-locked data-start="0" data-duration="${TOTAL}" data-width="${W}" data-height="${H}">
  <div id="cap-stage" class="cap-stage">
${G.map((g) => `    <div id="cap-g${g.id}" class="cap-group"><div class="cap-pill"><div class="cap-line">${g.words.map((w, j) => `<span id="cap-w${g.id}-${j}" class="cap-w">${esc(w.text)}</span>`).join("")}</div></div></div>`).join("\n")}
  </div>
</div>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
<script>
(function () {
  var G = ${JSON.stringify(G.map((g) => ({ id: g.id, frame: g.frame, start: g.start, end: g.end, words: g.words.map((w) => [w.start, w.end]) })))};
  var tl = gsap.timeline({ paused: true });
  G.forEach(function (g, i) {
    var el = document.getElementById("cap-g" + g.id);
    var next = G[i + 1];
    var end = next ? (next.frame === g.frame ? next.start - 0.04 : Math.min(next.start - 0.04, g.end + 0.5)) : Math.min(${TOTAL}, g.end + 0.6);
    var prev = G[i - 1];
    var prevEnd = prev ? (prev.frame === g.frame ? g.start : Math.min(g.start, prev.end + 0.5)) : 0;
    tl.set(el, { opacity: 1 }, Math.max(0, prevEnd, g.start - 0.04));
    tl.set(el, { opacity: 0 }, end);
    g.words.forEach(function (w, j) {
      var wEl = document.getElementById("cap-w" + g.id + "-" + j);
      tl.set(wEl, { className: "cap-w on" }, w[0]);
      tl.set(wEl, { className: "cap-w done" }, j + 1 < g.words.length ? g.words[j + 1][0] : w[1]);
    });
  });
  window.__timelines = window.__timelines || {};
  window.__timelines["captions"] = tl;
})();
</script>
</template>
`;
}

// ── index.html ────────────────────────────────────────────────────────────────
function indexFile() {
  const blocks = FRAMES.map((f) => `
      <div id="el-${f.id}" class="scene" data-composition-id="${f.id}" data-composition-src="compositions/frames/${f.id}.html" data-start="${f.start}" data-duration="${f.D}" data-track-index="1"></div>${f.voice ? `
      <audio id="el-${f.id}-voice" src="${f.voice.path.replace("assets/voice/", "assets/voice-norm/")}" data-start="${r2(f.start + f.off)}" data-duration="${r2(f.voice.duration_s)}" data-track-index="10" data-volume="1"></audio>` : ""}`).join("\n");
  const bed = existsSync(join(ROOT, BED)) ? `
      <audio id="bgm-bed" src="${BED}" data-start="0" data-duration="${TOTAL}" data-track-index="9" data-volume="1"></audio>` : "";
  const sfx = bed + (META.sfx ?? []).map((s, k) => {
    const f = FRAMES[s.frame - 1];
    return `
      <audio id="sfx-${k}" src="${s.file}" data-start="${r2(f.start + s.offset_s)}" data-duration="${r2(s.duration_s)}" data-track-index="${20 + k}" data-volume="${s.volume}"></audio>`;
  }).join("");
  return `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=${W}, height=${H}" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: ${W}px; height: ${H}px; overflow: hidden; background: #000; }
      #root { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; background: ${C.bg}; }
      .scene { position: absolute; inset: 0; width: 100%; height: 100%; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${TOTAL}" data-width="${W}" data-height="${H}">
${blocks}
${sfx}
      <div id="el-captions" data-track-kind="captions" class="scene" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" data-duration="${TOTAL}" data-track-index="2"></div>
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`;
}

// ── write ─────────────────────────────────────────────────────────────────────
const outDir = join(ROOT, "compositions", "frames");
mkdirSync(outDir, { recursive: true });
for (const f of FRAMES) {
  const spec = SPECS[f.scene.id];
  if (!spec) throw new Error(`no spec for scene ${f.scene.id}`);
  writeFileSync(join(outDir, `${f.id}.html`), frameFile(f, spec));
}
writeFileSync(join(ROOT, "compositions", "captions.html"), captionsFile());
writeFileSync(join(ROOT, "index.html"), indexFile());
console.log(FRAMES.map((f) => `${f.id.padEnd(14)} start ${String(f.start).padStart(5)}  dur ${f.D}  voice ${f.voice ? r2(f.voice.duration_s) : "-"}`).join("\n"));
console.log(`total ${TOTAL}s · ${META.voices.length ? "cues from audio_meta.json" : "WARN: no audio_meta.json, fallback cues"} · sfx ${(META.sfx ?? []).length}`);
