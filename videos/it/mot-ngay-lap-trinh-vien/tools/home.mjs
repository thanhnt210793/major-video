// The phone world for "mot-ngay-lap-trinh-vien" (parts 2 and 4): at a study desk at night, our two
// hands hold a phone (assets/2d/devices/smartphone.svg geometry) with the chat with "Em họ", the
// room around it slightly out of focus. The cousin's questions arrive as bubbles; the answers go
// out as illustrated cards.
// Each part's chat is one column of items at fixed y positions; a frame reveals its new items and
// scrolls the column so the newest item sits in view.

import { C, SKIN, SKIN_D, W, H, esc, r2, tick } from "./common.mjs";

export const PH = { x: 196, y: 176, w: 688, h: 1388 };       // phone screen (assets/2d/devices/smartphone.svg)
export const VIEW = { top: 176, h: 1130 };                     // message viewport inside the screen
const COL_W = PH.w;

// ── the cousin (a secondary-school student), used in the chat header and the video call ───
export const cousinFace = (P, id, size, mood = "neutral") => `
<svg id="${P}${id}" width="${size}" height="${size}" viewBox="0 0 200 200">
  <circle cx="100" cy="100" r="100" fill="#2E6A6A"/>
  <path d="M30 200 C 36 150 66 132 100 130 C 134 132 164 150 170 200 Z" fill="#F5EFE4"/>
  <rect x="86" y="112" width="28" height="30" rx="10" fill="${SKIN}"/>
  <ellipse cx="100" cy="88" rx="50" ry="54" fill="${SKIN}" stroke="${SKIN_D}" stroke-width="2"/>
  <path d="M48 84 C 44 36 80 26 104 28 C 140 30 158 52 152 86 C 140 64 124 56 100 58 C 80 58 62 66 48 84 Z" fill="#1A1412"/>
  <g id="${P}${id}-eyes"><ellipse cx="82" cy="92" rx="6" ry="8" fill="#1A1412"/><ellipse cx="118" cy="92" rx="6" ry="8" fill="#1A1412"/></g>
  <g id="${P}${id}-brows" ${mood === "worried" ? `transform="translate(0 2)"` : ""}><path d="${mood === "worried" ? "M70 78 l20 -6 M130 78 l-20 -6" : "M70 76 q12 -8 24 0 M106 76 q12 -8 24 0"}" stroke="#1A1412" stroke-width="4" fill="none" stroke-linecap="round"/></g>
  <path id="${P}${id}-mouth" d="${mood === "worried" ? "M88 122 q12 -8 24 0" : "M86 116 q14 14 28 0"}" stroke="#7A3B2E" stroke-width="5" fill="none" stroke-linecap="round"/>
  <ellipse id="${P}${id}-wow" cx="100" cy="120" rx="9" ry="11" fill="#7A3B2E" opacity="0"/>
  <ellipse cx="70" cy="110" rx="9" ry="5" fill="#E5534B" fill-opacity="0.25"/><ellipse cx="130" cy="110" rx="9" ry="5" fill="#E5534B" fill-opacity="0.25"/>
</svg>`;

// round reaction stickers the cousin sends (drawn, no emoji)
export const STICKERS = {
  worried: `<svg width="190" height="190" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="${C.warn}"/><path d="M28 36 l14 -6 M72 36 l-14 -6" stroke="#0F1E33" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="36" cy="48" rx="5" ry="7" fill="#0F1E33"/><ellipse cx="64" cy="48" rx="5" ry="7" fill="#0F1E33"/><path d="M34 72 q16 -12 32 0" stroke="#0F1E33" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M80 30 c 6 8 8 14 2 18 c -6 -2 -6 -10 -2 -18 z" fill="#7FD4F0"/></svg>`,
  surprised: `<svg width="190" height="190" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="${C.warn}"/><path d="M27 32 q9 -7 18 0 M55 32 q9 -7 18 0" stroke="#0F1E33" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="36" cy="46" r="6" fill="#0F1E33"/><circle cx="64" cy="46" r="6" fill="#0F1E33"/><ellipse cx="50" cy="70" rx="9" ry="11" fill="#0F1E33"/></svg>`,
  sparkle: `<svg width="190" height="190" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="${C.warn}"/>${[[35, 46], [65, 46]].map(([x, y]) => `<path d="M${x} ${y - 11} L${x + 3.5} ${y - 3.5} L${x + 11} ${y} L${x + 3.5} ${y + 3.5} L${x} ${y + 11} L${x - 3.5} ${y + 3.5} L${x - 11} ${y} L${x - 3.5} ${y - 3.5} Z" fill="#F5EFE4" stroke="#0F1E33" stroke-width="2.5" stroke-linejoin="round"/>`).join("")}<path d="M32 66 q18 18 36 0 z" fill="#0F1E33"/></svg>`,
};

