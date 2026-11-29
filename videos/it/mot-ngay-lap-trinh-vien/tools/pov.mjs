// First-person camera kit for "mot-ngay-lap-trinh-vien" (owner feedback 2026-11-02: the POV
// didn't feel like looking through one's own eyes). Shared by every world:
//  - forearms and hands in perspective, with contact shadows and the screen's light on them
//  - a living camera: a slow head sway that is a function of absolute video time (so it never
//    jumps at a cut), head turns with a small dip and roll, and blinks for time jumps
//  - depth: the far wall slightly out of focus, a soft vignette
//  - hands that do things: a mouse cursor that clicks, a coffee cup lifted to the mouth,
//    a colleague's hand on our shoulder

import { C, SKIN, SKIN_D, r2 } from "./common.mjs";

const SKIN_L = "#F2C8A6";   // lit edge (screen light)
const SLEEVE = "#22385A", SLEEVE_D = "#16263D";

// a hand seen from behind (back of the hand), drawn around the wrist at (0,0) with the fingers
// pointing up; the thumb is on the right (a left hand). Mirror it for a right hand.
export const handShape = (P, skin = SKIN, skinD = SKIN_D, skinL = SKIN_L, curl = 0.55) => `
  <path d="M-52 2 C -62 -40 -70 -95 -66 -138 C -40 -152 40 -156 66 -142 C 72 -98 66 -40 52 2 Z" fill="${skin}" stroke="${skinD}" stroke-width="3"/>
  ${[[-50, 70, -9], [-17, 90, -3], [17, 96, 2], [50, 84, 8]].map(([x, L, rot]) => { const len = L * curl, tip = Math.round(len * 0.42); return `<g transform="rotate(${rot} ${x} -138)"><rect x="${x - 15}" y="${-138 - len}" width="30" height="${len + 20}" rx="15" fill="${skin}" stroke="${skinD}" stroke-width="3"/><rect x="${x - 13}" y="${-138 - len - 2}" width="26" height="${tip + 6}" rx="13" fill="${skinD}" opacity="0.55"/><path d="M${x - 9} ${-138 - len + tip + 6} h18" stroke="${skinL}" stroke-width="4" stroke-linecap="round" opacity="0.7"/></g>`; }).join("")}
  <g transform="rotate(48 60 -62)"><rect x="44" y="-150" width="32" height="96" rx="16" fill="${skin}" stroke="${skinD}" stroke-width="3"/></g>
  ${[-48, -16, 16, 48].map((x) => `<ellipse cx="${x}" cy="-136" rx="9" ry="5" fill="${skinD}" opacity="0.35"/>`).join("")}
  <path d="M-58 -128 C -30 -146 30 -148 60 -132" stroke="${skinL}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.5"/>`;
// forearm + hand resting on the keyboard: wrist at (x, y), leaning inwards by `lean` degrees
const armAt = (P, x, y, lean) => `
  <ellipse cx="${x + lean * 2}" cy="${y - 60}" rx="120" ry="40" fill="#050A14" opacity="0.35" filter="url(#${P}soft)"/>
  <g transform="translate(${x} ${y}) rotate(${lean})">
    <path d="M-62 -6 L62 -6 L150 430 L-130 430 Z" fill="${SLEEVE}"/>
    <path d="M-62 -6 L-20 -6 L-40 430 L-130 430 Z" fill="${SLEEVE_D}" opacity="0.6"/>
    <path d="M-70 40 L72 40" stroke="${C.teal}" stroke-opacity="0.55" stroke-width="16" stroke-linecap="round"/>
    ${handShape(P)}
  </g>`;
export const handsPOV = (P, { pen = true } = {}) => `
<div id="${P}hs" style="position:absolute;left:0;top:0;width:1080px;height:2020px;">
<svg width="1080" height="2020" viewBox="0 0 1080 2020" style="position:absolute;left:0;top:0;overflow:visible;">
  <defs><filter id="${P}soft" x="-40%" y="-80%" width="180%" height="260%"><feGaussianBlur stdDeviation="16"/></filter></defs>
  <g id="${P}hand-l">${armAt(P, 340, 1610, 12)}</g>
  <g id="${P}hand-r"><g transform="translate(1080 0) scale(-1 1)">${armAt(P, 340, 1610, 12)}</g>${pen ? `<g id="${P}pen" opacity="0"><path d="M700 1450 L640 1250" stroke="${C.warn}" stroke-width="16" stroke-linecap="round"/><path d="M640 1250 l-8 -26 18 8 z" fill="#0F1E33"/></g>` : ""}</g>
</svg></div>`;

