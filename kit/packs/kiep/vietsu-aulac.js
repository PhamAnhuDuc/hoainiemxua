// vietsu-aulac.js — thoi An Duong Vuong / Au Lac (TK III–II TCN): Co Loa, no than, My Chau – Trong Thuy.
// Do vat, vai, tu the, the doi, bieu cam, can tay, can vat, con vat, do hoa + 5 boi canh.
// Tu lieu: references/tu-lieu-vietsu.md
import { TAU, INK, curve, ell, R, poly, kh, net, mix, toi, sang, lerp, clamp, rng, lg, rg, em } from './but.js';
import { themVat, vat, VAT, vanGo } from './vat.js';
import { themVatGan } from './vatgan.js';
import { themCan, tayCan } from './can.js';
import { themConVat, conVat } from './convat.js';
import { themThe } from './the.js';
import { themDoi } from './doi.js';
import { BIEUCAM } from './bieucam.js';
import { themVai } from './vai.js';
import { themMu } from './mu.js';
import { themPhu, beRong } from './ao.js';
import { themDoHoa } from './dohoa.js';
import { themCanh, M } from './may.js';
import { go, cot, tuongDat, vachGo, vachLa, reu, coBui, sanDat, sanCo, duongMon, matNuoc, songNuoc, sanDaLat, tuongDa } from './chatlieu.js';
import { hop, mai } from './nha.js';
import { cay, bui, hangCay, luyTre, tan, lua } from './cay.js';
import { nguoiXa } from './do5.js';
import { d, dd, cv, v, vd, goc4, CU, MOI, DEM, NGAY } from './dung.js';
import { tranRa } from './canh-lang.js';

const T = themVat, DONG = '#9a7a3e', DONGT = '#6f8a6a', GOT = '#6b4a30', DA = '#9a948a';
// chat dat dap / da tang: lam dom, khong ke mach gach
export const datDap = (g, w, h, c, seed = 1) => { const r = rng(seed);
  for (let i = 0; i < w * h / 900; i++) { const x = (r() - 0.5) * w, y = -r() * h; g.globalAlpha = 0.3 + r() * 0.3; g.fillStyle = r() < 0.5 ? toi(c, 0.12) : sang(c, 0.1); g.beginPath(); g.ellipse(x, y, 5 + r() * 13, 3 + r() * 6, r() * 3, 0, TAU); g.fill(); }
  g.globalAlpha = 0.5; for (let i = 0; i < w / 90; i++) { const y = -h * (0.2 + r() * 0.7); net(g, [[-w / 2, y], [-w / 6, y + 6], [w / 6, y - 4], [w / 2, y + 5]], 2.6, toi(c, 0.25), 0.6); } g.globalAlpha = 1; };
export const daTang = (g, w, h, c, seed = 1) => { const r = rng(seed);
  for (let i = 0; i < w * h / 1600; i++) { const x = (r() - 0.5) * w, y = -r() * h; g.globalAlpha = 0.26 + r() * 0.3; g.fillStyle = r() < 0.5 ? toi(c, 0.18) : sang(c, 0.12); g.beginPath(); g.ellipse(x, y, 10 + r() * 22, 6 + r() * 12, r() * 3, 0, TAU); g.fill(); } g.globalAlpha = 1;
  for (let i = 0; i < 5; i++) { const x = (r() - 0.5) * w * 0.8, y = -h * (0.25 + r() * 0.6); net(g, [[x, y], [x + 20 + r() * 30, y + 14 + r() * 20]], 2.4, toi(c, 0.4), 0.55); } };
// hoa van Dong Son: vong tron dong tam co cham
export function vanDongSon(g, x, y, r, c = '#d8c88a', n = 3) {
  for (let i = 0; i < n; i++) kh(g, ell(x, y, r * (1 - i * 0.3)), i % 2 ? c : 'transparent', null, 2 + i * 0.4, c);
  const m = Math.max(6, Math.round(r / 3)); for (let i = 0; i < m; i++) { const a = i * TAU / m; net(g, [[x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(a) * (r + 6), y + Math.sin(a) * (r + 6)]], 2, c, 0.8); }
}
// ======================= 1. DO VAT =======================
T('nothan', (g, o = {}) => { const L = o.dai || 230, k = o.keo ?? 0;        // no than Lien Chau: bang go, lay dong, hop ten
  kh(g, R(-L * 0.26, -10, L * 0.84, 20, 4), GOT, (g) => { vanGo(g, -L * 0.24, -9, L * 0.8, 18, GOT, 3, 2.2); }, 3.2);
  for (const s2 of [-1, 1]) { const P = [[L * 0.1, 0], [L * 0.34, s2 * 26], [L * 0.5, s2 * 62]];
    net(g, P, 13, INK); net(g, P, 9, '#5a4a30'); net(g, [[L * 0.46, s2 * 54], [L * 0.52, s2 * 66]], 11, DONG); }
  net(g, [[L * 0.5, -62], [L * 0.12 - k * 34, 0], [L * 0.5, 62]], 2.8, '#2f2820');
  if (k > 0.05) { g.save(); g.translate(L * 0.12 - k * 34, 0); g.rotate(0); vat(g, 'muitendong', 0, 0, { dai: L * 0.62 }); g.restore(); }
  kh(g, R(-L * 0.3, -34, 52, 26, 3), '#7a5a3a', (g) => { for (let i = 0; i < 4; i++) net(g, [[-L * 0.28 + i * 12, -32], [-L * 0.28 + i * 12, -12]], 2, '#cfc6b0', 0.8); }, 2.6);
  kh(g, R(-L * 0.34, 4, 22, 28, 3), GOT, null, 2.6);
  vanDongSon(g, -L * 0.04, 0, 9, '#d8c88a', 2); });
T('muitendong', (g, o = {}) => { const L = o.dai || 120;                     // mui ten dong 3 canh Co Loa
  net(g, [[-L * 0.5, 0], [L * 0.26, 0]], 3.4, '#6a5a44');
  kh(g, curve([[L * 0.5, 0, 1], [L * 0.3, -9], [L * 0.2, -4, 1], [L * 0.2, 4, 1], [L * 0.3, 9]]), DONG, (g) => net(g, [[L * 0.2, 0], [L * 0.48, 0]], 1.8, toi(DONG, 0.35), 0.8), 2.2);
  for (const s of [-1, 1]) net(g, [[-L * 0.5, 0], [-L * 0.38, s * 5]], 1.8, '#e8e2d0'); });
T('khuonduc', (g, o = {}) => { const w = o.w || 130, h = o.h || 90;          // khuon duc mui ten bang da
  kh(g, R(-w / 2, -h, w, h, 6), DA, (g) => { daTang(g, w, h, DA, 4);
    for (let i = 0; i < 3; i++) { const y = -h + 18 + i * (h - 30) / 2; net(g, [[-w / 2 + 12, y], [w / 2 - 16, y]], 6, '#5a544c', 0.75); kh(g, curve([[w / 2 - 16, y, 1], [w / 2 - 30, y - 6], [w / 2 - 30, y + 6]]), '#5a544c', null, 0); } }, 3.4); });
T('longngong', (g, o = {}) => { const s = o.s2 || 1, r = rng(o.seed || 2);   // nhum long ngong trang
  for (let i = 0; i < (o.n || 6); i++) { const x = (r() - 0.5) * 70 * s, y = -r() * 36 * s, a = (r() - 0.5) * 1.6;
    g.save(); g.translate(x, y); g.rotate(a); kh(g, curve([[-16 * s, 0, 1], [-4 * s, -7 * s], [14 * s, -2 * s, 1], [18 * s, 0, 1], [14 * s, 2 * s], [-4 * s, 7 * s]]), '#f4f1e8', (g) => net(g, [[-14 * s, 0], [16 * s, 0]], 1.4, '#cfc8b8', 0.8), 1.8); g.restore(); } });
