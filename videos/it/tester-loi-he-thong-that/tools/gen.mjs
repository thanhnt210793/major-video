#!/usr/bin/env node
// Generates the whole HyperFrames project for it/tester-loi-he-thong-that from one script:
//   compositions/frames/NN-<id>.html (15 frames, 1:1 with storyboard scenes)
//   compositions/captions.html, index.html (frames + voice + SFX + bed + captions), audio_meta.json sfx[]
// World: the office of the tester series (assets/2d shared art). Our desk + monitor at cam 0,
// chị Mai at cam 1320. Phone frames: the test phone, held by a redrawn left hand, tapped by a
// redrawn right hand that always enters and leaves fully off-screen.
// Cue times come from audio_meta.json word timings (frame-relative).
//
//   node tools/gen.mjs && node tools/make-bed.mjs      (run from the HyperFrames project root)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const SB = JSON.parse(readFileSync(join(ROOT, "../../../content/it/tester-loi-he-thong-that/storyboard.json"), "utf8"));
const META = JSON.parse(readFileSync(join(ROOT, "audio_meta.json"), "utf8"));
const CFG = JSON.parse(readFileSync(join(ROOT, "tools/config.json"), "utf8"));
const W = 1080, H = 1920;
const C = { bg: "#0F1E33", navySoft: "#1B2E4A", teal: "#14B8A6", text: "#F5EFE4", muted: "#B8C4D3", light: "#8796A9",
  err: "#E5534B", errText: "#FF8A80", ok: "#3FB68B", warn: "#F2A93B", desk: "#22344F", deskEdge: "#2C4262", ink: "#4A5568" };
const r2 = (n) => Math.round(n * 100) / 100;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// ── timing ────────────────────────────────────────────────────────────────────
const voice = (n) => META.voices.find((v) => v.frame === n);
const DUR = SB.scenes.map((s, i) => {
  const v = voice(i + 1);
  const pad = CFG.pad[s.id] ?? 0.6;
  return Math.ceil(((v?.duration_s ?? s.duration) + pad) * 10) / 10;
});
const START = DUR.map((_, i) => r2(DUR.slice(0, i).reduce((a, b) => a + b, 0)));
const TOTAL = r2(DUR.reduce((a, b) => a + b, 0));
const norm = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
function cue(n, word, nth = 1, frac = 0.5) {
  const v = voice(n);
  const fb = r2((v?.duration_s ?? DUR[n - 1]) * frac);
  if (!v) return fb;
  let seen = 0;
  for (const w of v.words) if (norm(w.text) === norm(word) && ++seen === nth) return r2(Math.max(0, w.start));
  console.warn(`  cue miss: frame ${n} "${word}"#${nth} → fallback ${fb}`);
  return fb;
}
const cueEnd = (n, word, nth = 1, frac = 0.5) => {
  const v = voice(n); let seen = 0;
  if (v) for (const w of v.words) if (norm(w.text) === norm(word) && ++seen === nth) return r2(w.end);
  return r2(cue(n, word, nth, frac) + 0.3);
};
const vEnd = (n) => { const v = voice(n); return v?.words?.length ? v.words[v.words.length - 1].end : DUR[n - 1] - 0.6; };

// ── shared art (assets/2d, inlined with a per-frame id prefix) ────────────────
const art = (f) => readFileSync(join(ROOT, "assets/2d", f), "utf8").replace(/<!--[\s\S]*?-->/g, "").trim();
function inl(f, P, style = "position:absolute;left:0;top:0;") {
  let s = art(f).replace(/\sid="([^"]+)"/g, (_, id) => ` id="${P}${id}"`).replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${P}${id})`);
  return s.replace("<svg ", `<svg style="${style}" `);
}
const tickSvg = (size, P = "", id = "") => `<svg ${id ? `id="${P}${id}" ` : ""}width="${size}" height="${size}" viewBox="0 0 24 24" style="flex:none;display:inline-block;vertical-align:middle;"><circle cx="12" cy="12" r="11" fill="${C.ok}"/><path d="M6.5 12.5l3.5 3.5 7.5-8" stroke="${C.bg}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const crossSvg = (size) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" style="flex:none;display:inline-block;vertical-align:middle;"><circle cx="12" cy="12" r="11" fill="${C.err}"/><path d="M8 8l8 8M16 8l-8 8" stroke="${C.text}" stroke-width="2.6" stroke-linecap="round"/></svg>`;

// emoji drawn as SVG (the font has none)
const EMO = {
  chili: `<path d="M31 9 C 35 16 31 27 21 33 C 15 36.5 8 37 4.5 34.5 C 10 33 16 29 20.5 23 C 24.5 17.5 26 12.5 26.5 9 Z" fill="${C.err}" stroke="#B83A33" stroke-width="1.5" stroke-linejoin="round"/><path d="M27 13 C 27 17 25 21 22 24" stroke="#FF8A80" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M24.5 10 Q 28.5 5.5 33 9.5 Q 29 8.5 24.5 10 Z" fill="${C.ok}" stroke="#2C8C68" stroke-width="1.2"/><path d="M29 7.5 C 29.5 4.5 31.5 3 34 3.2" stroke="#2C8C68" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  hearts: `<g transform="translate(1 11) scale(1.15)"><path d="M12 21 C 5 15 2 11 2 7.5 C 2 4.5 4.5 2 7.5 2 C 9.5 2 11 3 12 4.5 C 13 3 14.5 2 16.5 2 C 19.5 2 22 4.5 22 7.5 C 22 11 19 15 12 21 Z" fill="${C.err}" stroke="#B83A33" stroke-width="1.2"/></g><g transform="translate(20 1) scale(0.78)"><path d="M12 21 C 5 15 2 11 2 7.5 C 2 4.5 4.5 2 7.5 2 C 9.5 2 11 3 12 4.5 C 13 3 14.5 2 16.5 2 C 19.5 2 22 4.5 22 7.5 C 22 11 19 15 12 21 Z" fill="#FF8A80" stroke="#D9675E" stroke-width="1.4"/></g>`,
  pray: `<path d="M19.4 3.5 C 16.6 3.5 15.2 7 14.6 11 L 12.6 21 C 12 24 10.5 26.5 9 28.5 L 9.5 36 L 19.4 36 Z" fill="#E8B48F" stroke="#CF9572" stroke-width="1.4" stroke-linejoin="round"/><path d="M20.6 3.5 C 23.4 3.5 24.8 7 25.4 11 L 27.4 21 C 28 24 29.5 26.5 31 28.5 L 30.5 36 L 20.6 36 Z" fill="#E8B48F" stroke="#CF9572" stroke-width="1.4" stroke-linejoin="round"/><path d="M17.2 7.5 L 15.8 17 M23 7.5 L 24.2 17 M14.5 20.5 Q 17 22 18.6 25 M25.5 20.5 Q 23 22 21.4 25" stroke="#CF9572" stroke-width="1.3" fill="none" stroke-linecap="round"/><rect x="8.5" y="34" width="23" height="5" rx="2" fill="${C.teal}"/><path d="M7 7 L4 4.5 M5.5 13 L1.5 13 M33 7 L36 4.5 M34.5 13 L38.5 13" stroke="${C.warn}" stroke-width="1.8" stroke-linecap="round"/>`,
  smile: `<circle cx="20" cy="20" r="15" fill="${C.warn}" stroke="#C98620" stroke-width="1.5"/><circle cx="15" cy="17" r="2" fill="${C.bg}"/><circle cx="25" cy="17" r="2" fill="${C.bg}"/><path d="M13.5 23 Q 20 29 26.5 23" stroke="${C.bg}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
  star: `<path d="M20 5 L24.2 14.6 L34.5 15.4 L26.6 22 L29 32.2 L20 26.8 L11 32.2 L13.4 22 L5.5 15.4 L15.8 14.6 Z" fill="${C.warn}" stroke="#C98620" stroke-width="1.5" stroke-linejoin="round"/>`,
  thumb: `<rect x="7" y="18" width="7" height="15" rx="2" fill="${C.teal}"/><path d="M15 18 L 21 7 C 22.5 4.5 26 5.5 25.5 9 L 24.5 15 L 31 15 C 33.5 15 35 17.5 34 20 L 31 31 C 30.4 32.6 29 33.5 27.4 33.5 L 15 33.5 Z" fill="#E8B48F" stroke="#CF9572" stroke-width="1.5" stroke-linejoin="round"/>`,
};
const emo = (k, size, extra = "") => `<svg width="${size}" height="${size}" viewBox="0 0 40 40" style="flex:none;display:inline-block;vertical-align:middle;${extra}">${EMO[k]}</svg>`;
const bowl = (size) => `<svg width="${size}" height="${size}" viewBox="0 0 40 40"><rect x="0" y="0" width="40" height="40" rx="9" fill="${C.teal}" fill-opacity="0.18"/><path d="M6 19 H34 C 34 27 28 32 20 32 C 12 32 6 27 6 19 Z" fill="${C.warn}"/><path d="M9 19 C 11 13 17 11 20 14 C 23 11 29 13 31 19 Z" fill="${C.text}" stroke="#D8D0C0" stroke-width="1"/><path d="M14 33 H26" stroke="#C98620" stroke-width="2.5" stroke-linecap="round"/></svg>`;

// avatars (initials) for chat cards
const AV = { M: { bg: C.teal, fg: C.bg }, Q: { bg: C.warn, fg: C.bg }, T: { bg: C.ok, fg: C.bg }, "Mình": { bg: C.text, fg: C.bg } };
const avatar = (k, size) => k === "Mình" ? `<span style="flex:none;width:${size}px;height:${size}px;border-radius:50%;background:${C.text};display:inline-flex;align-items:center;justify-content:center;border:3px solid ${C.bg};"><svg width="${Math.round(size * 0.62)}" height="${Math.round(size * 0.62)}" viewBox="0 0 24 24" fill="none" stroke="${C.bg}" stroke-width="2.4" stroke-linecap="round"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg></span>` : `<span style="flex:none;width:${size}px;height:${size}px;border-radius:50%;background:${AV[k].bg};color:${AV[k].fg};display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:${Math.round(size * (k.length > 1 ? 0.3 : 0.5))}px;border:3px solid ${C.bg};">${k}</span>`;
function chatCard(P, id, who, name, text, x, y, w, fs = 34, extra = "") {
  return `<div id="${P}${id}" class="${P}chat" style="left:${x}px;top:${y}px;width:${w}px;opacity:0;${extra}">
    <div style="display:flex;align-items:center;gap:16px;">${avatar(who, 64)}<span style="font-size:26px;font-weight:700;color:${C.muted};">${name}</span></div>
    <div style="margin-top:12px;font-size:${fs}px;font-weight:800;line-height:1.25;color:${C.text};">${text}</div></div>`;
}

// chị Mai: sleeves a shade darker than the top so the arms read; pointing pose (hidden) toward the
// test phone on her desk; talking mouth = mai-laugh shown on word starts.
const SLEEVE = "#D3C8B4", SLEEVE_D = "#A89C86", MAI_SKIN = "#D9A07A", MAI_SKIN_D = "#BF845F";
function maiSvg(P) {
  let s = inl("characters/coworker-mai.svg", P, "position:absolute;left:1220px;top:0;");
  s = s.replace('<path d="M1712 1000', `<path id="${P}mai-arm-l" d="M1712 1000`).replace('<ellipse cx="1812" cy="1160"', `<ellipse id="${P}mai-hand-l" cx="1812" cy="1160"`);
  s = s.replace('<path d="M2008 1000', `<path id="${P}mai-arm-r" d="M2008 1000`).replace('<ellipse cx="2098" cy="1146"', `<ellipse id="${P}mai-hand-r" cx="2098" cy="1146"`);
  s = s.replaceAll('stroke="#F5EFE4" stroke-width="54"', `stroke="${SLEEVE}" stroke-width="54"`);
  const point = `<g id="${P}mai-point" opacity="0">
    <path d="M1712 1000 C 1696 1060 1676 1100 1652 1124 L 1620 1140" stroke="${SLEEVE_D}" stroke-width="60" fill="none" stroke-linecap="round"/>
    <path d="M1712 1000 C 1696 1060 1676 1100 1652 1124 L 1620 1140" stroke="${SLEEVE}" stroke-width="52" fill="none" stroke-linecap="round"/>
    <path d="M1574 1150 L1540 1168" stroke="${MAI_SKIN_D}" stroke-width="26" stroke-linecap="round"/><path d="M1574 1150 L1540 1168" stroke="${MAI_SKIN}" stroke-width="20" stroke-linecap="round"/>
    <ellipse cx="1598" cy="1140" rx="34" ry="26" fill="${MAI_SKIN}" stroke="${MAI_SKIN_D}" stroke-width="3"/></g>
  <g id="${P}mai-open" opacity="0">
    <path d="M2008 1000 C 2060 1040 2110 1020 2150 960" stroke="${SLEEVE_D}" stroke-width="60" fill="none" stroke-linecap="round"/>
    <path d="M2008 1000 C 2060 1040 2110 1020 2150 960" stroke="${SLEEVE}" stroke-width="52" fill="none" stroke-linecap="round"/>
    <ellipse cx="2164" cy="932" rx="34" ry="40" fill="${MAI_SKIN}" stroke="${MAI_SKIN_D}" stroke-width="3"/>
    <path d="M2150 900 L2146 872 M2166 896 L2168 866 M2182 902 L2190 876" stroke="${MAI_SKIN_D}" stroke-width="14" stroke-linecap="round"/><path d="M2150 900 L2146 872 M2166 896 L2168 866 M2182 902 L2190 876" stroke="${MAI_SKIN}" stroke-width="9" stroke-linecap="round"/></g>`;
  s = s.replace(/<g transform="translate\(1530 1060\)">[\s\S]*?<\/g>/, "");
  return s.replace("</svg>", point + "</svg>");
}

// ── fonts / css ───────────────────────────────────────────────────────────────
const FONT_FACE = [["Regular", 400], ["Medium", 500], ["SemiBold", 600], ["Bold", 700], ["ExtraBold", 800]]
  .map(([f, w]) => `@font-face{font-family:"Be Vietnam Pro";font-weight:${w};font-style:normal;font-display:block;src:url("assets/fonts/BeVietnamPro-${f}.ttf") format("truetype");}`)
  .join("\n") + `\n@font-face{font-family:"JetBrains Mono";font-weight:100 800;font-style:normal;font-display:block;src:url("assets/fonts/JetBrainsMono-Variable.ttf") format("truetype");}`;

const SCR = { x: 68, y: 258, w: 944, h: 724 };