// ── card illustrations (560×240) ──────────────────────────────────────────────
const person = (x, y, s, fill = C.muted, head = C.text) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-58" r="16" fill="${head}"/><path d="M-20 0 C -20 -30 -12 -38 0 -38 C 12 -38 20 -30 20 0 Z" fill="${fill}"/></g>`;
export const ILLU = {
  chip: (P) => `<svg viewBox="0 0 560 240" width="560" height="240">
    <g transform="translate(280 120)">
      ${[-1, 1].map((sx) => [-36, -12, 12, 36].map((d) => `<rect x="${sx * 88 - 9}" y="${d - 5}" width="18" height="10" rx="3" fill="#8796A9"/><rect x="${d - 5}" y="${sx * 88 - 9}" width="10" height="18" rx="3" fill="#8796A9"/>`).join("")).join("")}
      <rect id="${P}chipbody" x="-72" y="-72" width="144" height="144" rx="20" fill="${C.teal}"/>
      <rect x="-44" y="-44" width="88" height="88" rx="12" fill="#0B1424" fill-opacity="0.35"/>
      <text x="0" y="14" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="40" fill="#F5EFE4">AI</text>
    </g>
    <g id="${P}spark">${[[400, 60, 1], [440, 150, 0.7], [140, 70, 0.8], [120, 170, 0.6]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z" fill="${C.warn}"/>`).join("")}</g>
  </svg>`,
  door: (P, it = {}) => `<svg viewBox="0 0 560 240" width="560" height="240">
    <g id="${P}qmore" opacity="${it.shown ? 1 : 0}">${[0, 1, 2, 3, 4].map((i) => person(357 - i * 66, 196, 0.95, "#3A5374", "#8796A9")).join("")}</g>
    <rect x="440" y="30" width="70" height="200" rx="8" fill="#0B1424" stroke="${C.warn}" stroke-width="5"/><circle cx="496" cy="132" r="5" fill="${C.warn}"/>
    <rect x="20" y="226" width="520" height="6" rx="3" fill="#3A5374"/>
    <g id="${P}queue">${[0, 1, 2, 3, 4, 5].map((i) => person(390 - i * 66, 226, 1.15, i === 0 ? C.teal : "#5C6B82")).join("")}</g>
  </svg>`,
  hourglass: (P) => `<svg viewBox="0 0 560 240" width="560" height="240">
    <g id="${P}hg" transform="translate(200 120)"><path d="M-50 -100 H50 M-50 100 H50" stroke="#F5EFE4" stroke-width="10" stroke-linecap="round"/>
      <path d="M-40 -94 C -40 -30 -8 -14 0 0 C 8 -14 40 -30 40 -94 Z M-40 94 C -40 30 -8 14 0 0 C 8 14 40 30 40 94 Z" fill="none" stroke="#B8C4D3" stroke-width="5"/>
      <path d="M-26 -60 C -18 -30 -6 -14 0 -4 C 6 -14 18 -30 26 -60 Z" fill="${C.warn}"/><path d="M-30 90 C -24 70 -8 62 0 60 C 8 62 24 70 30 90 Z" fill="${C.warn}"/></g>
    <g transform="translate(380 40)"><rect x="0" y="0" width="100" height="110" rx="18" fill="#3A5374"/><rect x="-10" y="104" width="120" height="26" rx="10" fill="#5C6B82"/><path d="M10 130 L0 196 M100 130 L110 196 M55 130 V196" stroke="#5C6B82" stroke-width="10" stroke-linecap="round"/></g>
    <path d="M460 40 c 6 10 10 18 2 24 c -8 -2 -8 -12 -2 -24 z" fill="#7FD4F0"/>
  </svg>`,
  trophy: (P) => `<svg viewBox="0 0 560 240" width="560" height="240">
    <g transform="translate(280 0)"><path d="M-70 30 H70 V70 C 70 130 30 150 0 150 C -30 150 -70 130 -70 70 Z" fill="${C.warn}"/>
      <path d="M-70 50 C -120 50 -120 110 -60 112 M70 50 C 120 50 120 110 60 112" stroke="${C.warn}" stroke-width="12" fill="none"/>
      <rect x="-14" y="148" width="28" height="40" fill="${C.warn}"/><rect x="-56" y="186" width="112" height="30" rx="8" fill="#B8772A"/>
      <path id="${P}shine" d="M-40 40 L-20 40 L-50 140 L-70 140 Z" fill="#FFFFFF" fill-opacity="0.45"/></g>
  </svg>`,
  magnifier: (P) => `<svg viewBox="0 0 560 240" width="560" height="240">
    <g transform="translate(150 20)"><rect width="200" height="210" rx="14" fill="#F5EFE4"/><circle cx="52" cy="54" r="26" fill="#8796A9"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${i < 1 ? 92 : 24}" y="${40 + i * 30 + (i ? 30 : 0)}" width="${i < 1 ? 84 : 150 - (i % 2) * 40}" height="12" rx="6" fill="#B8C4D3"/>`).join("")}</g>
    <g id="${P}mag" transform="translate(300 110)"><circle cx="0" cy="0" r="56" fill="#14B8A6" fill-opacity="0.18" stroke="${C.teal}" stroke-width="12"/><path d="M40 40 L92 92" stroke="${C.teal}" stroke-width="18" stroke-linecap="round"/></g>
  </svg>`,
  homework: (P) => `<svg viewBox="0 0 560 240" width="560" height="240">
    <path id="${P}bolt" d="M120 20 L70 130 H112 L92 220 L168 96 H124 L150 20 Z" fill="${C.warn}"/>
    <g transform="translate(250 70)"><path d="M0 70 L60 20 L120 70 V160 H0 Z" fill="#3A5374"/><rect x="44" y="100" width="34" height="60" fill="#0B1424"/></g>
    <g transform="translate(420 30)"><rect width="110" height="200" rx="6" fill="#5C6B82"/>${[0, 1, 2, 3].map((r) => [0, 1].map((c) => `<rect x="${18 + c * 46}" y="${20 + r * 44}" width="28" height="26" fill="#F5EFE4" fill-opacity="0.55"/>`).join("")).join("")}</g>
    <path id="${P}hwpath" d="M372 150 C 390 150 400 150 418 150" stroke="${C.teal}" stroke-width="7" stroke-dasharray="10 10" fill="none"/>
  </svg>`,
  fork: (P) => `<svg viewBox="0 0 560 240" width="560" height="240">
    <circle cx="70" cy="120" r="16" fill="${C.teal}"/>
    ${[[-80, "M86 120 C 200 120 230 40 380 40"], [0, "M86 120 H380"], [80, "M86 120 C 200 120 230 200 380 200"]].map(([, d], i) => `<path id="${P}fk-${i}" d="${d}" stroke="${C.teal}" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="340" stroke-dashoffset="340"/>`).join("")}
    <g id="${P}fki-0" opacity="0" transform="translate(410 10)"><rect width="56" height="60" rx="6" fill="#5C6B82"/><rect x="10" y="12" width="14" height="12" fill="#F5EFE4" fill-opacity="0.6"/><rect x="32" y="12" width="14" height="12" fill="#F5EFE4" fill-opacity="0.6"/><rect x="10" y="34" width="14" height="12" fill="#F5EFE4" fill-opacity="0.6"/><rect x="32" y="34" width="14" height="12" fill="#F5EFE4" fill-opacity="0.6"/></g>
    <g id="${P}fki-1" opacity="0" transform="translate(410 92)"><rect width="66" height="48" rx="8" fill="#B8772A"/><rect x="22" y="-10" width="22" height="12" rx="4" fill="none" stroke="#B8772A" stroke-width="5"/></g>
    <g id="${P}fki-2" opacity="0" transform="translate(410 170)"><rect width="70" height="44" rx="6" fill="#3A5374"/><rect x="-8" y="44" width="86" height="8" rx="4" fill="#5C6B82"/></g>
  </svg>`,
  donut: (P) => {
    const R = 80, L = 2 * Math.PI * R;
    const seg = (pct, off, color, id) => `<circle id="${P}${id}" cx="0" cy="0" r="${R}" fill="none" stroke="${color}" stroke-width="40" stroke-dasharray="${r2(L * pct)} ${r2(L)}" stroke-dashoffset="${r2(-L * off)}" transform="rotate(-90)"/>`;
    return `<svg viewBox="0 0 560 240" width="560" height="240"><g transform="translate(130 120)">
      <circle r="${R}" fill="none" stroke="#22344F" stroke-width="40"/>${seg(0.52, 0, C.teal, "dn-0")}${seg(0.22, 0.52, C.warn, "dn-1")}${seg(0.26, 0.74, "#5C6B82", "dn-2")}</g>
      ${[["Đại học", "52%", C.teal], ["Cao đẳng", "22%", C.warn], ["Khác", "26%", "#8796A9"]].map(([t, v, c], i) => `<g id="${P}dl-${i}" transform="translate(270 ${58 + i * 62})"><rect width="26" height="26" rx="6" fill="${c}"/><text x="40" y="22" font-family="Be Vietnam Pro" font-weight="700" font-size="30" fill="#F5EFE4">${t} · ${v}</text></g>`).join("")}
    </svg>`;
  },
  english: (P) => `<svg viewBox="0 0 560 240" width="560" height="240">
    <g id="${P}eb-0"><path d="M60 40 h220 a24 24 0 0 1 24 24 v66 a24 24 0 0 1 -24 24 h-160 l-40 34 v-34 h-20 a24 24 0 0 1 -24 -24 v-66 a24 24 0 0 1 24 -24 z" fill="${C.teal}"/><text x="170" y="112" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="44" fill="#0F1E33">Hello!</text></g>
    <g id="${P}eb-1"><path d="M290 90 h200 a24 24 0 0 1 24 24 v66 a24 24 0 0 1 -24 24 h-20 v34 l-40 -34 h-140 a24 24 0 0 1 -24 -24 v-66 a24 24 0 0 1 24 -24 z" fill="#F5EFE4"/><text x="390" y="162" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="40" fill="#0F1E33">Xin chào!</text></g>
  </svg>`,
  team: (P) => `<svg viewBox="0 0 560 240" width="560" height="240">
    <path id="${P}tml" d="M150 150 C 220 120 340 120 410 150" stroke="${C.teal}" stroke-width="6" stroke-dasharray="12 10" fill="none" stroke-dashoffset="300"/>
    ${[[150, C.teal], [280, C.warn], [410, "#8796A9"]].map(([x, c], i) => `<g id="${P}tm-${i}"><circle cx="${x}" cy="150" r="30" fill="#E8B48F"/><path d="M${x - 30} 140 C ${x - 30} 112 ${x + 30} 112 ${x + 30} 140 C ${x + 18} 128 ${x - 18} 128 ${x - 30} 140 Z" fill="#1A1412"/><path d="M${x - 52} 240 C ${x - 50} 200 ${x - 28} 184 ${x} 184 C ${x + 28} 184 ${x + 50} 200 ${x + 52} 240 Z" fill="${c}"/></g>`).join("")}
    <g id="${P}tmb"><rect x="196" y="16" width="168" height="70" rx="22" fill="#F5EFE4"/><path d="M262 86 l18 22 l6 -22 z" fill="#F5EFE4"/>${[0, 1, 2].map((k) => `<circle cx="${246 + k * 34}" cy="51" r="9" fill="#0F1E33"/>`).join("")}</g>
  </svg>`,
  hands: (P) => `<svg viewBox="0 0 560 240" width="560" height="240">
    ${[[C.teal, 0], [C.warn, 1], ["#E8B48F", 2]].map(([c, i]) => `<g id="${P}hd-${i}" transform="translate(${150 + i * 30} ${70 + i * 46})"><rect width="230" height="64" rx="32" fill="${c}" stroke="#0B1424" stroke-width="4"/><rect x="-60" y="10" width="90" height="44" rx="10" fill="#1B2E4A"/></g>`).join("")}
  </svg>`,
  folder: (P) => `<svg viewBox="0 0 560 240" width="560" height="240">
    <g transform="translate(70 30)"><path d="M0 30 a14 14 0 0 1 14 -14 h80 l20 22 h130 a14 14 0 0 1 14 14 v134 a14 14 0 0 1 -14 14 h-230 a14 14 0 0 1 -14 -14 z" fill="${C.warn}"/><text x="129" y="122" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="30" fill="#0F1E33">Dự án thật</text></g>
    <g id="${P}badge" transform="translate(360 40)"><rect width="150" height="170" rx="14" fill="#F5EFE4"/><rect x="50" y="-10" width="50" height="22" rx="6" fill="#8796A9"/><circle cx="75" cy="66" r="26" fill="#8796A9"/><rect x="28" y="108" width="94" height="12" rx="6" fill="#B8C4D3"/><rect x="40" y="130" width="70" height="12" rx="6" fill="${C.teal}"/></g>
  </svg>`,
  repeat: (P) => `<svg viewBox="0 0 560 240" width="560" height="240">
    ${[0, 1, 2, 3].map((i) => `<g id="${P}rp-${i}"><rect x="${50 + i * 120}" y="${40 + (i % 2) * 18}" width="100" height="150" rx="10" fill="#22344F" stroke="#3A5374" stroke-width="3"/>${[0, 1, 2, 3, 4].map((k) => `<rect x="${62 + i * 120}" y="${58 + (i % 2) * 18 + k * 24}" width="${[60, 76, 44, 70, 52][k]}" height="10" rx="5" fill="#56739A"/>`).join("")}</g>`).join("")}
    <g id="${P}rp-x" opacity="0"><circle cx="460" cy="190" r="30" fill="${C.warn}"/><path d="M446 190 h28" stroke="#0F1E33" stroke-width="7" stroke-linecap="round"/></g>
  </svg>`,
  growth: (P) => `<svg viewBox="0 0 560 240" width="560" height="240">
    ${[60, 100, 145, 200].map((h, i) => `<rect id="${P}gr-${i}" x="${90 + i * 90}" y="${220 - h}" width="60" height="${h}" rx="8" fill="${i === 3 ? C.teal : "#3A5374"}" style="transform-origin:${120 + i * 90}px 220px;"/>`).join("")}
    <path id="${P}gr-a" d="M100 170 L190 140 L280 110 L380 40" stroke="${C.warn}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="340" stroke-dashoffset="340"/>
    <path d="M362 36 l22 2 l-6 22" stroke="${C.warn}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="translate(470 120)"><rect x="-40" y="-40" width="80" height="80" rx="14" fill="${C.teal}"/><text x="0" y="13" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="34" fill="#0F1E33">AI</text></g>
  </svg>`,
  // side view: hunched at the desk (red dots on the neck and lower back), then standing up and taking a step;
  // the back line goes from red to off-white (not teal, and not drawn as a cured back)
  sitting: (P) => `<svg viewBox="0 0 560 240" width="560" height="240">
    <rect x="20" y="226" width="520" height="6" rx="3" fill="#3A5374"/>
    <rect x="318" y="126" width="180" height="12" rx="4" fill="#5C6B82"/><path d="M484 138 V226" stroke="#5C6B82" stroke-width="10" stroke-linecap="round"/>
    <rect x="372" y="48" width="14" height="76" rx="5" fill="#8796A9"/><rect x="368" y="120" width="34" height="8" rx="3" fill="#8796A9"/>
    <g id="${P}chair"><rect x="168" y="146" width="98" height="12" rx="5" fill="#3A5374"/><rect x="160" y="74" width="13" height="80" rx="6" fill="#3A5374" transform="rotate(-6 166 150)"/><path d="M216 158 V214 M188 226 L216 214 L244 226" stroke="#3A5374" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g id="${P}sit">
      <path d="M222 144 L292 148 L298 222" stroke="#3A4A63" stroke-width="26" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M216 144 C 196 112 214 84 256 80" stroke="#5C6B82" stroke-width="36" fill="none" stroke-linecap="round"/>
      <path id="${P}sback" d="M200 142 C 182 112 200 80 246 72" stroke="${C.err}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.85"/>
      <path d="M254 86 L284 116 L334 122" stroke="#5C6B82" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M256 80 L280 70" stroke="#E8B48F" stroke-width="16" stroke-linecap="round"/>
      <circle cx="298" cy="60" r="21" fill="#E8B48F"/><path d="M278 56 C 278 36 312 32 318 52 C 304 46 290 48 278 56 Z" fill="#1A1412"/>
    </g>
    <g id="${P}dot-0" opacity="0"><circle cx="266" cy="74" r="16" fill="${C.err}" fill-opacity="0.3"/><circle cx="266" cy="74" r="9" fill="${C.err}"/><text x="240" y="36" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="26" fill="#FF8A80">cổ</text></g>
    <g id="${P}dot-1" opacity="0"><circle cx="206" cy="132" r="16" fill="${C.err}" fill-opacity="0.3"/><circle cx="206" cy="132" r="9" fill="${C.err}"/><text x="140" y="140" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="26" fill="#FF8A80">lưng</text></g>
    <g id="${P}stand" opacity="0">
      <path d="M100 148 L84 222 M100 148 L126 222" stroke="#3A4A63" stroke-width="22" fill="none" stroke-linecap="round"/>
      <path d="M100 74 V146" stroke="#5C6B82" stroke-width="36" stroke-linecap="round"/>
      <path d="M86 70 V148" stroke="#F5EFE4" stroke-width="6" stroke-linecap="round"/>
      <path d="M100 80 L118 140" stroke="#5C6B82" stroke-width="18" stroke-linecap="round"/>
      <path d="M100 58 V72" stroke="#E8B48F" stroke-width="16" stroke-linecap="round"/>
      <circle cx="100" cy="38" r="21" fill="#E8B48F"/><path d="M80 34 C 80 14 116 12 120 32 C 106 26 92 26 80 34 Z" fill="#1A1412"/>
    </g>
  </svg>`,
  edu: (P) => `<svg viewBox="0 0 560 240" width="560" height="240">
    ${[["Đại học", 77.4, C.teal], ["Cao đẳng", 13.4, C.warn], ["Chuyển ngành", 11.3, "#8796A9"]].map(([t, v, c], i) => `<g transform="translate(16 ${30 + i * 72})"><text x="0" y="26" font-family="Be Vietnam Pro" font-weight="700" font-size="24" fill="#F5EFE4">${t}</text><rect x="190" y="4" width="270" height="30" rx="15" fill="#22344F"/><rect id="${P}ed-${i}" x="190" y="4" width="${2.7 * v}" height="30" rx="15" fill="${c}" style="transform-origin:190px 19px;"/><text x="${198 + 2.7 * v}" y="29" font-family="Be Vietnam Pro" font-weight="800" font-size="28" fill="#F5EFE4">${String(v).replace(".", ",")}%</text></g>`).join("")}
  </svg>`,
  website: (P) => `<svg viewBox="0 0 560 240" width="560" height="240">
    <rect x="40" y="6" width="480" height="228" rx="14" fill="#F5EFE4"/><rect x="40" y="6" width="480" height="34" rx="14" fill="#D9D0BD"/>${[0, 1, 2].map((i) => `<circle cx="${66 + i * 22}" cy="23" r="7" fill="${[C.err, C.warn, C.ok][i]}"/>`).join("")}
    <text x="280" y="82" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="30" fill="#0F1E33">Lớp 9A1 · Giới thiệu</text>
    ${[0, 1, 2].map((i) => `<g id="${P}ws-${i}"><rect x="${74 + i * 144}" y="104" width="124" height="80" rx="10" fill="#B8C4D3"/><circle cx="${136 + i * 144}" cy="134" r="16" fill="#8796A9"/><path d="M${102 + i * 144} 184 c 10 -22 58 -22 68 0" fill="#8796A9"/></g>`).join("")}
    <rect x="74" y="200" width="300" height="12" rx="6" fill="#B8C4D3"/><rect x="74" y="218" width="200" height="10" rx="5" fill="#B8C4D3"/>
  </svg>`,
};

// ── chat items ────────────────────────────────────────────────────────────────
// kinds: "in" (cousin bubble), "typing" (cousin is typing), "sticker", "card" (my illustrated
// answer), "list" (my card with chips). `h` = height in the column (px), fixed so the layout is known.
const GAP = 28;
export function layout(items, y0 = 24) {
  let y = y0;
  for (const it of items) { it.y = y; y += it.h + GAP; }
  return items;
}
const REACT_SVG = {
  heart: `<svg width="40" height="40" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.4-9.2C1.2 8.3 3.4 5 6.8 5c2 0 3.6 1.1 5.2 3 1.6-1.9 3.2-3 5.2-3 3.4 0 5.6 3.3 4.2 6.8C19.5 16.4 12 21 12 21z" fill="${C.err}"/></svg>`,
  thumb: `<svg width="40" height="40" viewBox="0 0 24 24"><path d="M7 10v11H3V10zM9 21h8.5a2 2 0 0 0 2-1.6l1.4-7A2 2 0 0 0 19 10h-5l.8-4.2A1.8 1.8 0 0 0 11.6 4L9 10z" fill="${C.warn}"/></svg>`,
  wow: `<svg width="40" height="40" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="${C.warn}"/><circle cx="8.5" cy="10" r="1.6" fill="#0F1E33"/><circle cx="15.5" cy="10" r="1.6" fill="#0F1E33"/><ellipse cx="12" cy="16.5" rx="2.4" ry="3" fill="#0F1E33"/></svg>`,
  worried: `<svg width="40" height="40" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="${C.warn}"/><path d="M6.5 8.5l3-1.2M17.5 8.5l-3-1.2" stroke="#0F1E33" stroke-width="1.6" stroke-linecap="round"/><circle cx="8.5" cy="11" r="1.5" fill="#0F1E33"/><circle cx="15.5" cy="11" r="1.5" fill="#0F1E33"/><path d="M8 17.5q4-3 8 0" stroke="#0F1E33" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`,
};
export const REACTS = { k1: "wow", k2: "worried", k4: "thumb", t1: "heart", t2: "thumb", t3: "heart", t4: "wow", m1: "thumb", m2: "heart", m3: "thumb", sk1: "heart", sk2: "thumb", sk3: "wow", fin: "heart" };
const reactHtml = (P, it) => REACTS[it.id] ? `<div id="${P}re-${it.id}" style="position:absolute;left:592px;top:${it.h - 24}px;width:64px;height:64px;border-radius:50%;background:#22344F;border:3px solid #0B1424;display:flex;align-items:center;justify-content:center;opacity:${it.shown ? 1 : 0};z-index:2;">${REACT_SVG[REACTS[it.id]]}</div>` : "";
export const itemHtml = (P, it) => {
  const base = `id="${P}it-${it.id}" class="${P}it" style="top:${it.y}px;height:${it.h}px;opacity:${it.shown ? 1 : 0};"`;
  if (it.kind === "in") return `<div ${base}><div class="${P}in">${esc(it.text)}</div></div>`;
  if (it.kind === "typing") return `<div ${base}><div class="${P}in ${P}typing">${[0, 1, 2].map((k) => `<i id="${P}dot-${it.id}-${k}"></i>`).join("")}</div></div>`;
  if (it.kind === "sticker") return `<div ${base}><div class="${P}stk">${STICKERS[it.sticker]}</div></div>`;
  const tone = it.tone ?? "teal";
  const head = `<div class="${P}chip ${P}chip-${tone}">${esc(it.chip)}</div><div class="${P}ctitle">${it.title}</div>`;
  if (it.kind === "card") return `<div ${base}><div class="${P}card ${P}card-${tone}" style="height:${it.h}px;">${head}
    <div class="${P}illu">${ILLU[it.illu](P, it)}</div>
    ${it.stats.map((s, k) => `<div id="${P}st-${it.id}-${k}" class="${P}stat">${s}</div>`).join("")}
    <div class="${P}src">${it.src}</div></div>${reactHtml(P, it)}</div>`;
  if (it.kind === "list") return `<div ${base}><div class="${P}card ${P}card-${tone}" style="height:${it.h}px;">${head}
    <div class="${P}chips">${it.chips.map((c, k) => `<span id="${P}cp-${it.id}-${k}" class="${P}tab" style="opacity:${it.shownChips > k ? 1 : 0};">${esc(c)}</span>`).join("")}</div>
    ${(it.stats ?? []).map((s, k) => `<div id="${P}st-${it.id}-${k}" class="${P}stat">${s}</div>`).join("")}
    ${it.illu ? `<div class="${P}illu">${ILLU[it.illu](P)}</div>` : ""}
    <div class="${P}src">${it.src}</div></div>${reactHtml(P, it)}</div>`;
  throw new Error("item kind " + it.kind);
};

