// Part 1 · running the services and debugging: tu-kiem-thu, debug-buoc-3, soi-bien, chay-lai,
// chay-nhu-khach, ra-thu-pham, kiem-chung, sua-loi.
// 11:00 the six apps of the login flow run side by side; 11:10–11:40 they fold into the debugger strip,
// the ⏸ marker walks it with the spoken count, a misnamed variable breaks step 3, then step 5.
// 16:20–16:50 the same debugger on the order flow: replay the customer's order, stop at "Đặt hàng"
// (total right), step to "Thanh toán" (×1000), check with a second order, delete "* 1000", rerun.
// The UI pieces are in tools/devui.mjs; every beat is cued to the narration (cw: cue() whose fallback is
// the word's position in the narration).

import { C, FACT, N, cue, norm, r2, scene } from "./common.mjs";
import { office } from "./frames-core.mjs";
import { APP, DBG_CSS, GRID, LEFT, LEFT_N, LINE, RIGHT, STRIP, checkTable, circled, codeBody, codePanel, gridBtn, marker, markDX, markX, resultCard, services, shopPage, varsPanel } from "./devui.mjs";

const PP = (n) => `f${String(n).padStart(2, "0")}-`;
// cue a word of scene n; before the narration has word timings, fall back to the word's place in the text
const cw = (n, phrase, o = {}) => {
  const ws = scene(n).narration.split(/\s+/).map(norm).filter(Boolean), want = String(phrase).split(/\s+/).map(norm).filter(Boolean);
  let seen = 0, idx = -1;
  for (let i = 0; i + want.length <= ws.length; i++) if (want.every((w, k) => ws[i + k] === w) && ++seen === (o.nth ?? 1)) { idx = i; break; }
  return cue(n, phrase, { nth: o.nth ?? 1, end: o.end, f: idx < 0 ? (o.f ?? 0.5) : (idx + (o.end ? want.length : 0)) / ws.length });
};
const cwId = (id, phrase, o) => cw(N(id), phrase, o);
// world → screen for the overlay (cursor, stickers) when the camera is zoomed by s about (ox, oy)
const scr = (ax, ay, s = 1, ox = 540, oy = 300) => [r2(ox + (APP.x + ax - ox) * s), r2(oy + (APP.y + ay - oy) * s)];

// ── code ─────────────────────────────────────────────────────────────────────
const kw = (w) => `<span class="$Pkw">${w}</span>`;
const fixable = (k) => `nhan.<span id="$Ptok-${k}" style="border-radius:4px;">so</span><span id="$Pfx-${k}" style="display:inline-block;overflow:hidden;width:0;vertical-align:top;">DienThoai</span>;`;
const CODE_LOGIN = [`${kw("function")} dangNhap(nhan) {`, `  ${kw("const")} so = ${fixable("a")}`, "  kiemTra(so);", "  guiMa(so);", "}"];
const CODE_ACCOUNT = [`${kw("function")} taoTaiKhoan(nhan) {`, `  ${kw("const")} so = ${fixable("b")}`, "  kiemTra(so);", "  luuTaiKhoan(so);", "}"];
const codePay = (P) => [`${kw("function")} thanhToan(don) {`, `  ${kw("let")} tongTien = don.tong;`, `  <span class="$Pcm">// đổi nghìn đồng → đồng</span>`,
  `  ${kw("let")} soTien = tongTien<span id="$Psp1" style="display:inline-block;overflow:hidden;width:${LINE.ch}px;vertical-align:top;"> </span>${circled(P, "x1000", "* 1000", 6)};`, "  truTien(soTien);", "}"];
const FIXW = r2(9 * LINE.ch);

// ── GSAP snippets (strings for the frame script) ─────────────────────────────
const J = {
  // a grid window starts: green dot, teal border, "✓ sẵn sàng", the button turns into "Đang chạy"
  run: (k, at) => `tl.to($("dot-${k}"), { backgroundColor: "${C.ok}", duration: 0.15 }, ${r2(at)}); tl.to($("sv-${k}"), { borderColor: "${C.teal}", duration: 0.2 }, ${r2(at)});
  tl.to($("wbtn-${k}"), { opacity: 0, duration: 0.12 }, ${r2(at)}); tl.to($("wrun-${k}"), { opacity: 1, duration: 0.2 }, ${r2(at + 0.08)});
  tl.fromTo($("wok-${k}"), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.25, ease: "power3.out" }, ${r2(at + 0.1)});${k === 0 ? ` tl.to($("wurl"), { opacity: 1, duration: 0.2 }, ${r2(at + 0.25)});` : ""}`,
  link: (k, at) => `tl.to($("lk-${k}"), { opacity: 1, duration: 0.12 }, ${r2(at)}); tl.to("#" + P + "lk-${k} path", { stroke: "${C.teal}", duration: 0.15 }, ${r2(at)});`,
  // grid → strip: contents fade, each window becomes its numbered box
  fold: (t0) => `tl.to([$("gtitle"), $("links")], { opacity: 0, duration: 0.2 }, ${r2(t0)});
  [0, 1, 2, 3, 4, 5].forEach(function (k) { tl.to($("gc-" + k), { opacity: 0, duration: 0.15 }, ${r2(t0)}); });
  ${STRIP.map((b, k) => { const g = GRID[k], at = r2(t0 + 0.12 + k * 0.03); return `tl.to($("sv-${k}"), { x: ${b.x - g.x}, y: ${b.y - g.y}, scaleX: ${r2(b.w / g.w)}, scaleY: ${r2(b.h / g.h)}, transformOrigin: "0 0", borderColor: "#3A5374", duration: 0.5, ease: "power2.inOut" }, ${at}); tl.set($("sv-${k}"), { left: ${b.x}, top: ${b.y}, width: ${b.w}, height: ${b.h}, x: 0, y: 0, scaleX: 1, scaleY: 1 }, ${r2(at + 0.5)});`; }).join(" ")}
  [0, 1, 2, 3, 4, 5].forEach(function (k) { tl.to($("sc-" + k), { opacity: 1, duration: 0.2 }, ${r2(t0 + 0.6)} + k * 0.03); });`,
  // the ⏸ marker moves to box k; the box it stops at glows amber
  mark: (k, at, prev) => `tl.to($("mk"), { x: ${markDX(k)}, opacity: 1, duration: 0.28, ease: "power2.inOut" }, ${r2(at)});${prev != null && prev !== k ? ` tl.to($("sv-${prev}"), { boxShadow: "0 0 0 0px rgba(242,169,59,0)", duration: 0.2 }, ${r2(at)});` : ""} tl.to($("sv-${k}"), { boxShadow: "0 0 0 5px rgba(242,169,59,0.85)", duration: 0.15 }, ${r2(at + 0.04)});`,
  ok: (k, at) => `pop($("ok-${k}"), ${r2(at)}, 0.6); tl.to($("sv-${k}"), { borderColor: "${C.ok}", duration: 0.2 }, ${r2(at)});`,
  bad: (k, at) => `pop($("bad-${k}"), ${r2(at)}, 0.6); tl.to($("sv-${k}"), { borderColor: "${C.err}", backgroundColor: "#2A0E12", duration: 0.2 }, ${r2(at)});`,
  clear: (k, at) => `tl.to([$("ok-${k}"), $("bad-${k}")], { opacity: 0, duration: 0.2 }, ${r2(at)}); tl.to($("sv-${k}"), { borderColor: "#3A5374", backgroundColor: "#16263D", boxShadow: "0 0 0 0px rgba(242,169,59,0)", duration: 0.25 }, ${r2(at)});`,
  lineBg: (id, i, color, at, op = 1) => `tl.set($("${id}-bg${i}"), { backgroundColor: "${color}" }, ${r2(Math.max(0, at - 0.01))}); tl.to($("${id}-bg${i}"), { opacity: ${op}, duration: 0.25 }, ${r2(at)});`,
  // type the missing "DienThoai" after nhan.so
  fix: (k, t0, t1) => `tl.to($("fx-${k}"), { width: ${FIXW}, duration: ${r2(Math.max(0.3, t1 - t0))}, ease: "steps(9)" }, ${r2(t0)});`,
  tea: (i0, i1, p0, p1) => `tl.set($("tea-ice"), { opacity: ${i0} }, 0); tl.set($("tea-pale"), { opacity: ${p0} }, 0); tl.to($("tea-ice"), { opacity: ${i1}, duration: D, ease: "none" }, 0); tl.to($("tea-pale"), { opacity: ${p1}, duration: D, ease: "none" }, 0);`,
};
// tick boxes [0..k) instantly (state carried over from the previous frame is drawn by the HTML)
const strip = (P, flow, state, o = {}) => services(P, flow, { mode: "strip", state, bp: true, ...o });

