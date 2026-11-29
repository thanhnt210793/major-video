#!/usr/bin/env node
// Generates the whole HyperFrames project for "it/tester-sau-ngay-phat-hanh":
//   compositions/frames/NN-<id>.html, compositions/captions.html, index.html, audio_meta.json sfx[]
// from content/<slug>/storyboard.json and audio_meta.json (voice word timings → cues + captions).
// Pattern from videos/it/tester-ngay-binh-thuong/tools/gen.mjs (same series), with:
//   - a redrawn phone + phone-holding hands (fingers wrap behind the phone, thumbs attached),
//   - a top-down "test phones on the desk" layer, bà nội (video call + memory bubble),
//   - per-scene tail pads, an in-house room-tone bed (tools/make-bed.mjs) and peak-normalised SFX.
//   node tools/gen.mjs            (run from videos/it/tester-sau-ngay-phat-hanh)

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

const ROOT = process.cwd();
const SLUG = "it/tester-sau-ngay-phat-hanh";
const SB = JSON.parse(readFileSync(join(ROOT, `../../../content/${SLUG}/storyboard.json`), "utf8"));
const META = existsSync(join(ROOT, "audio_meta.json")) ? JSON.parse(readFileSync(join(ROOT, "audio_meta.json"), "utf8")) : { voices: [], sfx: [] };
const OVR = existsSync(join(ROOT, "tools/timing-overrides.json")) ? JSON.parse(readFileSync(join(ROOT, "tools/timing-overrides.json"), "utf8")) : {};
for (const v of META.voices) { const o = OVR[String(v.frame)]; if (o && o.length === v.words.length) v.words.forEach((w, i) => { w.start = o[i][0]; w.end = o[i][1]; }); }
const STYLE = JSON.parse(readFileSync(join(ROOT, "../../../assets/style.json"), "utf8"));
const W = 1080, H = 1920;
const PAL = STYLE.palette;
const C = { bg: PAL.navy, soft: PAL.navySoft, teal: PAL.teal, text: PAL.offWhite, warn: PAL.warning, err: PAL.error, ok: PAL.success,
  muted: "#B8C4D3", dim: "#8796A9", desk: "#22344F", deskEdge: "#2C4262", ink: "#0F1E33", paper: "#FBF6EC", panel: "#0B1424", panel2: "#16263D" };
const E = STYLE.motion.ease;

const norm = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const r2 = (n) => Math.round(n * 100) / 100;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// ── timing ────────────────────────────────────────────────────────────────────
const VO_OFF = { hook: 0.05 };
const VO_DEFAULT = 0.15;
// silence after the voice before the cut (deliberate holds are longer)
const PAD = { hook: 0.4, smoke: 0.45, relief: 0.5, feedback: 0.8, puzzle: 0.5, insight: 0.55, found: 0.7, why: 0.5, mai: 0.6,
  report: 0.5, confirm: 0.7, "ba-noi": 0.6, payoff: 1.1, takeaway: 0.7, question: 1.5 };
const FRAMES = SB.scenes.map((s, i) => {
  const n = i + 1;
  const v = META.voices.find((x) => x.frame === n);
  const off = VO_OFF[s.id] ?? VO_DEFAULT;
  const D = r2(v ? off + v.duration_s + (PAD[s.id] ?? 0.45) : s.duration);
  return { n, id: `${String(n).padStart(2, "0")}-${s.id}`, scene: s, voice: v, off, D };
});
let acc = 0;
for (const f of FRAMES) { f.start = r2(acc); acc = r2(acc + f.D); }
const TOTAL = acc;
const byId = Object.fromEntries(FRAMES.map((f) => [f.scene.id, f]));

/** frame-relative time (s) at which the nth spoken occurrence of `word` starts */
function cue(id, word, nth = 1, fallback = 0) {
  const f = byId[id];
  if (!f.voice) return fallback;
  let seen = 0;
  for (const w of f.voice.words) if (norm(w.text) === norm(word) && ++seen === nth) return r2(f.off + Math.max(0, w.start));
  console.warn(`cue miss: ${id} "${word}" #${nth} → ${fallback}`);
  return fallback;
}
const vEnd = (id) => { const f = byId[id]; return f.voice ? r2(f.off + f.voice.duration_s) : f.D; };

// ── shared art (repo assets/2d, copied to ./assets/2d) ──────────────────────────
const art = (rel) => readFileSync(join(ROOT, "assets/2d", rel), "utf8").replace(/<!--[\s\S]*?-->/g, "").trim();
const prefixIds = (svg, P) => svg.replace(/id="([^"]+)"/g, `id="${P}$1"`).replace(/url\(#([^)]+)\)/g, `url(#${P}$1)`);
const place = (svg, style) => svg.replace("<svg ", `<svg style="${style}" `);
const WALL = art("backgrounds/office-wall-wide.svg");
const DESK = art("backgrounds/office-desk-band.svg");
const MONITOR = art("devices/desktop-monitor.svg");
const KEYBOARD = art("devices/keyboard-mouse.svg");
const HANDS_KB = art("hands/pov-hands-keyboard.svg");
// chị Mai, adjusted for this video: arms outlined so they read against the shirt; neck headphones removed
const MAI = art("characters/coworker-mai.svg")
  .replace(/<path d="M1772 880 C 1772 940 1948 940 1948 880"[^>]*\/>\s*<rect x="1752"[^>]*\/><rect x="1928"[^>]*\/>/, "")
  .replace(/<path d="(M1712 1000[^"]*|M2008 1000[^"]*)" stroke="#F5EFE4" stroke-width="54"([^>]*)\/>/g, '<path d="$1" stroke="#B9AE9C" stroke-width="62"$2/><path d="$1" stroke="#EDE5D6" stroke-width="52"$2/>');

// ── geometry ──────────────────────────────────────────────────────────────────
const CAM = { mon: 0, mai: 1320 };
const PARALLAX = 0.55;
const SCR = { x: 68, y: 258, w: 944, h: 724 };        // monitor screen (world)
const PH = { x: 250, y: 300, w: 580, h: 1120, r: 80 }; // my phone body (screen space)
const PS = { x: 14, y: 14, w: 552, h: 1092, r: 68 };   // phone screen, relative to body
const SKIN = "#E8B48F", SKIN_D = "#CF9572", SKIN_L = "#F4D3BC";

// ── small drawings ────────────────────────────────────────────────────────────
const tickSvg = (id, size = 64, style = "") => `<svg ${id ? `id="${id}"` : ""} width="${size}" height="${size}" viewBox="0 0 24 24" style="${style}"><circle cx="12" cy="12" r="11" fill="${C.ok}"/><path d="M6.5 12.5l3.5 3.5 7.5-8" stroke="#0F1E33" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const heartSvg = (id, size = 90, style = "") => `<svg id="${id}" width="${size}" height="${size}" viewBox="0 0 24 24" style="${style}"><path d="M12 21 C 5 15.5 2 12.5 2 8.5 C 2 5.5 4.3 3.5 7 3.5 C 9 3.5 10.8 4.6 12 6.3 C 13.2 4.6 15 3.5 17 3.5 C 19.7 3.5 22 5.5 22 8.5 C 22 12.5 19 15.5 12 21 Z" fill="${C.err}"/></svg>`;
function avatar(kind, size = 80) {
  const hair = { tu: "#1A1412", mai: "#2A2320", kh: "#4A5A70" }[kind];
  const skin = kind === "mai" ? "#D9A07A" : "#E2A983";
  const ring = { tu: C.warn, mai: C.teal, kh: C.muted }[kind];
  if (kind === "kh") return `<svg width="${size}" height="${size}" viewBox="0 0 96 96"><circle cx="48" cy="48" r="46" fill="${C.soft}" stroke="${ring}" stroke-width="4"/><circle cx="48" cy="40" r="16" fill="${C.muted}"/><path d="M20 82 C 26 62 70 62 76 82 Z" fill="${C.muted}"/></svg>`;
  const hairPath = kind === "mai"
    ? `<path d="M20 52 C 20 18 76 18 76 52 L76 78 C 70 80 66 74 66 66 L30 66 C 30 74 26 80 20 78 Z" fill="${hair}"/>`
    : `<path d="M24 46 C 22 22 74 18 74 44 C 66 36 52 34 40 36 C 32 38 28 42 24 46 Z" fill="${hair}"/>`;
  const glasses = kind === "tu" ? `<circle cx="38" cy="54" r="8" fill="none" stroke="#0F1E33" stroke-width="2.5"/><circle cx="58" cy="54" r="8" fill="none" stroke="#0F1E33" stroke-width="2.5"/><path d="M46 54h4" stroke="#0F1E33" stroke-width="2.5"/>` : "";
  return `<svg width="${size}" height="${size}" viewBox="0 0 96 96"><circle cx="48" cy="48" r="46" fill="${C.soft}" stroke="${ring}" stroke-width="4"/>
    <path d="M18 92 C 22 74 34 70 48 70 C 62 70 74 74 78 92 Z" fill="${ring}" fill-opacity="0.85"/>
    <ellipse cx="48" cy="52" rx="22" ry="24" fill="${skin}"/>${hairPath}
    <circle cx="40" cy="55" r="2.6" fill="#1A1412"/><circle cx="56" cy="55" r="2.6" fill="#1A1412"/>
    <path d="M41 64 q7 6 14 0" stroke="#7A3B2E" stroke-width="2.6" fill="none" stroke-linecap="round"/>${glasses}</svg>`;
}
// small family faces (end card, takeaway users)
function famFace(kind, size = 96) {
  const hair = { ba: "#D9D3CB", ong: "#CFC9C2", me: "#2A2320", bo: "#1A1412", em: "#3A2A22" }[kind];
  const ring = { ba: C.warn, ong: C.teal, me: C.ok, bo: C.muted, em: C.err }[kind];
  const sk = kind === "ba" || kind === "ong" ? "#E3B08E" : "#E8B48F";
  const hp = {
    ba: `<circle cx="48" cy="20" r="11" fill="${hair}"/><path d="M24 50 C 22 24 74 24 72 50 C 64 38 32 38 24 50 Z" fill="${hair}"/>`,
    ong: `<path d="M26 46 C 26 28 70 28 70 46 C 62 38 34 38 26 46 Z" fill="${hair}"/>`,
    me: `<path d="M22 70 C 16 30 32 22 48 22 C 66 22 82 30 74 70 L 70 50 C 60 38 36 38 26 50 Z" fill="${hair}"/>`,
    bo: `<path d="M25 46 C 24 22 72 20 71 44 C 60 34 38 34 25 46 Z" fill="${hair}"/>`,
    em: `<path d="M26 48 C 24 24 72 22 70 48 C 66 36 54 32 48 40 C 40 32 30 38 26 48 Z" fill="${hair}"/>`,
  }[kind];
  const gl = kind === "ba" || kind === "ong" ? `<circle cx="40" cy="55" r="7" fill="none" stroke="#7A5440" stroke-width="2.5"/><circle cx="56" cy="55" r="7" fill="none" stroke="#7A5440" stroke-width="2.5"/>` : "";
  return `<svg width="${size}" height="${size}" viewBox="0 0 96 96"><circle cx="48" cy="48" r="46" fill="${C.soft}" stroke="${ring}" stroke-width="4"/>
    <path d="M18 92 C 22 74 34 70 48 70 C 62 70 74 74 78 92 Z" fill="${ring}" fill-opacity="0.85"/>
    <ellipse cx="48" cy="54" rx="21" ry="23" fill="${sk}"/>${hp}
    <circle cx="40" cy="56" r="2.6" fill="#1A1412"/><circle cx="56" cy="56" r="2.6" fill="#1A1412"/>
    <path d="M41 65 q7 6 14 0" stroke="#7A3B2E" stroke-width="2.6" fill="none" stroke-linecap="round"/>${gl}</svg>`;
}
// bà nội — warm, respectful portrait (viewBox 400×460). ids: <P>gm-eyes, <P>gm-smileeyes, <P>gm-mouth, <P>gm-laugh, <P>gm-head
function grandma(P, w = 400, { tint = false } = {}) {
  const sk = "#E3B08E", skd = "#C99474", hair = "#D9D3CB", hairD = "#B9B1A7", ao = "#8C5A78", aoD = "#6E4560";
  return `<svg width="${w}" height="${r2(w * 1.15)}" viewBox="0 0 400 460" style="display:block;overflow:visible;">
  <path d="M30 470 C 40 370 110 330 200 326 C 290 330 360 370 370 470 Z" fill="${ao}"/>
  <path d="M150 334 Q200 372 250 334" stroke="${aoD}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <circle cx="200" cy="392" r="6" fill="${aoD}"/><circle cx="200" cy="430" r="6" fill="${aoD}"/>
  <rect x="178" y="270" width="44" height="72" rx="18" fill="${sk}"/>
  <g id="${P}gm-head">
    <circle cx="200" cy="74" r="44" fill="${hair}" stroke="${hairD}" stroke-width="3"/>
    <path d="M176 70 q24 -18 48 0" stroke="${hairD}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <ellipse cx="200" cy="178" rx="112" ry="118" fill="${hair}"/>
    <ellipse cx="106" cy="210" rx="16" ry="24" fill="${sk}" stroke="${skd}" stroke-width="3"/><ellipse cx="294" cy="210" rx="16" ry="24" fill="${sk}" stroke="${skd}" stroke-width="3"/>
    <circle cx="104" cy="240" r="7" fill="${C.ok}"/><circle cx="296" cy="240" r="7" fill="${C.ok}"/>
    <ellipse cx="200" cy="204" rx="92" ry="104" fill="${sk}" stroke="${skd}" stroke-width="3"/>
    <path d="M108 176 C 112 110 166 92 200 96 C 238 94 288 112 292 176 C 268 140 236 128 200 130 C 164 128 132 140 108 176 Z" fill="${hair}"/>
    <path d="M200 98 C 196 112 192 122 186 130" stroke="${hairD}" stroke-width="3" fill="none"/>
    <path d="M140 172 q22 -10 44 -2 M216 170 q22 -8 44 2" stroke="#9C8F84" stroke-width="5" fill="none" stroke-linecap="round"/>
    <g id="${P}gm-eyes"><ellipse cx="163" cy="208" rx="8" ry="10" fill="#2A211C"/><ellipse cx="237" cy="208" rx="8" ry="10" fill="#2A211C"/>
      <circle cx="166" cy="204" r="2.6" fill="#FFF"/><circle cx="240" cy="204" r="2.6" fill="#FFF"/></g>
    <g id="${P}gm-smileeyes" opacity="0"><path d="M150 212 q13 -14 26 0 M224 212 q13 -14 26 0" stroke="#2A211C" stroke-width="5" fill="none" stroke-linecap="round"/></g>
    <circle cx="163" cy="208" r="29" fill="#FFFFFF" fill-opacity="0.1" stroke="#7A5440" stroke-width="5"/>
    <circle cx="237" cy="208" r="29" fill="#FFFFFF" fill-opacity="0.1" stroke="#7A5440" stroke-width="5"/>
    <path d="M192 206 q8 -6 16 0" stroke="#7A5440" stroke-width="5" fill="none"/>
    <path d="M128 214 l-10 -4 M128 222 l-10 4 M272 214 l10 -4 M272 222 l10 4" stroke="${skd}" stroke-width="3" stroke-linecap="round"/>
    <path d="M196 226 q4 16 -4 22 q8 4 14 0" stroke="${skd}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <ellipse cx="146" cy="252" rx="18" ry="10" fill="${C.err}" fill-opacity="0.22"/><ellipse cx="254" cy="252" rx="18" ry="10" fill="${C.err}" fill-opacity="0.22"/>
    <path d="M160 250 q-6 18 6 30 M240 250 q6 18 -6 30" stroke="${skd}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path id="${P}gm-mouth" d="M172 266 q28 20 56 0" stroke="#8A4436" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path id="${P}gm-laugh" d="M168 262 q32 38 64 0 z" fill="#8A4436" opacity="0"/>
  </g>
  ${tint ? `<rect x="0" y="0" width="400" height="470" fill="#F2A93B" fill-opacity="0.08"/>` : ""}