export const homeCss = (P) => `
.${P}bgwrap{position:absolute;left:0;top:0;width:${W}px;height:2000px;}
.${P}phone{position:absolute;inset:0;}
.${P}scr{position:absolute;left:${PH.x}px;top:${PH.y}px;width:${PH.w}px;height:${PH.h}px;border-radius:74px;overflow:hidden;background:#0B1424;}
.${P}status{position:absolute;left:0;right:0;top:0;height:64px;display:flex;justify-content:space-between;align-items:center;padding:0 64px;font-size:24px;font-weight:700;color:${C.text};}
.${P}head{position:absolute;left:0;right:0;top:64px;height:112px;display:flex;align-items:center;gap:18px;padding:0 30px;background:#12233A;border-bottom:2px solid rgba(245,239,228,0.08);}
.${P}head b{display:block;font-size:34px;font-weight:800;}
.${P}head small{display:block;font-size:22px;font-weight:600;color:${C.teal};}
.${P}view{position:absolute;left:0;right:0;top:176px;height:${VIEW.h}px;overflow:hidden;}
.${P}col{position:absolute;left:0;top:0;width:${COL_W}px;}
.${P}it{position:absolute;left:0;width:${COL_W}px;}
.${P}in{position:absolute;left:26px;max-width:600px;padding:20px 26px;border-radius:30px 30px 30px 8px;background:#22344F;font-size:34px;font-weight:600;line-height:1.3;color:${C.text};}
.${P}typing{display:flex;gap:12px;padding:26px 30px;}
.${P}typing i{width:18px;height:18px;border-radius:50%;background:${C.muted};}
.${P}stk{position:absolute;left:26px;top:0;}
.${P}card{position:absolute;right:22px;width:610px;border-radius:30px 30px 8px 30px;padding:24px 26px;box-sizing:border-box;display:flex;flex-direction:column;gap:12px;}
.${P}card-amber{background:#241C10;border:3px solid ${C.warn};}
.${P}card-teal{background:#0D2626;border:3px solid ${C.teal};}
.${P}card-navy{background:#16263D;border:3px solid rgba(245,239,228,0.3);}
.${P}chip{align-self:flex-start;padding:6px 16px;border-radius:100px;font-size:25px;font-weight:800;letter-spacing:0.03em;color:${C.ink};}
.${P}chip-amber{background:${C.warn};}
.${P}chip-teal{background:${C.teal};}
.${P}chip-navy{background:${C.text};}
.${P}ctitle{font-size:42px;font-weight:800;line-height:1.18;}
.${P}illu{height:240px;border-radius:20px;background:rgba(7,13,23,0.55);display:flex;align-items:center;justify-content:center;overflow:hidden;flex:0 0 240px;}
.${P}stat{font-size:31px;font-weight:600;line-height:1.3;}
.${P}stat b{color:${C.warn};font-weight:800;font-size:1.14em;line-height:1;}
.${P}stat{border-radius:10px;}
.${P}card-teal .${P}stat b{color:#5FE0CF;}
.${P}src{margin-top:auto;font-size:24px;font-weight:600;color:${C.muted};}
.${P}chips{display:flex;flex-wrap:wrap;gap:12px;}
.${P}tab{padding:12px 20px;border-radius:14px;background:rgba(20,184,166,0.16);border:2px solid ${C.teal};font-size:31px;font-weight:800;}
.${P}pin{position:absolute;left:0;right:0;top:176px;height:96px;background:rgba(18,35,58,0.97);border-bottom:2px solid rgba(245,239,228,0.08);display:flex;align-items:center;gap:8px;padding:0 14px;z-index:3;}
.${P}pin b{font-size:26px;font-weight:800;margin-right:2px;white-space:nowrap;}
.${P}box{display:flex;align-items:center;gap:6px;padding:8px 10px;border-radius:12px;background:rgba(245,239,228,0.06);font-size:22px;font-weight:700;color:${C.muted};white-space:nowrap;}
.${P}box em{position:relative;width:30px;height:30px;border-radius:8px;border:3px solid ${C.muted};font-style:normal;}
.${P}boxon{color:${C.text};background:rgba(63,182,139,0.18);}
.${P}compose{position:absolute;left:24px;right:24px;bottom:22px;height:72px;border-radius:36px;background:#16263D;display:flex;align-items:center;padding:0 28px;font-size:26px;color:${C.light};}
`;

