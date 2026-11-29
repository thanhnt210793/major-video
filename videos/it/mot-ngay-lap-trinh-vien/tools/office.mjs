// The office world for "mot-ngay-lap-trinh-vien" (part 1): the same desk world as
// it/loi-production-sau-release and it/dev-local-port-bug — our desk (monitor, keyboard,
// a coffee in the morning and a milk tea in the afternoon, a phone lying on the desk), and to
// the right chị Mai's desk with anh Quân standing beside it. The camera pans between the two
// (x = 0 / 1320), the wall moves slower (parallax), POV hands live on their own track.
// The window changes with the time of day. Screen content is HTML inside the monitor.
// Also the meeting room (frame 9), built like that video's ROOM.

import { C, H, SKIN, SKIN_D, W, esc, r2, tick, cross } from "./common.mjs";

export const CAM = { mon: 0, col: 1320 };
export const PARALLAX = 0.55;
export const MON = { x: 50, y: 240, w: 980, h: 760 };
export const SCR = { x: MON.x + 18, y: MON.y + 18, w: MON.w - 36, h: MON.h - 36 };
const TEA = { x: 800, y: 1010 };
export const MAI_SKIN = "#D9A07A", MAI_SKIN_D = "#BF845F";
export const QUAN_SKIN = "#C98F68", QUAN_SKIN_D = "#AE7652";

// window light by time of day
const SKY = {
  morning: ["#F5EFE4", 0.34, "#14B8A6", 0.26, 0.16],
  noon: ["#F5EFE4", 0.42, "#14B8A6", 0.3, 0.18],
  afternoon: ["#F2A93B", 0.34, "#14B8A6", 0.14, 0.13],
  sunset: ["#F2A93B", 0.62, "#E5534B", 0.3, 0.1],
};
const wallSvg = (P, tod) => {
  const [c1, o1, c2, o2, sun] = SKY[tod];
  return `
<svg width="2400" height="${H}" viewBox="0 0 2400 ${H}" style="position:absolute;left:0;top:0;">
  <defs>
    <linearGradient id="${P}wallg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A2D48"/><stop offset="1" stop-color="#0F1E33"/></linearGradient>
    <radialGradient id="${P}sun" cx="0.38" cy="0.12" r="0.5"><stop offset="0" stop-color="#F5EFE4" stop-opacity="${sun}"/><stop offset="1" stop-color="#F5EFE4" stop-opacity="0"/></radialGradient>
    <linearGradient id="${P}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}" stop-opacity="${o1}"/><stop offset="1" stop-color="${c2}" stop-opacity="${o2}"/></linearGradient>
  </defs>
  <rect width="2400" height="${H}" fill="url(#${P}wallg)"/>
  <rect width="2400" height="${H}" fill="url(#${P}sun)"/>
  <g transform="translate(760 110)">
    <rect width="330" height="430" rx="12" fill="url(#${P}sky)"/>
    ${tod === "sunset" ? `<circle cx="230" cy="330" r="46" fill="#F2A93B" fill-opacity="0.55"/>` : `<g fill="#F5EFE4" fill-opacity="0.22"><ellipse cx="90" cy="120" rx="54" ry="20"/><ellipse cx="240" cy="250" rx="62" ry="22"/></g>`}
    <rect width="330" height="430" rx="12" fill="none" stroke="#F5EFE4" stroke-opacity="0.14" stroke-width="4"/>
    <path d="M165 0v430 M0 215h330" stroke="#F5EFE4" stroke-opacity="0.14" stroke-width="4"/></g>
  <g transform="translate(1500 380)"><rect x="0" y="80" width="300" height="16" rx="6" fill="#2C4262"/><rect x="40" y="10" width="70" height="70" rx="12" fill="#14B8A6" fill-opacity="0.5"/><path d="M75 10 C 60 -30 90 -40 75 -60 M75 10 C 95 -20 110 -10 120 -40 M75 10 C 50 -10 40 -30 30 -35" stroke="#3FB68B" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="150" y="30" width="110" height="50" rx="6" fill="#F5EFE4" fill-opacity="0.18"/></g>
  <g transform="translate(250 300)"><circle cx="70" cy="70" r="66" fill="#16263D" stroke="#2C4262" stroke-width="6"/><path d="M70 22v48l30 18" stroke="#F5EFE4" stroke-opacity="0.5" stroke-width="7" fill="none" stroke-linecap="round"/></g>
</svg>`;
};