T('giengngoc', (g, o = {}) => { const r0 = o.r || 90;                        // gieng Ngoc truoc thanh
  kh(g, ell(0, 0, r0, r0 * 0.4), DA, (g) => tuongDa(g, r0 * 2, r0 * 0.8, DA, { seed: 6 }), 3.6);
  kh(g, ell(0, -4, r0 * 0.68, r0 * 0.27), '#3f6a7a', (g) => { g.fillStyle = '#5f8a98'; for (let i = 0; i < 4; i++) g.fill(ell((i - 1.5) * r0 * 0.22, -4 + (i % 2) * 5, r0 * 0.14, r0 * 0.045)); }, 2.6);
  kh(g, ell(0, -r0 * 0.1, r0 * 0.1, r0 * 0.045), '#cfe4e8', null, 1.8); });
T('thapdong', (g, o = {}) => { const h = o.cao || 150, w = o.w || 92;        // thap dong Dao Thinh
  kh(g, curve([[-w / 2, 0, 1], [-w * 0.42, -h * 0.6], [-w * 0.46, -h, 1], [w * 0.46, -h, 1], [w * 0.42, -h * 0.6], [w / 2, 0, 1]]), DONGT, (g) => {
    for (let i = 1; i < 4; i++) net(g, [[-w * 0.46, -h * i / 4], [w * 0.46, -h * i / 4]], 2.6, toi(DONGT, 0.3), 0.7);
    vanDongSon(g, 0, -h * 0.62, w * 0.2, '#cfdcc4', 2); }, 3.4);
  kh(g, ell(0, -h, w * 0.5, w * 0.14), sang(DONGT, 0.2), null, 2.8);
  kh(g, curve([[-w * 0.5, -h, 1], [-w * 0.3, -h - 26], [0, -h - 34, 1], [w * 0.3, -h - 26], [w * 0.5, -h, 1]]), toi(DONGT, 0.1), (g) => vanDongSon(g, 0, -h - 12, w * 0.16, '#cfdcc4', 2), 3.2);
  kh(g, ell(0, -h - 40, w * 0.1, w * 0.07), '#cfdcc4', null, 2.2);
  for (const s2 of [-1, 1]) kh(g, curve([[s2 * w * 0.44, -h * 0.72, 1], [s2 * (w * 0.6), -h * 0.6], [s2 * w * 0.44, -h * 0.44, 1]]), 'transparent', null, 5, toi(DONGT, 0.25));
  kh(g, ell(0, 0, w * 0.5, w * 0.13), toi(DONGT, 0.2), null, 2.6); });
T('riuxeo', (g, o = {}) => { const L = o.dai || 180;                          // riu xeo got giay dong
  net(g, [[0, 0], [0, -L]], 6, GOT);
  kh(g, curve([[-4, -L, 1], [34, -L - 10], [52, -L + 22, 1], [20, -L + 30], [-4, -L + 18, 1]]), DONG, (g) => { net(g, [[6, -L + 4], [40, -L + 10]], 2.2, toi(DONG, 0.3), 0.7); }, 3); });
T('luoicaydong', (g, o = {}) => { kh(g, curve([[-46, 0, 1], [0, -16], [46, 0, 1], [0, 22]]), DONG, (g) => net(g, [[-30, 2], [30, 2]], 2.2, toi(DONG, 0.3), 0.7), 3); net(g, [[0, -10], [0, -70]], 6, GOT); });
T('daudong', (g, o = {}) => { const r0 = o.r || 54; kh(g, curve([[-r0, -r0 * 0.5, 1], [-r0 * 0.9, 0], [0, r0 * 0.3, 1], [r0 * 0.9, 0], [r0, -r0 * 0.5, 1]]), DONGT, (g) => vanDongSon(g, 0, -r0 * 0.2, r0 * 0.4, '#cfdcc4', 2), 3.4);
  for (const s of [-1, 1]) kh(g, curve([[s * r0, -r0 * 0.46, 1], [s * (r0 + 16), -r0 * 0.6], [s * (r0 + 6), -r0 * 0.3, 1]]), DONGT, null, 2.4); });
T('cocnhaSan', (g, o = {}) => { const h = o.cao || 120; for (let i = -1; i < 2; i++) net(g, [[i * 60, 0], [i * 60, -h]], 10, GOT); net(g, [[-70, -h], [70, -h]], 8, GOT); });

// ======================= 2. CON VAT =======================
themConVat('ngong', (g, o = {}) => { const t = o.t || 0, c = o.mau || '#f2efe6', q = Math.sin(t * 2.2);
  kh(g, curve([[-52, -34, 1], [-30, -58], [10, -56], [40, -36, 1], [34, -8], [-10, -2, 1], [-48, -12]]), c, (g) => { net(g, [[-30, -30], [20, -26]], 2.2, '#d8d2c2', 0.7); }, 3.4);
  net(g, [[30, -44], [44 + q * 3, -86], [52 + q * 4, -104]], 11, INK); net(g, [[30, -44], [44 + q * 3, -86], [52 + q * 4, -104]], 7, c);
  kh(g, ell(56 + q * 4, -110, 13, 11), c, (g) => { g.fillStyle = INK; g.fill(ell(60 + q * 4, -113, 2.2)); }, 2.6);
  kh(g, curve([[66 + q * 4, -110, 1], [84 + q * 4, -106], [66 + q * 4, -102, 1]]), '#e0a43c', null, 2);
  for (const x of [-18, 8]) { net(g, [[x, -4], [x, 14]], 5, '#e0a43c'); net(g, [[x - 7, 14], [x + 8, 14]], 4, '#e0a43c'); } });
themConVat('ruathan', (g, o = {}) => { const t = o.t || 0, c = o.mau || '#5a6a4a';   // than Kim Quy
  kh(g, curve([[-86, -10, 1], [-60, -72], [0, -88, 1], [60, -72], [86, -10, 1], [40, 6], [-40, 6]]), c, (g) => {
    for (let i = -2; i < 3; i++) kh(g, curve([[i * 30 - 13, -22, 1], [i * 30, -58], [i * 30 + 13, -22, 1], [i * 30, -12]]), mix(c, '#d8c88a', 0.35), null, 2.2); }, 3.8);
  net(g, [[78, -22], [104 + Math.sin(t * 1.4) * 4, -40]], 15, INK); net(g, [[78, -22], [104 + Math.sin(t * 1.4) * 4, -40]], 11, '#7a8a66');
  kh(g, ell(112 + Math.sin(t * 1.4) * 4, -46, 15, 12), '#7a8a66', (g) => { g.fillStyle = INK; g.fill(ell(117, -49, 2.4)); }, 2.6);
  for (const x of [-52, 44]) { kh(g, ell(x, 2, 15, 9), '#7a8a66', null, 2.4); } });

// ======================= 3. MU, PHU, TOC =======================
themMu('muLongChim', { truoc(g, v) { const c = v.muC || '#c9a03a';   // mu cam long chim kieu Dong Son
  kh(g, R(-42, -58, 84, 16, 4), c, (g) => vanDongSon(g, 0, -50, 6, '#f2e6c6', 2), 3);
  for (let i = -3; i < 4; i++) { const a = i * 0.2, L = 64 - Math.abs(i) * 9; g.save(); g.translate(i * 11, -58); g.rotate(a);
    kh(g, curve([[-6, 0, 1], [-5, -L * 0.6], [0, -L, 1], [5, -L * 0.6], [6, 0, 1]]), i % 2 ? '#3f6a7a' : '#b5322c', (g) => net(g, [[0, -L + 4], [0, -4]], 1.6, '#f2e6c6', 0.7), 2); g.restore(); } } });
