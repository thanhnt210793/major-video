#!/usr/bin/env node
// Generates the whole HyperFrames project for it/tester-manual-hay-auto from one script:
//   compositions/frames/NN-<id>.html (14 frames, 1:1 with storyboard scenes)
//   compositions/captions.html, index.html (frames + voice + SFX + captions), audio_meta.json sfx[]
// World: the office from it/dev-local-port-bug (assets/2d shared art). Our desk + monitor at
// cam 0, chị Mai at cam 1320. Phone scenes reuse devices/smartphone + hands/pov-hands-phone.
// Cue times come from audio_meta.json word timings (frame-relative).
//
//   node tools/gen.mjs            (run from the HyperFrames project root)

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const SB = JSON.parse(readFileSync(join(ROOT, "../../../content/it/tester-manual-hay-auto/storyboard.json"), "utf8"));
const META = JSON.parse(readFileSync(join(ROOT, "audio_meta.json"), "utf8"));
const CFG = JSON.parse(readFileSync(join(ROOT, "tools/config.json"), "utf8"));
const W = 1080, H = 1920;
const C = { bg: "#0F1E33", navySoft: "#1B2E4A", teal: "#14B8A6", text: "#F5EFE4", muted: "#B8C4D3", light: "#8796A9",
  err: "#E5534B", errText: "#FF8A80", ok: "#3FB68B", warn: "#F2A93B", desk: "#22344F", deskEdge: "#2C4262" };
