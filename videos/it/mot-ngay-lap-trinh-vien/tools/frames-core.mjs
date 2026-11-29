// Shared frame machinery for "mot-ngay-lap-trinh-vien": the frame registry (FR), the office frame
// builder used by every part-1 scene, the code-editor shortcut and the step pill of the software
// development life cycle (the small ring under the time tag). The scene generators live in
// tools/p1-*.mjs (part 1, one file per group of scenes) and tools/gen-frames.mjs (parts 2–4).

import { C, SB, SIM, STRIP_HTML, TAG, esc, r2, scene, timeTag } from "./common.mjs";
import { APPS, officeCss, officeJs, officeWorld } from "./office.mjs";
import { cursorHtml, handsPOV, nearCup, shoulderHand } from "./pov.mjs";

// every generator pushes { n, css(P), world(P), hands(P)?, overlay(P)?, script(P, n, D), zoom0?, pov?, sway?, blinkClosed? }
export const FR = [];
// the part-1 scene modules, in story order; each registers its frames on import and may export sfx(A, c, D, ve) for tools/sfx-plan.mjs
export const P1_MODULES = ["p1-open.mjs", "p1-cycle.mjs", "p1-flows.mjs", "p1-debug.mjs", "p1-day.mjs"];
export const OST = (n) => scene(n).onScreenText;
export const has = (id) => SB.scenes.some((s) => s.id === id);

export const CODE0 = [["", `<span class="$Pkw">function</span> kiemTraSo(so) {`], ["", `  <span class="$Pkw">return</span> so.length === 10;`], ["", "}"], ["", ""], ["", `<span class="$Pkw">function</span> dangNhap(so) {`], ["", "  guiMa(so);"], ["", "}"]];
export const ed = (P, opts) => APPS.editor(P, { ...opts, lines: opts.lines.map(([c, t]) => [c, t.replaceAll("$P", P)]) });

// ── the software development life cycle, then a step pill on each day scene ──────────────
export const SDLC_SRC = "Các bước theo IBM · mỗi mô hình gọi tên, chia bước khác nhau";
export const PHASES = ["Lập kế hoạch", "Phân tích yêu cầu", "Thiết kế", "Lập trình", "Kiểm thử", "Triển khai", "Bảo trì"];
// step index (0 = Bước 1) of each day scene, from the storyboard visuals; scenes not listed hide the pill.
// The life-cycle scenes (vong-doi, buoc-*) draw their own ring and never show the pill.
export const PHASE_OF = {
  "doc-yeu-cau": 1, "giai-phap": 2, "viet-code": 3, "tu-kiem-thu": 4, "trao-doi": 3, "hop-nhom": 0,
  "khach-bao": 6, "xem-log": 6, "chay-nhu-khach": 6, "ra-thu-pham": 6, "kiem-chung": 6, "sua-loi": 6, "tao-pr": 6,
};
const NO_PILL = new Set(["vong-doi", "buoc-1-2", "buoc-3-4", "buoc-5-7"]);
export const phaseOf = (n) => (n >= 1 && n <= SB.scenes.length ? PHASE_OF[scene(n).id] : undefined);
export const miniRing = (lit) => `<svg width="40" height="40" viewBox="-20 -20 40 40">${PHASES.map((_, i) => { const a = (i / PHASES.length) * 2 * Math.PI - Math.PI / 2; return `<circle cx="${r2(Math.cos(a) * 14)}" cy="${r2(Math.sin(a) * 14)}" r="${i === lit ? 6 : 4}" fill="${i === lit ? C.warn : "#56739A"}"/>`; }).join("")}</svg>`;
export const pillHtml = (P, id, ph, show) => `<div id="${P}${id}" class="${P}phase" style="opacity:${show ? 1 : 0};">${miniRing(ph)}<span>${ph < 0 ? "Vòng đời phát triển phần mềm" : `Bước ${ph + 1} · <b>${PHASES[ph]}</b>`}</span></div>`;
export const PHASE_CSS = `.$Pphase{position:absolute;left:0;right:0;margin:0 auto;width:fit-content;top:262px;display:flex;align-items:center;gap:12px;padding:6px 22px 6px 10px;border-radius:100px;background:#0B1424;border:2px solid rgba(242,169,59,0.7);font-size:28px;font-weight:700;color:${C.muted};white-space:nowrap;}
.$Pphase b{color:${C.warn};font-weight:800;}`;
// the pill of scene n: carried over from the previous scene's pill and cross-faded when the step changes
export const phaseOverlay = (P, n) => { if (NO_PILL.has(scene(n).id)) return ""; const ph = phaseOf(n), prev = phaseOf(n - 1); if (ph === undefined) return prev !== undefined ? pillHtml(P, "phOld", prev, true) : ""; return (prev !== undefined && prev !== ph ? pillHtml(P, "phOld", prev, true) : "") + pillHtml(P, "ph", ph, prev === ph); };
// fast = the frame opens on a blink: the old pill is already gone when the eyes open
export const phaseJs = (n, fast) => { if (NO_PILL.has(scene(n).id)) return ""; const ph = phaseOf(n), prev = phaseOf(n - 1); const out = fast ? `tl.set($("phOld"), { opacity: 0 }, 0);` : null; if (ph === undefined) return prev !== undefined ? out ?? `fadeOut($("phOld"), 0.1, 0.3);` : ""; if (prev === ph) return ""; const tIn = fast ? 0.06 : prev !== undefined ? 0.3 : 0.4; return (prev !== undefined ? out ?? `fadeOut($("phOld"), 0.15, 0.2);` : "") + `fadeIn($("ph"), ${tIn}, 0.35, -8); tl.fromTo("#" + P + "ph circle[r='6']", { scale: 1.8, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.4, ease: "back.out(1.6)" }, ${r2(tIn + 0.05)});`; };