themMu('vuongmiendong', { truoc(g, v) { const c = v.muC || '#9a7a3e';
  kh(g, curve([[-46, -48, 1], [-44, -74], [0, -94, 1], [44, -74], [46, -48, 1]]), c, (g) => { vanDongSon(g, 0, -68, 13, '#e8dcb0', 3); net(g, [[-44, -54], [44, -54]], 3, toi(c, 0.3), 0.7); }, 3.6);
  for (const s of [-1, 1]) { net(g, [[s * 30, -92], [s * 40, -118]], 4, c); kh(g, ell(s * 42, -122, 6, 7), '#cfe4e8', null, 2); }
  kh(g, R(-50, -52, 100, 12, 3), toi(c, 0.2), null, 2.6); } });
themPhu('yemdong', (g, v, bo, c, o) => { if (c.lung) return; const w = beRong(v, 16) + 2;   // tam che nguc bang dong
  kh(g, curve([[-w, 4, 1], [0, -4], [w, 4, 1], [w - 4, 54, 1], [0, 66], [-w + 4, 54, 1]]), o.mau || DONGT, (g) => { vanDongSon(g, 0, 30, w * 0.4, '#d8e0c8', 3); }, 3.2); });

// ======================= 4. TU THE =======================
themThe('bannothan', (t) => { const k = clamp((Math.sin(t * 1.7) + 1) / 2 * 1.3); return { rig: 'S', nga: 0.12, hy: -88, cP: [-34, -10], cT: [30, -10], bP: -0.28, bT: 0.34, tP: [54, -106], tT: [8, -102], banP: 'nam', banT: 'nam', dau: 0.04,
  vat: (g) => { g.save(); g.translate(18, -104); vat(g, 'nothan', 0, 0, { dai: 240, keo: k }); g.restore(); } }; });
themThe('dangno', () => ({ rig: 'F', the: 'dung', khom: 0.16, tayP: [44, 30], banP: 'dua', coP: -0.45, latP: 1, tayT: [-44, 30], banT: 'dua', coT: 0.45, dauY: 0.5,
  vatTruoc: (g) => { g.save(); g.translate(0, 26); g.rotate(-0.08); vat(g, 'nothan', 0, 0, { dai: 200 }); g.restore(); } }));
themThe('railongngong', (t) => { const q = Math.sin(t * 2.4); return { rig: 'S', nga: 0.12, hy: -86, cP: [-26, -10], cT: [24, -10], bP: -0.2, bT: 0.26, tP: [44 + q * 10, -70], tT: [-16, -92], banP: 'mo', banT: 'nam', dau: 0.2, bc: 'buon',
  vat: (g) => { g.save(); g.translate(50 + q * 10, -62); vat(g, 'longngong', 0, 0, { n: 5, s2: 0.9 }); g.restore(); } }; });
themThe('ducdong', (t) => { const q = Math.sin(t * 4.4); return { rig: 'S', nga: 0.3, hy: -70, cP: [-34, -8], cT: [30, -8], bP: -0.3, bT: 0.34, tP: [44, -92 - Math.max(0, q) * 30], tT: [16, -78], banP: 'nam', banT: 'nam', quy: 0.4, khom: 0.14,
  vat: (g) => { g.save(); g.translate(46, -92 - Math.max(0, q) * 30); g.rotate(0.6 + Math.max(0, q) * 0.5); net(g, [[0, 0], [0, 54]], 6, GOT); kh(g, R(-13, 50, 26, 22, 3), '#6a6a66', null, 2.4); g.restore(); } }; });
themThe('xaykhuon', () => ({ rig: 'S', nga: 0.34, hy: -62, cP: [-30, -6], cT: [26, -6], bP: -0.28, bT: 0.3, tP: [40, -70], tT: [8, -66], banP: 'nam', banT: 'nam', quy: 0.7, khom: 0.18,
  vat: (g) => { g.save(); g.translate(42, -54); vat(g, 'khuonduc', 0, 0, { w: 110, h: 76 }); g.restore(); } }));
themThe('dongtrong', (t) => { const q = Math.sin(t * 4.8), p = Math.cos(t * 4.8); return { rig: 'F', the: 'dung', khom: 0.05, tayP: [46, -46 - q * 22], banP: 'nam', coP: -0.7, tayT: [-46, -46 - p * 22], banT: 'nam', coT: 0.7,
  vatTruoc: (g) => { g.save(); g.translate(0, -10); vat(g, 'trongdong', 0, 0, { s: 0.52, gia: 0 }); g.restore();
    for (const [X, Y] of [[46, -46 - q * 22], [-46, -46 - p * 22]]) { g.save(); g.translate(X, Y); g.rotate(X > 0 ? 0.8 : -0.8); net(g, [[0, 0], [0, 46]], 5, GOT); g.restore(); } } }; });
themThe('chemcon', (t) => { const k = (Math.sin(t * 1.6) + 1) / 2; return { rig: 'S', nga: 0.22, hy: -92, cP: [-32, -10], cT: [30, -10], bP: -0.3, bT: 0.34, tP: [36, -168 + k * 52], tT: [-22, -96], banP: 'nam', banT: 'nam', dau: -0.12, bc: 'quyet_sat',
  vat: (g) => { g.save(); g.translate(38, -166 + k * 52); g.rotate(lerp(-1.5, 0.6, em(k))); vat(g, 'guomlac', 0, 0, { dai: 210 }); g.restore(); } }; });
themThe('nguatroi', (t) => ({ rig: 'S', nga: 0.46, hy: -200 + Math.sin(t * 6) * 6, cP: [-36, -110], cT: [26, -110], bP: -0.8, bT: -0.8, tP: [46, -224], tT: [22, -218], banP: 'nam', banT: 'nam', bay: 1, dau: -0.1, bc: 'so' }));

// ======================= 5. THE DOI =======================
themDoi('traono', (t, o, q) => { q.dat(-92, 1, 92, -1);     // trao no than
  return { A: { p: { rig: 'S', nga: 0.1, hy: -84, cP: [-24, -10], cT: [22, -10], bP: -0.2, bT: 0.26, tP: q.sA([46, -92]), tT: q.sA([18, -88]), banP: 'dua', banT: 'dua' }, m: { xoay: 0.4, bc: 'quyet' } },
    B: { p: { rig: 'S', nga: 0.1, hy: -84, cP: [24, -10], cT: [-22, -10], bP: 0.2, bT: -0.26, tP: q.sB([-46, -92]), tT: q.sB([-18, -88]), banP: 'mo', banT: 'mo', quy: 0.5 }, m: { xoay: -0.4, bc: 'soc' } },
    giua: ((g) => { g.save(); g.translate(0, -92); g.rotate(-0.1); vat(g, 'nothan', 0, 0, { dai: 200 }); g.restore(); }) }; });
themDoi('tienbiet', (t, o, q) => { const r = Math.sin(t * 1.2) * 3; q.dat(-74, 1, 74, -1);    // My Chau – Trong Thuy chia tay
  return { A: { p: { rig: 'S', nga: 0.14, hy: -84, cP: [-22, -10], cT: [20, -10], bP: -0.18, bT: 0.24, tP: q.sA([40, -96 + r]), tT: q.sA([10, -86]), banP: 'mo', banT: 'buong' }, m: { xoay: 0.5, bc: 'buon' } },
    B: { p: { rig: 'S', nga: 0.14, hy: -86, cP: [22, -10], cT: [-20, -10], bP: 0.18, bT: -0.24, tP: q.sB([-40, -96 - r]), tT: q.sB([-10, -86]), banP: 'mo', banT: 'buong' }, m: { xoay: -0.5, bc: 'nghingo' } } }; });
themDoi('cuucon', (t, o, q) => { q.dat(-58, 1, 58, -1);     // cha om con tren lung ngua
  return { A: { p: { rig: 'S', nga: 0.3, hy: -86, cP: [-30, -10], cT: [26, -10], bP: -0.3, bT: 0.3, tP: q.sA([34, -94]), tT: q.sA([26, -74]), banP: 'om', banT: 'om' }, m: { xoay: 0.4, bc: 'nghingo' } },
    B: { p: { rig: 'S', nga: 0.2, hy: -58, cP: [18, -8], cT: [-14, -8], bP: 0.2, bT: -0.2, tP: q.sB([-22, -66]), tT: q.sB([-10, -58]), banP: 'om', banT: 'om', s: 0.74 }, m: { xoay: -0.4, bc: 'so' } } }; });

