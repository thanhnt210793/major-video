// Screen apps for the requirement, design and ticket scenes of "mot-ngay-lap-trinh-vien"
// (tools/p1-flows.mjs): the ticket with the case list, the whiteboard flow diagram ("Luồng đăng nhập",
// "Luồng đặt hàng"), the customer's bug ticket, the log viewer with a filter box, the related-checks
// list and the pull-request page. Every app fills the monitor screen below the menubar (class `app`,
// office.mjs); coordinates inside an app are app coordinates (0,0 = top-left of the app area).

import { C, esc, r2, tick } from "./common.mjs";
import { SCR } from "./office.mjs";

// the app area in world coordinates (camera at the monitor, zoom 1)
export const APP = { x: SCR.x, y: SCR.y + 34, w: SCR.w, h: SCR.h - 34 };
export const toWorld = (x, y) => ({ x: APP.x + x, y: APP.y + y });
const mono = "font-family:'JetBrains Mono';";
const INK = "#1B2E4A";

// ── the flow diagram: six nodes in a column, at the same place in every scene that shows it ──
export const FL = { x: 44, w: 292, y0: 92, h: 62, step: 96 };
export const nodeY = (k) => FL.y0 + k * FL.step;
export const nodeC = (k) => ({ x: FL.x + FL.w / 2, y: nodeY(k) + FL.h / 2 });
export const LOGIN_FLOW = ["Giao diện", "Cổng kết nối", "Đăng nhập", "Gửi mã", "Tài khoản", "Thông báo"];
export const ORDER_FLOW = ["Giao diện", "Cổng kết nối", "Giỏ hàng", "Đặt hàng", "Thanh toán", "Hoá đơn"];

// a hand-drawn loop around a box (a little more than one turn, wobbly); pathLength 1 → draw with strokeDashoffset 1 → 0
// p > 2 squares the loop off (a superellipse) so it hugs a tall stack of boxes
export function scribble(cx, cy, rx, ry, seed = 1, turn = 1.14, p = 2) {
  const sp = (v) => Math.sign(v) * Math.pow(Math.abs(v), 2 / p);
  const pts = [];
  const a0 = -2.4 + seed * 0.3;
  for (let i = 0; i <= 48; i++) {
    const a = a0 + (i / 48) * turn * 2 * Math.PI;
    const k = 1 + 0.035 * Math.sin(3 * a + seed) + 0.025 * Math.sin(5 * a + 2 * seed) + (i / 48) * 0.05;
    pts.push(`${r2(cx + sp(Math.cos(a)) * rx * k)} ${r2(cy + sp(Math.sin(a)) * ry * k)}`);
  }
  return `M${pts.join(" L")}`;
}

export const flowCss = `
.$Pflp{position:absolute;left:20px;top:12px;width:340px;height:666px;border-radius:16px;background:${C.paper};box-shadow:0 10px 24px rgba(0,0,0,0.35);}
.$Pflt{position:absolute;left:${FL.x}px;top:26px;font-size:28px;font-weight:800;color:${INK};white-space:nowrap;}
.$Pfn{position:absolute;left:${FL.x}px;width:${FL.w}px;height:${FL.h}px;border-radius:14px;background:#FFFDF8;border:4px solid ${INK};display:flex;align-items:center;justify-content:center;font-size:27px;font-weight:800;color:${INK};white-space:nowrap;}
.$Pfq{position:absolute;width:44px;height:44px;border-radius:50%;background:${C.warn};color:${C.ink};font-size:30px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 10px rgba(0,0,0,0.25);}
`;
// the diagram: `panel` = a paper card on the left of a dark app (else the whole app is the whiteboard);
// ids: <id>-n<k> nodes, <id>-a<k> arrows (k → k+1), <id>-q<k> question marks
export const flowHtml = (P, { id = "fl", title, nodes, panel = true, shown = true, marks = [] }) => `
${panel ? `<div id="${P}${id}-panel" class="${P}flp" style="opacity:${shown ? 1 : 0};">` : `<div id="${P}${id}-panel" style="position:absolute;left:0;top:0;width:${APP.w}px;height:${APP.h}px;">`}
  <div id="${P}${id}-t" class="${P}flt"${panel ? "" : ` style="font-size:34px;"`}>${esc(title)}</div>
  <svg width="${APP.w}" height="${APP.h}" viewBox="0 0 ${APP.w} ${APP.h}" style="position:absolute;left:${panel ? -20 : 0}px;top:${panel ? -12 : 0}px;overflow:visible;">
    ${nodes.slice(0, -1).map((_, k) => { const x = FL.x + FL.w / 2, y0 = nodeY(k) + FL.h + 5, y1 = nodeY(k + 1) - 6; return `<g id="${P}${id}-a${k}"><path d="M${x} ${y0} V${y1}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M${x - 9} ${y1 - 11} L${x} ${y1} L${x + 9} ${y1 - 11}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; }).join("")}
  </svg>
  ${nodes.map((t, k) => `<div id="${P}${id}-n${k}" class="${P}fn" style="top:${nodeY(k) - (panel ? 12 : 0)}px;left:${FL.x - (panel ? 20 : 0)}px;">${esc(t)}</div>`).join("")}
  ${marks.map((k) => `<div id="${P}${id}-q${k}" class="${P}fq" style="left:${FL.x + FL.w - 26 - (panel ? 20 : 0)}px;top:${nodeY(k) - 18 - (panel ? 12 : 0)}px;opacity:0;">?</div>`).join("")}