// two hands holding the phone (phone coordinates; owner feedback 2026-11-02: the POV must feel like
// our own hands). The palms sit behind the phone, the fingertips curl round its sides onto the
// bezel, the thumbs rest on the glass. Same skin and sleeve as the office arms (pov.mjs).
// `back` = sleeves and palms (drawn under the phone), front = fingertips and thumbs (over it).
const SKIN_L = "#F2C8A6", SLEEVE = "#22385A", SLEEVE_D = "#16263D";
const handBack = `
    <path d="M58 1730 L252 1752 L330 2010 L-170 2010 Z" fill="${SLEEVE}"/>
    <path d="M58 1730 L122 1737 L20 2010 L-170 2010 Z" fill="${SLEEVE_D}" opacity="0.6"/>
    <path d="M64 1762 L250 1782" stroke="${C.teal}" stroke-opacity="0.55" stroke-width="16" stroke-linecap="round"/>
    <path d="M60 1752 C 44 1640 52 1470 96 1250 C 108 1190 140 1160 190 1156 L 320 1300 L 330 1640 C 300 1730 240 1772 160 1774 C 110 1774 76 1766 60 1752 Z" fill="${SKIN}" stroke="${SKIN_D}" stroke-width="3"/>
    <path d="M72 1700 C 62 1560 72 1420 104 1260" stroke="${SKIN_D}" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.4"/>`;