function keyboardSvg(P) {
  const top = { y: 1300, x0: 160, x1: 920 }, bot = { y: 1560, x0: 100, x1: 980 };
  const lerp = (a, b, t) => a + (b - a) * t;
  let keys = "";
  for (let r = 0; r < 5; r++) {
    const t0 = (r + 0.18) / 5, t1 = (r + 0.86) / 5;
    const y0 = lerp(top.y, bot.y, t0), y1 = lerp(top.y, bot.y, t1);
    const xa0 = lerp(top.x0, bot.x0, t0) + 22, xb0 = lerp(top.x1, bot.x1, t0) - 22;
    const xa1 = lerp(top.x0, bot.x0, t1) + 22, xb1 = lerp(top.x1, bot.x1, t1) - 22;
    const n = r === 4 ? 1 : 14;
    for (let c = 0; c < n; c++) {
      const f0 = r === 4 ? 0.25 : (c + 0.12) / n, f1 = r === 4 ? 0.75 : (c + 0.88) / n;
      const pts = [[lerp(xa0, xb0, f0), y0], [lerp(xa0, xb0, f1), y0], [lerp(xa1, xb1, f1), y1], [lerp(xa1, xb1, f0), y1]]
        .map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ");
      keys += `<polygon id="${P}key-${r}-${c}" points="${pts}" fill="#2E4566" stroke="#0A1424" stroke-width="2"/>`;
    }
  }
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="position:absolute;left:0;top:0;">
    <polygon points="${top.x0 + 10},${top.y + 26} ${top.x1 + 10},${top.y + 26} ${bot.x1 + 24},${bot.y + 34} ${bot.x0 + 4},${bot.y + 34}" fill="#050A14" opacity="0.45"/>
    <polygon points="${top.x0},${top.y} ${top.x1},${top.y} ${bot.x1},${bot.y} ${bot.x0},${bot.y}" fill="#16263D" stroke="#0A1424" stroke-width="4" stroke-linejoin="round"/>
    ${keys}
    <g transform="translate(1000 1380)"><ellipse cx="40" cy="70" rx="44" ry="66" fill="#16263D" stroke="#0A1424" stroke-width="4"/><path d="M40 8v46" stroke="#0A1424" stroke-width="4"/></g>
  </svg>`;
}

const monitorSvg = () => `
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="position:absolute;left:0;top:0;">
  <rect x="490" y="${MON.y + MON.h - 4}" width="100" height="120" fill="#0A1424"/>
  <ellipse cx="540" cy="${MON.y + MON.h + 120}" rx="170" ry="26" fill="#0A1424"/>
  <rect x="${MON.x}" y="${MON.y}" width="${MON.w}" height="${MON.h}" rx="22" fill="#070D17" stroke="#F5EFE4" stroke-opacity="0.14" stroke-width="3"/>
</svg>`;

// morning coffee: mug with three wisps of steam (#…steam-k animate up and fade)
const coffeeSvg = (P) => `
<svg id="${P}cup" width="200" height="300" viewBox="0 0 200 300" style="position:absolute;left:${TEA.x}px;top:${TEA.y}px;overflow:visible;">
  <ellipse cx="96" cy="284" rx="76" ry="12" fill="#0A1424" fill-opacity="0.5"/>
  ${[0, 1, 2].map((k) => `<path id="${P}steam-${k}" d="M${66 + k * 30} 120 c -16 -26 16 -44 0 -70 c -12 -20 8 -34 2 -50" stroke="#F5EFE4" stroke-opacity="0.45" stroke-width="9" fill="none" stroke-linecap="round"/>`).join("")}
  <path d="M150 170 c 52 0 52 70 0 70" stroke="#F5EFE4" stroke-width="16" fill="none"/>
  <rect x="36" y="140" width="124" height="142" rx="22" fill="#F5EFE4"/>
  <rect x="36" y="140" width="124" height="22" rx="11" fill="#6B4E2E"/>
  <path d="M60 210 h76" stroke="${C.teal}" stroke-width="10" stroke-linecap="round"/>
</svg>`;
// afternoon milk tea (from it/loi-production-sau-release): fresh ice → melted
const teaSvg = (P) => `
<svg id="${P}cup" width="200" height="300" viewBox="0 0 200 300" style="position:absolute;left:${TEA.x}px;top:${TEA.y}px;overflow:visible;">
  <ellipse cx="100" cy="282" rx="70" ry="12" fill="#0A1424" fill-opacity="0.5"/>
  <path d="M34 40 L166 40 L150 280 L50 280 Z" fill="#F5EFE4" fill-opacity="0.16" stroke="#F5EFE4" stroke-opacity="0.55" stroke-width="4" stroke-linejoin="round"/>
  <path d="M40 90 L160 90 L150 276 L50 276 Z" fill="#B07A4F"/>
  <path id="${P}tea-pale" d="M40 90 L160 90 L150 276 L50 276 Z" fill="#D9C2A5" opacity="0"/>
  <g id="${P}tea-ice" fill="#F5EFE4" fill-opacity="0.75" stroke="#FFFFFF" stroke-opacity="0.9" stroke-width="2">
    <rect x="52" y="78" width="38" height="34" rx="8" transform="rotate(-12 71 95)"/><rect x="102" y="74" width="40" height="36" rx="8" transform="rotate(10 122 92)"/>
    <rect x="76" y="118" width="36" height="32" rx="8" transform="rotate(6 94 134)"/><rect x="118" y="124" width="30" height="28" rx="8" transform="rotate(-8 133 138)"/></g>
  <g fill="#2A1A12">${[[66, 258], [86, 262], [106, 258], [126, 262], [76, 244], [98, 246], [120, 244], [140, 252], [58, 248]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join("")}</g>
  <rect x="26" y="28" width="148" height="18" rx="8" fill="#F5EFE4" fill-opacity="0.9"/>
  <path d="M112 30 L150 -60" stroke="${C.teal}" stroke-width="12" stroke-linecap="round"/>
</svg>`;
// a phone lying on our desk, left of the monitor stand; #…dphone-glow lights it up
const deskPhoneSvg = (P) => `
<svg width="260" height="130" viewBox="0 0 260 130" style="position:absolute;left:64px;top:1150px;overflow:visible;">
  <g transform="skewX(-18) translate(40 0)">
    <rect x="0" y="10" width="200" height="104" rx="18" fill="#0A1424" stroke="#2C4262" stroke-width="4"/>
    <rect x="12" y="20" width="176" height="84" rx="10" fill="#16263D"/>
    <rect id="${P}dphone-glow" x="12" y="20" width="176" height="84" rx="10" fill="${C.teal}" opacity="0"/>
  </g>
</svg>`;
// rubber duck (assets/2d/props/rubber-duck.svg), on the desk right of the stand
const duckSvg = (P) => `
<svg id="${P}duck" width="140" height="130" viewBox="0 0 140 130" style="position:absolute;left:640px;top:1060px;opacity:0;overflow:visible;">
  <ellipse cx="72" cy="96" rx="58" ry="30" fill="#F2C94C" stroke="#C99A1E" stroke-width="3"/>
  <circle cx="54" cy="52" r="34" fill="#F2C94C" stroke="#C99A1E" stroke-width="3"/>
  <path d="M20 54 L-2 62 L20 68 Z" fill="#F2A93B" stroke="#C97A1E" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="46" cy="44" r="5" fill="#0F1E33"/><path d="M96 90 c 20 -18 30 -10 34 -24" stroke="#C99A1E" stroke-width="4" fill="none" stroke-linecap="round"/>
</svg>`;

// chị Mai at the neighbouring desk (world x ≈ 1860)
export const maiSvg = (P) => `
<svg width="${W + 200}" height="${H}" viewBox="1220 0 ${W + 200} ${H}" style="position:absolute;left:1220px;top:0;">
  <rect x="1700" y="700" width="320" height="520" rx="60" fill="#16263D"/>
  <path d="M1690 1180 C 1700 980 1760 900 1860 890 C 1960 900 2020 980 2030 1180 Z" fill="#F5EFE4"/>
  <path d="M1810 892 L1860 960 L1910 892" stroke="#B8C4D3" stroke-width="6" fill="none" stroke-linejoin="round"/>
  <path d="M1772 880 C 1772 940 1948 940 1948 880" stroke="${C.teal}" stroke-width="16" fill="none" stroke-linecap="round"/>
  <rect x="1752" y="858" width="40" height="56" rx="16" fill="${C.teal}"/><rect x="1928" y="858" width="40" height="56" rx="16" fill="${C.teal}"/>
  <g id="${P}mai-head">
    <rect x="1838" y="790" width="44" height="70" rx="18" fill="${MAI_SKIN}"/>
    <path d="M1738 700 C 1738 560 1982 560 1982 700 L1982 800 C 1960 815 1930 790 1925 760 L1795 760 C 1790 790 1760 815 1738 800 Z" fill="#2A2320"/>
    <ellipse cx="1860" cy="712" rx="104" ry="112" fill="${MAI_SKIN}" stroke="${MAI_SKIN_D}" stroke-width="3"/>
    <path d="M1752 680 C 1760 600 1820 580 1880 590 C 1940 600 1972 640 1968 700 C 1930 650 1860 640 1800 660 C 1780 668 1764 676 1752 680 Z" fill="#2A2320"/>
    <g id="${P}mai-eyes"><ellipse cx="1822" cy="716" rx="11" ry="14" fill="#1A1412"/><ellipse cx="1898" cy="716" rx="11" ry="14" fill="#1A1412"/></g>
    <path d="M1808 690 q14 -10 28 0 M1884 690 q14 -10 28 0" stroke="#1A1412" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="1800" cy="756" rx="16" ry="9" fill="#E5534B" fill-opacity="0.25"/><ellipse cx="1920" cy="756" rx="16" ry="9" fill="#E5534B" fill-opacity="0.25"/>
    <path id="${P}mai-smile" d="M1832 770 q28 22 56 0" stroke="#7A3B2E" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path id="${P}mai-laugh" d="M1826 764 q34 40 68 0 z" fill="#7A3B2E" opacity="0"/>
    <g id="${P}mai-talk" opacity="0"><ellipse cx="1860" cy="776" rx="16" ry="12" fill="#7A3B2E"/></g>
  </g>
  <path d="M1712 1000 C 1690 1060 1690 1120 1720 1160 L1800 1164" stroke="#F5EFE4" stroke-width="54" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <ellipse cx="1812" cy="1160" rx="34" ry="22" fill="${MAI_SKIN}" stroke="${MAI_SKIN_D}" stroke-width="3"/>
  <g id="${P}mai-armr">
    <path d="M2008 1000 C 2034 1060 2040 1110 2030 1150 L2090 1150" stroke="#F5EFE4" stroke-width="54" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="2098" cy="1146" rx="32" ry="22" fill="${MAI_SKIN}" stroke="${MAI_SKIN_D}" stroke-width="3"/>
  </g>
  <g id="${P}mai-thumb" opacity="0"><path d="M2030 1170 L2074 992" stroke="#F5EFE4" stroke-width="50" stroke-linecap="round"/><rect x="2030" y="930" width="92" height="70" rx="26" fill="${MAI_SKIN}" stroke="${MAI_SKIN_D}" stroke-width="3"/><path d="M2048 948 h58 M2048 966 h58 M2048 984 h58" stroke="${MAI_SKIN_D}" stroke-width="3" stroke-linecap="round"/><rect x="2036" y="858" width="30" height="86" rx="15" fill="${MAI_SKIN}" stroke="${MAI_SKIN_D}" stroke-width="3" transform="rotate(-12 2051 944)"/></g>
  <rect x="1400" y="1150" width="1000" height="40" fill="${C.deskEdge}"/>
  <g id="${P}mai-cup" transform="translate(1530 1060)"><rect width="70" height="86" rx="10" fill="#F5EFE4" fill-opacity="0.85"/><path d="M70 22 c 26 0 26 40 0 40" stroke="#F5EFE4" stroke-opacity="0.85" stroke-width="9" fill="none"/></g>
</svg>`;

// anh Quân standing to the right of chị Mai (world x ≈ 2250), holding a pen
export const quanSvg = (P) => `
<svg id="${P}quanw" width="420" height="${H}" viewBox="2040 0 420 ${H}" style="position:absolute;left:2040px;top:0;overflow:visible;">
  <path d="M2120 1150 C 2120 900 2160 820 2250 812 C 2340 820 2380 900 2380 1150 Z" fill="#1E4E5C"/>
  <path d="M2216 816 L2250 870 L2284 816" stroke="#F5EFE4" stroke-opacity="0.85" stroke-width="7" fill="none" stroke-linejoin="round"/>
  <path d="M2226 830 L2250 1010 L2274 830" stroke="${C.warn}" stroke-width="6" fill="none"/><rect x="2232" y="1004" width="36" height="46" rx="6" fill="#F5EFE4"/>
  <g id="${P}quan-head">
    <rect x="2228" y="740" width="44" height="80" rx="16" fill="${QUAN_SKIN}"/>
    <ellipse cx="2250" cy="660" rx="88" ry="98" fill="${QUAN_SKIN}" stroke="${QUAN_SKIN_D}" stroke-width="3"/>
    <path d="M2162 640 C 2160 560 2212 536 2256 540 C 2312 544 2344 578 2340 640 C 2320 604 2290 590 2250 592 C 2210 594 2180 610 2162 640 Z" fill="#1A1412"/>
    <g id="${P}quan-eyes"><ellipse cx="2218" cy="664" rx="9" ry="12" fill="#1A1412"/><ellipse cx="2282" cy="664" rx="9" ry="12" fill="#1A1412"/></g>
    <rect x="2190" y="644" width="56" height="40" rx="12" fill="none" stroke="#0A1424" stroke-width="5"/><rect x="2254" y="644" width="56" height="40" rx="12" fill="none" stroke="#0A1424" stroke-width="5"/><path d="M2246 660 h8" stroke="#0A1424" stroke-width="5"/>
    <path id="${P}quan-mouth" d="M2228 716 q22 10 44 0" stroke="#5A2E22" stroke-width="6" fill="none" stroke-linecap="round"/>
    <g id="${P}quan-talk" opacity="0"><ellipse cx="2250" cy="720" rx="15" ry="11" fill="#5A2E22"/></g>
  </g>
  <g id="${P}quan-armdown"><path d="M2140 900 C 2112 980 2110 1060 2124 1130" stroke="#1E4E5C" stroke-width="56" fill="none" stroke-linecap="round"/><ellipse cx="2126" cy="1140" rx="30" ry="24" fill="${QUAN_SKIN}" stroke="${QUAN_SKIN_D}" stroke-width="3"/><path d="M2110 1150 l-30 -70" stroke="${C.warn}" stroke-width="10" stroke-linecap="round"/></g>
  <g id="${P}quan-armup" opacity="0"><path d="M2140 900 C 2090 840 2084 760 2096 700" stroke="#1E4E5C" stroke-width="56" fill="none" stroke-linecap="round"/><rect x="2056" y="600" width="80" height="96" rx="28" fill="${QUAN_SKIN}" stroke="${QUAN_SKIN_D}" stroke-width="3"/>${[0, 1, 2, 3].map((i) => `<rect x="${2058 + i * 19}" y="${556 - (i === 1 || i === 2 ? 8 : 0)}" width="17" height="58" rx="8" fill="${QUAN_SKIN}" stroke="${QUAN_SKIN_D}" stroke-width="3"/>`).join("")}</g>
  <path d="M2360 900 C 2388 980 2390 1060 2376 1130" stroke="#1E4E5C" stroke-width="56" fill="none" stroke-linecap="round"/><ellipse cx="2374" cy="1140" rx="30" ry="24" fill="${QUAN_SKIN}" stroke="${QUAN_SKIN_D}" stroke-width="3"/>
</svg>`;

// anh Quân leaning in from the right edge with a thumbs-up (screen space, frame 8)
export const quanPeekSvg = (P) => `
<svg id="${P}peek" width="360" height="520" viewBox="0 0 360 520" style="position:absolute;left:760px;top:430px;opacity:0;overflow:visible;" data-layout-allow-overlap>
  <g transform="rotate(-14 260 300)">
    <path d="M150 520 C 150 400 190 350 270 344 C 350 350 380 400 380 520 Z" fill="#1E4E5C"/>
    <rect x="248" y="280" width="44" height="80" rx="16" fill="${QUAN_SKIN}"/>
    <ellipse cx="270" cy="200" rx="88" ry="98" fill="${QUAN_SKIN}" stroke="${QUAN_SKIN_D}" stroke-width="3"/>
    <path d="M182 180 C 180 100 232 76 276 80 C 332 84 364 118 360 180 C 340 144 310 130 270 132 C 230 134 200 150 182 180 Z" fill="#1A1412"/>
    <ellipse cx="238" cy="206" rx="9" ry="12" fill="#1A1412"/><ellipse cx="302" cy="206" rx="9" ry="12" fill="#1A1412"/>
    <rect x="210" y="186" width="56" height="40" rx="12" fill="none" stroke="#0A1424" stroke-width="5"/><rect x="274" y="186" width="56" height="40" rx="12" fill="none" stroke="#0A1424" stroke-width="5"/><path d="M266 202 h8" stroke="#0A1424" stroke-width="5"/>
    <path d="M244 252 q26 22 52 0" stroke="#5A2E22" stroke-width="6" fill="none" stroke-linecap="round"/>
  </g>
  <g id="${P}peek-thumb"><path d="M150 520 L110 380" stroke="#1E4E5C" stroke-width="54" stroke-linecap="round"/><rect x="62" y="300" width="92" height="74" rx="26" fill="${QUAN_SKIN}" stroke="${QUAN_SKIN_D}" stroke-width="3"/><path d="M80 320 h58 M80 338 h58 M80 356 h58" stroke="${QUAN_SKIN_D}" stroke-width="3" stroke-linecap="round"/><rect x="70" y="226" width="30" height="88" rx="15" fill="${QUAN_SKIN}" stroke="${QUAN_SKIN_D}" stroke-width="3" transform="rotate(-10 85 314)"/></g>
</svg>`;

export const handsSvg = (P) => {
  const hand = (x, flip) => `<g transform="${flip ? `translate(${2 * x} 0) scale(-1 1)` : ""}">
    <path d="M${x - 260} 1980 L${x - 120} 1600 L${x + 20} 1650 L${x - 80} 1980 Z" fill="${C.navySoft}"/>
    <path d="M${x - 196} 1792 L${x - 40} 1830" stroke="${C.teal}" stroke-opacity="0.55" stroke-width="14" stroke-linecap="round"/>
    <path d="M${x - 130} 1610 C ${x - 140} 1520 ${x - 60} 1440 ${x + 30} 1440 C ${x + 110} 1440 ${x + 150} 1500 ${x + 120} 1570 C ${x + 90} 1640 ${x - 20} 1680 ${x - 130} 1610 Z" fill="${SKIN}" stroke="${SKIN_D}" stroke-width="3"/>
    ${[0, 1, 2, 3].map((i) => `<rect x="${x - 40 + i * 42}" y="${1416 - (i === 1 || i === 2 ? 14 : 0)}" width="36" height="64" rx="18" fill="${SKIN}" stroke="${SKIN_D}" stroke-width="3"/>`).join("")}
    <rect x="${x + 100}" y="1500" width="34" height="80" rx="17" fill="${SKIN}" stroke="${SKIN_D}" stroke-width="3" transform="rotate(-50 ${x + 117} 1540)"/>
  </g>`;
  return `<svg width="${W}" height="${H + 100}" viewBox="0 0 ${W} ${H + 100}" style="position:absolute;left:0;top:0;">
    <g id="${P}hand-l">${hand(330, false)}</g><g id="${P}hand-r">${hand(750, true)}${`<g id="${P}pen" opacity="0"><path d="M700 1450 L640 1250" stroke="${C.warn}" stroke-width="16" stroke-linecap="round"/><path d="M640 1250 l-8 -26 18 8 z" fill="#0F1E33"/></g>`}</g>
  </svg>`;
};

// ── screen apps (HTML inside the monitor; the menubar shows the app and the clock) ─────────
const mono = `font-family:'JetBrains Mono';`;
export const APPS = {
  // code editor; `ghost` = the AI suggestion line index (shown grey, hidden at start)
  editor: (P, { file = "dang-nhap.js", lines, dim = false } = {}) => `
<div id="${P}app-editor" class="${P}app" style="background:#0B1424;${dim ? "opacity:0.55;" : ""}">
  <div class="${P}tabs"><span class="${P}tabon">${file}</span><span>kiem-tra.js</span></div>
  <div id="${P}code" class="${P}code" style="top:76px;">
    ${lines.map(([cls, text], i) => `<div id="${P}cl-${i}" class="${P}cl ${cls ? `${P}${cls}` : ""}"><span class="${P}ln">${i + 1}</span>${text}</div>`).join("")}
  </div>
</div>`,
  chat: (P) => `
<div id="${P}app-chat" class="${P}app">
  <div class="${P}apptitle"># nhóm-web</div>
  ${[["M", "#2E6A6A", "Chị Mai", "8:12", "Bản thử hôm qua chạy ổn rồi nhé!"], ["Q", "#1E4E5C", "Anh Quân", "8:20", "8:30 họp nhanh nha cả nhà"], ["H", "#3A5374", "Anh Huy · sản phẩm", "8:21", "Phiếu việc mới đã có, mọi người xem nha"]].map(([a, bg, who, t, msg], i) => `
  <div id="${P}m-${i}" class="${P}msg" style="top:${96 + i * 118}px;opacity:0;"><i style="background:${bg};">${a}</i><div><b>${who} <small>${t}</small></b><p>${msg}</p></div></div>`).join("")}
  <div id="${P}task" class="${P}task" style="opacity:0;"><span class="${P}taskid">Phiếu việc #42</span><b>Thêm đăng nhập bằng số điện thoại</b><span class="${P}at">@minh</span></div>
</div>`,
  ticket: (P) => `
<div id="${P}app-ticket" class="${P}app" style="background:#12233A;">
  <div style="position:absolute;left:36px;top:26px;font-size:24px;font-weight:700;color:${C.light};">Phiếu việc #42 · yêu cầu</div>
  <div style="position:absolute;left:36px;top:62px;width:520px;font-size:38px;line-height:1.2;font-weight:800;">Thêm đăng nhập bằng số điện thoại</div>
  ${["Nhập số điện thoại", "Gửi mã 6 số qua tin nhắn", "Mã hết hạn sau … phút?"].map((t, i) => `<div id="${P}req-${i}" class="${P}req" style="top:${200 + i * 84}px;"><i></i><span id="${P}reqt-${i}">${t}</span></div>`).join("")}
  <div id="${P}reqhl" style="position:absolute;left:24px;top:362px;width:540px;height:72px;border-radius:12px;background:${C.warn};opacity:0;mix-blend-mode:screen;"></div>
  <div class="${P}wire"><div class="${P}wtop"></div><div class="${P}wlbl">Số điện thoại</div><div class="${P}wfield">09xx xxx xxx</div><div class="${P}wbtn">Gửi mã</div><div class="${P}wlbl" style="top:330px;">Mã 6 số</div><div class="${P}wotp">${"<i></i>".repeat(6)}</div></div>
  <div id="${P}ask" class="${P}dm" style="top:470px;opacity:0;"><b>Mình → Anh Huy</b><p>Mã hết hạn sau mấy phút ạ?</p></div>
  <div id="${P}ans" class="${P}dm ${P}dmr" style="top:572px;opacity:0;"><b>Anh Huy · sản phẩm</b><p>5 phút em nhé!</p></div>
</div>`,
  tests: (P) => `
<div id="${P}app-tests" class="${P}app" style="background:#0B1424;">
  <div class="${P}tabs"><span class="${P}tabon">Chạy thử · đăng nhập</span><span style="margin:0 10px 0 auto;align-self:center;display:flex;align-items:center;gap:8px;padding:6px 16px;border-radius:10px;background:${C.teal};color:#0B1424;font-weight:800;"><svg width="16" height="16" viewBox="0 0 10 10"><path d="M2 1 L9 5 L2 9 Z" fill="#0B1424"/></svg>Chạy lại</span></div>
  ${["Nhập số đúng → gửi mã", "Nhập thiếu số → báo lỗi", "Mã đúng → vào được", "Mã hết hạn → báo lỗi"].map((t, i) => `<div class="${P}trow" style="top:${100 + i * 92}px;"><span class="${P}tico"><span id="${P}tbad-${i}" style="opacity:${i === 2 ? 1 : 0};">${cross(44)}</span><span id="${P}tok-${i}" style="position:absolute;left:0;top:0;opacity:${i === 2 ? 0 : 1};">${tick(44)}</span></span>${t}</div>`).join("")}
  <div id="${P}tsum" class="${P}tsum" style="color:${C.errText};border-color:${C.err};">1 lỗi · 3 đạt</div>
  <div id="${P}tsum2" class="${P}tsum" style="color:${C.ok};border-color:${C.ok};opacity:0;">Tất cả đạt</div>
</div>`,
  review: (P) => `
<div id="${P}app-review" class="${P}app" style="background:#0B1424;">
  <div class="${P}tabs"><span class="${P}tabon">Xem lại code · #42 đăng nhập</span></div>
  <div id="${P}rvcount" class="${P}rvcount">Góp ý: <b id="${P}rvn">0</b><span id="${P}rvdone" style="opacity:0;margin-left:14px;color:${C.ok};">Đã sửa <b id="${P}rvd">0</b>/8</span></div>
  ${Array.from({ length: 8 }, (_, i) => `<div class="${P}rvrow" style="top:${140 + i * 66}px;"><span class="${P}ln">${14 + i * 3}</span><span class="${P}rvcode">${["const so = nhap.trim();", "if (so.length < 10) {", "  baoLoi(\"Số chưa đủ\");", "guiMa(so);", "const ma = taoMa(6);", "luuMa(so, ma, 5 * 60);", "return { ok: true };", "} catch (e) { ghiLoi(e); }"][i]}</span>
    <span id="${P}rc-${i}" class="${P}rc" style="opacity:0;"><span id="${P}rcq-${i}">${COMMENT_ICON}</span><span id="${P}rck-${i}" style="position:absolute;left:0;top:0;opacity:0;">${tick(44)}</span></span></div>`).join("")}
</div>`,
  log: (P) => `
<div id="${P}app-log" class="${P}app" style="background:#070D17;">
  <div class="${P}tabs"><span class="${P}tabon">Nhật ký lỗi · máy chủ thử</span></div>
  <div style="position:absolute;left:0;right:0;top:58px;bottom:0;overflow:hidden;"><div id="${P}logscroll" style="position:absolute;left:0;right:0;top:0;">
  ${Array.from({ length: 40 }, (_, i) => { const m = 1 + i; const t = `16:${String(Math.min(59, Math.floor(m * 0.85))).padStart(2, "0")}`; const bad = i % 4 === 1; return `<div style="height:46px;line-height:46px;${mono}font-size:23px;white-space:pre;padding-left:16px;color:${bad ? C.errText : "#9FB1C6"};">[${t}] ${bad ? "LỖI  đặt hàng: số điện thoại không hợp lệ" : ["đăng nhập… ok", "gửi mã… ok", "đọc giỏ hàng… ok"][i % 3]}</div>`; }).join("")}
  </div></div>
</div>`,
  // 16:40–16:55: the check I changed for login (left) is also called by the order page (right).
  // #…fixL is the line added on the left (height 0 until typed); #…fixR replaces line 1 on the right, so the
  // call that #…link starts from doesn't move. The link runs in the free band between the tabs and the code.
  conflict: (P) => `
<div id="${P}app-conflict" class="${P}app" style="background:#0B1424;">
  <div class="${P}pane" style="left:0;"><div class="${P}ptab">dang-nhap.js</div>
    <div class="${P}pcode">
      <div class="${P}pl"><span class="${P}ln">1</span><span class="${P}kw">function</span> <span id="${P}fnL">kiemTraSo</span>(so) {</div>
      <div id="${P}fixL" class="${P}pl ${P}plfix" style="height:0;"><span class="${P}ln">+</span>  so = chuanHoaSo(so);</div>
      <div class="${P}pl"><span class="${P}ln">2</span>  <span class="${P}kw">return</span> so.length <span id="${P}rule" class="${P}rule">=== 10</span>;</div>
      <div class="${P}pl"><span class="${P}ln">3</span>}</div>
    </div>
    <div id="${P}rulel" class="${P}rulel" style="opacity:0;">Chỉ nhận đúng 10 số</div>
    <div id="${P}okL" class="${P}pstat" style="color:${C.ok};border-color:${C.ok};opacity:0;">${tick(36)}Đăng nhập: chạy được</div>
  </div>
  <div class="${P}pane" style="left:478px;"><div class="${P}ptab" style="text-align:right;">dat-hang.js</div>
    <div class="${P}pcode">
      <div class="${P}pl" style="color:#6B7A90;"><span class="${P}ln">1</span>// tạo đơn hàng</div>
      <div id="${P}fixR" class="${P}pl" style="position:absolute;left:0;right:0;top:0;background:#16383B;color:#9BE3C3;opacity:0;"><span class="${P}ln">1</span>soNhan = chuanHoaSo(soNhan);</div>
      <div class="${P}pl"><span class="${P}ln">2</span><span class="${P}kw">if</span> (!<span id="${P}fnR">kiemTraSo</span>(soNhan)) {</div>
      <div class="${P}pl"><span class="${P}ln">3</span>  baoLoi("Số không hợp lệ");</div>
      <div class="${P}pl"><span class="${P}ln">4</span>}</div>
    </div>
    <div id="${P}order" class="${P}order"><span>Đơn #318 · người nhận</span><b id="${P}ordnum">+84 912 xxx xxx<i id="${P}ordx"></i></b><em id="${P}ordfix" style="opacity:0;">→ 0912 xxx xxx</em></div>
    <div id="${P}badR" class="${P}pstat" style="color:${C.errText};border-color:${C.err};opacity:0;">${cross(36)}Đặt hàng: bị chặn</div>
    <div id="${P}okR" class="${P}pstat" style="color:${C.ok};border-color:${C.ok};opacity:0;">${tick(36)}Đặt hàng: chạy được</div>
  </div>
  <svg width="${SCR.w}" height="${SCR.h - 34}" viewBox="0 0 ${SCR.w} ${SCR.h - 34}" style="position:absolute;left:0;top:0;overflow:visible;pointer-events:none;">
    <path id="${P}link" d="M661 176 C 650 84, 270 80, 236 126" stroke="${C.err}" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="560" stroke-dashoffset="560"/>
    <path id="${P}linkh" d="M256 117 L236 126 L238 104" stroke="${C.err}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
  </svg>
  <div id="${P}linkl" class="${P}linkl" style="opacity:0;">dùng chung</div>
</div>`,
  docs: (P) => `
<div id="${P}app-docs" class="${P}app" style="background:#F5EFE4;color:#0F1E33;">
  <div style="position:absolute;left:0;right:0;top:0;height:64px;background:#E4DCCB;display:flex;align-items:center;padding:0 30px;font-size:24px;font-weight:700;color:#3A4A63;">Tài liệu chính thức · Công cụ kiểm thử mới</div>
  <div style="position:absolute;left:0;right:0;top:64px;bottom:0;overflow:hidden;"><div id="${P}docscroll" style="position:absolute;left:0;right:0;top:0;">
    <div style="position:absolute;left:40px;top:30px;font-size:44px;font-weight:800;">Bắt đầu trong 5 phút</div>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<div style="position:absolute;left:40px;right:${60 + (i % 3) * 90}px;top:${120 + i * 74}px;height:18px;border-radius:9px;background:#0F1E33;opacity:0.14;"></div>`).join("")}
    <div style="position:absolute;left:40px;right:40px;top:330px;height:128px;border-radius:14px;background:#0F1E33;${mono}font-size:26px;color:#9BE3C3;padding:22px 26px;line-height:1.6;white-space:pre;">cai-dat cong-cu-moi\nchay-thu --tat-ca</div>
    <div id="${P}hl-0" style="position:absolute;left:34px;top:110px;width:720px;height:38px;border-radius:8px;background:${C.warn};opacity:0;mix-blend-mode:multiply;transform-origin:0 50%;"></div>
    <div id="${P}hl-1" style="position:absolute;left:34px;top:554px;width:600px;height:38px;border-radius:8px;background:${C.warn};opacity:0;mix-blend-mode:multiply;transform-origin:0 50%;"></div>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<div style="position:absolute;left:40px;right:${80 + (i % 2) * 140}px;top:${720 + i * 74}px;height:18px;border-radius:9px;background:#0F1E33;opacity:0.14;"></div>`).join("")}
  </div></div>
