// The commute worlds for "mot-ngay-lap-trinh-vien" (scenes di-lam and vao-may), drawn for one half
// of a split screen (540 px wide):
//  - the motorbike: our view through the helmet at a red light, hands on the grips, mirrors, the
//    speedometer; houses, trees, other riders and the traffic light with its countdown ahead
//  - home in the morning: the bedroom (alarm on the phone by the bed, a POV hand switches it off)
//    and the table (phin coffee dripping into a glass, the laptop)
//  - the home desk for vao-may: the coffee glass beside the laptop whose lid our hand lifts
//  - the helmet on the office desk
// Same palette, skin and sleeve as pov.mjs. Everything is flat SVG.

import { C, SKIN, SKIN_D, r2 } from "./common.mjs";
import { handShape } from "./pov.mjs";

const SLEEVE = "#22385A", SLEEVE_D = "#16263D";
export const HALF = 540;

// a POV forearm and hand, wrist at (0,0), fingers up; place it with a transform on the wrapper
export const povArm = (P, { s = 1, curl = 0.55, len = 520 } = {}) => `
  <g transform="scale(${s})">
    <path d="M-62 -6 L62 -6 L120 ${len} L-112 ${len} Z" fill="${SLEEVE}"/>
    <path d="M-62 -6 L-20 -6 L-36 ${len} L-112 ${len} Z" fill="${SLEEVE_D}" opacity="0.6"/>
    <path d="M-68 40 L70 40" stroke="${C.teal}" stroke-opacity="0.55" stroke-width="16" stroke-linecap="round"/>
    ${handShape(P, SKIN, SKIN_D, "#F2C8A6", curl)}
  </g>`;