const NOON = { tod: "noon", cup: "coffee", css: DBG_CSS, zoom0: { s: 1, x: 540, y: 300 } };
const AFTER = { tod: "afternoon", cup: "tea", css: DBG_CSS, zoom0: { s: 1, x: 540, y: 300 } };
const app = (P, html) => `<div id="${P}app-dbg" class="${P}app ${P}app-dbg">${html}</div>`;
const sticker = (P, id, text, x, y, rot, bg = C.err, color = "#FFF6F0", size = 30) => `<div id="${P}${id}" class="${P}stk2" style="left:${x}px;top:${y}px;background:${bg};color:${color};font-size:${size}px;opacity:0;transform:rotate(${rot}deg);">${text}</div>`;

const FACT_MS = (P) => FACT(P, "fact", "Chia phần mềm thành nhiều dịch vụ nhỏ, chạy riêng như vậy<br>gọi là <b style=\"color:#5FE0CF;\">kiến trúc microservices</b>", "", 1024);

// ── 11:00 · tu-kiem-thu: run the six apps of the login flow, link them ──────────────────────
office(N("tu-kiem-thu"), {
  ...NOON, menu: ["Cửa sổ lệnh", "11:00"], blinkIn: true, tagOld: "prev",
  screen: (P) => app(P, services(P, "login", { mode: "grid" })),
  overlay: (P) => FACT_MS(P),
  script: (P, n, D) => {
    const tNh = cw(n, "nhiều"), tBat = cw(n, "bật"), tMay = cw(n, "máy", { end: true }), tNoi = cw(n, "nối");
    const c0 = r2(Math.max(1.4, tBat - 0.1)), step = r2(Math.min(0.34, Math.max(0.2, (tMay - c0) / 5)));
    const clicks = [0, 1, 2, 3, 4, 5].map((k) => r2(c0 + k * step));
    const l0 = r2(Math.max(clicks[5] + 0.3, tNoi - 0.1)), lEnd = r2(l0 + 5 * 0.16 + 0.2);
    const tF = r2(Math.min(Math.max(clicks[5] + 0.4, D - 2.4), lEnd));
    const curs = clicks.map((t, k) => { const [x, y] = scr(...gridBtn(k)); return `curTo(${x}, ${y}, ${r2(k ? clicks[k - 1] + 0.08 : t - 0.45)}, ${k ? r2(step - 0.12) : 0.4}); click(${t});`; }).join("\n  ");
    return `
  breathe(0, ${r2(c0 - 0.6)});
  // "nhiều ứng dụng nhỏ": the six windows light up one after another
  ${[0, 1, 2, 3, 4, 5].map((k) => `tl.to($("sv-${k}"), { borderColor: "#8796A9", duration: 0.15, yoyo: true, repeat: 1 }, ${r2(Math.max(0.5, tNh - 0.1) + k * 0.08)});`).join(" ")}
  tl.set($("cur"), { x: 640, y: 1020 }, 0); tl.to($("cur"), { opacity: 1, duration: 0.2 }, ${r2(Math.max(0.4, c0 - 0.6))});
  ${curs}
  ${clicks.map((t, k) => J.run(k, t + 0.04)).join("\n  ")}
  fadeOut($("cur"), ${r2(clicks[5] + 0.35)}, 0.2); tl.to($("hand-r"), { x: 0, y: 0, duration: 0.35, ease: "sine.inOut" }, ${r2(clicks[5] + 0.3)});
  ${[0, 1, 2, 3, 4].map((k) => J.link(k, l0 + k * 0.16)).join(" ")}
  fadeIn($("fact"), ${tF});
  zoom(1.04, ${r2(clicks[5] + 0.2)}, ${r2(Math.max(1, D - clicks[5] - 0.2))}, "sine.inOut");`;
  },
});

