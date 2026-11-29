// The developer's own-machine tools for "mot-ngay-lap-trinh-vien" (part 1, 11:00–11:40 and 16:20–16:50):
// six small apps run side by side in terminal windows (a 3×2 grid, snake order, linked in flow order),
// which fold into a strip of six numbered boxes for the debugger: a ⏸ marker walks the strip, a code
// panel with a red breakpoint dot, a variables panel, and the side cards (test shop page, the
// "Đơn → Thanh toán" check table, the checkout result). Morning and afternoon use the same pieces with
// different app names, so the debugger looks familiar at 16:20.
// Everything is HTML inside the monitor app area (app coordinates: 944 × 690, origin at the app's top left).

import { C, cross, r2, tick } from "./common.mjs";
import { SCR } from "./office.mjs";

export const FLOWS = {
  login: { title: "Luồng đăng nhập", names: ["Giao diện", "Cổng kết nối", "Đăng nhập", "Gửi mã", "Tài khoản", "Thông báo"] },
  order: { title: "Luồng đặt hàng", names: ["Giao diện", "Cổng kết nối", "Giỏ hàng", "Đặt hàng", "Thanh toán", "Hoá đơn"] },
};
// the app area in world coordinates (below the 34 px menubar of the monitor screen)
export const APP = { x: SCR.x, y: SCR.y + 34, w: SCR.w, h: SCR.h - 34 };
export const world = (ax, ay) => [APP.x + ax, APP.y + ay];

// terminal grid, snake order (top row left → right, bottom row right → left) so the links stay short
const GW = 284, GH = 280, GX = [16, 330, 644], GY = [66, 382];
const SNAKE = [[0, 0], [0, 1], [0, 2], [1, 2], [1, 1], [1, 0]];
export const GRID = SNAKE.map(([r, c]) => ({ x: GX[c], y: GY[r], w: GW, h: GH }));
export const STRIP = [0, 1, 2, 3, 4, 5].map((k) => ({ x: 16 + k * 154, y: 14, w: 142, h: 104 }));
export const LEFT = { x: 16, y: 180, w: 912, h: 494 }, LEFT_N = 500;     // code panel, full and narrowed
export const RIGHT = { x: 532, y: 180, w: 396, h: 494 };                  // variables / table / result
export const LINE = { top: 58, h: 50, text: 66, ch: 13.2 };                // code lines inside the code panel
const MK_W = 60;
export const markX = (k) => STRIP[k].x + STRIP[k].w / 2 - MK_W / 2;
// the ▶ button of grid window k, and a strip box centre (app coordinates)
export const gridBtn = (k) => [GRID[k].x + GW / 2, GRID[k].y + GH - 40];

const LINKS = [
  [GX[0] + GW, GY[0] + GH / 2, GX[1], GY[0] + GH / 2], [GX[1] + GW, GY[0] + GH / 2, GX[2], GY[0] + GH / 2],
  [GX[2] + GW / 2, GY[0] + GH, GX[2] + GW / 2, GY[1]],
  [GX[2], GY[1] + GH / 2, GX[1] + GW, GY[1] + GH / 2], [GX[1], GY[1] + GH / 2, GX[0] + GW, GY[1] + GH / 2],
];
const chevron = ([x0, y0, x1, y1]) => { const dx = Math.sign(x1 - x0), dy = Math.sign(y1 - y0); const tx = (x0 + x1) / 2 + dx * 5, ty = (y0 + y1) / 2 + dy * 5; return dx ? `M${tx - dx * 9} ${ty - 9} L${tx} ${ty} L${tx - dx * 9} ${ty + 9}` : `M${tx - 9} ${ty - dy * 9} L${tx} ${ty} L${tx + 9} ${ty - dy * 9}`; };