// ── the motorbike half ─────────────────────────────────────────────────────────
// one-point perspective, vanishing point VP; a "ray" is a line from VP to (xEnd, 1920)
export const VP = { x: 270, y: 790 };
const rayX = (xEnd, y) => r2(VP.x + (xEnd - VP.x) * (y - VP.y) / (1920 - VP.y));
// building fronts along the street: top line through (0,260), base line through (0,1240)
const tY = (x) => r2(VP.y - (VP.x - x) * (VP.y - 260) / VP.x);
const bY = (x) => r2(VP.y + (VP.x - x) * (1240 - VP.y) / VP.x);
const HOUSE = ["#3A5374", "#2E6A6A", "#5C6B82", "#8A6A4A", "#3E5F86", "#6B5A7A"];
function facades(side) {
  // x positions of the house edges, near → far (compressed towards VP)
  const xs = [-20, 70, 126, 166, 196, 218, 232];
  let out = "";
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1];
    // a house is a little shorter or taller than the line (varied roofs)
    const lift = [0, 40, -10, 25, 5, 15][i] * (1 - i / 8);
    const pts = [[a, tY(a) - lift], [b, tY(b) - lift * 0.7], [b, bY(b)], [a, bY(a)]];
    const m = side < 0 ? pts : pts.map(([x, y]) => [HALF - x, y]);
    out += `<polygon points="${m.map((p) => p.join(",")).join(" ")}" fill="${HOUSE[(i + (side > 0 ? 3 : 0)) % HOUSE.length]}"/>`;
    // a balcony band and a window per floor (two floors)
    for (const f of [0.28, 0.6]) {
      const ya = tY(a) - lift + (bY(a) - tY(a) + lift) * f, yb = tY(b) - lift * 0.7 + (bY(b) - tY(b) + lift * 0.7) * f;
      const ha = (bY(a) - tY(a)) * 0.16, hb = (bY(b) - tY(b)) * 0.16;
      const wa = a + (b - a) * 0.22, wb = a + (b - a) * 0.78;
      const yat = ya + (yb - ya) * 0.22, ybt = ya + (yb - ya) * 0.78, hat = ha + (hb - ha) * 0.22, hbt = ha + (hb - ha) * 0.78;
      const win = [[wa, yat], [wb, ybt], [wb, ybt + hbt], [wa, yat + hat]];
      const wm = side < 0 ? win : win.map(([x, y]) => [HALF - x, y]);
      out += `<polygon points="${wm.map((p) => p.map(r2).join(",")).join(" ")}" fill="#F5D9A8" fill-opacity="${f < 0.5 ? 0.35 : 0.22}"/>`;
      const rail = [[a, ya + ha * 1.05], [b, yb + hb * 1.05]];
      const rm = side < 0 ? rail : rail.map(([x, y]) => [HALF - x, y]);
      out += `<path d="M${r2(rm[0][0])} ${r2(rm[0][1])} L${r2(rm[1][0])} ${r2(rm[1][1])}" stroke="#0F1E33" stroke-opacity="0.45" stroke-width="${r2(4 - i * 0.5)}"/>`;
    }
  }
  return out;
}
const tree = (x, y, r) => `<g><rect x="${r2(x - r * 0.12)}" y="${r2(y - r * 0.2)}" width="${r2(r * 0.24)}" height="${r2(r * 1.3)}" fill="#3A2A1E"/><circle cx="${x}" cy="${r2(y - r * 0.55)}" r="${r}" fill="#2F7A5C"/><circle cx="${r2(x - r * 0.45)}" cy="${r2(y - r * 0.25)}" r="${r2(r * 0.7)}" fill="#3FB68B" fill-opacity="0.75"/><circle cx="${r2(x + r * 0.4)}" cy="${r2(y - r * 0.85)}" r="${r2(r * 0.55)}" fill="#3FB68B" fill-opacity="0.5"/></g>`;
// a rider seen from behind (stopped ahead of us), bottom of the rear wheel at (x, y)
const rider = (x, y, s, shirt, helmet) => `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="0" cy="4" rx="54" ry="10" fill="#050A14" opacity="0.35"/>
  <rect x="-13" y="-70" width="26" height="74" rx="11" fill="#0A1424"/>
  <path d="M-46 -84 L46 -84 L38 -60 L-38 -60 Z" fill="#16263D"/>
  <rect x="-16" y="-80" width="32" height="12" rx="4" fill="${C.err}"/>
  <path d="M-40 -88 C -44 -150 -30 -190 0 -192 C 30 -190 44 -150 40 -88 Z" fill="${shirt}"/>
  <path d="M-40 -170 L-70 -120 M40 -170 L70 -120" stroke="${shirt}" stroke-width="16" stroke-linecap="round"/>
  <path d="M-80 -118 L80 -118" stroke="#5C6B82" stroke-width="7" stroke-linecap="round"/>
  <circle cx="0" cy="-222" r="34" fill="${helmet}"/><path d="M-34 -222 C -34 -260 34 -260 34 -222" fill="${helmet}"/><rect x="-30" y="-214" width="60" height="10" rx="5" fill="#0F1E33" opacity="0.35"/>
</g>`;
// the light: three lamps (ids lt-r, lt-y, lt-g) and the countdown (id lt-n) to its left
const trafficLight = (P) => `
  <rect x="414" y="600" width="12" height="520" fill="#2C3A52"/>
  <rect x="380" y="548" width="74" height="214" rx="16" fill="#0A1424" stroke="#2C4262" stroke-width="4"/>
  <circle cx="417" cy="592" r="24" fill="#3A1E22"/><circle id="${P}lt-r" cx="417" cy="592" r="24" fill="${C.err}"/>
  <circle cx="417" cy="655" r="24" fill="#3A3220"/>
  <circle cx="417" cy="718" r="24" fill="#16352C"/><circle id="${P}lt-g" cx="417" cy="718" r="24" fill="${C.ok}" opacity="0"/>
  <circle id="${P}lt-rg" cx="417" cy="592" r="40" fill="${C.err}" opacity="0.22"/>
  <circle id="${P}lt-gg" cx="417" cy="718" r="40" fill="${C.ok}" opacity="0"/>
  <rect x="306" y="600" width="66" height="54" rx="8" fill="#0A1424" stroke="#2C4262" stroke-width="3"/>
  <text id="${P}lt-n" x="339" y="640" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="36" fill="${C.errText}">3</text>`;