// the coffee mug lifted to the mouth (screen space, big and close: it covers the lower part of the view)
export const nearCup = (P) => `
<div id="${P}ncup" style="position:absolute;left:520px;top:1180px;width:520px;height:760px;opacity:0;">
<svg width="520" height="760" viewBox="0 0 520 760" style="position:absolute;left:0;top:0;overflow:visible;">
  ${[0, 1, 2].map((k) => `<path id="${P}nst-${k}" d="M${150 + k * 70} 150 c -26 -50 26 -80 0 -130" stroke="#F5EFE4" stroke-opacity="0.35" stroke-width="16" fill="none" stroke-linecap="round"/>`).join("")}
  <path d="M520 1000 L640 780 L470 640 L330 760 Z" fill="${SLEEVE}"/>
  <path d="M400 330 c 120 0 120 170 0 170" stroke="#F5EFE4" stroke-width="40" fill="none"/>
  <rect x="80" y="260" width="340" height="420" rx="54" fill="#F5EFE4"/>
  <rect x="80" y="260" width="340" height="56" rx="28" fill="#6B4E2E"/>
  <path d="M140 450 h220" stroke="${C.teal}" stroke-width="26" stroke-linecap="round"/>
  <g transform="translate(470 640) rotate(-62) scale(1.35)">${handShape(P, SKIN, SKIN_D, SKIN_L, 0.75)}</g>
</svg></div>`;

// mouse cursor over the monitor (screen space)
export const cursorHtml = (P) => `<div id="${P}cur" style="position:absolute;left:0;top:0;opacity:0;"><div id="${P}curr" style="position:absolute;left:-30px;top:-30px;width:60px;height:60px;border-radius:50%;border:5px solid ${C.teal};opacity:0;"></div><svg width="54" height="64" viewBox="0 0 24 28" style="position:absolute;left:0;top:0;"><path d="M2 2 L2 22 L8 16 L12 26 L16 24 L12 14 L20 14 Z" fill="#F5EFE4" stroke="#0F1E33" stroke-width="1.6" stroke-linejoin="round"/></svg></div>`;

// a colleague's hand landing on our right shoulder (bottom-right corner of the view, big and close)
export const shoulderHand = (P, sleeve = "#1E4E5C", skin = "#C98F68", skinD = "#AE7652") => `
<div id="${P}tap" style="position:absolute;left:560px;top:1100px;width:600px;height:840px;opacity:0;">
<svg width="600" height="840" viewBox="0 0 600 840" style="position:absolute;left:0;top:0;overflow:visible;">
  <g transform="translate(470 330) rotate(-128) scale(1.7)">
    <path d="M-62 -6 L62 -6 L120 300 L-110 300 Z" fill="${sleeve}" transform="rotate(180)"/>
    ${handShape(P, skin, skinD, "#E2B08A", 1)}
  </g>
</svg></div>`;

// eyelids for blinks; closed, they overlap by more than their curved edges, so no corner of the view shows
export const blinkHtml = (P, closed = false) => `
<div id="${P}lidt" style="position:absolute;left:-60px;right:-60px;top:-40px;height:1150px;background:#04080F;border-radius:0 0 50% 50% / 0 0 120px 120px;transform-origin:50% 0%;transform:scaleY(${closed ? 1 : 0});"></div>
<div id="${P}lidb" style="position:absolute;left:-60px;right:-60px;bottom:-40px;height:1150px;background:#04080F;border-radius:50% 50% 0 0 / 120px 120px 0 0;transform-origin:50% 100%;transform:scaleY(${closed ? 1 : 0});"></div>`;
export const vignetteHtml = (P) => `<div id="${P}pvig" style="position:absolute;inset:0;background:radial-gradient(ellipse 75% 62% at 50% 46%, rgba(4,8,15,0) 60%, rgba(4,8,15,0.5) 100%);pointer-events:none;"></div>`;