const css = (P) => `
${FONT_FACE}
#root{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;font-family:"Be Vietnam Pro";color:${C.text};}
.${P}ground{position:absolute;inset:0;background:${C.bg};}
.${P}zoom{position:absolute;inset:0;}
.${P}pan{position:absolute;left:0;top:0;width:2400px;height:${H}px;}
.${P}wall{position:absolute;left:0;top:0;width:2400px;height:${H}px;}
.${P}fg{position:absolute;inset:0;}
.${P}screen{position:absolute;left:${SCR.x}px;top:${SCR.y}px;width:${SCR.w}px;height:${SCR.h}px;border-radius:8px;overflow:hidden;background:linear-gradient(160deg,#152B47,#0D1B2E);}
.${P}sbar{position:absolute;left:0;right:0;top:0;height:50px;padding:0 22px;display:flex;justify-content:space-between;align-items:center;font-size:22px;font-weight:600;color:${C.muted};background:rgba(7,13,23,0.6);}
.${P}hdr{position:absolute;left:26px;right:26px;top:66px;height:60px;display:flex;align-items:center;justify-content:space-between;}
.${P}hdr b{font-size:32px;font-weight:800;color:${C.text};}
.${P}pill{font-size:30px;font-weight:800;color:${C.bg};background:${C.teal};padding:4px 20px;border-radius:100px;white-space:nowrap;}
.${P}row{position:absolute;left:0;right:0;display:flex;align-items:center;gap:18px;padding:0 20px;border-bottom:2px solid rgba(245,239,228,0.06);color:${C.text};font-weight:700;white-space:nowrap;}
.${P}row.hl{background:rgba(242,169,59,0.14);}
.${P}ok{font-size:26px;font-weight:800;color:${C.bg};background:${C.ok};padding:2px 14px;border-radius:100px;}
.${P}tag{position:absolute;left:60px;right:60px;top:110px;margin:0 auto;width:fit-content;max-width:960px;text-align:center;font-size:44px;line-height:1.22;font-weight:800;padding:14px 34px;border-radius:30px;background:${C.navySoft};border:3px solid ${C.teal};color:${C.text};box-shadow:0 10px 30px rgba(0,0,0,0.35);}
.${P}chat{position:absolute;border-radius:24px;background:${C.navySoft};border:3px solid rgba(245,239,228,0.18);padding:18px 24px 22px;box-shadow:0 18px 40px rgba(0,0,0,0.5);}
.${P}card{position:absolute;border-radius:20px;background:${C.navySoft};border:3px solid ${C.teal};padding:18px 24px;}
.${P}cur{position:absolute;left:0;top:0;width:44px;height:58px;}
.${P}sticker{position:absolute;padding:14px 30px;border-radius:16px;font-size:40px;font-weight:800;box-shadow:0 14px 30px rgba(0,0,0,0.45);white-space:nowrap;}
`;

const cursor = (P, x, y) => `<svg id="${P}cur" class="${P}cur" viewBox="0 0 20 26" style="transform:translate(${x}px,${y}px);"><path d="M1 1 L1 20 L6 15.5 L9.6 24 L13 22.6 L9.5 14.4 L16 14.4 Z" fill="${C.text}" stroke="${C.bg}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const curly = (t) => String(t).replace(/"([^"]*)"/g, "“$1”");
const tag = (P, text0, extra = "", brk = null, text = curly(text0)) => `<div id="${P}tag" class="${P}tag" style="opacity:0;${extra}">${brk ? esc(text).replace(brk, brk + "<br>") : esc(text)}</div>`;
const sbar = (P, left, right) => `<div class="${P}sbar"><span id="${P}sbl">${left}</span><span id="${P}clock">${right}</span></div>`;

// ── phone (test phone UI, local 688×1388; layer scaled PH.s) ──────────────────
const PH = { s: 0.78, tx: 119, ty: 133 };
const pX = (lx, ph = PH) => r2(ph.tx + ph.s * (196 + lx));
const pY = (ly, ph = PH) => r2(ph.ty + ph.s * (176 + ly));
// field geometry (local)
const F = { addr: { y: 470, h: 112 }, note: { y: 660, h: 112 }, btn: { y: 840, h: 120 }, kb: { y: 1000 } };
const KEYS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
const keyPos = (ch) => { for (let r = 0; r < 3; r++) { const i = KEYS[r].indexOf(ch); if (i >= 0) return { x: 44 + r * 30 + i * 66, y: F.kb.y + 60 + r * 86 }; } return { x: 344, y: F.kb.y + 318 }; };
const EMOJI_BTN = { x: 90, y: F.kb.y + 318 };
const EMOJI_GRID = ["chili", "hearts", "pray", "smile", "star", "thumb"];
const emojiPos = (k) => { const i = EMOJI_GRID.indexOf(k); return { x: 150 + (i % 4) * 150, y: F.kb.y + 140 + Math.floor(i / 4) * 150 }; };
function phoneUi(o = {}) {
  const badge = o.badge ?? "Bản thử";
  const field = (id, label, val, icon, ph) => `<div style="position:absolute;left:40px;right:40px;top:${F[id].y - 50}px;font-size:28px;font-weight:700;color:${C.ink};">${label}</div>
    <div id="$P${id}-box" style="position:absolute;left:40px;right:40px;top:${F[id].y}px;height:${F[id].h}px;border-radius:18px;border:3px solid #CFC6B5;background:#fff;display:flex;align-items:center;gap:8px;padding:0 24px;font-size:38px;font-weight:700;color:${C.bg};white-space:nowrap;overflow:hidden;">
      <span id="$P${id}-t">${val ? esc(val) : "&#8203;"}</span><span id="$P${id}-i" style="display:inline-flex;opacity:${icon ? 1 : 0};">${emo(icon ?? "chili", 46)}</span><span id="$P${id}-c" style="display:inline-block;width:4px;height:46px;background:${C.teal};opacity:0;"></span>
      <span id="$P${id}-ph" style="position:absolute;left:24px;color:#A8A08F;font-weight:600;opacity:${val ? 0 : 1};">${ph}</span></div>`;
  const keys = KEYS.map((row, r) => row.split("").map((ch, i) => `<div style="position:absolute;left:${44 + r * 30 + i * 66 - 29}px;top:${60 + r * 86 - 36}px;width:58px;height:72px;border-radius:10px;background:#fff;box-shadow:0 2px 0 #C9C0AE;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:600;color:${C.bg};">${ch}</div>`).join("")).join("");
  const kb = `<div id="$Pkb" style="position:absolute;left:0;right:0;top:${F.kb.y}px;height:388px;background:#E4DCCB;opacity:${o.kb ? 1 : 0};">${keys}
      <div style="position:absolute;left:${EMOJI_BTN.x - 50}px;top:${318 - 36}px;width:100px;height:72px;border-radius:10px;background:#fff;box-shadow:0 2px 0 #C9C0AE;display:flex;align-items:center;justify-content:center;">${emo("smile", 44)}</div>
      <div style="position:absolute;left:170px;top:${318 - 36}px;width:350px;height:72px;border-radius:10px;background:#fff;box-shadow:0 2px 0 #C9C0AE;"></div>
      <div style="position:absolute;left:540px;top:${318 - 36}px;width:110px;height:72px;border-radius:10px;background:#B8C4D3;"></div>
      <div id="$Pemo" style="position:absolute;inset:0;background:#E4DCCB;opacity:0;"><div style="position:absolute;left:30px;top:22px;font-size:26px;font-weight:700;color:${C.ink};">Biểu tượng</div>
        ${EMOJI_GRID.map((k) => { const p = emojiPos(k); return `<div id="$Pe-${k}" style="position:absolute;left:${p.x - 64}px;top:${p.y - F.kb.y - 64}px;width:128px;height:128px;border-radius:24px;display:flex;align-items:center;justify-content:center;">${emo(k, 96)}</div>`; }).join("")}</div></div>`;
  return `
  <div style="position:absolute;left:0;right:0;top:0;height:86px;display:flex;align-items:center;justify-content:space-between;padding:20px 70px 0;font-size:30px;font-weight:700;">
    <span id="$Ptime">${o.time ?? "11:42"}</span><span style="display:flex;align-items:flex-end;gap:6px;height:34px;">${[14, 20, 26, 32].map((h) => `<span style="width:9px;height:${h}px;border-radius:2px;background:${C.bg};display:inline-block;"></span>`).join("")}</span></div>
  <div id="$Pbadge" style="position:absolute;right:40px;top:104px;font-size:36px;font-weight:800;color:${C.bg};background:${badge === "Bản sửa" ? C.teal : C.warn};padding:6px 24px;border-radius:100px;">${badge}</div>
  <div style="position:absolute;left:40px;top:108px;font-size:44px;font-weight:800;">Xác nhận đơn</div>
  <div style="position:absolute;left:40px;right:40px;top:200px;height:150px;border-radius:20px;background:#fff;border:3px solid #E2DACB;display:flex;align-items:center;gap:22px;padding:0 22px;">${bowl(100)}<div><div style="font-size:36px;font-weight:800;">Cơm gà xối mỡ</div><div style="font-size:28px;font-weight:600;color:${C.ink};margin-top:4px;">1 phần · 45.000đ</div></div></div>
  ${field("addr", "Địa chỉ giao", o.addr ?? "12 Lê Lợi", o.addrIcon, "Nhập địa chỉ…")}
  ${field("note", "Ghi chú cho quán", o.note ?? "", o.noteIcon, "Ví dụ: ít cay")}
  <div id="$Pbtn" style="position:absolute;left:40px;right:40px;top:${F.btn.y}px;height:${F.btn.h}px;border-radius:24px;background:${C.teal};display:flex;align-items:center;justify-content:center;font-size:48px;font-weight:800;color:${C.bg};">Đặt món</div>
  ${kb}
  <div id="$Pspin" data-layout-allow-overlap style="position:absolute;inset:0;background:rgba(245,239,228,0.97);opacity:${o.wait ? 1 : 0};"><svg width="220" height="220" viewBox="0 0 140 140" style="position:absolute;left:${344 - 110}px;top:${560 - 110}px;"><circle cx="70" cy="70" r="46" stroke="#D8D0C0" stroke-width="12" fill="none"/><path id="$Pspinarc" d="M70 24 A46 46 0 0 1 116 70" stroke="${C.teal}" stroke-width="12" fill="none" stroke-linecap="round"/></svg>
    <div style="position:absolute;left:0;right:0;top:700px;text-align:center;font-size:40px;font-weight:800;color:${C.bg};">Đang đặt món…</div></div>
  <div id="$Pfail" data-layout-allow-overlap style="position:absolute;left:28px;right:28px;top:150px;height:262px;border-radius:28px;background:#FFF3F1;border:5px solid ${C.err};box-shadow:0 20px 40px rgba(15,30,51,0.35);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;opacity:0;">
    ${crossSvg(90)}<div style="font-size:52px;font-weight:800;color:#B83A33;">Đặt món thất bại</div><div style="font-size:30px;font-weight:600;color:${C.ink};">Đã có lỗi, vui lòng thử lại</div></div>
  <div id="$Pfails" data-layout-allow-overlap style="position:absolute;left:40px;right:40px;top:${F.addr.y + F.addr.h + 14}px;height:190px;border-radius:20px;background:#FFF3F1;border:5px solid ${C.err};box-shadow:0 14px 30px rgba(15,30,51,0.3);display:flex;align-items:center;gap:18px;padding:0 24px;opacity:0;">${crossSvg(70)}<div><div style="font-size:44px;font-weight:800;color:#B83A33;">Đặt món thất bại</div><div style="font-size:30px;font-weight:700;color:${C.ink};margin-top:4px;">Lỗi mới · chưa khách nào gặp</div></div></div>
  <div id="$Psucc" data-layout-allow-overlap style="position:absolute;left:28px;right:28px;top:150px;height:${o.succ2 ? 450 : 262}px;${o.succ2 ? "justify-content:flex-start !important;padding-top:34px;" : ""}border-radius:28px;background:#EEF9F3;border:5px solid ${C.ok};box-shadow:0 20px 40px rgba(15,30,51,0.35);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;opacity:0;">
    ${tickSvg(90)}<div style="font-size:50px;font-weight:800;color:#23795A;">Đặt món thành công</div><div id="$Psuccsub" style="font-size:30px;font-weight:600;color:${C.ink};">Quán đã nhận đơn</div>${o.succ2 ? `<div id="$Psucc2" style="position:absolute;left:0;right:0;top:270px;opacity:0;">${[["Địa chỉ", "cổng sau"], ["Ghi chú", "ít cay nha"]].map(([f, t]) => `<div style="display:flex;align-items:center;gap:14px;justify-content:center;font-size:34px;font-weight:800;color:${C.bg};margin:10px 0;">${tickSvg(44)}<span style="color:${C.ink};font-weight:700;">${f}:</span> ${t} ${emo("chili", 40)}</div>`).join("")}</div>` : ""}</div>
  <div id="$Pripple" style="position:absolute;left:0;top:0;width:150px;height:150px;margin:-75px 0 0 -75px;border-radius:50%;border:8px solid ${C.teal};opacity:0;"></div>`;
}
const SK = "#E8B48F", SKD = "#CF9572", SKL = "#F4D3BC";
// left hand: the phone rests in it; thumb wraps the left edge (in front), palm + wrist below
const HAND_L = (ph = PH) => {
  const ex = pX(-26, ph), by = pY(1388, ph);
  // palm under the phone's bottom-left corner, thumb up along the left bezel only (never over the keys)
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="position:absolute;left:0;top:0;overflow:visible;">
  <path d="M${ex - 330} ${H + 40} L${ex - 170} ${by + 110} C ${ex - 100} ${by + 60} ${ex - 10} ${by + 70} ${ex + 40} ${by + 140} L${ex - 20} ${H + 40} Z" fill="${C.navySoft}"/>
  <path d="M${ex - 250} ${by + 340} L${ex - 30} ${by + 370}" stroke="${C.teal}" stroke-opacity="0.55" stroke-width="16" stroke-linecap="round"/>
  <path d="M${ex - 160} ${by + 130} C ${ex - 180} ${by + 40} ${ex - 120} ${by - 60} ${ex - 40} ${by - 80} C ${ex + 20} ${by - 60} ${ex + 70} ${by - 10} ${ex + 90} ${by + 40} C ${ex + 80} ${by + 120} ${ex + 20} ${by + 170} ${ex - 50} ${by + 175} C ${ex - 100} ${by + 178} ${ex - 140} ${by + 160} ${ex - 160} ${by + 130} Z" fill="${SK}" stroke="${SKD}" stroke-width="4"/>
  <path d="M${ex - 56} ${by - 30} C ${ex - 46} ${by - 80} ${ex - 30} ${by - 120} ${ex - 12} ${by - 150}" stroke="${SKD}" stroke-width="58" fill="none" stroke-linecap="round"/>
  <path d="M${ex - 56} ${by - 30} C ${ex - 46} ${by - 80} ${ex - 30} ${by - 120} ${ex - 12} ${by - 150}" stroke="${SK}" stroke-width="50" fill="none" stroke-linecap="round"/>
  <ellipse cx="${ex - 10}" cy="${by - 141}" rx="13" ry="17" fill="${SKL}" transform="rotate(30 ${ex - 10} ${by - 141})"/></svg>`;
};
// right hand: index finger extended, fingertip at the group's origin (0,0); everything else extends down-right
const HAND_R = `<g id="$Prh" opacity="0"><g transform="scale(0.82)">
    <path d="M150 300 L330 230 L640 1100 L340 1180 Z" fill="${C.navySoft}"/><path d="M250 560 L440 500" stroke="${C.teal}" stroke-opacity="0.55" stroke-width="16" stroke-linecap="round"/>
    <path d="M60 230 C 50 160 120 120 190 130 C 260 140 300 180 300 240 C 300 320 250 380 170 380 C 100 380 70 320 60 230 Z" fill="${SK}" stroke="${SKD}" stroke-width="4"/>
    <path d="M150 140 C 175 120 205 125 215 150 M205 150 C 230 135 258 145 262 172 M252 175 C 275 168 292 185 290 210" stroke="${SKD}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M14 22 L 110 178" stroke="${SKD}" stroke-width="72" stroke-linecap="round"/><path d="M14 22 L 110 178" stroke="${SK}" stroke-width="64" stroke-linecap="round"/>
    <ellipse cx="18" cy="24" rx="17" ry="21" fill="${SKL}" transform="rotate(-32 18 24)"/>
    <path d="M70 300 C 40 270 30 230 48 200" stroke="${SKD}" stroke-width="62" fill="none" stroke-linecap="round"/><path d="M70 300 C 40 270 30 230 48 200" stroke="${SK}" stroke-width="54" fill="none" stroke-linecap="round"/>
  </g></g>`;