export const bikeHalf = (P) => `
<div id="${P}bk" style="position:absolute;left:0;top:0;width:${HALF}px;height:1920px;overflow:hidden;">
<svg width="${HALF}" height="1920" viewBox="0 0 ${HALF} 1920" style="position:absolute;left:0;top:0;">
  <defs><linearGradient id="${P}bk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#23406A"/><stop offset="0.55" stop-color="#4E7A92"/><stop offset="1" stop-color="#F5D9A8"/></linearGradient>
    <radialGradient id="${P}bk-sun" cx="0.5" cy="0.95" r="0.6"><stop offset="0" stop-color="#F5EFE4" stop-opacity="0.55"/><stop offset="1" stop-color="#F5EFE4" stop-opacity="0"/></radialGradient></defs>
  <rect width="${HALF}" height="${VP.y + 20}" fill="url(#${P}bk-sky)"/>
  <rect width="${HALF}" height="${VP.y + 20}" fill="url(#${P}bk-sun)"/>
  <g fill="#5C6B82" fill-opacity="0.55">${[[150, 50], [182, 74], [214, 40], [246, 90], [282, 60], [318, 84], [352, 46]].map(([x, h]) => `<rect x="${x}" y="${VP.y - h}" width="30" height="${h}"/>`).join("")}</g>
  <polygon points="${rayX(-60, VP.y)},${VP.y} ${rayX(600, VP.y)},${VP.y} 620,1920 -80,1920" fill="#2C3A52"/>
  <polygon points="0,${bY(0)} ${VP.x},${VP.y} ${rayX(-60, 1920)},1920 -200,1920" fill="#46566E"/>
  <polygon points="${HALF},${bY(0)} ${VP.x},${VP.y} ${rayX(600, 1920)},1920 ${HALF + 200},1920" fill="#46566E"/>
  <g id="${P}bk-street">
    ${facades(-1)}${facades(1)}
    ${tree(40, 1060, 62)}${tree(150, 925, 34)}${tree(206, 852, 18)}${tree(505, 1070, 56)}${tree(392, 905, 26)}
    ${[[815, 828, 2], [850, 872, 3], [910, 950, 4], [1010, 1080, 6]].map(([a, b, w]) => `<polygon points="${VP.x - w / 2},${a} ${VP.x + w / 2},${a} ${VP.x + w},${b} ${VP.x - w},${b}" fill="#F5EFE4" fill-opacity="0.75"/>`).join("")}
    <polygon id="${P}bk-stop" points="${rayX(-60, 1166)},1166 ${rayX(600, 1166)},1166 ${rayX(600, 1192)},1192 ${rayX(-60, 1192)},1192" fill="#F5EFE4" fill-opacity="0.9"/>
    <g id="${P}bk-light">${trafficLight(P)}</g>
  </g>
  <g id="${P}bk-others">${rider(330, 1112, 0.62, "#B8772A", "#F5EFE4")}${rider(196, 1158, 0.78, "#3E6A8A", C.teal)}</g>
</svg>
<svg id="${P}bk-fg" width="${HALF}" height="1920" viewBox="0 0 ${HALF} 1920" style="position:absolute;left:0;top:0;overflow:visible;">
  <path d="M120 1442 L94 1182 M420 1442 L446 1182" stroke="#5C6B82" stroke-width="9" stroke-linecap="round"/>
  <g transform="rotate(-8 88 1160)"><ellipse cx="88" cy="1160" rx="50" ry="32" fill="#0A1424"/><ellipse cx="88" cy="1160" rx="42" ry="25" fill="#7FA3BC"/><path d="M60 1170 q 26 -20 56 -6" stroke="#F5EFE4" stroke-opacity="0.5" stroke-width="5" fill="none" stroke-linecap="round"/></g>
  <g transform="rotate(8 452 1160)"><ellipse cx="452" cy="1160" rx="50" ry="32" fill="#0A1424"/><ellipse cx="452" cy="1160" rx="42" ry="25" fill="#7FA3BC"/><path d="M424 1170 q 26 -20 56 -6" stroke="#F5EFE4" stroke-opacity="0.5" stroke-width="5" fill="none" stroke-linecap="round"/></g>
  <path d="M150 1640 L178 1478 C 220 1462 320 1462 362 1478 L390 1640 Z" fill="#16263D"/>
  <path d="M178 1478 C 220 1462 320 1462 362 1478" stroke="#F5EFE4" stroke-opacity="0.18" stroke-width="4" fill="none"/>
  <circle cx="270" cy="1540" r="50" fill="#0A1424" stroke="#5C6B82" stroke-width="5"/>
  ${[-120, -90, -60, -30, 0, 30, 60].map((a) => { const r = (a - 90) * Math.PI / 180; return `<path d="M${r2(270 + Math.cos(r) * 36)} ${r2(1540 + Math.sin(r) * 36)} L${r2(270 + Math.cos(r) * 44)} ${r2(1540 + Math.sin(r) * 44)}" stroke="#B8C4D3" stroke-width="4" stroke-linecap="round"/>`; }).join("")}
  <path id="${P}bk-needle" d="M270 1540 L270 1504" stroke="${C.warn}" stroke-width="6" stroke-linecap="round" transform="rotate(-120 270 1540)"/>
  <circle cx="270" cy="1540" r="7" fill="${C.warn}"/>
  <path d="M20 1446 Q 270 1486 520 1446" stroke="#5C6B82" stroke-width="20" fill="none" stroke-linecap="round"/>
  <rect x="238" y="1450" width="64" height="26" rx="8" fill="#2C3A52"/>
  <rect x="-10" y="1424" width="150" height="44" rx="20" fill="#0A1424" transform="rotate(-4 50 1446)"/>
  <rect x="400" y="1424" width="150" height="44" rx="20" fill="#0A1424" transform="rotate(4 490 1446)"/>
  <g transform="translate(58 1528) rotate(-6) scale(0.66)">${povArm(P, { curl: 0.24, len: 700 })}</g>
  <g transform="translate(${HALF - 58} 1528) rotate(6) scale(-0.66 0.66)">${povArm(P, { curl: 0.24, len: 700 })}</g>
</svg>
<svg width="${HALF}" height="1920" viewBox="0 0 ${HALF} 1920" style="position:absolute;left:0;top:0;">
  <path d="M0 0 H${HALF} V352 Q${HALF / 2} 168 0 352 Z" fill="#070D17"/>
  <path d="M${HALF} 352 Q${HALF / 2} 168 0 352" stroke="${C.warn}" stroke-opacity="0.7" stroke-width="7" fill="none"/>
  <path d="M0 352 Q 40 640 0 960 Z M${HALF} 352 Q ${HALF - 40} 640 ${HALF} 960 Z" fill="#070D17" opacity="0.85"/>
</svg>
</div>`;