// fingertips hugging the side: short, rounded over the bezel, with a soft contact shadow on the glass
const fingerTips = [1222, 1306, 1390].map((y, i) => `<g transform="rotate(${-4 + i * 3} 150 ${y})"><ellipse cx="214" cy="${y + 6}" rx="16" ry="26" fill="#050A12" opacity="0.35"/><rect x="122" y="${y - 29}" width="94" height="58" rx="29" fill="${SKIN}" stroke="${SKIN_D}" stroke-width="3"/><rect x="178" y="${y - 19}" width="30" height="38" rx="13" fill="${SKIN_L}" opacity="0.6"/></g>`).join("");
const thumbShape = `<ellipse cx="196" cy="1668" rx="70" ry="92" fill="${SKIN}" stroke="${SKIN_D}" stroke-width="3"/>
    <g transform="rotate(38 226 1610)"><rect x="192" y="1398" width="78" height="226" rx="39" fill="${SKIN}" stroke="${SKIN_D}" stroke-width="3"/><ellipse cx="231" cy="1432" rx="25" ry="31" fill="${SKIN_L}" opacity="0.6"/><path d="M204 1528 q 27 9 56 0" stroke="${SKIN_D}" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.5"/></g>`;
const MIRROR = `transform="translate(1080 0) scale(-1 1)"`;
const handsBackSvg = `<svg width="1080" height="2020" viewBox="0 0 1080 2020" style="position:absolute;left:0;top:0;overflow:visible;"><g>${handBack}</g><g ${MIRROR}>${handBack}</g></svg>`;
// the right thumb (id thumb) taps "send"; it sits in an unmirrored wrapper so its x/y tweens read naturally
const handsFrontSvg = (P) => `<svg width="1080" height="2020" viewBox="0 0 1080 2020" style="position:absolute;left:0;top:0;overflow:visible;">
  <g>${fingerTips}${thumbShape}</g><g ${MIRROR}>${fingerTips}</g><g id="${P}thumb"><g ${MIRROR}>${thumbShape}</g></g></svg>`;