const handsFront = (ph = PH) => `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="position:absolute;left:0;top:0;overflow:visible;">${HAND_R}</svg>`;

function phoneLayer(P, screen, ph = PH, id = "phone", holdHand = true) {
  return `<div id="${P}${id}" style="position:absolute;left:0;top:0;width:${W}px;height:${H}px;">
      <div style="position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform:translate(${ph.tx}px,${ph.ty}px) scale(${ph.s});transform-origin:0 0;">
        ${inl("devices/smartphone.svg", P)}
        <div id="${P}pscr" style="position:absolute;left:196px;top:176px;width:688px;height:1388px;border-radius:74px;overflow:hidden;background:#F5EFE4;color:${C.bg};">${screen}</div>
      </div>
      ${holdHand ? HAND_L(ph) : ""}
      ${handsFront(ph)}
    </div>`;
}

// ── frame shell ───────────────────────────────────────────────────────────────
function frameFile(f) {
  const n = f.n, P = `f${String(n).padStart(2, "0")}-`, s = SB.scenes[n - 1], D = DUR[n - 1];
  const st = f.start ?? { cam: 0, zoom: { s: 1, x: 540, y: 700 }, hands: 0 };
  const sub = (x) => (x ?? "").replaceAll("$P", P);
  const ph = f.ph ?? PH;
  let world = "";
  if (f.world === "office") {
    world = `
  <div id="${P}zoom" class="${P}zoom clip" data-start="0" data-duration="${D}" data-track-index="1">
    <div id="${P}pan" class="${P}pan">
      <div id="${P}wall" class="${P}wall">${inl("backgrounds/office-wall-wide.svg", P)}</div>
      ${inl("backgrounds/office-desk-band.svg", P)}
      ${inl("devices/desktop-monitor.svg", P)}
      <div id="${P}screen" class="${P}screen">${sub(f.screen)}</div>
      ${inl("devices/keyboard-mouse.svg", P)}
      ${maiSvg(P)}
      ${sub(f.worldExtra)}
    </div>
  </div>
  <div id="${P}fg" class="${P}fg clip" data-start="0" data-duration="${D}" data-track-index="2">${inl("hands/pov-hands-keyboard.svg", P)}</div>`;
  } else if (f.world === "phone") {
    world = `
  <div id="${P}zoom" class="${P}zoom clip" data-start="0" data-duration="${D}" data-track-index="1">
    <div id="${P}wall" class="${P}wall">${inl("backgrounds/office-wall-wide.svg", P)}</div>
    ${inl("backgrounds/office-desk-band.svg", P)}
    ${sub(f.worldExtra)}
    ${sub(phoneLayer(P, f.screen, ph, "phone", f.holdHand !== false))}
  </div>`;
  } else {
    world = `<div id="${P}zoom" class="${P}zoom clip" data-start="0" data-duration="${D}" data-track-index="1">${sub(f.screen)}</div>`;
  }
  const PHJ = JSON.stringify(ph);
  return `<template>
<style>
${css(P)}
${sub(f.css)}
</style>
<div id="root" data-composition-id="${f.id}" data-width="${W}" data-height="${H}" data-duration="${D}">
  <div id="${P}ground" class="${P}ground clip" data-start="0" data-duration="${D}" data-track-index="0"></div>
${world}
  <div id="${P}ov" class="${P}fg clip" data-layout-allow-overlap data-start="0" data-duration="${D}" data-track-index="3"><div id="${P}alarm" style="position:absolute;inset:0;box-shadow:inset 0 0 120px 40px rgba(229,83,75,0.8);opacity:0;"></div>${sub(f.overlay)}${tag(P, s.onScreenText, (f.tagStyle ?? "") + (f.tagVisible ? "opacity:1;" : ""), f.tagBreak)}</div>
</div>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
<script>
(function () {
  const P = "${P}";
  const $ = (s) => document.getElementById(P + s);
  const tl = gsap.timeline({ paused: true });
  const D = ${D};
  const PAR = 0.55;
  const PH = ${PHJ};
  const has = (s) => !!$(s);
  gsap.set($("zoom"), { scale: ${st.zoom.s}, transformOrigin: "${st.zoom.x}px ${st.zoom.y}px" });
  if (has("pan")) { gsap.set($("pan"), { x: ${-(st.cam ?? 0)} }); gsap.set($("wall"), { x: ${r2((st.cam ?? 0) * 0.45)} }); }
  if (has("fg") && ${f.world === "office"}) gsap.set($("fg"), { y: ${(st.hands ?? 0) * 900} });
  // helpers (channel motion language: assets/style.json motion)
  const pan = (to, at, dur = 1.2) => {
    tl.to($("pan"), { x: -to, duration: dur, ease: "sine.inOut" }, at);
    tl.to($("wall"), { x: to * (1 - PAR), duration: dur, ease: "sine.inOut" }, at);
  };
  const hands = (to, at, dur = 0.6) => tl.to($("fg"), { y: to * 900, duration: dur, ease: to ? "power2.in" : "power3.out" }, at);
  const zoom = (sc, at, dur = 1.2, ease = "sine.inOut") => tl.to($("zoom"), { scale: sc, duration: dur, ease }, at);
  const typing = (at, dur) => { for (let k = 0, t = at; t < at + dur; k++, t += 0.12) { const h = $(k % 2 ? "hand-l" : "hand-r"); if (h) { tl.to(h, { y: -16, rotation: k % 2 ? 2 : -2, svgOrigin: k % 2 ? "330 1600" : "750 1600", duration: 0.05 }, t); tl.to(h, { y: 0, rotation: 0, svgOrigin: k % 2 ? "330 1600" : "750 1600", duration: 0.06 }, t + 0.06); } const key = $("key-" + (1 + (k * 3) % 3) + "-" + ((k * 5 + 3) % 14)); if (key) { tl.to(key, { fill: "${C.teal}", duration: 0.03 }, t); tl.to(key, { fill: "#2E4566", duration: 0.08 }, t + 0.08); } } };
  const breathe = (from = 0, to = D) => { if (has("hand-l")) { const n = Math.max(1, Math.floor((to - from) / 1.5) - 1); tl.to($("hand-l"), { y: -3, duration: 1.5, ease: "sine.inOut", yoyo: true, repeat: n }, from); } };
  const pop = (el, at, from = 0.7) => tl.fromTo(el, { opacity: 0, scale: from }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.6)" }, at);
  const fadeIn = (el, at, dur = 0.4) => tl.fromTo(el, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: dur, ease: "power3.out" }, at);
  const show = (el, at, dur = 0.2) => tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: dur, ease: "power3.out" }, at);
  const hide = (el, at, dur = 0.2) => tl.to(el, { opacity: 0, duration: dur, ease: "power2.in" }, at);
  const txt = (el, at, t) => tl.set(el, { textContent: t === "" ? "​" : t }, at); // never an empty string: GSAP will not revert to "" when seeking back
  const curTo = (x, y, at, dur = 0.4) => tl.to($("cur"), { x, y, duration: dur, ease: "power2.inOut" }, at);
  const click = (at) => { tl.to($("cur"), { scale: 0.85, duration: 0.06, transformOrigin: "0 0" }, at); tl.to($("cur"), { scale: 1, duration: 0.1 }, at + 0.06); };
  const flash = (at, peak = 0.9, dur = 0.6) => { tl.fromTo($("alarm"), { opacity: 0 }, { opacity: peak, duration: 0.1, ease: "power2.out" }, at); tl.to($("alarm"), { opacity: 0, duration: dur, ease: "power2.in" }, at + 0.1); };
  // phone hand: fingertip to local screen point (lx, ly)
  const fx = (lx) => PH.tx + PH.s * (196 + lx), fy = (ly) => PH.ty + PH.s * (176 + ly);
  const fingerTo = (lx, ly, at, dur = 0.22) => tl.to($("rh"), { x: fx(lx), y: fy(ly), duration: dur, ease: "power2.inOut" }, at);
  const handIn = (lx, ly, at, dur = 0.5) => tl.fromTo($("rh"), { opacity: 1, x: fx(lx) + 120, y: fy(ly) + 1500 }, { opacity: 1, x: fx(lx), y: fy(ly), duration: dur, ease: "power3.out" }, at);
  const handAt = (lx, ly, at) => tl.set($("rh"), { opacity: 1, x: fx(lx), y: fy(ly) }, at);
  const handOut = (at, dur = 0.45) => tl.to($("rh"), { y: "+=1200", x: "+=120", duration: dur, ease: "power2.in" }, at);
  const press = (lx, ly, at, ripple = true) => { tl.to($("rh"), { y: fy(ly) + 9, duration: 0.06, ease: "power1.out" }, at); tl.to($("rh"), { y: fy(ly), duration: 0.09, ease: "power1.in" }, at + 0.06); if (ripple) { tl.set($("ripple"), { left: lx, top: ly }, at); tl.fromTo($("ripple"), { opacity: 0.9, scale: 0.4 }, { opacity: 0, scale: 1.4, duration: 0.35, ease: "power2.out" }, at); } };
  const tap = (lx, ly, at, ripple = true) => { fingerTo(lx, ly, at - 0.22); press(lx, ly, at, ripple); };
  const KEYS = ${JSON.stringify(KEYS)};
  const keyPos = (ch) => { for (let r = 0; r < 3; r++) { const i = KEYS[r].indexOf(ch); if (i >= 0) return { x: 44 + r * 30 + i * 66, y: ${F.kb.y} + 60 + r * 86 }; } return { x: 344, y: ${F.kb.y} + 318 }; };
  // type str into field id ("note" | "addr") from at, per character, finger hopping across keys
  const type = (id, str, at, step = 0.085, from = "") => {
    tl.set($(id + "-ph"), { opacity: 0 }, at);
    let k = 0;
    for (const ch of str) {
      const t = at + k * step; k++;
      const p = keyPos(ch.toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").replace("đ", "d"));
      // hop → down → up, back to back, never overlapping the next key's hop
      tl.to($("rh"), { x: fx(p.x), y: fy(p.y), duration: step * 0.45, ease: "power2.inOut" }, t - step * 0.5);
      tl.to($("rh"), { y: fy(p.y) + 7, duration: step * 0.22, ease: "power1.out" }, t - step * 0.05);
      tl.to($("rh"), { y: fy(p.y), duration: step * 0.22, ease: "power1.in" }, t + step * 0.17);
      txt($(id + "-t"), t + 0.02, from + str.slice(0, k));
    }
    return at + k * step;
  };
  const caret = (id, from, to) => { for (let t = from, k = 0; t < to; t += 0.4, k++) tl.set($(id + "-c"), { opacity: k % 2 ? 0 : 1 }, t); tl.set($(id + "-c"), { opacity: 0 }, to); };
${sub(f.script(P, n, D))}
  tl.to({}, { duration: D }, 0);
  window.__timelines["${f.id}"] = tl;
})();
</script>
</template>
`;
}

// ── frames ────────────────────────────────────────────────────────────────────
const FR = [];
const tagAt = (t) => `  tl.fromTo($("tag"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, Math.max(0.2, Math.min(${r2(t)}, D - 1.3)));`;
const tagNow = `  tl.set($("tag"), { opacity: 1 }, 0);`;

// checklist rows on the monitor: [name, sub]
function checkRows(P, id, rows, g, hlIdx = -1) {
  return `<div id="${P}${id}" style="position:absolute;left:${g.x}px;top:${g.y}px;width:${g.w}px;">${rows.map(([name, sub], k) => `
    <div id="${P}${id}-r${k}" class="${P}row${k === hlIdx ? " hl" : ""}" style="position:relative;height:${g.rowH}px;font-size:${g.fs}px;">
      ${tickSvg(Math.round(g.fs * 1.3), P, `${id}-tk${k}`)}<span style="flex:1;overflow:hidden;">${esc(name)}${sub ? `<span style="display:block;font-size:${Math.round(g.fs * 0.66)}px;font-weight:600;color:${C.muted};margin-top:2px;">${esc(sub)}</span>` : ""}</span><span class="${P}ok">Đạt</span></div>`).join("")}</div>`;
}
const HOOK_ROWS = [["Đăng nhập", ""], ["Chọn món", ""], ["Ô ghi chú cho quán", "mình · thứ Hai"], ["Thanh toán", ""]];
const failCard = (P, id, x, y, w, extra = "") => `<div id="${P}${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;border-radius:30px;background:#FFF3F1;border:6px solid ${C.err};box-shadow:0 24px 50px rgba(0,0,0,0.55);padding:24px 28px 28px;color:${C.bg};transform:rotate(-2deg);${extra}">
    <div style="display:flex;align-items:center;justify-content:space-between;"><span style="font-size:26px;font-weight:800;color:${C.text};background:${C.err};padding:4px 16px;border-radius:100px;">Hệ thống thật</span><span style="font-size:26px;font-weight:700;color:${C.ink};">11:30</span></div>
    <div style="display:flex;align-items:center;gap:20px;margin-top:20px;">${crossSvg(96)}<div style="font-size:52px;font-weight:800;line-height:1.08;color:#B83A33;">Đặt món<br>thất bại</div></div>
    <div style="font-size:26px;font-weight:600;color:${C.ink};margin-top:14px;white-space:nowrap;">Khách *** · ứng dụng đặt món</div></div>`;

