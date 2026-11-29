#!/usr/bin/env node
// Generates the whole HyperFrames project for it/tester-truoc-ngay-phat-hanh from one script:
//   compositions/frames/NN-<id>.html (15 frames, 1:1 with storyboard scenes)
//   compositions/captions.html, index.html (frames + voice + SFX + captions), audio_meta.json sfx[]
// Built on the generator of it/tester-manual-hay-auto (same office world, chị Mai, phone, hands, captions).
// New here: a chat UI on the monitor, a meeting-table world with anh Quân and anh Tú (drawn in this file
// in the style of assets/2d/characters/coworker-mai.svg), talking mouths driven by word timings.
//
//   node tools/gen.mjs            (run from the HyperFrames project root)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const SB = JSON.parse(readFileSync(join(ROOT, "../../../content/it/tester-truoc-ngay-phat-hanh/storyboard.json"), "utf8"));
const META = JSON.parse(readFileSync(join(ROOT, "audio_meta.json"), "utf8"));
const CFG = JSON.parse(readFileSync(join(ROOT, "tools/config.json"), "utf8"));
const W = 1080, H = 1920;
const C = { bg: "#0F1E33", navySoft: "#1B2E4A", teal: "#14B8A6", text: "#F5EFE4", muted: "#B8C4D3", light: "#8796A9",
  err: "#E5534B", errText: "#FF8A80", ok: "#3FB68B", warn: "#F2A93B", desk: "#22344F", deskEdge: "#2C4262", ink: "#4A5568" };
const r2 = (n) => Math.round(n * 100) / 100;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// ── timing ────────────────────────────────────────────────────────────────────
const voice = (n) => META.voices.find((v) => v.frame === n);
const DELAY = SB.scenes.map((s) => CFG.voiceDelay?.[s.id] ?? 0);
const DUR = SB.scenes.map((s, i) => {
  const v = voice(i + 1);
  const pad = CFG.pad[s.id] ?? 0.7;
  return Math.ceil((DELAY[i] + (v?.duration_s ?? s.duration) + pad) * 10) / 10;
});
const START = DUR.map((_, i) => r2(DUR.slice(0, i).reduce((a, b) => a + b, 0)));
const TOTAL = r2(DUR.reduce((a, b) => a + b, 0));
const norm = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
function cue(n, word, nth = 1, frac = 0.5) {
  const v = voice(n), d = DELAY[n - 1];
  const fb = r2(d + (v?.duration_s ?? DUR[n - 1]) * frac);
  if (!v) return fb;
  let seen = 0;
  for (const w of v.words) if (norm(w.text) === norm(word) && ++seen === nth) return r2(d + Math.max(0, w.start));
  console.warn(`  cue miss: frame ${n} "${word}"#${nth} → fallback ${fb}`);
  return fb;
}
const cueEnd = (n, word, nth = 1, frac = 0.5) => {
  const v = voice(n), d = DELAY[n - 1];
  let seen = 0;
  for (const w of v?.words ?? []) if (norm(w.text) === norm(word) && ++seen === nth) return r2(d + w.end);
  return r2(cue(n, word, nth, frac) + 0.3);
};
const vEnd = (n) => { const v = voice(n); return DELAY[n - 1] + (v?.words?.length ? Math.min(v.words[v.words.length - 1].end, v.duration_s) : DUR[n - 1] - 0.6); };
const words = (n) => (voice(n)?.words ?? []).map((w) => ({ ...w, start: w.start + DELAY[n - 1], end: w.end + DELAY[n - 1] }));

// ── shared art (assets/2d, inlined with a per-frame id prefix) ────────────────
const art = (f) => readFileSync(join(ROOT, "assets/2d", f), "utf8").replace(/<!--[\s\S]*?-->/g, "").trim();
function inl(f, P, style = "position:absolute;left:0;top:0;") {
  let s = art(f).replace(/\sid="([^"]+)"/g, (_, id) => ` id="${P}${id}"`).replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${P}${id})`);
  return s.replace("<svg ", `<svg style="${style}" `);
}