// a study corner at night, seen around the phone (slightly out of focus)
const roomSvg = (P) => `
<svg width="1080" height="2000" viewBox="0 0 1080 2000" style="position:absolute;left:0;top:0;">
  <defs><linearGradient id="${P}g-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#13253E"/><stop offset="1" stop-color="#0B1626"/></linearGradient>
    <radialGradient id="${P}g-lamp" cx="0.12" cy="0.2" r="0.55"><stop offset="0" stop-color="#F2A93B" stop-opacity="0.22"/><stop offset="1" stop-color="#F2A93B" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}g-scr" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#7FD4F0" stop-opacity="0.13"/><stop offset="1" stop-color="#7FD4F0" stop-opacity="0"/></radialGradient>
    <linearGradient id="${P}g-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1D3557"/><stop offset="1" stop-color="#2C3E66"/></linearGradient></defs>
  <rect width="1080" height="2000" fill="url(#${P}g-wall)"/>
  <rect x="770" y="40" width="300" height="520" rx="10" fill="url(#${P}g-sky)" stroke="#F5EFE4" stroke-opacity="0.16" stroke-width="5"/>
  <circle cx="990" cy="130" r="34" fill="#F5EFE4" fill-opacity="0.75"/>
  <g fill="#0E1A2C">${[[770, 420, 90, 140], [860, 380, 70, 180], [930, 440, 60, 120], [990, 400, 80, 160]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join("")}</g>
  <g fill="#F2C94C" fill-opacity="0.7">${[[790, 450], [820, 480], [880, 410], [900, 460], [950, 470], [1010, 430], [1040, 480], [880, 520]].map(([x, y]) => `<rect x="${x}" y="${y}" width="12" height="16"/>`).join("")}</g>
  <path d="M920 40 V560 M770 300 H1070" stroke="#F5EFE4" stroke-opacity="0.16" stroke-width="5"/>
  <rect width="1080" height="2000" fill="url(#${P}g-lamp)"/>
  <g transform="translate(10 150)"><path d="M60 520 L36 250 L140 120" stroke="#2C4262" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="36" cy="250" r="14" fill="#2C4262"/>
    <path d="M118 66 L196 66 L232 168 L82 168 Z" fill="#2E6A6A"/><ellipse cx="157" cy="168" rx="75" ry="16" fill="#FFF3D6" fill-opacity="0.9"/>
    <path d="M90 176 L224 176 L320 520 L-10 520 Z" fill="#F2A93B" fill-opacity="0.08"/></g>
  <g transform="translate(0 760)"><rect x="-20" y="0" width="210" height="300" rx="8" fill="#5C4630" fill-opacity="0.75"/>${[[20, 30, "#F2A93B", -4], [100, 60, "#14B8A6", 5], [30, 150, "#F5EFE4", 3], [110, 180, "#E5534B", -6]].map(([x, y, c, r]) => `<rect x="${x}" y="${y}" width="66" height="66" fill="${c}" fill-opacity="0.75" transform="rotate(${r} ${x + 33} ${y + 33})"/>`).join("")}</g>
  <g transform="translate(880 720)"><rect x="0" y="200" width="220" height="16" fill="#2C4262"/>${[[10, 40, "#3A5374"], [42, 60, "#14B8A6"], [70, 30, "#F2A93B"], [108, 50, "#5C6B82"], [140, 70, "#2E6A6A"], [178, 44, "#B8772A"]].map(([x, h, c]) => `<rect x="${x}" y="${200 - 110 - h / 3}" width="${26 + (x % 3) * 4}" height="${110 + h / 3}" rx="3" fill="${c}" fill-opacity="0.8"/>`).join("")}</g>
  <ellipse cx="540" cy="900" rx="620" ry="760" fill="url(#${P}g-scr)"/>
  <rect x="0" y="1460" width="1080" height="540" fill="#1A2E4A"/><rect x="0" y="1460" width="1080" height="4" fill="#F5EFE4" fill-opacity="0.09"/>
  <ellipse cx="540" cy="1470" rx="560" ry="160" fill="url(#${P}g-scr)"/>
  <g transform="rotate(-8 860 1690)"><rect x="700" y="1600" width="330" height="220" rx="12" fill="#22385A"/><path d="M730 1650h250 M730 1690h250 M730 1730h170" stroke="#F5EFE4" stroke-opacity="0.16" stroke-width="6" stroke-linecap="round"/></g>
  <g transform="rotate(18 120 1560)"><rect x="40" y="1548" width="230" height="20" rx="10" fill="#F2A93B" fill-opacity="0.7"/><path d="M270 1548l26 10-26 10z" fill="#E8D3B5" fill-opacity="0.75"/></g>
  <g transform="translate(940 1500)"><rect x="0" y="0" width="100" height="120" rx="16" fill="#F5EFE4" fill-opacity="0.8"/><path d="M100 30 c 30 0 30 50 0 50" stroke="#F5EFE4" stroke-opacity="0.8" stroke-width="12" fill="none"/></g>
</svg>`;