</div>`,
  notes: (P) => `
<div id="${P}app-notes" class="${P}app" style="background:#F5EFE4;color:#0F1E33;">
  <div style="position:absolute;left:44px;top:40px;font-size:46px;font-weight:800;">Việc ngày mai</div>
  ${[0, 1, 2].map((i) => `<svg id="${P}scr-${i}" width="760" height="70" viewBox="0 0 760 70" style="position:absolute;left:44px;top:${150 + i * 96}px;"><circle cx="18" cy="35" r="10" fill="#0F1E33" fill-opacity="0.5"/><path d="M50 40 c 30 -24 50 18 80 0 s 50 -20 80 2 s 60 16 90 -6 s 50 -18 80 4 s ${40 + i * 10} 16 ${70 - i * 12} -6" stroke="#0F1E33" stroke-opacity="0.55" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="900" stroke-dashoffset="900"/></svg>`).join("")}
</div>`,
};
const COMMENT_ICON = `<svg width="44" height="44" viewBox="0 0 24 24"><path d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-4 4v-4H5a2 2 0 0 1-2-2z" fill="${C.warn}"/><path d="M7 8h10M7 12h6" stroke="#0F1E33" stroke-width="2" stroke-linecap="round"/></svg>`;

export const officeCss = (P) => `
.${P}pan{position:absolute;left:0;top:0;width:2400px;height:${H}px;}
.${P}wall{position:absolute;left:0;top:0;width:2400px;height:${H}px;}
.${P}deskband{position:absolute;left:0;top:1150px;width:2400px;height:${H - 1150}px;background:linear-gradient(180deg,#2C4466 0%,#22344F 30%,#17263C 100%);border-top:6px solid ${C.deskEdge};}
.${P}deskglow{position:absolute;left:120px;top:1150px;width:840px;height:300px;background:radial-gradient(ellipse at 50% 0%, rgba(120,200,220,0.16), rgba(120,200,220,0) 70%);}
.${P}screen{position:absolute;left:${SCR.x}px;top:${SCR.y}px;width:${SCR.w}px;height:${SCR.h}px;border-radius:8px;overflow:hidden;background:linear-gradient(160deg,#16314F,#0E1D31);}
.${P}menubar{position:absolute;left:0;right:0;top:0;height:34px;padding:0 18px;display:flex;justify-content:space-between;align-items:center;font-size:19px;font-weight:600;color:${C.text};background:rgba(7,13,23,0.55);z-index:5;}
.${P}app{position:absolute;left:0;top:34px;width:${SCR.w}px;height:${SCR.h - 34}px;overflow:hidden;background:#12233A;}
.${P}off{position:absolute;inset:0;background:#05080E;opacity:0;z-index:9;}
.${P}apptitle{position:absolute;left:36px;top:24px;font-size:36px;font-weight:800;}
.${P}msg{position:absolute;left:28px;right:28px;min-height:96px;padding:14px 18px;border-radius:16px;background:rgba(245,239,228,0.06);display:flex;gap:16px;align-items:flex-start;}
.${P}msg i{flex:0 0 56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:800;font-size:26px;color:${C.text};}
.${P}msg b{font-size:25px;font-weight:800;}
.${P}msg small{font-size:20px;font-weight:500;color:${C.light};margin-left:8px;}
.${P}msg p{margin:4px 0 0;font-size:29px;font-weight:500;}
.${P}task{position:absolute;left:28px;right:28px;top:470px;height:180px;border-radius:18px;background:rgba(20,184,166,0.12);border:3px solid ${C.teal};padding:18px 24px;display:flex;flex-direction:column;gap:8px;}
.${P}taskid{font-size:24px;font-weight:700;color:${C.teal};}
.${P}task b{font-size:36px;font-weight:800;}
.${P}at{position:absolute;right:24px;top:18px;font-size:30px;font-weight:800;color:${C.ink};background:${C.warn};padding:4px 16px;border-radius:100px;}
.${P}tabs{position:absolute;left:0;right:0;top:0;height:58px;display:flex;gap:4px;padding:10px 14px 0;background:#16263D;font-size:22px;font-weight:600;color:${C.light};}
.${P}tabs span{padding:10px 18px;border-radius:10px 10px 0 0;}
.${P}tabon{background:#0B1424;color:${C.text};}
.${P}code{position:absolute;left:0;right:0;${mono}font-size:28px;}
.${P}cl{height:58px;line-height:58px;white-space:pre;padding-left:14px;color:#D8DEE8;}
.${P}ln{display:inline-block;width:58px;color:#5C6B82;}
.${P}kw{color:#7FD4C9;}
.${P}ghost{color:#6B7A90;font-style:italic;}
.${P}req{position:absolute;left:36px;width:520px;height:64px;display:flex;align-items:center;gap:16px;font-size:30px;font-weight:600;}
.${P}req i{flex:0 0 18px;height:18px;border-radius:50%;background:${C.teal};}
.${P}wire{position:absolute;right:32px;top:30px;width:320px;height:600px;border-radius:30px;border:4px dashed rgba(245,239,228,0.35);}
.${P}wtop{position:absolute;left:110px;top:16px;width:100px;height:14px;border-radius:7px;background:rgba(245,239,228,0.25);}
.${P}wlbl{position:absolute;left:28px;top:130px;font-size:22px;font-weight:700;color:${C.muted};}
.${P}wfield{position:absolute;left:28px;right:28px;top:166px;height:62px;border-radius:12px;border:3px solid rgba(245,239,228,0.3);display:flex;align-items:center;padding:0 14px;font-size:22px;color:${C.light};${mono}}
.${P}wbtn{position:absolute;left:28px;right:28px;top:246px;height:60px;border-radius:12px;background:${C.teal};color:#0B1424;font-size:24px;font-weight:800;display:flex;align-items:center;justify-content:center;}
.${P}wotp{position:absolute;left:28px;right:28px;top:368px;display:flex;gap:8px;}
.${P}wotp i{flex:1;height:58px;border-radius:10px;border:3px solid rgba(245,239,228,0.3);}
.${P}dm{position:absolute;left:36px;width:520px;padding:12px 20px;border-radius:16px;background:rgba(245,239,228,0.1);}
.${P}dm b{display:block;font-size:22px;font-weight:700;color:${C.light};}
.${P}dm p{margin:2px 0 0;font-size:30px;font-weight:700;}
.${P}dmr{background:rgba(20,184,166,0.2);border:2px solid ${C.teal};}
.${P}trow{position:absolute;left:30px;right:30px;height:76px;border-radius:14px;background:rgba(245,239,228,0.05);display:flex;align-items:center;gap:18px;padding:0 20px;font-size:31px;font-weight:600;}
.${P}tico{position:relative;width:44px;height:44px;flex:0 0 44px;}
.${P}tsum{position:absolute;left:30px;right:30px;top:500px;height:110px;border-radius:18px;border:4px solid;display:flex;align-items:center;justify-content:center;font-size:48px;font-weight:800;background:rgba(7,13,23,0.6);}
.${P}rvcount{position:absolute;left:30px;top:76px;font-size:32px;font-weight:800;}
.${P}rvcount b{color:${C.warn};font-variant-numeric:tabular-nums;}
.${P}rvrow{position:absolute;left:0;right:0;height:60px;display:flex;align-items:center;${mono}font-size:25px;color:#D8DEE8;padding-left:14px;}
.${P}rvcode{white-space:pre;}
.${P}rc{position:absolute;right:30px;top:8px;width:44px;height:44px;}
.${P}pane{position:absolute;top:0;width:466px;height:100%;background:#0B1424;}
.${P}pane + .${P}pane{border-left:4px solid #16263D;}
.${P}ptab{height:58px;line-height:58px;padding:0 18px;background:#16263D;font-size:24px;font-weight:700;color:${C.text};white-space:nowrap;overflow:hidden;}
.${P}ptab small{font-size:20px;font-weight:600;color:${C.light};}
.${P}pcode{position:absolute;left:0;right:0;top:118px;${mono}font-size:23px;}
.${P}pl{height:50px;line-height:50px;white-space:pre;padding-left:8px;color:#D8DEE8;overflow:hidden;}
.${P}pl .${P}ln{width:40px;}
.${P}plfix{background:rgba(63,182,139,0.22);color:#9BE3C3;}
.${P}rule{border-radius:6px;padding:0 4px;}
.${P}order{position:absolute;left:22px;right:22px;top:380px;padding:16px 20px;border-radius:16px;background:rgba(245,239,228,0.07);border:2px solid rgba(245,239,228,0.18);}
.${P}order span{display:block;font-size:24px;font-weight:600;color:${C.light};}
.${P}order b{position:relative;display:inline-block;margin-top:4px;font-size:36px;font-weight:800;font-variant-numeric:tabular-nums;}
.${P}order i{position:absolute;left:-6px;right:-6px;top:50%;height:6px;border-radius:3px;background:${C.err};transform:scaleX(0);transform-origin:0 50%;}
.${P}order em{display:block;font-style:normal;font-size:32px;font-weight:800;color:#9BE3C3;font-variant-numeric:tabular-nums;}
.${P}rulel{position:absolute;left:22px;top:340px;padding:8px 18px;border-radius:100px;background:${C.warn};color:${C.ink};font-size:26px;font-weight:800;white-space:nowrap;}
.${P}pstat{position:absolute;left:22px;right:22px;top:560px;height:76px;border-radius:16px;border:4px solid;background:rgba(7,13,23,0.6);display:flex;align-items:center;justify-content:center;gap:12px;font-size:28px;font-weight:800;}
.${P}linkl{position:absolute;left:380px;top:72px;padding:4px 16px;border-radius:100px;background:${C.err};color:#FFF6F0;font-size:24px;font-weight:800;white-space:nowrap;}
.${P}toastok{border-color:${C.ok} !important;background:#0E2A22 !important;}
.${P}toastok span{color:#9BE3C3 !important;}
.${P}toast{position:absolute;left:70px;right:70px;padding:20px 26px;border-radius:20px;background:#2A0E12;border:4px solid ${C.err};display:flex;gap:18px;align-items:center;box-shadow:0 14px 30px rgba(0,0,0,0.45);}
.${P}toast i{flex:0 0 64px;height:64px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:800;font-size:30px;color:${C.text};background:#2E6A6A;}
.${P}toast b{display:block;font-size:26px;font-weight:700;color:${C.muted};}
.${P}toast span{display:block;font-size:42px;font-weight:800;color:${C.errText};}
.${P}card{position:absolute;left:60px;right:60px;padding:30px 34px;border-radius:26px;background:#0B1424;border:3px solid ${C.teal};box-shadow:0 24px 50px rgba(0,0,0,0.5);}
.${P}bigclock{position:absolute;right:56px;top:300px;padding:10px 24px;border-radius:18px;background:rgba(11,20,36,0.92);border:3px solid ${C.warn};font-size:64px;font-weight:800;color:${C.warn};font-variant-numeric:tabular-nums;display:flex;align-items:center;gap:14px;}
`;