// ── 11:10 · debug-buoc-3: fold into the strip, breakpoints, step 1 ok, step 2 ok, step 3 boom ──
const DBG_ERR = "Lỗi: thiếu số điện thoại";
office(N("debug-buoc-3"), {
  ...NOON, menu: ["Gỡ lỗi", "11:10"], tagOld: "prev", zoom0: { s: 1.04, x: 540, y: 300 },
  screen: (P) => app(P, services(P, "login", { mode: "grid", on: true }) + marker(P, -1)
    + codePanel(P, { file: "dang-nhap.js · ứng dụng 3", bodies: codeBody(P, "ca", CODE_LOGIN), show: false, err: DBG_ERR })
    + `<div id="${P}dtok" style="position:absolute;left:${STRIP[0].x + STRIP[0].w / 2 - 70}px;top:128px;width:140px;height:42px;border-radius:100px;background:#2A2010;border:3px solid ${C.warn};display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:800;color:${C.warn};opacity:0;">dữ liệu</div>`
    + `<div id="${P}bpl" class="${P}bpl" style="left:${LEFT.x + 420}px;top:${LEFT.y + LINE.top + LINE.h + 6}px;opacity:0;">← điểm dừng (breakpoint)</div>`),
  overlay: (P) => sticker(P, "bum", "Bùm!", 600, 720, -6, C.err, "#FFF6F0", 64) + FACT_MS(P),
  script: (P, n, D) => {
    const tDiem = cw(n, "điểm"), tQua = cw(n, "qua"), tMot = cw(n, "một"), tOk1 = cw(n, "ổn"), tHai = cw(n, "hai"), tOk2 = cw(n, "ổn", { nth: 2 }), tBa = cw(n, "ba"), tBum = cw(n, "bùm");
    const tBp = r2(Math.max(0.95, tDiem)), tQ = r2(Math.max(tBp + 0.6, Math.min(tQua, tMot - 0.3))), tM1 = r2(tQ + 0.2);
    const tTam = cw(n, "tạm"), tDu = cw(n, "dữ");
    return `
  zoom(1, 0, 0.6, "sine.inOut");
  tl.set($("fact"), { opacity: 1 }, 0); fadeOut($("fact"), ${r2(Math.min(1.6, Math.max(1.0, tBp + 0.3)))}, 0.3);
  ${J.fold(0.1)}
  tl.fromTo($("cp"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 0.75);
  breathe(0, D);
  // "Đặt điểm dừng ở từng ứng dụng": a red dot on every box and in the code gutter
  ${[0, 1, 2, 3, 4, 5].map((k) => `pop($("bp-${k}"), ${r2(tBp + k * 0.07)}, 0.4);`).join(" ")}
  tl.fromTo($("ca-bp"), { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.3, ease: "back.out(1.6)" }, ${r2(tBp + 0.1)});
  fadeIn($("bpl"), ${r2(tBp + 0.25)}, 0.35, 0);
  click(${r2(tBp)});
  // "để code tạm dừng": the breakpoints pulse
  tl.to(".${P}bpd", { scale: 1.6, duration: 0.2, yoyo: true, repeat: 1, ease: "sine.inOut" }, ${r2(Math.max(tBp + 0.5, tTam))}); tl.to($("ca-bp"), { scale: 1.6, duration: 0.2, yoyo: true, repeat: 1, ease: "sine.inOut" }, ${r2(Math.max(tBp + 0.5, tTam))});
  // "rồi cho dữ liệu chạy qua": a data chip enters box 1, the marker takes its place
  tl.fromTo($("dtok"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, ${r2(Math.max(tBp + 0.8, Math.min(tDu, tQ - 0.6)))});
  tl.to($("dtok"), { y: -70, scale: 0.4, opacity: 0, duration: 0.3, ease: "power2.in" }, ${r2(tQ - 0.1)});
  tl.fromTo($("mk"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, ${tM1});
  ${J.mark(0, tM1, null)}
  ${J.ok(0, Math.max(tM1 + 0.3, tOk1))}
  ${J.mark(1, Math.max(tM1 + 0.5, tHai - 0.15), 0)} ${J.ok(1, Math.max(tM1 + 0.8, tOk2))}
  ${J.mark(2, Math.max(tM1 + 1.0, tBa - 0.15), 1)}
  ${J.lineBg("ca", 1, "rgba(242,169,59,0.3)", Math.max(tM1 + 1.1, tBa))}
  // "bùm!": step 3 fails, the error line, a sticker, a light red flash (no strong shake)
  ${J.bad(2, tBum)}
  ${J.lineBg("ca", 2, "rgba(229,83,75,0.35)", tBum)}
  tl.fromTo($("cerr"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, ${r2(tBum + 0.05)});
  flash("${C.err}", ${r2(tBum)}, 0.18, 0.4); shake(${r2(tBum)}, 4, 2);
  tl.to($("vig"), { opacity: 0.45, duration: 0.15 }, ${r2(tBum)}); tl.to($("vig"), { opacity: 0, duration: 0.7 }, ${r2(tBum + 0.2)});
  pop($("bum"), ${r2(tBum + 0.05)}, 0.5);`;
  },
});

// ── 11:15 · soi-bien: the variables panel opens; "so" is empty because the sender calls it "soDienThoai" ──
const VARS_LOGIN = [
  { id: "a", name: "soDienThoai", tag: "gửi sang", value: `"0912 xxx xxx"` },
  { id: "b", name: "so", tag: "mình đọc · trống", value: "undefined", tone: "bad" },
];
const bracket = (P, drawn = false, color = C.warn) => `<svg id="${P}brk" width="40" height="160" viewBox="0 0 40 160" style="position:absolute;left:6px;top:${64 + 22}px;overflow:visible;"><path id="${P}brkp" d="M30 4 H12 V128 H30" stroke="${color}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="200" stroke-dashoffset="${drawn ? 0 : 200}" opacity="${drawn ? 1 : 0}"/></svg>`;
office(N("soi-bien"), {
  ...NOON, menu: ["Gỡ lỗi", "11:15"], tagOld: "prev",
  screen: (P) => app(P, strip(P, "login", ["ok", "ok", "bad"]) + marker(P, 2)
    + codePanel(P, { file: "dang-nhap.js · ứng dụng 3", bodies: codeBody(P, "ca", CODE_LOGIN), err: DBG_ERR })
    + varsPanel(P, VARS_LOGIN.map((r) => ({ ...r, show: false })), { x: 440, extra: bracket(P) + `<div id="${P}nham" class="${P}stk2" style="left:20px;top:330px;background:${C.warn};color:#0B1424;font-size:27px;opacity:0;transform:rotate(-3deg);">Sai tên, chẳng ai thưa!</div>` })),
  script: (P, n, D) => {
    const tSoi = cw(n, "soi"), tGia = cw(n, "giá"), tTrong = cw(n, "trống"), tNham = cw(n, "nhầm"), tSua = cw(n, "sửa"), tChay = cw(n, "chạy"), tMot = cw(n, "một", { end: true });
    const tOpen = r2(Math.max(0.2, tSoi - 0.1)), tFix = r2(Math.max(tNham + 0.6, tSua - 0.5)), tFixEnd = r2(Math.min(tFix + 0.8, tSua + 0.25));
    return `
  // carried over from 11:10: step 3 red, error line, breakpoint
  tl.set($("sv-2"), { boxShadow: "0 0 0 5px rgba(242,169,59,0.85)" }, 0);
  ${J.lineBg("ca", 2, "rgba(229,83,75,0.35)", 0)} tl.set($("ca-bg2"), { opacity: 1 }, 0); tl.set($("ca-bg1"), { backgroundColor: "rgba(242,169,59,0.3)", opacity: 1 }, 0); tl.set($("cerr"), { opacity: 1 }, 0);
  breathe(0, ${r2(tFix)});
  // the variables panel slides in; the code narrows to make room
  tl.to($("cp"), { width: ${LEFT_N}, duration: 0.45, ease: "power2.inOut" }, ${tOpen});
  tl.to($("vp"), { x: 0, duration: 0.45, ease: "power3.out" }, ${tOpen});
  zoom(1.05, ${tOpen}, 1.2, "sine.inOut");
  fadeIn($("vr-a"), ${r2(Math.max(tOpen + 0.4, tGia - 0.1))}, 0.3, 10); fadeIn($("vr-b"), ${r2(Math.max(tOpen + 0.7, tGia + 0.3))}, 0.3, 10);
  // "trống trơn!": the empty one pulses
  tl.to($("vr-b"), { backgroundColor: "rgba(229,83,75,0.5)", duration: 0.2, yoyo: true, repeat: 3, ease: "sine.inOut" }, ${r2(Math.max(tOpen + 1.0, tTrong))});
  // "gọi nhầm tên": the two names are joined; the name we read lights up in the code
  tl.set($("brkp"), { opacity: 1 }, ${r2(tNham)}); tl.to($("brkp"), { strokeDashoffset: 0, duration: 0.45, ease: "power1.inOut" }, ${r2(tNham)});
  tl.to($("tok-a"), { backgroundColor: "rgba(242,169,59,0.55)", duration: 0.2 }, ${r2(tNham + 0.1)});
  pop($("nham"), ${r2(tNham + 0.3)}, 0.7);
  // the fix: "so" → "soDienThoai", the line turns green, the value arrives
  type(${tFix}, ${tFixEnd});
  ${J.fix("a", tFix, tFixEnd)}
  tl.to($("tok-a"), { backgroundColor: "rgba(242,169,59,0)", duration: 0.2 }, ${tFixEnd});
  tl.to($("ca-bg1"), { backgroundColor: "rgba(63,182,139,0.3)", duration: 0.25 }, ${tFixEnd});
  tl.to($("ca-bg2"), { opacity: 0, duration: 0.25 }, ${tFixEnd}); fadeOut($("cerr"), ${tFixEnd}, 0.25);
  tl.set($("vv-b"), { textContent: '"0912 xxx xxx"', color: "#9BE3C3" }, ${r2(tFixEnd + 0.1)}); tl.set($("vt-b"), { textContent: "mình đọc · đủ" }, ${r2(tFixEnd + 0.1)});
  tl.to($("vr-b"), { backgroundColor: "rgba(63,182,139,0.2)", duration: 0.25 }, ${r2(tFixEnd + 0.1)});
  fadeOut($("nham"), ${r2(Math.min(tFixEnd + 0.5, tChay))}, 0.2); tl.to($("brkp"), { stroke: "${C.ok}", duration: 0.25 }, ${tFixEnd});
  // "lại phải chạy từ bước một": the strip resets, the marker goes back to box 1
  ${[0, 1, 2].map((k) => J.clear(k, Math.max(tFixEnd + 0.3, tChay))).join(" ")}
  ${J.mark(0, Math.max(tFixEnd + 0.4, Math.min(tChay + 0.3, tMot - 0.2)), null)}`;
  },
});