// 1 — hook
{
  const tFlash = 0.45;
  FR.push({ n: 1, id: "01-hook", world: "office", tagVisible: true,
    start: { cam: 0, zoom: { s: 1, x: 600, y: 560 }, hands: 0 },
    screen: `${sbar("$P", "Danh sách kiểm tra · Ứng dụng đặt món", "Thứ Tư 11:30")}
      <div class="$Phdr"><b>Kiểm tra trước phát hành</b></div>
      ${checkRows("$P", "ck", HOOK_ROWS, { x: 0, y: 140, w: 545, rowH: 120, fs: 34 }, 2)}
      <div id="$Pring" style="position:absolute;left:4px;top:384px;width:537px;height:112px;border-radius:14px;border:6px solid ${C.warn};opacity:0;"></div>`,
    worldExtra: failCard("$P", "fail", 600, 410, 440),
    script: () => `${tagNow}
  breathe();
  tl.set($("zoom"), { transformOrigin: "820px 560px" }, 0);
  zoom(1.08, 0.3, 0.6, "sine.inOut");
  tl.fromTo($("fail"), { scale: 1, rotation: -2 }, { scale: 1.06, rotation: -3, duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1, transformOrigin: "50% 50%" }, ${tFlash});
  tl.fromTo($("fail"), { x: 0 }, { x: 10, duration: 0.05, repeat: 5, yoyo: true, ease: "none" }, ${tFlash});
  tl.set($("fail"), { x: 0 }, ${tFlash + 0.32});
  flash(${tFlash}, 0.75, 0.7);
  show($("ring"), ${r2(tFlash + 0.3)}, 0.2);` });
}

const alarmScreen = (final) => `${sbar("$P", "Nhóm kiểm thử · trò chuyện", "Thứ Tư 11:32")}
      <div style="position:absolute;left:24px;right:24px;top:66px;display:flex;gap:18px;align-items:flex-start;">${avatar("M", 70)}
        <div id="$Pmsg" style="flex:1;border-radius:0 22px 22px 22px;background:${C.navySoft};border:2px solid rgba(20,184,166,0.5);padding:14px 22px;"><div style="font-size:22px;font-weight:700;color:${C.muted};">Chị Mai</div><div style="font-size:32px;font-weight:800;line-height:1.25;">Ô ghi chú lỗi, khách không gửi được đơn</div></div></div>
      <div style="position:absolute;left:24px;right:24px;top:252px;height:190px;border-radius:20px;background:rgba(229,83,75,0.12);border:3px solid ${C.err};display:flex;align-items:center;gap:30px;padding:0 30px;">
        <div><div style="font-size:28px;font-weight:700;color:${C.errText};">Đơn thất bại · hệ thống thật</div><div id="$Pcnt" style="font-size:100px;font-weight:800;line-height:1;color:${C.text};">${final ? "38" : "12"}</div></div>
        <svg width="330" height="140" viewBox="0 0 330 140" style="margin-left:auto;">${[0, 1, 2, 3, 4, 5].map((k) => `<rect id="$Pbar${k}" x="${k * 55}" y="${140 - [10, 14, 30, 50, 80, 130][k]}" width="40" height="${[10, 14, 30, 50, 80, 130][k]}" rx="6" fill="${C.err}"/>`).join("")}</svg></div>
      ${checkRows("$P", "ck", [["Ô ghi chú cho quán", "mình · thứ Hai"]], { x: 24, y: 470, w: 896, rowH: 130, fs: 40 })}
      <div id="$Pring" style="position:absolute;left:16px;top:462px;width:912px;height:146px;border-radius:16px;border:6px solid ${C.warn};opacity:${final ? 1 : 0};"></div>
      ${final ? "" : cursor("$P", 700, 420)}`;
// 2 — alarm: Mai's chat message, counter 12 → 25 → 38, ring on our row, push-in on the tick, hands freeze
{
  const t12 = 0.5, t25 = cue(2, "lỗi", 1, 0.2), t38 = cue(2, "tăng", 1, 0.3), tRow = cue(2, "ô", 1, 0.45), tQ = cue(2, "mình", 2, 0.75);
  FR.push({ n: 2, id: "02-alarm", world: "office",
    start: { cam: 0, zoom: { s: 1.08, x: 820, y: 560 }, hands: 0 },
    screen: alarmScreen(false),
    script: () => `${tagAt(r2(t38 + 0.5))}
  breathe(0, ${r2(tQ)});
  zoom(1, 0, 0.5, "sine.inOut");
  gsap.set([$("bar3"), $("bar4"), $("bar5")], { scaleY: 0, transformOrigin: "50% 100%" });
  fadeIn($("msg"), 0.05, 0.3);
  ${[[t12, "12", [3]], [t25, "25", [4]], [t38, "38", [5]]].map(([t, v, bars]) => `txt($("cnt"), ${r2(t)}, "${v}"); ${bars.map((b) => `tl.to($("bar${b}"), { scaleY: 1, transformOrigin: "50% 100%", duration: 0.25, ease: "power3.out" }, ${r2(t)});`).join("")} tl.fromTo($("cnt"), { color: "${C.errText}" }, { color: "${C.text}", duration: 0.4 }, ${r2(t)});`).join("\n  ")}
  curTo(560, 540, ${r2(tRow - 0.4)}, 0.4);
  show($("ring"), ${r2(tRow)});
  tl.set($("zoom"), { transformOrigin: "540px 820px" }, 0);
  zoom(1.1, ${r2(tQ)}, 1.6, "sine.inOut");
  tl.to($("cur"), { opacity: 0, duration: 0.2 }, ${r2(tQ)});
  tl.to($("ck-tk0"), { scale: 1.25, duration: 1.4, ease: "sine.inOut", transformOrigin: "50% 50%" }, ${r2(tQ + 0.2)});` });
}

// 3 — mai: swivel to chị Mai; team card; she points at the test phone on her desk
{
  const tTeam = cue(3, "kiểm", 1, 0.35), tPhone = cue(3, "giờ", 1, 0.65);
  const words = voice(3)?.words ?? [];
  FR.push({ n: 3, id: "03-mai", world: "office",
    start: { cam: 0, zoom: { s: 1, x: 540, y: 1100 }, hands: 0 },
    screen: alarmScreen(true),
    worldExtra: `
      <div id="$Pteam" style="position:absolute;left:1880px;top:1450px;width:420px;padding:20px 24px;border-radius:20px;background:${C.navySoft};border:3px solid ${C.teal};box-shadow:0 14px 30px rgba(0,0,0,0.4);transform:rotate(2deg);opacity:0;">
        <div style="font-size:24px;font-weight:700;color:${C.muted};">Bài kiểm tra · ô ghi chú</div>
        <div style="font-size:36px;font-weight:800;margin:6px 0 16px;">Nhóm kiểm thử</div>
        <div style="display:flex;gap:14px;align-items:center;">${avatar("M", 74)}${avatar("Mình", 74)}<span style="font-size:28px;font-weight:700;color:${C.muted};white-space:nowrap;">chị Mai + mình</span></div></div>
      <div id="$Ptphone" style="position:absolute;left:1470px;top:1430px;width:290px;height:440px;border-radius:44px;background:#070D17;border:3px solid rgba(245,239,228,0.2);transform:rotate(-8deg);box-shadow:0 18px 40px rgba(0,0,0,0.5);">
        <div style="position:absolute;inset:14px;border-radius:32px;background:${C.text};color:${C.bg};padding:50px 20px 0;">
          <div style="font-size:22px;font-weight:800;color:${C.bg};background:${C.warn};padding:4px 14px;border-radius:100px;width:fit-content;">Bản thử</div>
          <div style="font-size:28px;font-weight:800;margin-top:20px;">Ghi chú cho quán</div>
          <div style="height:60px;border-radius:12px;border:3px solid #CFC6B5;background:#fff;margin-top:10px;"></div>
          <div style="height:70px;border-radius:16px;background:${C.teal};margin-top:24px;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:800;">Đặt món</div></div></div>
      <div id="$Pglow" style="position:absolute;left:1450px;top:1410px;width:330px;height:480px;border-radius:56px;box-shadow:0 0 50px 16px rgba(20,184,166,0.7);transform:rotate(-8deg);opacity:0;"></div>`,
    overlay: `<div id="$Pname" class="$Pcard" style="left:0;right:0;margin:0 auto;width:fit-content;top:300px;font-size:36px;font-weight:800;padding:10px 26px;opacity:0;">Chị Mai · trưởng nhóm kiểm thử</div>`,
    script: () => `${tagAt(r2(tPhone))}
  hands(1, 0, 0.4); pan(1320, 0, 0.6);
  tl.set($("mai-eyes"), { x: 24 }, 0); tl.to($("mai-eyes"), { x: 0, duration: 0.35, ease: "power2.out" }, 0.9);
  fadeIn($("name"), 0.5);
  hide($("name"), ${r2(Math.max(2.2, tPhone - 0.4))}, 0.3);
  ${words.map((w) => `tl.set($("mai-laugh"), { opacity: 1 }, ${r2(w.start + 0.02)}); tl.set($("mai-smile"), { opacity: 0 }, ${r2(w.start + 0.02)}); tl.set($("mai-laugh"), { opacity: 0 }, ${r2(Math.min(w.end, w.start + 0.14))}); tl.set($("mai-smile"), { opacity: 1 }, ${r2(Math.min(w.end, w.start + 0.14))});`).join("\n  ")}
  tl.to($("mai-head"), { rotation: -2, y: 4, svgOrigin: "1860 820", duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 1 }, 1.0);
  tl.set([$("mai-arm-r"), $("mai-hand-r")], { opacity: 0 }, ${r2(tTeam - 0.1)}); tl.fromTo($("mai-open"), { opacity: 0, rotation: 10, svgOrigin: "2008 1000" }, { opacity: 1, rotation: 0, duration: 0.4, ease: "power3.out" }, ${r2(tTeam - 0.1)});
  pop($("team"), ${r2(tTeam)}, 0.85);
  tl.to($("mai-open"), { opacity: 0, duration: 0.15 }, ${r2(tPhone - 0.2)}); tl.set([$("mai-arm-r"), $("mai-hand-r")], { opacity: 1 }, ${r2(tPhone - 0.1)});
  tl.set([$("mai-arm-l"), $("mai-hand-l")], { opacity: 0 }, ${r2(tPhone - 0.25)}); tl.fromTo($("mai-point"), { opacity: 0, rotation: -10, svgOrigin: "1712 1000" }, { opacity: 1, rotation: 0, duration: 0.4, ease: "power3.out" }, ${r2(tPhone - 0.25)});
  tl.fromTo($("glow"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, ${r2(tPhone + 0.2)});
  tl.to($("mai-head"), { rotation: -3, y: 8, svgOrigin: "1860 820", duration: 0.2, ease: "sine.inOut", yoyo: true, repeat: 1 }, ${r2(vEnd(3) - 0.5)});
  tl.to($("mai-eyes"), { scaleY: 0.1, svgOrigin: "1860 716", duration: 0.06, yoyo: true, repeat: 1 }, 2.0);` });
}

// 4 — cant-repro: "ghi chu 1" → success; "abc" → success; finger freezes
{
  const tV = cue(4, "vẫn", 1, 0.45), tQ = cue(4, "khách", 1, 0.6);
  FR.push({ n: 4, id: "04-cant-repro", world: "phone", start: { zoom: { s: 1, x: 540, y: 800 } },
    screen: phoneUi({ kb: true, time: "11:36" }),
    script: () => {
      const okAt = r2(Math.min(tV - 0.15, 1.75)), ok2 = r2(Math.max(okAt + 1.2, tQ - 0.1));
      return `${tagAt(r2(tV))}
  tl.fromTo($("phone"), { y: 40 }, { y: 0, duration: 0.5, ease: "power3.out" }, 0);
  handIn(344, ${F.note.y + 56}, 0.0, 0.4);
  press(344, ${F.note.y + 56}, 0.42);
  tl.to($("note-box"), { borderColor: "${C.teal}", duration: 0.1 }, 0.45);
  const e1 = type("note", "ghi chu 1", 0.6, 0.09);
  tap(344, ${F.btn.y + 60}, ${r2(okAt - 0.1)});
  pop($("succ"), ${okAt}, 0.85);
  hide($("succ"), ${r2(okAt + 0.9)});
  txt($("note-t"), ${r2(okAt + 0.95)}, "");
  const e2 = type("note", "abc", ${r2(okAt + 1.0)}, 0.09);
  tap(344, ${F.btn.y + 60}, ${r2(ok2 - 0.1)});
  pop($("succ"), ${ok2}, 0.85);
  fingerTo(380, ${F.btn.y - 120}, ${r2(ok2 + 0.25)}, 0.35);
  tl.set($("zoom"), { transformOrigin: "540px 700px" }, 0);
  zoom(1.06, ${r2(ok2)}, 1.4, "sine.inOut");`;
    } });
}

// 5 — clue: failed orders list (masked), notes with emoji; icons light; our test data card
{
  const tEmo = cue(5, "biểu", 1, 0.7), tOpen = cue(5, "danh", 1, 0.25);
  const ROWS = [["ít cay nha shop", "chili"], ["cảm ơn quán", "hearts"], ["giao cổng sau giúp em", "pray"], ["ít cay nha", "chili"], ["cảm ơn quán nhiều", "hearts"]];
  FR.push({ n: 5, id: "05-clue", world: "office", tagStyle: "font-size:38px;max-width:1000px;white-space:nowrap;",
    start: { cam: 0, zoom: { s: 1, x: 540, y: 600 }, hands: 0 },
    screen: `${sbar("$P", "Hệ thống thật · đơn thất bại", "Thứ Tư 11:40")}
      <div class="$Phdr"><b>Đơn lỗi (38)</b><span class="$Ppill" style="background:${C.err};color:${C.text};">Hệ thống thật</span></div>
      <div style="position:absolute;left:24px;right:24px;top:140px;height:52px;display:flex;align-items:center;font-size:24px;font-weight:700;color:${C.muted};border-bottom:2px solid rgba(245,239,228,0.15);"><span style="width:220px;padding-left:16px;">Khách</span><span>Ghi chú cho quán</span></div>
      <div style="position:absolute;left:24px;right:24px;top:196px;height:520px;overflow:hidden;"><div id="$Plist">
      ${ROWS.map(([t, e], k) => `<div style="height:100px;display:flex;align-items:center;border-bottom:2px solid rgba(245,239,228,0.06);font-size:34px;font-weight:700;"><span style="width:220px;padding-left:16px;color:${C.muted};">Khách ***</span><span>${esc(t)}</span><span id="$Pe${k}" style="position:relative;display:inline-flex;margin-left:14px;border-radius:16px;padding:4px;">${emo(e, 58)}</span></div>`).join("")}</div></div>
      ${cursor("$P", 600, 300)}`,
    overlay: `<div id="$Pmine" style="position:absolute;left:90px;top:1010px;width:680px;padding:18px 26px;border-radius:18px;background:#E2DACB;color:${C.bg};box-shadow:0 14px 30px rgba(0,0,0,0.45);transform:rotate(-2deg);opacity:0;">
      <div style="font-size:26px;font-weight:700;color:${C.ink};">Dữ liệu thử của mình</div>
      <div style="font-size:40px;font-weight:800;margin-top:6px;font-family:'JetBrains Mono';">ghi chu 1 · abc · test</div></div>`,
    script: () => `${tagAt(r2(tEmo + 0.9))}
  breathe();
  typing(0.05, 0.4);
  curTo(560, 260, ${r2(Math.max(0.3, tOpen))}, 0.3);
  ${[0, 1, 2, 3].map((k) => `curTo(${700 - (k % 2) * 60}, ${250 + k * 100}, ${r2(tOpen + 0.35 + k * 0.32)}, 0.28);`).join("\n  ")}
  tl.set($("zoom"), { transformOrigin: "700px 560px" }, 0);
  zoom(1.12, ${r2(tEmo - 0.6)}, 1.0, "sine.inOut");
  ${[0, 1, 2, 3, 4].map((k) => `tl.to($("e${k}"), { backgroundColor: "rgba(242,169,59,0.45)", boxShadow: "0 0 0 4px ${C.warn}", duration: 0.2, ease: "power3.out" }, ${r2(tEmo)});`).join("\n  ")}
  tl.to($("cur"), { opacity: 0, duration: 0.2 }, ${r2(tEmo)});
  fadeIn($("mine"), ${r2(tEmo + 0.45)});` });
}