// ── home in the morning (inner world 1080 wide: bedroom 0–540, table 540–1080) ───
const wallHome = (P, w) => `
  <defs><linearGradient id="${P}hm-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B4366"/><stop offset="1" stop-color="#1E3352"/></linearGradient>
    <radialGradient id="${P}hm-sun" cx="0.18" cy="0.3" r="0.7"><stop offset="0" stop-color="#F5D9A8" stop-opacity="0.32"/><stop offset="1" stop-color="#F5D9A8" stop-opacity="0"/></radialGradient>
    <linearGradient id="${P}hm-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FC9C2"/><stop offset="1" stop-color="#F5D9A8"/></linearGradient></defs>
  <rect width="${w}" height="1920" fill="url(#${P}hm-wall)"/>
  <rect width="${w}" height="1920" fill="url(#${P}hm-sun)"/>`;
// the phone on its stand by the bed: alarm 7:30, a red "Tắt" button (id al-btn), sound arcs (al-w0/1)
const alarmPhone = (P) => `
  <g id="${P}al-ph">
    <path d="M150 1176 L240 1176 L224 1150 L166 1150 Z" fill="#0A1424"/>
    <rect x="112" y="860" width="166" height="300" rx="24" fill="#070D17" stroke="#F5EFE4" stroke-opacity="0.2" stroke-width="3"/>
    <rect id="${P}al-scr" x="122" y="872" width="146" height="276" rx="16" fill="#12233A"/>
    <rect id="${P}al-glow" x="122" y="872" width="146" height="276" rx="16" fill="${C.warn}" opacity="0.18"/>
    <text x="195" y="912" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="700" font-size="21" fill="#B8C4D3">Báo thức</text>
    <text x="195" y="985" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="54" fill="#F5EFE4">7:30</text>
    <g id="${P}al-bell" transform="translate(195 1022)"><path d="M-14 8 C -14 -10 -10 -18 0 -18 C 10 -18 14 -10 14 8 L18 12 L-18 12 Z" fill="${C.warn}"/><circle cx="0" cy="16" r="4" fill="${C.warn}"/></g>
    <circle id="${P}al-btn" cx="195" cy="1094" r="34" fill="${C.err}"/>
    <text x="195" y="1102" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="22" fill="#FFF6F0">Tắt</text>
    <circle id="${P}al-ring" cx="195" cy="1094" r="34" fill="none" stroke="#F5EFE4" stroke-width="5" opacity="0"/>
  </g>
  <g id="${P}al-w0" fill="none" stroke="${C.warn}" stroke-width="6" stroke-linecap="round"><path d="M96 960 q -22 50 0 100"/><path d="M76 940 q -32 70 0 140"/></g>
  <g id="${P}al-w1" fill="none" stroke="${C.warn}" stroke-width="6" stroke-linecap="round"><path d="M294 960 q 22 50 0 100"/><path d="M314 940 q 32 70 0 140"/></g>`;