// ── 11:25 · chay-lai: 1-2-3-4 ok, 5 fails the same way, fix, run 3: six green → 11:40 ──
office(N("chay-lai"), {
  ...NOON, menu: ["Gỡ lỗi", "11:25"], tagOld: "prev", zoom0: { s: 1.05, x: 540, y: 300 }, blinkOut: true,
  tagHtml: `<b id="${PP(N("chay-lai"))}tagt">11:25</b> · Chạy lại từ bước 1`,
  screen: (P) => app(P, strip(P, "login", []) + marker(P, 0)
    + codePanel(P, { file: `<span id="${P}cfn">dang-nhap.js</span>`, w: LEFT_N, counter: "Lần chạy 2", bodies: codeBody(P, "ca", CODE_LOGIN) + codeBody(P, "cb", CODE_ACCOUNT, { show: false }) })
    + varsPanel(P, [VARS_LOGIN[0], { ...VARS_LOGIN[1], tag: "mình đọc · đủ", value: `"0912 xxx xxx"`, tone: "ok" }], { extra: bracket(P, true, C.ok) })),
  script: (P, n, D) => {
    const t1 = cw(n, "một"), t2 = cw(n, "hai"), t3 = cw(n, "ba"), t4 = cw(n, "bốn"), t5 = cw(n, "năm"), tLoi = cw(n, "lỗi"), tY = cw(n, "y"), tSua = cw(n, "sửa"), tChay = cw(n, "chạy"), tDau = cw(n, "đầu"), tSau = cw(n, "sáu"), tHet = cw(n, "hết", { end: true });
    const T = [t1, t2, t3, t4].map((t, k) => r2(Math.max(0.35 + k * 0.32, t)));
    const tFail = r2(Math.max(T[3] + 0.35, tLoi - 0.1)), tFix = r2(Math.max(tFail + 0.9, tSua)), tFixEnd = r2(tFix + 0.55);
    const tRe = r2(Math.max(tFixEnd + 0.15, tChay)), s0 = r2(Math.max(tRe + 0.45, tDau)), sEnd = r2(Math.max(s0 + 1.2, tHet - 0.15)), st = r2((sEnd - s0) / 5);
    const tDone = r2(Math.max(sEnd + 0.15, tHet)), tBack = r2(Math.min(D - 0.75, tDone + 0.35));
    return `
  ${J.lineBg("ca", 1, "rgba(63,182,139,0.3)", 0)} tl.set($("ca-bg1"), { opacity: 1 }, 0); tl.set($("fx-a"), { width: ${FIXW} }, 0);
  tl.set($("sv-0"), { boxShadow: "0 0 0 5px rgba(242,169,59,0.85)" }, 0);
  fadeIn($("ccnt"), 0.1, 0.3, 0);
  // "Một, hai, ba, bốn…"
  ${T.map((t, k) => (k ? J.mark(k, t - 0.12, k - 1) : "") + " " + J.ok(k, t + 0.12)).join("\n  ")}
  // "bước năm lại lỗi": the marker reaches 5, the account app's code has the same wrong name
  ${J.mark(4, Math.max(T[3] + 0.25, t5 - 0.15), 3)}
  ${J.bad(4, tFail)}
  tl.to($("ca"), { opacity: 0, duration: 0.2 }, ${r2(tFail)}); tl.to($("cb"), { opacity: 1, duration: 0.2 }, ${r2(tFail + 0.1)}); tl.set($("cfn"), { textContent: "tai-khoan.js" }, ${r2(tFail + 0.1)});
  ${J.lineBg("cb", 1, "rgba(229,83,75,0.35)", tFail + 0.15)}
  tl.to($("tok-b"), { backgroundColor: "rgba(242,169,59,0.55)", duration: 0.2 }, ${r2(Math.max(tFail + 0.3, tY))});
  tl.set($("vv-b"), { textContent: "undefined", color: "${C.errText}" }, ${r2(tFail + 0.15)}); tl.set($("vt-b"), { textContent: "mình đọc · trống" }, ${r2(tFail + 0.15)});
  tl.to($("vr-b"), { backgroundColor: "rgba(229,83,75,0.32)", duration: 0.2 }, ${r2(tFail + 0.15)}); tl.to($("brkp"), { stroke: "${C.warn}", duration: 0.2 }, ${r2(tFail + 0.15)});
  // "Sửa tiếp": same fix, run 3
  type(${tFix}, ${tFixEnd});
  ${J.fix("b", tFix, tFixEnd)}
  tl.to($("tok-b"), { backgroundColor: "rgba(242,169,59,0)", duration: 0.2 }, ${tFixEnd}); tl.to($("cb-bg1"), { backgroundColor: "rgba(63,182,139,0.3)", duration: 0.25 }, ${tFixEnd});
  tl.set($("vv-b"), { textContent: '"0912 xxx xxx"', color: "#9BE3C3" }, ${tFixEnd}); tl.set($("vt-b"), { textContent: "mình đọc · đủ" }, ${tFixEnd});
  tl.to($("vr-b"), { backgroundColor: "rgba(63,182,139,0.2)", duration: 0.25 }, ${tFixEnd}); tl.to($("brkp"), { stroke: "${C.ok}", duration: 0.25 }, ${tFixEnd});
  tl.set($("ccntt"), { textContent: "Lần chạy 3" }, ${tRe}); tl.fromTo($("ccnt"), { scale: 1.2 }, { scale: 1, duration: 0.3, ease: "power3.out" }, ${tRe});
  ${[0, 1, 2, 3, 4].map((k) => J.clear(k, tRe)).join(" ")}
  ${J.mark(0, tRe, 4)}
  // "sáu bước xanh hết!": the marker sweeps, every box ticks
  ${[0, 1, 2, 3, 4, 5].map((k) => (k ? J.mark(k, s0 + k * st - 0.12, k - 1) : "") + " " + J.ok(k, s0 + k * st + 0.05)).join("\n  ")}
  tl.to($("mk"), { opacity: 0, duration: 0.25 }, ${r2(tDone)}); tl.to($("sv-5"), { boxShadow: "0 0 0 0px rgba(242,169,59,0)", duration: 0.2 }, ${r2(tDone)});
  tl.set($("ccntt"), { innerHTML: '6/6 <svg width="26" height="26" viewBox="0 0 24 24" style="vertical-align:-5px;"><circle cx="12" cy="12" r="11" fill="${C.ok}"/><path d="M6.5 12.5l3.5 3.5 7.5-8" stroke="#0F1E33" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>' }, ${tDone});
  tl.to($("ccnt"), { borderColor: "${C.ok}", color: "${C.ok}", backgroundColor: "rgba(63,182,139,0.15)", scale: 1.25, duration: 0.3, ease: "power3.out" }, ${tDone});
  tl.to(".${P}sv", { backgroundColor: "#123A2E", duration: 0.3 }, ${tDone});
  clock("11:40", ${tDone}); tl.set($("tagt"), { textContent: "11:40" }, ${tDone});
  // let go of the mouse, lean back a little; eyes close at the end (11:40 → 11:45)
  tl.to($("hand-r"), { x: 60, y: 140, rotation: 6, svgOrigin: "750 1700", duration: 0.45, ease: "power2.inOut" }, ${tBack});
  tl.to($("hand-l"), { y: 110, rotation: -4, svgOrigin: "330 1700", duration: 0.45, ease: "power2.inOut" }, ${r2(tBack + 0.05)});
  zoom(0.96, ${tBack}, 0.7, "sine.inOut");`;
  },
});