// an office frame: tag = this scene's on-screen text, the previous tag fades out.
// A time jump between two office scenes is a blink: blinkOut closes the eyes at the end, blinkIn opens them.
// o: { tod, cup, menu [app, clock], screen(P), extra(P), css, overlay(P), script(P, n, D), zoom0, cam0, hands0,
//      tag (false = none), tagHtml, tagAt, tagOld ("prev" | text), strip, stripShown, sim, simShown, blinkIn, blinkOut }
export function office(n, o) {
  if (o.tagOld === "prev") o = { ...o, tagOld: OST(n - 1) };
  FR.push({
    n, css: (P) => officeCss(P) + (o.css ?? "") + PHASE_CSS,
    world: (P) => officeWorld(P, { tod: o.tod, cup: o.cup, screen: o.screen(P), menu: o.menu, extra: o.extra ? o.extra(P) : "" }),
    hands: (P) => handsPOV(P), zoom0: o.zoom0, pov: true, blinkClosed: o.blinkIn,
    overlay: (P) => cursorHtml(P) + nearCup(P) + shoulderHand(P) + `<div class="${P}scrim"></div>` + (o.strip === false ? "" : STRIP_HTML(P, 1, o.stripShown !== false)) + (o.sim === false ? "" : SIM(P, o.simShown !== false))
      + (o.tagOld ? TAG(P, timeTag(o.tagOld), { id: "tagOld", show: true }) : "") + (o.tag === false ? "" : TAG(P, o.tagHtml ?? timeTag(OST(n)))) + phaseOverlay(P, n) + (o.overlay ? o.overlay(P) : ""),
    script: (P, nn, D) => officeJs(o.cam0 ?? 0, o.hands0 ?? 0) + `
  ${o.tagOld ? (o.blinkIn ? `tl.set($("tagOld"), { opacity: 0 }, 0);` : `fadeOut($("tagOld"), 0, 0.18);`) : ""} ${o.tag === false ? "" : `fadeIn($("tag"), ${o.tagAt ?? (o.blinkIn ? 0.06 : o.tagOld ? 0.2 : 0.15)});`}
  ${phaseJs(nn, o.blinkIn)}
  ${o.blinkIn ? "blinkOpen(0.04, 0.24);" : ""}
  ${o.script(P, nn, D)}
  ${o.blinkOut ? `blinkClose(${r2(D - 0.16)}, 0.15);` : ""}`,
  });
}

// a stand-in for a scene whose generator isn't written yet (gen-frames refuses to write it unless ALLOW_PLACEHOLDERS=1)
export const placeholder = (n) => ({
  n, placeholder: true,
  world: (P) => `<div style="position:absolute;inset:0;background:#16263D;"></div>`,
  overlay: (P) => `<div style="position:absolute;left:80px;right:80px;top:520px;padding:40px;border-radius:26px;background:#0B1424;border:4px dashed ${C.warn};text-align:center;">
    <div style="font-size:40px;font-weight:800;color:${C.warn};">Cảnh ${n} · ${esc(scene(n).id)} · đang vẽ</div>
    <div style="margin-top:24px;font-size:36px;font-weight:600;line-height:1.35;">${esc(scene(n).narration)}</div></div>`,
  script: () => "",
});