const phin = (P) => `
  <g id="${P}phin">
    <path d="M612 996 L708 996 L700 1176 L620 1176 Z" fill="#F5EFE4" fill-opacity="0.12"/>
    <clipPath id="${P}glass-clip"><path d="M614 1000 L706 1000 L699 1172 L621 1172 Z"/></clipPath>
    <g clip-path="url(#${P}glass-clip)">
      <rect id="${P}cf-lvl" x="600" y="1060" width="120" height="120" fill="#3B2416"/>
      <rect x="600" y="1146" width="120" height="30" fill="#F2E6CF"/>
    </g>
    <path d="M612 996 L708 996 L700 1176 L620 1176 Z" fill="none" stroke="#F5EFE4" stroke-opacity="0.6" stroke-width="4" stroke-linejoin="round"/>
    <rect x="598" y="984" width="124" height="12" rx="5" fill="#8796A9"/>
    <rect x="620" y="890" width="80" height="96" rx="6" fill="#B8C4D3"/>
    <path d="M620 920 h80 M620 950 h80" stroke="#8796A9" stroke-width="4"/>
    <path d="M614 890 C 614 858 706 858 706 890 Z" fill="#8796A9"/><rect x="652" y="852" width="16" height="12" rx="5" fill="#5C6B82"/>
    ${[0, 1, 2].map((k) => `<path id="${P}drop-${k}" d="M660 1004 c -5 8 -5 14 0 14 c 5 0 5 -6 0 -14 z" fill="#3B2416" opacity="0"/>`).join("")}
  </g>`;
export const homeHalf = (P) => `
<div id="${P}hm" style="position:absolute;left:0;top:0;width:${HALF}px;height:1920px;overflow:hidden;">
<div id="${P}hm-in" style="position:absolute;left:0;top:0;width:${HALF * 2}px;height:1920px;">
<svg width="${HALF * 2}" height="1920" viewBox="0 0 ${HALF * 2} 1920" style="position:absolute;left:0;top:0;">
  ${wallHome(P, HALF * 2)}
  <g transform="translate(0 0)">
    <rect x="40" y="400" width="300" height="400" rx="10" fill="url(#${P}hm-sky)"/>
    <circle cx="250" cy="700" r="56" fill="#F2C94C" fill-opacity="0.85"/>
    <path d="M190 400 V800 M40 600 H340" stroke="#F5EFE4" stroke-opacity="0.35" stroke-width="7"/>
    <rect x="40" y="400" width="300" height="400" rx="10" fill="none" stroke="#F5EFE4" stroke-opacity="0.35" stroke-width="7"/>
    <path d="M18 380 C 50 520 30 680 60 830 L 8 830 Z" fill="#2E6A6A"/><path d="M362 380 C 330 520 350 680 320 830 L 372 830 Z" fill="#2E6A6A"/>
    <rect x="0" y="366" width="380" height="16" rx="8" fill="#5C6B82"/>
    <path d="M60 830 L330 1500 L520 1500 L330 800 Z" fill="#F5D9A8" fill-opacity="0.07"/>
    <path d="M340 1170 C 420 1150 520 1150 560 1160 L560 1700 L360 1700 Z" fill="#2E6A6A"/>
    <path d="M380 1240 C 440 1230 500 1236 560 1250 M372 1340 C 440 1330 500 1340 560 1352" stroke="#F5EFE4" stroke-opacity="0.15" stroke-width="8" fill="none"/>
    <ellipse cx="470" cy="1140" rx="110" ry="44" fill="#F5EFE4" fill-opacity="0.85"/>
    <rect x="20" y="1176" width="320" height="34" rx="8" fill="#8A6A4A"/>
    <rect x="34" y="1210" width="292" height="360" fill="#5C4630"/>
    <path d="M34 1350 H326" stroke="#3E2E20" stroke-width="5"/><rect x="160" y="1270" width="40" height="12" rx="6" fill="#B8A07A"/>
    <g transform="translate(296 1176)"><rect x="-22" y="-14" width="44" height="14" rx="5" fill="#B8A07A"/><path d="M0 -14 V-82" stroke="#B8A07A" stroke-width="6"/><path d="M-36 -82 L36 -82 L24 -140 L-24 -140 Z" fill="#F5EFE4" fill-opacity="0.85"/></g>
    ${alarmPhone(P)}
  </g>
  <g>
    <rect x="860" y="560" width="200" height="14" rx="5" fill="#5C6B82"/>
    ${[[870, 70, "#3A5374"], [900, 90, C.teal], [932, 60, C.warn], [962, 84, "#5C6B82"], [996, 74, "#2E6A6A"]].map(([x, h, c]) => `<rect x="${x}" y="${560 - h}" width="26" height="${h}" rx="3" fill="${c}" fill-opacity="0.8"/>`).join("")}
    <path d="M540 1070 L1080 1070 L1080 1240 L540 1240 Z" fill="#8A6A4A"/>
    <path d="M540 1240 L1080 1240 L1080 1300 L540 1300 Z" fill="#5C4630"/>
    <rect x="540" y="1300" width="540" height="620" fill="#16263D"/>
    <rect x="800" y="1132" width="260" height="40" rx="10" fill="#3A5374"/><rect x="800" y="1132" width="260" height="10" rx="5" fill="#56739A"/>
    <ellipse cx="660" cy="1184" rx="112" ry="14" fill="#050A14" opacity="0.35"/>
    <g transform="translate(660 1180) scale(1.6) translate(-660 -1180)">${phin(P)}</g>
  </g>
</svg>
<div id="${P}hm-hand" style="position:absolute;left:0;top:0;transform:translate(470px,2150px) rotate(-24deg);transform-origin:0 0;">
  <svg width="10" height="10" style="overflow:visible;position:absolute;left:0;top:0;">${povArm(P, { curl: 0.5 })}</svg>
</div>
</div>
</div>`;