// ── 16:20 · chay-nhu-khach: the order flow's six apps up in ~1 s, replay the customer's order, stop at "Đặt hàng" ──
office(N("chay-nhu-khach"), {
  ...AFTER, menu: ["Cửa sổ lệnh", "16:20"], tagOld: "prev",
  screen: (P) => app(P, services(P, "order", { mode: "grid" }) + marker(P, -1) + shopPage(P, { show: false })
    + varsPanel(P, [{ id: "a", name: "tongTien", tag: "ở Đặt hàng", value: "120000" }], { x: 440, extra: `<div id="${P}dung" style="position:absolute;left:26px;top:200px;display:flex;align-items:center;gap:12px;font-size:30px;font-weight:800;color:#9BE3C3;opacity:0;"><svg width="44" height="44" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="${C.ok}"/><path d="M6.5 12.5l3.5 3.5 7.5-8" stroke="#0F1E33" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>đúng</div>` })),
  script: (P, n, D) => {
    const tLam = cw(n, "làm"), tAo = cw(n, "áo"), tNghin = cw(n, "nghìn", { end: true }), tDiem = cw(n, "điểm"), tDung = cw(n, "đúng");
    const tFold = r2(Math.max(1.45, tLam - 0.2)), tShop = r2(tFold + 0.65);
    const tClick = r2(Math.max(tShop + 0.9, Math.min(tNghin + 0.1, tDiem - 0.3)));
    // the camera is pushing in (1 → 1.04 from the fold, sine.inOut): where the button is when we click it
    const zAt = (t) => 1 + 0.04 * (1 - Math.cos(Math.PI * Math.min(1, Math.max(0, (t - tFold) / Math.max(1, D - tFold))))) / 2;
    const [bx, by] = scr(LEFT.x + LEFT_N / 2, LEFT.y + 416, zAt(tClick));
    const r0 = r2(tClick + 0.25), rs = r2(Math.max(0.18, Math.min(0.3, (Math.max(tDiem, r0 + 0.8) - r0) / 3)));
    const tStop = r2(r0 + 3 * rs), tVars = r2(Math.max(tStop + 0.15, tDiem + 0.1));
    return `
  ${J.tea(0.75, 0.6, 0, 0)}
  breathe(0, ${r2(tShop)});
  // "đã quen từ buổi sáng": all six up in about a second, no clicking one by one
  ${[0, 1, 2, 3, 4, 5].map((k) => J.run(k, 0.2 + k * 0.15)).join("\n  ")}
  ${[0, 1, 2, 3, 4].map((k) => J.link(k, 1.0 + k * 0.08)).join(" ")}
  ${J.fold(tFold)}
  fadeIn($("shop"), ${tShop}, 0.4, 20);
  ${[0, 1, 2, 3, 4, 5].map((k) => `pop($("bp-${k}"), ${r2(tShop + 0.2 + k * 0.05)}, 0.4);`).join(" ")}
  // "một chiếc áo, 120 nghìn": the cart line and its price light up, then click "Đặt hàng"
  tl.to($("shi"), { boxShadow: "0 0 0 4px ${C.warn}", duration: 0.2 }, ${r2(Math.max(tShop + 0.3, tAo - 0.1))});
  tl.to($("shp"), { backgroundColor: "rgba(242,169,59,0.45)", duration: 0.2 }, ${r2(Math.max(tShop + 0.5, tNghin - 0.4))});
  tl.set($("cur"), { x: 700, y: 1060 }, 0); tl.to($("cur"), { opacity: 1, duration: 0.2 }, ${r2(tClick - 0.6)});
  curTo(${bx}, ${by}, ${r2(tClick - 0.55)}, 0.45); click(${tClick});
  tl.to($("shbtn"), { scale: 0.96, duration: 0.08, yoyo: true, repeat: 1 }, ${tClick});
  fadeOut($("cur"), ${r2(tClick + 0.4)}, 0.2); tl.to($("hand-r"), { x: 0, y: 0, duration: 0.35, ease: "sine.inOut" }, ${r2(tClick + 0.35)});
  // the order runs through 1, 2, 3 and stops at 4 "Đặt hàng"
  tl.fromTo($("mk"), { opacity: 0 }, { opacity: 1, duration: 0.2 }, ${r0});
  ${[0, 1, 2].map((k) => (k ? J.mark(k, r0 + k * rs - 0.1, k - 1) : J.mark(0, r0, null)) + " " + J.ok(k, r0 + k * rs + 0.08)).join("\n  ")}
  ${J.mark(3, tStop, 2)}
  tl.to($("vp"), { x: 0, duration: 0.45, ease: "power3.out" }, ${tVars});
  tl.to($("vr-a"), { backgroundColor: "rgba(63,182,139,0.2)", duration: 0.3 }, ${r2(Math.max(tVars + 0.4, tDung - 0.1))});
  pop($("dung"), ${r2(Math.max(tVars + 0.45, tDung))}, 0.6);
  zoom(1.04, ${tFold}, ${r2(Math.max(1, D - tFold))}, "sine.inOut");`;
  },
});