// the desk world (camera layer); `screen` = HTML for the apps; `menu` = [app name, clock]
export const officeWorld = (P, { tod = "morning", cup = "coffee", screen = "", menu = ["", ""], extra = "" } = {}) => `
<div id="${P}pan" class="${P}pan">
  <div id="${P}wall" class="${P}wall" style="filter:blur(1.6px);">${wallSvg(P, tod)}</div>
  <div class="${P}deskband"></div><div class="${P}deskglow"></div>
  ${monitorSvg()}
  <div id="${P}screen" class="${P}screen"><div class="${P}menubar"><span id="${P}appname" style="font-weight:700;">${menu[0]}</span><span id="${P}clock">${menu[1]}</span></div>${screen}<div id="${P}off" class="${P}off"></div></div>
  ${deskPhoneSvg(P)}
  ${keyboardSvg(P)}
  ${duckSvg(P)}
  ${cup === "coffee" ? coffeeSvg(P) : teaSvg(P)}
  ${maiSvg(P)}
  ${quanSvg(P)}
  ${extra}
</div>`;

// GSAP helpers for the desk world (inserted into a frame script)
export const officeJs = (cam0 = 0, hands0 = 0) => `
  const PAR = ${PARALLAX};
  gsap.set($("pan"), { x: ${-cam0} });
  gsap.set($("wall"), { x: ${r2(cam0 * (1 - PARALLAX))} });
  gsap.set($("fg"), { y: ${hands0 * 900} });
  const pan = (to, at, dur) => { dur = dur || 0.8;
    tl.to($("pan"), { x: -to, duration: dur, ease: "power2.inOut" }, at);
    tl.to($("wall"), { x: to * (1 - PAR), duration: dur, ease: "power2.inOut" }, at);
    tl.to($("zoom"), { filter: "blur(5px)", duration: dur * 0.45, ease: "power1.in" }, at);
    tl.to($("zoom"), { filter: "blur(0px)", duration: dur * 0.55, ease: "power1.out" }, at + dur * 0.45); };
  const hands = (to, at, dur) => tl.to($("fg"), { y: to * 900, duration: dur || 0.5, ease: to ? "power2.in" : "power3.out" }, at);
  // typing: alternate the hands and press keys (seek-safe, fixed pattern)
  const type = (t0, t1) => { let k = 0; for (let t = t0; t < t1 - 0.1; t += 0.13, k++) { const h = k % 2 ? "hand-r" : "hand-l"; tl.to($(h), { y: -7, duration: 0.06, ease: "power1.out" }, t); tl.to($(h), { y: 0, duration: 0.07, ease: "power1.in" }, t + 0.06); const key = $("key-" + (1 + (k * 7) % 3) + "-" + ((k * 5) % 14)); if (key) { tl.to(key, { fill: "#4A6A90", duration: 0.04 }, t); tl.to(key, { fill: "#2E4566", duration: 0.08 }, t + 0.06); } } };
  // idle hands: a slow wrist roll (rotation only, so it never fights the x/y moves)
  const breathe = (t0, t1) => { for (let t = t0; t < t1 - 1.5; t += 3) { tl.to($("hand-l"), { rotation: -1.2, svgOrigin: "330 1700", duration: 1.5, ease: "sine.inOut" }, t); tl.to($("hand-l"), { rotation: 0, svgOrigin: "330 1700", duration: 1.5, ease: "sine.inOut" }, t + 1.5); tl.to($("hand-r"), { rotation: 1.2, svgOrigin: "750 1700", duration: 1.5, ease: "sine.inOut" }, t + 0.4); tl.to($("hand-r"), { rotation: 0, svgOrigin: "750 1700", duration: 1.5, ease: "sine.inOut" }, t + 1.9); } };
  const steam = (t0, t1) => { for (let t = t0, k = 0; t < t1 - 0.4; t += 0.9, k++) { const el = $("steam-" + (k % 3)); if (!el) return; tl.fromTo(el, { y: 0, opacity: 0.0 }, { y: -40, opacity: 0.9, duration: 0.9, ease: "sine.out", immediateRender: false }, t); tl.to(el, { opacity: 0, duration: 0.5, ease: "sine.in" }, t + 0.9); } };
  const talk = (openId, closedId, words) => { words.forEach(function (w) { tl.set($(openId), { opacity: 1 }, w[0]); if (closedId) tl.set($(closedId), { opacity: 0 }, w[0]); tl.set($(openId), { opacity: 0 }, Math.min(w[1], w[0] + 0.16)); if (closedId) tl.set($(closedId), { opacity: 1 }, Math.min(w[1], w[0] + 0.16)); }); };
  const app = (id, at) => { document.querySelectorAll("." + P + "app").forEach(function (el) { tl.set(el, { autoAlpha: el.id === P + "app-" + id ? 1 : 0 }, at); }); };
  const clock = (t, at) => tl.set($("clock"), { textContent: t }, at);
  steam(0, D);`;