// 6 — repro: "ít cay nha" + chili → fail ×3
{
  const tOt = cue(6, "ớt", 1, 0.35), tL = cue(6, "lỗi", 1, 0.55), tLan = cue(6, "lần", 1, 0.75), tVay = cue(6, "vậy", 1, 0.9);
  const ch = emojiPos("chili");
  FR.push({ n: 6, id: "06-repro", world: "phone", start: { zoom: { s: 1, x: 540, y: 800 } },
    screen: phoneUi({ kb: true, time: "11:44" }),
    overlay: `<div id="$Ptry" class="$Psticker" style="right:60px;top:240px;background:${C.err};color:${C.text};font-size:40px;opacity:0;">Thử 1/3 · lỗi</div>`,
    script: () => {
      const f1 = r2(Math.max(tL, tOt + 0.9)), f2 = r2(Math.max(f1 + 0.65, tLan)), f3 = r2(Math.max(f2 + 0.65, tVay));
      return `${tagAt(r2(f3 + 0.15))}
  handAt(344, ${F.note.y + 56}, 0);
  tl.set($("note-box"), { borderColor: "${C.teal}" }, 0);
  const e1 = type("note", "ít cay nha ", 0.1, 0.06);
  tap(${EMOJI_BTN.x}, ${EMOJI_BTN.y}, ${r2(Math.min(tOt - 0.35, 0.95))});
  show($("emo"), ${r2(Math.min(tOt - 0.3, 1.0))}, 0.15);
  tap(${ch.x}, ${ch.y}, ${r2(tOt)});
  tl.to($("e-chili"), { backgroundColor: "rgba(20,184,166,0.35)", duration: 0.1 }, ${r2(tOt)});
  tl.fromTo($("note-i"), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.6)" }, ${r2(tOt + 0.05)});
  ${[f1, f2, f3].map((t, k) => `tap(344, ${F.btn.y + 60}, ${r2(t - 0.12)});${k ? ` hide($("fail"), ${r2(t - 0.3)}, 0.1);` : ""}
  pop($("fail"), ${r2(t)}, 0.9); flash(${r2(t)}, ${0.45 + k * 0.1}, 0.4);
  ${k === 0 ? `pop($("try"), ${r2(t)}, 0.85);` : `txt($("try"), ${r2(t)}, "Thử ${k + 1}/3 · lỗi");`}`).join("\n  ")}
  tl.set($("zoom"), { transformOrigin: "540px 560px" }, 0);
  zoom(1.08, ${r2(f1)}, 1.6, "sine.inOut");
  handOut(${r2(f3 + 0.35)});`;
    } });
}

// 7 — report: bug ticket fills, sent to anh Tú; his reply
{
  const tSend = cue(7, "gửi", 1, 0.5), tReply = cue(7, "anh", 2, 0.7), tB = cue(7, "bước", 1, 0.15), tMong = cue(7, "mong", 1, 0.3);
  FR.push({ n: 7, id: "07-report", world: "office",
    start: { cam: 0, zoom: { s: 1.1, x: 540, y: 560 }, hands: 0 },
    screen: `${sbar("$P", "Phiếu báo lỗi · Ứng dụng đặt món", "Thứ Tư 11:48")}
      <div style="position:absolute;left:24px;right:24px;top:62px;bottom:16px;border-radius:18px;background:${C.text};color:${C.bg};padding:18px 26px;">
        <div style="font-size:22px;font-weight:700;color:${C.ink};">Phiếu báo lỗi #214</div>
        <div id="$Ptitle" style="font-size:36px;padding-right:150px;font-weight:800;line-height:1.2;margin:4px 0 12px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">Ghi chú có biểu tượng ${emo("chili", 40)} → đặt món thất bại</div>
        <div id="$Psteps" style="font-size:32px;font-weight:700;line-height:1.4;opacity:0;"><span style="color:${C.ink};">Các bước:</span><br>1. Chọn món<br>2. Ghi chú “ít cay nha” + ${emo("chili", 34)}<br>3. Bấm Đặt món</div>
        <div id="$Pexp" style="display:flex;gap:16px;margin-top:12px;opacity:0;"><div style="flex:1;border-radius:12px;background:rgba(63,182,139,0.18);border:3px solid ${C.ok};padding:8px 14px;font-size:26px;font-weight:800;">Mong đợi: đặt thành công</div><div style="flex:1;border-radius:12px;background:rgba(229,83,75,0.14);border:3px solid ${C.err};padding:8px 14px;font-size:26px;font-weight:800;">Thực tế: báo lỗi</div></div>
        <div id="$Penv" style="font-size:27px;font-weight:700;color:${C.ink};margin-top:12px;opacity:0;">Môi trường: bản thử · kèm ảnh chụp màn hình</div>
        <div id="$Pshot" style="position:absolute;right:26px;top:24px;width:120px;height:190px;border-radius:16px;background:#070D17;padding:8px;opacity:0;"><div style="width:100%;height:100%;border-radius:10px;background:#FFF3F1;display:flex;align-items:center;justify-content:center;">${crossSvg(54)}</div></div>
        <div id="$Psend" style="position:absolute;right:26px;bottom:18px;font-size:30px;font-weight:800;background:${C.teal};color:${C.bg};padding:10px 28px;border-radius:14px;">Gửi anh Tú</div>
      </div>
      ${cursor("$P", 600, 600)}`,
    overlay: chatCard("$P", "tu", "T", "Anh Tú · lập trình viên", "Anh làm theo, thấy lỗi rồi!", 60, 1060, 600, 38),
    script: () => `${tagAt(r2(tMong))}
  breathe();
  typing(0.05, ${r2(tSend - 0.3)});
  fadeIn($("steps"), ${r2(Math.max(0.3, tB))}, 0.3);
  show($("shot"), ${r2(Math.max(0.6, tB + 0.4))});
  fadeIn($("exp"), ${r2(tMong)}, 0.3);
  fadeIn($("env"), ${r2(tMong + 0.6)}, 0.3);
  curTo(810, 640, ${r2(tSend - 0.5)}, 0.4); click(${r2(tSend)});
  tl.fromTo($("send"), { scale: 1 }, { scale: 0.92, duration: 0.08, yoyo: true, repeat: 1 }, ${r2(tSend)});
  txt($("send"), ${r2(tSend + 0.1)}, "Đã gửi");
  tl.to($("send"), { backgroundColor: "${C.ok}", duration: 0.15 }, ${r2(tSend + 0.1)});
  curTo(640, 520, ${r2(tSend + 0.1)}, 0.25);
  tl.to($("cur"), { opacity: 0, duration: 0.15 }, ${r2(tSend + 0.15)});
  fadeIn($("tu"), ${r2(tReply)}, 0.35);` });
}

// 8 — stopgap: anh Quân's message; switch flips off; failed counter frozen at 38; new orders tick green
{
  const tQ = 0.3, tChan = cue(8, "chặn", 1, 0.3), tDat = cue(8, "được", 1, 0.55), tNhung = cue(8, "nhưng", 1, 0.8);
  FR.push({ n: 8, id: "08-stopgap", world: "office",
    start: { cam: 0, zoom: { s: 1, x: 540, y: 600 }, hands: 0 },
    screen: `${sbar("$P", "Bảng theo dõi · Hệ thống thật", "Thứ Tư 11:52")}
      <div style="position:absolute;left:24px;right:24px;top:70px;height:200px;border-radius:20px;background:${C.navySoft};border:3px solid rgba(245,239,228,0.15);display:flex;align-items:center;gap:26px;padding:0 30px;">
        <div style="flex:1;font-size:36px;font-weight:800;line-height:1.2;">Cho gõ biểu tượng<br>ở ô ghi chú</div>
        <div id="$Psw" style="position:relative;width:190px;height:96px;border-radius:100px;background:${C.teal};"><div id="$Pknob" style="position:absolute;left:100px;top:8px;width:80px;height:80px;border-radius:50%;background:${C.text};box-shadow:0 4px 10px rgba(0,0,0,0.4);"></div></div>
        <div id="$Pswl" style="width:110px;font-size:34px;font-weight:800;color:${C.teal};">Bật</div></div>
      <div id="$Pnote" class="$Psticker" style="left:330px;top:236px;background:${C.warn};color:${C.bg};font-size:32px;transform:rotate(-3deg);opacity:0;">Cách tạm · chưa phải bản sửa</div>
      <div style="position:absolute;left:24px;top:330px;width:270px;height:370px;border-radius:20px;background:rgba(229,83,75,0.1);border:3px solid rgba(229,83,75,0.6);padding:22px;">
        <div style="font-size:26px;font-weight:700;color:${C.errText};">Đơn thất bại</div><div style="font-size:96px;font-weight:800;line-height:1.1;">38</div><div id="$Pstop" style="font-size:26px;font-weight:700;color:${C.muted};opacity:0;">không tăng nữa</div></div>
      <div style="position:absolute;left:316px;right:24px;top:330px;height:370px;border-radius:20px;background:rgba(7,13,23,0.35);padding:16px 22px;">
        <div style="font-size:26px;font-weight:700;color:${C.muted};margin-bottom:8px;">Đơn mới</div>
        ${[0, 1, 2, 3].map((k) => `<div id="$Pn${k}" style="height:72px;display:flex;align-items:center;gap:16px;font-size:32px;font-weight:700;opacity:0;">${tickSvg(44)}<span style="color:${C.muted};">Khách ***</span><span style="margin-left:auto;color:${C.ok};font-weight:800;">Đặt được</span></div>`).join("")}</div>`,
    overlay: chatCard("$P", "quan", "Q", "Anh Quân · trưởng nhóm lập trình", "Anh chặn tạm biểu tượng ở ô ghi chú nhé.", 300, 1000, 720, 34),
    script: () => `${tagAt(r2(tDat))}
  breathe();
  fadeIn($("quan"), ${tQ}, 0.35);
  typing(${r2(tQ + 0.5)}, 0.7);
  tl.to($("knob"), { x: -90, duration: 0.25, ease: "power2.inOut" }, ${r2(tChan + 0.2)});
  tl.to($("sw"), { backgroundColor: "#5A6B82", duration: 0.25 }, ${r2(tChan + 0.2)});
  txt($("swl"), ${r2(tChan + 0.3)}, "Tắt"); tl.to($("swl"), { color: "${C.muted}", duration: 0.1 }, ${r2(tChan + 0.3)});
  tl.set($("zoom"), { transformOrigin: "540px 430px" }, 0);
  zoom(1.12, ${r2(tChan - 0.1)}, 0.5, "power2.inOut");
  zoom(1, ${r2(tChan + 1.0)}, 0.6, "sine.inOut");
  hide($("quan"), ${r2(tDat - 0.4)}, 0.3);
  ${[0, 1, 2, 3].map((k) => `fadeIn($("n${k}"), ${r2(tChan + 0.7 + k * 0.4)}, 0.3);`).join("\n  ")}
  show($("stop"), ${r2(tDat + 0.3)});
  pop($("note"), ${r2(tNhung)}, 0.8);` });
}

// 9 — same-bug (mid-video turn): Tú fixing; address field + chili → fail; jolt
// The narrator says it fast ("…vậy ô địa chỉ thì sao? Mình thử… cũng lỗi!"), so the thumb starts on
// the address field while the question is still being asked, and the failure lands on "cũng lỗi".
function plan9() {
  const tDia = cue(9, "địa", 1, 0.35), tCung = cue(9, "cũng", 1, 0.72);
  const tField = r2(Math.max(0.8, tDia - 0.8)), tType = r2(tField + 0.15), step = 0.06;
  const tEnd = r2(tType + 11 * step), tEmo = r2(tEnd + 0.15), tChili = r2(tEmo + 0.28);
  const tBtn = r2(Math.max(tChili + 0.32, tCung - 0.42)), tFail = r2(Math.max(tCung, tBtn + 0.38));
  return { tDia, tCung, tField, tType, step, tEmo, tChili, tBtn, tFail };
}
{
  const p = plan9(), tChua = cue(9, "chưa", 1, 0.85);
  const ch = emojiPos("chili");
  FR.push({ n: 9, id: "09-same-bug", world: "phone", start: { zoom: { s: 1, x: 540, y: 800 } },
    screen: phoneUi({ kb: true, note: "", addr: "12 Lê Lợi", time: "12:05" }),
    overlay: `<div id="$Pfix" style="position:absolute;left:14px;top:300px;width:226px;padding:16px 16px 18px;border-radius:22px;background:${C.navySoft};border:3px solid ${C.ok};box-shadow:0 10px 24px rgba(0,0,0,0.4);text-align:center;">${avatar("T", 64)}<div style="font-size:30px;font-weight:800;line-height:1.2;margin-top:8px;">Anh Tú<br>đang sửa…</div><div id="$Pclk" style="font-family:'JetBrains Mono';font-size:34px;font-weight:700;color:${C.muted};margin-top:6px;">00:41</div></div>
      <div id="$Pnew" class="$Psticker" data-unused style="left:0;right:0;margin:0 auto;width:fit-content;top:1060px;background:${C.err};color:${C.text};font-size:44px;transform:rotate(-3deg);opacity:0;">Lỗi mới · chưa khách nào gặp</div>
`,
    script: () => {
      const { tDia, tField, tType, step, tEmo, tChili, tBtn, tFail } = p;
      return `${tagAt(r2(tFail + 0.35))}
  ${[0, 1, 2, 3, 4, 5].map((k) => `txt($("clk"), ${r2(0.9 * (k + 1))}, "00:${42 + k}");`).join(" ")}
  handIn(344, ${F.addr.y + 56}, ${r2(tField - 0.45)}, 0.4);
  press(344, ${F.addr.y + 56}, ${tField});
  tl.set($("zoom"), { transformOrigin: "540px ${r2(pY(F.addr.y + 56))}px" }, 0);
  zoom(1.18, ${r2(tDia - 0.2)}, 0.8, "sine.inOut");
  tl.to($("addr-box"), { borderColor: "${C.warn}", borderWidth: 6, duration: 0.2 }, ${r2(tDia - 0.2)});
  type("addr", ", cổng sau ", ${tType}, ${step}, "12 Lê Lợi");
  tap(${EMOJI_BTN.x}, ${EMOJI_BTN.y}, ${tEmo});
  show($("emo"), ${r2(tEmo + 0.04)}, 0.1);
  tap(${ch.x}, ${ch.y}, ${tChili});
  tl.fromTo($("addr-i"), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(1.6)" }, ${r2(tChili + 0.04)});
  zoom(1, ${r2(tChili + 0.05)}, 0.3, "power2.inOut");
  tap(344, ${F.btn.y + 60}, ${tBtn});
  show($("spin"), ${r2(tBtn + 0.04)}, 0.08); tl.to($("spinarc"), { rotation: 300, svgOrigin: "70 70", duration: ${r2(tFail - tBtn)}, ease: "none" }, ${r2(tBtn + 0.04)}); hide($("spin"), ${r2(tFail - 0.02)}, 0.02);
  pop($("fails"), ${tFail}, 0.9);
  tl.to($("addr-box"), { borderColor: "${C.err}", backgroundColor: "#FFF3F1", duration: 0.12 }, ${tFail});
  flash(${tFail}, 1, 0.9);
  tl.set($("zoom"), { transformOrigin: "540px ${r2(pY(F.addr.y + F.addr.h + 20))}px" }, ${r2(tFail - 0.01)});
  zoom(1.32, ${tFail}, 0.35, "power3.out");
  tl.fromTo($("zoom"), { x: 0 }, { x: 14, duration: 0.05, repeat: 7, yoyo: true, ease: "none" }, ${tFail}); tl.set($("zoom"), { x: 0 }, ${r2(tFail + 0.42)});
  handOut(${r2(tFail + 0.05)}, 0.3);
  hide($("fix"), ${r2(tFail - 0.05)}, 0.15);`;
    } });
}