// ── 16:30 · ra-thu-pham: step to "Thanh toán": 120 000 000; the line "* 1000" is circled ──
const VARS_PAY = [{ id: "a", name: "tongTien", tag: "đúng", value: "120000", tone: "ok" }, { id: "b", name: "soTien", tag: "sắp trừ tiền", value: "120000000", tone: "bad", show: false }];
const PAYC = { x: 0, y: 0 };   // world point of "* 1000" (camera push-in origin)
{ const [x, y] = [APP.x + LEFT.x + LINE.text + 22 * LINE.ch, APP.y + LEFT.y + LINE.top + 3 * LINE.h + LINE.h / 2]; PAYC.x = r2(x); PAYC.y = r2(y); }
office(N("ra-thu-pham"), {
  ...AFTER, menu: ["Gỡ lỗi", "16:30"], tagOld: "prev", zoom0: { s: 1.04, x: 540, y: 300 },
  screen: (P) => app(P, strip(P, "order", ["ok", "ok", "ok"]) + marker(P, 3) + shopPage(P)
    + codePanel(P, { file: "thanh-toan.js · ứng dụng 5", w: LEFT_N, bodies: codeBody(P, "cp5", codePay(P)), show: false })
    + varsPanel(P, VARS_PAY)),
  script: (P, n, D) => {
    const tBuoc = cw(n, "bước"), tThanh = cw(n, "thanh"), tSo = cw(n, "số"), tTrieu = cw(n, "triệu"), tDong = cw(n, "dòng"), tNhan = cw(n, "nhân"), tNghin = cw(n, "nghìn đồng");
    const tStep = r2(Math.max(0.3, tBuoc)), tCode = r2(Math.max(tStep + 0.3, tThanh)), tRow = r2(Math.max(tCode + 0.4, tSo - 0.1)), tRed = r2(Math.max(tRow + 0.3, tTrieu - 0.1));
    const tLine = r2(Math.max(tRed + 0.5, tDong)), tRing = r2(Math.max(tLine + 0.3, tNhan));
    return `
  ${J.tea(0.6, 0.45, 0, 0)}
  tl.set($("sv-3"), { boxShadow: "0 0 0 5px rgba(242,169,59,0.85)" }, 0);
  breathe(0, D);
  // "Bước sang thanh toán…": box 4 passes, the marker steps to 5, the payment code replaces the shop page
  ${J.ok(3, tStep)} ${J.mark(4, tStep + 0.1, 3)}
  tl.to($("shop"), { opacity: 0, y: -20, duration: 0.25, ease: "power2.in" }, ${tCode}); fadeIn($("cp"), ${r2(tCode + 0.15)}, 0.35, 20);
  // "số tiền thành 120 triệu!": a new variable, red
  fadeIn($("vr-b"), ${tRow}, 0.3, 10);
  tl.to($("vr-b"), { backgroundColor: "rgba(229,83,75,0.55)", duration: 0.2, yoyo: true, repeat: 1, ease: "sine.inOut" }, ${tRed});
  ${J.bad(4, tRed)}
  flash("${C.err}", ${tRed}, 0.12, 0.35);
  // "Dòng này nhân thêm một nghìn": the line, then the hand-drawn ring around "* 1000"
  ${J.lineBg("cp5", 3, "rgba(242,169,59,0.28)", tLine)}
  // back to 1 first, so moving the zoom origin onto the line doesn't jump
  zoom(1, 0.1, ${r2(Math.max(0.5, Math.min(1.2, tLine - 0.2)))}, "sine.inOut");
  origin(${PAYC.x}, ${PAYC.y}, ${r2(tLine)});
  zoom(1.12, ${r2(tLine + 0.05)}, 0.9, "sine.inOut");
  tl.to($("x1000-ring"), { strokeDashoffset: 0, duration: 0.55, ease: "power1.inOut" }, ${tRing});
  // "như thể tiền vẫn tính bằng nghìn đồng": the comment above it
  ${J.lineBg("cp5", 2, "rgba(242,169,59,0.2)", Math.max(tRing + 0.6, tNghin - 0.2))}
  tl.to("#${P}cp5-l2 .${P}cm", { color: "${C.warn}", duration: 0.25 }, ${r2(Math.max(tRing + 0.6, tNghin - 0.2))});`;
  },
});

const guessOk = (P) => `<div id="${P}pd" style="position:absolute;left:${LINE.text}px;top:${LINE.top + 6 * LINE.h + 22}px;display:flex;align-items:center;gap:12px;padding:8px 18px;border-radius:100px;background:rgba(63,182,139,0.18);border:3px solid ${C.ok};font-size:27px;font-weight:800;color:#9BE3C3;white-space:nowrap;opacity:0;"><svg width="36" height="36" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="${C.ok}"/><path d="M6.5 12.5l3.5 3.5 7.5-8" stroke="#0F1E33" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>Phán đoán đúng</div>`;

// ── 16:40 · kiem-chung: a second order, 50 000 → 50 000 000: both ×1000 → the guess is right ──
office(N("kiem-chung"), {
  ...AFTER, menu: ["Gỡ lỗi", "16:40"], tagOld: "prev", zoom0: { s: 1.12, x: PAYC.x, y: PAYC.y },
  screen: (P) => app(P, strip(P, "order", ["ok", "ok", "ok", "ok", "bad"]) + marker(P, 4)
    + codePanel(P, { file: "thanh-toan.js · ứng dụng 5", w: LEFT_N, bodies: codeBody(P, "cp5", codePay(P)) + guessOk(P) })
    + varsPanel(P, VARS_PAY.map((r) => ({ ...r, show: true }))) + checkTable(P, [["120.000", "120.000.000"], ["50.000", "50.000.000"]], { show: false })),
  overlay: (P) => `<div id="${P}q" style="position:absolute;left:600px;top:560px;font-size:110px;font-weight:800;color:${C.warn};opacity:0;">?</div>`,
  script: (P, n, D) => {
    const tThu = cw(n, "thử"), t50 = cw(n, "50"), t50b = cw(n, "50", { nth: 2 }), tCa = cw(n, "cả"), tGap = cw(n, "gấp"), tLa = cw(n, "đúng", { nth: 2 });
    const tTab = r2(Math.max(0.9, tThu - 0.3)), r2a = r2(Math.max(tTab + 0.6, t50 - 0.1)), r2b = r2(Math.max(r2a + 0.5, t50b - 0.1));
    const tPulse = r2(Math.max(r2b + 0.5, Math.min(tCa, tGap - 0.2))), tYes = r2(Math.max(tPulse + 0.8, tLa - 0.05));
    return `
  ${J.tea(0.45, 0.3, 0, 0)}
  ${J.lineBg("cp5", 3, "rgba(242,169,59,0.28)", 0)} tl.set($("cp5-bg3"), { opacity: 1 }, 0); tl.set($("x1000-ring"), { strokeDashoffset: 0 }, 0);
  ${J.lineBg("cp5", 2, "rgba(242,169,59,0.2)", 0)} tl.set($("cp5-bg2"), { opacity: 1 }, 0); tl.set("#${P}cp5-l2 .${P}cm", { color: "${C.warn}" }, 0);
  tl.set($("sv-4"), { boxShadow: "0 0 0 5px rgba(242,169,59,0.85)" }, 0);
  breathe(0, D);
  // "Đoán vậy có chắc không?": a question mark on the ring, the camera steps back
  tl.fromTo($("q"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, 0.15); fadeOut($("q"), ${r2(Math.max(0.9, tTab - 0.1))}, 0.25);
  zoom(1, 0.1, 0.8, "sine.inOut");
  // the check table replaces the variables: first the customer's order, then "Thử thêm đơn 50 nghìn"
  tl.to($("vp"), { opacity: 0, duration: 0.2 }, ${tTab}); tl.to($("tp"), { opacity: 1, duration: 0.3 }, ${r2(tTab + 0.1)});
  fadeIn($("ta-0"), ${r2(tTab + 0.2)}, 0.25, 0); fadeIn($("tar-0"), ${r2(tTab + 0.3)}, 0.2, 0); fadeIn($("tb-0"), ${r2(tTab + 0.35)}, 0.25, 0); fadeIn($("tx-0"), ${r2(tTab + 0.5)}, 0.25, 6);
  fadeIn($("ta-1"), ${r2a}, 0.25, 0); fadeIn($("tar-1"), ${r2(r2a + 0.15)}, 0.2, 0); fadeIn($("tb-1"), ${r2b}, 0.25, 0); fadeIn($("tx-1"), ${r2(r2b + 0.25)}, 0.25, 6);
  // "Cả hai đơn đều gấp đúng một nghìn lần": both ×1000 tags glow (no bounce)
  [0, 1].forEach(function (i) { tl.to($("tx-" + i), { boxShadow: "0 0 0 8px rgba(242,169,59,0.35)", duration: 0.25, yoyo: true, repeat: 1, ease: "sine.inOut" }, ${tPulse} + i * 0.12); });
  // "Đúng là nó!": the ring flares again, the guess is confirmed
  tl.to($("x1000-ring"), { strokeWidth: 8, duration: 0.18, yoyo: true, repeat: 1, ease: "sine.inOut" }, ${tYes});
  tl.to($("cp5-bg3"), { backgroundColor: "rgba(229,83,75,0.35)", duration: 0.2 }, ${tYes});
  pop($("pd"), ${r2(tYes + 0.1)}, 0.6);`;
  },
});