const mono = `font-family:'JetBrains Mono';`;
export const DBG_CSS = `
.$Papp-dbg{background:#0B1424;}
.$Pgtitle{position:absolute;left:22px;top:16px;font-size:26px;font-weight:800;color:${C.muted};white-space:nowrap;}
.$Pgtitle b{color:${C.text};}
.$Psv{position:absolute;border-radius:16px;background:#16263D;border:3px solid #3A5374;overflow:hidden;}
.$Pgc{position:absolute;left:0;top:0;width:${GW - 6}px;height:${GH - 6}px;}
.$Pwbar{height:48px;display:flex;align-items:center;gap:10px;padding:0 14px;background:#0F1E33;font-size:22px;font-weight:800;white-space:nowrap;}
.$Pwdot{flex:0 0 16px;height:16px;border-radius:50%;background:#56739A;}
.$Pwbody{padding:12px 16px;${mono}font-size:22px;line-height:36px;color:#9FB1C6;white-space:pre;}
.$Pwok{color:#9BE3C3;}
.$Pwurl{color:${C.warn};}
.$Prbtn{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);display:flex;align-items:center;gap:10px;padding:8px 22px;border-radius:12px;background:${C.teal};color:#0B1424;font-size:24px;font-weight:800;white-space:nowrap;}
.$Pwrun{position:absolute;left:0;right:0;bottom:22px;text-align:center;font-size:24px;font-weight:800;color:#9BE3C3;opacity:0;}
.$Pbxc{position:absolute;left:0;top:0;width:${STRIP[0].w - 6}px;height:${STRIP[0].h - 6}px;}
.$Pbxn{position:absolute;left:8px;top:8px;width:36px;height:36px;border-radius:50%;background:rgba(245,239,228,0.16);display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:800;}
.$Pbpd{position:absolute;left:58px;top:18px;width:16px;height:16px;border-radius:50%;background:${C.err};box-shadow:0 0 0 3px rgba(229,83,75,0.3);opacity:0;}
.$Pbxs{position:absolute;right:8px;top:8px;width:34px;height:34px;}
.$Pbxs span{position:absolute;left:0;top:0;opacity:0;}
.$Pbxm{position:absolute;left:4px;right:4px;bottom:6px;text-align:center;font-size:22px;font-weight:800;line-height:1.1;}
.$Pmk{position:absolute;top:128px;width:${MK_W}px;height:42px;border-radius:12px;background:${C.warn};display:flex;align-items:center;justify-content:center;gap:7px;}
.$Pmk::before{content:"";position:absolute;left:50%;top:-12px;margin-left:-11px;border-left:11px solid transparent;border-right:11px solid transparent;border-bottom:13px solid ${C.warn};}
.$Pmk i{width:8px;height:22px;border-radius:2px;background:#0B1424;}
.$Pcp{position:absolute;border-radius:16px;background:#070D17;border:3px solid #22344F;overflow:hidden;}
.$Pcph{position:absolute;left:0;right:0;top:0;height:46px;display:flex;align-items:center;justify-content:space-between;padding:0 16px;background:#16263D;font-size:22px;font-weight:700;color:${C.text};white-space:nowrap;}
.$Pcph em{font-style:normal;color:${C.light};font-weight:600;}
.$Pccnt{padding:2px 14px;border-radius:100px;border:2px solid ${C.warn};color:${C.warn};font-size:22px;font-weight:800;display:flex;align-items:center;gap:8px;}
.$Pcb{position:absolute;left:0;right:0;top:${LINE.top}px;}
.$Pcl2{position:relative;height:${LINE.h}px;line-height:${LINE.h}px;white-space:pre;${mono}font-size:22px;color:#D8DEE8;}
.$Pcl2 .$Plno{position:absolute;left:20px;width:34px;text-align:right;color:#5C6B82;}
.$Pcl2 .$Pctx{position:absolute;left:${LINE.text}px;}
.$Pcl2 .$Pkw{color:#7FD4C9;}
.$Pcl2 .$Pcm{color:#6B7A90;}
.$Pclbg{position:absolute;left:0;right:0;top:3px;bottom:3px;opacity:0;}
.$Pbpg{position:absolute;left:6px;top:${LINE.h / 2 - 7}px;width:14px;height:14px;border-radius:50%;background:${C.err};}
.$Pbpl{position:absolute;padding:4px 16px;border-radius:100px;border:2px solid ${C.err};background:#2A0E12;color:${C.errText};font-size:22px;font-weight:700;white-space:nowrap;}
.$Pcerr{position:absolute;left:12px;right:12px;bottom:12px;height:58px;border-radius:12px;background:#2A0E12;border:3px solid ${C.err};display:flex;align-items:center;gap:12px;padding:0 16px;font-size:25px;font-weight:800;color:${C.errText};white-space:nowrap;}
.$Pvp{position:absolute;border-radius:16px;background:#101C2E;border:3px solid #3A5374;overflow:hidden;}
.$Pvph{position:absolute;left:0;right:0;top:0;height:50px;display:flex;align-items:center;padding:0 18px;background:#16263D;font-size:24px;font-weight:800;white-space:nowrap;}
.$Pvr{position:absolute;left:14px;right:14px;height:112px;border-radius:12px;background:rgba(245,239,228,0.06);padding:10px 14px 0 26px;}
.$Pvn{display:flex;align-items:center;justify-content:space-between;${mono}font-size:22px;color:#7FD4C9;white-space:nowrap;}
.$Pvt{font-family:"Be Vietnam Pro";font-size:22px;font-weight:700;padding:1px 12px;border-radius:100px;background:rgba(245,239,228,0.12);color:${C.muted};}
.$Pvv{position:relative;margin-top:10px;${mono}font-size:25px;font-weight:700;color:${C.text};white-space:nowrap;}
.$Pvv span{position:absolute;left:0;top:0;}
.$Ptp{position:absolute;border-radius:16px;background:#101C2E;border:3px solid ${C.warn};overflow:hidden;}
.$Pchkrow{position:absolute;left:14px;right:14px;height:76px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 12px;border-radius:12px;background:rgba(245,239,228,0.06);font-size:25px;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap;}
.$Ptx{position:absolute;right:30px;padding:2px 14px;border-radius:100px;background:${C.warn};color:#0B1424;font-size:24px;font-weight:800;}
.$Pshop{position:absolute;border-radius:16px;background:${C.paper};color:${C.ink};overflow:hidden;}
.$Pshbar{height:46px;display:flex;align-items:center;gap:10px;padding:0 16px;background:#E4DCCB;font-size:22px;font-weight:700;color:#3A4A63;}
.$Pshbar i{width:14px;height:14px;border-radius:50%;background:#B8C4D3;}
.$Prescard{position:absolute;border-radius:16px;background:#0E2A22;border:3px solid ${C.ok};overflow:hidden;opacity:0;}
.$Pstk2{position:absolute;padding:10px 22px;border-radius:14px;font-size:30px;font-weight:800;white-space:nowrap;box-shadow:0 10px 22px rgba(0,0,0,0.45);}
`;