// 10 — confirm: "Bản sửa"; the same chili in both fields; Đặt món; spinner; hold breath
function plan10() {
  const tTo = cue(10, "tới", 1, 0.15), tBam = cue(10, "bấm", 1, 0.75);
  const tNoteTap = 0.5, tNote = 0.6, st = 0.05, tE1 = r2(tNote + 11 * st + 0.15), tC1 = r2(tE1 + 0.28);
  const tAddrTap = r2(tC1 + 0.32), tAddr = r2(tAddrTap + 0.12), tE2 = r2(tAddr + 11 * 0.04 + 0.15), tC2 = r2(tE2 + 0.28);
  const tBtn = r2(Math.max(tBam, tC2 + 0.35));
  return { tTo, tBam, tNoteTap, tNote, st, tE1, tC1, tAddrTap, tAddr, tE2, tC2, tBtn };
}
{
  const p = plan10();
  const ch = emojiPos("chili");
  FR.push({ n: 10, id: "10-confirm", world: "phone", start: { zoom: { s: 1, x: 540, y: 800 } },
    screen: phoneUi({ kb: true, badge: "Bản sửa", note: "", addr: "12 Lê Lợi", time: "13:05" }),
    overlay: `<div id="$Pblk" style="position:absolute;left:14px;top:300px;width:226px;padding:16px;border-radius:22px;background:${C.navySoft};border:3px solid ${C.warn};text-align:center;box-shadow:0 10px 24px rgba(0,0,0,0.4);">${avatar("Q", 60)}<div style="font-size:28px;font-weight:800;line-height:1.25;margin-top:8px;">Ô địa chỉ<br>chặn tạm</div></div>`,
    script: () => {
      const { tTo, tNoteTap, tNote, st, tE1, tC1, tAddrTap, tAddr, tE2, tC2, tBtn } = p;
      const wy = r2(pY(560));
      return `${tagAt(r2(Math.max(1.3, tTo + 0.6)))}
  hide($("blk"), 1.5, 0.3);
  tl.fromTo($("badge"), { scale: 1 }, { scale: 1.15, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out", transformOrigin: "50% 50%" }, 0.15);
  handIn(344, ${F.note.y + 56}, 0.05, 0.4);
  press(344, ${F.note.y + 56}, ${tNoteTap});
  type("note", "ít cay nha ", ${tNote}, ${st});
  tap(${EMOJI_BTN.x}, ${EMOJI_BTN.y}, ${tE1}); show($("emo"), ${r2(tE1 + 0.04)}, 0.1);
  tap(${ch.x}, ${ch.y}, ${tC1});
  tl.fromTo($("note-i"), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(1.6)" }, ${r2(tC1 + 0.04)});
  hide($("emo"), ${r2(tC1 + 0.15)}, 0.05);
  tap(344, ${F.addr.y + 56}, ${tAddrTap});
  type("addr", ", cổng sau ", ${tAddr}, 0.04, "12 Lê Lợi");
  tap(${EMOJI_BTN.x}, ${EMOJI_BTN.y}, ${tE2}); show($("emo"), ${r2(tE2 + 0.04)}, 0.1);
  tap(${ch.x}, ${ch.y}, ${tC2});
  tl.fromTo($("addr-i"), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(1.6)" }, ${r2(tC2 + 0.04)});
  tap(344, ${F.btn.y + 60}, ${tBtn});
  show($("spin"), ${r2(tBtn + 0.05)}, 0.15);
  tl.to($("spinarc"), { rotation: 360 * Math.ceil((D - ${tBtn}) / 0.9), svgOrigin: "70 70", duration: D - ${tBtn}, ease: "none" }, ${r2(tBtn + 0.05)});
  fingerTo(440, ${F.btn.y + 30}, ${r2(tBtn + 0.3)}, 0.4);
  tl.set($("zoom"), { transformOrigin: "540px ${wy}px" }, 0);
  zoom(1.14, ${r2(tBtn + 0.2)}, D - ${tBtn} - 0.2, "sine.inOut");`;
    } });
}

// 11 — regression: success ×2 on the phone, then the old tests 0/24 → 24/24 on the monitor; anh Quân ships it
{
  const tCut = r2(Math.max(1.3, cue(11, "phần", 1, 0.35))), t0 = cue(11, "chạy", 1, 0.4);
  const LIST2 = ["Đăng ký", "Quên mật khẩu", "Tìm quán gần", "Lọc món chay", "Món yêu thích", "Ghi chú: chữ thường", "Đổi địa chỉ", "Ví điện tử", "Huỷ đơn", "Theo dõi đơn", "Nhắn tin quán", "Đặt lại đơn cũ"];
  const LIST = ["Đăng nhập", "Tìm món", "Thêm vào giỏ", "Đổi số lượng", "Mã giảm giá", "Phí giao hàng", "Địa chỉ giao", "Ghi chú cho quán", "Thanh toán thẻ", "Thanh toán khi nhận", "Lịch sử đơn", "Đánh giá quán"];
  const g = { rowH: 46, fs: 26 };
  const S11 = { s: 0.78, tx: 119, ty: 133 };
  FR.push({ n: 11, id: "11-regression", world: "office",
    start: { cam: 0, zoom: { s: 1, x: 540, y: 600 }, hands: 0 },
    screen: `${sbar("$P", "Kiểm tra lại phần cũ · bản sửa", "Thứ Tư 13:10")}
      <div class="$Phdr"><b>Kiểm tra lại phần cũ</b><span id="$Pcnt" class="$Ppill" style="background:${C.warn};font-size:38px;">0/24</span></div>
      ${[0, 1].map((c) => `<div style="position:absolute;left:${24 + c * 456}px;top:140px;width:440px;">${LIST.map((t, k) => `<div style="height:${g.rowH}px;display:flex;align-items:center;gap:12px;font-size:${g.fs}px;font-weight:700;"><span id="$Pb${c * 12 + k}" style="width:30px;height:30px;border-radius:8px;border:3px solid ${C.light};display:inline-flex;align-items:center;justify-content:center;"><svg id="$Pbk${c * 12 + k}" width="22" height="22" viewBox="0 0 24 24" style="opacity:0;"><path d="M5 12.5l4.5 4.5 9.5-10" stroke="${C.bg}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span>${esc(c ? LIST2[k] : t)}</span></div>`).join("")}</div>`).join("")}`,
    overlay: `<div id="$Pph" style="position:absolute;inset:0;background:${C.bg};">
        ${inl("backgrounds/office-wall-wide.svg", "$Pp")}${inl("backgrounds/office-desk-band.svg", "$Pq")}
        <div id="$Pphw" style="position:absolute;left:0;top:0;width:${W}px;height:${H}px;"><div style="position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform:translate(${S11.tx}px,${S11.ty}px) scale(${S11.s});transform-origin:0 0;">
          ${inl("devices/smartphone.svg", "$Pr")}
          <div style="position:absolute;left:196px;top:176px;width:688px;height:1388px;border-radius:74px;overflow:hidden;background:#F5EFE4;color:${C.bg};">${phoneUi({ badge: "Bản sửa", note: "ít cay nha ", noteIcon: "chili", addr: "12 Lê Lợi, cổng sau ", addrIcon: "chili", wait: true, time: "13:06", succ2: true })}</div>
        </div></div>${HAND_L(S11)}</div>
      ${chatCard("$P", "quan", "Q", "Anh Quân", "Đã lên hệ thống thật · bỏ chặn tạm", 300, 1000, 720, 36)}`,
    script: () => {
      const tStart = r2(tCut + 0.3), tEnd = r2(Math.max(tStart + 1.3, vEnd(11) - 0.7));
      let s = `${tagAt(r2(tEnd + 0.05))}
  hide($("spin"), 0.05, 0.05);
  pop($("succ"), 0.08, 0.85);
  tl.set($("succsub"), { opacity: 0 }, 0); tl.set($("succ2"), { opacity: 1 }, 0.08);
  tl.fromTo($("phw"), { scale: 1 }, { scale: 1.12, duration: 1.2, ease: "sine.inOut", transformOrigin: "540px 560px" }, 0.1);
  tl.set($("ph"), { opacity: 0 }, ${tCut});
  tl.set($("zoom"), { transformOrigin: "540px 560px" }, 0);
  zoom(1.08, ${tCut}, 2.0, "sine.inOut");
  tl.set($("fg"), { y: 0 }, 0);
`;
      for (let k = 0; k < 24; k++) { const t = r2(tStart + (k * (tEnd - tStart)) / 23); s += `\n  tl.set($("b${k}"), { backgroundColor: "${C.ok}", borderColor: "${C.ok}" }, ${t}); tl.set($("bk${k}"), { opacity: 1 }, ${t});`; s += ` txt($("cnt"), ${t}, "${k + 1}/24");`; }
      s += `
  txt($("cnt"), ${tEnd}, "24/24 đạt"); tl.to($("cnt"), { backgroundColor: "${C.ok}", duration: 0.2 }, ${tEnd});
  fadeIn($("quan"), ${r2(tEnd + 0.35)}, 0.35);
  tl.to($("fg"), { y: 60, duration: 0.8, ease: "sine.inOut" }, ${r2(tEnd + 0.2)});`;
      return s;
    } });
}

// 12 — retro: "Ai sót?" struck; "Vì sao bài kiểm tra sót?"
{
  const tAi = cue(12, "ai", 1, 0.3), tVi = cue(12, "vì", 1, 0.65);
  FR.push({ n: 12, id: "12-retro", world: "office",
    start: { cam: 0, zoom: { s: 1, x: 540, y: 600 }, hands: 0 },
    screen: `${sbar("$P", "Tài liệu chung · Rút kinh nghiệm", "Thứ Năm 9:00")}
      <div style="position:absolute;left:24px;right:24px;top:62px;bottom:16px;border-radius:18px;background:${C.text};color:${C.bg};padding:22px 30px;">
        <div style="display:flex;align-items:center;justify-content:space-between;"><div style="font-size:40px;font-weight:800;">Rút kinh nghiệm</div><div style="display:flex;">${["M", "Q", "T", "Mình"].map((k, i) => `<span style="margin-left:${i ? -14 : 0}px;">${avatar(k, 62)}</span>`).join("")}</div></div>
        <div style="font-size:26px;font-weight:700;color:${C.ink};margin-top:4px;">Sự cố ô ghi chú · thứ Tư 11:30 · không đổ lỗi</div>
        <div style="height:3px;background:#E2DACB;margin:18px 0 30px;"></div>
        <div style="font-size:28px;font-weight:700;color:${C.ink};">Câu hỏi</div>
        <div style="position:relative;width:fit-content;font-size:64px;font-weight:800;margin-top:8px;color:#8796A9;">Ai sót?<div id="$Pstrike" style="position:absolute;left:-10px;right:-10px;top:52%;height:9px;border-radius:5px;background:${C.err};transform-origin:0 50%;transform:scaleX(0);"></div></div>
        <div id="$Pwhy" style="font-size:58px;font-weight:800;margin-top:22px;line-height:1.15;color:${C.bg};">&#8203;</div>
      </div>
      ${cursor("$P", 640, 560)}`,
    script: () => {
      const WHY = "Vì sao bài kiểm tra sót?";
      let s = `${tagAt(r2(vEnd(12) - 0.2))}
  breathe();
  curTo(300, 340, ${r2(Math.max(0.2, tAi - 0.5))}, 0.4);
  tl.to($("strike"), { scaleX: 1, duration: 0.35, ease: "power2.inOut" }, ${r2(tAi + 0.1)});
  typing(${r2(tVi)}, 1.2);
  tl.to($("cur"), { opacity: 0, duration: 0.2 }, ${r2(tVi)});
  tl.set($("zoom"), { transformOrigin: "300px 700px" }, 0);
  zoom(1.1, ${r2(tVi)}, 1.4, "sine.inOut");`;
      const words = WHY.split(" ");
      const vw = (voice(12)?.words ?? []).slice(-words.length);
      words.forEach((_, k) => { s += `\n  txt($("why"), ${r2(vw[k] ? vw[k].start : tVi + k * 0.2)}, ${JSON.stringify(words.slice(0, k + 1).join(" "))});`; });
      return s;
    } });
}