// ======================= 6. BIEU CAM, CAN TAY, CAN VAT =======================
BIEUCAM.oan = { ...BIEUCAM.buon, mo: 0.95, may: -0.7, cong: -0.6, nheo: 0.2, le: 0.9, nhuong: 0.8, ha: 0.25 };
BIEUCAM.hoihan = { ...BIEUCAM.buon, mo: 0.4, may: -0.5, cong: -0.5, nheo: 0.6, nhuong: 0.5, ha: 0.1, nhinY: 0.3 };
BIEUCAM.quyetgiu = { ...BIEUCAM.binhthan, mo: 1, may: 0.7, cong: -0.35, nheo: 0.15, mep: 0.4 };
const AO3 = { mau: '#6b5a44', van: null, gau: '#e4dcc6' };
themCan('cayno', (g, o) => { const r = Math.sin(o.t * 0.8) * 2.6;      // hai tay nang no than
  g.save(); g.translate(0, r); g.scale(1.5, 1.5); vat(g, 'nothan', 0, 20, { dai: 300, keo: 0.5 + 0.4 * Math.sin(o.t * 0.7) }); g.restore();
  tayCan(g, 'nam', { x: -214, y: 176 + r, goc: -0.1, s: 1.14, da: o.da, gia: o.gia, ao: { ...AO3, ...o.ao } });
  tayCan(g, 'nam', { x: 214, y: 150 + r, goc: Math.PI + 0.12, lat: -1, s: 1.14, da: o.da, gia: o.gia, ao: { ...AO3, ...o.ao } }); });
themCan('vuotlongngong', (g, o) => { const r = Math.sin(o.t * 0.9) * 4;  // tay vuot nhum long ngong
  g.save(); g.translate(30, -20 + r); g.scale(3.2, 3.2); vat(g, 'longngong', 0, 0, { n: 7, s2: 1, seed: 4 }); g.restore();
  tayCan(g, 'dua', { x: -160, y: 150 + r, goc: -0.16, s: 1.16, da: o.da, gia: o.gia, ao: { ...AO3, mau: '#9ab0a0', ...o.ao } }); });
themCan('rotdongnong', (g, o) => { const r = Math.sin(o.t * 1.2) * 3;    // hai tay nghieng noi dong nong
  g.save(); g.translate(20, -40 + r); g.rotate(0.44); kh(g, R(-120, -70, 240, 140, 14), '#5f5a52', (g) => { net(g, [[-110, -40], [110, -40]], 7, '#45413a', 0.7); }, 5); g.restore();
  g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = rg(g, 150, 60, 330, [0, '#fff4c8'], [0.45, '#e8821eaa'], [1, '#e8821e00']); g.fillRect(-200, -260, 760, 620); g.restore();
  tayCan(g, 'nam', { x: -214, y: 190 + r, goc: -0.1, s: 1.14, da: o.da, gia: o.gia, ao: { ...AO3, ...o.ao } });
  tayCan(g, 'nam', { x: 230, y: 130 + r, goc: Math.PI + 0.3, lat: -1, s: 1.14, da: o.da, gia: o.gia, ao: { ...AO3, ...o.ao } }); });
themVatGan('nothan', 'Nỏ thần Liên Châu', 'go', (g, o, cu) => { g.save(); g.scale(2.3, 2.3); vat(g, 'nothan', 0, 10, { dai: 280, keo: cu ? 0 : 0.42 });
  if (cu) { g.globalAlpha = 0.5; net(g, [[-60, -20], [20, 30]], 5, '#3a2c20'); g.globalAlpha = 1; } g.restore(); });
themVatGan('muitendong', 'Mũi tên đồng Cổ Loa', 'kimloai', (g, o, cu) => { for (let i = -1; i < 2; i++) { g.save(); g.translate(i * 215, 90 + i * 34); g.rotate(-0.34 + i * 0.3); g.scale(5.4, 5.4); vat(g, 'muitendong', 0, 0, { dai: 110 }); g.restore(); } });
themVatGan('longngong', 'Lông ngỗng', 'vai', (g, o, cu) => { g.save(); g.translate(0, 20); g.scale(3.6, 3.6); vat(g, 'longngong', 0, 0, { n: 9, seed: 5 }); g.restore(); });
themVatGan('khuonduc', 'Khuôn đúc mũi tên', 'gom', (g, o, cu) => { g.save(); g.translate(0, 40); g.scale(3.4, 3.4); vat(g, 'khuonduc', 0, 0, { w: 150, h: 104 }); g.restore(); });