// ── home desk for vao-may (local 540 wide): coffee glass + laptop (lid id lp-lid lifts from the hinge) ──
export const LID = { x: 140, y: 1236, w: 230, h: 290 };     // hinge line y, open height
export const homeDesk = (P) => `
<div id="${P}hd" style="position:absolute;left:0;top:0;width:${HALF}px;height:1920px;overflow:hidden;">
<svg width="${HALF}" height="1920" viewBox="0 0 ${HALF} 1920" style="position:absolute;left:0;top:0;">
  ${wallHome(P, HALF).replace(/hm-/g, "hd-")}
  <rect x="300" y="430" width="200" height="14" rx="5" fill="#5C6B82"/>
  ${[[310, 70, "#3A5374"], [340, 90, C.teal], [372, 60, C.warn], [402, 84, "#5C6B82"], [436, 74, "#2E6A6A"]].map(([x, h, c]) => `<rect x="${x}" y="${430 - h}" width="26" height="${h}" rx="3" fill="${c}" fill-opacity="0.8"/>`).join("")}
  <path d="M0 1120 L${HALF} 1120 L${HALF} 1330 L0 1330 Z" fill="#8A6A4A"/>
  <path d="M0 1330 L${HALF} 1330 L${HALF} 1400 L0 1400 Z" fill="#5C4630"/>
  <rect x="0" y="1400" width="${HALF}" height="520" fill="#16263D"/>
  <ellipse cx="62" cy="1266" rx="56" ry="9" fill="#050A14" opacity="0.35"/>
  <clipPath id="${P}hd-gc"><path d="M22 1066 L102 1066 L96 1262 L28 1262 Z"/></clipPath>
  <g clip-path="url(#${P}hd-gc)"><rect x="10" y="1110" width="110" height="160" fill="#3B2416"/><rect x="10" y="1232" width="110" height="34" fill="#F2E6CF"/></g>
  <path d="M20 1062 L104 1062 L97 1264 L27 1264 Z" fill="#F5EFE4" fill-opacity="0.1" stroke="#F5EFE4" stroke-opacity="0.6" stroke-width="4" stroke-linejoin="round"/>
  <path d="M84 1040 L70 1180" stroke="#B8C4D3" stroke-width="6" stroke-linecap="round"/>
  <polygon points="${LID.x - 30},1310 ${LID.x + LID.w + 30},1310 ${LID.x + LID.w + 4},${LID.y} ${LID.x - 4},${LID.y}" fill="#3A5374"/>
  <polygon points="${LID.x - 30},1310 ${LID.x + LID.w + 30},1310 ${LID.x + LID.w + 26},1318 ${LID.x - 26},1318" fill="#22344F"/>
  ${[0, 1, 2].map((r) => `<path d="M${LID.x + 10 - r * 6} ${LID.y + 18 + r * 16} H${LID.x + LID.w - 10 + r * 6}" stroke="#16263D" stroke-width="9" stroke-dasharray="14 6"/>`).join("")}
  <polygon id="${P}lp-cover" points="${LID.x - 22},1304 ${LID.x + LID.w + 22},1304 ${LID.x + LID.w},${LID.y - 4} ${LID.x},${LID.y - 4}" fill="#56739A" stroke="#8796A9" stroke-opacity="0.5" stroke-width="3"/>
  <g id="${P}lp-lid" transform="translate(0 ${r2(LID.y * 0.95)}) scale(1 0.05)">
    <rect x="${LID.x}" y="${LID.y - LID.h}" width="${LID.w}" height="${LID.h}" rx="12" fill="#56739A"/>
    <rect x="${LID.x + 12}" y="${LID.y - LID.h + 12}" width="${LID.w - 24}" height="${LID.h - 30}" rx="6" fill="#0A1424"/>
    <g id="${P}lp-on" opacity="0">
      <rect x="${LID.x + 12}" y="${LID.y - LID.h + 12}" width="${LID.w - 24}" height="${LID.h - 30}" rx="6" fill="#1E5F7A"/>
      <rect x="${LID.x + 30}" y="${LID.y - LID.h + 40}" width="120" height="76" rx="6" fill="#F5EFE4" fill-opacity="0.85"/>
      <rect x="${LID.x + 70}" y="${LID.y - LID.h + 132}" width="120" height="76" rx="6" fill="${C.teal}" fill-opacity="0.9"/>
      <rect x="${LID.x + 12}" y="${LID.y - 46}" width="${LID.w - 24}" height="28" fill="#0A1424" fill-opacity="0.6"/>
    </g>
  </g>
  <radialGradient id="${P}lp-g" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#7FD4F0" stop-opacity="0.35"/><stop offset="1" stop-color="#7FD4F0" stop-opacity="0"/></radialGradient>
  <ellipse id="${P}lp-glow" cx="${LID.x + LID.w / 2}" cy="${LID.y - 140}" rx="260" ry="240" fill="url(#${P}lp-g)" opacity="0"/>
</svg>
<div id="${P}hd-hand" style="position:absolute;left:0;top:0;transform:translate(330px,2150px) rotate(-8deg);transform-origin:0 0;">
  <svg width="10" height="10" style="overflow:visible;position:absolute;left:0;top:0;">${povArm(P, { curl: 0.45 })}</svg>
</div>
<div id="${P}hd-dim" style="position:absolute;inset:0;background:#04080F;opacity:0;"></div>
</div>`;

// the motorbike helmet left on the office desk (world coordinates, inside the office pan)
export const deskHelmet = (P, x = 300, y = 1250) => `
<svg id="${P}helmet" width="240" height="220" viewBox="0 0 240 220" style="position:absolute;left:${x}px;top:${y - 200}px;overflow:visible;">
  <ellipse cx="120" cy="196" rx="104" ry="14" fill="#050A14" opacity="0.45"/>
  <path d="M20 190 C 10 90 60 22 130 22 C 196 22 232 80 226 150 L 210 190 Z" fill="${C.warn}"/>
  <path d="M34 150 C 60 120 140 112 214 128 L 210 176 C 150 160 80 162 30 180 Z" fill="#0F1E33" fill-opacity="0.85"/>
  <path d="M60 60 C 90 36 150 34 180 56" stroke="#F5EFE4" stroke-opacity="0.45" stroke-width="10" fill="none" stroke-linecap="round"/>
  <path d="M30 186 C 20 204 60 210 70 190" stroke="#0A1424" stroke-width="7" fill="none"/>
</svg>`;