// the six services: grid windows (mode "grid") that fold into strip boxes (mode "strip").
// state[k]: "" | "on" (grid: running) | "ok" | "bad"; bp = red breakpoint dots on the boxes
export function services(P, flow, { mode = "grid", on = false, state = [], bp = false, title } = {}) {
  const F = FLOWS[flow];
  const box = (k) => (mode === "grid" ? GRID[k] : STRIP[k]);
  const st = (k) => state[k] ?? "";
  return `
<div id="${P}gtitle" class="${P}gtitle" style="opacity:${mode === "grid" ? 1 : 0};"><b>${F.title}</b>${title ? ` · ${title}` : ""}</div>
<svg id="${P}links" width="${APP.w}" height="${APP.h}" viewBox="0 0 ${APP.w} ${APP.h}" style="position:absolute;left:0;top:0;opacity:${mode === "grid" ? 1 : 0};overflow:visible;">
  ${LINKS.map((l, k) => `<g id="${P}lk-${k}" opacity="${on ? 1 : 0.25}"><path d="M${l[0]} ${l[1]} L${l[2]} ${l[3]}" stroke="${on ? C.teal : "#3A5374"}" stroke-width="8" stroke-linecap="round"/><path d="${chevron(l)}" stroke="${on ? C.teal : "#3A5374"}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`).join("")}
</svg>
${F.names.map((name, k) => { const b = box(k), s = st(k); const run = mode === "grid" && (on || s === "on"); return `
<div id="${P}sv-${k}" class="${P}sv" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;${run ? `border-color:${C.teal};` : ""}${s === "ok" && mode === "strip" ? `border-color:${C.ok};` : ""}${s === "bad" ? `border-color:${C.err};background:#2A0E12;` : ""}">
  <div id="${P}gc-${k}" class="${P}gc" style="opacity:${mode === "grid" ? 1 : 0};">
    <div class="${P}wbar"><i id="${P}dot-${k}" class="${P}wdot" style="${run ? `background:${C.ok};` : ""}"></i>${k + 1} · ${name}</div>
    <div class="${P}wbody">$ khoi-dong
<span id="${P}wok-${k}" class="${P}wok" style="opacity:${run ? 1 : 0};">✓ sẵn sàng</span>${k === 0 ? `
<span id="${P}wurl" class="${P}wurl" style="opacity:${run ? 1 : 0};">localhost:3000</span>` : ""}</div>
    <div id="${P}wbtn-${k}" class="${P}rbtn" style="opacity:${run ? 0 : 1};"><svg width="18" height="20" viewBox="0 0 10 11"><path d="M1 1 L9 5.5 L1 10 Z" fill="#0B1424"/></svg>Chạy</div>
    <div id="${P}wrun-${k}" class="${P}wrun" style="opacity:${run ? 1 : 0};">Đang chạy</div>
  </div>
  <div id="${P}sc-${k}" class="${P}bxc" style="opacity:${mode === "strip" ? 1 : 0};">
    <span class="${P}bxn">${k + 1}</span><i id="${P}bp-${k}" class="${P}bpd" style="opacity:${bp ? 1 : 0};"></i>
    <span class="${P}bxs"><span id="${P}ok-${k}" style="opacity:${s === "ok" ? 1 : 0};">${tick(34)}</span><span id="${P}bad-${k}" style="opacity:${s === "bad" ? 1 : 0};">${cross(34)}</span></span>
    <b class="${P}bxm">${name}</b>
  </div>
</div>`; }).join("")}`;
}
// the ⏸ marker under strip box k (hidden when k < 0)
// it sits at box 0 and moves by x (a transform, so the motion stays sub-pixel smooth)
export const markDX = (k) => markX(k) - markX(0);
export const marker = (P, k) => `<div id="${P}mk" class="${P}mk" style="left:${markX(0)}px;transform:translate(${markDX(Math.max(0, k))}px,0px);opacity:${k < 0 ? 0 : 1};"><i></i><i></i></div>`;

// a code body: lines [[cls, html]] (cls: "" | "kw"…); bp = 0-based line with the breakpoint dot
export const codeBody = (P, id, lines, { bp = 1, show = true } = {}) => `
<div id="${P}${id}" class="${P}cb" style="opacity:${show ? 1 : 0};">${lines.map((html, i) => `
  <div id="${P}${id}-l${i}" class="${P}cl2"><div id="${P}${id}-bg${i}" class="${P}clbg"></div>${i === bp ? `<i id="${P}${id}-bp" class="${P}bpg"></i>` : ""}<span class="${P}lno">${i + 1}</span><span class="${P}ctx">${html.replaceAll("$P", P)}</span></div>`).join("")}
</div>`;
export const codePanel = (P, { file, bodies, w = LEFT.w, show = true, counter = "", err = "" }) => `
<div id="${P}cp" class="${P}cp" style="left:${LEFT.x}px;top:${LEFT.y}px;width:${w}px;height:${LEFT.h}px;opacity:${show ? 1 : 0};">
  <div class="${P}cph"><span id="${P}cfile">${file}</span><span id="${P}ccnt" class="${P}ccnt" style="opacity:${counter ? 1 : 0};"><span id="${P}ccntt">${counter}</span></span></div>
  ${bodies}
  ${err ? `<div id="${P}cerr" class="${P}cerr" style="opacity:0;">${cross(36)}<span>${err}</span></div>` : ""}
</div>`;
// variables panel; rows [{ id, name, tag, value, tone ("" | "bad" | "ok"), show }]
export const varsPanel = (P, rows, { show = true, x = 0, extra = "" } = {}) => `
<div id="${P}vp" class="${P}vp" style="left:${RIGHT.x}px;top:${RIGHT.y}px;width:${RIGHT.w}px;height:${RIGHT.h}px;opacity:${show ? 1 : 0};transform:translateX(${x}px);">
  <div class="${P}vph">Biến (ô chứa dữ liệu)</div>
  ${rows.map((r, i) => `<div id="${P}vr-${r.id}" class="${P}vr" style="top:${64 + i * 124}px;opacity:${r.show === false ? 0 : 1};${r.tone === "bad" ? "background:rgba(229,83,75,0.28);" : r.tone === "ok" ? "background:rgba(63,182,139,0.2);" : ""}">
    <div class="${P}vn"><span>${r.name} =</span><span id="${P}vt-${r.id}" class="${P}vt">${r.tag}</span></div>
    <div id="${P}vv-${r.id}" class="${P}vv" style="${r.tone === "bad" ? `color:${C.errText};` : r.tone === "ok" ? "color:#9BE3C3;" : ""}">${r.value}</div></div>`).join("")}
  ${extra}
</div>`;

// a hand-drawn loop around an inline piece of code: wrap the text, the loop overshoots like a marker stroke
export const ringPath = (w, h, pad = 14) => {
  const cx = w / 2, cy = h / 2, rx = w / 2 + pad, ry = h / 2 + pad * 0.55, pts = [];
  for (let a = -200; a <= 215; a += 12) { const t = (a * Math.PI) / 180, k = 1 + 0.05 * Math.sin(t * 3) + (a > 150 ? 0.06 : 0); pts.push([r2(cx + Math.cos(t) * rx * k), r2(cy + Math.sin(t) * ry * k)]); }
  return "M" + pts.map((p) => p.join(" ")).join(" L");
};
export const circled = (P, id, text, chars) => {
  const w = r2(chars * LINE.ch), h = LINE.h;
  return `<span id="${P}${id}" style="position:relative;display:inline-block;height:${h}px;vertical-align:top;">${text}<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;left:0;top:0;overflow:visible;"><path id="${P}${id}-ring" d="${ringPath(w, h, 10)}" stroke="${C.err}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="520" stroke-dashoffset="520"/></svg></span>`;
};

// the test shop page on our machine (left area)
export const shopPage = (P, { show = true } = {}) => `
<div id="${P}shop" class="${P}shop" style="left:${LEFT.x}px;top:${LEFT.y}px;width:${LEFT_N}px;height:${LEFT.h}px;opacity:${show ? 1 : 0};">
  <div class="${P}shbar"><i></i><i></i><i></i><span style="margin-left:8px;">Trang thử · localhost:3000</span></div>
  <div style="position:absolute;left:28px;top:70px;font-size:36px;font-weight:800;">Giỏ hàng</div>
  <div id="${P}shi" style="position:absolute;left:20px;right:20px;top:132px;height:118px;border-radius:14px;background:#FFFFFF;display:flex;align-items:center;gap:16px;padding:0 16px;">
    <svg width="78" height="78" viewBox="0 0 40 40"><path d="M13 6 L6 10 L8 17 L12 15 L12 34 L28 34 L28 15 L32 17 L34 10 L27 6 C 25 9 15 9 13 6 Z" fill="${C.teal}" stroke="#0E6B61" stroke-width="1.5" stroke-linejoin="round"/></svg>
    <div style="flex:1;font-size:28px;font-weight:700;line-height:1.25;">Áo thun<br><span style="font-size:24px;color:#5C6B82;">× 1</span></div>
    <b id="${P}shp" style="font-size:30px;font-weight:800;font-variant-numeric:tabular-nums;border-radius:8px;padding:2px 6px;">120.000 đ</b>
  </div>
  <div style="position:absolute;left:28px;right:28px;top:282px;height:3px;background:#D9D0BD;"></div>
  <div style="position:absolute;left:28px;right:28px;top:300px;display:flex;justify-content:space-between;font-size:30px;font-weight:800;"><span>Tổng</span><span id="${P}shtot" style="font-variant-numeric:tabular-nums;">120.000 đ</span></div>
  <div id="${P}shbtn" style="position:absolute;left:28px;right:28px;top:378px;height:76px;border-radius:14px;background:${C.teal};color:#0B1424;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:800;">Đặt hàng</div>
</div>`;

// "Đơn → Thanh toán": rows [[order, paid]] (right area)
export const checkTable = (P, rows, { show = true } = {}) => `
<div id="${P}tp" class="${P}tp" style="left:${RIGHT.x}px;top:${RIGHT.y}px;width:${RIGHT.w}px;height:${RIGHT.h}px;opacity:${show ? 1 : 0};">
  <div class="${P}vph" style="background:#2A2010;justify-content:space-between;"><span>Đơn</span><svg width="40" height="20" viewBox="0 0 40 20"><path d="M2 10 H34 M26 3 L34 10 L26 17" stroke="${C.warn}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Thanh toán</span></div>
  ${rows.map(([a, b], i) => `<div id="${P}trw-${i}" class="${P}chkrow" style="top:${78 + i * 170}px;"><span id="${P}ta-${i}" style="opacity:0;">${a}</span><svg id="${P}tar-${i}" width="34" height="20" viewBox="0 0 34 20" style="opacity:0;"><path d="M2 10 H28 M21 3 L28 10 L21 17" stroke="${C.muted}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><span id="${P}tb-${i}" style="color:${C.errText};opacity:0;">${b}</span></div>
  <div id="${P}tx-${i}" class="${P}tx" style="top:${78 + i * 170 + 86}px;opacity:0;">× 1000</div>`).join("")}
</div>`;

// the checkout result on our machine (right area)
export const resultCard = (P) => `
<div id="${P}rescard" class="${P}rescard" style="left:${RIGHT.x}px;top:${RIGHT.y}px;width:${RIGHT.w}px;height:${RIGHT.h}px;">
  <div class="${P}vph" style="background:#123A2E;">Thanh toán · đơn chạy lại</div>
  <div style="position:absolute;left:24px;top:84px;font-size:26px;font-weight:700;color:${C.muted};">1 áo thun · số tiền</div>
  <div id="${P}rcv" style="position:absolute;left:24px;top:130px;font-size:54px;font-weight:800;color:#9BE3C3;font-variant-numeric:tabular-nums;opacity:0;">120.000 đ</div>
  <div id="${P}rck" style="position:absolute;left:24px;top:230px;display:flex;align-items:center;gap:12px;font-size:30px;font-weight:800;opacity:0;">${tick(48)}Đúng như giỏ hàng</div>
</div>`;