// ── characters (Mai coordinates: head centre 1860,712; drawn in the style of coworker-mai.svg) ─────
const LOOK = {
  mai: { skin: "#D9A07A", edge: "#BF845F", shirt: "#F5EFE4", hair: "#2A2320", edge2: "#8796A9" },
  quan: { skin: "#C98E68", edge: "#A9714F", shirt: "#3B5C86", hair: "#1E1A18" },
  tu: { skin: "#E3B08A", edge: "#C8916B", shirt: "#0E7C70", hair: "#2A2320" },
};
function hairBack(k) {
  if (k === "mai") return `<path d="M1738 700 C 1738 560 1982 560 1982 700 L1982 800 C 1960 815 1930 790 1925 760 L1795 760 C 1790 790 1760 815 1738 800 Z" fill="${LOOK.mai.hair}"/>`;
  return "";
}
function hairFront(k) {
  if (k === "mai") return `<path d="M1752 680 C 1760 600 1820 580 1880 590 C 1940 600 1972 640 1968 700 C 1930 650 1860 640 1800 660 C 1780 668 1764 676 1752 680 Z" fill="${LOOK.mai.hair}"/>`;
  if (k === "quan") return `<path d="M1750 700 C 1736 610 1796 578 1862 578 C 1934 578 1986 612 1970 700 C 1960 664 1936 640 1900 636 C 1862 650 1808 646 1782 636 C 1764 650 1756 672 1750 700 Z" fill="${LOOK.quan.hair}"/>`;
  return `<path d="M1748 696 L1752 628 L1784 646 L1792 592 L1830 628 L1856 576 L1884 624 L1918 590 L1928 640 L1966 618 L1970 696 C 1946 660 1900 646 1860 650 C 1818 650 1776 664 1748 696 Z" fill="${LOOK.tu.hair}"/>`;
}
function person(P, k, x, y, s, extra = "", arms = false) {
  const lk = k.replace(/[0-9p]+$/, ""), L = LOOK[lk];
  const collar = lk === "quan"
    ? `<path d="M1812 892 L1860 950 L1908 892 L1890 884 L1860 920 L1830 884 Z" fill="#F5EFE4"/>`
    : lk === "tu"
      ? `<path d="M1772 900 C 1790 960 1930 960 1948 900" stroke="#0A5E55" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M1836 940 v70 M1884 940 v70" stroke="#F5EFE4" stroke-width="6" stroke-linecap="round"/>`
      : `<path d="M1810 892 L1860 960 L1910 892" stroke="#B8C4D3" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M1772 880 C 1772 940 1948 940 1948 880" stroke="#14B8A6" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  const glasses = lk === "quan" ? `<g stroke="#1A1412" stroke-width="5" fill="#F5EFE4" fill-opacity="0.12"><rect x="1792" y="692" width="60" height="48" rx="16"/><rect x="1868" y="692" width="60" height="48" rx="16"/><path d="M1852 712 h16" fill="none"/></g>` : "";
  return `<g id="${P}${k}" transform="translate(${x} ${y}) scale(${s})"><g id="${P}${k}-b"><g transform="translate(-1860 -712)">
    <path d="M1690 1180 C 1700 980 1760 900 1860 890 C 1960 900 2020 980 2030 1180 Z" fill="${L.shirt}" stroke="${L.edge2 ?? "#0A1424"}" stroke-opacity="0.35" stroke-width="5"/>
    ${collar}
    <g id="${P}${k}-head">
      <rect x="1838" y="790" width="44" height="70" rx="18" fill="${L.skin}"/>
      ${hairBack(lk)}
      <ellipse cx="1860" cy="712" rx="104" ry="112" fill="${L.skin}" stroke="${L.edge}" stroke-width="3"/>
      ${hairFront(lk)}
      <g id="${P}${k}-eyes"><ellipse cx="1822" cy="716" rx="11" ry="14" fill="#1A1412"/><ellipse cx="1898" cy="716" rx="11" ry="14" fill="#1A1412"/></g>
      ${glasses}
      <path id="${P}${k}-brows" d="M1806 684 q16 -10 32 0 M1882 684 q16 -10 32 0" stroke="#1A1412" stroke-width="6" fill="none" stroke-linecap="round"/>
      <ellipse cx="1800" cy="756" rx="16" ry="9" fill="#E5534B" fill-opacity="0.25"/><ellipse cx="1920" cy="756" rx="16" ry="9" fill="#E5534B" fill-opacity="0.25"/>
      <path id="${P}${k}-mouth" d="M1834 770 q26 18 52 0" stroke="#7A3B2E" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path id="${P}${k}-flat" d="M1838 776 h44" stroke="#7A3B2E" stroke-width="6" fill="none" stroke-linecap="round" opacity="0"/>
      <ellipse id="${P}${k}-open" cx="1860" cy="776" rx="20" ry="14" fill="#7A3B2E" opacity="0"/>
    </g>
    ${arms ? `<g id="${P}${k}-arms">
      <path d="M1712 1000 C 1690 1060 1684 1120 1704 1158 L1782 1166" stroke="${L.edge2 ?? "#0A1424"}" stroke-opacity="0.35" stroke-width="62" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M2008 1000 C 2030 1060 2036 1120 2016 1158 L1938 1166" stroke="${L.edge2 ?? "#0A1424"}" stroke-opacity="0.35" stroke-width="62" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M1712 1000 C 1690 1060 1684 1120 1704 1158 L1782 1166" stroke="${L.shirt}" stroke-width="54" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M2008 1000 C 2030 1060 2036 1120 2016 1158 L1938 1166" stroke="${L.shirt}" stroke-width="54" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="1800" cy="1164" rx="36" ry="24" fill="${L.skin}" stroke="${L.edge}" stroke-width="3"/><ellipse cx="1920" cy="1164" rx="36" ry="24" fill="${L.skin}" stroke="${L.edge}" stroke-width="3"/></g>` : ""}
    ${extra}
  </g></g></g>`;
}
// mouth flaps on word timings (frame-relative), for a person key or Mai's shared art ("mai-laugh")
const talkJs = (n, openSel, closedSel, from = 0, to = 99) => words(n).filter((w) => w.start >= from && w.start < to).map((w) => {
  const a = r2(w.start), b = r2(Math.min(w.end, w.start + Math.max(0.1, (w.end - w.start) * 0.6)));
  return `tl.set(${openSel}, { opacity: 1 }, ${a}); tl.set(${closedSel}, { opacity: 0 }, ${a}); tl.set(${openSel}, { opacity: 0 }, ${b}); tl.set(${closedSel}, { opacity: 1 }, ${b});`;
}).join("\n  ");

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
.${P}sbar{position:absolute;left:0;right:0;top:0;height:50px;padding:0 22px;display:flex;justify-content:space-between;align-items:center;font-size:26px;font-weight:600;color:${C.muted};background:rgba(7,13,23,0.6);}
.${P}sbar .clk{font-size:30px;font-weight:800;color:${C.text};}
.${P}tag{position:absolute;left:60px;right:60px;top:126px;margin:0 auto;width:fit-content;max-width:960px;text-align:center;font-size:44px;line-height:1.22;font-weight:800;padding:14px 34px;border-radius:30px;background:${C.navySoft};border:3px solid ${C.teal};color:${C.text};box-shadow:0 10px 30px rgba(0,0,0,0.35);}
.${P}card{position:absolute;border-radius:20px;background:${C.navySoft};border:3px solid ${C.teal};padding:18px 24px;}
.${P}pill{position:absolute;font-weight:800;border-radius:100px;white-space:nowrap;}
.${P}who{position:absolute;left:24px;font-size:28px;font-weight:700;color:${C.teal};}
.${P}bub{position:absolute;left:24px;max-width:800px;padding:14px 24px;border-radius:8px 26px 26px 26px;background:#24395A;font-size:36px;font-weight:600;line-height:1.28;color:${C.text};}
.${P}bub.me{left:auto;right:24px;border-radius:26px 8px 26px 26px;background:${C.teal};color:${C.bg};}
.${P}comp{position:absolute;left:18px;right:18px;bottom:18px;height:100px;display:flex;gap:16px;}
.${P}inp{flex:1;border-radius:20px;background:#0A1322;border:3px solid rgba(245,239,228,0.18);display:flex;align-items:center;padding:0 24px;font-size:44px;font-weight:700;color:${C.text};white-space:nowrap;overflow:hidden;}
.${P}caret{display:inline-block;width:4px;height:48px;background:${C.teal};margin-left:4px;}
.${P}send{width:150px;border-radius:20px;background:${C.teal};color:${C.bg};font-size:36px;font-weight:800;display:flex;align-items:center;justify-content:center;}
.${P}dots{display:inline-flex;gap:8px;margin-left:10px;vertical-align:middle;}
.${P}dots i{width:12px;height:12px;border-radius:50%;background:${C.muted};display:inline-block;}
.${P}pscr{position:absolute;left:196px;top:176px;width:688px;height:1388px;border-radius:74px;overflow:hidden;background:#F5EFE4;color:${C.bg};}
.${P}av{width:92px;height:92px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:42px;font-weight:800;color:${C.text};flex:none;}
.${P}mrow{position:absolute;left:40px;right:40px;height:120px;display:flex;align-items:center;gap:24px;font-size:40px;font-weight:700;border-bottom:3px solid #E2DACB;}
.${P}mrow .amt{margin-left:auto;font-weight:800;}
.${P}name{position:absolute;top:1120px;transform:translateX(-50%);white-space:nowrap;padding:4px 18px !important;text-align:center;font-size:28px;font-weight:800;color:${C.text};background:rgba(15,30,51,0.82);border-radius:100px;padding:4px 0;}
.${P}board{position:absolute;left:60px;top:262px;width:960px;height:470px;border-radius:22px;background:#EDE6D8;border:12px solid #2C4262;box-shadow:0 18px 40px rgba(0,0,0,0.45);}
.${P}note{position:absolute;border-radius:10px;background:#FFFDF7;color:${C.bg};box-shadow:0 8px 18px rgba(0,0,0,0.22);padding:20px 24px 18px;}
.${P}note .band{position:absolute;left:0;right:0;top:0;height:14px;border-radius:10px 10px 0 0;}
.${P}note .t{font-size:34px;font-weight:800;line-height:1.2;margin-top:8px;}
.${P}note .c{font-size:28px;font-weight:700;line-height:1.25;color:#B23A33;margin-top:12px;}
.${P}sw{position:relative;width:132px;height:68px;border-radius:40px;background:${C.ok};flex:none;}
.${P}sw i{position:absolute;top:7px;left:71px;width:54px;height:54px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,0.3);}
.${P}lbl{position:absolute;font-size:32px;font-weight:800;padding:8px 22px;border-radius:100px;background:${C.navySoft};border:3px solid ${C.teal};color:${C.text};white-space:nowrap;}
`;

// ── components ────────────────────────────────────────────────────────────────
// long tags break at " · " (never leave one word alone on line 2)
const tag = (P, text, extra = "", brk = false) => `<div id="${P}tag" class="${P}tag" style="opacity:0;${extra}">${typeof brk === "string" ? esc(text).replace(" " + brk, "<br>" + brk) : brk ? esc(text).replace("? ", "?<br>") : text.length > 30 && text.includes(" · ") ? esc(text).replace(" · ", "<br>") : esc(text)}</div>`;
const sbar = (P, left, right) => `<div class="${P}sbar"><span data-layout-ignore>${left}</span><span id="${P}clock" class="clk">${right}</span></div>`;
const CHAT = "Nhóm Phát hành · Ứng dụng đặt đồ ăn";
const bubble = (P, id, who, text, top, me = false, extra = "", bubStyle = "") =>
  `<div id="${P}${id}" style="position:absolute;left:0;right:0;top:${top}px;${extra}">${who ? `<div class="${P}who" style="${me ? "left:auto;right:24px;" : ""}">${esc(who)}</div>` : ""}<div class="${P}bub${me ? " me" : ""}" style="top:${who ? 38 : 0}px;${bubStyle}">${text}</div></div>`;
const composer = (P, text = "", glow = false) => `<div class="${P}comp"><div id="${P}inp" class="${P}inp"><span id="${P}typed">${esc(text)}</span><span id="${P}caret" class="${P}caret"></span></div><div id="${P}send" class="${P}send" style="${glow ? `box-shadow:0 0 0 6px rgba(20,184,166,0.35);` : "opacity:0.55;"}">Gửi</div></div>`;
const typingRow = (P, top) => `<div id="${P}typing" style="position:absolute;left:24px;top:${top}px;font-size:32px;font-weight:700;color:${C.muted};opacity:0;display:flex;align-items:center;"><span id="${P}av" style="display:inline-flex;width:60px;height:60px;border-radius:50%;background:#3B5C86;border:3px solid ${C.teal};color:${C.text};font-size:30px;font-weight:800;align-items:center;justify-content:center;margin-right:14px;">Q</span>Anh Quân đang soạn tin<span class="${P}dots"><i id="${P}d0"></i><i id="${P}d1"></i><i id="${P}d2"></i></span></div>`;
// bug report card (as a message)
const reportCard = (P, id, style) => `<div id="${P}${id}" style="position:absolute;border-radius:22px;background:#2A1A24;border:4px solid ${C.err};padding:18px 24px;${style}">
  <div style="font-size:28px;font-weight:800;color:${C.errText};letter-spacing:0.02em;">BÁO LỖI · CHIA TIỀN NHÓM</div>
  <div style="font-size:34px;font-weight:800;line-height:1.25;margin:8px 0 14px;">Rời nhóm phút chót vẫn bị trừ tiền</div>
  <div style="display:flex;flex-wrap:wrap;gap:10px;font-size:26px;font-weight:700;">
    <span style="padding:6px 16px;border-radius:100px;background:rgba(245,239,228,0.12);">Ít gặp</span>
    <span style="padding:6px 16px;border-radius:100px;background:rgba(229,83,75,0.3);">Khách sẽ mất tiền thật</span>
    <span style="padding:6px 16px;border-radius:100px;background:rgba(245,239,228,0.12);">Thử 5 lần, lỗi cả 5</span></div></div>`;
// confetti (drawn, no emoji font)
const confetti = (P, id, x, y) => `<svg id="${P}${id}" width="120" height="90" viewBox="0 0 120 90" style="position:absolute;left:${x}px;top:${y}px;opacity:0;overflow:visible;">
  <path d="M10 80 L40 20 L70 80 Z" fill="${C.warn}"/><path d="M40 20 l-6 -14 M52 26 l14 -10 M30 30 l-16 -6" stroke="${C.teal}" stroke-width="5" stroke-linecap="round"/>
  <circle cx="86" cy="16" r="7" fill="${C.teal}"/><rect x="94" y="40" width="14" height="8" rx="3" fill="${C.err}" transform="rotate(30 100 44)"/><circle cx="104" cy="70" r="5" fill="${C.text}"/><rect x="70" y="2" width="12" height="7" rx="3" fill="${C.ok}"/></svg>`;
// milk-tea cup mascot (drawn here; arm id <P>cup-arm)
const cup = (P, id, x, y, s = 1, face = true) => `<svg id="${P}${id}" width="${140 * s}" height="${190 * s}" viewBox="0 0 140 190" style="position:absolute;left:${x}px;top:${y}px;overflow:visible;">
  <path d="M84 4 L74 52" stroke="${C.err}" stroke-width="9" stroke-linecap="round"/>
  <rect x="14" y="44" width="112" height="22" rx="10" fill="${C.teal}"/>
  <path d="M22 66 L118 66 L106 182 Q104 188 98 188 L42 188 Q36 188 34 182 Z" fill="#E9CFA9" stroke="#B98F5E" stroke-width="4"/>
  ${[[46, 160], [64, 170], [84, 162], [98, 172], [56, 176]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="7" fill="#3A2A22"/>`).join("")}
  ${face ? `<ellipse cx="54" cy="108" rx="6" ry="8" fill="#1A1412"/><ellipse cx="86" cy="108" rx="6" ry="8" fill="#1A1412"/><path d="M60 126 q10 10 20 0" stroke="#1A1412" stroke-width="5" fill="none" stroke-linecap="round"/>` : ""}
  <path id="${P}${id}-arm" d="M118 100 q22 -10 26 -34" stroke="#B98F5E" stroke-width="8" fill="none" stroke-linecap="round"/></svg>`;
const phoneStatus = (P, time) => `<div style="position:absolute;left:0;right:0;top:0;height:86px;display:flex;align-items:center;justify-content:space-between;padding:20px 70px 0;font-size:30px;font-weight:700;"><span id="${P}ptime">${time}</span><span style="display:flex;align-items:flex-end;gap:6px;height:34px;">${[14, 20, 26, 32].map((h) => `<span style="width:9px;height:${h}px;border-radius:2px;background:${C.bg};display:inline-block;"></span>`).join("")}</span></div>`;
const testBadge = `<div style="position:absolute;right:40px;top:100px;font-size:34px;font-weight:800;color:${C.bg};background:${C.warn};padding:6px 22px;border-radius:100px;">Bản thử · tiền thử</div>`;
const MEMBERS = [["Mình", C.teal], ["Lan", "#C0629B"], ["Huy", "#4A6FA5"], ["Vy", "#D9822B"]];
const group = (P, lanLeft, top = 210) => `<div style="position:absolute;left:40px;right:40px;top:${top}px;">
    <div style="font-size:30px;font-weight:700;color:${C.ink};">Chia tiền nhóm</div>
    <div style="font-size:54px;font-weight:800;margin-top:4px;">Nhóm “Trà sữa”</div></div>
  ${MEMBERS.map(([n, col], k) => `<div id="$Pm${k}" class="$Pmrow" style="top:${top + 150 + k * 124}px;${lanLeft && k === 1 ? "opacity:0.4;" : ""}"><span class="$Pav" style="background:${col};">${n[0]}</span><span>${n}</span><span id="$Pamt${k}" class="amt">25.000đ</span></div>`).join("")}
  <div id="$Pleft" style="position:absolute;left:40px;right:40px;top:${top + 660}px;text-align:center;font-size:36px;font-weight:800;color:${C.ink};background:#E2DACB;border-radius:18px;padding:16px;${lanLeft ? "" : "opacity:0;"}">Lan đã rời nhóm</div>`;
const sw = (P, id, on = true) => `<div id="${P}${id}" class="${P}sw" style="${on ? "" : `background:#8796A9;`}"><i id="${P}${id}-k" style="${on ? "" : "transform:translateX(-64px);"}"></i></div>`;
const adminPanel = (P, id, style, on = true, title = "Máy anh Tú · Trang quản lý", compact = false) => `<div id="${P}${id}" style="position:absolute;border-radius:24px;overflow:hidden;background:#0A1322;border:4px solid ${C.teal};box-shadow:0 20px 50px rgba(0,0,0,0.55);${style}">
  <div style="height:58px;background:#16263D;display:flex;align-items:center;gap:10px;padding:0 20px;font-size:28px;font-weight:700;color:${C.muted};"><i style="width:14px;height:14px;border-radius:50%;background:${C.err};display:inline-block;"></i><i style="width:14px;height:14px;border-radius:50%;background:${C.warn};display:inline-block;"></i><i style="width:14px;height:14px;border-radius:50%;background:${C.ok};display:inline-block;"></i><span style="margin-left:10px;">${title}</span></div>
  <div style="padding:${compact ? 6 : 22}px 30px;">
    ${compact ? "" : `<div style="font-size:30px;font-weight:700;color:${C.muted};margin-bottom:14px;">Công tắc tính năng</div>
    <div style="display:flex;align-items:center;gap:22px;padding:18px 0;border-bottom:2px solid rgba(245,239,228,0.1);font-size:40px;font-weight:800;opacity:0.55;"><span>Đặt món</span><span style="margin-left:auto;font-size:30px;color:${C.ok};">Bật</span>${sw(P, id + "-s0")}</div>`}
    <div style="display:flex;align-items:center;gap:22px;padding:18px 0;font-size:40px;font-weight:800;"><span>Chia tiền nhóm</span><span id="${P}${id}-st" style="margin-left:auto;font-size:30px;color:${on ? C.ok : C.muted};">${on ? "Bật" : "Tắt"}</span>${sw(P, id + "-sw", on)}</div>
  </div></div>`;

// ── frame shell ───────────────────────────────────────────────────────────────
const PH = { s: 0.86, tx: 76, ty: 150 };
// meeting world layout (board, people, table, my hands + note in the foreground)
const MT = { table: 1262, headY: 862, s: 0.9, xs: [185, 540, 895] };
// Skin "backs" of the POV phone hands (from it/tester-ngay-binh-thuong), drawn under the phone so the finger
// capsules of hands/pov-hands-phone.svg read as one hand wrapped round the phone edge.
const HAND_BACKS = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;">
  ${[false, true].map((flip) => `<g ${flip ? 'transform="translate(1080 0) scale(-1 1)"' : ""}>
    <path d="M30 1720 C 60 1540 92 1330 112 1160 C 116 1128 150 1118 176 1130 L 200 1400 L 190 1650 Z" fill="#D9A07E" stroke="#CF9572" stroke-width="3"/>
  </g>`).join("")}
</svg>`;
function frameFile(f) {
  const n = f.n, P = `f${String(n).padStart(2, "0")}-`, s = SB.scenes[n - 1], D = DUR[n - 1];
  const st = f.start ?? { cam: 0, zoom: { s: 1, x: 540, y: 700 }, hands: 0 };
  const sub = (x) => (x ?? "").replaceAll("$P", P);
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
      ${inl("characters/coworker-mai.svg", P, "position:absolute;left:1220px;top:0;")}
      ${sub(f.worldExtra)}
    </div>
  </div>
  <div id="${P}fg" class="${P}fg clip" data-start="0" data-duration="${D}" data-track-index="2">${inl("hands/pov-hands-keyboard.svg", P)}${sub(f.fgExtra)}</div>`;
  } else if (f.world === "phone") {
    world = `
  <div id="${P}zoom" class="${P}zoom clip" data-start="0" data-duration="${D}" data-track-index="1">
    <div id="${P}wall" class="${P}wall" style="transform:translateX(-500px);">${inl("backgrounds/office-wall-wide.svg", P)}</div>
    ${inl("backgrounds/office-desk-band.svg", P)}
    ${sub(f.worldExtra)}
    <div id="${P}phone" style="position:absolute;left:0;top:0;width:${W}px;height:${H}px;">
      ${HAND_BACKS}
      ${inl("devices/smartphone.svg", P)}
      <div id="${P}pscr" class="${P}pscr">${sub(f.screen)}</div>
      <div id="${P}fg">${inl("hands/pov-hands-phone.svg", P)}</div>
      ${sub(f.phoneExtra)}
    </div>
  </div>`;
  } else if (f.world === "meeting") {
    world = `
  <div id="${P}zoom" class="${P}zoom clip" data-start="0" data-duration="${D}" data-track-index="1">
    <div id="${P}wall" class="${P}wall" style="transform:translateX(-330px);">${inl("backgrounds/office-wall-wide.svg", P)}</div>
    <div id="${P}board" class="${P}board">${sub(f.board)}</div>
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;">
      ${person(P, "mai2", MT.xs[0], MT.headY, MT.s, "", true)}
      ${person(P, "quan", MT.xs[1], MT.headY - 14, MT.s + 0.03, "", true)}
      ${person(P, "tu", MT.xs[2], MT.headY, MT.s, "", true)}
      <rect x="0" y="${MT.table}" width="1080" height="${H - MT.table}" fill="${C.desk}"/><rect x="0" y="${MT.table}" width="1080" height="22" fill="${C.deskEdge}"/>
      <g id="${P}lap" transform="translate(968 1150)"><polygon points="0,120 22,0 190,0 168,120" fill="#2C4262" stroke="#0A1424" stroke-width="4"/><circle cx="95" cy="60" r="12" fill="#F5EFE4" fill-opacity="0.14"/><rect x="-10" y="116" width="200" height="14" rx="5" fill="#16263D"/></g>
      <g transform="translate(330 1172)"><rect width="56" height="70" rx="8" fill="#F5EFE4" fill-opacity="0.85"/><path d="M56 18 c 22 0 22 34 0 34" stroke="#F5EFE4" stroke-opacity="0.85" stroke-width="8" fill="none"/></g>
    </svg>
    <div id="${P}nm0" class="${P}name" style="left:${MT.xs[0]}px;">Chị Mai</div><div id="${P}nm1" class="${P}name" style="left:${MT.xs[1]}px;">Anh Quân</div><div id="${P}nm2" class="${P}name" style="left:${MT.xs[2]}px;transform:translateX(-72%);">Anh Tú</div>
    <div id="${P}mynote" style="position:absolute;left:250px;top:1460px;width:580px;height:420px;border-radius:12px;background:#FFFDF7;color:${C.bg};transform:rotate(-2deg);box-shadow:0 14px 30px rgba(0,0,0,0.45);">
      <div style="position:absolute;left:0;right:0;top:0;height:18px;background:${C.warn};border-radius:12px 12px 0 0;"></div>
      <div style="position:absolute;left:30px;top:38px;font-size:30px;font-weight:800;line-height:1.5;">Ai bị? Người rời nhóm phút chót<br>Hay gặp không? Ít — nhưng 5/5<br>Nặng cỡ nào? <span style="border-bottom:5px solid ${C.warn};">Mất tiền thật</span></div></div>
    <div style="position:absolute;left:0;top:0;width:1080px;height:2020px;transform:translateY(340px);">${inl("hands/pov-hands-keyboard.svg", P)}</div>
    ${sub(f.worldExtra)}
  </div>`;
  } else {
    world = `<div id="${P}zoom" class="${P}zoom clip" data-start="0" data-duration="${D}" data-track-index="1">${sub(f.screen)}</div>`;
  }
  return `<template>
<style>
${css(P)}
${sub(f.css)}
</style>
<div id="root" data-composition-id="${f.id}" data-width="${W}" data-height="${H}" data-duration="${D}">
  <div id="${P}ground" class="${P}ground clip" data-start="0" data-duration="${D}" data-track-index="0"></div>
${world}
  <div id="${P}ov" class="${P}fg clip" data-layout-allow-overlap data-start="0" data-duration="${D}" data-track-index="3">${sub(f.overlay)}${f.noTag ? "" : f.tagHtml ? `<div id="${P}tag" class="${P}tag" style="opacity:0;${(f.tagStyle ?? "") + (f.tagVisible ? "opacity:1;" : "")}">${f.tagHtml}</div>` : tag(P, f.tagText ?? s.onScreenText, (f.tagStyle ?? "") + (f.tagVisible ? "opacity:1;" : ""), f.tagBreak)}</div>
</div>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
<script>
(function () {
  const P = "${P}";
  const $ = (s) => document.getElementById(P + s);
  const tl = gsap.timeline({ paused: true });
  const D = ${D};
  const PAR = 0.55;
  const has = (s) => !!$(s);
  gsap.set($("zoom"), { scale: ${st.zoom.s}, transformOrigin: "${st.zoom.x}px ${st.zoom.y}px" });
  if (has("pan")) { gsap.set($("pan"), { x: ${-(st.cam ?? 0)} }); gsap.set($("wall"), { x: ${r2((st.cam ?? 0) * 0.45)} }); }
  if (has("phone")) gsap.set($("phone"), { x: ${PH.tx}, y: ${PH.ty}, scale: ${PH.s}, transformOrigin: "0 0" });
  if (has("fg") && ${f.world === "office"}) gsap.set($("fg"), { y: ${(st.hands ?? 0) * 900} });
  const pan = (to, at, dur = 1.2) => {
    tl.to($("pan"), { x: -to, duration: dur, ease: "sine.inOut" }, at);
    tl.to($("wall"), { x: to * (1 - PAR), duration: dur, ease: "sine.inOut" }, at);
    tl.to($("zoom"), { filter: "blur(6px)", duration: dur * 0.45, ease: "power1.in" }, at);
    tl.to($("zoom"), { filter: "blur(0px)", duration: dur * 0.55, ease: "power1.out" }, at + dur * 0.45);
  };
  const hands = (to, at, dur = 0.6) => tl.to($("fg"), { y: to * 900, duration: dur, ease: to ? "power2.in" : "power3.out" }, at);
  const zoom = (sc, at, dur = 1.2, ease = "sine.inOut") => tl.to($("zoom"), { scale: sc, duration: dur, ease }, at);
  const origin = (x, y, at = 0) => tl.set($("zoom"), { transformOrigin: x + "px " + y + "px" }, at);
  const typing = (at, dur) => { for (let k = 0, t = at; t < at + dur; k++, t += 0.12) { const h = $(k % 2 ? "hand-l" : "hand-r"); if (h) { tl.to(h, { y: -8, duration: 0.05 }, t); tl.to(h, { y: 0, duration: 0.06 }, t + 0.06); } const key = $("key-" + (1 + (k * 3) % 3) + "-" + ((k * 5 + 3) % 14)); if (key) { tl.to(key, { fill: "${C.teal}", duration: 0.03 }, t); tl.to(key, { fill: "#2E4566", duration: 0.08 }, t + 0.08); } } };
  const press = (id, at, col = "${C.teal}") => { const k = $(id); if (k) { tl.to(k, { fill: col, duration: 0.03 }, at); tl.to(k, { fill: "#2E4566", duration: 0.2 }, at + 0.15); } };
  const breathe = () => { if (has("hand-l")) { tl.to($("hand-l"), { y: -3, duration: 1.5, ease: "sine.inOut", yoyo: true, repeat: Math.max(1, Math.floor(D / 1.5) - 1) }, 0); } };
  const pop = (el, at, from = 0.7) => tl.fromTo(el, { opacity: 0, scale: from }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.6)" }, at);
  const fadeIn = (el, at, dur = 0.4) => tl.fromTo(el, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: dur, ease: "power3.out" }, at);
  const show = (el, at) => tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power3.out" }, at);
  const hide = (el, at, dur = 0.2) => tl.to(el, { opacity: 0, duration: dur, ease: "power2.in" }, at);
  const txt = (el, at, t) => tl.set(el, { textContent: t }, at);
  const blink = (el, from, to, per = 0.5) => { for (let t = from, k = 0; t < to; t += per, k++) tl.set(el, { opacity: k % 2 ? 1 : 0 }, t); };
  const dots = (from, to) => { for (let t = from; t < to; t += 0.6) [0, 1, 2].forEach((k) => { tl.to($("d" + k), { y: -6, duration: 0.15, ease: "sine.out" }, t + k * 0.12); tl.to($("d" + k), { y: 0, duration: 0.15, ease: "sine.in" }, t + k * 0.12 + 0.15); }); };
  const nod = (head, at, deg = 4) => tl.to($(head), { rotation: deg, y: 6, transformOrigin: "50% 90%", duration: 0.2, ease: "sine.inOut", yoyo: true, repeat: 1 }, at);
  const look = (eyes, at, x, y = 0, dur = 0.3) => tl.to($(eyes), { x, y, duration: dur, ease: "power2.inOut" }, at);
  const pulseAv = (from, to) => { if (!has("av")) return; for (let t = from; t < to - 0.3; t += 0.6) tl.fromTo($("av"), { scale: 1 }, { scale: 1.12, duration: 0.3, yoyo: true, repeat: 1, ease: "sine.inOut" }, t); };
  const blinkEyes = (eyes, at) => tl.to($(eyes), { scaleY: 0.1, transformOrigin: "50% 50%", duration: 0.06, yoyo: true, repeat: 1 }, at);
${f.world === "meeting" ? `  ["mai2", "quan", "tu"].forEach((k, i) => { tl.to($(k + "-b"), { y: -5, duration: 1.4 + i * 0.2, ease: "sine.inOut", yoyo: true, repeat: Math.max(1, Math.floor(D / (1.4 + i * 0.2)) - 1) }, i * 0.3); [0.9, 3.3, 5.6].forEach((t) => { if (t + i * 0.45 < D - 0.2) blinkEyes(k + "-eyes", t + i * 0.45); }); });` : ""}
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
const tagAt = (t) => `  tl.fromTo($("tag"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, ${r2(t)});`;
const tagNow = `  tl.set($("tag"), { opacity: 1 }, 0);`;
// world point of the composer (monitor screen bottom)
const COMP_Y = SCR.y + SCR.h - 68;

// 1 — hook: "Ổn ạ" typed, fingertips just under a glowing Enter key; push-in keeps the top band clear
FR.push({ n: 1, id: "01-hook", world: "office", tagVisible: true,
  tagHtml: `Nhưng mình vừa thấy<br><span style="color:${C.errText};">một lỗi trừ tiền…</span>`,
  tagStyle: `font-size:46px;border-color:${C.warn};border-width:4px;top:84px;padding:10px 30px;`,
  start: { cam: 0, zoom: { s: 1, x: 540, y: 300 }, hands: 0 },
  screen: `${sbar("$P", CHAT, "16:30")}
    ${bubble("$P", "m0", "Anh Tú", "Đã đẩy bản cuối lên máy thử.", 74, false, "opacity:0.45;")}
    ${bubble("$P", "m1", "Anh Quân · trưởng nhóm lập trình", "Bản cuối ổn chưa em? <b>9:00 sáng mai</b> lên nhé!", 220)}
    ${composer("$P", "Ổn ạ", true)}`,
  worldExtra: `<div id="$Pring" style="position:absolute;left:852px;top:1396px;width:96px;height:70px;border-radius:16px;border:6px solid ${C.warn};box-shadow:0 0 24px 6px rgba(242,169,59,0.55);"></div>`,
  script: () => `${tagNow}
  tl.set($("hand-r"), { x: 200, y: 52 }, 0);
  tl.set($("key-2-13"), { fill: "${C.warn}" }, 0);
  zoom(1.16, 0.3, 0.6, "sine.inOut");
  tl.to($("fg"), { scale: 1.16, transformOrigin: "540px 300px", duration: 0.6, ease: "sine.inOut" }, 0.3);
  tl.to($("hand-r"), { y: 30, duration: 0.45, ease: "sine.inOut", yoyo: true, repeat: 4 }, 0.35);
  tl.fromTo($("ring"), { scale: 1, opacity: 1 }, { scale: 1.18, opacity: 0.55, duration: 0.45, ease: "sine.inOut", yoyo: true, repeat: 5 }, 0.3);
  blink($("caret"), 0.5, ${DUR[0]}, 0.5);
  tl.fromTo($("send"), { boxShadow: "0 0 0 6px rgba(20,184,166,0.35)" }, { boxShadow: "0 0 0 14px rgba(20,184,166,0.15)", duration: 0.6, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0.3);` });

// 2 — chieu-nay: rewind 16:30 → 15:00; 118 old checks go green; new feature block appears
{
  const tXanh = cue(2, "xanh", 1, 0.3), tMoi = cue(2, "mới", 1, 0.55), tTra = cue(2, "trà", 1, 0.75);
  const cells = Array.from({ length: 118 }, (_, k) => `<i id="$Pc${k}" style="width:46px;height:30px;border-radius:6px;background:rgba(245,239,228,0.14);display:inline-block;"></i>`).join("");
  FR.push({ n: 2, id: "02-chieu-nay", world: "office",
    start: { cam: 0, zoom: { s: 1.16, x: 540, y: 300 }, hands: 0 },
    screen: `${sbar("$P", "Kiểm tra trước phát hành · Ứng dụng đặt đồ ăn", "16:30")}
      <div style="position:absolute;left:24px;right:24px;top:66px;display:flex;align-items:center;justify-content:space-between;"><b style="font-size:34px;font-weight:800;">Phần cũ · kiểm tra lại</b><span id="$Pcount" style="font-size:36px;font-weight:800;color:${C.bg};background:${C.light};padding:4px 22px;border-radius:100px;">0/118</span></div>
      <div style="position:absolute;left:24px;right:24px;top:130px;display:flex;flex-wrap:wrap;gap:8px;">${cells}</div>
      <div id="$Pnew" style="position:absolute;left:24px;right:24px;top:452px;height:250px;border-radius:18px;border:4px dashed ${C.warn};background:rgba(242,169,59,0.08);opacity:0;">
        <div style="position:absolute;left:28px;top:26px;font-size:28px;font-weight:700;color:${C.warn};">MỚI</div>
        <div style="position:absolute;left:28px;top:66px;font-size:46px;font-weight:800;">Chia tiền nhóm</div>
        <div style="position:absolute;left:28px;top:136px;font-size:30px;font-weight:600;color:${C.muted};">Rủ bạn đặt chung, mỗi người trả phần mình</div>
        <div style="position:absolute;left:28px;top:186px;font-size:28px;font-weight:700;color:${C.muted};">Chưa kiểm tra</div>
        ${cup("$P", "cup", 770, 40, 0.95)}
      </div>`,
    overlay: `<div id="$Prew" class="$Ppill" style="left:0;right:0;margin:0 auto;width:fit-content;top:520px;font-size:64px;padding:12px 40px;background:${C.text};color:${C.bg};opacity:0;box-shadow:0 14px 30px rgba(0,0,0,0.45);">◀◀ <span id="$Prt">16:30</span></div>`,
    script: () => {
      let s = `${tagAt(r2(tXanh + 0.3))}
  breathe();
  zoom(1, 0, 0.7, "sine.inOut");
  pop($("rew"), 0.05, 0.85);
  ${["16:15", "16:00", "15:45", "15:30", "15:15", "15:00"].map((t, k) => `txt($("rt"), ${r2(0.15 + k * 0.1)}, "${t}");`).join(" ")}
  txt($("clock"), 0.7, "15:00");
  hide($("rew"), 1.05, 0.25);`;
      const t0 = 0.6, t1 = Math.max(t0 + 0.8, tXanh + 0.2);
      for (let k = 0; k < 118; k++) s += ` tl.set($("c${k}"), { backgroundColor: "${C.ok}" }, ${r2(t0 + (k / 117) * (t1 - t0))});`;
      [20, 40, 60, 80, 100].forEach((k) => { s += ` txt($("count"), ${r2(t0 + (k / 117) * (t1 - t0))}, "${k}/118");`; });
      s += `
  txt($("count"), ${r2(t1)}, "118/118 đạt"); tl.to($("count"), { backgroundColor: "${C.ok}", duration: 0.2 }, ${r2(t1)});
  typing(${r2(t0)}, ${r2(t1 - t0)});
  pop($("new"), ${r2(tMoi)}, 0.9);
  tl.fromTo($("cup"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, ${r2(tTra)});
  tl.to($("cup-arm"), { rotation: -25, transformOrigin: "0% 100%", duration: 0.2, yoyo: true, repeat: 3, ease: "sine.inOut" }, ${r2(tTra + 0.4)});
  origin(540, 330); zoom(1.1, ${r2(tMoi)}, 1.6, "sine.inOut");`;
      return s;
    } });
}

// 3 — bug: on the test phone Lan leaves ("đã rời · 0đ"), then Lan's own wallet: still charged
{
  const tBo = cue(3, "bỏ", 1, 0.45);
  FR.push({ n: 3, id: "03-bug", world: "phone",
    start: { zoom: { s: 1, x: 540, y: 900 } },
    screen: `${phoneStatus("$P", "15:20")}${testBadge}
      <div id="$PpgA" style="position:absolute;inset:0;">${group("$P", false)}</div>
      <div id="$PpgB" style="position:absolute;inset:0;opacity:0;background:#F5EFE4;">
        <div style="position:absolute;left:0;right:0;top:170px;height:90px;background:#C0629B;color:#fff;display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:800;">Điện thoại của Lan</div>
        <div style="position:absolute;left:40px;right:40px;top:290px;font-size:54px;font-weight:800;">Ví của Lan</div>
        <div style="position:absolute;left:40px;right:40px;top:380px;border-radius:24px;background:#fff;border:3px solid #E2DACB;padding:24px 30px;font-size:38px;font-weight:700;">Trà sữa nhóm<div style="font-size:30px;color:${C.ink};font-weight:600;margin-top:6px;">Lan đã rời nhóm lúc 15:19</div></div>
        <div id="$Pred" style="position:absolute;left:40px;right:40px;top:580px;border-radius:24px;background:#FDE3E1;border:5px solid ${C.err};padding:28px 30px;text-align:center;font-size:60px;font-weight:800;color:#B23A33;opacity:0;">Đã trừ 25.000đ</div>
        <div id="$Pshould" style="position:absolute;left:40px;right:40px;top:760px;text-align:center;font-size:38px;font-weight:700;color:${C.ink};opacity:0;">Lẽ ra: <b style="color:#1F7A58;">0đ</b></div>
      </div>`,
    script: () => {
      const tChot = cue(3, "chót…", 1, 0.7), tMa = cue(3, "mà", 1, 0.75);
      return `${tagAt(r2(tMa))}
  tl.fromTo($("phone"), { y: ${PH.ty + 40} }, { y: ${PH.ty}, duration: 0.5, ease: "power3.out" }, 0);
  ${[0, 1, 2, 3].map((k) => `tl.fromTo($("amt${k}"), { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.3, ease: "power3.out" }, ${r2(0.4 + k * 0.08)});`).join(" ")}
  tl.to($("m1"), { opacity: 0.45, duration: 0.3 }, ${r2(tBo)});
  txt($("amt1"), ${r2(tBo)}, "đã rời · 0đ"); tl.set($("amt1"), { color: "${C.ink}" }, ${r2(tBo)});
  fadeIn($("left"), ${r2(tBo + 0.1)});
  tl.to($("pgA"), { opacity: 0, x: -60, duration: 0.25, ease: "power2.in" }, ${r2(tChot - 0.15)});
  tl.fromTo($("pgB"), { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.25, ease: "power3.out" }, ${r2(tChot + 0.1)});
  pop($("red"), ${r2(tMa)}, 0.85);
  tl.fromTo($("red"), { x: -8 }, { x: 8, duration: 0.05, repeat: 3, yoyo: true, ease: "none" }, ${r2(tMa + 0.4)}); tl.set($("red"), { x: 0 }, ${r2(tMa + 0.62)});
  fadeIn($("should"), ${r2(tMa + 0.7)}, 0.3);
  origin(540, 820); zoom(1.16, ${r2(tMa + 0.1)}, 1.4, "sine.inOut");`;
    } });
}

// 4 — hesitate: happy messages pile up; type "Ổn ạ", stop, delete; camera glances at chị Mai, then back
{
  const tGo = cue(4, "gõ", 1, 0.1), tXoa = cue(4, "xoá", 1, 0.3), tHiem = cue(4, "hiếm", 1, 0.5), tNoi = cue(4, "nói", 1, 0.6), tCho = cue(4, "chờ", 1, 0.85);
  FR.push({ n: 4, id: "04-hesitate", world: "office",
    start: { cam: 0, zoom: { s: 1, x: 540, y: 300 }, hands: 0 },
    screen: `${sbar("$P", CHAT, "16:30")}
      ${bubble("$P", "m1", "Anh Quân · trưởng nhóm lập trình", "Bản cuối ổn chưa em? <b>9:00 sáng mai</b> lên nhé!", 74, false, "opacity:0.45;")}
      ${bubble("$P", "h1", "Anh Tú", "Xanh hết rồi!", 236, false, "opacity:0;")}
      ${confetti("$P", "cf1", 360, 280)}
      ${bubble("$P", "h2", "Anh Quân", "Mai lên thôi!", 380, false, "opacity:0;")}
      ${confetti("$P", "cf2", 380, 424)}
      ${composer("$P", "")}`,
    script: () => {
      const typed = ["Ổ", "Ổn", "Ổn ạ"], del = ["Ổn ", "Ổn", "Ổ", ""];
      const tDel = r2(tXoa - 0.1);
      const tPan = r2(Math.max(tDel + 1.25, tNoi - 0.2)), tBack = r2(Math.min(DUR[3] - 0.75, tPan + 1.55));
      return `${tagAt(r2(tHiem + 0.2))}
  breathe();
  fadeIn($("h1"), 0.15, 0.3); pop($("cf1"), 0.25, 0.6);
  fadeIn($("h2"), ${r2(Math.max(0.5, tGo - 0.3))}, 0.3); pop($("cf2"), ${r2(Math.max(0.6, tGo - 0.2))}, 0.6);
  blink($("caret"), 0, ${r2(tGo)}, 0.5); tl.set($("caret"), { opacity: 1 }, ${r2(tGo)});
  ${typed.map((t, k) => `txt($("typed"), ${r2(tGo + 0.05 + k * 0.14)}, "${t}");`).join(" ")}
  typing(${r2(tGo)}, 0.4);
  tl.set($("send"), { opacity: 1 }, ${r2(tGo + 0.35)});
  ${del.map((t, k) => `txt($("typed"), ${r2(tDel + k * 0.3)}, "${t}"); press("key-1-13", ${r2(tDel + k * 0.3)}, "${C.err}");`).join(" ")}
  tl.set($("send"), { opacity: 0.55 }, ${r2(tDel + 0.9)});
  blink($("caret"), ${r2(tDel + 1.0)}, ${DUR[3]}, 0.5);
  origin(540, 300); zoom(1.1, ${r2(tGo)}, 1.2, "sine.inOut"); zoom(1, ${r2(tPan - 0.3)}, 0.3, "sine.inOut");
  hands(1, ${r2(tPan - 0.1)}, 0.4); pan(1320, ${tPan}, 0.7);
  look("mai-eyes", 0, 18, 0); look("mai-eyes", ${r2(tPan + 0.55)}, 0, 4, 0.3);
  tl.to($("mai-head"), { rotation: -4, transformOrigin: "50% 90%", duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 1 }, ${r2(tPan + 0.7)});
  blinkEyes("mai-eyes", ${r2(tPan + 1.25)});
  pan(0, ${tBack}, 0.6); hands(0, ${r2(tBack + 0.3)}, 0.4);`;
    } });
}

// 5 — speak-up: hands pull a note in at once; "Khách thật · tiền thật" stamp; three answers on the ruled lines
{
  const tGhi = cue(5, "ghi", 1, 0.45), tAi = cue(5, "ai", 1, 0.55), tHay = cue(5, "hay", 1, 0.7), tNang = cue(5, "nặng", 1, 0.85), tKhach = cue(5, "khách", 1, 0.25);
  const RULE0 = 130, RS = 66;
  const LINES = [["Ai bị?", "Người rời nhóm phút chót", 1], ["Hay gặp không?", "Ít ai rời phút chót — nhưng ai rời cũng bị (5/5)", 4], ["Nặng cỡ nào?", "Mất tiền thật", 8]];
  const top = (m) => RULE0 + RS * m - 52;
  FR.push({ n: 5, id: "05-speak-up", world: "office",
    start: { cam: 0, zoom: { s: 1, x: 540, y: 300 }, hands: 0 },
    screen: `${sbar("$P", CHAT, "16:31")}
      ${bubble("$P", "h1", "Anh Tú", "Xanh hết rồi!", 74, false, "opacity:0.45;")}
      ${bubble("$P", "h2", "Anh Quân", "Mai lên thôi!", 218, false, "opacity:0.45;")}
      ${composer("$P", "")}`,
    overlay: `<div id="$Ppadw" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0;">
      <div id="$Ppad" style="position:absolute;left:90px;top:300px;width:900px;height:880px;border-radius:16px;background:#FFFDF7;color:${C.bg};box-shadow:0 24px 50px rgba(0,0,0,0.5);transform:rotate(-1.5deg);">
        <div style="position:absolute;left:0;right:0;top:0;height:26px;background:${C.warn};border-radius:16px 16px 0 0;"></div>
        ${Array.from({ length: 11 }, (_, k) => `<div style="position:absolute;left:40px;right:40px;top:${RULE0 + k * RS}px;height:2px;background:#D8E3EE;"></div>`).join("")}
        <div style="position:absolute;left:44px;top:${top(0)}px;font-size:40px;line-height:66px;font-weight:800;">Báo lỗi: rời nhóm vẫn bị trừ tiền</div>
        <div id="$Pstamp" style="position:absolute;right:40px;top:${top(7) + 8}px;padding:6px 18px;border:5px solid ${C.err};border-radius:12px;color:#B23A33;font-size:34px;font-weight:800;transform:rotate(-6deg);opacity:0;">Khách thật · tiền thật</div>
        ${LINES.map(([q, a, m], k) => `<div id="$Pl${k}" style="position:absolute;left:44px;right:44px;top:${top(m)}px;clip-path:inset(0 100% 0 0);">
          <div style="font-size:42px;line-height:66px;font-weight:800;color:#0E7C70;">${q}</div>
          <div style="font-size:38px;line-height:66px;font-weight:700;">${esc(a)}</div></div>`).join("")}
        <svg width="320" height="30" viewBox="0 0 320 30" style="position:absolute;left:40px;top:${RULE0 + RS * 9 - 10}px;overflow:visible;"><path id="$Pulpath" d="M4 18 C 90 8 200 24 300 12" stroke="${C.warn}" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="330" stroke-dashoffset="330"/></svg>
        <svg id="$Ppen" width="60" height="180" viewBox="0 0 60 180" style="position:absolute;left:0;top:0;overflow:visible;opacity:0;"><g transform="rotate(30 30 90)"><rect x="18" y="0" width="24" height="150" rx="6" fill="${C.teal}"/><path d="M18 150 L30 178 L42 150 Z" fill="#E9CFA9"/><path d="M27 170 L30 178 L33 170 Z" fill="${C.bg}"/></g></svg>
      </div>
      <div style="position:absolute;left:0;top:0;width:1080px;height:2020px;transform:translateY(-220px);">${inl("hands/pov-hands-keyboard.svg", "$Pph-")}</div>
    </div>`,
    tagStyle: "top:126px;",
    script: () => {
      const tl = [tAi, tHay, tNang];
      let s = `${tagAt(r2(tGhi))}
  breathe();
  hands(1, 0.05, 0.4);
  tl.to($("zoom"), { filter: "brightness(0.45) blur(4px)", duration: 0.4, ease: "power2.out" }, 0.1);
  tl.fromTo($("padw"), { opacity: 1, y: 900 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 0.1);
  tl.fromTo($("stamp"), { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.6)" }, ${r2(tKhach)});
  tl.set($("pen"), { opacity: 1 }, ${r2(tAi - 0.1)});`;
      tl.forEach((t, k) => {
        const y = top(LINES[k][2]);
        s += `
  tl.to($("l${k}"), { clipPath: "inset(0 0% 0 0)", duration: 0.7, ease: "none" }, ${r2(t - 0.05)});
  tl.fromTo($("pen"), { x: 60, y: ${y - 40} }, { x: 700, y: ${y + 30}, duration: 0.7, ease: "none" }, ${r2(t - 0.05)});`;
      });
      s += `
  tl.to($("ulpath"), { strokeDashoffset: 0, duration: 0.3, ease: "power2.inOut" }, ${r2(Math.min(tNang + 0.5, DUR[4] - 0.45))});
  tl.to($("pen"), { opacity: 0, y: "+=80", duration: 0.3, ease: "power2.in" }, ${r2(tNang + 1.05)});`;
      return s;
    } });
}

// Quân typing inset (lower third of send/wait): his face + a big typing bubble
const qInset = `<div id="$Pqav" style="position:absolute;left:0;right:0;top:1470px;display:flex;justify-content:center;align-items:center;gap:26px;opacity:0;"><svg width="210" height="210" viewBox="1690 530 340 340" style="border-radius:50%;background:#1B2E4A;border:6px solid ${C.teal};flex:none;">${person("$P", "quan9", 1860, 712, 1)}</svg><div class="$Pcard" style="position:relative;padding:22px 34px;border-radius:30px 30px 30px 8px;font-size:44px;font-weight:800;">Anh Quân đang soạn<span id="$Pqd" style="display:inline-block;width:70px;text-align:left;">…</span></div></div>`;
const qDots = (from, to) => { let o = ""; for (let t = from, k = 0; t < to; t += 0.35, k++) o += `txt($("qd"), ${r2(t)}, "${[".", "..", "..."][k % 3]}"); `; return o; };
// 6 — send: the draft card, Enter, the chat goes quiet; hands leave the keyboard; "Anh Quân đang soạn tin…"
{
  const tGui = cue(6, "gửi", 1, 0.1), tRoi = cue(6, "rời", 1, 0.3), tIt = cue(6, "ít", 1, 0.6);
  FR.push({ n: 6, id: "06-send", world: "office", overlay: qInset,
    start: { cam: 0, zoom: { s: 1, x: 540, y: 300 }, hands: 0 },
    screen: `${sbar("$P", CHAT, "16:32")}
      <div id="$Pold" style="position:absolute;inset:0;">${bubble("$P", "h1", "Anh Tú", "Xanh hết rồi!", 74, false, "opacity:0.45;")}${bubble("$P", "h2", "Anh Quân", "Mai lên thôi!", 218, false, "opacity:0.45;")}</div>
      ${reportCard("$P", "rep", "left:30px;right:30px;top:380px;transform-origin:50% 100%;")}
      ${typingRow("$P", 370)}
      ${composer("$P", "")}`,
    script: () => {
      const tEnter = r2(tGui + 0.15);
      return `${tagAt(r2(tIt))}
  breathe();
  tl.set($("rep"), { y: 10, scale: 0.94, opacity: 0.95, borderStyle: "dashed" }, 0); tl.set($("send"), { opacity: 1, boxShadow: "0 0 0 8px rgba(20,184,166,0.35)" }, 0); tl.set($("rep"), { borderStyle: "solid" }, ${tEnter}); tl.set($("send"), { boxShadow: "none" }, ${tEnter});
  tl.to($("hand-r"), { x: 200, y: 52, duration: 0.3, ease: "power2.inOut" }, 0.05);
  tl.set($("key-2-13"), { fill: "${C.warn}" }, 0.2);
  tl.to($("hand-r"), { y: 20, duration: 0.08, ease: "power2.in" }, ${tEnter});
  press("key-2-13", ${tEnter}, "${C.teal}");
  tl.to($("hand-r"), { y: 52, duration: 0.2, ease: "power2.out" }, ${r2(tEnter + 0.1)});
  tl.to($("rep"), { y: -300, scale: 1, opacity: 1, duration: 0.5, ease: "power3.out" }, ${r2(tEnter + 0.05)});
  tl.to($("old"), { y: -320, opacity: 0, duration: 0.5, ease: "power3.out" }, ${r2(tEnter + 0.05)});
  tl.set($("send"), { opacity: 0.55 }, ${tEnter});
  hands(0.45, ${r2(tEnter + 0.9)}, 1.2);
  origin(540, 640); zoom(1.12, ${r2(tRoi)}, 2.4, "sine.inOut");
  fadeIn($("typing"), ${r2(tIt + 0.3)}, 0.3);
  pulseAv(${r2(tIt + 0.4)}, ${DUR[5]});
  fadeIn($("qav"), ${r2(tIt + 0.5)}, 0.4); ${qDots(tIt + 0.5, DUR[5])}
  blinkEyes("quan9-eyes", ${r2(tIt + 1.1)});
  dots(${r2(tIt + 0.5)}, ${DUR[5]});`;
    } });
}

// 7 — wait: "đã xem", the typing indicator comes and goes, slow pushes; then "Họp nhanh 5 phút nhé."
{
  const tNhan = cue(7, "nhắn", 1, 0.6);
  FR.push({ n: 7, id: "07-wait", world: "office", overlay: qInset,
    start: { cam: 0, zoom: { s: 1.12, x: 540, y: 640 }, hands: 0.45 },
    screen: `${sbar("$P", CHAT, "16:32")}
      ${reportCard("$P", "rep", "left:30px;right:30px;top:80px;")}
      <div id="$Pseen" style="position:absolute;right:34px;top:300px;font-size:28px;font-weight:700;color:${C.muted};opacity:0;">Đã xem: anh Quân, chị Mai, anh Tú</div>
      ${typingRow("$P", 370)}
      ${bubble("$P", "q", "Anh Quân · trưởng nhóm lập trình", "<b>Họp nhanh 5 phút nhé.</b>", 360, false, "opacity:0;", `font-size:50px;padding:18px 32px;border:4px solid ${C.teal};`)}
      ${composer("$P", "")}`,
    tagStyle: "top:126px;",
    script: () => {
      const tMsg = r2(tNhan + 0.2);
      return `${tagAt(0.4)}
  tl.set($("typing"), { opacity: 1 }, 0);
  pulseAv(0, ${r2(tMsg - 0.2)});
  dots(0, 1.3);
  fadeIn($("seen"), 0.7, 0.3);
  tl.set($("typing"), { opacity: 0.25 }, 1.35); tl.set($("typing"), { opacity: 1 }, 2.0); dots(2.0, ${r2(tMsg - 0.2)});
  ${[0.5, 1.6].map((t, k) => `tl.fromTo($("clock"), { scale: 1 }, { scale: 1.25, duration: 0.15, yoyo: true, repeat: 1, ease: "sine.inOut" }, ${t}); txt($("clock"), ${r2(t + 0.1)}, "${k ? "16:34" : "16:33"}");`).join(" ")}
  zoom(1.2, 0.1, 1.6, "sine.inOut"); zoom(1.1, 1.8, 0.8, "sine.inOut");
  tl.to($("hand-l"), { y: -6, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: 2 }, 0.2);
  tl.set($("qav"), { opacity: 1 }, 0); ${qDots(0, tMsg - 0.2)}
  look("quan9-eyes", 0.3, -10, 10, 0.4); tl.to($("quan9-brows"), { y: 5, duration: 0.3 }, 0.5); blinkEyes("quan9-eyes", 1.2); look("quan9-eyes", 1.9, 6, 8, 0.4); tl.to($("quan9-head"), { rotation: -6, transformOrigin: "50% 90%", duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 1 }, 2.3); blinkEyes("quan9-eyes", 3.0);
  hide($("typing"), ${r2(tMsg - 0.1)}, 0.1); hide($("seen"), ${r2(tMsg - 0.1)}, 0.1); hide($("qav"), ${r2(tMsg - 0.1)}, 0.2);
  pop($("q"), ${tMsg}, 0.9);
  zoom(1.16, ${r2(tMsg + 0.05)}, 1.0, "sine.inOut");`;
    } });
}

// ── meeting board pieces (board inner 936×446) ──────────────────────────────
const boardTitle = `<div style="position:absolute;left:24px;top:12px;font-size:30px;font-weight:800;color:${C.bg};">Bản phát hành · 9:00 sáng mai</div>`;
const fixNote = (extra = "") => `<div id="$Pfix" class="$Pnote" style="left:660px;top:4px;width:250px;padding:8px 18px;transform:rotate(3deg);background:#FFF2C9;${extra}"><div class="t" style="font-size:32px;margin-top:0;white-space:nowrap;">Sửa: 2 ngày</div></div>`;
const cardA = (extra = "") => `<div id="$PcA" class="$Pnote" style="left:18px;top:66px;width:440px;height:210px;padding:16px 20px;${extra}"><div class="band" style="background:${C.warn};"></div><div class="t">Hoãn cả bản cập nhật</div><div class="c">→ Phần đã xong cũng phải chờ</div></div>`;
const cardB = (extra = "") => `<div id="$PcB" class="$Pnote" style="left:478px;top:66px;width:440px;height:210px;padding:16px 20px;${extra}"><div class="band" style="background:${C.err};"></div><div class="t">Cứ lên, kèm lỗi</div><div class="c">→ Người rời nhóm vẫn bị trừ tiền</div></div>`;
const cardC = (extra = "") => `<div id="$PcC" class="$Pnote" style="left:68px;top:290px;width:800px;height:150px;padding:14px 22px;border:5px solid ${C.teal};${extra}"><div class="band" style="background:${C.teal};"></div><div class="t" style="font-size:32px;white-space:nowrap;">Lên đúng giờ, tắt riêng “Chia tiền nhóm”</div><div class="c" style="color:#0E7C70;">→ Phần khác vẫn lên</div></div>`;
const roleOn = (i, text, at = 0) => `txt($("nm${i}"), ${at}, ${JSON.stringify(text)}); tl.set($("nm${i}"), { backgroundColor: "${C.teal}", color: "${C.bg}" }, ${at});`;

// 8 — weigh: the meeting table; "Sửa: 2 ngày" first, then two options, each with its price
{
  const tHai = cue(8, "hai", 1, 0.2), tHoan = cue(8, "hoãn", 1, 0.3), tCu = cue(8, "cứ", 1, 0.7), tMat = cue(8, "mất", 2, 0.85);
  FR.push({ n: 8, id: "08-weigh", world: "meeting",
    start: { zoom: { s: 1, x: 540, y: 600 } },
    board: `${boardTitle}${fixNote("opacity:0;")}${cardA("opacity:0;")}${cardB("opacity:0;")}`,
    tagStyle: "top:126px;",
    script: () => `${tagAt(r2(tCu))}
  look("quan-eyes", 0, 0, -6); look("mai2-eyes", 0, 6, -6); look("tu-eyes", 0, -6, -6);
  tl.fromTo($("fix"), { opacity: 0, x: -330, y: 170, scale: 1.2 }, { opacity: 1, x: -330, y: 170, scale: 2.1, duration: 0.4, ease: "back.out(1.6)" }, 0.1);
  tl.to($("fix"), { x: 0, y: 0, scale: 1, duration: 0.5, ease: "power2.inOut" }, ${r2(tHoan - 0.45)});
  tl.to($("quan-brows"), { y: 4, duration: 0.3 }, ${r2(tHai)});
  pop($("cA"), ${r2(tHoan)}, 0.85);
  look("quan-eyes", ${r2(tHoan)}, -10, -8); look("mai2-eyes", ${r2(tHoan)}, -4, -8); look("tu-eyes", ${r2(tHoan)}, -12, -8);
  tl.to($("quan-brows"), { y: 7, duration: 0.3, ease: "power2.out" }, ${r2(tHoan + 0.2)});
  pop($("cB"), ${r2(tCu)}, 0.85);
  look("quan-eyes", ${r2(tCu)}, 10, -8); look("mai2-eyes", ${r2(tCu)}, 12, -8); look("tu-eyes", ${r2(tCu)}, 4, -8);
  tl.to($("tu-brows"), { y: 5, duration: 0.3, ease: "power2.out" }, ${r2(tCu + 0.2)});
  tl.set($("quan-mouth"), { opacity: 0 }, ${r2(tCu)}); tl.set($("quan-flat"), { opacity: 1 }, ${r2(tCu)});
  tl.set($("tu-mouth"), { opacity: 0 }, ${r2(tMat)}); tl.set($("tu-flat"), { opacity: 1 }, ${r2(tMat)});
  tl.set($("mai2-mouth"), { opacity: 0 }, ${r2(tMat)}); tl.set($("mai2-flat"), { opacity: 1 }, ${r2(tMat)});
  tl.to($("mai2-brows"), { y: -5, duration: 0.3 }, ${r2(tMat)});
  look("quan-eyes", ${r2(tMat + 0.5)}, 0, -4, 0.5);
  tl.to($("quan-head"), { rotation: -4, transformOrigin: "50% 90%", duration: 0.6, ease: "sine.inOut" }, ${r2(tMat + 0.2)});
  origin(540, 500); zoom(1.06, ${r2(tHoan)}, ${r2(Math.max(2, DUR[7] - tHoan))}, "sine.inOut");` });
}

// 9 — tu: anh Tú turns his laptop to the table: the feature switch; third option slides in
{
  const tCong = cue(9, "công", 1, 0.45), tTat = cue(9, "tắt", 1, 0.65);
  FR.push({ n: 9, id: "09-tu", world: "meeting",
    start: { zoom: { s: 1.06, x: 540, y: 500 } },
    board: `${boardTitle}${fixNote()}${cardA()}${cardB()}${cardC("opacity:0;")}`,
    overlay: `${adminPanel("$P", "adm", "left:90px;top:330px;width:900px;opacity:0;")}`,
    script: () => `${tagAt(r2(tCong - 0.2))}
  ${roleOn(2, "Anh Tú · lập trình viên")}
  tl.to($("quan-brows"), { y: 7, duration: 0.01 }, 0);
  look("quan-eyes", 0, 12, 0); look("mai2-eyes", 0, 14, 0); look("tu-eyes", 0, -6, 4);
  ${talkJs(9, '$("tu-open")', '$("tu-mouth")')}
  tl.to($("tu-brows"), { y: -8, duration: 0.2, ease: "power2.out" }, 0.1); tl.to($("tu-brows"), { y: 0, duration: 0.3 }, ${r2(tTat + 0.4)});
  nod("tu-head", 0.3, -4);
  tl.to($("lap"), { rotation: -14, transformOrigin: "50% 100%", duration: 0.4, ease: "power2.inOut" }, ${r2(tCong - 0.7)});
  tl.fromTo($("adm"), { opacity: 0, x: 420, y: 700, scale: 0.25 }, { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.6, ease: "power3.out" }, ${r2(tCong - 0.45)});
  tl.to($("board"), { opacity: 0.35, duration: 0.3 }, ${r2(tCong - 0.4)});
  look("quan-eyes", ${r2(tCong - 0.3)}, 14, -10); look("mai2-eyes", ${r2(tCong - 0.3)}, 16, -10);
  tl.fromTo($("adm-sw"), { boxShadow: "0 0 0 0 rgba(20,184,166,0.7)" }, { boxShadow: "0 0 0 16px rgba(20,184,166,0)", duration: 0.6, repeat: 1 }, ${r2(tCong + 0.2)});
  tl.to($("adm"), { opacity: 0, x: 420, y: 700, scale: 0.25, duration: 0.4, ease: "power2.in" }, ${r2(tTat - 0.3)});
  tl.to($("lap"), { rotation: 0, duration: 0.4, ease: "power2.inOut" }, ${r2(tTat - 0.2)});
  tl.to($("board"), { opacity: 1, duration: 0.3 }, ${r2(tTat - 0.2)});
  tl.fromTo($("cC"), { opacity: 0, x: 500 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, ${r2(tTat)});
  tl.to([$("cA"), $("cB")], { opacity: 0.4, duration: 0.4 }, ${r2(tTat + 0.4)});
  tl.fromTo($("cC"), { boxShadow: "0 0 0 0 rgba(20,184,166,0.6)" }, { boxShadow: "0 0 0 18px rgba(20,184,166,0)", duration: 0.8 }, ${r2(tTat + 0.5)});
  look("quan-eyes", ${r2(tTat)}, 0, -8); look("mai2-eyes", ${r2(tTat)}, 0, -8);
  tl.to($("quan-brows"), { y: -2, duration: 0.3 }, ${r2(tTat + 0.3)});
  tl.set($("quan-flat"), { opacity: 0 }, ${r2(tTat + 0.6)}); tl.set($("quan-mouth"), { opacity: 1 }, ${r2(tTat + 0.6)});` });
}

// 10 — decide: anh Quân turns to me and speaks; third card ticked; switch → Tắt
{
  const tCam = cue(10, "cảm", 1, 0.1), tSang = cue(10, "sáng", 1, 0.4), tTam = cue(10, "tạm", 1, 0.6);
  FR.push({ n: 10, id: "10-decide", world: "meeting",
    start: { zoom: { s: 1.06, x: 540, y: 500 } },
    board: `${boardTitle}${fixNote()}${cardA("opacity:0.4;")}${cardB("opacity:0.4;")}${cardC()}
      <div id="$Ptk" style="position:absolute;left:820px;top:240px;width:130px;height:130px;opacity:0;">${inl("icons/success-tick.svg", "$P", "position:absolute;left:0;top:0;")}</div>`,
    overlay: `${adminPanel("$P", "adm", "left:90px;top:336px;width:900px;opacity:0;", true, "Máy anh Tú · Công tắc tính năng", true)}`,
    tagStyle: "top:126px;font-size:42px;",
    script: () => `${tagAt(r2(tTam + 0.6))}
  ${roleOn(1, "Anh Quân · trưởng nhóm lập trình")}
  look("quan-eyes", 0, 0, 6, 0.3); look("mai2-eyes", 0, 14, 0); look("tu-eyes", 0, -14, 0);
  tl.to($("quan-brows"), { y: -4, duration: 0.3 }, 0.1);
  ${talkJs(10, '$("quan-open")', '$("quan-mouth")')}
  nod("quan-head", ${r2(tCam + 0.3)}, 3); nod("quan-head", ${r2(tSang + 0.2)}, 3);
  origin(540, 940); zoom(1.22, 0.05, 1.3, "sine.inOut");
  zoom(1.0, ${r2(tSang - 0.2)}, 0.8, "sine.inOut");
  tl.fromTo($("tk"), { opacity: 0, scale: 0.4, rotation: -12 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.4, ease: "back.out(1.6)" }, ${r2(tSang + 0.3)});
  tl.fromTo($("adm"), { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, ${r2(tTam - 0.3)});
  tl.to($("adm-sw-k"), { x: -64, duration: 0.2, ease: "power2.inOut" }, ${r2(tTam + 0.5)});
  tl.to($("adm-sw"), { backgroundColor: "#8796A9", duration: 0.2 }, ${r2(tTam + 0.5)});
  txt($("adm-st"), ${r2(tTam + 0.55)}, "Tắt"); tl.set($("adm-st"), { color: "${C.muted}" }, ${r2(tTam + 0.55)});
  look("tu-eyes", ${r2(tTam)}, 0, -6);
  tl.set($("tu-mouth"), { opacity: 1 }, 0); tl.set($("mai2-mouth"), { opacity: 1 }, 0);` });
}

// 11 — mai: swivel back to my desk; chị Mai smiles; memory of the deleted "Ổn ạ"; the bulb lights the whole team
{
  const tThay = cue(11, "thấy", 1, 0.2), tXoa = cue(11, "xoá", 1, 0.3), tChan = cue(11, "chặn", 1, 0.55), tBat = cue(11, "bật", 1, 0.7), tCa = cue(11, "cả", 1, 0.85);
  const TEAM = [["Q", "Anh Quân", "#3B5C86"], ["T", "Anh Tú", "#0E7C70"], ["M", "Chị Mai", "#8A5A3A"], ["Mình", "Mình", C.teal]];
  FR.push({ n: 11, id: "11-mai", world: "office",
    start: { cam: 0, zoom: { s: 1, x: 540, y: 700 }, hands: 0 },
    overlay: `<div id="$Pglow" style="position:absolute;left:-300px;top:-200px;width:1680px;height:2400px;background:radial-gradient(circle at 50% 22%,rgba(242,169,59,0.42) 0%,rgba(242,169,59,0.16) 35%,rgba(242,169,59,0.05) 60%,rgba(242,169,59,0) 75%);opacity:0;"></div>
      <div id="$Pname" class="$Plbl" style="left:0;right:0;margin:0 auto;width:fit-content;top:440px;opacity:0;">Chị Mai · trưởng nhóm kiểm thử</div>
      <div id="$Pmem" class="$Pcard" style="left:0;right:0;margin:0 auto;width:fit-content;top:1480px;opacity:0;padding:18px 34px;display:flex;align-items:center;gap:22px;"><span style="font-size:30px;font-weight:700;color:${C.muted};">16:30</span><span id="$Pmemt" style="position:relative;font-size:76px;font-weight:800;">Ổn ạ<i id="$Pstrike" style="position:absolute;left:-6px;right:-6px;top:52%;height:8px;background:${C.err};transform:scaleX(0);transform-origin:0 50%;"></i></span><span style="font-size:46px;color:${C.muted};">⌫ xoá</span></div>
      <div id="$Pteam" style="position:absolute;left:0;right:0;top:1470px;display:flex;justify-content:center;gap:34px;opacity:0;">${TEAM.map(([i, n, col], k) => `<div id="$Ptm${k}" style="display:flex;flex-direction:column;align-items:center;gap:10px;opacity:0.35;"><span style="width:120px;height:120px;border-radius:50%;background:${col};border:5px solid ${C.warn};display:flex;align-items:center;justify-content:center;font-size:${i.length > 1 ? 34 : 54}px;font-weight:800;color:${C.text};">${i}</span><span style="font-size:30px;font-weight:800;">${n}</span></div>`).join("")}</div>
      <div id="$Pbulbw" style="position:absolute;left:390px;top:225px;width:300px;height:320px;opacity:0;">${inl("icons/idea-bulb.svg", "$P", "position:absolute;left:0;top:0;")}</div>`,
    tagStyle: "top:126px;",
    script: () => `${tagAt(r2(tBat))}
  hands(1, 0, 0.5); pan(1320, 0.05, 1.0);
  origin(540, 760); zoom(1.2, 1.0, 1.2, "sine.inOut");
  fadeIn($("name"), 0.95);
  look("mai-eyes", 0, 18, 0); look("mai-eyes", 1.0, 0, 4, 0.35);
  tl.to($("mai-head"), { rotation: -3, y: 8, transformOrigin: "50% 90%", duration: 0.25, ease: "sine.inOut", yoyo: true, repeat: 1 }, 1.1);
  ${talkJs(11, '$("mai-laugh")', '$("mai-smile")')}
  pop($("mem"), ${r2(tThay)}, 0.85);
  tl.to($("strike"), { scaleX: 1, duration: 0.3, ease: "power2.inOut" }, ${r2(tXoa)});
  tl.to($("mai-head"), { rotation: 4, transformOrigin: "50% 90%", duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 1 }, ${r2(tXoa + 0.1)});
  hide($("mem"), ${r2(tChan - 0.25)}, 0.3);
  tl.fromTo($("bulbw"), { opacity: 0, scale: 0.4, y: 40 }, { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "back.out(1.6)" }, ${r2(tBat)});
  tl.to($("glow"), { opacity: 1, duration: 0.8, ease: "power2.out" }, ${r2(tBat + 0.15)});
  show($("team"), ${r2(tBat + 0.2)});
  ${TEAM.map((_, k) => `tl.to($("tm${k}"), { opacity: 1, duration: 0.25, ease: "power3.out" }, ${r2(tCa + k * 0.12)});`).join(" ")}
  hide($("name"), ${r2(tBat - 0.2)}, 0.3);` });
}

// 12 — next-day: 9:00, updated; old parts tick; tap "Chia tiền nhóm" → "Sắp có"; the cup waves "bỏ kèo"
{
  const tLen = cue(12, "lên", 1, 0.3), tChia = cue(12, "chia", 1, 0.5), tBo = cue(12, "bỏ", 1, 0.8);
  const ITEMS = ["Tìm món", "Giỏ hàng", "Thanh toán", "Đơn của tôi"];
  FR.push({ n: 12, id: "12-next-day", world: "phone",
    start: { zoom: { s: 1, x: 540, y: 900 } },
    screen: `${phoneStatus("$P", "9:00")}
      <div id="$Pban" style="position:absolute;left:30px;right:30px;top:96px;border-radius:26px;background:${C.bg};color:${C.text};padding:20px 26px;font-size:32px;font-weight:700;box-shadow:0 10px 24px rgba(0,0,0,0.3);opacity:0;"><span style="color:${C.teal};font-weight:800;">Ứng dụng đặt đồ ăn</span><br>Đã cập nhật</div>
      <div style="position:absolute;left:40px;right:40px;top:290px;font-size:52px;font-weight:800;">Mở thử nhanh</div>
      ${ITEMS.map((t, k) => `<div id="$Pi${k}" class="$Pmrow" style="top:${390 + k * 124}px;opacity:0;"><span>${t}</span><span id="$Pik${k}" class="amt" style="color:#1F7A58;font-size:46px;">✓</span></div>`).join("")}
      <div id="$Pchia" style="position:absolute;left:40px;right:40px;top:${400 + 4 * 124}px;height:150px;border-radius:22px;background:#E2DACB;display:flex;align-items:center;padding:0 30px;gap:20px;opacity:0;"><span style="font-size:40px;font-weight:800;color:#6B7686;">Chia tiền nhóm</span><span id="$Psoon" style="margin-left:auto;font-size:32px;font-weight:800;color:${C.bg};background:${C.warn};padding:6px 20px;border-radius:100px;">Sắp có</span></div>
      <div id="$Pripple" style="position:absolute;left:250px;top:${400 + 4 * 124 + 5}px;width:140px;height:140px;border-radius:50%;border:8px solid ${C.teal};opacity:0;"></div>`,
    overlay: `<div id="$Pday" class="$Ppill" style="left:0;right:0;margin:0 auto;width:fit-content;top:120px;font-size:50px;padding:12px 40px;background:${C.text};color:${C.bg};">9:00 · sáng hôm sau</div>
      ${cup("$P", "cup", 24, 820, 1.25)}`,
    tagStyle: "top:126px;font-size:40px;",
    script: () => `${tagAt(2.0)}
  tl.fromTo($("phone"), { y: ${PH.ty + 40} }, { y: ${PH.ty}, duration: 0.5, ease: "power3.out" }, 0);
  tl.fromTo($("ban"), { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 0.25);
  hide($("day"), 1.75, 0.25);
  hide($("ban"), ${r2(tLen + 0.9)}, 0.3);
  ${[0, 1, 2, 3].map((k) => `fadeIn($("i${k}"), ${r2(tLen + 0.1 + k * 0.18)}, 0.3);`).join(" ")}
  fadeIn($("chia"), ${r2(tChia)}, 0.4);
  tl.fromTo($("ripple"), { opacity: 0.9, scale: 0.4 }, { opacity: 0, scale: 1.5, duration: 0.45, ease: "power2.out", immediateRender: false }, ${r2(tChia + 0.45)});
  tl.fromTo($("soon"), { scale: 1 }, { scale: 1.15, duration: 0.15, yoyo: true, repeat: 1, ease: "sine.inOut" }, ${r2(tChia + 0.5)});
  tl.set($("cup"), { opacity: 0 }, 0);
  tl.fromTo($("cup"), { opacity: 1, y: 300, rotation: 0 }, { opacity: 1, y: 0, duration: 0.45, ease: "back.out(1.6)", immediateRender: false }, ${r2(tBo - 0.2)});
  tl.to($("cup-arm"), { rotation: -30, transformOrigin: "0% 100%", duration: 0.18, yoyo: true, repeat: 7, ease: "sine.inOut" }, ${r2(tBo + 0.1)});
  tl.to($("cup"), { rotation: -6, transformOrigin: "50% 100%", duration: 0.25, yoyo: true, repeat: 5, ease: "sine.inOut" }, ${r2(tBo + 0.1)});` });
}

// 13 — confirm: days later; re-test the Lan case 5/5 → no charge; then the switch → Bật on anh Tú's computer
{
  const tThu = cue(13, "thử", 1, 0.35), tKhong = cue(13, "không", 1, 0.6), tBat = cue(13, "bật", 1, 0.85);
  FR.push({ n: 13, id: "13-confirm", world: "phone",
    start: { zoom: { s: 1, x: 540, y: 900 } },
    screen: `${phoneStatus("$P", "10:15")}${testBadge}
      ${group("$P", true)}
      <div id="$Pcnt" class="$Ppill" style="left:40px;top:100px;font-size:34px;padding:6px 22px;background:${C.ok};color:${C.bg};opacity:0;">Thử lại <span id="$Pn">1</span>/5</div>
      <div id="$Pgreen" style="position:absolute;left:40px;right:40px;top:950px;border-radius:22px;background:#DDF3EA;border:5px solid ${C.ok};padding:18px;text-align:center;font-size:44px;font-weight:800;color:#1F7A58;opacity:0;">Lan: không trừ tiền</div>`,
    overlay: `<div id="$Pday" class="$Ppill" style="left:0;right:0;margin:0 auto;width:fit-content;top:120px;font-size:50px;padding:12px 40px;background:${C.text};color:${C.bg};">Vài hôm sau · bản sửa</div>
      <div id="$Pdesk" style="position:absolute;inset:0;opacity:0;background:linear-gradient(180deg,#1A2D48 0px,#0F1E33 1100px,${C.deskEdge} 1100px,${C.deskEdge} 1120px,${C.desk} 1120px);">
        <div style="position:absolute;left:50px;top:330px;width:980px;height:640px;border-radius:30px;background:#070D17;border:3px solid rgba(245,239,228,0.16);"></div>
        <svg width="1080" height="200" viewBox="0 0 1080 200" style="position:absolute;left:0;top:960px;"><polygon points="20,10 1060,10 1080,150 0,150" fill="#16263D" stroke="#0A1424" stroke-width="4"/><rect x="420" y="40" width="240" height="70" rx="12" fill="#2C4262"/></svg>
        ${adminPanel("$P", "adm", "left:90px;top:370px;width:900px;", false)}
        <div style="position:absolute;left:110px;top:800px;font-size:34px;font-weight:700;color:${C.muted};opacity:0.8;">Phần cũ: 118/118 đạt</div>
        ${confetti("$P", "cfa", 250, 1470)}${confetti("$P", "cfb", 720, 1500)}
        ${cup("$P", "cup", 430, 1440, 1.5)}</div>`,
    tagStyle: "top:126px;font-size:40px;",
    script: () => `${tagAt(r2(tKhong + 0.3))}
  tl.fromTo($("phone"), { y: ${PH.ty + 40} }, { y: ${PH.ty}, duration: 0.5, ease: "power3.out" }, 0);
  hide($("day"), ${r2(Math.min(tKhong, Math.max(2.0, tThu - 0.1)))}, 0.3);
  txt($("amt1"), 0, "đã rời · …"); tl.set($("amt1"), { color: "${C.ink}" }, 0);
  pop($("cnt"), ${r2(tThu + 0.2)}, 0.9);
  ${[2, 3, 4, 5].map((k, i) => `txt($("n"), ${r2(tThu + 0.4 + (i + 1) * ((tKhong - tThu - 0.4) / 4))}, "${k}");`).join(" ")}
  txt($("amt1"), ${r2(tKhong)}, "đã rời · 0đ"); tl.set($("amt1"), { color: "#1F7A58" }, ${r2(tKhong)});
  pop($("green"), ${r2(tKhong)}, 0.9);
  origin(540, 1000); zoom(1.1, ${r2(tKhong)}, 1.0, "sine.inOut");
  tl.to($("zoom"), { opacity: 0, duration: 0.35, ease: "power2.in" }, ${r2(tBat - 0.7)});
  hide($("cnt"), ${r2(tBat - 0.7)}, 0.3);
  tl.to($("desk"), { opacity: 1, duration: 0.35, ease: "power3.out" }, ${r2(tBat - 0.45)});
  tl.to($("adm-sw-k"), { x: 0, duration: 0.2, ease: "power2.inOut" }, ${r2(tBat + 0.1)});
  tl.to($("adm-sw"), { backgroundColor: "${C.ok}", duration: 0.2 }, ${r2(tBat + 0.1)});
  txt($("adm-st"), ${r2(tBat + 0.15)}, "Bật"); tl.set($("adm-st"), { color: "${C.ok}" }, ${r2(tBat + 0.15)});
  pop($("cfa"), ${r2(tBat + 0.2)}, 0.5); pop($("cfb"), ${r2(tBat + 0.3)}, 0.5);
  tl.fromTo($("cup"), { y: 0 }, { y: -90, duration: 0.25, ease: "power2.out", yoyo: true, repeat: 5 }, ${r2(tBat + 0.2)});` });
}

// 14 — takeaway: three big cards top-to-bottom, curved arrows; bulb on the middle one; the team below
{
  const tTim = cue(14, "tìm", 1, 0.3), tNoi = cue(14, "nói", 1, 0.55), tNhom = cue(14, "nhóm", 1, 0.7), tQuyet = cue(14, "quyết", 1, 0.8);
  const card = (id, k, t, col, top) => `<div id="$P${id}" class="$Pcard" style="left:80px;width:920px;top:${top}px;height:236px;border-color:${col};border-width:6px;display:flex;align-items:center;gap:34px;padding:0 44px;opacity:0;"><span style="flex:none;width:116px;height:116px;border-radius:50%;background:${col};color:${C.bg};font-size:64px;font-weight:800;display:flex;align-items:center;justify-content:center;">${k}</span><span style="font-size:62px;font-weight:800;line-height:1.15;white-space:nowrap;">${t}</span></div>`;
  FR.push({ n: 14, id: "14-takeaway", world: "graphic", noTag: true,
    start: { zoom: { s: 1, x: 540, y: 700 } },
    screen: `<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,#1B2E4A 0%,${C.bg} 70%);"></div>
      <div id="$Phd" style="position:absolute;left:0;right:0;top:120px;text-align:center;font-size:54px;font-weight:800;color:${C.muted};opacity:0;">Trước ngày phát hành</div>
      ${card("k1", "1", "Tìm lỗi", C.teal, 230)}
      <div id="$Pa1" style="position:absolute;left:480px;top:466px;width:120px;height:120px;opacity:0;transform:rotate(180deg);">${inl("icons/arrow-curved.svg", "$P", "position:absolute;left:0;top:-20px;").replace(/id="(f\d\d-)arrow"/, 'id="$1arrowA"')}</div>
      ${card("k2", "2", "Nói rõ rủi ro", C.warn, 586)}
      <div id="$Pa2" style="position:absolute;left:480px;top:822px;width:120px;height:120px;opacity:0;transform:rotate(180deg);">${inl("icons/arrow-curved.svg", "$P", "position:absolute;left:0;top:-20px;").replace(/id="(f\d\d-)arrow"/, 'id="$1arrowB"')}</div>
      ${card("k3", "3", "Nhóm quyết khi đã rõ", C.ok, 942)}
      <div id="$Pbulbw" style="position:absolute;left:820px;top:500px;width:300px;height:320px;transform:scale(0.7);transform-origin:0 0;opacity:0;">${inl("icons/idea-bulb.svg", "$P", "position:absolute;left:0;top:0;")}</div>
      <svg id="$Pteam" width="1080" height="440" viewBox="0 1440 1080 440" style="position:absolute;left:0;top:1440px;opacity:0;">${person("$P", "mai2", 250, 1610, 0.62)}${person("$P", "quan", 540, 1596, 0.66)}${person("$P", "tu", 830, 1610, 0.62)}</svg>`,
    script: () => `
  fadeIn($("hd"), 0.05, 0.3);
  tl.fromTo($("k1"), { opacity: 0, x: -80 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, 0.2);
  tl.fromTo($("k1"), { boxShadow: "0 0 0 0 rgba(20,184,166,0.6)" }, { boxShadow: "0 0 0 16px rgba(20,184,166,0)", duration: 0.7 }, ${r2(tTim)});
  show($("a1"), ${r2(tNoi - 0.3)});
  tl.fromTo($("k2"), { opacity: 0, x: 80 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, ${r2(tNoi - 0.15)});
  tl.fromTo($("bulbw"), { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 0.7, duration: 0.4, ease: "back.out(1.6)" }, ${r2(tNoi + 0.2)});
  show($("a2"), ${r2(tNhom - 0.4)});
  tl.fromTo($("k3"), { opacity: 0, x: -80 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, ${r2(tNhom - 0.25)});
  tl.fromTo($("team"), { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, ${r2(tNhom)});
  ${["mai2", "quan", "tu"].map((k, i) => `nod("${k}-head", ${r2(tQuyet + 0.2 + i * 0.12)}, 3);`).join(" ")}
  zoom(1.03, ${r2(tQuyet)}, 1.6, "sine.inOut");` });
}

// 15 — question: back at 16:30, empty composer; two drawn buttons
FR.push({ n: 15, id: "15-question", world: "office",
  start: { cam: 0, zoom: { s: 1, x: 540, y: 300 }, hands: 0 },
  tagText: "Bạn chọn nút nào? Bình luận nhé!",
  tagStyle: "top:770px;font-size:46px;",
  screen: `${sbar("$P", CHAT, "16:30")}
    ${composer("$P", "")}`,
  overlay: `<div id="$Pq" style="position:absolute;left:70px;right:70px;top:320px;border-radius:34px;background:${C.navySoft};border:5px solid ${C.teal};padding:40px 40px 46px;text-align:center;opacity:0;box-shadow:0 24px 50px rgba(0,0,0,0.5);">
      <div style="font-size:60px;font-weight:800;line-height:1.2;">Nếu là bạn,<br>bạn gõ gì?</div>
      <div style="display:flex;justify-content:center;gap:34px;margin-top:40px;">
        <div id="$Pb1" style="width:360px;height:130px;border-radius:30px;background:${C.teal};color:${C.bg};font-size:56px;font-weight:800;display:flex;align-items:center;justify-content:center;">Ổn ạ</div>
        <div id="$Pb2" style="width:360px;height:130px;border-radius:30px;background:${C.warn};color:${C.bg};font-size:56px;font-weight:800;display:flex;align-items:center;justify-content:center;">Khoan đã</div></div></div>`,
  script: () => {
    const tOn = cue(15, "ổn", 1, 0.3), tKhoan = cue(15, "khoan", 1, 0.7);
    return `  breathe();
  blink($("caret"), 0, ${DUR[14]}, 0.5);
  tl.to($("zoom"), { filter: "brightness(0.55)", duration: 0.4 }, 0.15);
  pop($("q"), 0.15, 0.85);
  tl.fromTo($("b1"), { scale: 1 }, { scale: 1.08, duration: 0.2, yoyo: true, repeat: 1, ease: "sine.inOut" }, ${r2(tOn)});
  tl.fromTo($("b2"), { scale: 1 }, { scale: 1.08, duration: 0.2, yoyo: true, repeat: 1, ease: "sine.inOut" }, ${r2(tKhoan)});
${tagAt(r2(Math.min(tOn, DUR[14] - 2.2)))}`;
  } });

// ── captions ──────────────────────────────────────────────────────────────────
function captionGroups() {
  const MAX = CFG.capMax ?? 6;
  const groups = [];
  META.voices.forEach((v) => {
    const off = START[v.frame - 1] + DELAY[v.frame - 1];
    const ws = v.words.map((w) => ({ text: w.text, start: r2(off + w.start), end: r2(off + w.end) }));
    let clauses = [], cur = [];
    ws.forEach((w) => { cur.push(w); if (/[,.!?:…]["”]?$/.test(w.text)) { clauses.push(cur); cur = []; } });
    if (cur.length) clauses.push(cur);
    const merged = [];
    for (const c of clauses) {
      const prev = merged[merged.length - 1];
      if (prev && (c.length <= 2 || prev.length <= 2) && prev.length + c.length <= MAX) prev.push(...c); else merged.push([...c]);
    }
    for (const c of merged) {
      const k = Math.ceil(c.length / MAX), size = Math.ceil(c.length / k);
      const glued = (x, y) => CFG.compounds.includes(norm(x.text) + " " + norm(y.text)) || CFG.compounds.map((s) => s.replace(/ /g, "")).includes(norm(x.text) + norm(y.text));
      let i = 0;
      while (i < c.length) {
        let j = Math.min(c.length, i + size);
        if (j < c.length && glued(c[j - 1], c[j])) j = j - i > 2 ? j - 1 : j + 1;
        groups.push({ frame: v.frame, words: c.slice(i, j) }); i = j;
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
      var el = document.createElement("div"); el.className = "cap-group"; el.id = "cap-g" + gi;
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
  heart: "assets/sfx-norm/heartbeat--freesound-22440.wav",
  click: "assets/sfx-norm/tap--kenney-interface-sounds-click_001.wav",
  tick: "assets/sfx-norm/scroll-ticks--kenney-interface-sounds-tick_004.wav",
  pop: "assets/sfx-norm/soft-pop--kenney-interface-sounds-drop_002.wav",
  tap: "assets/sfx-norm/tap--freesound-332713.wav",
  err: "assets/sfx-norm/error-beep--freesound-145287.wav",
  notif: "assets/sfx-norm/notification--freesound-740423.wav",
  typing: "assets/sfx-norm/keyboard-typing--freesound-447909.wav",
  pen: "assets/sfx-norm/pen-strike--freesound-211247.wav",
  whoosh: "assets/sfx-norm/whoosh--freesound-585257.wav",
  clock: "assets/sfx-norm/clock-tick--freesound-403001.wav",
  hit: "assets/sfx-norm/tension-hit--freesound-719022.wav",
  drone: "assets/sfx-norm/tension-drone--freesound-318658.wav",
  swivel: "assets/sfx-norm/chair-swivel--freesound-125139.wav",
  chime: "assets/sfx-norm/success-chime--kenney-interface-sounds-confirmation_002.wav",
  spring: "assets/sfx-norm/comedic-spring--freesound-540790.wav",
  switch: "assets/sfx-norm/tap--kenney-interface-sounds-click_001.wav",
};
const V = CFG.vol;
function sfxPlan() {
  const S = [];
  const add = (frame, key, at, dur, vol) => S.push({ frame, key, file: SFXF[key], offset_s: r2(Math.max(0, at)), duration_s: r2(dur), volume: vol ?? V[key] });
  // 1 hook: one heartbeat on the push-in
  add(1, "heart", 0.3, 0.66);
  // 2 rewind ticks, clicks as checks go green, pop on new block
  for (let k = 0; k < 6; k++) add(2, "tick", 0.15 + k * 0.1, 0.06, V.tick ?? 0.3);
  { const tX = cue(2, "xanh", 1, 0.3), t1 = Math.max(1.4, tX + 0.2); for (let t = 0.6; t < t1; t += 0.22) add(2, "click", t, 0.1, V.clickSoft); add(2, "pop", cue(2, "mới", 1, 0.55), 0.19); }
  // 3 taps + error
  add(3, "tap", 0.5, 0.11); add(3, "tap", cue(3, "bỏ", 1, 0.45), 0.11); add(3, "tap", cue(3, "chót…", 1, 0.7) - 0.2, 0.11); add(3, "err", cue(3, "vẫn", 1, 0.8), 0.37);
  // 4 notifications, typing, slow deletes, heartbeat under
  { const tGo = cue(4, "gõ", 1, 0.1), tDel = cue(4, "xoá", 1, 0.3) - 0.1;
    add(4, "notif", 0.15, 0.32); add(4, "notif", Math.max(0.5, tGo - 0.3), 0.32, V.notif * 0.8);
    add(4, "typing", tGo, 0.45);
    for (let k = 0; k < 4; k++) add(4, "click", tDel + k * 0.3, 0.1, V.click);
    for (let k = 0; k < 4; k++) add(4, "heart", tDel + 0.9 + k * 0.75, 0.66, V.heart * 0.5); }
  // 5 pen scribbles per line
  for (const w of ["ai", "hay", "nặng"]) add(5, "pen", cue(5, w, 1, 0.6) - 0.05, 0.75);
  // 6 Enter click + whoosh, then clock ticks quietly
  { const tE = cue(6, "gửi", 1, 0.1) + 0.15; add(6, "click", tE, 0.1, V.click * 1.4); add(6, "whoosh", tE + 0.03, 0.45); add(6, "clock", cue(6, "ít", 1, 0.6) + 0.4, 2.0, V.clock * 0.6); }
  // 7 clock ticks through the wait, then ping + low hit
  { const tMsg = cue(7, "nhắn", 1, 0.6) + 0.2; add(7, "clock", 0, 2.0, V.clock); add(7, "clock", 2.0, Math.min(2.0, tMsg - 2.0), V.clock); add(7, "notif", tMsg, 0.32); add(7, "hit", tMsg + 0.02, 1.7, V.hit * 0.7); }
  // 8 swivel into the meeting, pops on cards, low drone under
  add(8, "swivel", 0, 0.56, V.swivel * 0.7);
  add(8, "pop", cue(8, "hai", 1, 0.2), 0.19, V.pop * 0.8); add(8, "pop", cue(8, "hoãn", 1, 0.3), 0.19); add(8, "pop", cue(8, "cứ", 1, 0.7), 0.19);
  add(8, "drone", 0.2, DUR[7] - 0.1, V.drone);
  // 9 whoosh as the third card slides in
  add(9, "pop", cue(9, "công", 1, 0.45) - 0.45, 0.19, V.pop * 0.8); add(9, "whoosh", cue(9, "tắt", 1, 0.65) - 0.05, 0.45);
  // 10 tick pop + switch click
  add(10, "pop", cue(10, "sáng", 1, 0.4) + 0.3, 0.19); add(10, "switch", cue(10, "tạm", 1, 0.6) + 0.5, 0.1);
  // 11 swivel, pop on the bulb
  add(11, "swivel", 0.05, 0.56); add(11, "pen", cue(11, "xoá", 1, 0.3), 0.4, V.pen * 0.6); add(11, "pop", cue(11, "bật", 1, 0.7), 0.24, V.pop * 1.2);
  // 12 chime on "Đã cập nhật", spring on "bỏ kèo"
  add(12, "chime", 0.25, 0.54); add(12, "spring", cue(12, "bỏ", 1, 0.8) - 0.05, 1.1);
  // 13 taps, chime on green, switch click
  { const tThu = cue(13, "thử", 1, 0.35), tK = cue(13, "không", 1, 0.6), tB = cue(13, "bật", 1, 0.85);
    for (let i = 0; i < 4; i++) add(13, "tap", tThu + 0.4 + (i + 1) * ((tK - tThu - 0.4) / 4) - 0.05, 0.11, V.tap * 0.7);
    add(13, "chime", tK, 0.54); add(13, "switch", tB + 0.1, 0.1); }
  // 14 soft pops per card
  add(14, "pop", cue(14, "tìm", 1, 0.3) - 0.1, 0.19, V.pop * 0.7); add(14, "pop", cue(14, "nói", 1, 0.55) - 0.1, 0.19, V.pop * 0.7); add(14, "pop", cue(14, "quyết", 1, 0.8) - 0.3, 0.19, V.pop * 0.7);
  // 15 one pop
  add(15, "pop", 0.2, 0.19);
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
  const t0 = START[x.frame - 1] + x.offset_s, t1 = t0 + x.duration_s;
  let k = tracks.findIndex((end) => end <= t0 - 0.01);
  if (k < 0) { tracks.push(0); k = tracks.length - 1; }
  tracks[k] = t1;
  return `      <audio id="sfx-${String(i).padStart(2, "0")}-${x.key}" src="${x.file}" data-start="${r2(t0)}" data-duration="${x.duration_s}" data-track-index="${11 + k}" data-volume="${r2(x.volume)}"></audio>`;
});
const frameEls = FR.map((f) => {
  const i = f.n - 1;
  return `      <div id="el-${f.id}" class="scene" data-composition-id="${f.id}" data-composition-src="compositions/frames/${f.id}.html" data-start="${START[i]}" data-duration="${DUR[i]}" data-track-index="1"></div>
      <audio id="el-${f.id}-voice" src="assets/voice/${String(f.n).padStart(2, "0")}.wav" data-start="${r2(START[i] + DELAY[i])}" data-duration="${Math.min(r2(DUR[i] - DELAY[i]), r2(voice(f.n).duration_s))}" data-track-index="10" data-volume="1"></audio>`;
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
META.bgm = { path: "assets/bgm/bed.wav", volume: 1, note: "in-house room tone (assets/audio/music/room-tone-pad--inhouse-20261120.wav); level, dips and fade baked by tools/make-bed.mjs" };
META.sfx = sfx.map(({ frame, file, offset_s, duration_s, volume }) => ({ frame, file, offset_s, duration_s, volume: r2(volume) }));
writeFileSync(join(ROOT, "audio_meta.json"), JSON.stringify(META, null, 2));
console.log(`frames: ${FR.length}, total ${TOTAL}s`);
console.log(SB.scenes.map((s, i) => `  ${String(i + 1).padStart(2, "0")} ${s.id.padEnd(10)} start ${START[i]}  dur ${DUR[i]}  voice ${voice(i + 1)?.duration_s}`).join("\n"));
console.log(`sfx: ${sfx.length} cues on ${tracks.length} tracks`);
writeFileSync(join(ROOT, "tools/timing.json"), JSON.stringify({ total: TOTAL, scenes: SB.scenes.map((s, i) => ({ id: s.id, start: START[i], duration: DUR[i], voiceStart: r2(START[i] + DELAY[i] + (voice(i + 1)?.words?.[0]?.start ?? 0)), voiceEnd: r2(START[i] + vEnd(i + 1)) })) }, null, 2));