// ── 16:50 · sua-loi: delete "* 1000", rerun the same order: 120.000 đ, six green; a small cheer; chị Mai ──
office(N("sua-loi"), {
  ...AFTER, menu: ["Gỡ lỗi", "16:50"], tagOld: "prev",
  screen: (P) => app(P, strip(P, "order", ["ok", "ok", "ok", "ok", "bad"]) + marker(P, 4)
    + codePanel(P, { file: "thanh-toan.js · ứng dụng 5", w: LEFT_N, bodies: codeBody(P, "cp5", codePay(P)) + guessOk(P) })
    + checkTable(P, [["120.000", "120.000.000"], ["50.000", "50.000.000"]]) + resultCard(P)),
  overlay: (P) => `<div id="${P}mai" class="${P}bubble" style="right:28px;top:1040px;display:flex;align-items:center;gap:14px;font-size:34px;opacity:0;"><i style="flex:0 0 52px;height:52px;border-radius:50%;background:#2E6A6A;color:${C.text};font-style:normal;font-size:26px;display:flex;align-items:center;justify-content:center;">M</i>Để chị kiểm thử lại!</div>`,
  script: (P, n, D) => {
    const tBo = cw(n, "bỏ"), tChay = cw(n, "chạy"), tNghin = cw(n, "nghìn"), tChuan = cw(n, "chuẩn"), tMay = cw(n, "may");
    const tDel = r2(Math.max(0.35, tBo)), tDelEnd = r2(tDel + 0.6), tRun = r2(Math.max(tDelEnd + 0.3, tChay)), s0 = r2(tRun + 0.3);
    const sEnd = r2(Math.max(s0 + 1.0, Math.min(tChuan - 0.15, s0 + 1.6))), st = r2((sEnd - s0) / 5);
    const tOk = r2(Math.max(sEnd - 0.2, tChuan - 0.1)), tCheer = r2(Math.max(tOk + 0.1, tChuan)), tDown = r2(Math.min(D - 0.75, tCheer + 0.75));
    const tMai = r2(Math.min(D - 1.5, Math.max(tCheer + 0.5, tMay - 0.3))), tMaiOut = r2(D - 0.4);
    return `
  ${J.tea(0.3, 0, 0, 1)}
  ${J.lineBg("cp5", 3, "rgba(229,83,75,0.35)", 0)} tl.set($("cp5-bg3"), { opacity: 1 }, 0); tl.set($("x1000-ring"), { strokeDashoffset: 0 }, 0);
  tl.set("#${P}cp5-l2 .${P}cm", { color: "${C.warn}" }, 0); ${J.lineBg("cp5", 2, "rgba(242,169,59,0.2)", 0)} tl.set($("cp5-bg2"), { opacity: 1 }, 0); tl.set($("pd"), { opacity: 1 }, 0);
  ${[0, 1].map((i) => `tl.set([$("ta-${i}"), $("tar-${i}"), $("tb-${i}"), $("tx-${i}")], { opacity: 1 }, 0);`).join(" ")}
  tl.set($("sv-4"), { boxShadow: "0 0 0 5px rgba(242,169,59,0.85)" }, 0);
  // "Bỏ phép nhân thừa": the ring goes, "* 1000" is deleted, the comment goes with it, the line turns green
  tl.to($("x1000-ring"), { opacity: 0, duration: 0.15 }, ${tDel}); fadeOut($("pd"), ${tDel}, 0.2);
  type(${tDel}, ${tDelEnd});
  tl.set($("x1000"), { overflow: "hidden", width: ${r2(6 * LINE.ch)} }, ${tDel});
  tl.to($("x1000"), { width: 0, duration: 0.45, ease: "steps(6)" }, ${r2(tDel + 0.05)}); tl.to($("sp1"), { width: 0, duration: 0.08, ease: "none" }, ${r2(tDel + 0.5)});
  tl.to($("cp5-l2"), { height: 0, opacity: 0, duration: 0.3, ease: "power2.inOut" }, ${tDelEnd}); [3, 4, 5].forEach(function (i) { tl.set("#" + P + "cp5-l" + i + " ." + P + "lno", { textContent: String(i) }, ${r2(tDelEnd + 0.3)}); });
  tl.to($("cp5-bg3"), { backgroundColor: "rgba(63,182,139,0.32)", duration: 0.25 }, ${tDelEnd});
  // "chạy lại một đơn y hệt của khách": the strip runs again, the result card shows the amount
  ${[0, 1, 2, 3, 4].map((k) => J.clear(k, tRun)).join(" ")}
  tl.to($("tp"), { opacity: 0, duration: 0.25 }, ${tRun}); tl.to($("rescard"), { opacity: 1, duration: 0.3 }, ${r2(tRun + 0.15)});
  ${J.mark(0, tRun, 4)}
  ${[0, 1, 2, 3, 4, 5].map((k) => (k ? J.mark(k, s0 + k * st - 0.1, k - 1) : "") + " " + J.ok(k, s0 + k * st + 0.05)).join("\n  ")}
  tl.to($("mk"), { opacity: 0, duration: 0.2 }, ${r2(sEnd + 0.3)}); tl.to($("sv-5"), { boxShadow: "0 0 0 0px rgba(242,169,59,0)", duration: 0.2 }, ${r2(sEnd + 0.3)});
  fadeIn($("rcv"), ${r2(Math.max(tRun + 0.5, tNghin - 0.15))}, 0.3, 0);
  pop($("rck"), ${tOk}, 0.6);
  // "Chuẩn rồi!": a small two-hand cheer, back to the keyboard
  tl.to($("hand-l"), { x: -60, y: -230, rotation: -12, svgOrigin: "330 1700", duration: 0.25, ease: "power3.out" }, ${tCheer});
  tl.to($("hand-r"), { x: 60, y: -230, rotation: 12, svgOrigin: "750 1700", duration: 0.25, ease: "power3.out" }, ${tCheer});
  tl.to([$("hand-l"), $("hand-r")], { y: -205, duration: 0.14, yoyo: true, repeat: 1, ease: "sine.inOut" }, ${r2(tCheer + 0.28)});
  tl.to([$("hand-l"), $("hand-r")], { x: 0, y: 0, rotation: 0, duration: 0.35, ease: "power2.inOut" }, ${tDown});
  // chị Mai calls over from her desk (off-screen right)
  tl.fromTo($("mai"), { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.35, ease: "power3.out" }, ${tMai});
  fadeOut($("mai"), ${tMaiOut}, 0.3);`;
  },
});