</svg>`;
}
// a hand with the index finger extended (pointing/tapping). Fingertip at local (0,0); 300×620 box.
function pointHand(id, { skin = SKIN, skinD = SKIN_D, sleeve = C.soft, cuff = C.teal, rot = -14, scale = 1 } = {}) {
  return `<svg id="${id}" width="${300 * scale}" height="${620 * scale}" viewBox="-110 -20 300 620" style="position:absolute;overflow:visible;transform-origin:0 0;">
  <g transform="rotate(${rot})">
    <path d="M-30 330 L-50 640 L190 640 L170 330 Z" fill="${sleeve}"/>
    <path d="M-34 372 L176 372" stroke="${cuff}" stroke-opacity="0.6" stroke-width="16" stroke-linecap="round"/>
    <path d="M-26 0 C -26 -14 26 -14 26 0 L 26 150 L 22 160 L -26 160 Z" fill="${skin}" stroke="${skinD}" stroke-width="3"/>
    <ellipse cx="0" cy="12" rx="15" ry="19" fill="${SKIN_L}"/>
    <path d="M-34 150 C -40 130 -20 118 0 124 L 120 132 C 158 136 170 170 166 220 C 162 280 150 330 120 350 L -10 350 C -40 330 -48 250 -40 190 Z" fill="${skin}" stroke="${skinD}" stroke-width="3"/>
    <path d="M30 150 C 34 135 60 132 66 150 M 72 156 C 78 140 104 140 108 160 M 112 166 C 120 150 146 154 146 176" stroke="${skinD}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M-36 230 C -10 220 40 214 78 232 C 94 240 92 262 74 266 C 40 272 0 268 -36 262 Z" fill="${skin}" stroke="${skinD}" stroke-width="3"/>
  </g></svg>`;
}

// ── my phone + phone-holding hands ────────────────────────────────────────────
// Back fingers sit UNDER the phone (only the tips peek out at the edges, so they read as wrapping
// around it); palms + thumbs sit OVER it. Left hand drawn, right hand mirrored.
const handBack = (mirror) => `<g ${mirror ? `transform="translate(1080 0) scale(-1 1)"` : ""}>
    <path d="M300 1036 L228 1036 C 198 1036 194 1102 222 1106 C 196 1112 194 1180 222 1184 C 196 1190 196 1258 226 1262 C 204 1270 208 1330 240 1334 L300 1340 Z" fill="#DDA582" stroke="${SKIN_D}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M222 1106 L 252 1108 M222 1184 L 252 1186 M226 1262 L 252 1264" stroke="${SKIN_D}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
const handFront = (mirror, P) => `<g ${mirror ? `transform="translate(1080 0) scale(-1 1)"` : ""}>
    <path d="M70 1960 L150 1520 C 210 1490 300 1500 352 1540 L 330 1960 Z" fill="${C.soft}"/>
    <path d="M140 1580 C 200 1552 290 1560 346 1594" stroke="${C.teal}" stroke-opacity="0.6" stroke-width="16" fill="none" stroke-linecap="round"/>
    <path d="M150 1540 C 140 1440 168 1340 236 1290 C 262 1272 290 1290 300 1320 L 318 1370 C 330 1420 346 1480 352 1548 C 300 1520 210 1514 150 1540 Z" fill="${SKIN}" stroke="${SKIN_D}" stroke-width="3"/>
    <g id="${P}${mirror ? "thumb-r" : "thumb-l"}">
      <path d="M256 1372 C 254 1300 274 1232 300 1190 C 313 1168 345 1168 349 1194 C 353 1252 344 1322 336 1388 Z" fill="${SKIN}" stroke="${SKIN_D}" stroke-width="3"/>
      <ellipse cx="327" cy="1198" rx="13" ry="17" transform="rotate(10 327 1198)" fill="${SKIN_L}"/>
    </g>
    <path d="M196 1452 C 230 1440 270 1446 300 1466" stroke="${SKIN_D}" stroke-width="3" fill="none" stroke-linecap="round" stroke-opacity="0.7"/>
  </g>`;