// the night desk + phone (camera layer). `items` = laid-out chat items, `scroll0` = column y at start.
// #pw is the hand-held phone (it sways on its own); inside it the phone is tilted a little and held
// lower, so the room shows around it.
export const homeWorld = (P, { items, scroll0 = 0, clock = "21:00", pin = "" }) => `
<div id="${P}bgwrap" class="${P}bgwrap" style="filter:blur(2.2px);">${roomSvg(P)}</div>
<div id="${P}pw" style="position:absolute;inset:0;"><div style="position:absolute;inset:0;transform:translateY(30px) rotate(-2.5deg) scale(0.94);transform-origin:540px 880px;">
${handsBackSvg}
<div id="${P}phone" class="${P}phone">
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;">
    <rect x="164" y="164" width="752" height="1440" rx="102" fill="#050A12" fill-opacity="0.55"/>
    <rect x="170" y="150" width="740" height="1440" rx="96" fill="#070D17" stroke="#F5EFE4" stroke-opacity="0.16" stroke-width="3"/>
  </svg>
  <div class="${P}scr">
    <div class="${P}status"><span id="${P}sclock">${clock}</span><svg width="64" height="30" viewBox="0 0 64 30"><rect x="2" y="4" width="52" height="22" rx="6" fill="none" stroke="#F5EFE4" stroke-width="3"/><rect x="7" y="9" width="34" height="12" rx="3" fill="#F5EFE4"/><rect x="56" y="11" width="5" height="8" rx="2" fill="#F5EFE4"/></svg></div>
    <div class="${P}head"><svg width="26" height="40" viewBox="0 0 26 40"><path d="M20 4 L6 20 L20 36" stroke="#B8C4D3" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>${cousinFace(P, "av", 76)}<div><b>Em họ</b><small id="${P}online">đang hoạt động</small></div></div>
    <div class="${P}view"><div id="${P}col" class="${P}col" style="transform:translateY(${-scroll0}px);">${items.map((it) => itemHtml(P, it)).join("")}</div></div>
    ${pin}
    <div class="${P}compose">Nhắn tin…</div>
  </div>
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;pointer-events:none;"><rect x="470" y="190" width="140" height="34" rx="17" fill="#000"/></svg>
</div>
${handsFrontSvg(P)}
</div></div>`;