// 13 — new-tests: hook row callback → reason; new test data pops; automated tests go green
{
  const tVi = 0.05, tGio = cue(13, "giờ", 1, 0.45), tMay = cue(13, "máy", 1, 0.75);
  const DATA = [["Ghi chú", "ít cay nha", "chili"], ["Ghi chú", "cảm ơn quán", "hearts"], ["Ghi chú", "giao cổng sau", "pray"], ["Địa chỉ", "cổng sau", "chili"], ["Địa chỉ", "nhà có hoa", "hearts"]];
  FR.push({ n: 13, id: "13-new-tests", world: "office",
    start: { cam: 0, zoom: { s: 1, x: 540, y: 600 }, hands: 0 },
    screen: `${sbar("$P", "Danh sách kiểm tra · Ứng dụng đặt món", "Thứ Năm 9:20")}
      ${checkRows("$P", "ck", [["Ô ghi chú cho quán", "mình · thứ Hai"]], { x: 16, y: 60, w: 912, rowH: 104, fs: 34 })}
      <div id="$Pwhy" style="position:absolute;left:30px;top:178px;display:flex;align-items:center;gap:14px;font-size:32px;font-weight:800;color:${C.warn};opacity:0;"><span style="font-size:44px;">↳</span>Dữ liệu thử chưa có biểu tượng</div>
      <div id="$Pold" style="position:absolute;left:24px;right:24px;top:270px;padding:22px 26px;border-radius:16px;background:rgba(245,239,228,0.06);border:3px dashed rgba(184,196,211,0.4);"><div style="font-size:28px;font-weight:700;color:${C.muted};">Dữ liệu thử cũ</div><div style="font-family:'JetBrains Mono';font-size:44px;font-weight:700;margin-top:10px;color:${C.text};">ghi chu 1 · abc · test</div><div style="font-size:28px;font-weight:700;color:${C.warn};margin-top:12px;">0 biểu tượng</div></div>
      <div id="$Pauto" style="position:absolute;left:24px;right:24px;top:250px;height:60px;display:flex;align-items:center;justify-content:space-between;opacity:0;"><b style="font-size:30px;">Dữ liệu thử mới</b><span id="$Pautol" class="$Ppill" style="font-size:32px;">Tự chạy mỗi lần cập nhật</span></div>
      ${DATA.map(([f, t, e], k) => `<div id="$Pd${k}" style="position:absolute;left:24px;right:24px;top:${316 + k * 80}px;height:70px;border-radius:14px;background:rgba(245,239,228,0.06);display:flex;align-items:center;gap:16px;padding:0 18px;font-size:32px;font-weight:700;opacity:0;"><span style="width:150px;color:${C.muted};font-size:26px;">${f}</span><span>${esc(t)}</span>${emo(e, 50)}<span id="$Pdk${k}" style="margin-left:auto;opacity:0;">${tickSvg(46)}</span></div>`).join("")}`,
    script: () => `${tagAt(r2(tMay + 0.4))}
  breathe();
  tl.set($("ck-r0"), { backgroundColor: "rgba(242,169,59,0.14)" }, 0);
  tl.fromTo($("why"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, ${r2(tVi + 0.3)});
  tl.to($("old"), { opacity: 0, y: -20, duration: 0.25, ease: "power2.in" }, ${r2(tGio - 0.45)});
  tl.fromTo($("old"), { scale: 1 }, { scale: 1.03, duration: 0.2, yoyo: true, repeat: 1, transformOrigin: "50% 50%" }, ${r2(tVi + 0.9)});
  fadeIn($("auto"), ${r2(tGio - 0.2)}, 0.3);
  tl.set($("autol"), { opacity: 0 }, 0);
  typing(${r2(tGio - 0.1)}, 1.2);
  ${DATA.map((_, k) => `pop($("d${k}"), ${r2(tGio + k * 0.18)}, 0.85);`).join("\n  ")}
  pop($("autol"), ${r2(tMay)}, 0.85);
  ${DATA.map((_, k) => `pop($("dk${k}"), ${r2(tMay + 0.4 + k * 0.12)}, 0.6);`).join("\n  ")}` });
}

// 14 — takeaway: the net (tests) catches bugs; a chili slips through a gap to a real customer; a new strand is woven there
function plan14() {
  const tKhong = cue(14, "không", 1, 0.35), tNen = cue(14, "nên", 1, 0.7);
  const tC0 = r2(Math.max(0.9, tKhong - 0.85)), tGap = r2(tC0 + 0.55), tHit = r2(tGap + 0.35);
  const tNew = r2(Math.max(tHit + 0.5, tNen)), tC2 = r2(tNew + 0.45), tCatch = r2(tC2 + 0.55);
  return { tKhong, tNen, tC0, tGap, tHit, tNew, tC2, tCatch };
}
{
  const p = plan14();
  const NET = { x: 90, y: 860, w: 900, h: 170 };
  const cols = 9, gapCol = 5, cw = NET.w / cols;
  const gx = NET.x + gapCol * cw, gcx = gx + cw / 2;
  let strands = "";
  for (let k = 0; k <= cols; k++) { const x = NET.x + k * cw; strands += `<path d="M${x} ${NET.y} Q ${x} ${NET.y + NET.h / 2 + 18} ${x} ${NET.y + NET.h}" stroke="${C.teal}" stroke-width="8" fill="none" stroke-linecap="round"/>`; }
  const sagY = (y, x) => y + 13 * (1 - Math.pow((x - (NET.x + NET.w / 2)) / (NET.w / 2), 2));
  const hseg = (y, x0, x1, extra = "") => { let d = ""; for (let x = x0; x <= x1 + 0.1; x += 10) d += (d ? " L" : "M") + `${r2(x)} ${r2(sagY(y, x))}`; return `<path d="${d}" stroke="${C.teal}" stroke-width="8" fill="none" stroke-linecap="round" ${extra}/>`; };
  for (let r = 0; r <= 2; r++) { const y = NET.y + (r * NET.h) / 2; strands += hseg(y, NET.x, NET.x + gapCol * NET.w / cols) + hseg(y, NET.x + (gapCol + 1) * NET.w / cols, NET.x + NET.w); }
  const bugSvg = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 40 40"><ellipse cx="20" cy="22" rx="11" ry="13" fill="${C.warn}" stroke="#C98620" stroke-width="1.5"/><circle cx="20" cy="9" r="5.5" fill="${C.warn}" stroke="#C98620" stroke-width="1.5"/><path d="M20 12 V35" stroke="#C98620" stroke-width="1.5"/><path d="M9 17 L3 13 M9 24 L2 24 M9 30 L3 35 M31 17 L37 13 M31 24 L38 24 M31 30 L37 35 M17 5 L14 1 M23 5 L26 1" stroke="#C98620" stroke-width="2" stroke-linecap="round"/></svg>`;
  const BUGS = [170, 340, 500, 860];
  const BS = 150, restTop = NET.y - 70;
  const PHX = [122, 337, 552, 767], PW = 190, PHT = 1250;
  const hitK = 2; // phone under the gap (centre 645 ≈ gcx 640)
  const phone = (id, ok, extra = "") => `<div id="$P${id}" style="position:absolute;width:${PW}px;height:270px;border-radius:30px;background:#070D17;border:3px solid ${ok ? "rgba(245,239,228,0.2)" : C.err};padding:12px;${extra}"><div style="width:100%;height:100%;border-radius:18px;background:${ok ? C.text : "#FFF3F1"};display:flex;align-items:center;justify-content:center;">${ok ? tickSvg(80) : crossSvg(80)}</div></div>`;
  const scr = `
    <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,#1B2E4A 0%,${C.bg} 75%);"></div>
    <div style="position:absolute;left:${NET.x}px;top:${NET.y + NET.h + 14}px;font-size:36px;font-weight:800;color:${C.teal};">Bài kiểm tra</div>
    ${BUGS.map((x, k) => `<div id="$Pb${k}" style="position:absolute;left:${x - BS / 2}px;top:${restTop}px;width:${BS}px;height:${BS}px;">${bugSvg(BS)}</div>`).join("")}
    <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="position:absolute;left:0;top:0;">${strands}
      <rect id="$Pglow" x="${gx - 14}" y="${NET.y + NET.h / 2 - 20}" width="${cw + 28}" height="${NET.h / 2 + 40}" rx="16" fill="${C.teal}" opacity="0"/>
      <path id="$Pnew" d="M${gx - 4} ${r2(sagY(NET.y + NET.h / 2, gcx))} L ${gx + cw + 4} ${r2(sagY(NET.y + NET.h / 2, gcx))} M${gx - 4} ${r2(sagY(NET.y, gcx))} L ${gx + cw + 4} ${r2(sagY(NET.y, gcx))}" stroke="#5EEAD4" stroke-width="16" fill="none" stroke-linecap="round" opacity="0"/></svg>
    <div id="$Pnewl" style="position:absolute;left:${gcx - 190}px;top:${NET.y + NET.h + 10}px;padding:8px 20px;border-radius:100px;background:${C.teal};color:${C.bg};font-size:32px;font-weight:800;white-space:nowrap;opacity:0;">+ dữ liệu có biểu tượng</div>
    <div id="$Pchili" style="position:absolute;left:${gcx - 65}px;top:${NET.y - 100}px;width:130px;height:130px;">${emo("chili", 130)}</div>
    <div id="$Pchili2" style="position:absolute;left:${gcx - 65}px;top:${NET.y - 100}px;width:130px;height:130px;opacity:0;">${emo("chili", 130)}</div>
    ${PHX.map((x, k) => phone(`c${k}`, true, `left:${x}px;top:${PHT}px;`)).join("")}
    ${phone("cx", false, `left:${PHX[hitK]}px;top:${PHT}px;opacity:0;`)}
    <div style="position:absolute;left:0;right:0;top:${PHT + 286}px;text-align:center;font-size:40px;font-weight:800;color:${C.muted};">Khách thật</div>`;
  FR.push({ n: 14, id: "14-takeaway", world: "graphic", start: { zoom: { s: 1, x: 540, y: 900 } }, screen: scr,
    tagVisible: true, tagStyle: "top:150px;font-size:54px;padding:20px 40px;max-width:960px;", tagBreak: "có nghĩa",
    script: () => {
      const { tC0, tGap, tHit, tNew, tC2, tCatch } = p;
      const fall = NET.y + 100 + 900; // from above the frame to the resting spot
      const toPhone = PHT + 60 - (NET.y - 100);
      return `
  ${BUGS.map((_, k) => (k === 0 || k === 3) ? `tl.to($("b${k}"), { y: -14, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 1 }, ${r2(0.1 + k * 0.1)});` : `tl.fromTo($("b${k}"), { y: ${-(restTop + BS + 60 + k * 120)}, rotation: ${k % 2 ? 24 : -24} }, { y: 0, rotation: 0, duration: ${r2(0.55 + k * 0.08)}, ease: "power2.in" }, ${r2(k * 0.12)}); tl.to($("b${k}"), { y: -22, duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1 }, ${r2(0.55 + k * 0.2)});`).join("\n  ")}
  tl.fromTo($("chili"), { y: ${-fall}, rotation: -20 }, { y: 0, rotation: 0, duration: ${r2(tGap - tC0)}, ease: "power2.in" }, ${tC0});
  tl.to($("chili"), { y: ${toPhone}, rotation: 50, duration: ${r2(tHit - tGap)}, ease: "power1.in" }, ${tGap});
  tl.to($("chili"), { opacity: 0, duration: 0.08 }, ${tHit});
  tl.set($("c${hitK}"), { opacity: 0 }, ${tHit}); tl.set($("cx"), { opacity: 1 }, ${tHit});
  tl.fromTo($("cx"), { x: -10 }, { x: 10, duration: 0.05, repeat: 5, yoyo: true, ease: "none" }, ${tHit}); tl.set($("cx"), { x: 0 }, ${r2(tHit + 0.3)});
  flash(${tHit}, 0.55, 0.5);
  zoom(1.06, ${tGap}, 1.2, "sine.inOut");
  tl.fromTo($("new"), { opacity: 1, strokeDasharray: 420, strokeDashoffset: 420 }, { strokeDashoffset: 0, duration: 0.45, ease: "power2.inOut" }, ${tNew});
  tl.fromTo($("glow"), { opacity: 0 }, { opacity: 0.35, duration: 0.2, yoyo: true, repeat: 1 }, ${r2(tNew + 0.4)});
  tl.to($("cx"), { opacity: 0, duration: 0.3 }, ${r2(tNew + 0.2)}); tl.set($("c${hitK}"), { opacity: 1 }, ${r2(tNew + 0.2)});
  tl.fromTo($("chili2"), { opacity: 1, y: ${-fall}, rotation: 20 }, { y: 0, rotation: 0, duration: ${r2(tCatch - tC2)}, ease: "power2.in" }, ${tC2});
  tl.to($("chili2"), { y: -26, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1 }, ${tCatch});
  pop($("newl"), ${r2(tNew + 0.3)}, 0.8);
  ${PHX.map((_, k) => `tl.to($("c${k}"), { y: -16, duration: 0.18, ease: "power2.out", yoyo: true, repeat: 1 }, ${r2(Math.max(tCatch + 0.3, cue(14, "khách", 1, 0.85)) + k * 0.07)});`).join("\n  ")}`;
    } });
}

// 15 — question: the test phone, big; an example note types itself and clears; empty field + caret + "?"
{
  const QPH = { s: 0.8, tx: 105, ty: 330 };
  FR.push({ n: 15, id: "15-question", world: "phone", ph: QPH, holdHand: false, start: { zoom: { s: 1, x: 540, y: 1000 } },
    screen: phoneUi({ kb: true, note: "", time: "9:30" }),
    overlay: `<div id="$Pq" style="position:absolute;left:${r2(QPH.tx + QPH.s * (196 + 660))}px;top:${r2(QPH.ty + QPH.s * (176 + F.note.y - 150))}px;width:150px;height:150px;border-radius:50%;background:${C.warn};color:${C.bg};font-size:110px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 14px 30px rgba(0,0,0,0.45);opacity:0;">?</div>`,
    tagVisible: false, tagBreak: "gì?", tagStyle: "top:150px;font-size:66px;padding:30px 50px;max-width:940px;border-width:5px;",
    script: () => `
  pop($("tag"), 0.1, 0.85);
  tl.set($("note-box"), { borderColor: "${C.teal}", borderWidth: 5 }, 0);
  tl.set($("note-ph"), { opacity: 0 }, 0.3);
  caret("note", 0.3, D);
  pop($("q"), 0.9, 0.6);
  zoom(1.05, 0.3, D - 0.3, "sine.inOut");` });
}