function phoneLayer(P, inner, { hands = true, stand = false } = {}) {
  return `
    ${hands ? `<svg id="${P}hb" width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;">${handBack(false)}${handBack(true)}</svg>` : ""}
    ${stand ? `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;"><path d="M430 1400 L380 1520 L700 1520 L650 1400 Z" fill="#2C4262"/><rect x="360" y="1514" width="360" height="22" rx="10" fill="#1B2E4A"/></svg>` : ""}
    <div id="${P}pbody" class="${P}pbody"><div id="${P}pscreen" class="${P}pscreen">${inner}</div><div class="${P}notch"></div></div>
    ${hands ? `<svg id="${P}hf" width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible;">${handFront(false, P)}${handFront(true, P)}</svg>` : ""}`;
}

// ── phone screens (552×1092) ──────────────────────────────────────────────────
const pstat = (t, chip = "") => `<div class="$Ppstat"><span>${t}</span>${chip}</div>`;
const liveChip = `<span class="$Plive">Hệ thống thật · tài khoản thử</span>`;
const appHead = (t) => `<div class="$Pahead"><span class="$Plogo">🍲</span>${t}</div>`;
const smokeScreens = () => `
<div class="$Ppapp">
  ${pstat("8:00", liveChip)}
  <div id="$Pscr-login" class="$Pscr">
    ${appHead("Đăng nhập")}
    <div class="$Pfield"><small>Tài khoản</small>nhom.kiemthu@…</div>
    <div class="$Pfield"><small>Mật khẩu</small>••••••••</div>
    <div class="$Pbtn">Đăng nhập</div>
  </div>
  <div id="$Pscr-search" class="$Pscr" style="opacity:0;">
    ${appHead("Tìm món")}
    <div class="$Psearch">🔍 cháo</div>
    <div class="$Pres"><b>Cháo gà</b><span>35.000đ</span></div>
    <div class="$Pres"><b>Cháo sườn</b><span>32.000đ</span></div>
    <div class="$Pres"><b>Cháo nấm</b><span>30.000đ</span></div>
  </div>
  <div id="$Pscr-cart" class="$Pscr" style="opacity:0;">
    ${appHead("Giỏ hàng")}
    <div class="$Pcartbox"><div class="$Pcrow"><span>Cháo gà × 1</span><b>35.000đ</b></div><div class="$Pcrow"><span>Phí giao hàng</span><b>15.000đ</b></div><div class="$Pcrow $Pcsum"><span>Tổng tiền</span><b>50.000đ</b></div></div>
    <div id="$Psbtn" class="$Pbtn">Đặt hàng</div>
  </div>
  <div id="$Pscr-ok" class="$Pscr" style="opacity:0;">
    <div class="$Pokwrap">${tickSvg("$Pokt", 200)}<b>Đặt hàng thành công</b><span>Đơn của tài khoản thử</span></div>
    <div id="$Pnotif" class="$Ppnotif" style="opacity:0;"><span class="$Plogo">🍲</span><div><small>Thông báo</small><b>Đơn đã được nhận</b></div></div>
  </div>
</div>`;
// big-text cart (200 % font). fixed=false → the button sits below the scroll limit (the bug)
const BIG = { rowH: 196, top: 150 };
function bigCart({ fixed = false, id = "$Pbig", chip = "", clock = "8:35", noBtn = false } = {}) {
  const rows = [["Giao đến", "Nhà riêng"], ["Cháo gà × 1", "35.000đ"], ["Phí giao hàng", "15.000đ"], ["Ghi chú", "Ít hành"]];
  const totY = BIG.top + 150 + rows.length * BIG.rowH;
  return `
<div class="$Ppapp $Pbigapp">
  <div id="${id}" class="$Pbigcol">
    <div class="$Pbighead">Giỏ hàng</div>
    ${rows.map(([a, b], i) => `<div class="$Pbigrow" style="top:${BIG.top + 150 + i * BIG.rowH}px;"><span>${a}</span><b>${b}</b></div>`).join("")}
    <div id="${id}-tot" class="$Pbigrow $Pbigtot" style="top:${totY}px;"><span>Tổng tiền</span><b>50.000đ</b></div>
    ${fixed || noBtn ? "" : `<div id="${id}-btn" class="$Pbigbtn" style="top:${totY + 202}px;">Đặt hàng</div>`}
  </div>
  ${fixed ? `<div id="${id}-fbtn" class="$Pbigbtn $Pbigfixed">Đặt hàng</div>` : ""}
  <div class="$Pbigstat">${pstat(clock, chip)}</div>
</div>`;
}
const BIG_SCROLL = 222; // px the buggy page can scroll; then "Tổng tiền" sits at the bottom and the button is 14 px in view
function settingsScreen({ val = "mid", id = "$Pset" } = {}) {
  const pos = val === "max" ? 100 : 33;
  return `
<div class="$Ppapp">
  ${pstat("8:30")}
  <div class="$Psethead"><span>Cài đặt</span> › <b>Cỡ chữ</b></div>
  <div class="$Psetcard">
    <div class="$Psetprev"><span id="${id}-prev" style="display:inline-block;font-size:40px;transform:scale(${val === "max" ? 2 : 1});">Aa</span></div>
    <div class="$Psetrow"><span style="font-size:30px;">A</span>
      <div class="$Pslider"><i id="${id}-fill" style="width:100%;transform:scaleX(${pos / 100});transform-origin:0 50%;"></i>${[0, 33, 66, 100].map((p) => `<em style="left:${p}%"></em>`).join("")}<u id="${id}-knob" style="left:33%;transform:translateX(${val === "max" ? 194 : 0}px);"></u></div>
      <span style="font-size:56px;">A</span></div>
    <div id="${id}-val" class="$Psetval">${val === "max" ? "200%" : "Mặc định"}</div>
  </div>
  <div class="$Psetnote">Kéo thanh trượt để đổi cỡ chữ</div>
</div>`;
}
function callScreen(P) {
  return `
<div class="$Pcall">
  <div class="$Pcallglow"></div>
  <svg class="$Pcallroom" width="552" height="1092" viewBox="0 0 552 1092"><circle cx="110" cy="330" r="58" fill="#5A4650" stroke="#8C6E62" stroke-width="8"/><path d="M110 330 L110 292 M110 330 L136 342" stroke="#F5EFE4" stroke-opacity="0.7" stroke-width="7" stroke-linecap="round"/><rect x="420" y="560" width="132" height="12" fill="#5A4650"/><path d="M470 560 C 450 500 480 470 470 430 M480 560 C 500 510 520 500 515 460" stroke="#7C9A7E" stroke-width="10" fill="none" stroke-linecap="round"/></svg>
  <div id="$Pgm" class="$Pgm">${grandma(P, 420)}</div>
  <div id="$Pgmgrp" style="position:absolute;inset:0;">
  <div id="$Pgmphone" class="$Pgmphone">
    <div class="$Pgmscr">
      <div class="$Pgmt">Tổng tiền</div><div class="$Pgmv">50.000đ</div>
      <div id="$Pgmbtn" class="$Pgmbtn">Đặt hàng</div>
      <div id="$Pgmok" class="$Pgmok" style="opacity:0;">${tickSvg("", 70)}<b>Đặt hàng<br>thành công</b></div>
    </div>
  </div>
  <svg id="$Pgmhand" width="220" height="300" viewBox="0 0 220 300" style="position:absolute;left:236px;top:740px;overflow:visible;"><path d="M10 320 L40 236 C 80 222 150 226 186 246 L 180 320 Z" fill="#8C5A78"/>${[96, 132, 168].map((y) => `<path d="M48 ${y - 4} L 30 ${y - 4} C 16 ${y - 4} 14 ${y + 26} 30 ${y + 28} L 52 ${y + 30} Z" fill="#E3B08E" stroke="#C99474" stroke-width="3"/>`).join("")}<path d="M36 250 C 20 210 34 176 66 166 C 100 156 150 168 168 196 C 182 220 170 250 140 258 C 100 266 60 266 36 250 Z" fill="#E3B08E" stroke="#C99474" stroke-width="3"/><path d="M66 176 C 82 160 100 150 116 146 C 128 144 134 156 124 166 C 110 178 96 190 84 200 Z" fill="#E3B08E" stroke="#C99474" stroke-width="3"/></svg>
  <div id="$Pgmtap" class="$Pgmtap" style="opacity:0;"></div>
  <div id="$Pgmfw" style="position:absolute;left:400px;top:840px;opacity:0;">${pointHand(P + "gmfinger", { skin: "#E3B08E", skinD: "#C99474", sleeve: "#8C5A78", cuff: "#6E4560", scale: 0.42, rot: -28 })}</div>
  </div>
  <div class="$Pcalltop"><div class="$Pcallname">Bà nội</div><div id="$Pcalltime" class="$Pcalltime">Đang gọi…</div><div id="$Pcallchip" class="$Pcallchip">Bản sửa đã phát hành</div></div>
  <div id="$Pcalling" class="$Pcalling"><div class="$Pcallav">${grandma(P + "av-", 220)}</div><b>Bà nội</b><span>Đang gọi video…</span></div>
  <div id="$Pcallbar" class="$Pcallbar"><i style="background:#2C4262"></i><i style="background:${C.err}"></i><i style="background:#2C4262"></i></div>
  <div class="$Pselfview"><svg width="120" height="170" viewBox="0 0 120 170"><rect width="120" height="170" rx="16" fill="#22344F"/><circle cx="60" cy="70" r="28" fill="${SKIN}"/><path d="M32 60 C 32 30 88 30 88 60 C 76 48 44 48 32 60 Z" fill="#3A2A22"/><path d="M20 170 C 24 120 96 120 100 170 Z" fill="${C.teal}"/></svg></div>
</div>`;
}
const homeScreen = () => `
<div class="$Ppapp $Phome">
  ${pstat("20:05")}
  <div class="$Phomeclock">20:05</div>
  <div class="$Phomedate">Tối thứ Năm</div>
  <div id="$Pcallend" class="$Pcallend">Đã gọi với Bà nội · 3 phút</div>
  <div id="$Pfb" class="$Pfbcard" style="opacity:0;">
    <div class="$Pfbhead"><span class="$Plogo">🍲</span><b>Góp ý của khách</b><small>vừa xong</small></div>
    <div class="$Pfbtext">"Mẹ tôi tự đặt được cháo rồi. Cảm ơn nhóm!"</div>
    ${heartSvg("$Pheart", 96, "position:absolute;right:-18px;top:-48px;opacity:0;")}
  </div>
</div>`;

// ── desk with the test phones (top-down) ──────────────────────────────────────
const SLOT = (i) => ({ x: 55 + (i % 3) * 335, y: 300 + Math.floor(i / 3) * 620, w: 300, h: 540 });
const miniCart = () => `<div class="$Pmapp"><div class="$Pmhead">Giỏ hàng</div><div class="$Pmrow"><span>Cháo gà × 1</span><b>35.000đ</b></div><div class="$Pmrow"><span>Phí giao hàng</span><b>15.000đ</b></div><div class="$Pmrow $Pmtot"><span>Tổng tiền</span><b>50.000đ</b></div><div class="$Pmbtn">Đặt hàng</div></div>`;
const miniSet = (val) => `<div class="$Pmapp"><div class="$Pmhead" style="font-size:26px;">Cài đặt › Cỡ chữ</div><div class="$Pmprev" style="font-size:${val === "max" ? 60 : 34}px;">Aa</div><div class="$Pmslider"><i style="width:${val === "max" ? 100 : 33}%"></i><u style="left:${val === "max" ? 100 : 33}%"></u></div></div>`;
function miniPhone(i, inner, label, { ring = false, ghost = false, id = `mp${i}` } = {}) {
  const s = SLOT(i);
  return `<div id="$P${id}" class="$Pmini${ring ? " $Pmring" : ""}${ghost ? " $Pmghost" : ""}" style="left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px;">
    <div class="$Pmscr">${inner}</div>
    <div class="$Pmlabel">${label}</div>
  </div>`;
}
const deskTop = (inner) => `<div class="$Pdesktop"><svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;inset:0;">
  <defs><linearGradient id="$Pdg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F3150"/><stop offset="1" stop-color="#172741"/></linearGradient></defs>
  <rect width="1080" height="1920" fill="url(#$Pdg)"/>
  ${[260, 610, 980, 1330, 1700].map((y, k) => `<path d="M0 ${y} C 300 ${y + 18 - k * 6} 700 ${y - 14} 1080 ${y + 8}" stroke="#2C4262" stroke-opacity="0.45" stroke-width="3" fill="none"/>`).join("")}
  <rect x="24" y="250" width="1032" height="1290" rx="40" fill="#0F1E33" fill-opacity="0.35"/>
</svg>${inner}</div>`;

// ── monitor screens (944×724) ─────────────────────────────────────────────────
const menubar = (clock) => `<div class="$Pmenubar" data-layout-ignore><span style="font-weight:700;">Bảng việc · Nhóm Kiểm thử</span><span id="$Pclock">${clock}</span></div>`;
const postList = ({ labels = false, compact = false } = {}) => `
<div id="$Ppost" class="$Pwin" style="left:20px;top:50px;width:${compact ? 400 : 430}px;height:654px;">
  <div class="$Pwhead">Kiểm tra sau phát hành</div>
  <div class="$Pplist">${["Đăng nhập", "Tìm món", "Giỏ hàng", "Đặt hàng", "Thông báo"].map((t, i) => `<div id="$Ppr${i}" class="$Pprow">${tickSvg(`$Ppt${i}`, 74)}${labels ? `<span>${t}</span>` : `<i style="width:${[70, 54, 62, 48, 66][i]}%"></i>`}</div>`).join("")}</div>
</div>`;
const fbCard = ({ big = false, second = false } = {}) => big ? `
<div id="$Pfbig" class="$Pwin $Pfbig" style="left:20px;top:50px;width:904px;height:654px;">
  <div class="$Pfbhead2">${avatar("kh", 70)}<div><b>Khách hàng</b><small>Góp ý qua ứng dụng · 8:15</small></div></div>
  <div class="$Pquote"><span id="$Pq1">"Mẹ tôi tìm mãi không thấy <em id="$Pqhl">nút Đặt hàng</em>.</span> <span id="$Pq2" style="opacity:${second ? 1 : 0};">Bà chỉ muốn <em id="$Pqhl2">tự đặt một bát cháo</em>."</span></div>
  <div class="$Pshot"><div class="$Pshotin"><i style="width:80%"></i><i style="width:64%"></i><i style="width:72%"></i></div><small>Ảnh chụp màn hình</small></div>
</div>` : `
<div id="$Pfb" class="$Pfbc" style="left:470px;top:50px;width:454px;">
  <div class="$Pfbchead">${avatar("kh", 54)}<div><b>Góp ý của khách</b><small>8:15</small></div></div>
  <div class="$Pfbctext">"Mẹ tôi tìm mãi không thấy nút Đặt hàng."</div>
  <div class="$Pshot $Pshotsm"><div class="$Pshotin"><i style="width:80%"></i><i style="width:60%"></i></div><small>Ảnh chụp màn hình</small></div>
</div>`;
const maiChat = () => `
<div id="$Pchat" class="$Pchat" style="left:470px;top:50px;width:454px;height:654px;">
  <div class="$Pchead">${avatar("mai", 56)}<div><b>Chị Mai</b><small>trưởng nhóm kiểm thử</small></div></div>
  <div class="$Pcbody"><div class="$Pmsg $Ptheirs">Sáng nay thử nhanh xong báo chị nhé.</div></div>
  <div class="$Pcinput"><span id="$Ptyping"></span><span id="$Pcaret" class="$Pcaret">|</span><span class="$Psend">Gửi</span></div>
</div>
<div id="$Pnew" class="$Pnewfb" data-layout-allow-overlap style="opacity:0;"><span class="$Pbell">!</span><div><small>Góp ý mới từ khách hàng</small><b>"Mẹ tôi tìm mãi không thấy…"</b></div></div>`;
const bugForm = () => `
<div id="$Prep" class="$Pwin" style="left:20px;top:46px;width:904px;height:660px;">
  <div class="$Pwhead">Phiếu báo lỗi mới</div>
  <div id="$Pr1" class="$Prow"><small>Tiêu đề</small><b>Cỡ chữ to nhất: nút Đặt hàng bị khuất</b></div>
  <div id="$Pr2" class="$Prow"><small>Các bước làm lại</small><span>1. Cài đặt › Cỡ chữ: to nhất (200%)<br>2. Mở giỏ hàng, vuốt xuống cuối<br>3. Không thấy nút Đặt hàng</span></div>
  <div class="$Prow2">
    <div id="$Pr3" class="$Prow"><small>Ảnh</small><div class="$Pthumbs"><div class="$Pthumb"><i></i><i></i><i style="width:70%"></i></div><div class="$Pthumb"><i></i><i></i><i style="width:60%"></i></div><span>ảnh khách<br>+ máy thử</span></div></div>
    <div id="$Pr4" class="$Prow"><small>Gửi cho</small><div class="$Pto">${avatar("tu", 54)}<div><b>Anh Tú</b><span>lập trình viên</span></div></div></div>
  </div>
  <div id="$Psendbtn" class="$Psendbtn">Gửi</div>
</div>`;
const preList = ({ done = false } = {}) => `
<div id="$Ppre" class="$Pwin" style="left:20px;top:46px;width:904px;height:660px;">
  <div class="$Pwhead">Kiểm tra trước khi phát hành</div>
  <div class="$Pprel">
    ${["Đăng nhập", "Tìm món", "Giỏ hàng", "Đặt hàng", "Thông báo"].map((t) => `<div class="$Pprer">${tickSvg("", 48)}<span>${t}</span></div>`).join("")}
    <div id="$Pnewrow" class="$Pprer $Pprenew${done ? " $Pdone" : ""}">${done ? tickSvg("", 48) : `<b class="$Pplus">+</b>`}<span>Thử với chữ to nhất</span></div>
  </div>
</div>`;
const tuChat = () => `
<div id="$Pdm" class="$Pchat" style="left:20px;top:46px;width:904px;height:660px;">
  <div class="$Pchead $Pdmhead">${avatar("tu", 70)}<div><b>Anh Tú</b><small>lập trình viên</small></div></div>
  <div class="$Pcbody $Pdmbody">
    <div class="$Pmsg $Pmine">Phiếu: Cỡ chữ to nhất: nút Đặt hàng bị khuất</div>
    <div id="$Pfixmsg" class="$Pmsg $Ptheirs $Pbig" style="opacity:0;">Bản sửa xong rồi em 👍</div>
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
.${P}win{position:absolute;border-radius:16px;background:${C.panel};border:2px solid rgba(245,239,228,0.14);overflow:hidden;}
.${P}whead{height:58px;display:flex;align-items:center;padding:0 22px;background:${C.panel2};font-size:28px;font-weight:700;color:${C.muted};}
.${P}plist{padding:18px 24px;display:flex;flex-direction:column;gap:22px;}
.${P}prow{display:flex;align-items:center;gap:20px;height:92px;padding:0 16px;border-radius:14px;background:rgba(63,182,139,0.1);}
.${P}prow i{display:block;height:18px;border-radius:9px;background:rgba(245,239,228,0.22);}
.${P}prow span{font-size:34px;font-weight:700;}
.${P}fbc{position:absolute;border-radius:20px;background:${C.text};color:${C.ink};padding:22px 26px 24px;box-shadow:0 0 0 5px ${C.warn},0 24px 40px rgba(0,0,0,0.5);}
.${P}fbchead{display:flex;align-items:center;gap:14px;}
.${P}fbchead b{display:block;font-size:28px;font-weight:800;}
.${P}fbchead small{display:block;font-size:22px;font-weight:600;color:#4A5A70;}
.${P}fbctext{margin-top:16px;font-size:46px;font-weight:800;line-height:1.18;letter-spacing:-0.01em;}
.${P}shot{margin-top:18px;width:150px;padding:10px;border-radius:12px;background:rgba(15,30,51,0.08);text-align:center;}
.${P}shotin{height:84px;border-radius:8px;background:#16263D;padding:10px 8px;display:flex;flex-direction:column;gap:9px;filter:blur(1.5px);}
.${P}shotin i{display:block;height:13px;border-radius:6px;background:rgba(245,239,228,0.45);}
.${P}shot small{font-size:17px;font-weight:600;color:#4A5A70;}
.${P}shotsm{position:absolute;right:24px;bottom:-12px;transform:translateY(100%);display:none;}
.${P}fbig{background:${C.text};color:${C.ink};border:6px solid ${C.warn};}
.${P}fbhead2{display:flex;align-items:center;gap:16px;padding:26px 34px 0;}
.${P}fbhead2 b{display:block;font-size:34px;font-weight:800;}
.${P}fbhead2 small{display:block;font-size:26px;font-weight:600;color:#4A5A70;}
.${P}quote{padding:30px 34px 0;font-size:64px;font-weight:800;line-height:1.2;letter-spacing:-0.01em;}
.${P}quote em{font-style:normal;padding:0;border-radius:8px;box-shadow:0 0 0 0 transparent;}
.${P}fbig .${P}shot{position:absolute;right:30px;bottom:26px;width:230px;background:rgba(15,30,51,0.08);}
.${P}fbig .${P}shotin{height:150px;gap:16px;padding:18px 14px;}
.${P}fbig .${P}shot small{font-size:22px;}
.${P}chat{position:absolute;border-radius:16px;background:${C.panel};border:2px solid rgba(245,239,228,0.14);overflow:hidden;}
.${P}chead{height:84px;display:flex;align-items:center;gap:14px;padding:0 18px;background:${C.panel2};}
.${P}chead b{display:block;font-size:28px;font-weight:800;line-height:1.1;}
.${P}chead small{display:block;font-size:20px;font-weight:600;color:${C.muted};}
.${P}cbody{position:absolute;left:0;right:0;top:84px;bottom:120px;padding:18px;display:flex;flex-direction:column;justify-content:flex-start;gap:14px;}
.${P}msg{max-width:88%;padding:14px 20px;border-radius:22px;font-size:30px;font-weight:600;line-height:1.3;}
.${P}mine{align-self:flex-end;background:${C.teal};color:${C.ink};border-bottom-right-radius:6px;}
.${P}theirs{align-self:flex-start;background:${C.text};color:${C.ink};border-bottom-left-radius:6px;}
.${P}big{font-size:44px;font-weight:800;}
.${P}cinput{position:absolute;left:12px;right:12px;bottom:12px;height:96px;padding:0 110px 0 20px;border-radius:16px;background:${C.panel2};border:3px solid ${C.teal};display:flex;align-items:center;font-size:34px;font-weight:800;color:${C.text};white-space:nowrap;}
.${P}caret{color:${C.teal};font-weight:400;margin-left:2px;}
.${P}send{position:absolute;right:12px;top:50%;transform:translateY(-50%);padding:10px 18px;border-radius:12px;background:${C.teal};color:${C.ink};font-weight:800;font-size:26px;}
.${P}newfb{position:absolute;left:452px;top:310px;width:476px;display:flex;align-items:center;gap:18px;padding:20px 26px;border-radius:20px;background:${C.text};color:${C.ink};box-shadow:0 0 0 5px ${C.warn},0 24px 40px rgba(0,0,0,0.55);}
.${P}newfb small{display:block;font-size:26px;font-weight:800;color:#B86E0A;}
.${P}newfb b{display:block;font-size:38px;font-weight:800;line-height:1.15;}
.${P}bell{flex:none;width:64px;height:64px;border-radius:50%;background:${C.warn};color:${C.ink};font-size:44px;font-weight:800;text-align:center;line-height:64px;}
.${P}dmhead{height:104px;}
.${P}dmhead b{font-size:36px;}
.${P}dmhead small{font-size:24px;}
.${P}dmbody{top:104px;bottom:20px;gap:22px;padding:26px;}
.${P}row{margin:16px 26px 0;padding:12px 20px;border-radius:12px;background:rgba(245,239,228,0.06);font-size:34px;line-height:1.32;}
.${P}row small{display:block;font-size:22px;font-weight:700;color:${C.dim};text-transform:uppercase;letter-spacing:0.04em;}
.${P}row b{font-weight:800;font-size:40px;}
.${P}row2{display:flex;}
.${P}row2 .${P}row{flex:1;margin-right:0;}
.${P}row2 .${P}row:last-child{margin-right:26px;}
.${P}thumbs{display:flex;gap:10px;align-items:center;margin-top:4px;}
.${P}thumb{width:62px;height:96px;border-radius:10px;background:#16263D;border:2px solid ${C.warn};padding:8px 6px;display:flex;flex-direction:column;gap:6px;}
.${P}thumb i{display:block;height:9px;border-radius:5px;background:rgba(245,239,228,0.4);}
.${P}thumbs span{font-size:22px;font-weight:600;color:${C.muted};line-height:1.2;}
.${P}to{display:flex;gap:12px;align-items:center;margin-top:6px;}
.${P}to b{display:block;font-size:30px;}
.${P}to span{display:block;font-size:22px;color:${C.muted};}
.${P}sendbtn{position:absolute;right:26px;bottom:20px;padding:10px 44px;border-radius:12px;background:${C.teal};color:${C.ink};font-size:32px;font-weight:800;}
.${P}prel{padding:16px 30px;display:flex;flex-direction:column;gap:10px;}
.${P}prer{display:flex;align-items:center;gap:20px;height:78px;padding:0 18px;border-radius:12px;background:rgba(245,239,228,0.05);font-size:34px;font-weight:700;color:${C.muted};}
.${P}prenew{background:rgba(242,169,59,0.16);border:3px solid ${C.warn};color:${C.text};font-weight:800;font-size:40px;}
.${P}prenew.${P}done{background:rgba(63,182,139,0.18);border-color:${C.ok};}
.${P}plus{width:48px;height:48px;border-radius:50%;background:${C.warn};color:${C.ink};font-size:40px;line-height:46px;text-align:center;}
.${P}hud{position:absolute;left:0;right:0;top:112px;display:flex;justify-content:center;align-items:center;gap:14px;padding:0 40px;}
.${P}clockpill{flex:none;padding:10px 22px;border-radius:100px;background:${C.ink};border:3px solid ${C.teal};font-size:36px;font-weight:800;color:${C.text};white-space:nowrap;}
.${P}tag{padding:12px 28px;border-radius:100px;background:${C.soft};border:3px solid rgba(245,239,228,0.25);font-size:40px;font-weight:800;line-height:1.2;text-align:center;}
.${P}dots{display:inline-flex;gap:8px;margin-left:14px;vertical-align:middle;}
.${P}dots i{display:block;width:22px;height:22px;border-radius:50%;border:3px solid rgba(245,239,228,0.35);}
.${P}dimmer{position:absolute;inset:-300px;background:rgba(7,13,23,0.62);}
.${P}night{position:absolute;inset:-300px;background:radial-gradient(ellipse at 70% 75%, rgba(242,169,59,0.16), rgba(5,10,20,0.66) 60%);}
.${P}pbody{position:absolute;left:${PH.x}px;top:${PH.y}px;width:${PH.w}px;height:${PH.h}px;border-radius:${PH.r}px;background:#070D17;border:3px solid rgba(245,239,228,0.18);box-shadow:0 30px 60px rgba(0,0,0,0.55);}
.${P}pscreen{position:absolute;left:${PS.x - 3}px;top:${PS.y - 3}px;width:${PS.w}px;height:${PS.h}px;border-radius:${PS.r}px;overflow:hidden;background:#0E1A2C;}
.${P}notch{position:absolute;left:${PH.w / 2 - 60}px;top:22px;width:120px;height:30px;border-radius:15px;background:#000;}
.${P}papp{position:absolute;inset:0;padding:66px 34px 34px;}
.${P}pstat{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:26px;font-weight:700;color:${C.muted};padding:0 14px;height:40px;}
.${P}live{padding:3px 12px;border-radius:100px;background:rgba(63,182,139,0.2);color:${C.ok};font-size:19px;font-weight:800;white-space:nowrap;}
.${P}scr{position:absolute;left:34px;right:34px;top:116px;}
.${P}ahead{display:flex;align-items:center;gap:14px;margin:8px 0 28px;font-size:52px;font-weight:800;}
.${P}logo{display:inline-block;width:62px;height:62px;border-radius:18px;background:${C.teal};font-size:36px;line-height:62px;text-align:center;}
.${P}field{margin-bottom:22px;padding:14px 22px;border-radius:18px;background:${C.soft};font-size:34px;font-weight:600;}
.${P}field small{display:block;font-size:22px;color:${C.muted};}
.${P}btn{margin-top:30px;padding:24px;border-radius:22px;background:${C.teal};color:${C.ink};text-align:center;font-size:42px;font-weight:800;}
.${P}search{padding:18px 24px;border-radius:100px;background:${C.soft};font-size:36px;font-weight:600;margin-bottom:22px;}
.${P}res{display:flex;justify-content:space-between;align-items:center;padding:24px 22px;margin-bottom:14px;border-radius:20px;background:rgba(245,239,228,0.06);font-size:36px;}
.${P}res span{color:${C.muted};font-weight:600;}
.${P}cartbox{border-radius:24px;background:${C.soft};padding:6px 26px;}
.${P}crow{display:flex;justify-content:space-between;align-items:center;padding:22px 0;font-size:34px;font-weight:600;border-bottom:2px solid rgba(245,239,228,0.1);}
.${P}crow b{font-weight:800;}
.${P}csum{border-bottom:none;}
.${P}csum b{font-size:40px;}
.${P}okwrap{display:flex;flex-direction:column;align-items:center;gap:20px;padding-top:120px;text-align:center;}
.${P}okwrap b{font-size:50px;font-weight:800;line-height:1.15;}
.${P}okwrap span{font-size:30px;color:${C.muted};font-weight:600;}
.${P}pnotif{position:absolute;left:-10px;right:-10px;top:-80px;display:flex;align-items:center;gap:16px;padding:18px 22px;border-radius:24px;background:${C.text};color:${C.ink};box-shadow:0 14px 30px rgba(0,0,0,0.5);}
.${P}pnotif small{display:block;font-size:22px;font-weight:700;color:#4A5A70;}
.${P}pnotif b{display:block;font-size:32px;font-weight:800;}
.${P}bigapp{padding:0;}
.${P}bigcol{position:absolute;left:0;right:0;top:0;height:2000px;}
.${P}bighead{position:absolute;left:96px;top:${BIG.top}px;font-size:96px;font-weight:800;line-height:1;}
.${P}bigrow{position:absolute;left:26px;right:26px;height:${BIG.rowH - 18}px;padding:12px 22px 12px 74px;border-radius:22px;background:${C.soft};display:flex;flex-direction:column;justify-content:center;}
.${P}bigrow span{font-size:52px;font-weight:600;color:${C.muted};line-height:1.15;}
.${P}bigrow b{font-size:66px;font-weight:800;line-height:1.1;}
.${P}bigtot{background:#22406A;}
.${P}bigtot span{color:${C.text};}
.${P}bigbtn{position:absolute;left:26px;right:26px;height:170px;border-radius:30px;background:${C.teal};color:${C.ink};font-size:76px;font-weight:800;display:flex;align-items:center;justify-content:center;}
.${P}bigfixed{top:auto;bottom:44px;left:84px;right:84px;font-size:64px;box-shadow:0 -20px 30px rgba(14,26,44,0.9);}
.${P}bigstat{position:absolute;left:0;right:0;top:0;height:124px;padding:62px 34px 12px;background:#0E1A2C;box-shadow:0 10px 16px rgba(14,26,44,0.95);}
.${P}sethead{margin:26px 0 30px;font-size:44px;font-weight:600;color:${C.muted};}
.${P}sethead b{color:${C.text};font-weight:800;}
.${P}setcard{border-radius:28px;background:${C.soft};padding:30px 30px 36px;}
.${P}setprev{height:220px;font-size:60px;display:flex;align-items:center;justify-content:center;border-radius:20px;background:${C.panel};font-weight:800;line-height:1.05;text-align:center;}
.${P}setrow{display:flex;align-items:center;gap:22px;margin-top:40px;font-weight:800;}
.${P}slider{position:relative;flex:none;width:290px;height:14px;border-radius:7px;background:rgba(245,239,228,0.18);}
.${P}slider i{position:absolute;left:0;top:0;bottom:0;border-radius:7px;background:${C.teal};}
.${P}slider em{position:absolute;top:-7px;width:6px;height:28px;margin-left:-3px;border-radius:3px;background:rgba(245,239,228,0.4);}
.${P}slider u{position:absolute;top:50%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;background:${C.text};box-shadow:0 4px 12px rgba(0,0,0,0.4);}
.${P}setval{margin-top:34px;text-align:center;font-size:54px;font-weight:800;color:${C.text};}
.${P}setnote{margin-top:26px;text-align:center;font-size:28px;color:${C.muted};}
.${P}desktop{position:absolute;inset:0;}
.${P}mini{position:absolute;border-radius:44px;background:#070D17;border:3px solid rgba(245,239,228,0.2);box-shadow:0 20px 34px rgba(0,0,0,0.5);}
.${P}mscr{position:absolute;left:12px;top:12px;right:12px;bottom:12px;border-radius:34px;overflow:hidden;background:#0E1A2C;}
.${P}mring{box-shadow:0 0 0 8px ${C.warn},0 20px 34px rgba(0,0,0,0.5);}
.${P}mghost{background:transparent;border:5px dashed rgba(245,239,228,0.35);box-shadow:none;}
.${P}mlabel{position:absolute;left:50%;bottom:-62px;transform:translateX(-50%);padding:6px 20px;border-radius:100px;background:${C.soft};border:2px solid rgba(245,239,228,0.25);font-size:28px;font-weight:800;white-space:nowrap;}
.${P}mapp{position:absolute;inset:0;padding:44px 18px 18px;}
.${P}mhead{font-size:34px;font-weight:800;margin-bottom:18px;}
.${P}mrow{display:flex;justify-content:space-between;padding:12px 4px;font-size:21px;font-weight:600;border-bottom:2px solid rgba(245,239,228,0.1);}
.${P}mrow b{font-weight:800;}
.${P}mtot{border-bottom:none;font-size:24px;}
.${P}mbtn{margin-top:26px;padding:20px;border-radius:18px;background:${C.teal};color:${C.ink};text-align:center;font-size:30px;font-weight:800;}
.${P}mprev{height:130px;display:flex;align-items:center;justify-content:center;border-radius:16px;background:${C.panel};font-weight:800;}
.${P}mslider{position:relative;margin:58px 20px 0;height:12px;border-radius:6px;background:rgba(245,239,228,0.2);}
.${P}mslider i{position:absolute;left:0;top:0;bottom:0;border-radius:6px;background:${C.teal};}
.${P}mslider u{position:absolute;top:50%;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;background:${C.text};}
.${P}mtag{position:absolute;left:50%;top:330px;transform:translateX(-50%);padding:10px 22px;border-radius:14px;background:${C.text};color:${C.ink};font-size:34px;font-weight:800;white-space:nowrap;box-shadow:0 10px 20px rgba(0,0,0,0.4);}
.${P}mtag.${P}max{background:${C.warn};}
.${P}mtick{position:absolute;right:-18px;top:-18px;}
.${P}shotbig{position:absolute;left:190px;top:260px;width:700px;height:1240px;border-radius:40px;background:#0E1A2C;border:6px solid ${C.text};box-shadow:0 40px 80px rgba(0,0,0,0.6);overflow:hidden;}
.${P}shotlab{position:absolute;left:50%;top:-4px;transform:translate(-50%,-100%);}
.${P}nobtn{position:absolute;left:30px;right:30px;bottom:24px;height:100px;border-radius:24px;border:5px dashed ${C.err};display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:800;color:${C.err};}
.${P}bubble{position:absolute;left:90px;top:300px;width:900px;height:1000px;border-radius:120px;background:#2B2430;border:6px solid rgba(242,169,59,0.65);box-shadow:0 30px 70px rgba(0,0,0,0.55);overflow:hidden;}
.${P}bubdot{position:absolute;border-radius:50%;background:#2B2430;border:5px solid rgba(242,169,59,0.65);}
.${P}gmph{position:absolute;left:515px;top:200px;width:330px;height:600px;border-radius:44px;background:#070D17;border:4px solid rgba(245,239,228,0.25);transform:rotate(6deg);}
.${P}gmph div{position:absolute;inset:12px;border-radius:34px;background:#F5EFE4;color:${C.ink};padding:46px 20px;}
.${P}gmph b{display:block;font-size:84px;font-weight:800;line-height:1;}
.${P}gmph span{display:block;margin-top:24px;font-size:54px;font-weight:800;line-height:1.1;}
.${P}memo{position:absolute;left:0;right:0;bottom:46px;text-align:center;font-size:40px;font-weight:700;color:#F2D6A8;}
.${P}ringo{position:absolute;border:8px solid ${C.warn};border-radius:40px;}
.${P}ringg{position:absolute;border:8px solid ${C.ok};border-radius:40px;}
.${P}name{position:absolute;padding:10px 24px;border-radius:100px;background:${C.soft};border:3px solid ${C.teal};font-size:34px;font-weight:700;white-space:nowrap;}
.${P}bigq{position:absolute;width:220px;height:220px;border-radius:40px;background:${C.warn};color:${C.ink};font-size:170px;font-weight:800;text-align:center;line-height:220px;box-shadow:0 20px 40px rgba(0,0,0,0.5);}
.${P}cup{position:absolute;}
.${P}call{position:absolute;inset:0;background:linear-gradient(180deg,#3A2E36,#2A2230 70%,#231C28);}
.${P}callglow{position:absolute;left:-200px;top:-100px;width:700px;height:700px;background:radial-gradient(circle, rgba(242,169,59,0.35), rgba(242,169,59,0) 65%);}
.${P}callroom{position:absolute;inset:0;}
.${P}gm{position:absolute;left:-74px;top:440px;}
.${P}gmphone{position:absolute;left:282px;top:500px;width:236px;height:420px;border-radius:34px;background:#070D17;border:4px solid rgba(245,239,228,0.3);transform:rotate(-4deg);box-shadow:0 20px 30px rgba(0,0,0,0.5);}
.${P}gmscr{position:absolute;inset:10px;border-radius:26px;background:#0E1A2C;padding:30px 16px;overflow:hidden;}
.${P}gmt{font-size:32px;font-weight:600;color:${C.muted};}
.${P}gmv{font-size:37px;font-weight:800;}
.${P}gmbtn{position:absolute;left:12px;right:12px;bottom:46px;height:110px;border-radius:24px;background:${C.teal};color:${C.ink};white-space:nowrap;font-size:34px;font-weight:800;display:flex;align-items:center;justify-content:center;}
.${P}gmok{position:absolute;inset:0;background:#0E1A2C;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;}
.${P}gmok b{font-size:40px;font-weight:800;line-height:1.1;}
.${P}gmtap{position:absolute;left:355px;top:790px;width:90px;height:90px;border-radius:50%;border:6px solid ${C.text};}
.${P}calltop{position:absolute;left:0;right:0;top:56px;text-align:center;}
.${P}callname{font-size:44px;font-weight:800;}
.${P}calltime{font-size:26px;font-weight:600;color:${C.muted};}
.${P}callchip{display:inline-block;margin-top:14px;padding:8px 20px;border-radius:100px;background:rgba(63,182,139,0.25);border:2px solid ${C.ok};font-size:26px;font-weight:800;color:${C.text};}
.${P}calling{position:absolute;inset:0;background:#1B2E4A;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;}
.${P}calling b{font-size:56px;font-weight:800;}
.${P}calling span{font-size:32px;color:${C.muted};font-weight:600;}
.${P}callav{width:240px;height:240px;border-radius:50%;overflow:hidden;background:#3A2E36;border:6px solid ${C.teal};display:flex;justify-content:center;padding-top:10px;}
.${P}callbar{position:absolute;left:0;right:0;bottom:40px;display:flex;justify-content:center;gap:40px;}
.${P}callbar i{display:block;width:90px;height:90px;border-radius:50%;}
.${P}selfview{position:absolute;right:26px;top:220px;border-radius:16px;overflow:hidden;border:3px solid rgba(245,239,228,0.4);}
.${P}home{background:linear-gradient(170deg,#1B2E4A,#0E1A2C 60%);}
.${P}homeclock{margin-top:70px;text-align:center;font-size:150px;font-weight:300;line-height:1;}
.${P}homedate{text-align:center;font-size:32px;color:${C.muted};font-weight:600;}
.${P}callend{margin:40px auto 0;width:470px;padding:14px 20px;border-radius:18px;background:rgba(245,239,228,0.1);text-align:center;font-size:30px;color:${C.text};font-weight:600;}
.${P}fbcard{position:absolute;left:24px;right:24px;top:560px;padding:26px 28px 34px;border-radius:30px;background:${C.text};color:${C.ink};box-shadow:0 20px 40px rgba(0,0,0,0.5);}
.${P}fbhead{display:flex;align-items:center;gap:14px;font-size:30px;}
.${P}fbhead b{font-weight:800;}
.${P}fbhead small{margin-left:auto;font-size:22px;color:#4A5A70;font-weight:600;}
.${P}fbtext{margin-top:20px;font-size:50px;font-weight:800;line-height:1.18;}
.${P}glow{position:absolute;left:40px;top:300px;width:1000px;height:1000px;border-radius:50%;background:radial-gradient(circle, rgba(242,169,59,0.45), rgba(242,169,59,0) 62%);}
.${P}track{position:absolute;left:70px;right:70px;top:500px;height:12px;border-radius:6px;background:rgba(245,239,228,0.2);}
.${P}trackfill{position:absolute;left:0;top:0;bottom:0;border-radius:6px;background:${C.teal};}
.${P}milestone{position:absolute;top:470px;width:72px;height:72px;margin-left:-36px;border-radius:50%;background:${C.soft};border:5px solid rgba(245,239,228,0.4);}
.${P}mlab{position:absolute;top:370px;transform:translateX(-50%);font-size:36px;font-weight:700;color:${C.muted};white-space:nowrap;}
.${P}flag{position:absolute;left:510px;top:330px;}
.${P}flaglab{position:absolute;left:540px;top:578px;transform:translateX(-50%);padding:10px 26px;border-radius:100px;background:${C.teal};color:${C.ink};font-size:42px;font-weight:800;white-space:nowrap;}
.${P}runner{position:absolute;top:478px;width:56px;height:56px;margin-left:-28px;border-radius:50%;background:${C.text};box-shadow:0 0 0 8px rgba(245,239,228,0.2);}
.${P}more{position:absolute;right:40px;top:478px;font-size:60px;font-weight:800;color:${C.muted};line-height:40px;}
.${P}tbub{position:absolute;padding:20px 28px;border-radius:30px;border-bottom-left-radius:8px;background:${C.text};color:${C.ink};font-size:40px;font-weight:800;line-height:1.15;box-shadow:0 14px 28px rgba(0,0,0,0.45);}
.${P}tbub.${P}faint{background:rgba(245,239,228,0.15);color:${C.text};box-shadow:none;}
.${P}tlist{position:absolute;left:70px;right:70px;top:930px;border-radius:26px;background:${C.panel};border:3px solid rgba(245,239,228,0.15);overflow:hidden;}
.${P}tlist .${P}whead{font-size:34px;height:72px;}
.${P}tlist .${P}prel{padding:18px 26px 24px;}
.${P}tlist .${P}prer{height:62px;font-size:32px;}
.${P}tlist .${P}prel{gap:8px;}
.${P}tlist .${P}prenew{font-size:40px;height:84px;}
.${P}qcard{position:absolute;left:60px;right:60px;padding:34px 36px 38px;border-radius:30px;background:${C.soft};border:5px solid ${C.teal};text-align:center;box-shadow:0 24px 50px rgba(0,0,0,0.55);}
.${P}qcard b{display:block;font-size:72px;font-weight:800;line-height:1.1;}
.${P}qcard span{display:block;margin-top:12px;font-size:44px;font-weight:700;color:${C.teal};}
.${P}fam{display:flex;justify-content:center;gap:26px;margin-top:22px;}
.${P}fam div{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:28px;font-weight:700;color:${C.muted};}
`;

// ── frame assembly ────────────────────────────────────────────────────────────
// start state: cam, zoom {s,x,y}, hands (0 up / 1 dropped), phone (0 hidden / 1 up), table (0/1), night (0/1)
function frameFile(f, spec) {
  const P = `f${String(f.n).padStart(2, "0")}-`;
  const D = f.D;
  const st = spec.start;
  const hudIn = typeof spec.hudIn === "function" ? spec.hudIn(f) : spec.hudIn;
  const sub = (s) => (s ?? "").replaceAll("$P", P);
  const tag = spec.tagHtml ?? (spec.tag ? esc(spec.tag) : "");
  const hud = `<div class="${P}hud">${spec.clock ? `<div id="${P}clockpill" class="${P}clockpill">${spec.clock}</div>` : ""}${tag ? `<div id="${P}tag" class="${P}tag">${sub(tag)}</div>` : ""}</div>`;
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
      ${place(prefixIds(MAI, P), "position:absolute;left:1220px;top:0;")}
      ${place(MONITOR, "position:absolute;left:0;top:0;")}
      <div id="${P}screen" class="${P}screen">${sub(menubar(spec.menuClock ?? spec.clock ?? "8:15"))}${sub(spec.screen)}</div>
      ${place(prefixIds(KEYBOARD, P), "position:absolute;left:0;top:0;")}
      ${sub(spec.world)}
    </div>
    <div id="${P}night" class="${P}night" style="opacity:${st.night ? 1 : 0};"></div>
    <div id="${P}dimmer" class="${P}dimmer" style="opacity:0;"></div>
  </div>
  <div id="${P}fg" class="${P}layer clip" data-start="0" data-duration="${D}" data-track-index="2">${place(prefixIds(HANDS_KB, P), "position:absolute;left:0;top:0;")}</div>
  <div id="${P}table" class="${P}layer clip" data-layout-allow-overlap data-start="0" data-duration="${D}" data-track-index="3" style="opacity:${st.table ? 1 : 0};">${sub(spec.table ?? "")}</div>
  <div id="${P}phone" class="${P}layer clip" data-layout-allow-overlap data-start="0" data-duration="${D}" data-track-index="4">${phoneLayer(P, sub(spec.phone ?? ""), spec.phoneOpts ?? {})}</div>
  <div id="${P}ov" class="${P}layer clip" data-layout-allow-overlap data-start="0" data-duration="${D}" data-track-index="5">${sub(spec.overlay)}${hud}</div>
</div>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
<script>
(function () {
  const P = "${P}";
  const $ = (s) => document.getElementById(P + s);
  const tl = gsap.timeline({ paused: true });
  const PAR = ${PARALLAX};
  const E = ${JSON.stringify(E)};
  gsap.set($("zoom"), { scale: ${st.zoom.s}, transformOrigin: "${st.zoom.x}px ${st.zoom.y}px" });
  gsap.set($("pan"), { x: ${-st.cam} });
  gsap.set($("wall"), { x: ${r2(st.cam * (1 - PARALLAX))} });
  gsap.set($("fg"), { y: ${(st.hands ?? 0) * 900} });
  gsap.set($("phone"), { y: ${st.phone ? 0 : 1600}, opacity: ${st.phone ? 1 : 0} });
  gsap.set($("dimmer"), { opacity: ${st.phone || st.table ? 1 : 0} });
  gsap.set($("zoom"), { filter: "${st.phone || st.table ? "blur(6px)" : "blur(0px)"}" });
  const pan = (to, at, dur = 1.0) => {
    tl.to($("pan"), { x: -to, duration: dur, ease: E.move }, at);
    tl.to($("wall"), { x: to * (1 - PAR), duration: dur, ease: E.move }, at);
    tl.to($("zoom"), { filter: "blur(6px)", duration: dur * 0.45, ease: "power1.in" }, at);
    tl.to($("zoom"), { filter: "blur(0px)", duration: dur * 0.55, ease: "power1.out" }, at + dur * 0.45);
  };
  const hands = (to, at, dur = 0.5) => tl.to($("fg"), { y: to * 900, duration: dur, ease: to ? E.exit : E.enter }, at);
  const zoom = (sc, at, dur = 1.2, ox, oy) => { if (ox !== undefined) tl.set($("zoom"), { transformOrigin: ox + "px " + oy + "px" }, at); tl.to($("zoom"), { scale: sc, duration: dur, ease: E.camera }, at); };
  const phoneUp = (at, dur = 0.6) => { tl.to($("phone"), { y: 0, opacity: 1, duration: dur, ease: E.enter }, at); tl.to($("dimmer"), { opacity: 1, duration: dur }, at); tl.to($("zoom"), { filter: "blur(6px)", duration: dur }, at); };
  const phoneDown = (at, dur = 0.5) => { tl.to($("phone"), { y: 1600, opacity: 0, duration: dur, ease: E.exit }, at); tl.to($("dimmer"), { opacity: 0, duration: dur }, at); tl.to($("zoom"), { filter: "blur(0px)", duration: dur }, at); };
  const tableIn = (at, dur = 0.5) => { tl.fromTo($("table"), { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: dur, ease: E.enter }, at); tl.to($("dimmer"), { opacity: 1, duration: dur }, at); };
  const typing = (at, dur) => { for (let k = 0, t = at; t < at + dur; k++, t += 0.12) { const h = $(k % 2 ? "hand-l" : "hand-r"); tl.to(h, { y: -8, duration: 0.05 }, t); tl.to(h, { y: 0, duration: 0.06 }, t + 0.06); const key = $("key-" + (1 + (k * 2) % 3) + "-" + ((k * 5 + 3) % 14)); if (key) { tl.to(key, { fill: "${C.teal}", duration: 0.03 }, t); tl.to(key, { fill: "#2E4566", duration: 0.08 }, t + 0.08); } } };
  const breathe = (from, to) => { for (let t = from; t < to - 1.4; t += 3) { tl.to([$("hand-l"), $("hand-r")], { y: -3, duration: 1.5, ease: "sine.inOut" }, t); tl.to([$("hand-l"), $("hand-r")], { y: 0, duration: 1.5, ease: "sine.inOut" }, t + 1.5); } };
  const pbreathe = (from, to) => { for (let t = from; t < to - 1.4; t += 3) { tl.to($("pbody"), { y: -4, duration: 1.5, ease: "sine.inOut" }, t); tl.to($("pbody"), { y: 0, duration: 1.5, ease: "sine.inOut" }, t + 1.5); } };
  const thumbTap = (at, side = "r") => { const th = $("thumb-" + side); if (!th) return; tl.to(th, { x: 24, y: -30, duration: 0.12, ease: "power2.out" }, at - 0.12); tl.to(th, { x: 0, y: 0, duration: 0.2, ease: "power2.in" }, at + 0.04); };
  const thumbSwipe = (at, side = "r") => { const th = $("thumb-" + side); if (!th) return; tl.fromTo(th, { y: 0 }, { y: -70, duration: 0.22, ease: "power2.inOut" }, at); tl.to(th, { y: 0, duration: 0.2, ease: "power2.out" }, at + 0.24); };
  const pop = (el, at, from = 0.6) => tl.fromTo(el, { opacity: 0, scale: from }, { opacity: 1, scale: 1, duration: 0.4, ease: E.pop }, at);
  const fadeIn = (el, at, dur = 0.4, dy = 14) => tl.fromTo(el, { opacity: 0, y: dy }, { opacity: 1, y: 0, duration: dur, ease: E.enter }, at);
  const fadeOut = (el, at, dur = 0.3) => tl.to(el, { opacity: 0, duration: dur, ease: E.exit }, at);
  const swap = (a, b, at, dur = 0.3) => { tl.to($(a), { opacity: 0, x: -40, duration: 0.16, ease: E.exit }, at); tl.fromTo($(b), { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: dur, ease: E.enter }, at + 0.16); };
  const blink = (el, at) => tl.to(el, { scaleY: 0.1, transformOrigin: "50% 50%", duration: 0.06, yoyo: true, repeat: 1 }, at);
  ${hudIn === 0 ? "" : `if ($("tag")) fadeIn($("tag"), ${r2(hudIn ?? 0.1)}, 0.4, 10);`}
  ${spec.clockIn != null ? `if ($("clockpill")) tl.fromTo($("clockpill"), { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.4, ease: E.enter }, ${spec.clockIn});` : ""}
  ${f.n < FRAMES.length ? `if ($("tag")) tl.to($("tag"), { opacity: 0, duration: 0.2, ease: E.exit }, ${r2(D - 0.22)}); if ($("clockpill")) tl.to($("clockpill"), { opacity: 0, duration: 0.2, ease: E.exit }, ${r2(D - 0.22)});` : ""}
${spec.script(f, D)}
  window.__timelines["${f.id}"] = tl;
})();
</script>
</template>
`;
}

// ── per-scene specs ───────────────────────────────────────────────────────────
const S0 = { cam: CAM.mon, zoom: { s: 1, x: 540, y: 640 }, hands: 0, phone: 0 };
const CARD_O = { x: 68 + 470 + 227, y: 258 + 50 + 150 }; // feedback card centre (world)
const cup = `<svg class="$Pcup" style="left:930px;top:1030px;" width="120" height="150" viewBox="0 0 120 150"><g id="$Psteam" opacity="0.7"><path d="M40 40 C 30 20 50 14 40 -6 M64 40 C 54 20 74 14 64 -6" stroke="#F5EFE4" stroke-opacity="0.5" stroke-width="6" fill="none" stroke-linecap="round"/></g><rect x="14" y="50" width="76" height="92" rx="14" fill="#F5EFE4"/><path d="M90 70 c 26 0 26 46 0 46" stroke="#F5EFE4" stroke-width="10" fill="none"/><rect x="22" y="58" width="60" height="14" rx="6" fill="#6B4A3A"/></svg>`;
const mySetPhones = (labels) => [0, 1, 2, 3, 4].map((i) => miniPhone(i, miniSet("mid"), `Máy thử ${i + 1}`)).join("") +
  (labels ? [0, 1, 2, 3, 4].map((i) => `<div id="$Pmd${i}" class="$Pmtag" style="left:${SLOT(i).x + 150}px;top:${SLOT(i).y + 400}px;opacity:0;">Mặc định</div>`).join("") : "");

const SPECS = {
  hook: { start: S0, tag: SB.scenes[0].onScreenText, hudIn: 0,
    screen: postList() + fbCard(), world: cup,
    script: (f, D) => `
  // frame 0 fully composed: five green ticks + the customer's card; push in on the card at 0.3 s
  zoom(1.16, 0.3, 0.7, 640, 560);
  tl.fromTo($("fb"), { boxShadow: "0 0 0 5px ${C.warn}, 0 24px 40px rgba(0,0,0,0.5)" }, { boxShadow: "0 0 0 16px ${C.warn}, 0 24px 40px rgba(0,0,0,0.5)", duration: 0.25, ease: "power2.out" }, ${r2(Math.max(0.5, cue("hook", "sao", 1, 0.9) - 0.32))});
  tl.to($("fb"), { boxShadow: "0 0 0 6px ${C.warn}, 0 24px 40px rgba(0,0,0,0.5)", duration: 0.5, ease: E.enter }, ${r2(Math.max(0.75, cue("hook", "sao", 1, 0.9) - 0.07))});
  tl.to([${[0, 1, 2, 3, 4].map((i) => `$("pt${i}")`).join(",")}], { opacity: 0.55, duration: 0.4 }, ${r2(cue("hook", "sao", 1, 0.9))});
  breathe(0.2, ${D});` },

  smoke: { start: { ...S0, zoom: { s: 1.16, x: 640, y: 560 } }, menuClock: "8:00", clock: "15 phút trước · 8:00", clockIn: 0.05,
    tagHtml: `Kiểm tra nhanh: <span id="$Pcount">0</span>/5`, hudIn: 0.15,
    screen: postList() + fbCard(), world: cup, phone: smokeScreens(),
    script: (f, D) => {
      const tL = cue("smoke", "đăng", 1, 2.5), tT = cue("smoke", "tìm", 1, 3.0), tD = cue("smoke", "đặt", 1, 3.3), tX = cue("smoke", "xanh", 1, 3.8);
      return `
  // rewind 15 min: the card is not there yet; hands lift the phone
  tl.set($("fb"), { opacity: 0 }, 0); ${[0, 1, 2, 3, 4].map((i) => `tl.set($("pt${i}"), { opacity: 0 }, 0);`).join(" ")}
  zoom(1, 0, 0.5); hands(1, 0.05, 0.4); phoneUp(0.1, 0.55);
  thumbTap(${r2(tL - 0.05)}); tl.set($("count"), { textContent: "1" }, ${r2(tL)});
  swap("scr-login", "scr-search", ${r2(tT - 0.25)}); thumbTap(${r2(tT)}); tl.set($("count"), { textContent: "2" }, ${r2(tT)});
  swap("scr-search", "scr-cart", ${r2(tD - 0.3)}); tl.set($("count"), { textContent: "3" }, ${r2(tD)});
  thumbTap(${r2(tD + 0.25)}, "l"); tl.to($("sbtn"), { scale: 0.94, duration: 0.08, yoyo: true, repeat: 1 }, ${r2(tD + 0.25)});
  swap("scr-cart", "scr-ok", ${r2(tD + 0.35)}); tl.set($("count"), { textContent: "4" }, ${r2(tD + 0.4)});
  pop($("okt"), ${r2(tD + 0.4)}, 0.6);
  tl.fromTo($("notif"), { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: 0.35, ease: E.enter }, ${r2(tX - 0.1)}); tl.set($("count"), { textContent: "5" }, ${r2(tX)});
  tl.fromTo($("tag"), { boxShadow: "0 0 0 0px ${C.ok}" }, { boxShadow: "0 0 0 6px ${C.ok}", duration: 0.3 }, ${r2(tX)});
  tl.to($("tag"), { borderColor: "${C.ok}", duration: 0.3 }, ${r2(tX)});
  pbreathe(0.8, ${D});`;
    } },

  relief: { start: { ...S0, hands: 1, phone: 1 }, clock: "8:14", clockIn: 0.1, tag: SB.scenes[2].onScreenText, hudIn: () => cue("relief", "góp", 1, 2.4),
    screen: postList({ labels: true, compact: true }) + maiChat(), world: cup, phone: smokeScreens(),
    script: (f, D) => {
      const tTho = cue("relief", "thở", 1, 0.4), tGo = cue("relief", "gõ", 1, 1.1), tEnd = cue("relief", "thì", 1, 2.3), tGop = cue("relief", "góp", 1, 2.5);
      const txt = "Ổn hết rồi chị ơi";
      const steps = txt.length;
      return `
  tl.set($("scr-login"), { opacity: 0 }, 0); tl.set($("scr-ok"), { opacity: 1 }, 0); tl.set($("notif"), { opacity: 1 }, 0);
  phoneDown(0, 0.45); hands(0, 0.3, 0.4);
  // lean back (the sigh): small pull-back, then lean in to type
  tl.fromTo($("zoom"), { scale: 1.04, transformOrigin: "540px 700px" }, { scale: 0.97, duration: 0.9, ease: E.camera }, ${r2(Math.max(0.3, tTho - 0.1))});
  tl.to($("steam"), { y: -14, opacity: 0.3, duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: 1 }, 0.2);
  zoom(1.1, ${r2(tGo - 0.1)}, 1.0, 760, 700);
  ${Array.from({ length: steps }, (_, k) => `tl.set($("typing"), { textContent: ${JSON.stringify(txt.slice(0, k + 1))} }, ${r2(tGo + (k * (tEnd - tGo - 0.15)) / steps)});`).join("\n  ")}
  typing(${r2(tGo)}, ${r2(Math.max(0.4, tEnd - tGo - 0.15))});
  tl.to($("caret"), { opacity: 0, duration: 0.01, repeat: 5, yoyo: true, repeatDelay: 0.25 }, ${r2(tEnd)});
  // the new feedback cuts in: hands freeze, camera snaps to the popup
  tl.fromTo($("new"), { opacity: 0, y: -70, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: E.enter }, ${r2(tGop - 0.15)});
  zoom(1.14, ${r2(tGop - 0.15)}, 0.6, 600, 620);
  tl.fromTo($("new"), { boxShadow: "0 0 0 5px ${C.warn}, 0 24px 40px rgba(0,0,0,0.55)" }, { boxShadow: "0 0 0 14px ${C.warn}, 0 24px 40px rgba(0,0,0,0.55)", duration: 0.25, yoyo: true, repeat: 1 }, ${r2(tGop + 0.2)});`;
    } },

  feedback: { start: { ...S0, zoom: { s: 1.1, x: 540, y: 600 } }, tag: SB.scenes[3].onScreenText,
    screen: fbCard({ big: true }), world: cup,
    script: (f, D) => {
      const tNut = cue("feedback", "nút", 1, 1.6), tBa = cue("feedback", "bà", 1, 2.2), tChao = cue("feedback", "cháo", 1, 3.5);
      return `
  tl.from($("fbig"), { opacity: 0, scale: 0.96, duration: 0.3, ease: E.enter }, 0);
  zoom(1.1, 0, 0.01, 540, 600);
  tl.to($("zoom"), { scale: 1.15, duration: ${r2(D)}, ease: "none" }, 0.01);
  tl.to($("qhl"), { backgroundColor: "rgba(242,169,59,0.45)", duration: 0.3 }, ${r2(tNut)});
  tl.fromTo($("q2"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, ease: E.enter }, ${r2(tBa - 0.1)});
  tl.to($("qhl2"), { backgroundColor: "rgba(20,184,166,0.3)", duration: 0.3 }, ${r2(cue("feedback", "tự", 1, 2.8))});
  breathe(0.2, ${D});`;
    } },

  puzzle: { start: { ...S0, table: 1, zoom: { s: 1.3, x: 540, y: 560 } }, clock: "8:20", tag: SB.scenes[4].onScreenText, hudIn: () => cue("puzzle", "sao", 1, 4.3),
    screen: "", world: cup,
    table: deskTop([0, 1, 2, 3, 4].map((i) => miniPhone(i, miniCart(), `Máy thử ${i + 1}`)).join("") +
      [0, 1, 2, 3, 4].map((i) => tickSvg(`$Pmt${i}`, 84, `position:absolute;left:${SLOT(i).x + 240}px;top:${SLOT(i).y - 28}px;opacity:0;`)).join("") +
      miniPhone(5, "", "Máy của khách", { ghost: true }) +
      `<div id="$Pghq" style="position:absolute;left:${SLOT(5).x + 150}px;top:${SLOT(5).y + 270}px;transform:translate(-50%,-50%);font-size:150px;font-weight:800;color:rgba(245,239,228,0.35);">?</div>` +
      `<div id="$Pshot" class="$Pshotbig" style="opacity:0;">${bigCart({ clock: "8:12", noBtn: true }).replace('class="$Ppapp $Pbigapp"', 'class="$Ppapp $Pbigapp" style="transform:scale(1.268);transform-origin:0 0;"').replace('id="$Pbig"', `id="$Pbig" style="transform:translateY(-414px);"`)}
        <div id="$Pnobtn" class="$Pnobtn" style="opacity:0;">Nút Đặt hàng đâu?</div></div>
      <div id="$Pshotlab" class="$Pname" style="left:540px;top:236px;transform:translateX(-50%);opacity:0;">Ảnh khách gửi</div>` +
      `<div id="$Pptr" style="position:absolute;left:0;top:0;">${pointHand("$Pptrsvg")}</div>`),
    script: (f, D) => {
      const tNam = cue("puzzle", "năm", 1, 0.5), tNut = cue("puzzle", "nút", 1, 2.6), tPh = cue("puzzle", "phóng", 1, 3.1), tChu = cue("puzzle", "chữ", 1, 4.5);
      const taps = [0, 1, 2, 3, 4].map((i) => r2(tNam + 0.15 + (i * (tNut - tNam)) / 5));
      const tgt = (i) => ({ x: SLOT(i).x + 150, y: SLOT(i).y + 430 });
      return `
  tl.set($("table"), { opacity: 1 }, 0);
  tableIn(0, 0.35);
  tl.set($("ptr"), { x: 160, y: 2000 }, 0);
  ${taps.map((t, i) => `tl.to($("ptr"), { x: ${tgt(i).x}, y: ${tgt(i).y}, duration: ${i ? 0.22 : 0.4}, ease: E.move }, ${r2(t - (i ? 0.24 : 0.42))});
  tl.to($("ptr"), { scale: 0.94, duration: 0.07, yoyo: true, repeat: 1, transformOrigin: "0 0" }, ${t});
  pop($("mt${i}"), ${r2(t + 0.05)}, 0.5);`).join("\n  ")}
  tl.to($("ptr"), { x: 1100, y: 2000, duration: 0.4, ease: E.exit }, ${r2(tPh - 0.4)});
  // the customer's screenshot rises out of the empty slot and fills the frame
  tl.fromTo($("shot"), { opacity: 0, scale: 0.43, x: ${SLOT(5).x + 150 - 540}, y: ${SLOT(5).y + 270 - 880} }, { opacity: 1, scale: 1, x: 0, y: 0, duration: 0.55, ease: E.enter }, ${r2(tPh)});
  tl.to($("ghq"), { opacity: 0, duration: 0.2 }, ${r2(tPh)});
  fadeIn($("shotlab"), ${r2(tPh + 0.4)}, 0.3, 8);
  tl.to([0,1,2,3,4].map((k) => $("mp" + k)), { opacity: 0.25, duration: 0.4 }, ${r2(tPh)});
  ${[0, 1, 2, 3, 4].map((i) => `tl.to($("mt${i}"), { opacity: 0.25, duration: 0.4 }, ${r2(tPh)});`).join(" ")}
  pop($("nobtn"), ${r2(tChu + 0.3)}, 0.8);`;
    } },

  insight: { start: { ...S0, table: 1, zoom: { s: 1.3, x: 540, y: 560 } }, clock: "8:30", clockIn: 0.1, tag: SB.scenes[5].onScreenText, hudIn: () => cue("insight", "chỉnh", 1, 3.9),
    screen: "", world: cup,
    table: deskTop([0, 1, 2, 3, 4].map((i) => miniPhone(i, miniCart(), `Máy thử ${i + 1}`)).join("")),
    overlay: `<div id="$Pbubwrap">
      <div id="$Pbub" class="$Pbubble">
        <div style="position:absolute;left:-30px;top:200px;">${grandma("$P", 560, { tint: true })}</div>
        <div id="$Pgmph2" class="$Pgmph"><div><b>Chủ nhật</b><span>Cháu ơi, cuối tuần về chơi nhé!</span></div></div>
        <div class="$Pmemo">Điện thoại của bà nội</div>
      </div></div>`,
    phone: settingsScreen({ val: "mid" }),
    script: (f, D) => {
      const tBa = cue("insight", "bà", 1, 0.7), tChinh = cue("insight", "chỉnh", 1, 3.9), tMinh2 = cue("insight", "mình", 2, 3.3);
      const tBub = r2(Math.max(0.15, tBa - 0.5));
      const tOut = r2(tMinh2 - 0.05), tDrag = r2(tChinh - 0.05);
      return `
  tl.set($("table"), { opacity: 1 }, 0);
  tl.to($("table"), { opacity: 0.35, duration: 0.4 }, 0.1);
  ${["bubwrap"].map((x) => `tl.set($("${x}"), { opacity: 0 }, 0);`).join("")}
  tl.fromTo($("bubwrap"), { opacity: 0, scale: 0.9, transformOrigin: "200px 1600px" }, { opacity: 1, scale: 1, duration: 0.5, ease: E.enter }, ${tBub});
  tl.to($("gm-head"), { rotation: -3, svgOrigin: "200 300", duration: 0.6, ease: "sine.inOut", yoyo: true, repeat: 1 }, ${r2(tBub + 0.6)});
  tl.to($("gm-eyes"), { opacity: 0, duration: 0.05 }, ${r2(tBub + 1.2)}); tl.to($("gm-smileeyes"), { opacity: 1, duration: 0.05 }, ${r2(tBub + 1.2)});
  tl.fromTo($("bub"), { y: 0 }, { y: -10, duration: 2, ease: "sine.inOut" }, ${r2(tBub + 0.5)});
  tl.to($("gmph2"), { scale: 1.06, rotation: 2, transformOrigin: "50% 60%", duration: ${r2(Math.max(0.8, tOut - tBub - 1.2))}, ease: E.camera }, ${r2(tBub + 1.0)});
  tl.to($("bubwrap"), { opacity: 0, scale: 1.06, duration: 0.4, ease: E.exit }, ${tOut});
  tl.to($("table"), { opacity: 0, duration: 0.3 }, ${tOut});
  hands(1, 0, 0.01);
  phoneUp(${r2(tOut + 0.1)}, 0.5);
  // drag the font-size slider to the right end: 1 tick per stop
  tl.fromTo($("set-knob"), { x: 0 }, { x: 194, duration: 0.6, ease: E.move }, ${tDrag});
  tl.fromTo($("set-fill"), { scaleX: 0.33 }, { scaleX: 1, duration: 0.6, ease: E.move }, ${tDrag});
  tl.to($("thumb-r"), { x: 60, y: -40, duration: 0.6, ease: E.move }, ${tDrag});
  tl.fromTo($("set-prev"), { scale: 1 }, { scale: 2, duration: 0.6, ease: E.move }, ${tDrag});
  tl.set($("set-val"), { textContent: "150%" }, ${r2(tDrag + 0.3)});
  tl.set($("set-val"), { textContent: "200%" }, ${r2(tDrag + 0.6)});
  tl.to($("set-val"), { color: "${C.warn}", duration: 0.2 }, ${r2(tDrag + 0.6)});`;
    } },

  found: { start: { ...S0, hands: 1, phone: 1 }, menuClock: "8:35", tag: SB.scenes[6].onScreenText, hudIn: () => cue("found", "đẩy", 1, 2.2) - 0.1,
    screen: fbCard({ big: true, second: true }), world: cup,
    phone: bigCart() + `<div id="$Pring" class="$Pringo" style="left:8px;right:8px;bottom:-40px;height:90px;border-width:10px;opacity:0;"></div>`,
    overlay: `<div id="$Pcall1" style="position:absolute;left:14px;top:880px;width:200px;padding:10px 6px;border-radius:18px;background:rgba(11,20,36,0.9);border:3px solid ${C.warn};text-align:center;font-size:38px;font-weight:800;line-height:1.1;color:${C.warn};opacity:0;">Nút<br>ở dưới<br>này</div><svg id="$Pcallarw" width="200" height="260" viewBox="0 0 200 260" style="position:absolute;left:60px;top:1060px;opacity:0;overflow:visible;transform:scaleX(-1);"><path id="$Pcallarwp" d="M170 10 C 170 110 130 170 70 200" stroke="${C.warn}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M96 172 L64 202 L104 214" stroke="${C.warn}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    script: (f, D) => {
      const tDay = cue("found", "đây", 1, 0.1), tDay2 = cue("found", "đẩy", 1, 2.2), tVuot = cue("found", "vuốt", 1, 3.0);
      return `
  hands(1, 0, 0.01);
  // swipe 1 → reaches the scroll limit: "Tổng tiền" at the bottom, button only a 14 px sliver
  thumbSwipe(0.35);
  tl.to($("big"), { y: -${BIG_SCROLL}, duration: 0.55, ease: E.move }, 0.4);
  thumbSwipe(1.05);
  tl.to($("big"), { y: -${BIG_SCROLL + 12}, duration: 0.18, ease: "power2.out" }, 1.1); tl.to($("big"), { y: -${BIG_SCROLL}, duration: 0.3, ease: "back.out(2)" }, 1.28);
  // the find: ring the sliver + push in
  tl.fromTo($("ring"), { opacity: 0, scale: 1.2 }, { opacity: 1, scale: 1, duration: 0.35, ease: E.enter }, ${r2(tDay2 - 0.1)});
  fadeIn($("call1"), ${r2(tDay2 + 0.25)}, 0.3, -10);
  tl.set($("callarw"), { opacity: 1 }, ${r2(tDay2 + 0.35)});
  tl.fromTo($("callarwp"), { strokeDasharray: 260, strokeDashoffset: 260 }, { strokeDashoffset: 0, duration: 0.4, ease: E.enter }, ${r2(tDay2 + 0.35)});
  tl.to($("ring"), { opacity: 0.4, duration: 0.3, yoyo: true, repeat: 3 }, ${r2(tDay2 + 0.5)});
  tl.to($("phone"), { scale: 1.14, transformOrigin: "540px 1400px", duration: 1.2, ease: E.camera }, ${r2(tDay2 - 0.2)});
  // "vuốt mãi cũng không tới": two more swipes that bounce back
  ${[0, 0.5].map((d) => `thumbSwipe(${r2(tVuot + d)}); tl.to($("big"), { y: -${BIG_SCROLL + 12}, duration: 0.16, ease: "power2.out" }, ${r2(tVuot + d + 0.04)}); tl.to($("big"), { y: -${BIG_SCROLL}, duration: 0.28, ease: "back.out(2)" }, ${r2(tVuot + d + 0.2)});`).join("\n  ")}`;
    } },

  why: { start: { ...S0, table: 1, zoom: { s: 1.3, x: 540, y: 560 } }, clock: "8:40", tag: SB.scenes[7].onScreenText, hudIn: () => cue("why", "vì", 1, 2.0),
    screen: "", world: cup,
    table: deskTop(mySetPhones(true) + miniPhone(5, miniSet("max"), "Máy thử chữ to nhất", { ring: true }) +
      `<div class="$Pmtag $Pmax" style="left:${SLOT(5).x + 150}px;top:${SLOT(5).y + 400}px;">200%</div>
       <div id="$Pq" class="$Pbigq" style="left:430px;top:820px;opacity:0;">?</div>
       <div id="$Pptr" style="position:absolute;left:0;top:0;">${pointHand("$Pptrsvg")}</div>`),
    script: (f, D) => {
      const tKh = cue("why", "khoan", 1, 0.3), tVi = cue("why", "vì", 1, 2.0), tMac = cue("why", "mặc", 1, 3.3);
      const tg = (i) => r2(tVi + 0.2 + i * Math.min(0.28, (tMac - tVi) / 5));
      const tgt = (i) => ({ x: SLOT(i).x + 150, y: SLOT(i).y + 360 });
      return `
  tl.set($("table"), { opacity: 1 }, 0); tableIn(0, 0.3);
  tl.set($("ptr"), { x: 160, y: 2000 }, 0);
  pop($("q"), ${r2(tKh)}, 0.5);
  tl.to($("q"), { rotation: -8, duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut" }, ${r2(tKh + 0.4)});
  fadeOut($("q"), ${r2(tVi - 0.25)}, 0.25);
  ${[0, 1, 2, 3, 4].map((i) => `tl.to($("ptr"), { x: ${tgt(i).x}, y: ${tgt(i).y}, duration: ${i ? 0.2 : 0.35}, ease: E.move }, ${r2(tg(i) - (i ? 0.22 : 0.37))}); pop($("md${i}"), ${tg(i)}, 0.6);`).join("\n  ")}
  tl.to($("ptr"), { x: 1100, y: 2000, duration: 0.4, ease: E.exit }, ${r2(tg(4) + 0.35)});
  tl.to($("table"), { scale: 1.06, transformOrigin: "540px 900px", duration: ${r2(D - tVi)}, ease: "none" }, ${r2(tVi)});`;
    } },

  mai: { start: { ...S0, table: 0 }, menuClock: "8:45", tag: SB.scenes[8].onScreenText, hudIn: () => cue("mai", "đừng", 1, 1.5) + 0.05,
    screen: fbCard({ big: true, second: true }), world: cup,
    overlay: `<div id="$Pname" class="$Pname" style="left:540px;top:300px;transform:translateX(-50%);opacity:0;">Chị Mai · trưởng nhóm kiểm thử</div>
      <div id="$Prow6" style="position:absolute;left:0;top:1196px;width:1080px;height:300px;">
        ${[0, 1, 2, 3, 4, 5].map((i) => `<div style="position:absolute;left:${40 + i * 172}px;top:40px;width:150px;height:260px;border-radius:26px;background:#070D17;border:3px solid ${i === 5 ? C.warn : "rgba(245,239,228,0.2)"};${i === 5 ? `box-shadow:0 0 0 5px ${C.warn};` : ""}transform:rotate(${[-4, 2, -2, 3, -3, 5][i]}deg);"><div style="position:absolute;inset:8px;border-radius:20px;background:#0E1A2C;"></div><div style="position:absolute;left:50%;top:96px;transform:translateX(-50%);padding:4px 12px;border-radius:10px;background:${i === 5 ? C.warn : C.text};color:${C.ink};font-size:${i === 5 ? 28 : 20}px;font-weight:800;white-space:nowrap;">${i === 5 ? "200%" : "Mặc định"}</div></div>`).join("")}
      </div>`,
    script: (f, D) => {
      const tDung = cue("mai", "đừng", 1, 1.5);
      return `
  hands(1, 0, 0.01);
  pan(${CAM.mai}, 0, 0.9);
  zoom(1.24, 0.1, 1.2, 540, 760);
  tl.fromTo($("row6"), { y: 200, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: E.enter }, 0.3);
  tl.fromTo($("mai-head"), { rotation: 5, svgOrigin: "1860 820" }, { rotation: 0, duration: 0.5, ease: E.enter }, 0.7);
  fadeIn($("name"), 0.45, 0.35); fadeOut($("name"), ${r2(Math.max(1.0, tDung - 0.45))}, 0.2);
  ${[0, 0.36].map((d) => `tl.to($("mai-head"), { rotation: -5, y: 12, svgOrigin: "1860 820", duration: 0.2, ease: "sine.inOut" }, ${r2(tDung + d)}); tl.to($("mai-head"), { rotation: 0, y: 0, duration: 0.18, ease: "sine.inOut" }, ${r2(tDung + d + 0.18)});`).join(" ")}
  tl.to($("mai-smile"), { opacity: 0, duration: 0.1 }, ${r2(tDung + 0.8)}); tl.to($("mai-laugh"), { opacity: 1, duration: 0.1 }, ${r2(tDung + 0.8)});
  tl.to($("mai-eyes"), { scaleY: 0.1, svgOrigin: "1860 716", duration: 0.06, yoyo: true, repeat: 1 }, ${r2(Math.min(D - 0.5, 1.2))});
  tl.to($("mai-eyes"), { scaleY: 0.1, svgOrigin: "1860 716", duration: 0.06, yoyo: true, repeat: 1 }, ${r2(D - 0.5)});
  tl.to($("zoom"), { scale: 1.3, duration: ${r2(D - 1.3)}, ease: "none" }, 1.3);`;
    } },

  report: { start: { cam: CAM.mai, zoom: { s: 1, x: 540, y: 640 }, hands: 1, phone: 0 }, clock: "8:50", clockIn: 0.5, tag: SB.scenes[9].onScreenText, hudIn: () => cue("report", "thêm", 1, 2.3),
    screen: bugForm() + preList().replace('id="$Ppre" class="$Pwin"', 'id="$Ppre" class="$Pwin" style="opacity:0;"').replace('style="opacity:0;" style=', "style="), world: cup,
    script: (f, D) => {
      const tB = cue("report", "báo", 1, 0.3), tT = cue("report", "từng", 1, 1.0), tR = cue("report", "rồi", 1, 2.2), tThem = cue("report", "thêm", 1, 2.3), tThu = cue("report", "thử", 1, 3.6);
      return `
  pan(${CAM.mon}, 0, 0.8); hands(0, 0.4, 0.4);
  zoom(1.14, 0.6, 1.2, 540, 620);
  ${[1, 2, 3, 4].map((i) => `tl.set($("r${i}"), { opacity: 0 }, 0);`).join(" ")}
  fadeIn($("r1"), ${r2(Math.max(0.7, tB))}, 0.3, 8); typing(${r2(Math.max(0.7, tB))}, 0.5);
  fadeIn($("r2"), ${r2(tT)}, 0.3, 8); typing(${r2(tT)}, 0.6);
  fadeIn($("r3"), ${r2(tT + 0.45)}, 0.3, 8); fadeIn($("r4"), ${r2(tT + 0.75)}, 0.3, 8);
  tl.to($("sendbtn"), { scale: 0.9, duration: 0.08, yoyo: true, repeat: 1 }, ${r2(tR - 0.1)});
  tl.to($("sendbtn"), { backgroundColor: "${C.ok}", duration: 0.2 }, ${r2(tR)});
  tl.set($("sendbtn"), { textContent: "Đã gửi" }, ${r2(tR)});
  // send: the ticket shrinks and flies off towards anh Tú; the pre-release checklist gets a new line
  tl.to($("rep"), { scale: 0.25, x: 380, y: -260, opacity: 0, rotation: 6, transformOrigin: "50% 50%", duration: 0.45, ease: E.exit }, ${r2(tThem - 0.1)});
  tl.fromTo($("pre"), { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.35, ease: E.enter }, ${r2(tThem + 0.33)});
  tl.set($("newrow"), { opacity: 0 }, 0);
  tl.fromTo($("newrow"), { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.4, ease: E.pop }, ${r2(tThu - 0.1)});
  typing(${r2(tThu - 0.1)}, 0.6);
  zoom(1.18, ${r2(tThem + 0.2)}, 1.2, 540, 640);`;
    } },

  confirm: { start: { cam: CAM.mon, zoom: { s: 1.18, x: 540, y: 640 }, hands: 0, phone: 0 }, menuClock: "10:00", clock: "Hai hôm sau", clockIn: 0, tag: SB.scenes[10].onScreenText, hudIn: () => cue("confirm", "rồi", 1, 3.9),
    screen: tuChat(), world: cup,
    phone: bigCart({ fixed: true, id: "$Pbf", clock: "10:00", chip: `<span class="$Plive" style="background:rgba(242,169,59,0.22);color:${C.warn};">Cỡ chữ 200%</span>` }) +
      `<div id="$Pring" class="$Pringg" style="left:70px;right:70px;bottom:30px;height:198px;opacity:0;"></div>
       <div id="$Pok" class="$Pokwrap" style="position:absolute;inset:0;background:#0E1A2C;opacity:0;padding-top:300px;">${tickSvg("$Pokt", 200)}<b>Đặt hàng<br>thành công</b><span>Đơn của tài khoản thử</span></div>`,
    script: (f, D) => {
      const tThu = cue("confirm", "thử", 1, 1.6), tVan = cue("confirm", "vẫn", 1, 2.2), tNut = cue("confirm", "nút", 1, 3.2), tRoi = cue("confirm", "rồi", 1, 3.9);
      return `
  zoom(1.14, 0, 0.5, 540, 600);
  tl.fromTo($("fixmsg"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.35, ease: E.enter }, 0.25);
  hands(1, ${r2(tThu - 0.35)}, 0.35); phoneUp(${r2(tThu - 0.25)}, 0.5);
  tl.set($("bf-fbtn"), { opacity: 0 }, 0);
  thumbSwipe(${r2(tVan)});
  tl.fromTo($("bf"), { y: 0 }, { y: -420, duration: 0.6, ease: E.move }, ${r2(tVan + 0.05)});
  tl.fromTo($("bf-fbtn"), { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.4, ease: E.enter }, ${r2(tNut - 0.1)});
  tl.fromTo($("ring"), { opacity: 0, scale: 1.15 }, { opacity: 1, scale: 1, duration: 0.35, ease: E.enter }, ${r2(tNut + 0.2)});
  thumbTap(${r2(tRoi + 0.2)});
  tl.to($("bf-fbtn"), { scale: 0.95, duration: 0.08, yoyo: true, repeat: 1 }, ${r2(tRoi + 0.2)});
  tl.to($("ring"), { opacity: 0, duration: 0.2 }, ${r2(tRoi + 0.3)});
  tl.to($("ok"), { opacity: 1, duration: 0.12 }, ${r2(tRoi + 0.3)});
  pop($("okt"), ${r2(tRoi + 0.35)}, 0.6);`;
    } },

  "ba-noi": { start: { ...S0, hands: 0, phone: 0, night: 1 }, menuClock: "20:00", clock: "Tối", clockIn: 0, tag: SB.scenes[11].onScreenText, hudIn: () => cue("ba-noi", "ngồi", 1, 3.1),
    screen: tuChat(), world: cup, phoneOpts: { hands: false, stand: true },
    phone: callScreen("$P"),
    script: (f, D) => {
      const tGoi = cue("ba-noi", "gọi", 1, 1.5), tNho = cue("ba-noi", "nhờ", 1, 1.9), tDat = cue("ba-noi", "đặt", 1, 2.3), tNgoi = cue("ba-noi", "ngồi", 1, 3.2),
        tNut = cue("ba-noi", "nút", 1, 4.1), tBam = cue("ba-noi", "bấm", 1, 5.2);
      return `
  // phone props up on the stand; my hands rest on the desk (not touching it)
  tl.set($("fg"), { y: 900 }, 0);
  phoneUp(0, 0.5);
  tl.set($("calling"), { opacity: 1 }, 0);
  tl.to($("calling"), { opacity: 0, duration: 0.12 }, ${r2(tNho - 0.1)});
  tl.set($("calltime"), { textContent: "00:04" }, ${r2(tNho)});
  tl.fromTo($("gm"), { y: 40 }, { y: 0, duration: 0.6, ease: E.enter }, ${r2(tNho - 0.1)});
  tl.to($("gm-eyes"), { opacity: 0, duration: 0.05 }, ${r2(tNho + 0.2)}); tl.to($("gm-smileeyes"), { opacity: 1, duration: 0.05 }, ${r2(tNho + 0.2)});
  tl.to($("gm-eyes"), { opacity: 1, duration: 0.05 }, ${r2(tDat + 0.3)}); tl.to($("gm-smileeyes"), { opacity: 0, duration: 0.05 }, ${r2(tDat + 0.3)});
  // she raises her own phone towards the camera
  tl.fromTo([$("gmphone"), $("gmhand")], { y: 300, rotation: 8 }, { y: 0, rotation: 0, duration: 0.6, ease: E.enter }, ${r2(tDat)});
  ${[5, 6, 7, 8, 9, 10].map((k, i) => `tl.set($("calltime"), { textContent: "00:${String(k).padStart(2, "0")}" }, ${r2(tNho + 0.8 * (i + 1))});`).join(" ")}
  // push in on her phone; button clearly visible
  tl.to($("callbar"), { opacity: 0, duration: 0.3 }, ${r2(tNgoi)});
  tl.to($("gmgrp"), { scale: 1.2, transformOrigin: "530px 800px", duration: 1.0, ease: E.camera }, ${r2(tNgoi + 0.1)});
  tl.to($("gm"), { scale: 0.96, transformOrigin: "0px 600px", opacity: 0.85, duration: 1.0, ease: E.camera }, ${r2(tNgoi + 0.1)});
  tl.fromTo($("gmfw"), { opacity: 0, x: 140, y: 160 }, { opacity: 1, x: 0, y: 0, duration: 0.45, ease: E.move }, ${r2(tBam - 0.5)});
  tl.to($("gmfw"), { y: 10, duration: 0.08, yoyo: true, repeat: 1 }, ${r2(tBam - 0.04)});
  tl.to($("gmfw"), { x: 120, y: 200, opacity: 0, duration: 0.45, ease: E.exit }, ${r2(tBam + 0.45)});
  tl.fromTo($("gmbtn"), { boxShadow: "0 0 0 0px ${C.ok}" }, { boxShadow: "0 0 0 10px ${C.ok}", duration: 0.3 }, ${r2(tNut)});
  // she taps it herself
  tl.fromTo($("gmtap"), { opacity: 0.9, scale: 0.4 }, { opacity: 0, scale: 1.4, duration: 0.45, ease: "power2.out" }, ${r2(tBam)});
  tl.to($("gmok"), { opacity: 1, duration: 0.25 }, ${r2(tBam + 0.1)});
  tl.to($("gm-eyes"), { opacity: 0, duration: 0.05 }, ${r2(tBam + 0.2)}); tl.to($("gm-smileeyes"), { opacity: 1, duration: 0.05 }, ${r2(tBam + 0.2)});
  tl.to($("gm-mouth"), { opacity: 0, duration: 0.05 }, ${r2(tBam + 0.2)}); tl.to($("gm-laugh"), { opacity: 1, duration: 0.05 }, ${r2(tBam + 0.2)});
  tl.to($("gm-head"), { rotation: 3, svgOrigin: "200 300", duration: 0.25, yoyo: true, repeat: 1, ease: "sine.inOut" }, ${r2(tBam + 0.25)});
  breathe(0.4, ${D});`;
    } },

  payoff: { start: { ...S0, hands: 1, phone: 1, night: 1 }, menuClock: "20:05", clock: "Tối", tag: null,
    screen: tuChat(), world: cup, overlay: `<div id="$Pglowo" class="$Pglow" style="opacity:0;"></div>`,
    phone: homeScreen(),
    script: (f, D) => {
      const tGop = cue("payoff", "góp", 1, 0.3), tChao = cue("payoff", "cháo", 1, 2.3), tVui = cue("payoff", "vui", 1, 3.2);
      return `
  tl.set($("night"), { opacity: 1 }, 0);
  tl.fromTo($("phone"), { y: 120 }, { y: 0, duration: 0.5, ease: E.enter }, 0);
  tl.fromTo($("fb"), { opacity: 0, y: -260 }, { opacity: 1, y: 0, duration: 0.45, ease: E.enter }, ${r2(tGop - 0.15)});
  tl.to($("callend"), { opacity: 0.4, duration: 0.3 }, ${r2(tGop)});
  tl.to($("pbody"), { scale: 1.14, transformOrigin: "540px 1050px", duration: ${r2(D - tGop)}, ease: E.camera }, ${r2(tGop)});
  // the wow: the heart lands, a warm glow blooms behind the phone
  pop($("heart"), ${r2(tChao + 0.2)}, 0.4);
  tl.fromTo($("glowo"), { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 1.0, ease: E.enter }, ${r2(tChao + 0.2)});
  tl.to($("heart"), { scale: 1.12, duration: 0.5, yoyo: true, repeat: 3, ease: "sine.inOut" }, ${r2(tChao + 0.7)});
  pbreathe(0.6, ${D});`;
    } },

  takeaway: { start: { ...S0, table: 1 }, tag: SB.scenes[13].onScreenText,
    screen: "", world: "",
    table: `<div class="$Pdesktop" style="background:${C.bg};">
      <div class="$Ptrack"><div id="$Ptfill" class="$Ptrackfill" style="width:100%;transform:scaleX(0.08);transform-origin:0 50%;"></div></div>
      <div class="$Pmilestone" style="left:${70 + 940 * 0.08}px;"></div><div class="$Pmlab" style="left:${70 + 940 * 0.08 + 30}px;">Lập trình</div>
      <div class="$Pmilestone" style="left:${70 + 940 * 0.3}px;"></div><div class="$Pmlab" style="left:${70 + 940 * 0.3 + 10}px;">Kiểm thử</div>
      <svg class="$Pflag" width="140" height="180" viewBox="0 0 140 180"><path d="M30 10 L30 175" stroke="${C.text}" stroke-width="10" stroke-linecap="round"/><path d="M34 14 L120 34 L34 64 Z" fill="${C.teal}"/></svg>
      <div class="$Pflaglab">Phát hành</div>
      <div class="$Pmore">→</div>
      <div id="$Prun" class="$Prunner" style="left:${70 + 940 * 0.08}px;"></div>
      <div id="$Pb1" class="$Ptbub" style="left:470px;top:720px;max-width:520px;opacity:0;">"Mẹ tôi tìm mãi không thấy nút Đặt hàng"</div>
      <div id="$Pusers" style="position:absolute;left:70px;top:750px;display:flex;gap:18px;opacity:0;">${famFace("me", 110)}${famFace("ba", 110)}${famFace("em", 110)}</div>
      <div id="$Ptl" class="$Ptlist">
        <div class="$Pwhead">Kiểm tra trước khi phát hành</div>
        <div class="$Pprel">${["Đăng nhập", "Tìm món", "Giỏ hàng", "Đặt hàng", "Thông báo"].map((t) => `<div class="$Pprer">${tickSvg("", 46)}<span>${t}</span></div>`).join("")}
          <div id="$Ptnew" class="$Pprer $Pprenew" style="opacity:0;"><b class="$Pplus">+</b><span>Thử với chữ to nhất</span></div></div>
      </div>
      <div style="position:absolute;left:70px;top:672px;font-size:38px;font-weight:700;color:${C.muted};">Sau phát hành: người dùng thật</div>
    </div>`,
    script: (f, D) => {
      const tDich = cue("takeaway", "đích", 1, 0.8), tGop = cue("takeaway", "góp", 1, 1.15), tThanh = cue("takeaway", "thành", 1, 2.7);
      return `
  tl.set($("table"), { opacity: 1 }, 0); tl.set($("dimmer"), { opacity: 0 }, 0);
  // the runner passes "Phát hành" and keeps going (not a finish line)
  tl.fromTo($("run"), { x: 0 }, { x: ${r2(940 * 0.74)}, duration: ${r2(Math.max(1.2, tDich + 0.6))}, ease: "power1.inOut" }, 0.1);
  tl.fromTo($("tfill"), { scaleX: 0.08 }, { scaleX: 0.82, duration: ${r2(Math.max(1.2, tDich + 0.6))}, ease: "power1.inOut" }, 0.1);
  tl.fromTo($("run"), { boxShadow: "0 0 0 8px rgba(245,239,228,0.2)" }, { boxShadow: "0 0 0 16px rgba(20,184,166,0.35)", duration: 0.3, yoyo: true, repeat: 1 }, ${r2(Math.max(0.6, tDich - 0.2))});
  fadeIn($("users"), 0.25, 0.4, 10); pop($("b1"), ${r2(tGop)}, 0.7);
  // the customer's feedback flies down and becomes the new test line
  tl.to($("b1"), { x: -380, y: 560, scale: 0.6, opacity: 0, duration: 0.55, ease: E.move }, ${r2(tThanh - 0.15)});
  tl.fromTo($("tnew"), { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.4, ease: E.pop }, ${r2(tThanh + 0.3)});
`;
    } },

  question: { start: { ...S0, zoom: { s: 1.0, x: 540, y: 640 } }, menuClock: "9:00", tag: null,
    screen: preList({ done: true }), world: cup,
    overlay: `<div id="$Pq" class="$Pqcard" style="top:1080px;opacity:0;"><b>Bạn nhờ ai?</b><span>Bình luận nhé!</span>
      <div class="$Pfam">${[["ba", "bà"], ["ong", "ông"], ["me", "mẹ"], ["bo", "bố"], ["em", "em"]].map(([k, t]) => `<div>${famFace(k, 96)}${t}</div>`).join("")}</div></div>`,
    script: (f, D) => `
  zoom(1.16, 0, 1.4, 540, 640);
  tl.fromTo($("newrow"), { boxShadow: "0 0 0 0px ${C.ok}" }, { boxShadow: "0 0 0 10px rgba(63,182,139,0.5)", duration: 0.4, yoyo: true, repeat: 1 }, 0.4);
  tl.to($("dimmer"), { opacity: 0.55, duration: 0.4 }, ${r2(Math.max(1.0, cue("question", "bạn", 1, 1.5) - 0.3))});
  hands(1, ${r2(Math.max(1.0, cue("question", "bạn", 1, 1.5) - 0.3))}, 0.5);
  tl.fromTo($("q"), { opacity: 0, y: 40, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: E.pop }, ${r2(Math.max(1.0, cue("question", "bạn", 1, 1.5) - 0.2))});
  breathe(0.2, ${D});` },
};

// ── SFX (repo assets/audio/sfx, CC0) → peak-normalised copies in ./assets/sfx ───
// [file, max length s, volume] — volumes apply to copies normalised to −1 dBFS peak.
const SFXF = {
  ting: ["notification--freesound-740423.mp3", 0.9, 0.28],
  tap: ["kenney/tap--kenney-interface-sounds-click_001.ogg", 0.2, 0.22],
  chime: ["success-chime--freesound-538147.mp3", 1.6, 0.26],
  sigh: ["relief-sigh--freesound-615223.mp3", 1.4, 0.35],
  typing: ["keyboard-typing--freesound-447909.mp3", 3.8, 0.14],
  whoosh: ["whoosh--freesound-585257.mp3", 0.6, 0.12],
  ticks: ["kenney/scroll-ticks--kenney-interface-sounds-tick_004.ogg", 0.2, 0.18],
  beep: ["error-beep--freesound-145287.mp3", 0.5, 0.12],
  pop: ["kenney/soft-pop--kenney-interface-sounds-drop_002.ogg", 0.4, 0.2],
  swivel: ["chair-swivel--freesound-125139.mp3", 0.9, 0.16],
};
const SFX = {
  hook: () => [["ting", r2(Math.max(0.5, cue("hook", "sao", 1, 0.9) - 0.32)), undefined, 0.34]],
  smoke: () => { const tL = cue("smoke", "đăng", 1, 2.5), tT = cue("smoke", "tìm", 1, 3.0), tD = cue("smoke", "đặt", 1, 3.3), tX = cue("smoke", "xanh", 1, 3.8);
    return [["whoosh", 0.1], ["tap", tL - 0.05], ["tap", tT], ["tap", tD + 0.25], ["chime", tX]]; },
  relief: () => { const tTho = cue("relief", "thở", 1, 0.4), tGo = cue("relief", "gõ", 1, 1.1), tEnd = cue("relief", "thì", 1, 2.3), tGop = cue("relief", "góp", 1, 2.5);
    return [["sigh", Math.max(0.3, tTho - 0.2)], ["typing", tGo, Math.max(0.4, tEnd - tGo - 0.1)], ["ting", tGop - 0.15]]; },
  feedback: () => [],
  puzzle: () => { const tNam = cue("puzzle", "năm", 1, 0.5), tNut = cue("puzzle", "nút", 1, 2.6), tPh = cue("puzzle", "phóng", 1, 3.1);
    return [...[0, 1, 2, 3, 4].map((i) => ["tap", tNam + 0.15 + (i * (tNut - tNam)) / 5]), ["whoosh", tPh]]; },
  insight: () => { const tBa = cue("insight", "bà", 1, 0.7), tChinh = cue("insight", "chỉnh", 1, 3.9), tMinh2 = cue("insight", "mình", 2, 3.3);
    return [["whoosh", Math.max(0.15, tBa - 0.5)], ["whoosh", tMinh2 - 0.05], ["ticks", tChinh + 0.1], ["ticks", tChinh + 0.3], ["ticks", tChinh + 0.5]]; },
  found: () => { const tDay2 = cue("found", "đẩy", 1, 2.2), tVuot = cue("found", "vuốt", 1, 3.0);
    return [["tap", 0.38], ["tap", 1.08], ["beep", tDay2 - 0.1], ["tap", tVuot + 0.02], ["tap", tVuot + 0.52]]; },
  why: () => { const tVi = cue("why", "vì", 1, 2.0), tMac = cue("why", "mặc", 1, 3.3), tKh = cue("why", "khoan", 1, 0.3);
    return [["pop", tKh], ...[0, 1, 2, 3, 4].map((i) => ["pop", tVi + 0.2 + i * Math.min(0.28, (tMac - tVi) / 5)])]; },
  mai: () => [["swivel", 0]],
  report: () => { const tB = Math.max(0.7, cue("report", "báo", 1, 0.3)), tR = cue("report", "rồi", 1, 2.2), tThu = cue("report", "thử", 1, 3.6);
    return [["typing", tB, Math.max(0.5, tR - tB - 0.2)], ["ting", tR], ["whoosh", cue("report", "thêm", 1, 2.3) - 0.1], ["pop", tThu - 0.1]]; },
  confirm: () => { const tVan = cue("confirm", "vẫn", 1, 2.2), tRoi = cue("confirm", "rồi", 1, 3.9);
    return [["ting", 0.25], ["tap", tVan], ["tap", tRoi + 0.2], ["chime", tRoi + 0.3]]; },
  "ba-noi": () => { const tNho = cue("ba-noi", "nhờ", 1, 1.9), tBam = cue("ba-noi", "bấm", 1, 5.2);
    return [["ting", 0.2], ["ting", 0.95], ["pop", tNho - 0.05], ["tap", tBam], ["chime", tBam + 0.15]]; },
  payoff: () => { const tGop = cue("payoff", "góp", 1, 0.3), tChao = cue("payoff", "cháo", 1, 2.3);
    return [["ting", tGop - 0.15], ["chime", tChao + 0.2]]; },
  takeaway: () => { const tGop = cue("takeaway", "góp", 1, 1.15), tThanh = cue("takeaway", "thành", 1, 2.7);
    return [["whoosh", 0.1], ["pop", tGop], ["whoosh", tThanh - 0.15], ["pop", tThanh + 0.3]]; },
  question: () => [["pop", Math.max(1.0, cue("question", "bạn", 1, 1.5) - 0.2)]],
};
function buildSfx() {
  const out = [];
  for (const f of FRAMES) {
    for (const [k, at, dur, vol] of (SFX[f.scene.id]?.(f, f.D) ?? [])) {
      const [file, len, v] = SFXF[k];
      const d = r2(Math.min(dur ?? len, len, f.D - at));
      if (d <= 0.05) continue;
      const base = file.split("/").pop().replace(/\.(mp3|ogg)$/, ".wav");
      out.push({ frame: f.n, cue: k, file: `assets/sfx/${base}`, source: file, offset_s: r2(at), duration_s: d, volume: vol ?? v });
    }
  }
  return out;
}
const sfxLen = (file) => parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", join(ROOT, file)], { encoding: "utf8" }));
if (existsSync(join(ROOT, "audio_meta.json"))) {
  META.sfx = buildSfx();
  writeFileSync(join(ROOT, "audio_meta.json"), JSON.stringify(META, null, 2) + "\n");
  mkdirSync(join(ROOT, "assets/sfx"), { recursive: true });
  for (const rel of new Set(META.sfx.map((s) => s.source))) {
    const src = join(ROOT, "../../../assets/audio/sfx", rel), dst = join(ROOT, "assets/sfx", rel.split("/").pop().replace(/\.(mp3|ogg)$/, ".wav"));
    if (existsSync(dst)) continue;
    const vd = spawnSync("ffmpeg", ["-v", "info", "-i", src, "-af", "volumedetect", "-f", "null", "-"], { encoding: "utf8" }).stderr;
    const max = parseFloat(/max_volume: (-?[\d.]+) dB/.exec(vd)?.[1] ?? "0");
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", src, "-af", `volume=${r2(-1 - max)}dB`, "-ar", "48000", "-ac", "2", dst]);
  }
  const LEN = {}; for (const s of META.sfx) { LEN[s.file] ??= sfxLen(s.file); s.duration_s = r2(Math.min(s.duration_s, LEN[s.file] - 0.01)); }
  writeFileSync(join(ROOT, "audio_meta.json"), JSON.stringify(META, null, 2) + "\n");
}

// ── captions ──────────────────────────────────────────────────────────────────
const COMPOUNDS = ["kiểm thử", "kiểm tra", "đặt hàng", "phát hành", "ứng dụng", "điện thoại", "màn hình", "góp ý", "bà nội", "mặc định", "đăng nhập", "tìm món", "thở phào", "bản sửa", "chị ơi", "hết cỡ", "y hệt", "bọn mình", "người dùng", "vạch đích", "bát cháo", "chữ to", "to nhất", "từng bước", "gặp lại", "máy thử", "hai hôm", "hiện lên", "hiện ra", "ngồi nhìn", "bấm là", "là xong", "ra rồi"];
const isCompound = (a, b) => COMPOUNDS.includes(`${norm(a)} ${norm(b)}`.replace(/(\S+) (\S+)/, (m) => m)) || COMPOUNDS.some((c) => { const [x, y] = c.split(" "); return norm(a) === norm(x) && norm(b) === norm(y); });
function captionGroups() {
  const groups = [];
  for (const f of FRAMES) {
    if (!f.voice) continue;
    let cur = null;
    const flush = () => { if (cur && cur.words.length) groups.push(cur); cur = null; };
    const ws = f.voice.words;
    ws.forEach((w, i) => {
      if (!cur) cur = { frame: f.n, words: [] };
      cur.words.push({ text: w.text, start: r2(f.start + f.off + w.start), end: r2(f.start + f.off + w.end) });
      const chars = cur.words.map((x) => x.text).join(" ").length;
      const punct = /[,.!?…:;”"]$/.test(w.text);
      const next = ws[i + 1];
      if (next && isCompound(w.text, next.text) && !punct && chars + next.text.length <= 24) return;
      if (punct || cur.words.length >= 5 || chars >= 22 || (next && chars + next.text.length > 26)) flush();
    });
    flush();
  }
  return groups.map((g, i) => ({ ...g, id: i, start: g.words[0].start, end: g.words[g.words.length - 1].end }));
}
function captionsFile() {
  const G = captionGroups();
  return `<template id="captions-template" data-composition-id="captions" data-width="${W}" data-height="${H}">
<style>
${FONT_FACE}
#cap-root{position:absolute;inset:0;pointer-events:none;}
.cap-stage{position:absolute;left:0;right:0;top:1500px;height:170px;display:flex;align-items:center;justify-content:center;}
.cap-group{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:0;}
.cap-pill{max-width:960px;padding:14px 30px 18px;border-radius:22px;background:rgba(11,20,36,0.9);border:2px solid rgba(20,184,166,0.45);}
.cap-line{display:flex;flex-wrap:wrap;justify-content:center;gap:0.06em 0.28em;font-family:"Be Vietnam Pro";font-weight:800;font-size:54px;line-height:1.2;letter-spacing:-0.01em;}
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
      <audio id="el-${f.id}-voice" src="${f.voice.path}" data-start="${r2(f.start + f.off)}" data-duration="${r2(f.voice.duration_s)}" data-track-index="10" data-volume="1"></audio>` : ""}`).join("\n");
  const sfx = (META.sfx ?? []).map((s, k) => {
    const f = FRAMES[s.frame - 1];
    return `
      <audio id="sfx-${k}" src="${s.file}" data-start="${r2(f.start + s.offset_s)}" data-duration="${r2(s.duration_s)}" data-track-index="${20 + k}" data-volume="${s.volume}"></audio>`;
  }).join("");
  const bed = existsSync(join(ROOT, "assets/bgm/bed.wav")) ? `
      <audio id="bgm-bed" src="assets/bgm/bed.wav" data-start="0" data-duration="${TOTAL}" data-track-index="11" data-volume="1"></audio>` : "";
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
${bed}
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
writeFileSync(join(ROOT, "tools", "timing.json"), JSON.stringify({ total: TOTAL, scenes: FRAMES.map((f) => ({ n: f.n, id: f.scene.id, start: f.start, duration: f.D, voiceStart: r2(f.start + f.off), voiceEnd: r2(f.start + f.off + (f.voice?.duration_s ?? 0)) })) }, null, 2) + "\n");
console.log(FRAMES.map((f) => `${f.id.padEnd(14)} start ${String(f.start).padStart(5)}  dur ${f.D}  voice ${f.voice ? r2(f.voice.duration_s) : "-"}`).join("\n"));
console.log(`total ${TOTAL}s · sfx ${(META.sfx ?? []).length}`);
