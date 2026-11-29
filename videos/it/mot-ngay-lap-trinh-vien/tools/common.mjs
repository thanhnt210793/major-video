// Shared pieces for the "mot-ngay-lap-trinh-vien" frame generator: storyboard + word timings,
// palette, fonts, the frame template (tracks: ground · world · hands · overlay), and the
// overlays every part uses (corner strip of the four parts, part banner, scene tag, fact chip,
// "minh hoạ" label). Worlds live in office.mjs, home.mjs and board.mjs.

import { existsSync, readFileSync } from "node:fs";
import { blinkHtml, povJs, vignetteHtml } from "./pov.mjs";
import { join } from "node:path";

export const ROOT = process.cwd();
export const SB = JSON.parse(readFileSync(join(ROOT, "../../../content/it/mot-ngay-lap-trinh-vien/storyboard.json"), "utf8"));
export const META = existsSync(join(ROOT, "audio_meta.json")) ? JSON.parse(readFileSync(join(ROOT, "audio_meta.json"), "utf8")) : { voices: [] };
export const W = 1080, H = 1920;
export const C = {
  bg: "#0F1E33", navySoft: "#1B2E4A", teal: "#14B8A6", text: "#F5EFE4", muted: "#B8C4D3", light: "#8796A9",
  err: "#E5534B", errText: "#FF8A80", ok: "#3FB68B", warn: "#F2A93B", desk: "#22344F", deskEdge: "#2C4262", ink: "#0F1E33",
  paper: "#F5EFE4", tealInk: "#0E6B61", amberInk: "#7A4A06",
};
export const SKIN = "#E8B48F", SKIN_D = "#CF9572";

export const r2 = (n) => Math.round(n * 100) / 100;
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const norm = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

// ── scenes and word cues ──────────────────────────────────────────────────────
export const N = (id) => { const k = SB.scenes.findIndex((s) => s.id === id); if (k < 0) throw new Error("no scene " + id); return k + 1; };
export const scene = (n) => SB.scenes[n - 1];
export const voice = (n) => META.voices.find((v) => v.frame === n);
export const voiceEnd = (n) => { const v = voice(n); return v?.words?.length ? v.words[v.words.length - 1].end : scene(n).duration - 0.6; };
// time (frame-relative) of a word or a run of words in the narration; `f` = fallback as a share of the voice
export function cue(n, phrase, { nth = 1, f = 0, end = false } = {}) {
  const v = voice(n), want = String(phrase).split(/\s+/).map(norm).filter(Boolean);
  if (v) {
    const ws = v.words.map((w) => norm(w.text));
    let seen = 0;
    for (let i = 0; i + want.length <= ws.length; i++) {
      if (want.every((w, k) => ws[i + k] === w) && ++seen === nth) return r2(end ? v.words[i + want.length - 1].end : v.words[i].start);
    }
  }
  return r2(f * voiceEnd(n));
}