// ── the meeting room (frame 9): the task board on a wall screen, anh Quân beside it,
// the team around the table seen from behind, POV hands on a notebook ────────────────
const TV = { x: 64, y: 262, s: 0.8 };
const seatSvg = (P, id, x, y, sc, { hair, skin, skinD, shirt, face, long = false, phones = false }) => `
<g transform="translate(${x} ${y}) scale(${sc})">
  <rect x="-12" y="300" width="24" height="120" fill="#0B1424"/>
  <path d="M-118 330 C -118 140 -80 66 0 62 C 80 66 118 140 118 330 Z" fill="${shirt}"/>
  ${phones ? `<path d="M-62 70 C -62 116 62 116 62 70" stroke="${C.teal}" stroke-width="16" fill="none" stroke-linecap="round"/>` : ""}
  <g id="${P}seat-${id}-head">
    <rect x="-22" y="0" width="44" height="70" rx="16" fill="${skin}"/>
    ${long ? `<rect x="-78" y="-60" width="156" height="150" rx="60" fill="${hair}"/>` : ""}
    <circle cx="0" cy="-40" r="76" fill="${skin}" stroke="${skinD}" stroke-width="3"/>
    <circle cx="${-face * 20}" cy="-50" r="76" fill="${hair}"/>
    <ellipse cx="${face * 40}" cy="-24" rx="11" ry="16" fill="${skin}" stroke="${skinD}" stroke-width="3"/>
  </g>
  <rect x="-104" y="150" width="208" height="190" rx="40" fill="#0B1424" stroke="#22344F" stroke-width="4"/>
</g>`;
export const roomWorld = (P, screen) => `
<div id="${P}pan" style="position:absolute;inset:0;">
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="position:absolute;left:0;top:0;">
  <defs><linearGradient id="${P}rwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A2D48"/><stop offset="1" stop-color="#132540"/></linearGradient>
    <radialGradient id="${P}glow" cx="0.5" cy="0.5" r="0.6"><stop offset="0" stop-color="#F5EFE4" stop-opacity="0.12"/><stop offset="1" stop-color="#F5EFE4" stop-opacity="0"/></radialGradient></defs>
  <rect width="${W}" height="960" fill="url(#${P}rwall)"/>
  <rect y="960" width="${W}" height="${H - 960}" fill="#16263D"/>
  <rect y="952" width="${W}" height="10" fill="${C.deskEdge}"/>
  <ellipse cx="${TV.x + 400}" cy="${TV.y + 310}" rx="620" ry="460" fill="url(#${P}glow)"/>
  <rect x="${TV.x - 16}" y="${TV.y - 16}" width="${Math.round(SCR.w * TV.s) + 32}" height="${Math.round(SCR.h * TV.s) + 32}" rx="18" fill="#070D17" stroke="#F5EFE4" stroke-opacity="0.14" stroke-width="3"/>
</svg>
<div style="position:absolute;left:0;top:0;transform:translate(${r2(TV.x - SCR.x * TV.s)}px,${r2(TV.y - SCR.y * TV.s)}px) scale(${TV.s});transform-origin:0 0;">${screen}</div>
<div style="position:absolute;left:0;top:0;transform:translate(-856px,30px) scale(0.8);transform-origin:0 0;">
  <svg width="420" height="${H}" viewBox="2040 0 420 ${H}" style="position:absolute;left:2040px;top:0;"><rect x="2172" y="1120" width="68" height="180" rx="16" fill="#0E1A2C"/><rect x="2260" y="1120" width="68" height="180" rx="16" fill="#0E1A2C"/><ellipse cx="2200" cy="1302" rx="46" ry="18" fill="#0A1424"/><ellipse cx="2300" cy="1302" rx="46" ry="18" fill="#0A1424"/></svg>
  ${quanSvg(P)}
</div>
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="position:absolute;left:0;top:0;">
  ${seatSvg(P, "tuan", 205, 1040, 0.58, { hair: "#1A1412", skin: SKIN, skinD: SKIN_D, shirt: "#3A5374", face: 1 })}
  <polygon points="330,960 750,960 1200,1920 -120,1920" fill="#2C4262" stroke="#3A5374" stroke-width="4" stroke-linejoin="round"/>
  <g transform="translate(560 1040) scale(0.7)"><rect x="0" y="40" width="260" height="20" rx="6" fill="#0B1424"/><path d="M20 40 L40 -110 L240 -110 L260 40 Z" fill="#16263D" stroke="#0B1424" stroke-width="5"/></g>
  <polygon points="290,1400 790,1400 850,1760 230,1760" fill="#F5EFE4" fill-opacity="0.92"/>
  ${[0, 1, 2, 3, 4].map((i) => `<path d="M${300 - i * 10} ${1460 + i * 60} H${780 + i * 10}" stroke="#8796A9" stroke-opacity="0.5" stroke-width="4"/>`).join("")}
  ${[0, 1, 2].map((i) => `<path id="${P}nb-${i}" d="M${330 - i * 8} ${1480 + i * 60} c 30 -20 50 14 80 0 s 50 -18 80 2 s 60 14 90 -6 s 40 -14 70 2" stroke="#1B2E4A" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="500" stroke-dashoffset="500"/>`).join("")}
  ${seatSvg(P, "mai", 70, 1240, 1.15, { hair: "#2A2320", skin: MAI_SKIN, skinD: MAI_SKIN_D, shirt: "#F5EFE4", face: 1, long: true, phones: true })}
  ${seatSvg(P, "lan", 1010, 1260, 1.1, { hair: "#2A2320", skin: QUAN_SKIN, skinD: QUAN_SKIN_D, shirt: "#2E6A6A", face: -1 })}
</svg>
</div>`;
// the task board shown on the meeting-room screen (same markup size as the monitor screen)
export const boardScreen = (P) => `
<div class="${P}screen" style="position:absolute;left:${SCR.x}px;top:${SCR.y}px;"><div class="${P}menubar"><span style="font-weight:700;">Bảng việc · nhóm web</span><span>15:00</span></div>
<div class="${P}app" style="background:#12233A;">
  ${["Làm trước", "Tuần này", "Tuần sau"].map((h, i) => `<div style="position:absolute;left:${20 + i * 306}px;top:20px;width:290px;height:650px;border-radius:16px;background:rgba(245,239,228,0.05);"><div style="padding:16px 18px;font-size:30px;font-weight:800;color:${[C.warn, C.teal, C.muted][i]};">${h}</div></div>`).join("")}
  ${[["Đăng nhập bằng số điện thoại", 1, 0], ["Sửa lỗi giỏ hàng", 1, 1], ["Đổi màu nút bấm", 0, 0]].map(([t, col, row], i) => `<div id="${P}kb-${i}" class="${P}kb" style="left:${32 + col * 306}px;top:${100 + row * 170}px;">${t}</div>`).join("")}
</div></div>`;
export const roomCss = (P) => `
.${P}kb{position:absolute;width:266px;height:150px;border-radius:14px;background:#F5EFE4;color:#0F1E33;font-size:29px;font-weight:800;line-height:1.25;padding:16px 18px;box-shadow:0 8px 18px rgba(0,0,0,0.35);}
`;