</div>`;

// ── 9:00 · the requirement ticket, the cases typed beside it, the question to the product owner ──
export const CASES = ["Số đúng", "Số sai", "Không nhận được mã"];
export const reqCss = `
.$Prqt{position:absolute;left:36px;top:56px;width:530px;font-size:38px;line-height:1.2;font-weight:800;}
.$Prql{position:absolute;left:36px;top:164px;display:flex;align-items:center;gap:14px;font-size:30px;font-weight:600;white-space:nowrap;}
.$Prql i{width:16px;height:16px;border-radius:50%;background:${C.teal};}
.$Prql b{position:relative;color:#5FE0CF;}
.$Pul{position:absolute;left:0;right:0;bottom:-6px;height:5px;border-radius:3px;background:${C.teal};transform:scaleX(0);transform-origin:0 50%;}
.$Pcsh{position:absolute;left:36px;top:226px;font-size:24px;font-weight:700;color:${C.warn};}
.$Pcs{position:absolute;left:24px;width:548px;height:52px;border-radius:12px;display:flex;align-items:center;gap:14px;padding:0 12px;font-size:30px;font-weight:700;white-space:nowrap;}
.$Pcsn{flex:0 0 36px;height:36px;border-radius:10px;background:rgba(245,239,228,0.14);display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:800;}
.$Pcsq{margin-left:auto;width:36px;height:36px;border-radius:50%;background:${C.warn};color:${C.ink};display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:800;}
.$Pcsk{position:absolute;right:12px;top:8px;}
`;
export const reqApp = (P) => `
<div id="${P}app-req" class="${P}app" style="background:#12233A;">
  <div class="${P}rqt">Thêm đăng nhập bằng số điện thoại</div>
  <div class="${P}rql"><i></i>Số điện thoại: <b>10 chữ số<span id="${P}rqul" class="${P}ul"></span></b></div>
  <div id="${P}csh" class="${P}csh" style="opacity:0;">Người dùng sẽ gặp:</div>
  ${CASES.map((t, i) => `<div id="${P}cs-${i}" class="${P}cs" style="top:${264 + i * 58}px;"><span class="${P}csn">${i + 1}</span><span id="${P}cst-${i}">${esc(t)}</span>${i === 2 ? `<span id="${P}csq" class="${P}csq" style="opacity:0;">?</span><span id="${P}csk" class="${P}csk" style="opacity:0;">${tick(36)}</span>` : ""}</div>`).join("")}
  <div class="${P}wire"><div class="${P}wtop"></div><div class="${P}wlbl">Số điện thoại</div><div class="${P}wfield">09xx xxx xxx</div><div class="${P}wbtn">Gửi mã</div><div class="${P}wlbl" style="top:330px;">Mã 6 số</div><div class="${P}wotp">${"<i></i>".repeat(6)}</div></div>
  <div id="${P}ask" class="${P}dm" style="top:446px;width:536px;opacity:0;"><b>Mình → Anh Huy · sản phẩm</b><p id="${P}askt" style="font-size:28px;line-height:1.25;">Không nhận được mã thì cho gửi lại không anh?</p></div>
  <div id="${P}ans" class="${P}dm ${P}dmr" style="top:578px;left:150px;width:420px;opacity:0;"><b>Anh Huy · sản phẩm</b><p>Có, cho gửi lại.</p></div>
</div>`;

// ── 9:30 · the whiteboard: "Luồng đăng nhập" drawn box by box, three boxes circled "sửa ở đây" ──
export const boardApp = (P) => `
<div id="${P}app-board" class="${P}app" style="background:${C.paper};">
  <svg width="${APP.w}" height="${APP.h}" viewBox="0 0 ${APP.w} ${APP.h}" style="position:absolute;left:0;top:0;"><g stroke="#D9D0BD" stroke-width="2">${Array.from({ length: 22 }, (_, i) => `<path d="M${i * 44} 0 V${APP.h}"/>`).join("")}${Array.from({ length: 16 }, (_, i) => `<path d="M0 ${i * 44} H${APP.w}"/>`).join("")}</g></svg>
  ${flowHtml(P, { id: "fl", title: "Luồng đăng nhập", nodes: LOGIN_FLOW, panel: false })}
  <svg width="${APP.w}" height="${APP.h}" viewBox="0 0 ${APP.w} ${APP.h}" style="position:absolute;left:0;top:0;overflow:visible;">
    <path id="${P}fix" d="${scribble(FL.x + FL.w / 2, (nodeY(2) + nodeY(4) + FL.h) / 2, FL.w / 2 + 20, (nodeY(4) + FL.h - nodeY(2)) / 2 + 14, 2, 1.08, 5)}" pathLength="1" stroke="${C.teal}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 2" stroke-dashoffset="1.01"/>
    <path id="${P}fixa" d="M560 ${nodeY(3) + 31} C 520 ${nodeY(3) + 20} 470 ${nodeY(3) + 24} 430 ${nodeY(3) + 31} M446 ${nodeY(3) + 16} L430 ${nodeY(3) + 31} L448 ${nodeY(3) + 44}" pathLength="1" stroke="${C.tealInk}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 2" stroke-dashoffset="1.01"/>
    <circle id="${P}dot" cx="${FL.x + FL.w / 2}" cy="${nodeY(0) + FL.h / 2}" r="13" fill="${C.warn}" stroke="${INK}" stroke-width="3" opacity="0"/>
  </svg>
  <div id="${P}fixl" style="position:absolute;left:574px;top:${nodeY(3) + 6}px;font-size:38px;font-weight:800;color:${C.tealInk};white-space:nowrap;opacity:0;">sửa ở đây</div>
</div>`;

// ── 16:00 · the customer's bug ticket: the cart and the payment screen side by side ──
export const bugCss = `
.$Pbgh{position:absolute;left:0;right:0;top:0;height:64px;background:${C.err};display:flex;align-items:center;justify-content:flex-end;gap:14px;padding:0 28px;font-size:26px;font-weight:800;color:#FFF6F0;}
.$Pbgt{position:absolute;left:380px;top:84px;font-size:38px;font-weight:800;color:${C.errText};white-space:nowrap;}
.$Pmeta{position:absolute;left:28px;width:320px;font-size:26px;font-weight:600;color:${C.muted};}
.$Pmeta b{display:block;font-size:30px;font-weight:800;color:${C.text};margin-top:2px;}
.$Pshot{position:absolute;left:380px;width:540px;border-radius:18px;background:${C.paper};color:${C.ink};padding:16px 24px;box-shadow:0 10px 24px rgba(0,0,0,0.35);}
.$Pshot small{display:block;font-size:22px;font-weight:700;color:#5C6B82;}
.$Pshot .$Prow{display:flex;justify-content:space-between;align-items:baseline;margin-top:6px;font-size:30px;font-weight:700;}
.$Pmoney{font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap;}
`;
export const bugApp = (P) => `
<div id="${P}app-bug" class="${P}app" style="background:#2A0E12;">
  <div class="${P}bgh"><svg width="34" height="34" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#FFF6F0"/><path d="M12 6v8M12 17.5v.5" stroke="${C.err}" stroke-width="3" stroke-linecap="round"/></svg>Phiếu báo lỗi · gấp</div>
  <div class="${P}bgt">Khách báo: số tiền sai!</div>
  <div id="${P}meta" style="position:absolute;left:0;top:0;width:370px;height:100%;">
    <div class="${P}meta" style="top:96px;">Mã đơn<b>DH-0412</b></div>
    <div class="${P}meta" style="top:200px;">Khách gửi lúc<b>15:52</b></div>
    <div class="${P}meta" style="top:304px;">Đính kèm<b>2 ảnh chụp màn hình</b></div>
  </div>
  <div id="${P}shot1" class="${P}shot" style="top:168px;"><small>Ảnh 1 · Giỏ hàng</small><div class="${P}row"><span>1 áo</span><span id="${P}m1" class="${P}money">120.000 đ</span></div></div>
  <svg width="60" height="54" viewBox="0 0 60 54" style="position:absolute;left:620px;top:290px;"><path d="M30 4 V44 M16 32 L30 46 L44 32" stroke="${C.muted}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <div id="${P}shot2" class="${P}shot" style="top:350px;"><small>Ảnh 2 · Thanh toán</small><div class="${P}row" style="margin-top:10px;"><span>Tổng tiền</span><span id="${P}m2" class="${P}money" style="font-size:44px;opacity:0;">120.000<span id="${P}m2x" style="position:relative;color:${C.err};">.000</span> đ</span></div>
    <svg width="200" height="110" viewBox="0 0 200 110" style="position:absolute;left:330px;top:44px;overflow:visible;"><path id="${P}m2c" d="${scribble(78, 52, 74, 40, 3)}" pathLength="1" stroke="${C.err}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 2" stroke-dashoffset="1.01"/></svg>
  </div>
  <div id="${P}stop" style="position:absolute;left:380px;top:528px;display:flex;align-items:center;gap:12px;font-size:28px;font-weight:700;color:${C.muted};opacity:0;"><svg width="34" height="34" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="none" stroke="${C.muted}" stroke-width="2.4"/><path d="M9 7.5v9M15 7.5v9" stroke="${C.muted}" stroke-width="2.6" stroke-linecap="round"/></svg>Khách đã dừng lại, chưa trả tiền</div>
  ${flowHtml(P, { id: "fl", title: "Luồng đặt hàng", nodes: ORDER_FLOW, shown: false, marks: [2, 3, 4, 5] })}
</div>`;

// ── 16:10 · the log viewer: everything scrolls, then the filter "DH-0412" leaves the payment warnings ──
const SVC = ["gio-hang", "dang-nhap", "dat-hang", "thanh-toan", "hoa-don", "thong-bao"];
const OKMSG = { "gio-hang": "đọc giỏ… ok", "dang-nhap": "đăng nhập… ok", "dat-hang": "tạo đơn… ok", "thanh-toan": "gửi yêu cầu… ok", "hoa-don": "tạo hoá đơn… ok", "thong-bao": "gửi tin… ok" };
export const LOG_HITS = [
  { t: "15:52", svc: "dat-hang", msg: "DH-0412 tạo đơn: 120000", lvl: "" },
  { t: "15:52", svc: "thanh-toan", msg: "DH-0412 CẢNH BÁO: số tiền vượt hạn mức 120000000", lvl: "warn" },
  { t: "15:52", svc: "thanh-toan", msg: "DH-0412 CẢNH BÁO: số tiền khác tổng đơn", lvl: "warn" },
  { t: "15:53", svc: "thanh-toan", msg: "DH-0412 LỖI: khách dừng thanh toán", lvl: "err" },
];
export const logCss = `
.$Plgw{position:absolute;left:376px;top:12px;width:552px;height:666px;border-radius:16px;background:#070D17;border:2px solid #22344F;overflow:hidden;}
.$Plgh{position:absolute;left:20px;top:16px;font-size:26px;font-weight:800;}
.$Plgf{position:absolute;left:20px;right:20px;top:60px;height:56px;border-radius:12px;border:3px solid #3A5374;background:#0B1424;display:flex;align-items:center;gap:12px;padding:0 14px;font-size:24px;font-weight:700;color:${C.light};}
.$Plgf b{${mono}font-size:26px;color:${C.text};}
.$Plgn{margin-left:auto;padding:2px 12px;border-radius:100px;background:${C.warn};color:${C.ink};font-size:22px;font-weight:800;}
.$Plgl{height:40px;line-height:40px;${mono}font-size:20px;white-space:pre;padding-left:14px;color:#9FB1C6;}
.$Plgl i{font-style:normal;color:#56739A;}
.$Plgx{margin:0 12px 12px;padding:10px 14px;border-radius:10px;border-left:6px solid #3A5374;background:rgba(245,239,228,0.05);${mono}font-size:21px;line-height:1.4;color:#D8DEE8;}
.$Plgx i{font-style:normal;}
.$Plgx.$Pwarn{border-left-color:${C.warn};color:#F7D79B;}
.$Plgx.$Perr{border-left-color:${C.err};color:${C.errText};}
.$Psvc{border-radius:6px;padding:0 4px;}
`;
export const logApp = (P) => {
  const rows = Array.from({ length: 46 }, (_, i) => { const s = SVC[(i * 5 + 1) % 6], warn = i % 7 === 3; return `<div class="${P}lgl"${warn ? ` style="color:#F7D79B;"` : ""}><i>16:${String(Math.min(9, Math.floor(i / 5))).padStart(2, "0")}</i> [${s}] ${warn ? "CẢNH BÁO chậm" : OKMSG[s]}</div>`; }).join("");
  return `
<div id="${P}app-log" class="${P}app" style="background:#12233A;">
  ${flowHtml(P, { id: "fl", title: "Luồng đặt hàng", nodes: ORDER_FLOW, marks: [2, 3, 4, 5] })}
  <svg width="${APP.w}" height="${APP.h}" viewBox="0 0 ${APP.w} ${APP.h}" style="position:absolute;left:0;top:0;overflow:visible;"><path id="${P}susp" d="${scribble(FL.x + FL.w / 2, nodeY(4) + FL.h / 2, FL.w / 2 + 22, FL.h / 2 + 22, 4)}" pathLength="1" stroke="${C.err}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 2" stroke-dashoffset="1.01"/></svg>
  <div class="${P}lgw">
    <div class="${P}lgh">Nhật ký hệ thống</div>
    <div class="${P}lgf">Lọc:<b id="${P}lgq">DH-0412</b><span id="${P}lgn" class="${P}lgn" style="opacity:0;">4 dòng</span></div>
    <div id="${P}lgall" style="position:absolute;left:0;right:0;top:128px;bottom:0;overflow:hidden;"><div id="${P}lgscroll" style="position:absolute;left:0;right:0;top:0;">${rows}</div></div>
    <div id="${P}lghit" style="position:absolute;left:0;right:0;top:132px;">
      ${LOG_HITS.map((h, i) => `<div id="${P}hit-${i}" class="${P}lgx${h.lvl ? ` ${P}${h.lvl}` : ""}" style="opacity:0;"><i style="color:#8796A9;">${h.t}</i> <span id="${P}hs-${i}" class="${P}svc">[${h.svc}]</span><br>${esc(h.msg)}</div>`).join("")}
    </div>
  </div>
</div>`;
};

// ── 16:55 · the related checks, then the pull-request page ──
export const prCss = `
.$Pckh{position:absolute;left:30px;top:24px;font-size:36px;font-weight:800;}
.$Pdiff{position:absolute;left:30px;top:96px;width:430px;border-radius:16px;background:#0B1424;border:2px solid #22344F;overflow:hidden;}
.$Pdiff div{${mono}font-size:21px;height:46px;line-height:46px;padding-left:14px;white-space:pre;}
.$Pckp{position:absolute;left:486px;top:96px;width:430px;}
.$Pckp small{display:block;font-size:24px;font-weight:700;color:${C.light};margin-bottom:12px;}
.$Pck{position:relative;height:118px;border-radius:16px;background:rgba(245,239,228,0.06);border:2px solid rgba(245,239,228,0.14);margin-bottom:16px;padding:14px 20px;}
.$Pck b{display:block;font-size:34px;font-weight:800;}
.$Pck span{display:block;font-size:24px;font-weight:700;color:#9BE3C3;margin-top:4px;}
.$Pck em{position:absolute;right:18px;top:30px;width:56px;height:56px;border-radius:14px;border:4px solid rgba(245,239,228,0.4);}
.$Pprb{position:absolute;left:0;right:0;top:0;height:56px;background:#16263D;display:flex;align-items:center;padding:0 28px;font-size:24px;font-weight:700;color:${C.light};}
.$Pprt{position:absolute;left:30px;top:76px;width:860px;font-size:38px;line-height:1.2;font-weight:800;}
.$Pbar{position:absolute;left:30px;height:18px;border-radius:9px;background:${C.text};opacity:0.14;}
.$Pprf{position:absolute;left:30px;top:282px;width:620px;border-radius:14px;background:#0B1424;border:2px solid #22344F;overflow:hidden;}
.$Pprf div{${mono}font-size:21px;height:44px;line-height:44px;padding-left:14px;white-space:pre;}
.$Prev{position:absolute;left:30px;top:452px;width:620px;height:96px;border-radius:16px;background:rgba(245,239,228,0.06);border:2px solid rgba(245,239,228,0.14);display:flex;align-items:center;gap:16px;padding:0 20px;}
.$Prev i{flex:0 0 60px;height:60px;border-radius:50%;background:#1E4E5C;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:28px;font-weight:800;}
.$Prev small{display:block;font-size:22px;font-weight:700;color:${C.light};}
.$Prev b{font-size:30px;font-weight:800;}
.$Pprs{position:absolute;left:30px;top:572px;display:flex;align-items:center;gap:12px;padding:10px 22px;border-radius:100px;background:${C.warn};color:${C.ink};font-size:28px;font-weight:800;}
`;
const DIFF = [["thanh-toan.js", "#16263D", C.text], ["- soTien = tongTien * 1000;", "rgba(229,83,75,0.18)", C.errText], ["+ soTien = tongTien;", "rgba(63,182,139,0.18)", "#9BE3C3"]];
export const checkApp = (P) => `
<div id="${P}app-check" class="${P}app" style="background:#12233A;">
  <div class="${P}ckh">Kiểm tra chỗ liên quan</div>
  <div class="${P}diff">${DIFF.map(([t, bg, c]) => `<div style="background:${bg};color:${c};">${esc(t)}</div>`).join("")}</div>
  <div style="position:absolute;left:30px;top:270px;width:430px;padding:16px 20px;border-radius:16px;background:rgba(63,182,139,0.12);border:2px solid ${C.ok};">
    <div style="font-size:24px;font-weight:700;color:${C.light};">Đơn DH-0412 · chạy lại</div>
    <div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px;font-size:36px;font-weight:800;font-variant-numeric:tabular-nums;">120.000 đ${tick(44)}</div>
  </div>
  <div class="${P}ckp"><small>Cùng dùng số tiền:</small>
    ${["Hoàn tiền", "Hoá đơn"].map((t, i) => `<div id="${P}ck-${i}" class="${P}ck"><b>${t}</b><span id="${P}ckr-${i}" style="opacity:0;">chạy thử: 120.000 đ</span><em></em><span id="${P}ckt-${i}" style="position:absolute;right:16px;top:24px;margin:0;opacity:0;">${tick(64)}</span></div>`).join("")}
  </div>
</div>`;
export const prApp = (P) => `
<div id="${P}app-pr" class="${P}app" style="background:#0B1424;">
  <div class="${P}prb">Yêu cầu gộp code #128</div>
  <div id="${P}prt" class="${P}prt">Sửa lỗi số tiền bị nhân 1000 ở thanh toán</div>
  <div style="position:absolute;left:30px;top:180px;${mono}font-size:22px;color:${C.light};">sua-loi-so-tien → code chung</div>
  <div class="${P}bar" style="top:226px;width:820px;"></div><div class="${P}bar" style="top:256px;width:560px;"></div>
  <div class="${P}prf">${DIFF.map(([t, bg, c]) => `<div style="background:${bg};color:${c};">${esc(t)}</div>`).join("")}</div>
  <div id="${P}rev" class="${P}rev"><i>Q</i><div><small>Người xem lại</small><b id="${P}revn" style="opacity:0;">Anh Quân · trưởng nhóm</b></div></div>
  <div id="${P}prs" class="${P}prs" style="opacity:0;"><svg width="30" height="30" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="${C.ink}" stroke-width="2.6"/><path d="M12 7v5l3 2" stroke="${C.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>Đang chờ xem lại</div>
</div>`;