// ── sound (wired into tools/sfx-plan.mjs) — same cue formulas as the animation ──
export const sfx = (A, c, D, ve) => {
  const w = (id, p, o) => cwId(id, p, o);
  // tu-kiem-thu: six clicks, six pops, a whoosh as the links light
  { const tBat = w("tu-kiem-thu", "bật"), tMay = w("tu-kiem-thu", "máy", { end: true }), tNoi = w("tu-kiem-thu", "nối");
    const c0 = Math.max(1.4, tBat - 0.1), step = Math.min(0.34, Math.max(0.2, (tMay - c0) / 5));
    for (let k = 0; k < 6; k++) { A("tu-kiem-thu", "tap", c0 + k * step, 0.3); if (k % 2 === 0) A("tu-kiem-thu", "soft-pop", c0 + k * step + 0.08, 0.3); }
    A("tu-kiem-thu", "whoosh", Math.max(c0 + 5 * step + 0.3, tNoi - 0.1), 0.3); }
  // debug-buoc-3: a click per stop, the error beep on "bùm"
  { const id = "debug-buoc-3", tBp = Math.max(0.95, w(id, "điểm")), tM1 = Math.max(tBp + 0.6, Math.min(w(id, "qua"), w(id, "một") - 0.3));
    A(id, "whoosh", 0.1, 0.25); A(id, "tap", tBp, 0.3);
    [Math.max(tM1 + 0.3, w(id, "ổn")), Math.max(tM1 + 0.8, w(id, "ổn", { nth: 2 }))].forEach((t) => A(id, "tap", t, 0.35));
    A(id, "error-beep", w(id, "bùm"), 0.45); }
  // soi-bien: "huh?" at the empty value, short typing for the fix
  { const id = "soi-bien", tNham = w(id, "nhầm"), tFix = Math.max(tNham + 0.6, w(id, "sửa") - 0.5);
    A(id, "comedic-huh", Math.max(0.6, w(id, "trống")), 0.45); A(id, "typing", tFix, 0.3); A(id, "soft-pop", tNham + 0.3, 0.3); }
  // chay-lai: quick clicks on the count, the beep at step 5, the chime on six green, a sigh
  { const id = "chay-lai", T = ["một", "hai", "ba", "bốn"].map((x, k) => Math.max(0.35 + k * 0.32, w(id, x)));
    T.forEach((t) => A(id, "tap", t + 0.12, 0.3));
    const tFail = Math.max(T[3] + 0.35, w(id, "lỗi") - 0.1), tFix = Math.max(tFail + 0.9, w(id, "sửa"));
    A(id, "error-beep", tFail, 0.4); A(id, "typing", tFix, 0.25);
    const tHet = w(id, "hết", { end: true }), tRe = Math.max(tFix + 0.7, w(id, "chạy")), s0 = Math.max(tRe + 0.45, w(id, "đầu")), sEnd = Math.max(s0 + 1.2, tHet - 0.15);
    const tDone = Math.max(sEnd + 0.15, tHet);
    A(id, "success-chime", tDone, 0.45); A(id, "relief-sigh", Math.min(D(id) - 0.4, tDone + 0.35), 0.4); }
  // chay-nhu-khach: pops as the apps come up, the click on "Đặt hàng", a tap when the debugger stops
  { const id = "chay-nhu-khach", tFold = Math.max(1.45, w(id, "làm") - 0.2), tShop = tFold + 0.65, tDiem = w(id, "điểm");
    const tClick = Math.max(tShop + 0.9, Math.min(w(id, "nghìn", { end: true }) + 0.1, tDiem - 0.3)), r0 = tClick + 0.25, rs = Math.max(0.18, Math.min(0.3, (Math.max(tDiem, r0 + 0.8) - r0) / 3));
    A(id, "soft-pop", 0.25, 0.3); A(id, "soft-pop", 0.85, 0.3); A(id, "tap", tClick, 0.4); A(id, "tap", r0 + 3 * rs, 0.35);
    A(id, "success-chime", Math.max(r0 + 3 * rs + 0.6, w(id, "đúng")), 0.25); }
  // ra-thu-pham: the record scratch when 120 million appears, a pen stroke for the ring
  { const id = "ra-thu-pham", tCode = Math.max(0.6, w(id, "thanh")), tRow = Math.max(tCode + 0.4, w(id, "số") - 0.1), tRed = Math.max(tRow + 0.3, w(id, "triệu") - 0.1);
    const tLine = Math.max(tRed + 0.5, w(id, "dòng"));
    A(id, "tap", Math.max(0.4, w(id, "bước") + 0.1), 0.3); A(id, "record-scratch", tRed, 0.55); A(id, "pen-strike", Math.max(tLine + 0.3, w(id, "nhân")), 0.3); }
  // kiem-chung: a pop per table row, the chime on "Đúng là nó!"
  { const id = "kiem-chung", tTab = Math.max(0.9, w(id, "thử") - 0.3), r2a = Math.max(tTab + 0.6, w(id, "50") - 0.1), r2b = Math.max(r2a + 0.5, w(id, "50", { nth: 2 }) - 0.1);
    A(id, "soft-pop", tTab + 0.2, 0.3); A(id, "soft-pop", r2a, 0.3); A(id, "soft-pop", r2b, 0.3);
    const tPulse = Math.max(r2b + 0.5, Math.min(w(id, "cả"), w(id, "gấp") - 0.2)); A(id, "success-chime", Math.max(tPulse + 0.8, w(id, "đúng", { nth: 2 }) - 0.05), 0.4); }
  // sua-loi: typing the deletion, the chime on the right amount, a sigh, chị Mai's notification
  { const id = "sua-loi", tDel = Math.max(0.35, w(id, "bỏ")), tChuan = w(id, "chuẩn");
    A(id, "typing", tDel, 0.3); A(id, "success-chime", Math.max(tDel + 1.2, tChuan - 0.1), 0.45); A(id, "relief-sigh", Math.min(D(id) - 0.5, tChuan + 0.4), 0.4); }
};