// GSAP helpers (inserted into a frame script; `S` = the frame's start in the whole video)
export const povJs = (S) => `
  // head sway: a smooth curve of absolute video time sampled every 0.3 s, so cuts never jump
  const swayAt = (t) => { const a = ${S} + t; return { x: 5 * Math.sin(a * 1.7) + 2 * Math.sin(a * 3.3 + 1), y: 4 * Math.sin(a * 1.3 + 2) + 1.5 * Math.sin(a * 2.9), rotation: 0.3 * Math.sin(a * 1.1 + 0.5) }; };
  // phs = a time offset per element (a hand-held phone drifts on its own, out of step with the head)
  const sway = (els, amps, phs) => { els.forEach(function (el, k) { if (!el) return; const m = amps[k], p = phs ? phs[k] : 0; const v0 = swayAt(p); gsap.set(el, { x: v0.x * m, y: v0.y * m, rotation: v0.rotation * m }); for (let t = 0; t < D; t += 0.3) { const v = swayAt(Math.min(D, t + 0.3) + p); tl.to(el, { x: v.x * m, y: v.y * m, rotation: v.rotation * m, duration: Math.min(0.3, D - t), ease: "none" }, t); } }); };
  // blink: lids close and open (close only / open only at a cut)
  const blinkClose = (at, dur) => { tl.to([$("lidt"), $("lidb")], { scaleY: 1, duration: dur || 0.12, ease: "power2.in" }, at); };
  const blinkOpen = (at, dur) => { tl.to([$("lidt"), $("lidb")], { scaleY: 0, duration: dur || 0.2, ease: "power2.out" }, at); };
  const blink = (at) => { blinkClose(at, 0.1); blinkOpen(at + 0.16, 0.18); };
  // head turn: a small dip and roll on top of the pan
  const headTurn = (at, dur, dir) => { tl.to($("zoom"), { y: 22, rotation: dir * 1.4, duration: dur / 2, ease: "sine.in" }, at); tl.to($("zoom"), { y: 0, rotation: 0, duration: dur / 2, ease: "sine.out" }, at + dur / 2); };
  // mouse: move the cursor (screen coords), click with a ripple; the right hand follows a little
  const curTo = (x, y, at, dur, ease) => { tl.to($("cur"), { x: x, y: y, duration: dur || 0.45, ease: ease || "power2.inOut" }, at); tl.to($("hand-r"), { x: (x - 700) * 0.06, y: (y - 700) * 0.03, duration: dur || 0.45, ease: ease || "power2.inOut" }, at); };
  const click = (at) => { tl.fromTo($("curr"), { opacity: 1, scale: 0.4 }, { opacity: 0, scale: 1.4, duration: 0.35, ease: "power2.out", immediateRender: false }, at); tl.to($("hand-r"), { y: "+=6", duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut" }, at); };
  // sip: the right hand leaves the keyboard, the mug comes up close, the head tips down a touch
  const sip = (at) => { tl.to($("hand-r"), { x: 140, y: 260, duration: 0.3, ease: "power2.in" }, at); tl.set($("cup"), { opacity: 0 }, at + 0.25);
    tl.fromTo($("ncup"), { opacity: 1, x: 180, y: 420, scale: 0.7, rotation: 8 }, { x: -40, y: -60, scale: 1, rotation: -6, duration: 0.45, ease: "power2.out", immediateRender: false }, at + 0.25);
    tl.to($("zoom"), { y: -26, duration: 0.45, ease: "sine.inOut" }, at + 0.3);
    tl.to($("ncup"), { x: 180, y: 420, scale: 0.7, rotation: 8, duration: 0.4, ease: "power2.in" }, at + 1.25); tl.set($("ncup"), { opacity: 0 }, at + 1.65); tl.set($("cup"), { opacity: 1 }, at + 1.62);
    tl.to($("zoom"), { y: 0, duration: 0.45, ease: "sine.inOut" }, at + 1.25);
    tl.to($("hand-r"), { x: 0, y: 0, duration: 0.35, ease: "power2.out" }, at + 1.6);
    [0, 1, 2].forEach(function (k) { tl.fromTo($("nst-" + k), { y: 0, opacity: 0 }, { y: -50, opacity: 0.8, duration: 0.6, ease: "sine.out", immediateRender: false }, at + 0.5 + k * 0.18); tl.to($("nst-" + k), { opacity: 0, duration: 0.3 }, at + 1.1 + k * 0.18); }); };
  // a hand on the shoulder: slides in from the bottom-right, presses twice, leaves
  const tap = (at, hold) => { tl.fromTo($("tap"), { opacity: 1, x: 300, y: 200 }, { x: 0, y: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, at);
    tl.to($("tap"), { y: 14, duration: 0.09, yoyo: true, repeat: 3, ease: "sine.inOut" }, at + 0.3); tl.to($("zoom"), { x: -8, y: 6, duration: 0.09, yoyo: true, repeat: 3, ease: "sine.inOut" }, at + 0.3);
    tl.to($("tap"), { x: 320, y: 220, opacity: 0, duration: 0.3, ease: "power2.in" }, at + (hold || 0.8)); };`;

export const povCss = `
.$Pwallblur{filter:blur(1.8px);}
`;