// ======================= 7. VAI =======================
themVai('anduongvuong', { nhom: 'vietco', nhan: 'An Dương Vương', nuoc: 'Âu Lạc, TK III TCN', tuoi: 56, da: 3, mat: 'vuongco', kmat: 'sau', kmay: 'kiem', mui: 'khoam', kmieng: 'rong', rau: 'bachomdai', taiDai: 1, dang: 'dam', tuthe: 'dung',
  toc: { sau: 'buigay', truoc: 'chainguoc' },
  bo: { le: { ao: { k: 'giao', tay: 'thung', mau: '#6f8a6a', lot: '#e4dcc6', van: 'may', vanC: '#cfdcc4' }, duoi: { k: 'quan', mau: '#3f5a4a' }, chan: { k: 'hai', mau: '#4a3524' }, phu: [{ k: 'yemdong' }, { k: 'choang', mau: '#8a3f2c' }], dau: { mu: 'vuongmiendong' } },
    tran: { ao: { k: 'giao', tay: 'hep', mau: '#4a5a4a', lot: '#d8cfba' }, duoi: { k: 'quan', mau: '#36443a' }, chan: { k: 'ung', mau: '#3a2c22' }, phu: [{ k: 'yemdong' }, { k: 'choang', mau: '#8a3f2c' }], dau: { mu: 'muLongChim' } },
    thuong: { ao: { k: 'giao', tay: 'thung', mau: '#5a6a56', lot: '#e4dcc6' }, duoi: { k: 'quan', mau: '#3f4a3e' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#6b4a30' }] } } });
themVai('mychau', { nhom: 'vietco', nhan: 'Mỵ Châu', nuoc: 'Âu Lạc', nu: 1, tuoi: 19, da: 0, mat: 'xoan', kmat: 'cup', kmay: 'laLieu', mui: 'nho', kmieng: 'chumchim', tuthe: 'dung',
  toc: { sau: 'buito', truoc: 'regiua' }, hoatai: 'ngoc',
  bo: { le: { ao: { k: 'giao', tay: 'thung', mau: '#e4dcc6', lot: '#f4efe2', van: 'hoa', vanC: '#cfa8b0' }, duoi: { k: 'vay', mau: '#8a6a9a' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#c9a03a' }], dau: { mu: 'muLongChim', muC: '#c9a03a' } },
    thuong: { ao: { k: 'giao', tay: 'hep', mau: '#9ab0a0', lot: '#f4efe2' }, duoi: { k: 'vay', mau: '#5a7a6a' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#b5322c' }] },
    tang: { ao: { k: 'giao', tay: 'thung', mau: '#efeade', lot: '#f6f2e8' }, duoi: { k: 'vay', mau: '#e2dccc' }, chan: { k: 'dat' }, phu: [{ k: 'khantang' }] } } });
themVai('trongthuy', { nhom: 'vietco', nhan: 'Trọng Thuỷ', nuoc: 'Nam Việt', tuoi: 24, da: 1, mat: 'tranvat', kmat: 'xech', kmay: 'thang', mui: 'cao', kmieng: 'mong', tuthe: 'dung',
  toc: { sau: 'buigay', truoc: 'gon' },
  bo: { le: { ao: { k: 'giao', tay: 'thung', mau: '#3f5a7a', lot: '#e4e0d2', van: 'may', vanC: '#8fb0cc' }, duoi: { k: 'quan', mau: '#2f4258' }, chan: { k: 'hai', mau: '#3a2c22' }, phu: [{ k: 'that', mau: '#c9a03a' }], dau: { mu: 'khanbit', muC: '#2f4258' } },
    thuong: { ao: { k: 'giao', tay: 'hep', mau: '#5a6a7a', lot: '#e4e0d2' }, duoi: { k: 'quan', mau: '#3a4652' }, chan: { k: 'hai', mau: '#3a2c22' }, phu: [{ k: 'that', mau: '#6b4a30' }] } } });
themVai('caolo', { nhom: 'vietco', nhan: 'Cao Lỗ (tướng chế nỏ)', nuoc: 'Âu Lạc', tuoi: 46, da: 4, mat: 'hamban', kmat: 'motmi', kmay: 'cum', mui: 'tet', kmieng: 'vua', rau: 'quaiham', dang: 'dam', tuthe: 'dangno',
  toc: { sau: 'buigay', truoc: 'chainguoc' },
  bo: { tran: { ao: { k: 'giao', tay: 'hep', mau: '#6b5a44', lot: '#d8cfba' }, duoi: { k: 'quan', mau: '#4a4034' }, chan: { k: 'dat' }, phu: [{ k: 'yemdong' }], dau: { mu: 'muLongChim', muC: '#9a7a3e' } },
    thuong: { ao: { k: 'tran' }, duoi: { k: 'quan', mau: '#5a4a38' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#6b4a30' }] } } });
themVai('linhaulac', { nhom: 'vietco', nhan: 'Lính Âu Lạc', nuoc: 'Âu Lạc', tuoi: 24, da: 3, mat: 'gocao', kmat: 'hat', kmay: 'ram', mui: 'be', kmieng: 'nho', tuthe: 'bannothan',
  toc: { sau: 'buigay', truoc: 'gon' }, dau: ['xamtran'],
  bo: { tran: { ao: { k: 'tran' }, duoi: { k: 'quan', mau: '#4a4034' }, chan: { k: 'dat' }, phu: [{ k: 'yemdong' }, { k: 'that', mau: '#6b4a30' }], dau: { mu: 'muLongChim', muC: '#6f8a6a' } },
    thuong: { ao: { k: 'giao', tay: 'hep', mau: '#6b6a4a', lot: '#dcd6bc' }, duoi: { k: 'quan', mau: '#4a4a36' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#5a4030' }] } } });
themVai('thoducdong', { nhom: 'vietco', nhan: 'Thợ đúc đồng', nuoc: 'Âu Lạc', tuoi: 34, da: 4, mat: 'moc', kmat: 'ti', kmay: 'ngan', mui: 'hech', kmieng: 'day', tuthe: 'ducdong',
  toc: { sau: 'buigay', truoc: 'buidinh' }, dau: ['nhem'],
  bo: { laodong: { ao: { k: 'tran' }, duoi: { k: 'quan', mau: '#5a4a38' }, chan: { k: 'dat' }, phu: [{ k: 'tapde', mau: '#6b5a44' }] },
    thuong: { ao: { k: 'giao', tay: 'hep', mau: '#7a6a50', lot: '#dcd6bc' }, duoi: { k: 'quan', mau: '#4a4034' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#5a4030' }] } } });

// ======================= 8. DO HOA =======================
themDoHoa('sodoculoa', (g, t, o = {}) => { const k = clamp(t / 2.4);        // so do thanh oc ba vong
  g.fillStyle = '#e9e0c6'; g.fillRect(0, 0, 1000, 700);
  g.save(); g.translate(500, 360); g.lineCap = 'round';
  for (let v0 = 0; v0 < 3; v0++) { const r0 = 110 + v0 * 85, P = [];
    for (let i = 0; i <= 60; i++) { const a = -1.2 + i / 60 * (TAU * 0.92), rr = r0 * (1 + Math.sin(a * 2 + v0) * 0.08); P.push([Math.cos(a) * rr * 1.25, Math.sin(a) * rr * 0.86]); }
    const n = Math.max(2, Math.round(P.length * clamp(k * 3 - v0)));
    if (n > 1) { net(g, P.slice(0, n), 11, '#8a6a46'); net(g, P.slice(0, n), 5, '#c9a86a'); } }
  if (k > 0.86) { g.fillStyle = '#8a3f2c'; g.font = '700 34px serif'; g.textAlign = 'center'; g.fillText('CỔ LOA', 0, 10); }
  g.restore(); });
themDoHoa('truyennothan', (g, t, o = {}) => { const k = clamp(t / 2.2);
  g.fillStyle = '#efe6cc'; g.fillRect(0, 0, 1000, 700);
  g.save(); g.translate(500, 350); g.scale(2.1, 2.1); g.globalAlpha = clamp(k * 2); vat(g, 'nothan', 0, 0, { dai: 300, keo: clamp(k * 1.6 - 0.3) }); g.restore();
  if (k > 0.6) { g.save(); g.globalAlpha = clamp((k - 0.6) * 3); g.fillStyle = '#5a4030'; g.font = '600 30px serif'; g.textAlign = 'center';
    g.fillText('nỏ thần Liên Châu — một phát ra trăm mũi tên đồng', 500, 600); g.restore(); } });

// ======================= 9. BOI CANH =======================
const demA = (den) => den.map((a) => ({ khi: ['dem'], ...a }));
// luy dat Co Loa: tuong dat dap, chan co, hang coc tre
const luyDat = (g, w, h, seed = 2) => { const r = rng(seed);
  kh(g, curve([[-w / 2, 0, 1], [-w / 2 + 30, -h * 0.82], [-w / 2 + 80, -h * 1.02, 1], [-w * 0.15, -h * 0.94], [w * 0.2, -h * 1.05], [w / 2 - 80, -h * 0.96, 1], [w / 2 - 30, -h * 0.8], [w / 2, 0, 1]]), '#a8906a', (g) => { datDap(g, w, h, '#a8906a', seed);
    for (let i = 0; i < 20; i++) { const x = -w / 2 + 40 + r() * (w - 80); coBui(g, x, -h * (0.9 + r() * 0.12), 0.7 + r() * 0.5, r, '#7a9a4c'); } }, 4);
  for (let i = 0; i < Math.round(w / 56); i++) { const x = -w / 2 + 34 + i * 56; net(g, [[x, -h], [x + 3, -h - 46 - (i % 3) * 8]], 7, '#6b5a3c'); } };
// nha san mai cong hinh thuyen
const nhaSan = (g, o = {}) => { const w = o.w || 420, h = o.h || 180, cao = o.cao || 120;
  for (let i = -2; i < 3; i++) net(g, [[i * w * 0.2, 0], [i * w * 0.2, -cao]], 11, GOT);
  kh(g, R(-w / 2, -cao - h, w, h), '#c4a878', (g) => vachLa(g, w, h, '#c4a878', { seed: o.seed || 3 }), 3.6);
  g.save(); g.translate(0, -cao - h);
  kh(g, curve([[-w * 0.62, 0, 1], [-w * 0.52, -40], [-w * 0.3, -96], [0, -118, 1], [w * 0.3, -96], [w * 0.52, -40], [w * 0.62, 0, 1]]), '#8a7a4c', (g) => { const r = rng((o.seed || 3) + 1); for (let i = 0; i < 28; i++) { const x = -w * 0.6 + r() * w * 1.2, y = -r() * 110; net(g, [[x, y], [x + 8, y + 22]], 2.4, mix('#8a7a4c', '#5a4a2c', 0.5), 0.5); } }, 4);
  for (const s of [-1, 1]) { net(g, [[s * w * 0.58, -14], [s * w * 0.72, -84]], 7, '#6b5a3c'); kh(g, curve([[s * w * 0.72, -84, 1], [s * w * 0.82, -108], [s * w * 0.66, -104, 1]]), '#6b5a3c', null, 2.6); }
  g.restore(); };

// ================= THANH CO LOA =================
themCanh('coloa', { nhan: 'Thành Cổ Loa', nhom: 'vietco', ngoai: 1, gio: 'sang', hat: 165, xaSan: 3200, gan: 1000, troi: { nui: [60, 38, -0.2], lom: 0.6 },
  san: sanDat('#b5a37c', { day: 0.45, co: 1 }),
  trenSan(q, { p }) { duongMon(q, p, [[-120, 2200, 150], [-20, 1500, 180], [60, 800, 220], [20, 180, 260]], '#cbb78c');
    const r = rng(14); for (let i = 0; i < 70; i++) { const [x, y, s] = p((r() - 0.5) * 2800, -100 + r() * 1800); coBui(q, x, y, s * (0.6 + r() * 0.5), r, '#86a452'); } },
  vat: (m) => [
    v(0, 2800, (g) => luyDat(g, 3200, 480, 2), { ten: 'luy3' }),
    v(0, 2050, (g) => luyDat(g, 2600, 400, 5), { ten: 'luy2' }),
    v(-820, 1500, (g) => luyDat(g, 1000, 340, 8), { ten: 'luy1t' }), v(820, 1500, (g) => luyDat(g, 1000, 340, 9), { ten: 'luy1p' }),
    v(0, 1500, (g) => { kh(g, R(-260, -330, 520, 330, 8), '#a8906a', (g) => datDap(g, 520, 330, '#a8906a', 11), 4);
      kh(g, curve([[-120, 0, 1], [-120, -190], [0, -250, 1], [120, -190], [120, 0, 1]]), '#3a2c22', (g) => { vanGo(g, -118, -248, 236, 246, '#4a3828', 7, 2.4); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) kh(g, ell(s * 60, -50 - i * 48, 7), DONG, null, 1.6); }, 4);
      g.translate(0, -300); mai(g, 580, 130, { loai: 'tranh', dinh: 0.6, cong: 0.45 }); }, { ten: 'cong', bong: 260 }),
    v(-900, 900, (g) => { nhaSan(g, { w: 380, h: 160, cao: 110, seed: 4 }); }, { ten: 'nhaT', bong: 300 }),
    v(900, 980, (g) => { nhaSan(g, { w: 360, h: 150, cao: 104, seed: 7 }); }, { ten: 'nhaP', bong: 300 }),
    v(-420, 560, (g) => vat(g, 'giengngoc', 0, 0, { r: 110 }), { ten: 'gieng' }),
    v(520, 640, (g) => { vat(g, 'trongdong', 0, 0, { s: 0.9 }); }, { ten: 'trong', bong: 90 }),
    ...[[-980, 1180, 3], [1020, 1260, 5], [-1180, 760, 7], [1160, 820, 9]].map(([x, z, sd]) => v(x, z, (g) => luyTre(g, { cao: 520 + (sd % 3) * 60, seed: sd }), { ten: 'tre' + sd, bong: 120, lay: 0.8 })),
    cv('co', -1100, 1600, { bong: 40, khi: NGAY }), cv('trau', -680, 1250, { bong: 60, khi: NGAY }),
    ...(m.cu ? [v(-300, 700, (g) => bui(g, { w: 230, h: 130, seed: 2 }))] : [])],
  den: demA([{ x: 0, y: 200, z: 1400, r: 700, loai: 'dau' }, { x: -300, y: 900, z: 900, r: 1300, loai: 'trang', m: 0.6 }]),
  dienanh: { suong: 0.3, no: 0.1 },
  goc: { toan: { x: 0, y: 220, z: -620, f: 1080, hor: 610 }, trung: { x: -60, y: 190, z: 280, f: 1210, hor: 600 }, can: { x: 260, y: 170, z: 560, f: 1340, hor: 585 },
    cong: { x: 0, y: 200, z: 760, f: 1160, hor: 575 }, thap: { x: 0, y: 64, z: 420, f: 1040, hor: 860 }, gieng: { x: -420, y: 130, z: 150, f: 1300, hor: 640 } },
  dung: { giua: [0, 420], cong: [0, 1180], gieng: [-420, 330], trong: [520, 420], san: [-120, 700] } });

// ================= DIEN VUA (SAN TE) =================
themCanh('dienaulac', { nhan: 'Điện vua Âu Lạc', nhom: 'vietco', ngoai: 1, gio: 'chieu', hat: 163, xaSan: 1900, gan: 760, troi: { nui: [40, 26, 0.3] },
  san: sanDaLat('#b0a894', { o: 150 }),
  trenSan(q, { p }) { const r = rng(21); for (let i = 0; i < 26; i++) { const [x, y, s] = p((r() - 0.5) * 1700, r() * 900); q.save(); q.translate(x, y); q.scale(s, s); reu(q, r, 90, 20); q.restore(); } },
  vat: (m) => [
    v(0, 1500, (g) => { kh(g, R(-620, -340, 1240, 340), '#b09a6a', (g) => datDap(g, 1240, 340, '#b09a6a', 3), 4);
      for (let i = -3; i < 4; i++) { net(g, [[i * 170, 0], [i * 170, -340]], 24, GOT); vanGo(g, i * 170 - 12, -338, 24, 336, GOT, i + 4, 2); }
      kh(g, curve([[-150, 0, 1], [-150, -230], [0, -290, 1], [150, -230], [150, 0, 1]]), '#3a2c22', (g) => { vanGo(g, -148, -288, 296, 286, '#4a3828', 9, 2.4); for (const s2 of [-1, 1]) for (let i = 0; i < 5; i++) kh(g, ell(s2 * 74, -46 - i * 48, 7.4), DONG, null, 1.6); }, 4);
      g.translate(0, -340); mai(g, 1420, 190, { loai: 'tranh', dinh: 0.62, cong: 0.5 }); }, { ten: 'dien', bong: 420 }),
    ...[-1, 1].map((s) => v(s * 430, 1180, (g) => { net(g, [[0, 0], [0, -150]], 26, GOT); vanGo(g, -13, -150, 26, 150, GOT, 5, 2); kh(g, R(-46, -164, 92, 18, 4), GOT, null, 2.6); g.translate(0, -158); vat(g, 'trongdong', 0, 0, { s: 0.44 }); }, { ten: 'cottrong' + s, bong: 90 })),
    v(0, 1250, (g) => { kh(g, R(-170, -70, 340, 70, 5), '#8a6a3a', (g) => vanGo(g, -168, -68, 336, 66, '#8a6a3a', 6, 2.2), 3.6); vanDongSon(g, 0, -36, 24, '#e8dcb0', 3); }, { ten: 'buc', bong: 110 }),
    ...[[-300, 880], [300, 880]].map(([x, z], i) => v(x, z, (g) => vat(g, 'thapdong', 0, 0, { cao: 120, w: 68 }), { ten: 'thap' + i, bong: 60 })),
    v(-520, 760, (g) => vat(g, 'daudong', 0, 0, { r: 70 }), { ten: 'daudong', bong: 60 }),
    v(560, 820, (g) => { for (let i = 0; i < 3; i++) { g.save(); g.translate(i * 26 - 26, -i * 6); g.rotate(-0.16 + i * 0.16); vat(g, 'nothan', 0, 0, { dai: 170 }); g.restore(); } }, { ten: 'giano', bong: 70 }),
    ...[-1, 1].map((s) => v(s * 760, 1020, (g) => { net(g, [[0, 0], [0, -300]], 12, GOT); vat(g, 'cotamgiac', 0, -300, { cao: 180, w: 90, mau: '#6f8a6a', t: M.t || 0 }); }, { ten: 'co' + s })),
    ...(m.cu ? [v(-340, 620, (g) => bui(g, { w: 200, h: 120, seed: 9 }))] : [])],
  den: demA([{ x: 0, y: 260, z: 1180, r: 800, loai: 'lua', m: 0.7 }, { x: -240, y: 200, z: 820, r: 460, loai: 'dau' }]),
  dienanh: { suong: 0.26, no: 0.12 },
  goc: { toan: { x: 0, y: 215, z: -340, f: 1090, hor: 600 }, trung: { x: -40, y: 185, z: 360, f: 1230, hor: 592 }, can: { x: 180, y: 168, z: 700, f: 1370, hor: 580 },
    thap: { x: 0, y: 60, z: 460, f: 1050, hor: 850 }, buc: { x: 0, y: 190, z: 880, f: 1240, hor: 580 } },
  dung: { giua: [0, 560], buc: [0, 1120], trai: [-300, 700], phai: [300, 700], no: [560, 700] } });

// ================= XUONG DUC MUI TEN =================
themCanh('xuongduc', { nhan: 'Xưởng đúc nỏ và mũi tên đồng', nhom: 'vietco', ngoai: 0, gio: 'chieu', hat: 160, xaSan: 1250, gan: 620,
  phong: { w: 1500, d: 1250, h: 620,
    san: sanDat('#8a7a5e', { day: 0.5 }),
    tran: tranRa({ seed: 6 }),
    tuong: goc4(
      // tuong sau: vach dat trat, gia treo khuon duc
      (g, w, h) => { kh(g, R(-w / 2, -h, w, h), '#8a7458', (q) => datDap(q, w, h, '#8a7458', 4), 4);
        kh(g, R(-250, -h + 120, 500, 190, 3), '#6a5a42', (q) => { for (let k = 0; k < 4; k++) kh(q, R(-230 + k * 118, -h + 140, 96, 150, 3), '#5f5140', null, 2.4); }, 3.4);
        for (let k = 0; k < 3; k++) net(g, [[-120 + k * 120, -h + 330], [-120 + k * 120, -h + 430]], 5, '#4f4436'); },
      // tuong phai: vach dat + cua trong
      (g, w, h) => { kh(g, R(-w / 2, -h, w, h), '#8a7458', (q) => datDap(q, w, h, '#8a7458', 7), 4);
        kh(g, R(-170, -h + 200, 340, 300, 3), '#2a2220', (q) => { q.fillStyle = rg(q, 0, -h + 350, 300, [0, '#ffd9a0'], [1, '#ffd9a000']); q.fillRect(-180, -h + 190, 360, 320); }, 3.6); },
      null,
      // tuong trai: vach dat + dong cui, dong quang
      (g, w, h) => { kh(g, R(-w / 2, -h, w, h), '#8a7458', (q) => datDap(q, w, h, '#8a7458', 11), 4);
        kh(g, R(-240, -200, 480, 200, 3), '#5a4a38', (q) => { const r = rng(9); for (let k = 0; k < 22; k++) net(q, [[-230 + r() * 450, -14 - r() * 180], [-230 + r() * 450, -14 - r() * 180]], 11, '#6a5840'); }, 3.2);
        kh(g, ell(260, -70, 70, 44), '#4a4036', null, 3) }) },
  trenSan(q, { p }) { const r = rng(5); for (let i = 0; i < 40; i++) { const [x, y, s] = p((r() - 0.5) * 1400, r() * 1100); q.globalAlpha = 0.5; q.fillStyle = '#4a4238'; q.fill(ell(x, y, 7 * s, 3 * s)); } q.globalAlpha = 1; },
  vat: (m) => [
    v(-480, 1100, (g) => { kh(g, curve([[-160, 0, 1], [-140, -190], [-96, -268], [-54, -300, 1], [54, -300, 1], [96, -268], [140, -190], [160, 0, 1]]), '#6a5a4a', (g) => daTang(g, 320, 300, '#6a5a4a', 2), 4);
      kh(g, R(-40, -390, 80, 96, 5), '#5a4e42', (g) => daTang(g, 80, 96, '#5a4e42', 4), 3.4);
      kh(g, R(-62, -96, 124, 96, 6), '#2a2220', null, 3.2);
      g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = rg(g, 0, -50, 170, [0, '#fff2c0'], [0.45, '#e8821eaa'], [1, '#e8821e00']); g.fillRect(-180, -300, 360, 320); g.restore();
      for (let i = 0; i < 6; i++) { const t2 = (M.t || 0) * 1.6 + i; g.globalAlpha = 0.5; g.fillStyle = '#ffce6a'; g.fill(ell(Math.sin(t2) * 34, -400 - (t2 % 2) * 110, 5, 7)); } g.globalAlpha = 1; }, { ten: 'lo', bong: 180 }),
    v(120, 1080, (g) => { kh(g, R(-190, -110, 380, 110, 5), GOT, (g) => vanGo(g, -188, -108, 376, 106, GOT, 7, 2.4), 3.6);
      for (let i = 0; i < 3; i++) { g.save(); g.translate(-112 + i * 112, -110); g.rotate(-0.06 + i * 0.06); vat(g, 'khuonduc', 0, 0, { w: 112, h: 84 }); g.restore(); } }, { ten: 'ban', bong: 130 }),
    v(600, 980, (g) => { kh(g, curve([[-86, 0, 1], [-72, -40], [0, -54, 1], [72, -40], [86, 0, 1]]), '#7a6a4e', null, 3.2);
      for (let i = 0; i < 11; i++) { g.save(); g.translate(-66 + i * 13, -40 - (i % 3) * 7); g.rotate(-1.35 + (i - 5) * 0.09); vat(g, 'muitendong', 0, 0, { dai: 150 }); g.restore(); } }, { ten: 'dongten', bong: 60 }),
    v(-780, 760, (g) => { for (let i = 0; i < 3; i++) { g.save(); g.translate(i * 20, -i * 44); g.rotate(0.04 * i); vat(g, 'nothan', 0, 0, { dai: 200 }); g.restore(); } }, { ten: 'nokep', bong: 70 }),
    v(760, 1140, (g) => { vat(g, 'thapdong', 0, 0, { cao: 150, w: 92 }); }, { ten: 'thap', bong: 70 }),
    d('cuichat', -200, 1180, { s: 1.1, bong: 60 }), d('lunuoc', 420, 760, { s: 1, bong: 50 }),
    v(0, 1240, (g) => { for (let i = 0; i < 5; i++) { g.save(); g.translate(-280 + i * 140, 0); vat(g, 'riuxeo', 0, 0, { dai: 120 }); g.restore(); } }, { ten: 'giariu' })],
  den: [{ x: -480, y: 200, z: 1060, r: 900, loai: 'lua', m: 0.95 }, { x: 300, y: 420, z: 700, r: 820, loai: 'dau', m: 0.5 }],
  nenSang: 0.82, dienanh: { suong: 0.34, no: 0.18, mau: 0.5 },
  goc: { toan: { x: 0, y: 210, z: -240, f: 1080, hor: 600 }, trung: { x: -80, y: 180, z: 380, f: 1220, hor: 590 }, can: { x: 140, y: 165, z: 680, f: 1360, hor: 580 },
    lo: { x: -420, y: 165, z: 700, f: 1300, hor: 588 }, ban: { x: 120, y: 160, z: 760, f: 1320, hor: 585 } },
  dung: { giua: [0, 620], lo: [-420, 860], ban: [120, 840], ten: [560, 760] } });

// ================= BIEN CUNG DUONG =================
themCanh('biencungduong', { nhan: 'Bờ biển cùng đường', nhom: 'vietco', ngoai: 1, gio: 'chieu', hat: 164, xaSan: 2050, gan: 1100, troi: { nui: [26, 18, -0.4], lom: 0.2 },
  san: sanDat('#cbbd96', { day: 0.3 }),
  trenSan(q, { p }) { const r = rng(31); for (let i = 0; i < 44; i++) { const [x, y, s] = p((r() - 0.5) * 2600, -100 + r() * 1200); q.globalAlpha = 0.6; q.fillStyle = '#b8a880'; q.fill(ell(x, y, 16 * s, 5 * s)); } q.globalAlpha = 1;
    // vet long ngong rai doc duong
    const r2 = rng(8); for (let i = 0; i < 26; i++) { const [x, y, s] = p(-200 + (r2() - 0.5) * 420, -120 + i * 70); q.save(); q.translate(x, y); q.scale(s, s); q.rotate(r2() * 3); vat(q, 'longngong', 0, 0, { n: 2, s2: 0.8, seed: i }); q.restore(); } },
  vat: (m) => [
    v(0, 1980, (g) => { const t = M.t || 0; g.fillStyle = M.gio === 'dem' ? '#1c2e48' : M.gio === 'chieu' ? '#79788e' : '#5f8ea4'; g.fillRect(-4600, -980, 9200, 1000);
      g.fillStyle = M.gio === 'dem' ? '#27405f' : M.gio === 'chieu' ? '#9794a8' : '#86aec0';
      for (let i = 0; i < 60; i++) { const x = -4400 + i * 150; g.fill(ell(x + Math.sin(t * 0.6 + i) * 24, -60 - (i % 7) * 120, 110, 11)); } }, { ten: 'bien' }),
    v(0, 1420, (g) => { const t = M.t || 0; for (let i = 0; i < 5; i++) { const y = -i * 40, a = 0.9 - i * 0.13; g.globalAlpha = a; g.fillStyle = '#e4ddc6';
      g.beginPath(); g.moveTo(-1700, y); for (let x = -1700; x <= 1700; x += 60) g.lineTo(x, y - Math.sin(x / 190 + t * 1.5 + i) * 11); g.lineTo(1700, y + 40); g.lineTo(-1700, y + 40); g.fill(); } g.globalAlpha = 1; }, { ten: 'song' }),
    ...[-1, 1].map((s) => v(s * 1250, 1900, (g) => { kh(g, curve([[-300, 0, 1], [-250, -150], [-130, -268], [-20, -300, 1], [130, -250], [250, -120], [300, 0, 1]]), '#8f8a80', (g) => daTang(g, 600, 300, '#8f8a80', s + 3), 4); }, { ten: 'muida' + s, bong: 160 })),
    ...[[-520, 1250, 2], [480, 1400, 5], [-760, 820, 7]].map(([x, z, sd]) => v(x, z, (g) => { kh(g, curve([[-120, 0, 1], [-100, -74], [-44, -128], [26, -142, 1], [92, -104], [130, -34], [126, 0, 1]]), '#9a948a', (g) => daTang(g, 260, 142, '#9a948a', sd), 3.6); }, { ten: 'da' + sd, bong: 70 })),
    ...[[-1500, 1700], [1520, 1820]].map(([x, z], i) => v(x, z, (g) => cay(g, 'dua', { cao: 560, seed: i + 4 }), { ten: 'dua' + i, bong: 100, lay: 1 })),
    cv('co', 900, 1900, { bong: 40, khi: NGAY }), cv('chim', -400, 2200, { y: 860, bay: 1, khi: NGAY }),
    v(-260, 760, (g) => vat(g, 'longngong', 0, 0, { n: 9, s2: 1.4, seed: 12 }), { ten: 'longrai' })],
  den: demA([{ x: 0, y: 700, z: 1800, r: 1500, loai: 'trang', m: 0.55 }]),
  dienanh: { suong: 0.36, no: 0.14, mau: 0.46 },
  goc: { toan: { x: 0, y: 220, z: -600, f: 1080, hor: 608 }, trung: { x: -70, y: 190, z: 300, f: 1220, hor: 596 }, can: { x: 220, y: 168, z: 640, f: 1360, hor: 582 },
    thap: { x: 0, y: 56, z: 420, f: 1040, hor: 880 }, bien: { x: 0, y: 240, z: 1200, f: 1120, hor: 560 } },
  dung: { giua: [0, 420], meo: [-200, 760], da: [-520, 1060], bien: [0, 1500] } });

// ================= LANG AU LAC =================
themCanh('langaulac', { nhan: 'Làng Âu Lạc', nhom: 'vietco', ngoai: 1, gio: 'sang', hat: 162, xaSan: 2600, gan: 900, troi: { nui: [50, 32, 0.2], lom: 0.5 },
  san: sanDat('#b0a078', { day: 0.45, co: 1 }),
  trenSan(q, { p }) { duongMon(q, p, [[-60, 1900, 130], [30, 1200, 160], [-30, 600, 190], [40, 100, 220]], '#c6b48a');
    const r = rng(17); for (let i = 0; i < 60; i++) { const [x, y, s] = p((r() - 0.5) * 2400, -80 + r() * 1500); coBui(q, x, y, s * (0.6 + r() * 0.5), r, '#86a452'); } },
  vat: (m) => [
    v(0, 2300, (g) => { kh(g, R(-1900, -70, 3800, 72), '#7a9a4c', null, 0); for (let i = 0; i < 9; i++) { g.save(); g.translate(-1800 + i * 450, 0); lua(g, { w: 440, h: 150, seed: i, mau: '#86a84e' }); g.restore(); } }, { ten: 'ruong' }),
    ...[[-720, 1120, 3], [780, 1260, 6], [-380, 760, 9]].map(([x, z, sd]) => v(x, z, (g) => nhaSan(g, { w: 380 + (sd % 3) * 40, h: 160, cao: 112, seed: sd }), { ten: 'nha' + sd, bong: 300 })),
    v(520, 900, (g) => { kh(g, R(-120, -40, 240, 40, 4), GOT, null, 3); for (let i = 0; i < 4; i++) { g.save(); g.translate(-80 + i * 54, -40); vat(g, 'luoicaydong', 0, 0, {}); g.restore(); } }, { ten: 'bannongcu', bong: 70 }),
    v(-320, 620, (g) => { vat(g, 'trongdong', 0, 0, { s: 0.9 }); }, { ten: 'trong', bong: 80 }),
    v(880, 1250, (g) => { kh(g, ell(0, 0, 220, 76), '#4a6a72', (g) => { const t = M.t || 0; g.strokeStyle = '#7fa4ac'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(0, -8 + i * 14, 150 - i * 26, 40 - i * 8, 0, 0, TAU); g.stroke(); } }, 3.4); }, { ten: 'ao' }),
    ...[[-1250, 1900, 2], [1280, 2000, 5]].map(([x, z, sd]) => v(x, z, (g) => luyTre(g, { cao: 520, seed: sd }), { ten: 'tre' + sd, bong: 120, lay: 0.8 })),
    cv('trau', -700, 1350, { bong: 60, khi: NGAY }), cv('ga', 300, 620, { bong: 24, khi: NGAY }), cv('ngong', 640, 1150, { bong: 34, khi: NGAY }),
    ...(m.cu ? [v(-200, 560, (g) => bui(g, { w: 220, h: 130, seed: 4 }))] : [])],
  den: demA([{ x: -320, y: 180, z: 880, r: 620, loai: 'lua' }, { x: 200, y: 860, z: 1500, r: 1300, loai: 'trang', m: 0.6 }]),
  dienanh: { suong: 0.28, no: 0.1 },
  goc: { toan: { x: 0, y: 218, z: -520, f: 1080, hor: 606 }, trung: { x: -60, y: 188, z: 300, f: 1220, hor: 596 }, can: { x: 240, y: 168, z: 600, f: 1350, hor: 584 },
    thap: { x: 0, y: 60, z: 400, f: 1040, hor: 860 }, nha: { x: -520, y: 196, z: 700, f: 1180, hor: 580 } },
  dung: { giua: [0, 460], duong: [20, 860], nha: [-520, 900], ao: [880, 1050], trong: [-320, 560] } });