// GSAP helpers for the phone world (the head and the phone sway: see pov.mjs; the frame passes `sway`)
export const homeSway = 'sway([$("sw"), $("pw")], [0.5, 1.5], [0, 7.3]);';
export const homeJs = (bgY0, bgY1) => `
  gsap.set($("bgwrap"), { y: ${bgY0} });
  tl.to($("bgwrap"), { y: ${bgY1}, duration: D, ease: "none" }, 0);
  // a new chat item: slides up into place
  const arrive = (id, at) => tl.fromTo($("it-" + id), { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, at);
  const scrollTo = (y, at, dur) => tl.to($("col"), { y: -y, duration: dur || 0.7, ease: "power2.inOut" }, at);
  // the right thumb presses "send": in toward the glass and back
  const thumbTap = (at) => { tl.to($("thumb"), { y: -34, x: -18, duration: 0.12, ease: "power2.out" }, at); tl.to($("thumb"), { y: 0, x: 0, duration: 0.22, ease: "power2.inOut" }, at + 0.14); };
  const typingDots = (id, t0, t1) => { for (let t = t0; t < t1 - 0.2; t += 0.6) { [0, 1, 2].forEach(function (k) { const el = $("dot-" + id + "-" + k); tl.to(el, { y: -10, duration: 0.15, ease: "sine.out" }, t + k * 0.12); tl.to(el, { y: 0, duration: 0.15, ease: "sine.in" }, t + k * 0.12 + 0.15); }); } };`;