// ── icons ─────────────────────────────────────────────────────────────────────
export const tick = (size, color = C.ok, ink = C.ink) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="${color}"/><path d="M6.5 12.5l3.5 3.5 7.5-8" stroke="${ink}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const cross = (size) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="${C.err}"/><path d="M8 8l8 8M16 8l-8 8" stroke="#FFF6F0" stroke-width="2.6" stroke-linecap="round"/></svg>`;
export const clockIcon = (size, color) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="${color}" stroke-width="2.4"/><path d="M12 6v6l4 3" stroke="${color}" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`;

// ── fonts + base CSS ─────────────────────────────────────────────────────────
const FONT_FACE = [["Regular", 400], ["Medium", 500], ["SemiBold", 600], ["Bold", 700], ["ExtraBold", 800]]
  .map(([f, w]) => `@font-face{font-family:"Be Vietnam Pro";font-weight:${w};font-style:normal;font-display:block;src:url("assets/fonts/BeVietnamPro-${f}.ttf") format("truetype");}`)
  .join("\n") + `\n@font-face{font-family:"JetBrains Mono";font-weight:100 800;font-style:normal;font-display:block;src:url("assets/fonts/JetBrainsMono-Variable.ttf") format("truetype");}`;

// the four parts: corner-strip labels and banner titles (same words as the map scene)
export const PARTS = [
  { n: 1, short: "Một ngày", title: "Một ngày" },
  { n: 2, short: "Khó · thuận", title: "Khó khăn, thuận lợi" },
  { n: 3, short: "Lương", title: "Lương từng bậc" },
  { n: 4, short: "Học gì", title: "Học gì" },
];
export const STRIP = { x: 30, y: 112, w: 192, h: 56, gap: 10 };
export const TAG_Y = 186;

const baseCss = (P) => `
${FONT_FACE}
#root{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;font-family:"Be Vietnam Pro";color:${C.text};}
.${P}ground{position:absolute;inset:0;background:${C.bg};}
.${P}zoom{position:absolute;inset:0;}
.${P}fg{position:absolute;inset:0;}
.${P}flash{position:absolute;inset:0;background:#FFFFFF;opacity:0;}
.${P}vig{position:absolute;inset:0;background:radial-gradient(ellipse at center, rgba(229,83,75,0) 45%, rgba(229,83,75,0.55) 100%);opacity:0;}
.${P}strip{position:absolute;left:${STRIP.x}px;top:${STRIP.y}px;display:flex;gap:${STRIP.gap}px;}
.${P}sn{position:relative;width:${STRIP.w}px;height:${STRIP.h}px;border-radius:10px;display:flex;align-items:center;gap:8px;padding:0 10px;font-size:22px;font-weight:800;white-space:nowrap;background:rgba(15,30,51,0.82);border:2px solid rgba(245,239,228,0.18);color:${C.muted};}
.${P}sn i{flex:0 0 30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:19px;background:rgba(245,239,228,0.14);color:${C.text};}
.${P}snlit{position:absolute;inset:-2px;border-radius:10px;background:${C.warn};display:flex;align-items:center;gap:8px;padding:0 12px;color:${C.ink};opacity:0;}
.${P}sn100{position:absolute;right:-14px;top:-20px;padding:1px 10px;border-radius:100px;background:${C.navySoft};border:2px solid ${C.teal};color:${C.text};font-size:22px;font-weight:800;white-space:nowrap;z-index:2;}
.${P}sn100 b{position:absolute;left:-2px;right:-2px;top:-2px;bottom:-2px;border-radius:100px;background:${C.teal};color:${C.ink};display:flex;align-items:center;justify-content:center;gap:4px;font-weight:800;opacity:0;}
.${P}snlit i{background:${C.ink};color:${C.warn};}
.${P}tag{position:absolute;left:0;right:0;margin:0 auto;width:fit-content;max-width:1000px;top:${TAG_Y}px;white-space:nowrap;font-size:38px;font-weight:800;padding:12px 30px;border-radius:100px;background:rgba(15,30,51,0.92);border:3px solid ${C.teal};color:${C.text};box-shadow:0 10px 24px rgba(0,0,0,0.35);}
.${P}tag b{color:${C.warn};font-weight:800;}
.${P}fact{position:absolute;left:0;right:0;margin:0 auto;width:fit-content;max-width:980px;padding:14px 24px;border-radius:18px;background:#0B1424;border:2px solid rgba(20,184,166,0.55);font-size:27px;font-weight:600;line-height:1.3;color:${C.text};text-align:center;box-shadow:0 10px 24px rgba(0,0,0,0.4);}
.${P}fact small{display:block;font-size:23px;font-weight:600;color:${C.muted};margin-top:4px;}
.${P}scrim{position:absolute;left:0;right:0;top:0;height:330px;background:linear-gradient(180deg,rgba(11,20,36,0.92) 0%,rgba(11,20,36,0.7) 55%,rgba(11,20,36,0) 100%);}
.${P}sim{position:absolute;left:36px;top:1238px;padding:6px 16px;border-radius:100px;background:rgba(11,20,36,0.8);border:2px solid rgba(245,239,228,0.18);font-size:23px;font-weight:600;color:${C.muted};white-space:nowrap;}
.${P}banner{position:absolute;left:0;right:0;margin:0 auto;width:900px;top:640px;height:300px;border-radius:26px;background:${C.warn};color:${C.ink};display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 30px 60px rgba(0,0,0,0.45);transform:rotate(-2deg);}
.${P}banner span{font-size:44px;font-weight:800;opacity:0.75;}
.${P}banner b{font-size:72px;white-space:nowrap;font-weight:800;line-height:1.1;text-align:center;}
.${P}bubble{position:absolute;padding:18px 28px;border-radius:28px;background:${C.paper};color:${C.ink};font-size:36px;font-weight:800;white-space:nowrap;box-shadow:0 14px 30px rgba(0,0,0,0.35);}
.${P}sticker{position:absolute;padding:16px 28px;border-radius:16px;background:${C.warn};color:${C.ink};font-size:44px;font-weight:800;white-space:nowrap;box-shadow:0 14px 28px rgba(0,0,0,0.45);}
`;

// ── overlays ──────────────────────────────────────────────────────────────────
// corner strip of the four parts; `lit` = the part lit at frame start (0 = none)
// the hook's question ("100tr?") rides on part 3 from the map scene to tram-trieu, where #…sn100ok (a tick) can replace it
const HOOK_Q = { from: "ban-do", to: "tram-trieu" };
const hookQ = (P) => { const n = +P.slice(1, 3), a = SB.scenes.findIndex((s) => s.id === HOOK_Q.from) + 1, b = SB.scenes.findIndex((s) => s.id === HOOK_Q.to) + 1; return a > 0 && b > 0 && n >= a && n <= b ? `<span id="${P}sn100" class="${P}sn100">100tr?<b id="${P}sn100ok">100tr<svg width="20" height="20" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5 9.5-10" stroke="${C.ink}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></b></span>` : ""; };
export const STRIP_HTML = (P, lit, visible = true) => `<div id="${P}strip" class="${P}strip" style="opacity:${visible ? 1 : 0};">${PARTS.map((p) => `
  <div id="${P}sn-${p.n}" class="${P}sn"><i>${p.n}</i>${p.short}<div id="${P}snl-${p.n}" class="${P}snlit" style="opacity:${p.n === lit ? 1 : 0};"><i>${p.n}</i>${p.short}</div>${p.n === 3 ? hookQ(P) : ""}</div>`).join("")}</div>`;
export const stripSlot = (n) => ({ x: STRIP.x + (n - 1) * (STRIP.w + STRIP.gap) + STRIP.w / 2, y: STRIP.y + STRIP.h / 2 });
// big sticky note for a part change (shown 0–1.5 s, then flies into its strip slot)
export const BANNER = (P, n) => `<div id="${P}banner" class="${P}banner" style="opacity:0;"><span>Phần ${n}</span><b>${PARTS[n - 1].title}</b></div>`;
export const TAG = (P, html, { id = "tag", show = false, top } = {}) => `<div id="${P}${id}" class="${P}tag" style="opacity:${show ? 1 : 0};${top != null ? `top:${top}px;` : ""}">${html}</div>`;
// "8:25 · Đọc tin nhắn nhóm" → the time in amber
export const timeTag = (t) => esc(t).replace(/^(\d{1,2}:\d{2})/, "<b>$1</b>");
export const FACT = (P, id, main, src, top, extra = "") => `<div id="${P}${id}" class="${P}fact" style="top:${top}px;opacity:0;${extra}">${main}${src ? `<small>${src}</small>` : ""}</div>`;
export const SIM = (P, show = true) => `<div id="${P}sim" class="${P}sim" style="opacity:${show ? 1 : 0};">Một ngày minh hoạ · mỗi nơi mỗi khác</div>`;

// ── frame template ────────────────────────────────────────────────────────────
// f: { n, id, css, world(P) → html inside the camera, hands(P) → html (screen space, own track),
//      overlay(P) → html, script(P, n, D) → GSAP statements; zoom0 {s,x,y} }
export function frameFile(f) {
  const n = f.n, P = `f${String(n).padStart(2, "0")}-`, D = scene(n).duration;
  const z = f.zoom0 ?? { s: 1, x: 540, y: 960 };
  return `<template>
<style>
${baseCss(P)}
${(f.css ?? "").replaceAll("$P", P)}
</style>
<div id="root" data-composition-id="${f.id}" data-width="${W}" data-height="${H}" data-duration="${D}">
  <div id="${P}ground" class="${P}ground clip" data-start="0" data-duration="${D}" data-track-index="0"></div>
  <div id="${P}zoom" class="${P}zoom clip" data-start="0" data-duration="${D}" data-track-index="1">
    <div id="${P}beat" style="position:absolute;inset:0;transform-origin:540px 960px;"><div id="${P}sw" style="position:absolute;inset:0;transform-origin:540px 960px;">${f.world(P)}</div></div>
  </div>
  <div id="${P}fg" class="${P}fg clip" data-start="0" data-duration="${D}" data-track-index="2">${f.hands ? f.hands(P) : ""}</div>
  <div id="${P}ov" class="${P}fg clip" data-layout-allow-overlap data-start="0" data-duration="${D}" data-track-index="3">${f.pov ? vignetteHtml(P) : ""}<div id="${P}vig" class="${P}vig"></div>${f.overlay ? f.overlay(P) : ""}<div id="${P}flash" class="${P}flash"></div>${f.pov ? blinkHtml(P, f.blinkClosed) : ""}</div>
</div>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
<script>
(function () {
  const P = "${P}";
  const $ = (s) => document.getElementById(P + s);
  const tl = gsap.timeline({ paused: true });
  const D = ${D};
  gsap.set($("zoom"), { scale: ${z.s}, transformOrigin: "${z.x}px ${z.y}px" });
  // channel motion language (assets/style.json → motion)
  const zoom = (sc, at, dur, ease) => tl.to($("zoom"), { scale: sc, duration: dur || 1.4, ease: ease || "sine.inOut" }, at);
  const origin = (x, y, at, dur) => dur ? tl.to($("zoom"), { transformOrigin: x + "px " + y + "px", duration: dur, ease: "sine.inOut" }, at) : tl.set($("zoom"), { transformOrigin: x + "px " + y + "px" }, at);
  const pop = (el, at, from) => tl.fromTo(el, { opacity: 0, scale: from == null ? 0.7 : from }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.6)" }, at);
  const fadeIn = (el, at, dur, dy) => tl.fromTo(el, { opacity: 0, y: dy == null ? 16 : dy }, { opacity: 1, y: 0, duration: dur || 0.4, ease: "power3.out" }, at);
  const fadeOut = (el, at, dur) => tl.to(el, { opacity: 0, duration: dur || 0.3, ease: "power2.in" }, at);
  const show = (el, at) => tl.set(el, { opacity: 1 }, at);
  const hide = (el, at) => tl.set(el, { opacity: 0 }, at);
  const flash = (color, at, peak, dur) => { tl.set($("flash"), { backgroundColor: color }, at); tl.fromTo($("flash"), { opacity: peak || 0.5 }, { opacity: 0, duration: dur || 0.35, ease: "power2.out", immediateRender: false }, at); };
  const shake = (at, amp, n) => { amp = amp || 12; n = n || 3; tl.fromTo($("beat"), { x: 0, y: 0 }, { x: amp, y: -amp * 0.6, duration: 0.035, repeat: 2 * n - 1, yoyo: true, ease: "none", immediateRender: false }, at); tl.set($("beat"), { x: 0, y: 0 }, at + 0.035 * 2 * n + 0.01); };
  // text written on left → right (marker / typing reveal)
  const write = (el, at, dur) => tl.fromTo(el, { clipPath: "inset(0 100% 0 0)", opacity: 1 }, { clipPath: "inset(0 0% 0 0)", duration: dur || 0.6, ease: "none" }, at);
  // whole numbers stepping evenly (no easing on numbers)
  const count = (el, from, to, t0, t1, fmt) => { const steps = Math.max(1, Math.round((t1 - t0) / 0.08)); for (let k = 0; k <= steps; k++) { const v = from + (to - from) * k / steps; tl.set(el, { textContent: fmt ? fmt(v) : String(Math.round(v)) }, t0 + (t1 - t0) * k / steps); } };
  // light a part in the corner strip
  const lightPart = (n, at) => { [1, 2, 3, 4].forEach(function (k) { if (k !== n) tl.to($("snl-" + k), { opacity: 0, duration: 0.3 }, at); }); tl.fromTo($("snl-" + n), { opacity: 0, scale: 1.25 }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.6)" }, at); };
  // part banner: up at 0, holds, then flies into its strip slot (narration runs under it)
  const banner = (n, slotX, slotY) => { tl.fromTo($("banner"), { opacity: 0, scale: 0.86, rotation: -6 }, { opacity: 1, scale: 1, rotation: -2, duration: 0.35, ease: "back.out(1.6)" }, 0.02); tl.to($("banner"), { x: slotX - 540, y: slotY - 790, scale: 0.2, opacity: 0, rotation: 0, duration: 0.55, ease: "power2.in" }, 1.35); lightPart(n, 1.5); };
${f.pov ? povJs(scene(n).start) + `
  ${f.sway ?? 'sway([$("sw"), $("hs")], [1, 1.3]);'}` : ""}
${f.script(P, n, D)}
  window.__timelines["${f.id}"] = tl;
})();
</script>
</template>
`;
}