const r2 = (n) => Math.round(n * 100) / 100;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// ── timing ────────────────────────────────────────────────────────────────────
const voice = (n) => META.voices.find((v) => v.frame === n);
const DUR = SB.scenes.map((s, i) => {
  const v = voice(i + 1);
  const pad = CFG.pad[s.id] ?? 0.7;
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
const vEnd = (n) => { const v = voice(n); return v?.words?.length ? v.words[v.words.length - 1].end : DUR[n - 1] - 0.6; };

// ── shared art (assets/2d, inlined with a per-frame id prefix) ────────────────
const art = (f) => readFileSync(join(ROOT, "assets/2d", f), "utf8").replace(/<!--[\s\S]*?-->/g, "").trim();
function inl(f, P, style = "position:absolute;left:0;top:0;") {
  let s = art(f).replace(/\sid="([^"]+)"/g, (_, id) => ` id="${P}${id}"`).replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${P}${id})`);
  return s.replace("<svg ", `<svg style="${style}" `);
}
// chị Mai for this video: sleeves a shade darker than the top so the arms read; ids on her left arm/hand
// (our left) so it can swap to a pointing pose.
const SLEEVE = "#D3C8B4", SLEEVE_D = "#A89C86", MAI_SKIN = "#D9A07A", MAI_SKIN_D = "#BF845F";
function maiSvg(P) {
  let s = inl("characters/coworker-mai.svg", P, "position:absolute;left:1220px;top:0;");
  s = s.replace('<path d="M1712 1000', `<path id="${P}mai-arm-l" d="M1712 1000`).replace('<ellipse cx="1812" cy="1160"', `<ellipse id="${P}mai-hand-l" cx="1812" cy="1160"`);
  s = s.replaceAll('stroke="#F5EFE4" stroke-width="54"', `stroke="${SLEEVE}" stroke-width="54"`);
  // pointing pose (hidden): arm reaches toward the printed checklist on the desk, index finger out
  const point = `<g id="${P}mai-point" opacity="0">
    <path d="M1712 1000 C 1680 1080 1640 1160 1610 1240" stroke="${SLEEVE_D}" stroke-width="60" fill="none" stroke-linecap="round"/>
    <path d="M1712 1000 C 1680 1080 1640 1160 1610 1240" stroke="${SLEEVE}" stroke-width="52" fill="none" stroke-linecap="round"/>
    <path d="M1598 1278 L1578 1350" stroke="${MAI_SKIN_D}" stroke-width="26" stroke-linecap="round"/><path d="M1598 1278 L1578 1350" stroke="${MAI_SKIN}" stroke-width="20" stroke-linecap="round"/>
    <ellipse cx="1606" cy="1262" rx="36" ry="30" fill="${MAI_SKIN}" stroke="${MAI_SKIN_D}" stroke-width="3"/></g>`;
  return s.replace("</svg>", point + "</svg>");
}
// printed 50-step checklist on chị Mai's desk, in front of her (world coords, visible at cam 1320)
const PAPER_ROWS = ["Đăng nhập", "Tìm sản phẩm", "Thêm vào giỏ", "Kiểm tra giá", "Thanh toán"];
const maiPaper = (P) => `<div id="${P}paper" style="position:absolute;left:1420px;top:1380px;width:520px;height:520px;padding:22px 28px;border-radius:10px;background:${C.text};color:${C.bg};transform:rotate(-3deg);box-shadow:0 14px 30px rgba(0,0,0,0.4);">
  <div style="font-size:34px;font-weight:800;margin-bottom:10px;">50 bước · lần 100</div>
  ${PAPER_ROWS.map((t, k) => `<div id="${P}pr${k}" style="height:56px;margin:8px 0;border-radius:10px;display:flex;align-items:center;gap:14px;padding-left:12px;font-size:32px;font-weight:700;background:rgba(15,30,51,0.06);"><span style="width:30px;height:30px;border-radius:6px;border:3px solid ${C.light};"></span>${t}</div>`).join("")}
  <div id="${P}prl" style="position:absolute;right:-20px;top:-30px;font-size:32px;font-weight:800;background:${C.teal};color:${C.bg};padding:8px 20px;border-radius:100px;transform:rotate(4deg);opacity:0;">lặp lại → máy chạy</div>
</div>`;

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
.${P}hdr b{font-size:30px;font-weight:800;color:${C.text};}
.${P}count{font-size:36px;font-weight:800;color:${C.bg};background:${C.teal};padding:4px 22px;border-radius:100px;white-space:nowrap;}
.${P}list{position:absolute;overflow:hidden;border-radius:14px;background:rgba(7,13,23,0.35);}
.${P}inner{position:absolute;left:0;right:0;top:0;}
.${P}row{position:absolute;left:0;right:0;display:flex;align-items:center;gap:18px;padding:0 18px;border-bottom:2px solid rgba(245,239,228,0.06);color:${C.text};font-weight:600;white-space:nowrap;}
.${P}row .n{color:${C.light};font-weight:700;min-width:1.9em;text-align:right;}
.${P}row.hl{background:rgba(20,184,166,0.16);}
.${P}row.fail{background:rgba(229,83,75,0.16);color:${C.errText};}
.${P}row.fail .n{color:${C.errText};}
.${P}box{flex:none;border-radius:8px;border:3px solid ${C.light};position:relative;}
.${P}box::after{content:"";position:absolute;left:24%;top:6%;width:30%;height:58%;border:solid ${C.bg};border-width:0 0.2em 0.2em 0;transform:rotate(45deg);opacity:0;}
.${P}box.ok{background:${C.ok};border-color:${C.ok};}
.${P}box.ok::after{opacity:1;}
.${P}box.fail{background:${C.err};border-color:${C.err};border-radius:50%;}
.${P}box.fail::before{content:"✕";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:${C.text};font-weight:800;font-size:0.8em;}
.${P}tag{position:absolute;left:60px;right:60px;top:126px;margin:0 auto;width:fit-content;max-width:960px;text-align:center;font-size:44px;line-height:1.22;font-weight:800;padding:14px 34px;border-radius:30px;background:${C.navySoft};border:3px solid ${C.teal};color:${C.text};box-shadow:0 10px 30px rgba(0,0,0,0.35);}
.${P}badge{position:absolute;font-size:52px;font-weight:800;color:${C.bg};background:${C.warn};padding:14px 34px;border-radius:100px;white-space:nowrap;box-shadow:0 10px 26px rgba(0,0,0,0.45);}
.${P}panel{position:absolute;border-radius:16px;background:#F5EFE4;color:${C.bg};overflow:hidden;}
.${P}pbar{height:44px;background:#E2DACB;display:flex;align-items:center;gap:8px;padding:0 14px;font-size:20px;font-weight:700;color:#4A5568;}
.${P}pdot{width:12px;height:12px;border-radius:50%;background:#B8C4D3;display:inline-block;}
.${P}page{position:absolute;left:0;right:0;top:44px;bottom:0;padding:22px 26px;opacity:0;}
.${P}page h3{font-size:36px;font-weight:800;margin-bottom:18px;}
.${P}fld{height:58px;border-radius:10px;border:2px solid #B8C4D3;background:#fff;margin-bottom:14px;font-size:26px;font-weight:600;display:flex;align-items:center;padding:0 16px;color:#4A5568;}
.${P}btn{height:70px;border-radius:14px;background:${C.teal};color:${C.bg};font-size:32px;font-weight:800;display:flex;align-items:center;justify-content:center;}
.${P}price{font-size:56px;font-weight:800;color:${C.bg};}
.${P}code{position:absolute;border-radius:14px;background:#0A1322;border:2px solid rgba(245,239,228,0.1);overflow:hidden;}
.${P}cl{position:absolute;left:0;right:0;height:38px;line-height:38px;font-family:"JetBrains Mono";font-size:21px;white-space:pre;color:#D8DEE8;padding-left:56px;}
.${P}cl .ln{position:absolute;left:10px;width:30px;text-align:right;color:#5A6B82;}
.${P}cl .k{color:#C792EA;} .${P}cl .s{color:#C3E88D;} .${P}cl .f{color:#82AAFF;}
.${P}clhl{position:absolute;left:4px;right:4px;height:38px;border-radius:6px;background:rgba(242,169,59,0.28);border:2px solid ${C.warn};opacity:0;}
.${P}card{position:absolute;border-radius:20px;background:${C.navySoft};border:3px solid ${C.teal};padding:18px 24px;}
.${P}cur{position:absolute;left:0;top:0;width:44px;height:58px;}
.${P}cal{position:absolute;width:190px;border-radius:16px;overflow:hidden;background:${C.text};color:${C.bg};text-align:center;box-shadow:0 10px 24px rgba(0,0,0,0.4);}
.${P}cal .top{background:${C.err};color:${C.text};font-size:22px;font-weight:800;padding:6px 0;}
.${P}cal .day{font-size:28px;font-weight:700;padding-top:6px;}
.${P}cal .num{font-size:72px;font-weight:800;line-height:1;padding-bottom:12px;}
.${P}res{position:absolute;border-radius:14px;padding:12px 20px;font-size:28px;font-weight:700;}
`;

// ── components ────────────────────────────────────────────────────────────────
const STEP_NAMES = ["Đăng nhập", "Tìm sản phẩm", "Mở sản phẩm", "Chọn cỡ, màu", "Thêm vào giỏ", "Mở giỏ hàng", "Kiểm tra giá", "Nhập địa chỉ", "Thanh toán", "Đăng xuất"];
const stepName = (n) => (n === 51 ? "Bấm Đặt hàng 2 lần → chỉ 1 đơn" : STEP_NAMES[(n - 1) % 10]);

// list of rows n = from..to; geometry {x,y,w,h,rowH,fs}; state(n) → "" | "ok" | "fail"; hl(n) → bool
function rows(P, id, g, from, to, state = () => "", hl = () => false, label = stepName) {
  const box = Math.round(g.fs * 1.15);
  let html = "";
  for (let n = from; n <= to; n++) {
    const st = state(n);
    html += `<div id="${P}${id}-r${n}" class="$Prow${st === "fail" ? " fail" : ""}${hl(n) ? " hl" : ""}" style="top:${(n - from) * g.rowH}px;height:${g.rowH}px;font-size:${g.fs}px;"><span id="${P}${id}-b${n}" class="$Pbox${st ? " " + st : ""}" style="width:${box}px;height:${box}px;font-size:${g.fs}px;"></span><span class="n">${n}.</span><span id="${P}${id}-t${n}">${esc(label(n))}</span></div>`;
  }
  return `<div id="${P}${id}" class="${P}list" style="left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px;"><div id="${P}${id}-in" class="${P}inner">${html}</div></div>`;
}

// mini shop browser with stacked pages (ids pg-<name>)
function shop(P, id, g, scale = 1, pages = ["login", "search", "cart", "price", "pay"], price = "120.000đ") {
  const PG = {
    login: `<h3>Đăng nhập</h3><div class="${P}fld">khach-thu</div><div class="${P}fld">••••••••</div><div class="${P}btn">Đăng nhập</div>`,
    search: `<h3>Tìm: áo thun</h3><div style="display:flex;gap:16px;align-items:center;margin-bottom:18px;"><div style="width:120px;height:120px;border-radius:14px;background:${C.teal};opacity:0.5;"></div><div style="font-size:28px;font-weight:700;">Áo thun trơn<br><span style="color:#4A5568;font-size:24px;">Cỡ M · màu xanh</span></div></div><div class="${P}btn">Thêm vào giỏ</div>`,
    cart: `<h3>Giỏ hàng (1)</h3><div class="${P}fld">Áo thun trơn × 1</div><div class="${P}fld">Giao tới: Hà Nội</div><div class="${P}btn">Mở giỏ hàng</div>`,
    price: `<h3>Kiểm tra giá</h3><div style="font-size:26px;font-weight:600;color:#4A5568;">Tổng tiền</div><div id="${P}${id}-price" class="${P}price">${price}</div><div class="${P}btn" style="margin-top:20px;">Tiếp tục</div>`,
    pay: `<h3>Thanh toán</h3><div class="${P}fld">Áo thun trơn × 1</div><div class="${P}btn">Thanh toán</div>`,
    order: `<h3>Xác nhận đơn</h3><div class="${P}fld">Áo thun trơn × 1</div><div id="${P}${id}-obtn" class="${P}btn">Đặt hàng</div>`,
    done: `<h3>Đơn hàng đã tạo</h3><div style="display:flex;align-items:center;gap:18px;"><svg width="90" height="90" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="${C.ok}"/><path d="M6.5 12.5l3.5 3.5 7.5-8" stroke="${C.bg}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><div style="font-size:30px;font-weight:700;">Đơn #1042<br><span style="color:#4A5568;font-size:24px;">Ứng dụng chạy đúng</span></div></div>`,
    auto: `<h3 id="${P}${id}-atitle">Đăng nhập</h3><div class="${P}fld" id="${P}${id}-af">khach-thu</div><div class="${P}fld">••••••••</div><div class="${P}btn" id="${P}${id}-ab">Đăng nhập</div>`,
  };
  const body = pages.map((p) => `<div id="${P}${id}-pg-${p}" class="${P}page">${PG[p]}</div>`).join("");
  return `<div id="${P}${id}" class="${P}panel" style="left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px;transform:scale(${scale});transform-origin:0 0;"><div class="${P}pbar"><span class="${P}pdot"></span><span class="${P}pdot"></span><span class="${P}pdot"></span><span style="margin-left:8px;">${g.title ?? "Trang thử · Cửa hàng"}</span></div>${body}</div>`;
}

const CODE = [
  `<span class="k">test</span>(<span class="s">'mua hàng'</span>, <span class="k">async</span> ({ page }) => {`,
  `  <span class="k">await</span> page.<span class="f">goto</span>(<span class="s">'/dang-nhap'</span>);`,
  `  <span class="k">await</span> page.<span class="f">fill</span>(<span class="s">'#ten'</span>, <span class="s">'khach-thu'</span>);`,
  `  <span class="k">await</span> page.<span class="f">click</span>(<span class="s">'text=Đăng nhập'</span>);`,
  `  <span class="k">await</span> page.<span class="f">click</span>(<span class="s">'text=Thêm vào giỏ'</span>);`,
  `  <span class="k">await</span> <span class="f">expect</span>(gia).<span class="f">toHaveText</span>(<span class="s">'120.000đ'</span>);`,
  `  <span class="k">await</span> page.<span class="f">click</span>(<span class="s">'text=<span id="$PTXT">Thanh toán</span>'</span>);`,
  `});`,
];
function code(P, g, upto = CODE.length) {
  const lines = CODE.slice(0, upto).map((l, i) => `<div id="${P}cl-${i}" class="${P}cl" style="top:${14 + i * 40}px;"><span class="ln">${i + 1}</span>${l.replaceAll("$P", P)}</div>`).join("");
  return `<div id="${P}code" class="${P}code" style="left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px;"><div id="${P}clhl" class="${P}clhl" style="top:${14 + 6 * 40}px;"></div>${lines}</div>`;
}

const cursor = (P, x, y) => `<svg id="${P}cur" class="${P}cur" viewBox="0 0 20 26" style="transform:translate(${x}px,${y}px);"><path d="M1 1 L1 20 L6 15.5 L9.6 24 L13 22.6 L9.5 14.4 L16 14.4 Z" fill="${C.text}" stroke="${C.bg}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const calendar = (P, x, y, day) => `<div id="${P}cal" class="${P}cal" style="left:${x}px;top:${y}px;"><div class="top">LỊCH</div><div class="day">Ngày</div><div id="${P}calnum" class="num">${day}</div></div>`;
const tag = (P, text, extra = "", brk = false) => `<div id="${P}tag" class="${P}tag" style="opacity:0;${extra}">${brk ? esc(text).replace("? ", "?<br>") : esc(text)}</div>`;
const sbar = (P, left, right) => `<div class="${P}sbar"><span id="${P}sbl">${left}</span><span id="${P}clock">${right}</span></div>`;

// ── frame shell ───────────────────────────────────────────────────────────────
// world: "office" (pan/zoom world with monitor, Mai, hands) | "phone" | "graphic"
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
      ${maiSvg(P)}
      ${maiPaper(P)}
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
    ${sub(HANDS_BACK)}
    <div id="${P}phone" style="position:absolute;left:0;top:0;width:${W}px;height:${H}px;">
      ${inl("devices/smartphone.svg", P)}
      <div id="${P}pscr" style="position:absolute;left:196px;top:176px;width:688px;height:1388px;border-radius:74px;overflow:hidden;background:#F5EFE4;color:${C.bg};">${sub(f.screen)}</div>
    </div>
    ${sub(HANDS_FRONT)}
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
  <div id="${P}ov" class="${P}fg clip" data-layout-allow-overlap data-start="0" data-duration="${D}" data-track-index="3"><div id="${P}alarm" style="position:absolute;inset:0;box-shadow:inset 0 0 90px 30px rgba(229,83,75,0.75);opacity:0;"></div>${tag(P, s.onScreenText, (f.tagStyle ?? "") + (f.tagVisible ? "opacity:1;" : ""), f.tagBreak)}${sub(f.overlay)}</div>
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
  // camera state at frame start
  gsap.set($("zoom"), { scale: ${st.zoom.s}, transformOrigin: "${st.zoom.x}px ${st.zoom.y}px" });
  if (has("pan")) { gsap.set($("pan"), { x: ${-st.cam} }); gsap.set($("wall"), { x: ${r2(st.cam * 0.45)} }); }
  if (has("phone")) gsap.set($("phone"), { x: ${PH.tx}, y: ${PH.ty}, scale: ${PH.s}, transformOrigin: "0 0" });
  if (has("fg") && ${f.world === "office"}) gsap.set($("fg"), { y: ${st.hands * 900} });
  // helpers (channel motion language: assets/style.json motion)
  const pan = (to, at, dur = 1.2) => {
    tl.to($("pan"), { x: -to, duration: dur, ease: "sine.inOut" }, at);
    tl.to($("wall"), { x: to * (1 - PAR), duration: dur, ease: "sine.inOut" }, at);
    tl.to($("zoom"), { filter: "blur(6px)", duration: dur * 0.45, ease: "power1.in" }, at);
    tl.to($("zoom"), { filter: "blur(0px)", duration: dur * 0.55, ease: "power1.out" }, at + dur * 0.45);
  };
  const hands = (to, at, dur = 0.6) => tl.to($("fg"), { y: to * 900, duration: dur, ease: to ? "power2.in" : "power3.out" }, at);
  const zoom = (sc, at, dur = 1.2, ease = "sine.inOut") => tl.to($("zoom"), { scale: sc, duration: dur, ease }, at);
  const typing = (at, dur) => { for (let k = 0, t = at; t < at + dur; k++, t += 0.12) { const h = $(k % 2 ? "hand-l" : "hand-r"); if (h) { tl.to(h, { y: -8, duration: 0.05 }, t); tl.to(h, { y: 0, duration: 0.06 }, t + 0.06); } const key = $("key-" + (1 + (k * 3) % 3) + "-" + ((k * 5 + 3) % 14)); if (key) { tl.to(key, { fill: "${C.teal}", duration: 0.03 }, t); tl.to(key, { fill: "#2E4566", duration: 0.08 }, t + 0.08); } } };
  const breathe = () => { if (has("hand-l")) { tl.to($("hand-l"), { y: -3, duration: 1.5, ease: "sine.inOut", yoyo: true, repeat: Math.max(1, Math.floor(D / 1.5) - 1) }, 0); } };
  const pop = (el, at, from = 0.7) => tl.fromTo(el, { opacity: 0, scale: from }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.6)" }, at);
  const fadeIn = (el, at, dur = 0.4) => tl.fromTo(el, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: dur, ease: "power3.out" }, at);
  const show = (el, at) => tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power3.out" }, at);
  const hide = (el, at, dur = 0.2) => tl.to(el, { opacity: 0, duration: dur, ease: "power2.in" }, at);
  const txt = (el, at, t) => tl.set(el, { textContent: t }, at);
  const cls = (el, at, c) => tl.set(el, { className: c }, at);
  const page = (id, name, at) => { document.querySelectorAll('[id^="' + P + id + '-pg-"]').forEach((p) => tl.set(p, { opacity: p.id === P + id + "-pg-" + name ? 1 : 0 }, at)); };
  const curTo = (x, y, at, dur = 0.4) => tl.to($("cur"), { x, y, duration: dur, ease: "power2.inOut" }, at);
  const click = (at) => { tl.to($("cur"), { scale: 0.85, duration: 0.06, transformOrigin: "0 0" }, at); tl.to($("cur"), { scale: 1, duration: 0.1 }, at + 0.06); };
  const scrollList = (id, px, at, dur = 0.3) => tl.to($(id + "-in"), { y: -px, duration: dur, ease: "power2.out" }, at);
${sub(f.script(P, n, D))}
  tl.to({}, { duration: D }, 0);
  window.__timelines["${f.id}"] = tl;
})();
</script>
</template>
`;
}

// phone placement (scaled smartphone layer)
const PH = { s: 0.68, tx: 30, ty: 250 };

// ── frames ────────────────────────────────────────────────────────────────────
const FR = [];
const tagAt = (t) => `  tl.fromTo($("tag"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, ${r2(t)});`;
const tagNow = `  tl.set($("tag"), { opacity: 1 }, 0);`;

// list geometry used on the monitor
const L1 = { x: 26, y: 140, w: 892, h: 566, rowH: 80, fs: 36 };
const L2 = { x: 22, y: 140, w: 480, h: 566, rowH: 70, fs: 30 };
const SH2 = { x: 520, y: 140, w: 404, h: 566 };

// 1 — hook
FR.push({ n: 1, id: "01-hook", world: "office", tagVisible: true,
  start: { cam: 0, zoom: { s: 1, x: 790, y: 470 }, hands: 0 },
  screen: `${sbar("$P", "Bộ kiểm thử · Ứng dụng bán hàng", "Thứ Hai 8:30")}
    <div class="$Phdr"><b>Kiểm tra trước khi phát hành</b><span id="$Pcount" class="$Pcount">Bước 1/50</span></div>
    ${rows("$P", "ck", L1, 1, 7, () => "", (n) => n === 1)}
    <div id="$Pbadge" class="$Pbadge" style="right:30px;top:180px;display:flex;align-items:center;gap:14px;">Lần thứ<span style="display:inline-block;position:relative;height:1.2em;width:2.1em;overflow:hidden;"><span id="$Proll" style="position:absolute;left:0;top:0;line-height:1.2em;text-align:left;">99<br>100</span></span></div>
    <div id="$Pglow" style="position:absolute;right:20px;top:170px;width:380px;height:110px;border-radius:100px;box-shadow:0 0 60px 20px rgba(242,169,59,0.65);opacity:0;"></div>
    ${cursor("$P", 640, 470)}`,
  script: () => `${tagNow}
  breathe();
  tl.to($("roll"), { y: -62.4, duration: 0.3, ease: "power2.inOut" }, 0.35);
  zoom(1.18, 0.3, 0.8, "sine.inOut");
  tl.fromTo($("glow"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power2.out" }, 0.5);
  tl.to($("glow"), { opacity: 0.35, duration: 0.6, ease: "power2.inOut" }, 0.7);
  tl.fromTo($("badge"), { filter: "brightness(1)" }, { filter: "brightness(1.25)", duration: 0.2, yoyo: true, repeat: 1 }, 0.5);
  click(0.5);
  tl.to($("cur"), { opacity: 0.0, duration: 0.01 }, 0);
  tl.to($("cur"), { opacity: 1, duration: 0.01 }, 0.25);` });

// 2 — routine: cursor ticks steps; counter 4/50 → 12/50
{
  const t0 = 0.4, ticks = [4, 5, 6, 7, 8, 9, 10, 11, 12];
  const dt = (cue(2, "từng", 1, 0.7) + 0.8 - t0) / ticks.length;
  FR.push({ n: 2, id: "02-routine", world: "office",
    start: { cam: 0, zoom: { s: 1.18, x: 790, y: 470 }, hands: 0 },
    screen: `${sbar("$P", "Bộ kiểm thử · Ứng dụng bán hàng", "Thứ Hai 8:31")}
      <div class="$Phdr"><b>Kiểm tra trước khi phát hành</b><span id="$Pcount" class="$Pcount">Bước 4/50</span></div>
      ${rows("$P", "ck", L2, 1, 20, (n) => (n < 4 ? "ok" : ""), (n) => n === 4)}
      ${shop("$P", "sh", SH2, 1, ["login", "search", "cart", "price", "pay"])}
      ${cursor("$P", 700, 520)}`,
    script: () => {
      const pg = ["search", "cart", "price", "cart", "pay", "login", "login", "search", "search"];
      let s = `${tagAt(cue(2, "trước", 1, 0.3))}
  breathe();
  zoom(1, 0, 0.8, "sine.inOut");
  page("sh", "search", 0);
  scrollList("ck", 1 * ${L2.rowH}, 0, 0.01);`;
      ticks.forEach((n, k) => {
        const t = r2(t0 + k * dt);
        const rowY = L2.y + (n - 1) * L2.rowH - Math.max(0, n - 3) * L2.rowH + L2.rowH / 2;
        s += `
  curTo(${SH2.x + 200}, ${SH2.y + 470}, ${r2(t - 0.05)}, ${r2(dt * 0.35)}); click(${r2(t + dt * 0.3)}); page("sh", "${pg[k]}", ${r2(t + dt * 0.35)});
  curTo(${L2.x + 30}, ${rowY - 8}, ${r2(t + dt * 0.4)}, ${r2(dt * 0.35)}); click(${r2(t + dt * 0.78)});
  cls($("ck-b${n}"), ${r2(t + dt * 0.8)}, "$Pbox ok"); cls($("ck-r${n}"), ${r2(t + dt * 0.8)}, "$Prow");
  ${n < 12 ? `cls($("ck-r${n + 1}"), ${r2(t + dt * 0.8)}, "$Prow hl");` : ""}
  txt($("count"), ${r2(t + dt * 0.8)}, "Bước ${Math.min(12, n + 1)}/50");
  scrollList("ck", ${Math.max(0, n - 2) * L2.rowH}, ${r2(t + dt * 0.82)}, 0.15);`;
      });
      return s;
    } });
}

// 3 — slip: step 37, price flashes, ticked by habit, freeze
{
  const tTick = cue(3, "đánh", 1, 0.35);
  const tFreeze = cue(3, "khựng", 1, 0.55);
  FR.push({ n: 3, id: "03-slip", world: "office",
    start: { cam: 0, zoom: { s: 1, x: 600, y: 600 }, hands: 0 },
    screen: `${sbar("$P", "Bộ kiểm thử · Ứng dụng bán hàng", "Thứ Hai 9:40")}
      <div class="$Phdr"><b>Kiểm tra trước khi phát hành</b><span id="$Pcount" class="$Pcount">Bước 37/50</span></div>
      ${rows("$P", "ck", L2, 31, 44, (n) => (n < 37 ? "ok" : ""), (n) => n === 37)}
      ${shop("$P", "sh", SH2, 1, ["price", "pay"], "210.000đ")}
      <div id="$Pring37" style="position:absolute;left:${L2.x - 4}px;top:${L2.y + 2 * L2.rowH - 4}px;width:${L2.w + 8}px;height:${L2.rowH + 8}px;border-radius:10px;border:5px solid ${C.warn};opacity:0;"></div>
      <div id="$Ppring" style="position:absolute;left:${SH2.x + 14}px;top:${SH2.y + 150}px;width:300px;height:84px;border-radius:12px;border:5px dashed ${C.warn};opacity:0;"></div>
      ${cursor("$P", 700, 600)}`,
    script: () => `${tagAt(tTick)}
  scrollList("ck", ${4 * L2.rowH}, 0, 0.01);
  page("sh", "price", 0);
  tl.fromTo($("sh-price"), { color: "${C.bg}" }, { color: "${C.bg}", duration: 0.01 }, 0);
  curTo(${L2.x + 30}, ${L2.y + 2 * L2.rowH + L2.rowH / 2 - 8}, ${r2(Math.max(0.2, tTick - 0.5))}, 0.35);
  click(${r2(tTick)});
  cls($("ck-b37"), ${r2(tTick + 0.04)}, "$Pbox ok");
  tl.set($("zoom"), { transformOrigin: "540px 400px" }, 0);
  zoom(1.15, ${r2(tFreeze)}, 1.6, "sine.inOut");
  show($("ring37"), ${r2(tFreeze)});
  show($("pring"), ${r2(tFreeze + 0.35)});
  tl.to($("fg"), { y: 30, duration: 0.5, ease: "power2.out" }, ${r2(tFreeze)});
  ${[0, 1, 2, 3, 4, 5].map((k) => `tl.set($("cur"), { opacity: ${k % 2 ? 1 : 0.15} }, ${r2(tFreeze + 0.5 + k * 0.45)});`).join("\n  ")}` });
}

// 4 — suggest: swivel to chị Mai; repeated steps light up teal
{
  const tL = cue(4, "lặp", 1, 0.15);
  FR.push({ n: 4, id: "04-suggest", world: "office",
    start: { cam: 0, zoom: { s: 1, x: 540, y: 1100 }, hands: 0 },
    screen: `${sbar("$P", "Bộ kiểm thử · Ứng dụng bán hàng", "Thứ Hai 9:41")}
      <div class="$Phdr"><b>Kiểm tra trước khi phát hành</b><span class="$Pcount">Bước 37/50</span></div>
      ${rows("$P", "ck", L1, 33, 40, (n) => (n < 38 ? "ok" : ""), (n) => n === 37)}`,
    overlay: `<div id="$Pname" class="$Pcard" style="left:0;right:0;margin:0 auto;width:fit-content;top:360px;font-size:34px;font-weight:800;padding:10px 26px;opacity:0;">Chị Mai · trưởng nhóm kiểm thử</div>`,
    tagStyle: "font-size:40px;max-width:900px;",
    script: () => `${tagAt(Math.max(1.0, cue(4, "viết", 1, 0.3)))}
  hands(1, 0, 0.5); pan(1320, 0.05, 1.0);
  zoom(1.1, 0.9, 1.6, "sine.inOut");
  tl.set($("mai-eyes"), { x: 24 }, 0); tl.to($("mai-eyes"), { x: 0, duration: 0.35, ease: "power2.out" }, 1.0);
  fadeIn($("name"), 0.9);
  tl.to($("mai-head"), { rotation: -3, y: 8, svgOrigin: "1860 820", duration: 0.2, ease: "sine.inOut", yoyo: true, repeat: 1 }, 1.2);
  tl.set([$("mai-arm-l"), $("mai-hand-l")], { opacity: 0 }, ${r2(Math.max(1.0, tL - 0.25))}); tl.fromTo($("mai-point"), { opacity: 0, rotation: -8, svgOrigin: "1712 1000" }, { opacity: 1, rotation: 0, duration: 0.4, ease: "power3.out" }, ${r2(Math.max(1.0, tL - 0.25))});
  ${PAPER_ROWS.map((_, k) => `tl.to($("pr${k}"), { backgroundColor: "rgba(20,184,166,0.55)", duration: 0.2, ease: "power3.out" }, ${r2(tL + 0.1 + k * 0.06)});`).join("\n  ")}
  pop($("prl"), ${r2(cue(4, "máy", 1, 0.45))}, 0.8);
  tl.to($("mai-head"), { rotation: -2, y: 6, svgOrigin: "1860 820", duration: 0.2, ease: "sine.inOut", yoyo: true, repeat: 1 }, ${r2(cue(4, "mắt", 1, 0.7))});
  hide($("name"), ${r2(cue(4, "mắt", 1, 0.7))}, 0.3);` });
}

// 5 — learn: calendar Ngày 1 → 14, code typed, orange run → fix → green
{
  const tRun = cue(5, "chạy", 1, 0.6), tFix = cue(5, "sửa", 1, 0.75), tRe = cue(5, "chạy", 2, 0.9);
  FR.push({ n: 5, id: "05-learn", world: "office", css: `.$Pcl{font-size:26px;}`,
    start: { cam: 0, zoom: { s: 1, x: 540, y: 620 }, hands: 0 },
    screen: `${sbar("$P", "kiem-thu-mua-hang.js", "")}
      ${code("$P", { x: 18, y: 66, w: 908, h: 350 })}
      <div id="$Pres" class="$Pres" style="left:18px;top:432px;font-size:32px;width:908px;border:3px solid ${C.warn};background:rgba(242,169,59,0.14);color:${C.warn};opacity:0;">▲ Chạy thử: dừng ở dòng 4</div>
      <div id="$Pres2" class="$Pres" style="left:18px;top:530px;font-size:32px;width:908px;border:3px solid ${C.ok};background:rgba(63,182,139,0.14);color:${C.ok};opacity:0;">✓ Chạy lại: qua dòng 4</div>`,
    worldExtra: calendar("$P", 820, 1000, "1"),
    script: () => {
      let s = `${tagAt(0.5)}
  ${CODE.map((_, i) => `show($("cl-${i}"), ${r2(0.3 + i * 0.2)});`).join("\n  ")}
  typing(0.3, 1.8);`;
      const days = ["3", "6", "9", "12", "14"];
      const t0 = 1.2, t1 = vEnd(5) + 0.2;
      days.forEach((d, k) => { const t = r2(t0 + ((t1 - t0) * (k + 1)) / days.length); s += `\n  tl.fromTo($("cal"), { rotationX: 0 }, { rotationX: -80, duration: 0.12, ease: "power2.in", transformOrigin: "50% 0%" }, ${r2(t - 0.12)}); txt($("calnum"), ${t}, "${d}"); tl.to($("cal"), { rotationX: 0, duration: 0.14, ease: "power3.out" }, ${t});`; });
      s += `
  fadeIn($("res"), ${r2(tRun)});
  tl.set($("clhl"), { y: -120 }, 0);
  tl.to($("clhl"), { opacity: 1, duration: 0.2 }, ${r2(tRun + 0.1)});
  typing(${r2(tFix)}, 0.6);
  tl.to($("clhl"), { borderColor: "${C.ok}", backgroundColor: "rgba(63,182,139,0.25)", duration: 0.2 }, ${r2(tRe)});
  fadeIn($("res2"), ${r2(tRe + 0.1)});`;
      return s;
    } });
}

// 6 — automate: run 50 steps in 3 min, red row at 37, inset of the old tick
{
  const tRun = Math.max(0.2, cue(6, "chạy", 1, 0.1) - 0.1), tRed = cue(6, "đỏ", 1, 0.5), tOld = cue(6, "hôm", 1, 0.8);
  const LR = { x: 22, y: 140, w: 540, h: 566, rowH: 62, fs: 28 };
  FR.push({ n: 6, id: "06-automate", world: "office",
    start: { cam: 0, zoom: { s: 1, x: 540, y: 820 }, hands: 0 },
    screen: `${sbar("$P", "Kiểm thử tự động · 50 bước", "")}
      <div class="$Phdr"><span id="$Prun" style="font-size:30px;font-weight:800;background:${C.teal};color:${C.bg};padding:6px 22px;border-radius:12px;">▶ Chạy</span><span id="$Pcount" class="$Pcount">Bước 0/50</span><span id="$Ptimer" style="font-size:34px;font-weight:800;color:${C.text};">⏱ 0 phút</span></div>
      ${rows("$P", "rs", LR, 1, 50, () => "", () => false)}
      ${shop("$P", "br", { x: 580, y: 140, w: 344, h: 566, title: "Trình duyệt tự chạy" }, 1, ["auto", "price"], "210.000đ")}
      ${cursor("$P", 120, 70)}
      <div id="$Pred" data-layout-allow-overlap class="$Pres" style="left:18px;top:470px;width:908px;border:4px solid ${C.err};background:#2A1A24;color:${C.errText};opacity:0;padding:16px 24px;"><div style="font-size:38px;font-weight:800;">✕ Bước 37 · Giá hiện sai</div><div style="font-size:31px;font-weight:700;color:${C.text};margin-top:6px;">Mong đợi 120.000đ · Thực tế 210.000đ</div></div>`,
    worldExtra: calendar("$P", 820, 1000, "14"),
    overlay: `<div id="$Pold" class="$Pcard" style="left:300px;top:1000px;border-color:${C.warn};opacity:0;display:flex;align-items:center;gap:18px;font-size:40px;font-weight:800;"><span style="width:52px;height:52px;border-radius:10px;background:${C.ok};display:inline-flex;align-items:center;justify-content:center;color:${C.bg};font-size:38px;">✓</span>Hôm trước: “Đạt”</div>`,
    script: () => {
      const tA = tRun + 0.4, tB = tRed - 0.1;
      let s = `${tagAt(r2(tRed))}
  breathe();
  click(${r2(tRun)});
  tl.fromTo($("run"), { scale: 1 }, { scale: 0.92, duration: 0.08, yoyo: true, repeat: 1 }, ${r2(tRun)});
  page("br", "auto", 0); show($("br-pg-auto"), ${r2(tA)});
  tl.to($("cur"), { opacity: 0, duration: 0.2 }, ${r2(tRun + 0.3)});`;
      const N = 50, step = (tB - tA) / N;
      const titles = ["Đăng nhập", "Tìm sản phẩm", "Giỏ hàng", "Kiểm tra giá", "Thanh toán"];
      for (let k = 1; k <= N; k++) {
        const t = r2(tA + k * step);
        s += `\n  cls($("rs-b${k}"), ${t}, "$Pbox ${k === 37 ? "fail" : "ok"}");${k === 37 ? ` cls($("rs-r37"), ${t}, "$Prow fail");` : ""} txt($("count"), ${t}, "Bước ${k}/50");`;
        if (k > 8 && k % 2 === 0) s += ` scrollList("rs", ${(k - 8) * LR.rowH}, ${t}, ${r2(step * 2)});`;
        if (k % 3 === 0) s += ` txt($("br-atitle"), ${t}, "${titles[(k / 3) % titles.length]}");`;
        if (k % 10 === 0) s += ` txt($("timer"), ${t}, "⏱ ${Math.min(3, Math.round((k / N) * 3))} phút");`;
      }
      s += `
  txt($("timer"), ${r2(tB)}, "⏱ 3 phút");
  page("br", "price", ${r2(tRed - 0.15)}); tl.set($("br-price"), { color: "${C.err}" }, ${r2(tRed - 0.15)});
  tl.to($("rs"), { opacity: 0.12, duration: 0.25 }, ${r2(tRed)});
  fadeIn($("red"), ${r2(tRed)}, 0.3);
  tl.fromTo($("red"), { x: -8 }, { x: 8, duration: 0.05, repeat: 3, yoyo: true, ease: "none" }, ${r2(tRed + 0.3)});
  tl.set($("red"), { x: 0 }, ${r2(tRed + 0.55)});
  zoom(1.12, ${r2(tRed + 0.1)}, 1.4, "sine.inOut");
  pop($("old"), ${r2(tOld)}, 0.8);`;
      return s;
    } });
}

// 7 — turn: a week later 12 rows red at once
{
  const tRed = cue(7, "đỏ", 1, 0.3), t12 = cue(7, "12", 1, 0.5);
  const LR = { x: 22, y: 140, w: 900, h: 566, rowH: 70, fs: 30 };
  const FAIL = [3, 4, 6, 7, 9, 10, 12, 14, 15, 16, 18, 19];
  FR.push({ n: 7, id: "07-turn", world: "office",
    start: { cam: 0, zoom: { s: 1, x: 770, y: 330 }, hands: 0 },
    screen: `${sbar("$P", "Kiểm thử tự động · 50 bước", "Thứ Hai 7:30")}
      <div class="$Phdr"><b>Kết quả chạy đêm qua</b><span id="$Pcount" class="$Pcount">50/50 đạt</span></div>
      ${rows("$P", "rs", LR, 1, 8, () => "ok", () => false)}`,
    script: () => `${tagAt(0.15)}
  breathe();
  ${FAIL.filter((k) => k <= 8).map((k, i) => `cls($("rs-b${k}"), ${r2(tRed + i * 0.14)}, "$Pbox fail"); cls($("rs-r${k}"), ${r2(tRed + i * 0.14)}, "$Prow fail"); tl.fromTo($("rs-r${k}"), { x: -10 }, { x: 0, duration: 0.2, ease: "power3.out" }, ${r2(tRed + i * 0.14)});`).join("\n  ")}
  ${[0, 1].map((k) => `tl.fromTo($("alarm"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "power2.out" }, ${r2(tRed + k * 0.36)}); tl.to($("alarm"), { opacity: 0, duration: 0.24, ease: "power2.in" }, ${r2(tRed + 0.12 + k * 0.36)});`).join("\n  ")}
  tl.fromTo($("alarm"), { opacity: 0 }, { opacity: 0.8, duration: 0.15 }, ${r2(t12)}); tl.to($("alarm"), { opacity: 0.35, duration: 0.6 }, ${r2(t12 + 0.15)});
  tl.to($("count"), { backgroundColor: "${C.warn}", duration: 0.15 }, ${r2(tRed)});
  txt($("count"), ${r2(t12)}, "12 bước báo đỏ");
  zoom(1.12, ${r2(t12)}, 0.5, "power3.out");
  tl.to($("fg"), { y: 320, duration: 0.6, ease: "power2.in" }, ${r2(t12 + 0.4)});` });
}

// 8 — check: manual pass is fine; then old vs new button + stale code line
{
  const tOk = cue(8, "đúng", 1, 0.3), tHoa = cue(8, "hoá", 1, 0.45), tCode = cue(8, "code", 1, 0.85);
  const SP = { x: 22, y: 66, w: 420, h: 560 };
  FR.push({ n: 8, id: "08-check", world: "office",
    start: { cam: 0, zoom: { s: 1.12, x: 770, y: 330 }, hands: 0.36 },
    screen: `${sbar("$P", "Trang thử · bấm tay", "Thứ Hai 7:35")}
      ${shop("$P", "sh", SP, 1.15, ["login", "search", "order", "done"])}
      <div id="$Pcmp" data-layout-allow-overlap style="position:absolute;inset:50px 0 0 0;background:#0D1B2E;opacity:0;">
        <div style="position:absolute;left:30px;top:50px;width:400px;text-align:center;"><div style="font-size:30px;font-weight:700;color:${C.muted};margin-bottom:16px;">Trước</div><div class="$Pbtn" style="height:130px;font-size:52px;">Thanh toán</div></div>
        <div style="position:absolute;right:30px;top:50px;width:400px;text-align:center;"><div style="font-size:30px;font-weight:700;color:${C.muted};margin-bottom:16px;">Bây giờ</div><div class="$Pbtn" style="height:130px;font-size:52px;">Đặt hàng</div></div>
        <div id="$Parr" style="position:absolute;left:432px;top:122px;font-size:84px;font-weight:800;color:${C.teal};">→</div>
        <div id="$Pcodeln" style="position:absolute;left:30px;right:30px;top:330px;border-radius:14px;background:#0A1322;padding:26px 24px;font-family:'JetBrains Mono';font-size:38px;white-space:pre;color:#D8DEE8;"><div style="color:#5A6B82;font-size:22px;margin-bottom:12px;">code kiểm thử</div><span id="$Pline" style="padding:6px 8px;border-radius:8px;">page.click(<span style="color:#C3E88D;">'text=Thanh toán'</span>)</span></div>
        <div id="$Pnf" style="position:absolute;left:30px;right:30px;top:560px;font-size:40px;font-weight:800;color:${C.warn};text-align:center;opacity:0;">Không tìm thấy nút “Thanh toán”</div>
      </div>
      <div id="$Pmlist" style="position:absolute;left:530px;top:90px;width:390px;">${["Đăng nhập", "Thêm vào giỏ", "Đặt hàng"].map((t, k) => `<div style="display:flex;align-items:center;gap:14px;height:76px;font-size:32px;font-weight:700;"><span id="$Pmb${k}" class="$Pbox" style="width:40px;height:40px;font-size:32px;"></span>${t}</div>`).join("")}</div>
      ${cursor("$P", 600, 600)}`,
    script: () => `${tagAt(r2(tHoa))}
  zoom(1, 0, 0.6, "sine.inOut"); hands(0, 0.05, 0.5);
  page("sh", "login", 0);
  curTo(263, 419, 0.15, 0.35); click(0.5); cls($("mb0"), 0.55, "$Pbox ok"); page("sh", "search", 0.6);
  curTo(263, 412, 0.7, 0.3); click(1.0); cls($("mb1"), 1.05, "$Pbox ok"); page("sh", "order", 1.1);
  curTo(263, 336, 1.2, 0.3); click(${r2(Math.max(1.5, tOk - 0.6))}); cls($("mb2"), ${r2(Math.max(1.55, tOk - 0.55))}, "$Pbox ok"); page("sh", "done", ${r2(Math.max(1.6, tOk - 0.5))});
  tl.to($("cur"), { opacity: 0, duration: 0.2 }, ${r2(tHoa - 0.2)});
  show($("cmp"), ${r2(tHoa)}); tl.set($("mlist"), { opacity: 0 }, ${r2(tHoa - 0.02)}); txt($("sbl"), ${r2(tHoa)}, "So sánh · code kiểm thử");
  tl.fromTo($("arr"), { x: -10 }, { x: 0, duration: 0.4, ease: "power3.out" }, ${r2(tHoa + 0.4)});
  tl.to($("line"), { backgroundColor: "rgba(242,169,59,0.35)", outline: "3px solid ${C.warn}", duration: 0.2 }, ${r2(tCode)});
  fadeIn($("nf"), ${r2(tCode + 0.4)});` });
}

// 9 — maintain: chị Mai speaks; edit one line; 12 red → green
{
  const tUng = cue(9, "ứng", 1, 0.5);
  const LR = { x: 22, y: 330, w: 900, h: 380, rowH: 63, fs: 30 };
  const FAIL = [3, 4, 6];
  FR.push({ n: 9, id: "09-maintain", world: "office",
    start: { cam: 0, zoom: { s: 1, x: 540, y: 700 }, hands: 0 },
    screen: `${sbar("$P", "kiem-thu-mua-hang.js · dòng 7", "Thứ Hai 7:40")}
      <div id="$Pcode" style="position:absolute;left:22px;top:66px;width:900px;height:170px;border-radius:14px;background:#0A1322;border:2px solid rgba(245,239,228,0.1);padding:20px 26px;">
        <div style="font-size:24px;font-weight:700;color:${C.light};margin-bottom:14px;">code kiểm thử</div>
        <div style="font-family:'JetBrains Mono';font-size:38px;white-space:pre;color:#D8DEE8;"><span id="$Pclhl" style="padding:4px 10px;border-radius:8px;border:3px solid transparent;">page.click(<span style="color:#C3E88D;">'text=<span id="$PTXT">Thanh toán</span>'</span>)</span></div>
      </div>
      <div class="$Phdr" style="top:250px;"><b>Kết quả</b><span id="$Pcount" class="$Pcount" style="background:${C.warn};">12 bước báo đỏ</span></div>
      ${rows("$P", "rs", LR, 1, 6, (n) => (FAIL.includes(n) ? "fail" : "ok"), () => false)}`,
    script: () => {
      const tBack = r2(Math.max(1.6, tUng - 0.2));
      const tEdit = r2(tBack + 1.1), tGreen = r2(Math.max(tEdit + 0.9, vEnd(9) - 0.3));
      return `${tagAt(r2(tBack + 0.3))}
  tl.set($("pan"), { x: -1320 }, 0); tl.set($("wall"), { x: 1320 * 0.45 }, 0); tl.set($("fg"), { y: 900 }, 0); tl.set($("zoom"), { scale: 1.1, transformOrigin: "540px 1100px" }, 0);
  tl.set([$("mai-arm-l"), $("mai-hand-l")], { opacity: 0 }, 0); tl.set($("mai-point"), { opacity: 1 }, 0); tl.to($("mai-point"), { rotation: 10, svgOrigin: "1712 1000", duration: 0.5, ease: "power2.inOut" }, 0.2);
  tl.to($("mai-head"), { rotation: -3, y: 8, svgOrigin: "1860 820", duration: 0.2, ease: "sine.inOut", yoyo: true, repeat: 1 }, 0.9);
  tl.to($("mai-eyes"), { scaleY: 0.1, svgOrigin: "1860 716", duration: 0.06, yoyo: true, repeat: 1 }, 1.4);
  tl.set($("pan"), { x: 0 }, ${tBack}); tl.set($("wall"), { x: 0 }, ${tBack}); tl.set($("zoom"), { scale: 1, transformOrigin: "540px 420px" }, ${tBack}); hands(0, ${tBack}, 0.4);
  zoom(1.15, ${r2(tBack + 0.9)}, 1.0, "sine.inOut");
  tl.to($("clhl"), { borderColor: "${C.warn}", backgroundColor: "rgba(242,169,59,0.25)", duration: 0.2 }, ${r2(tEdit - 0.3)});
  typing(${tEdit}, 0.6);
  txt($("TXT"), ${r2(tEdit + 0.3)}, "Đặt hàng");
  tl.to($("clhl"), { borderColor: "${C.ok}", backgroundColor: "rgba(63,182,139,0.25)", duration: 0.2 }, ${r2(tEdit + 0.4)});
  zoom(1, ${r2(tGreen - 0.6)}, 0.6, "sine.inOut");
  ${FAIL.map((k, i) => `cls($("rs-b${k}"), ${r2(tGreen + i * 0.08)}, "$Pbox ok"); cls($("rs-r${k}"), ${r2(tGreen + i * 0.08)}, "$Prow");`).join("\n  ")}
  txt($("count"), ${r2(tGreen + 0.35)}, "50/50 đạt");
  tl.to($("count"), { backgroundColor: "${C.ok}", duration: 0.2 }, ${r2(tGreen + 0.35)});`;
    } });
}

// phone screen (local 688×1388)
const NAME = "Nguyễn Hoàng Phương Thảo Ngọc Diệp";
const phoneUi = (mode, weak = false) => `
  <div style="position:absolute;left:0;right:0;top:0;height:86px;display:flex;align-items:center;justify-content:space-between;padding:20px 70px 0;font-size:30px;font-weight:700;">
    <span>10:42</span>
    <span style="display:flex;align-items:flex-end;gap:6px;height:34px;">${[14, 20, 26, 32].map((h, k) => `<span id="$Psig${k}" style="width:9px;height:${h}px;border-radius:2px;background:${C.bg};display:inline-block;${weak && k >= 2 ? "opacity:0.15;" : ""}"></span>`).join("")}</span>
  </div>
  <div style="position:absolute;right:46px;top:100px;font-size:40px;font-weight:800;color:${C.bg};background:${C.warn};padding:6px 24px;border-radius:100px;">Bản thử</div>
  <div id="$Pweak" style="position:absolute;left:46px;top:100px;font-size:40px;font-weight:800;color:${C.text};background:${C.err};padding:6px 24px;border-radius:100px;opacity:${weak ? 1 : 0};">Mạng yếu</div>
  <div id="$Pcheckout" style="position:absolute;left:46px;right:46px;top:300px;${mode === "orders" ? "opacity:0;" : ""}">
    <div style="font-size:52px;font-weight:800;margin-bottom:30px;">Xác nhận đơn</div>
    <div style="font-size:30px;font-weight:600;color:#4A5568;margin-bottom:10px;">Họ tên người nhận</div>
    <div style="min-height:150px;border-radius:16px;border:3px solid ${C.teal};background:#fff;padding:16px 22px;font-size:40px;font-weight:700;line-height:1.3;"><span id="$Pname">${mode === "checkout" ? "" : NAME}</span><span id="$Pcaret" style="display:inline-block;width:4px;height:44px;background:${C.teal};vertical-align:middle;"></span></div>
    <div style="display:flex;justify-content:space-between;margin-top:40px;font-size:36px;font-weight:700;"><span>Tổng tiền</span><span>120.000đ</span></div>
    <div id="$Porder" style="margin-top:60px;height:130px;border-radius:24px;background:${C.teal};display:flex;align-items:center;justify-content:center;font-size:52px;font-weight:800;color:${C.bg};">Đặt hàng</div>
  </div>
  <div id="$Porders" style="position:absolute;left:46px;right:46px;top:300px;${mode === "orders" ? "" : "opacity:0;"}">
    <div style="font-size:52px;font-weight:800;margin-bottom:30px;">Đơn hàng của tôi</div>
    ${[1042, 1043].map((id, k) => `<div id="$Po${k}" style="position:relative;border-radius:22px;background:#fff;border:3px solid #D8D0C0;padding:24px 28px;margin-bottom:28px;opacity:0;">
      <div style="display:flex;justify-content:space-between;font-size:38px;font-weight:800;"><span>Đơn #${id}</span><span>120.000đ</span></div>
      <div style="display:flex;justify-content:space-between;margin-top:10px;font-size:32px;font-weight:600;color:#4A5568;"><span>10:42</span><span style="color:${C.err};font-weight:800;">Đã trừ tiền</span></div>
      <div id="$Pring${k}" style="position:absolute;inset:-12px;border-radius:30px;border:7px solid ${C.warn};opacity:0;"></div></div>`).join("")}
    <div id="$Pnot50" style="margin-top:20px;text-align:center;font-size:34px;font-weight:800;color:${C.bg};background:rgba(242,169,59,0.35);border-radius:16px;padding:16px;opacity:0;">Không có trong 50 bước</div>
  </div>
  <div style="position:absolute;left:0;right:0;bottom:0;height:150px;padding:0 40px 34px;display:flex;justify-content:space-around;align-items:center;border-top:3px solid #E2DACB;background:#EFE8DA;font-size:28px;font-weight:700;color:#6B7686;">${["Trang chủ", "Giỏ hàng", "Đơn hàng", "Tôi"].map((t) => `<span style="${(mode === "orders") === (t === "Đơn hàng") && t === "Đơn hàng" ? `color:${C.teal};` : ""}">${t}</span>`).join("")}</div>`;
const note = (struck) => `<div id="$Pnote" style="position:absolute;left:670px;top:470px;width:390px;padding:26px 28px;border-radius:12px;background:${C.text};color:${C.bg};box-shadow:0 16px 34px rgba(0,0,0,0.45);transform:rotate(3deg);">
    <div style="position:absolute;left:0;right:0;top:0;height:16px;background:${C.warn};border-radius:12px 12px 0 0;"></div>
    <div style="font-size:40px;font-weight:800;margin:6px 0 14px;white-space:nowrap;">Nếu… thì sao?</div>
    ${["Tên dài, có dấu", "Mạng chập chờn", "Bấm 2 lần"].map((t, k) => `<div style="position:relative;font-size:31px;font-weight:700;margin:12px 0;white-space:nowrap;width:fit-content;">• ${t}${k < 2 ? `<div id="$Pst${k}" style="position:absolute;left:0;top:50%;height:5px;width:100%;background:${C.err};transform-origin:0 50%;transform:scaleX(${k < struck ? 1 : 0});"></div>` : `<div id="$Pst${k}" style="position:absolute;left:-18px;top:-8px;right:-18px;height:56px;border:5px solid ${C.err};border-radius:50%;transform-origin:0 50%;transform:scaleX(${k < struck ? 1 : 0});"></div>`}</div>`).join("")}
  </div>`;
const SK = "#E8B48F", SKD = "#CF9572";
const cap = (d, w) => `<path d="${d}" stroke="${SKD}" stroke-width="${w + 6}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${SK}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
// left hand cradles the phone's bottom-left corner (palm behind, thumb in front on the left edge)
const HANDS_BACK = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="position:absolute;left:0;top:0;">
  <path d="M-60 1920 L250 1920 L270 1430 L40 1370 Z" fill="${C.navySoft}"/><path d="M-20 1700 L240 1730" stroke="${C.teal}" stroke-opacity="0.55" stroke-width="14" stroke-linecap="round"/>
  <path d="M40 1300 C 40 1220 120 1190 200 1210 C 280 1230 300 1300 290 1370 C 280 1440 200 1470 130 1450 C 70 1430 40 1370 40 1300 Z" fill="${SK}" stroke="${SKD}" stroke-width="4"/>
  ${cap("M250 1240 L262 1190", 44)}${cap("M268 1300 L282 1250", 44)}</svg>`;
const HANDS_FRONT = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="position:absolute;left:0;top:0;overflow:visible;">
  ${cap("M110 1330 L178 1170", 54)}
  <g id="$Prh" opacity="0">
    <path d="M60 320 L230 290 L560 1100 L260 1100 Z" fill="${C.navySoft}"/><path d="M150 560 L330 520" stroke="${C.teal}" stroke-opacity="0.55" stroke-width="14" stroke-linecap="round"/>
    ${cap("M0 0 L14 190", 46)}
    <path d="M-25 240 C -40 170 20 140 95 150 C 175 160 205 225 195 295 C 185 360 125 395 60 388 C 5 382 -15 320 -25 240 Z" fill="${SK}" stroke="${SKD}" stroke-width="4"/>
    ${cap("M80 175 L95 150", 44)}${cap("M125 185 L140 165", 42)}${cap("M165 210 L178 192", 38)}
    ${cap("M-15 285 L-58 225", 44)}
  </g></svg>`;
const TAP = { x: 397, y: 940 };
const finger = `<div id="$Pripple" style="position:absolute;left:${TAP.x - 75}px;top:${TAP.y - 90}px;width:150px;height:150px;border-radius:50%;border:8px solid ${C.teal};opacity:0;"></div>`;

// 10 — explore
{
  const tName = 0.6, tNet = cue(10, "mạng", 1, 0.62), tTap = cue(10, "bấm", 1, 0.8);
  FR.push({ n: 10, id: "10-explore", world: "phone",
    start: { zoom: { s: 1, x: 400, y: 900 } },
    screen: phoneUi("checkout"), worldExtra: "",
    overlay: note(0) + finger,
    script: () => {
      const tLong = cue(10, "tên", 1, 0.55);
      let s = `${tagAt(0.3)}
  tl.fromTo($("phone"), { y: ${PH.ty + 40} }, { y: ${PH.ty}, duration: 0.6, ease: "power3.out" }, 0);
  fadeIn($("note"), 0.4);`;
      const chunks = NAME.split(" ");
      chunks.forEach((_, k) => { s += `\n  txt($("name"), ${r2(tName + k * ((tLong + 0.4 - tName) / chunks.length))}, ${JSON.stringify(chunks.slice(0, k + 1).join(" "))});`; });
      s += `
  ${[0, 1, 2, 3].map((k) => `tl.set($("caret"), { opacity: ${k % 2} }, ${r2(tLong + 0.5 + k * 0.4)});`).join(" ")}
  tl.to($("st0"), { scaleX: 1, duration: 0.4, ease: "power2.inOut" }, ${r2(tLong + 0.5)});
  ${[3, 2].map((k, i) => `tl.to($("sig${k}"), { opacity: 0.15, duration: 0.15 }, ${r2(tNet + i * 0.15)});`).join(" ")}
  pop($("weak"), ${r2(tNet)}, 0.8);
  tl.to($("st1"), { scaleX: 1, duration: 0.4, ease: "power2.inOut" }, ${r2(tNet + 0.6)});
  tl.to($("sig2"), { opacity: 1, duration: 0.1 }, ${r2(tNet + 1.0)}); tl.to($("sig2"), { opacity: 0.15, duration: 0.1 }, ${r2(tNet + 1.3)});
  tl.fromTo($("rh"), { opacity: 1, x: ${TAP.x}, y: ${TAP.y + 1150} }, { opacity: 1, x: ${TAP.x}, y: ${TAP.y + 14}, duration: 0.6, ease: "power3.out" }, ${r2(tTap)});
  tl.fromTo($("order"), { scale: 1 }, { scale: 1.04, duration: 0.4, yoyo: true, repeat: 1, ease: "sine.inOut" }, ${r2(tTap + 0.6)});`;
      return s;
    } });
}

// 11 — found: double tap → two orders
{
  const tTwo = cue(11, "hai", 2, 0.25), tList = cue(11, "danh", 1, 0.6);
  FR.push({ n: 11, id: "11-found", world: "phone",
    start: { zoom: { s: 1, x: 300, y: 960 } },
    screen: phoneUi("filled", true), overlay: note(2) + finger + `<div id="$Psticker" style="position:absolute;left:560px;top:990px;padding:16px 28px;border-radius:18px;background:${C.err};color:${C.text};font-size:46px;font-weight:800;transform:rotate(-5deg);box-shadow:0 14px 30px rgba(0,0,0,0.45);opacity:0;">Trừ tiền 2 lần!</div>`,
    script: () => `${tagAt(r2(tTwo))}
  tl.set($("rh"), { opacity: 1, x: ${TAP.x}, y: ${TAP.y + 14} }, 0);
  ${[0.25, 0.45].map((t) => `tl.to($("rh"), { y: ${TAP.y}, duration: 0.06 }, ${t}); tl.to($("rh"), { y: ${TAP.y + 14}, duration: 0.08 }, ${r2(t + 0.07)}); tl.fromTo($("ripple"), { opacity: 0.9, scale: 0.5 }, { opacity: 0, scale: 1.6, duration: 0.35, ease: "power2.out" }, ${t});`).join("\n  ")}
  tl.to($("st2"), { scaleX: 1, duration: 0.4, ease: "power2.inOut" }, 0.6);
  tl.to($("rh"), { y: ${TAP.y + 1150}, duration: 0.45, ease: "power2.in" }, 0.75);
  tl.to($("checkout"), { opacity: 0, duration: 0.2 }, 0.8); show($("orders"), 0.85);
  fadeIn($("o0"), 0.95); fadeIn($("o1"), ${r2(Math.max(1.3, tTwo - 0.2))});
  show($("ring0"), ${r2(tTwo)}); show($("ring1"), ${r2(tTwo)});
  tl.set($("zoom"), { transformOrigin: "400px 700px" }, 0);
  zoom(1.12, ${r2(tTwo)}, 1.4, "sine.inOut");
  tl.fromTo($("o1"), { x: -10 }, { x: 10, duration: 0.05, repeat: 5, yoyo: true, ease: "none" }, ${r2(tTwo + 0.1)}); tl.set($("o1"), { x: 0 }, ${r2(tTwo + 0.4)});
  tl.fromTo($("alarm"), { opacity: 0 }, { opacity: 0.9, duration: 0.12 }, ${r2(tTwo)}); tl.to($("alarm"), { opacity: 0, duration: 0.6 }, ${r2(tTwo + 0.2)});
  pop($("sticker"), ${r2(tTwo + 0.5)}, 0.7);
  fadeIn($("not50"), ${r2(tList + 0.2)});` });
}

// 12 — report: bug ticket sent; step 51 added
{
  const tSend = cue(12, "nhóm", 1, 0.35), tAdd = cue(12, "thêm", 1, 0.55);
  const LR = { x: 22, y: 400, w: 900, h: 300, rowH: 96, fs: 36 };
  FR.push({ n: 12, id: "12-report", world: "office",
    start: { cam: 0, zoom: { s: 1, x: 540, y: 700 }, hands: 0 },
    screen: `${sbar("$P", "Báo lỗi · Kiểm thử tự động", "Thứ Hai 10:50")}
      <div id="$Pticket" class="$Pcard" style="left:22px;top:66px;width:900px;height:310px;border-color:${C.err};">
        <div style="font-size:30px;font-weight:700;color:${C.muted};">Phiếu báo lỗi #128</div>
        <div id="$Ptt" style="font-size:36px;font-weight:800;margin:10px 0 18px;line-height:1.25;">Bấm “Đặt hàng” 2 lần tạo 2 đơn</div>
        <div style="font-size:30px;color:${C.muted};">Bản thử · trừ tiền 2 lần</div>
        <div id="$Psend" style="position:absolute;right:24px;bottom:20px;font-size:30px;font-weight:800;background:${C.teal};color:${C.bg};padding:8px 26px;border-radius:12px;">Gửi nhóm</div>
      </div>
      <div id="$Psent" style="position:absolute;right:30px;top:60px;font-size:30px;font-weight:800;background:${C.ok};color:${C.bg};padding:8px 22px;border-radius:100px;opacity:0;">✓ Đã gửi</div>
      ${rows("$P", "rs", LR, 48, 51, (n) => (n < 51 ? "ok" : ""), () => false)}
      <div id="$Pc51" style="position:absolute;right:30px;top:410px;font-size:30px;font-weight:800;background:${C.teal};color:${C.bg};padding:6px 20px;border-radius:100px;">50 bước</div>
      ${cursor("$P", 600, 600)}`,
    script: () => `${tagAt(r2(tAdd))}
  breathe();
  tl.set($("rs-r51"), { opacity: 0 }, 0);
  typing(0.1, 0.8);
  curTo(820, 320, 0.4, 0.5); click(${r2(tSend - 0.1)});
  tl.fromTo($("send"), { scale: 1 }, { scale: 0.92, duration: 0.08, yoyo: true, repeat: 1 }, ${r2(tSend - 0.1)});
  pop($("sent"), ${r2(tSend)}, 0.8);
  tl.to($("cur"), { opacity: 0, duration: 0.2 }, ${r2(tSend + 0.3)});
  scrollList("rs", ${LR.rowH}, ${r2(tAdd - 0.2)}, 0.4);
  tl.fromTo($("rs-r51"), { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, ${r2(tAdd)});
  cls($("rs-r51"), ${r2(tAdd)}, "$Prow hl");
  txt($("c51"), ${r2(tAdd + 0.3)}, "51 bước");
  typing(${r2(tAdd)}, 0.8);` });
}

// 13 — takeaway: two puzzle pieces snap together
{
  const tMay = cue(13, "máy", 1, 0.25), tNguoi = cue(13, "người", 1, 0.5), tCan = cue(13, "cần", 1, 0.85);
  const L = `M0 24 Q0 0 24 0 H396 Q420 0 420 24 V250 C 470 250 482 280 482 320 C482 360 470 390 420 390 V616 Q420 640 396 640 H24 Q0 640 0 616 Z`;
  const R = `M0 24 Q0 0 24 0 H396 Q420 0 420 24 V616 Q420 640 396 640 H24 Q0 640 0 616 V390 C 50 390 62 360 62 320 C 62 280 50 250 0 250 Z`;
  const scr = `
    <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,#1B2E4A 0%,${C.bg} 70%);"></div>
    <div id="$Pq" style="position:absolute;left:0;right:0;top:260px;text-align:center;font-size:72px;font-weight:800;">Ai hơn ai?</div>
    <div id="$Pboard" style="position:absolute;left:0;top:60px;width:1080px;height:1300px;transform:scale(1.18);transform-origin:540px 800px;">
    <div id="$PL" style="position:absolute;left:120px;top:480px;width:490px;height:640px;opacity:0;">
      <svg width="490" height="640" viewBox="0 0 490 640" style="position:absolute;left:0;top:0;overflow:visible;"><path d="${L}" fill="${C.navySoft}" stroke="${C.teal}" stroke-width="6"/></svg>
      <div style="position:absolute;left:0;top:0;width:420px;padding:40px 30px;text-align:center;">
        <svg width="200" height="150" viewBox="0 0 200 150"><rect x="6" y="6" width="188" height="138" rx="16" fill="${C.bg}" stroke="${C.teal}" stroke-width="6"/><rect x="6" y="6" width="188" height="30" rx="14" fill="${C.teal}"/>${[0, 1, 2].map((k) => `<path d="M30 ${66 + k * 26}l8 8 14-16" stroke="${C.ok}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="66" y="${62 + k * 26}" width="${100 - k * 14}" height="12" rx="6" fill="${C.light}"/>`).join("")}</svg>
        <div style="font-size:64px;font-weight:800;color:${C.teal};margin-top:18px;">Máy</div>
        <div style="font-size:40px;font-weight:700;line-height:1.25;margin-top:8px;">lặp lại,<br>không mệt</div>
        <div style="font-size:34px;font-weight:700;color:${C.muted};margin-top:20px;">làm đúng điều<br>được dặn</div>
      </div></div>
    <div id="$PR" style="position:absolute;left:540px;top:480px;width:420px;height:640px;opacity:0;">
      <svg width="420" height="640" viewBox="0 0 420 640" style="position:absolute;left:0;top:0;overflow:visible;"><path d="${R}" fill="${C.navySoft}" stroke="${C.warn}" stroke-width="6"/></svg>
      <div style="position:absolute;left:0;top:0;width:420px;padding:40px 30px 40px 60px;text-align:center;">
        <svg width="200" height="150" viewBox="0 0 200 150"><rect x="66" y="4" width="78" height="142" rx="16" fill="${C.bg}" stroke="${C.warn}" stroke-width="6"/><text x="105" y="98" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="64" fill="${C.warn}">?</text></svg>
        <div style="font-size:64px;font-weight:800;color:${C.warn};margin-top:18px;">Người</div>
        <div style="font-size:40px;font-weight:700;line-height:1.25;margin-top:8px;">hỏi “nếu…<br>thì sao?”</div>
      </div></div>
    <div id="$Ptk" style="position:absolute;left:475px;top:735px;width:130px;height:130px;opacity:0;">${inl("icons/success-tick.svg", "$P", "position:absolute;left:0;top:0;")}</div>
    </div>`;
  FR.push({ n: 13, id: "13-takeaway", world: "graphic", start: { zoom: { s: 1, x: 540, y: 740 } }, screen: scr,
    tagStyle: "top:240px;font-size:56px;padding:18px 40px;",
    script: () => `
  tl.set($("q"), { opacity: 1 }, 0);
  tl.fromTo($("L"), { opacity: 0, x: -80 }, { opacity: 1, x: -20, duration: 0.4, ease: "power3.out" }, 0);
  tl.fromTo($("R"), { opacity: 0, x: 80 }, { opacity: 1, x: 20, duration: 0.4, ease: "power3.out" }, 0.12);
  tl.fromTo($("L"), { scale: 1 }, { scale: 1.05, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", transformOrigin: "50% 50%" }, ${r2(tMay)});
  tl.fromTo($("R"), { scale: 1 }, { scale: 1.05, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", transformOrigin: "50% 50%" }, ${r2(tNguoi)});
  hide($("q"), ${r2(tCan - 0.4)}, 0.3);
  tl.to($("L"), { x: 0, duration: 0.5, ease: "power2.inOut" }, ${r2(tCan - 0.3)});
  tl.to($("R"), { x: 0, duration: 0.5, ease: "power2.inOut" }, ${r2(tCan - 0.3)});
  tl.fromTo([$("L"), $("R")], { scale: 1 }, { scale: 1.04, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out", transformOrigin: "50% 50%" }, ${r2(tCan + 0.2)});
  pop($("tk"), ${r2(tCan + 0.2)}, 0.4);
  tl.fromTo($("tk"), { rotation: -12 }, { rotation: 0, duration: 0.4, ease: "back.out(1.6)" }, ${r2(tCan + 0.2)});

  ${tagAt(r2(tCan + 0.2)).trim()}` });
}

// 14 — question: back at the desk; automated run ticking green; question card
{
  const LR = { x: 22, y: 140, w: 900, h: 566, rowH: 70, fs: 30 };
  FR.push({ n: 14, id: "14-question", world: "office",
    start: { cam: 0, zoom: { s: 1, x: 540, y: 700 }, hands: 0 },
    screen: `${sbar("$P", "Kiểm thử tự động · 51 bước", "")}
      <div class="$Phdr"><b>Đang chạy…</b><span id="$Pcount" class="$Pcount">51 bước</span></div>
      ${rows("$P", "rs", LR, 1, 8, () => "", () => false)}`,
    tagBreak: true, tagStyle: "top:470px;font-size:64px;padding:34px 54px;max-width:900px;border-width:5px;",
    overlay: `<div id="$Pchips" style="position:absolute;left:0;right:0;top:790px;display:flex;justify-content:center;gap:24px;opacity:0;">
      <div class="$Pcard" style="position:relative;font-size:38px;font-weight:800;border-color:${C.warn};">Tự tay tìm lỗi</div>
      <div class="$Pcard" style="position:relative;font-size:38px;font-weight:800;">Viết code cho máy</div></div>`,
    script: () => {
      let s = `  breathe();`;
      for (let k = 1; k <= 8; k++) { const t = r2(0.05 + k * 0.06); s += ` cls($("rs-b${k}"), ${t}, "$Pbox ok");`; }
      s += `
  tl.fromTo($("zoom"), { filter: "brightness(1) blur(0px)" }, { filter: "brightness(0.4) blur(3px)", duration: 0.4 }, 0.2);
  pop($("tag"), 0.25, 0.85);
  fadeIn($("chips"), ${r2(cue(14, "tự", 1, 0.3))});`;
      return s;
    } });
}

// ── captions ──────────────────────────────────────────────────────────────────
function captionGroups() {
  // clause-based groups: split at punctuation, then cut long clauses into even chunks of <= CFG.capMax words;
  // a 1–2-word clause joins its neighbour when the pair still fits, so no word stands alone.
  const MAX = CFG.capMax ?? 6;
  const groups = [];
  META.voices.forEach((v) => {
    const off = START[v.frame - 1];
    const words = v.words.map((w) => ({ text: w.text, start: r2(off + w.start), end: r2(off + w.end) }));
    let clauses = [], cur = [];
    words.forEach((w) => { cur.push(w); if (/[,.!?:…]["”]?$/.test(w.text)) { clauses.push(cur); cur = []; } });
    if (cur.length) clauses.push(cur);
    const merged = [];
    for (const c of clauses) {
      const prev = merged[merged.length - 1];
      if (prev && (c.length <= 2 || prev.length <= 2) && prev.length + c.length <= MAX) prev.push(...c); else merged.push([...c]);
    }
    for (const c of merged) {
      const k = Math.ceil(c.length / MAX), size = Math.ceil(c.length / k);
      // never split a two-syllable word (kiểm|thử, bấm|tay…) across two caption cards
      const glued = (x, y) => CFG.compounds.includes(norm(x.text) + " " + norm(y.text));
      let i = 0;
      while (i < c.length) {
        let j = Math.min(c.length, i + size);
        if (j < c.length && glued(c[j - 1], c[j])) j = j - i > 2 ? j - 1 : j + 1;
        groups.push({ frame: v.frame, dy: (CFG.capDy ?? {})[v.frame] ?? 0, words: c.slice(i, j) }); i = j;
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
  tick: "assets/sfx-norm/clock-tick--freesound-403001.wav",
  err: "assets/sfx-norm/error-beep--freesound-145287.wav",
  chime: "assets/sfx-norm/success-chime--kenney-interface-sounds-confirmation_002.wav",
  notif: "assets/sfx-norm/notification--freesound-740423.wav",
  pop: "assets/sfx-norm/soft-pop--kenney-interface-sounds-drop_002.wav",
};
const V = CFG.vol;
function sfxPlan() {
  const S = [];
  const add = (frame, key, at, dur, vol) => S.push({ frame, key, file: SFXF[key], offset_s: r2(at), duration_s: r2(dur), volume: vol ?? V[key] });
  add(1, "click", 0.5, 0.1);
  { const t0 = 0.4, dt = (cue(2, "từng", 1, 0.7) + 0.8 - t0) / 9; for (let k = 0; k < 9; k++) add(2, "click", t0 + k * dt + dt * 0.78, 0.1, V.clickSoft); }
  add(3, "click", cue(3, "đánh", 1, 0.35), 0.1); add(3, "hit", cue(3, "khựng", 1, 0.55), 1.7);
  add(4, "swivel", 0.05, 0.56);
  add(5, "typing", 0.3, 1.8); { const t0 = 1.2, t1 = vEnd(5) + 0.2; for (let k = 0; k < 5; k++) add(5, "tick", t0 + ((t1 - t0) * (k + 1)) / 5 - 0.05, 0.25); }
  add(5, "typing", cue(5, "sửa", 1, 0.75), 0.6);
  add(6, "click", Math.max(0.2, cue(6, "chạy", 1, 0.1) - 0.1), 0.1); add(6, "err", cue(6, "đỏ", 1, 0.5), 0.37);
  { const t = cue(7, "đỏ", 1, 0.3); add(7, "err", t, 0.37, V.err * 0.8); add(7, "err", t + 0.18, 0.37, V.err * 0.7); add(7, "err", t + 0.36, 0.37, V.err * 0.6); add(7, "hit", cue(7, "12", 1, 0.5), 1.7); }
  for (const t of [0.5, 1.0, Math.max(1.5, cue(8, "đúng", 1, 0.3) - 0.6)]) add(8, "click", t, 0.1, V.clickSoft);
  { const tBack = Math.max(1.6, cue(9, "ứng", 1, 0.5) - 0.2); add(9, "typing", tBack + 1.1, 0.6); add(9, "chime", Math.max(tBack + 2.0, vEnd(9) - 0.3), 0.54); }
  add(10, "tap", 1.0, 0.11); add(10, "tap", cue(10, "mạng", 1, 0.62), 0.11); add(10, "tap", cue(10, "bấm", 1, 0.8) + 0.5, 0.11);
  add(11, "tap", 0.25, 0.11); add(11, "tap", 0.45, 0.11); add(11, "err", cue(11, "hai", 2, 0.25), 0.37);
  add(12, "typing", 0.1, 0.8); add(12, "notif", cue(12, "nhóm", 1, 0.35), 0.32); add(12, "typing", cue(12, "thêm", 1, 0.55), 0.8);
  add(13, "pop", cue(13, "cần", 1, 0.85) + 0.2, 0.19);
  add(14, "pop", 0.25, 0.19);
  return S;
}

// ── write ─────────────────────────────────────────────────────────────────────
const outDir = join(ROOT, "compositions", "frames");
mkdirSync(outDir, { recursive: true });
for (const f of FR) writeFileSync(join(outDir, `${f.id}.html`), frameFile(f));
writeFileSync(join(ROOT, "compositions", "captions.html"), captionsFile());

const sfx = sfxPlan();
// track assignment: voices 10, SFX greedy on 11..19 without overlap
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
console.log(SB.scenes.map((s, i) => `  ${String(i + 1).padStart(2, "0")} ${s.id.padEnd(9)} start ${START[i]}  dur ${DUR[i]}  voice ${voice(i + 1)?.duration_s}`).join("\n"));
console.log(`sfx: ${sfx.length} cues on ${tracks.length} tracks`);
writeFileSync(join(ROOT, "tools/timing.json"), JSON.stringify({ total: TOTAL, scenes: SB.scenes.map((s, i) => ({ id: s.id, start: START[i], duration: DUR[i], voiceEnd: r2(START[i] + vEnd(i + 1)) })) }, null, 2));