// ── captions ──────────────────────────────────────────────────────────────────
function captionGroups() {
  const MAX = CFG.capMax ?? 6;
  const groups = [];
  META.voices.forEach((v) => {
    const off = START[v.frame - 1];
    const words = v.words.map((w) => ({ text: w.text.replace(/[“”"]/g, ""), start: r2(off + w.start), end: r2(off + w.end) })).filter((w) => w.text);
    let clauses = [], cur = [];
    words.forEach((w) => { cur.push(w); if (/[,.!?:…]$/.test(w.text)) { clauses.push(cur); cur = []; } });
    if (cur.length) clauses.push(cur);
    const merged = [];
    for (const c of clauses) {
      const prev = merged[merged.length - 1];
      if (prev && (c.length <= 2 || prev.length <= 2) && prev.length + c.length <= MAX + 1) prev.push(...c); else merged.push([...c]);
    }
    const glued = (x, y) => CFG.compounds.includes(norm(x.text) + " " + norm(y.text));
    for (const c of merged) {
      const k = Math.ceil(c.length / MAX), size = Math.ceil(c.length / k);
      let i = 0;
      while (i < c.length) {
        let j = Math.min(c.length, i + size);
        if (j < c.length && glued(c[j - 1], c[j])) j = j - i > 2 ? j - 1 : j + 1;
        if (c.length - j === 1) j = c.length; // never leave one word alone
        groups.push({ frame: v.frame, se: r2(START[v.frame - 1] + DUR[v.frame - 1] - 0.02), dy: (CFG.capDy ?? {})[v.frame] ?? 0, words: c.slice(i, j) }); i = j;
      }
    }
  });
  return groups;
}
function captionsFile() {
  const G = captionGroups();
  return `<template id="captions-template" data-composition-id="captions" data-width="1080" data-height="1920">
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
<style>
${FONT_FACE}
#captions-root{position:absolute;inset:0;pointer-events:none;}
.cap-stage{position:absolute;left:0;right:0;top:${CFG.capTop}px;height:200px;}
.cap-group{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:0;}
.cap-pill{max-width:980px;padding:14px 30px 18px;background:rgba(10,20,36,0.88);border:2px solid rgba(20,184,166,0.35);border-radius:22px;}
.cap-line{display:flex;flex-wrap:wrap;justify-content:center;gap:0.06em 0.28em;font-family:"Be Vietnam Pro";font-weight:700;font-size:50px;line-height:1.2;color:#F5EFE4;}
.cap-word{display:inline-block;padding:0 0.1em;border-radius:0.25em;color:rgba(245,239,228,0.55);}
.cap-word.on{color:#0F1E33;background:#14B8A6;}
.cap-word.done{color:#F5EFE4;}
</style>
<div id="captions-root" data-composition-id="captions" data-timeline-locked data-start="0" data-duration="${TOTAL}" data-fps="30" data-width="1080" data-height="1920">
  <div id="cap-stage" class="cap-stage"></div>
</div>
<script>
  var GROUPS = ${JSON.stringify(G)};
  var DURATION = ${TOTAL};
  (function () {
    var stage = document.getElementById("cap-stage");
    GROUPS.forEach(function (g, gi) {
      var el = document.createElement("div"); el.className = "cap-group"; el.id = "cap-g" + gi; if (g.dy) el.style.transform = "translateY(" + g.dy + "px)";
      var pill = document.createElement("div"); pill.className = "cap-pill";
      var line = document.createElement("div"); line.className = "cap-line";
      g.words.forEach(function (w, wi) { var s = document.createElement("span"); s.className = "cap-word"; s.id = "cap-w" + gi + "-" + wi; s.textContent = w.text; line.appendChild(s); });
      pill.appendChild(line); el.appendChild(pill); stage.appendChild(el);
    });
    window.__timelines = window.__timelines || {};
    var tl = gsap.timeline({ paused: true });
    GROUPS.forEach(function (g, gi) {
      var el = document.getElementById("cap-g" + gi);
      var next = GROUPS[gi + 1];
      var start = Math.max(0, g.words[0].start - 0.05);
      var end = next ? Math.min(next.words[0].start - 0.05, g.words[g.words.length - 1].end + 0.5) : Math.min(DURATION, g.words[g.words.length - 1].end + 0.8);
      end = Math.min(end, g.se);
      if (end <= start) end = start + 0.05;
      tl.set(el, { opacity: 1 }, start); tl.set(el, { opacity: 0 }, end);
      g.words.forEach(function (w, wi) {
        var s = document.getElementById("cap-w" + gi + "-" + wi);
        tl.set(s, { className: "cap-word" }, start);
        tl.set(s, { className: "cap-word on" }, Math.max(start, w.start));
        tl.set(s, { className: "cap-word done" }, wi + 1 < g.words.length ? Math.max(start, g.words[wi + 1].start) : w.end + 0.1);
      });
    });
    tl.to({}, { duration: DURATION }, 0);
    window.__timelines["captions"] = tl;
  })();
</script>
</template>
`;
}

// ── SFX plan (frame-relative seconds) ─────────────────────────────────────────
const SFXF = {
  click: "assets/sfx-norm/tap--kenney-interface-sounds-click_001.wav",
  tap: "assets/sfx-norm/tap--freesound-332713.wav",
  hit: "assets/sfx-norm/tension-hit--freesound-719022.wav",
  swivel: "assets/sfx-norm/chair-swivel--freesound-125139.wav",
  typing: "assets/sfx-norm/keyboard-typing--freesound-447909.wav",
  clock: "assets/sfx-norm/clock-tick--freesound-403001.wav",
  err: "assets/sfx-norm/error-beep--freesound-145287.wav",
  chime: "assets/sfx-norm/success-chime--kenney-interface-sounds-confirmation_002.wav",
  bell: "assets/sfx-norm/success-chime--freesound-538147.wav",
  notif: "assets/sfx-norm/notification--freesound-740423.wav",
  pop: "assets/sfx-norm/soft-pop--kenney-interface-sounds-drop_002.wav",
  heart: "assets/sfx-norm/heartbeat--freesound-22440.wav",
  scroll: "assets/sfx-norm/scroll-ticks--freesound-256459.wav",
  tick: "assets/sfx-norm/scroll-ticks--kenney-interface-sounds-tick_004.wav",
  drone: "assets/sfx-norm/tension-drone--freesound-318658.wav",
  sigh: "assets/sfx-norm/relief-sigh--freesound-615223.wav",
  pen: "assets/sfx-norm/pen-strike--freesound-667399.wav",
  whoosh: "assets/sfx-norm/whoosh--freesound-585257.wav",
};
const V = CFG.vol;
function sfxPlan() {
  const S = [];
  const add = (frame, key, at, dur, vol) => S.push({ frame, key, file: SFXF[key], offset_s: r2(Math.max(0, at)), duration_s: r2(dur), volume: vol ?? V[key] });
  // 1 hook
  add(1, "err", 0.45, 0.37); add(1, "hit", 0.45, 1.7);
  // 2 alarm
  add(2, "notif", 0.05, 0.32);
  for (const t of [cue(2, "lỗi", 1, 0.2), cue(2, "tăng", 1, 0.3)]) add(2, "notif", t, 0.32);
  { const tQ = cue(2, "mình", 2, 0.75); for (let k = 0; k < 4; k++) add(2, "heart", tQ + 0.1 + k * 0.85, 0.66, V.heart * (1 - k * 0.15)); }
  // 3 mai
  add(3, "swivel", 0.05, 0.56); add(3, "heart", 0.3, 0.66, V.heart * 0.5);
  // 4 cant-repro
  { const tV = cue(4, "vẫn", 1, 0.45), tQ = cue(4, "khách", 1, 0.6); const okAt = Math.min(tV - 0.15, 1.75), ok2 = Math.max(okAt + 1.2, tQ - 0.1);
    add(4, "tap", 0.42, 0.11); add(4, "tap", okAt - 0.1, 0.11); add(4, "chime", okAt, 0.54); add(4, "tap", ok2 - 0.1, 0.11); add(4, "chime", ok2, 0.54); }
  // 5 clue
  { const tOpen = cue(5, "danh", 1, 0.25), tEmo = cue(5, "biểu", 1, 0.7); add(5, "click", Math.max(0.3, tOpen) + 0.2, 0.1); add(5, "scroll", tOpen + 0.35, 1.3); add(5, "bell", tEmo, 1.6); }
  // 6 repro
  { const tOt = cue(6, "ớt", 1, 0.35), tL = cue(6, "lỗi", 1, 0.55), tLan = cue(6, "lần", 1, 0.75), tVay = cue(6, "vậy", 1, 0.9);
    const f1 = Math.max(tL, tOt + 0.9), f2 = Math.max(f1 + 0.65, tLan), f3 = Math.max(f2 + 0.65, tVay);
    add(6, "tap", tOt, 0.11); for (const t of [f1, f2, f3]) { add(6, "tap", t - 0.12, 0.11); add(6, "err", t, 0.37); } }
  // 7 report
  { const tSend = cue(7, "gửi", 1, 0.5); add(7, "typing", 0.05, Math.min(3.8, tSend - 0.3)); add(7, "click", tSend, 0.1); add(7, "whoosh", tSend + 0.05, 0.45); add(7, "notif", cue(7, "anh", 2, 0.7), 0.32); }
  // 8 stopgap
  { const tChan = cue(8, "chặn", 1, 0.3), tDat = cue(8, "được", 1, 0.55); add(8, "notif", 0.3, 0.32); add(8, "click", tChan + 0.2, 0.1); for (let k = 0; k < 4; k++) add(8, "chime", tChan + 0.7 + k * 0.4, 0.54, V.chime * 0.45); }
  // 9 same-bug
  { const p = plan9();
    add(9, "clock", 0, Math.min(2, p.tDia)); add(9, "drone", p.tDia - 0.1, Math.max(1, p.tFail - p.tDia + 0.2)); add(9, "tap", p.tField, 0.11, V.tap * 0.6); add(9, "tap", p.tEmo, 0.11, V.tap * 0.6); add(9, "tap", p.tChili, 0.11, V.tap * 0.6); add(9, "tap", p.tBtn, 0.11);
    add(9, "err", p.tFail, 0.37); add(9, "hit", p.tFail, 1.7); }
  // 10 confirm
  { const p = plan10(), tTap = p.tBtn;
    add(10, "notif", 0.15, 0.32); for (const t of [p.tNoteTap, p.tE1, p.tC1, p.tAddrTap, p.tE2, p.tC2]) add(10, "tap", t, 0.11, V.tap * 0.6); add(10, "tap", tTap, 0.11);
    for (let k = 0; k < 3; k++) add(10, "heart", tTap + 0.5 + k * 0.95, 0.66, V.heart * (0.8 - k * 0.15)); }
  // 11 regression
  { const tCut = Math.max(1.3, cue(11, "phần", 1, 0.35)), tStart = tCut + 0.3, tEnd = Math.max(tStart + 1.3, vEnd(11) - 0.7);
    add(11, "bell", 0.05, 1.6); for (let k = 0; k < 24; k += 3) add(11, "tick", tStart + (k * (tEnd - tStart)) / 23, 0.06); add(11, "chime", tEnd, 0.54); add(11, "notif", tEnd + 0.35, 0.32); add(11, "sigh", tEnd + 0.4, 1.4); }
  // 12 retro
  { const tAi = cue(12, "ai", 1, 0.3), tVi = cue(12, "vì", 1, 0.65); add(12, "pen", tAi + 0.1, 0.49); add(12, "typing", tVi, 1.2); }
  // 13 new-tests
  { const tGio = cue(13, "giờ", 1, 0.45), tMay = cue(13, "máy", 1, 0.75); add(13, "whoosh", 0.3, 0.45, V.whoosh * 0.7); for (let k = 0; k < 5; k++) add(13, "pop", tGio + k * 0.18, 0.19); add(13, "chime", tMay + 0.4, 0.54); }
  // 14 takeaway
  { const p = plan14(); for (let k = 0; k < 4; k++) add(14, "tick", 0.55 + k * 0.2, 0.06); add(14, "whoosh", p.tGap - 0.1, 0.45); add(14, "err", p.tHit, 0.37, V.err * 0.8); add(14, "pop", p.tNew + 0.4, 0.19); add(14, "tick", p.tCatch, 0.06); }
  // 15 question
  add(15, "pop", 0.1, 0.19);
  return S;
}

// ── write ─────────────────────────────────────────────────────────────────────
const outDir = join(ROOT, "compositions", "frames");
mkdirSync(outDir, { recursive: true });
for (const f of FR) writeFileSync(join(outDir, `${f.id}.html`), frameFile(f));
writeFileSync(join(ROOT, "compositions", "captions.html"), captionsFile());

const sfx = sfxPlan();
const tracks = [];
const sfxEls = sfx.map((x, i) => {
  const t0 = r2(START[x.frame - 1] + x.offset_s), t1 = t0 + x.duration_s;
  let k = tracks.findIndex((end) => end <= t0 - 0.01);
  if (k < 0) { tracks.push(0); k = tracks.length - 1; }
  tracks[k] = t1;
  return `      <audio id="sfx-${String(i).padStart(2, "0")}-${x.key}" src="${x.file}" data-start="${t0}" data-duration="${x.duration_s}" data-track-index="${11 + k}" data-volume="${r2(x.volume)}"></audio>`;
});
const frameEls = FR.map((f) => {
  const i = f.n - 1;
  return `      <div id="el-${f.id}" class="scene" data-composition-id="${f.id}" data-composition-src="compositions/frames/${f.id}.html" data-start="${START[i]}" data-duration="${DUR[i]}" data-track-index="1"></div>
      <audio id="el-${f.id}-voice" src="assets/voice/${String(f.n).padStart(2, "0")}.wav" data-start="${START[i]}" data-duration="${Math.min(DUR[i], r2(voice(f.n).duration_s))}" data-track-index="10" data-volume="1"></audio>`;
}).join("\n");
writeFileSync(join(ROOT, "index.html"), `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: 1080px; height: 1920px; overflow: hidden; background: #000; }
      #root { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #0F1E33; }
      .scene { position: absolute; inset: 0; width: 100%; height: 100%; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${TOTAL}" data-width="1080" data-height="1920">
${frameEls}
${sfxEls.join("\n")}
      <audio id="bgm-bed" src="assets/bgm/bed.wav" data-start="0" data-duration="${TOTAL}" data-track-index="20" data-volume="1"></audio>
      <div id="el-captions" data-track-kind="captions" class="scene" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" data-duration="${TOTAL}" data-track-index="2"></div>
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`);
META.bgm = { path: "assets/bgm/bed.wav", volume: 1, note: "in-house room tone; level, dips and fade baked by tools/make-bed.mjs" };
META.sfx = sfx.map(({ frame, file, offset_s, duration_s, volume }) => ({ frame, file, offset_s, duration_s, volume: r2(volume) }));
writeFileSync(join(ROOT, "audio_meta.json"), JSON.stringify(META, null, 2));
console.log(`frames: ${FR.length}, total ${TOTAL}s`);
console.log(SB.scenes.map((s, i) => `  ${String(i + 1).padStart(2, "0")} ${s.id.padEnd(11)} start ${START[i]}  dur ${DUR[i]}  voice ${voice(i + 1)?.duration_s}`).join("\n"));
console.log(`sfx: ${sfx.length} cues on ${tracks.length} tracks`);
writeFileSync(join(ROOT, "tools/timing.json"), JSON.stringify({ total: TOTAL, scenes: SB.scenes.map((s, i) => ({ id: s.id, start: START[i], duration: DUR[i], voiceEnd: r2(START[i] + vEnd(i + 1)) })) }, null, 2));
