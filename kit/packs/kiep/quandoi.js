// quandoi.js — quan doi danh nhau: do nghe binh si, 17 tu the, 5 the doi, 11 hieu ung tran, 3 khoi dam dong.
// Goi trong canh:  { vat: 'doiquan', x, z, o: { n, hang, mau, huong, di } }  ·  { vat: 'tran', x, z, y, o: { loai, ... } }
// Goi trong tu the: the: 'xungphong' | 'damgiao' | ...   ·  the doi: doi: 'daugiao' | 'chemkhien' | ...
// Tu lieu: references/tu-lieu-quandoi.md
import { INK, TAU, curve, ell, R, poly, kh, net, mix, toi, sang, lerp, clamp, rng, lg, rg, em } from './but.js';
import { themVat, vat } from './vat.js';
import { themConVat, conVat } from './convat.js';
import { themVai } from './vai.js';
import { themMu } from './mu.js';
import { themPhu, beRong } from './ao.js';
import { themThe } from './the.js';
import { themDoi } from './doi.js';
import { nguoiXa } from './do5.js';
import { themVatGan } from './vatgan.js';
import { M } from './may.js';

const T = themVat, GO = '#5a3f2c', THEP = '#c6ced4', DONG = '#b08a42', DO = '#b5322c';
// mu tru chop nhon cho linh o xa (ve tai cho dau cua nguoiXa)
export function muTru(g, y, c = '#9aa3aa') { kh(g, curve([[-32, y + 10, 1], [-30, y - 10], [0, y - 34, 1], [30, y - 10], [32, y + 10, 1]]), c, (g) => { net(g, [[0, y - 30], [0, y + 6]], 2.4, toi(c, 0.35), 0.6); }, 3);
  kh(g, R(-34, y + 6, 68, 9, 3), toi(c, 0.2), null, 2.4); net(g, [[0, y - 34], [0, y - 48]], 3.4, DO); }
const sc = (g, f) => { g.save(); g.globalCompositeOperation = 'screen'; f(g); g.restore(); };
const mo = (g, k, f) => { g.save(); g.filter = `blur(${k}px)`; f(g); g.restore(); };

// ======================= 1. DO NGHE BINH SI =======================
// giao tran: can go dai, luoi thep hinh la, tua do
T('giaotran', (g, o = {}) => { const L = o.dai || 340, c = o.mau || GO;
  kh(g, R(-5, -L, 10, L, 3), c, (g) => { for (let i = 1; i < 7; i++) net(g, [[-5, -L * i / 7], [5, -L * i / 7 + 3]], 1.6, toi(c, 0.3), 0.5); }, 3);
  kh(g, curve([[0, -L - 76, 1], [13, -L - 30], [11, -L + 2, 1], [-11, -L + 2, 1], [-13, -L - 30]]), THEP, (g) => { net(g, [[0, -L - 68], [0, -L]], 2.6, '#8d969c', 0.85); kh(g, R(-11, -L - 2, 22, 10, 2), DONG, null, 2); }, 3.4);
  if (o.tua !== 0) { kh(g, curve([[-9, -L + 4, 1], [0, -L + 10], [9, -L + 4, 1], [6, -L + 26], [0, -L + 32], [-6, -L + 26]]), o.tuaC || DO, null, 2.4); }
  kh(g, R(-7, -16, 14, 10, 2), DONG, null, 2.4); });
// khien tran: tron hoac chu nhat, co dinh tan
T('khientran', (g, o = {}) => { const w = o.w || 96, h = o.h || 128, c = o.mau || '#8a4a32';
  if (o.tron) { kh(g, ell(0, -h / 2, w * 0.62, w * 0.62), c, (g) => { kh(g, ell(0, -h / 2, w * 0.4), toi(c, 0.2), null, 2.4); kh(g, ell(0, -h / 2, w * 0.16), DONG, null, 2.4); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; g.fillStyle = DONG; g.fill(ell(Math.cos(a) * w * 0.52, -h / 2 + Math.sin(a) * w * 0.52, 4)); } }, 3.6); return; }
  kh(g, curve([[-w / 2, -h, 1], [0, -h - 10], [w / 2, -h, 1], [w / 2, -22], [0, 0, 1], [-w / 2, -22]]), c, (g) => {
    net(g, [[0, -h - 6], [0, -4]], 3, toi(c, 0.32), 0.8); net(g, [[-w / 2 + 4, -h * 0.58], [w / 2 - 4, -h * 0.58]], 3, toi(c, 0.32), 0.7);
    kh(g, ell(0, -h * 0.56, 15, 15), DONG, null, 2.4); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { g.fillStyle = DONG; g.fill(ell(s * (w / 2 - 7), -h + 16 + i * (h - 36) / 2, 3.4)); } }, 3.6); });
// cung va no
T('cung', (g, o = {}) => { const L = o.dai || 220, k = o.keo ?? 0, c = o.mau || '#6b4528', d = 30 + k * 4;
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  const CU = curve([[14, -L / 2, 1], [-6, -L * 0.42], [-d, -L * 0.16], [-d - 3, 0], [-d, L * 0.16], [-6, L * 0.42], [14, L / 2, 1]]);
  g.strokeStyle = INK; g.lineWidth = 11; g.stroke(CU); g.strokeStyle = c; g.lineWidth = 6.4; g.stroke(CU);
  g.strokeStyle = toi(c, 0.3); g.lineWidth = 2.2; g.stroke(curve([[-d + 2, -L * 0.1], [-d + 2, L * 0.1]]));
  for (const y of [-L / 2, L / 2]) { g.fillStyle = DONG; g.fill(ell(14, y, 5, 3.4)); }
  net(g, [[14, -L / 2], [k * 34 + 8, 0], [14, L / 2]], 2.8, '#3a3026'); g.restore();
  if (k > 0.18) { g.save(); g.translate(k * 34 + 8, 0); g.rotate(-1.5708); net(g, [[-6, 0], [122, 0]], 3, '#6a5a44'); kh(g, curve([[122, 0, 1], [132, -4], [144, 0, 1], [132, 4]]), '#cfd6dc', null, 1.8); net(g, [[-6, 0], [2, -5]], 2, '#e8e2d0'); net(g, [[-6, 0], [2, 5]], 2, '#e8e2d0'); g.restore(); } });
T('no', (g, o = {}) => { const L = o.dai || 150;
  kh(g, R(-L * 0.2, -9, L * 0.78, 18, 3), GO, (g) => net(g, [[-L * 0.1, 0], [L * 0.5, 0]], 2, toi(GO, 0.3), 0.6), 3);
  kh(g, curve([[L * 0.5, -46, 1], [L * 0.58, -16], [L * 0.6, 0], [L * 0.58, 16], [L * 0.5, 46, 1]]), '#4a3a2a', null, 3.6);
  net(g, [[L * 0.5, -46], [L * 0.12, 0], [L * 0.5, 46]], 2, '#e8e2d2'); kh(g, R(-L * 0.24, 2, 16, 22, 3), GO, null, 2.6); });
T('bauten', (g, o = {}) => { const h = o.cao || 100; kh(g, R(-15, -h, 30, h, 5), '#7a5a3a', (g) => { net(g, [[-15, -h * 0.3], [15, -h * 0.3]], 3, '#5a3f2a', 0.7); }, 3.2);
  for (let i = -2; i < 3; i++) { net(g, [[i * 7, -h], [i * 8, -h - 26]], 2.4, '#b9a98a'); kh(g, curve([[i * 8 - 4, -h - 26, 1], [i * 8, -h - 36], [i * 8 + 4, -h - 26, 1]]), '#d8d2c0', null, 1.8); } });
// co tran: la co dai tren can, bay theo t
T('cotran', (g, o = {}) => { const h = o.cao || 300, w = o.w || 96, t = o.t || 0, c = o.mau || DO;
  net(g, [[0, 0], [0, -h]], 7, GO); kh(g, ell(0, -h - 8, 7, 11), DONG, null, 2.2);
  const P = []; const n = 7; for (let i = 0; i <= n; i++) { const u = i / n; P.push([u * w, -h + 12 + Math.sin(t * 2.4 + u * 4) * 7 * u]); }
  const hc = o.caoCo ?? 110;
  for (let i = n; i >= 0; i--) { const u = i / n; P.push([u * w, -h + 12 + hc + Math.sin(t * 2.4 + u * 4 + 0.7) * 8 * u]); }
  kh(g, curve(P), c, (g) => { net(g, [[6, -h + 24], [w - 10, -h + 24]], 2.4, mix(c, '#000', 0.25), 0.5); if (o.chu) { g.save(); g.fillStyle = '#f2e6c6'; g.font = '700 44px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.chu, w * 0.46, -h + 12 + hc * 0.5); g.restore(); } }, 3.2); });
// trong tran tren gia
T('trongtran', (g, o = {}) => { const r = o.r || 62;
  for (const s of [-1, 1]) net(g, [[s * 8, -r * 0.3], [s * (r + 20), 0]], 7, GO);
  kh(g, ell(0, -r, r, r * 0.92), '#9a4a2e', (g) => { kh(g, ell(0, -r, r * 0.62, r * 0.56), '#c86a44', null, 2.6); kh(g, ell(0, -r, r * 0.2, r * 0.19), '#f0d8a0', null, 2.2); }, 3.8);
  kh(g, R(-r - 4, -r - 6, 8, 12, 2), DONG, null, 2); kh(g, R(r - 4, -r - 6, 8, 12, 2), DONG, null, 2); });
// tu va (ken sung trau)
T('tuva', (g, o = {}) => { const L = o.dai || 150; kh(g, curve([[0, 0, 1], [L * 0.4, -18], [L * 0.8, -16], [L, 4, 1], [L * 0.82, -4], [L * 0.44, -6], [0, 10, 1]]), '#3a2c22', (g) => net(g, [[L * 0.3, -6], [L * 0.7, -6]], 2, '#6a5444', 0.6), 3.2); });
// tram go / chong ngua, bo rao nhon
T('chongngua', (g, o = {}) => { const s = o.s2 || 1; for (const [a, b] of [[-1, 1], [1, -1]]) net(g, [[a * 44 * s, 6], [b * 44 * s, -64 * s]], 8, GO); net(g, [[-30 * s, -28 * s], [30 * s, -28 * s]], 6, GO); });
T('raonhon', (g, o = {}) => { const n = o.n || 7, w = o.w || 300; for (let i = 0; i < n; i++) { const x = -w / 2 + i * w / (n - 1); kh(g, curve([[x - 7, 0, 1], [x - 6, -56], [x, -78, 1], [x + 6, -56], [x + 7, 0, 1]]), GO, null, 2.8); } net(g, [[-w / 2, -34], [w / 2, -40]], 5, toi(GO, 0.2)); });
// xac giao gay, mu rot, ten cam dat
T('tandu', (g, o = {}) => { const r = rng(o.seed || 3);
  for (let i = 0; i < (o.n || 5); i++) { const x = (r() - 0.5) * (o.w || 420), a = (r() - 0.5) * 0.5; g.save(); g.translate(x, -2 - r() * 6); g.rotate(a); const L = 110 + r() * 80;
    net(g, [[-L / 2, 0], [L / 2, 0]], 6, GO); kh(g, curve([[L / 2, 0, 1], [L / 2 + 10, -7], [L / 2 + 30, 0, 1], [L / 2 + 10, 7]]), THEP, null, 2.2); g.restore(); }
  for (let i = 0; i < 3; i++) { const x = (r() - 0.5) * (o.w || 420); kh(g, ell(x, -9, 22, 13), '#8a8f94', null, 2.6); }
  for (let i = 0; i < 6; i++) { const x = (r() - 0.5) * (o.w || 420); g.save(); g.translate(x, 0); g.rotate(-0.5 - r() * 0.5); vat(g, 'muitendong', 0, 0, { dai: 96 }); g.restore(); } });

// ======================= 2. TU THE BINH SI =======================
// -- cam giao dung gac
themThe('ghimgiao', (t) => ({ rig: 'S', nga: 0.04, hy: -88 + Math.sin(t * 0.8) * 1.5, cP: [-18, -10], cT: [22, -10], bP: -0.08, bT: 0.2, tP: [60, -104], tT: [16, -74], banP: 'nam', banT: 'nam',
  vat: (g) => { g.save(); g.translate(64, -104); g.rotate(0.1); vat(g, 'giaotran', 0, 0, { dai: 330 }); g.restore(); } }));
// -- xung phong: chay, giao chia truoc
themThe('xungphong', (t) => { const q = Math.sin(t * 7.2), p = Math.cos(t * 7.2); return { rig: 'S', nga: 0.42, hy: -92 + Math.abs(q) * 7, cP: [-40 - p * 34, -12 + Math.max(0, p) * -22], cT: [36 + p * 34, -12 + Math.max(0, -p) * -22], bP: -0.5 - p * 0.3, bT: 0.5 - p * 0.3, tP: [58, -112 + q * 6], tT: [-6, -92 - q * 6], banP: 'nam', banT: 'nam', dau: -0.1,
  vat: (g) => { g.save(); g.translate(50, -108 + q * 6); g.rotate(1.22); vat(g, 'giaotran', 0, 0, { dai: 330 }); g.restore(); } }; });
// -- dam giao: don dam thang
themThe('damgiao', (t) => { const k = 0.5 + 0.5 * Math.sin(t * 3.6); return { rig: 'S', nga: 0.3, hy: -84, cP: [-46, -10], cT: [40, -10], bP: -0.4, bT: 0.45, tP: [40 + k * 30, -104], tT: [-14, -98], banP: 'nam', banT: 'nam', gP: 1,
  vat: (g) => { g.save(); g.translate(20 + k * 30, -102); g.rotate(1.57); vat(g, 'giaotran', 0, 0, { dai: 340 }); g.restore(); } }; });
// -- nganh giao: chong giao cheo, don ky binh
themThe('nganhgiao', (t) => ({ rig: 'S', nga: -0.12, hy: -74, cP: [-52, -8], cT: [34, -8], bP: -0.3, bT: 0.3, tP: [36, -108], tT: [-4, -76], banP: 'nam', banT: 'nam', quy: 0.4,
  vat: (g) => { g.save(); g.translate(30, -104); g.rotate(0.62); vat(g, 'giaotran', 0, 0, { dai: 350 }); g.restore(); } }));
// -- che khien: thu sau khien
themThe('chekhien', (t) => ({ rig: 'S', nga: 0.18, hy: -78 + Math.sin(t * 1.1) * 1.4, cP: [-30, -10], cT: [26, -10], bP: -0.24, bT: 0.3, tP: [26, -96], tT: [10, -84], banP: 'nam', banT: 'nam', quy: 0.25, khom: 0.1,
  vat: (g) => { g.save(); g.translate(46, -22); vat(g, 'khientran', 0, 0, { w: 96, h: 132 }); g.restore(); } }));
// -- tuong khien: hang khien ap sat, kiem thu ngang
themThe('tuongkhien', (t) => ({ rig: 'S', nga: 0.12, hy: -84, cP: [-26, -10], cT: [26, -10], bP: -0.2, bT: 0.26, tP: [30, -100], tT: [-14, -94], banP: 'nam', banT: 'nam',
  vat: (g) => { g.save(); g.translate(44, -16); vat(g, 'khientran', 0, 0, { w: 92, h: 128 }); g.restore();
    g.save(); g.translate(-18, -98); g.rotate(1.3); vat(g, 'dao', 0, 0, { dai: 170, s: 0.9 }); g.restore(); } }));
// -- chem xuong
themThe('chemxuong', (t) => { const k = (Math.sin(t * 3.2) + 1) / 2, a = lerp(-1.5, 0.9, em(k)); return { rig: 'S', nga: 0.22 + k * 0.14, hy: -88, cP: [-34, -10], cT: [30, -10], bP: -0.3, bT: 0.36, tP: [40, -128 + k * 44], tT: [-10, -96], banP: 'nam', banT: 'nam',
  vat: (g) => { g.save(); g.translate(42, -126 + k * 44); g.rotate(a); vat(g, 'dao', 0, 0, { dai: 210, s: 0.95 }); g.restore();
    if (k > 0.45) { g.save(); g.globalAlpha = (1 - k) * 1.4; g.strokeStyle = '#f2f6ff'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.arc(42, -120, 150, -1.5, a + 0.2); g.stroke(); g.restore(); } } }; });
// -- gio kiem ho xung tran
themThe('giokiem', (t) => { const q = Math.sin(t * 2.2); return { rig: 'S', nga: 0.1, hy: -90 - Math.max(0, q) * 4, cP: [-30, -10], cT: [30, -10], bP: -0.24, bT: 0.3, tP: [26, -168 - q * 6], tT: [-34, -92], banP: 'nam', banT: 'nam', dau: -0.22, mieng: 1,
  vat: (g) => { g.save(); g.translate(28, -170 - q * 6); g.rotate(-0.12); vat(g, 'kiem', 0, 0, { dai: 230, s: 0.95 }); g.restore(); } }; });
// -- ban cung
themThe('bancung', (t) => { const k = clamp((Math.sin(t * 1.9) + 1) / 2 * 1.3); return { rig: 'S', nga: 0.08, hy: -88, cP: [-32, -10], cT: [30, -10], bP: -0.26, bT: 0.3, tP: [52, -108], tT: [6 - k * 22, -108], banP: 'nam', banT: 'chi', dau: 0.04,
  vat: (g) => { g.save(); g.translate(56, -108); vat(g, 'cung', 0, 0, { dai: 230, keo: k }); g.restore(); } }; });
// -- giuong no
themThe('giuongno', (t) => ({ rig: 'S', nga: 0.1, hy: -86, cP: [-30, -10], cT: [28, -10], bP: -0.24, bT: 0.3, tP: [50, -102], tT: [10, -98], banP: 'nam', banT: 'nam', dau: 0.06,
  vat: (g) => { g.save(); g.translate(16, -104); vat(g, 'no', 0, 0, { dai: 160 }); g.restore(); } }));
// -- nem lao
themThe('nemlao', (t) => { const k = (Math.sin(t * 2.6) + 1) / 2; return { rig: 'S', nga: 0.3, hy: -90, cP: [-44, -10], cT: [38, -10], bP: -0.42, bT: 0.44, tP: [-10 + k * 70, -140 + k * 24], tT: [34, -104], banP: 'nam', banT: 'chi',
  vat: (g) => { g.save(); g.translate(-8 + k * 70, -140 + k * 24); g.rotate(lerp(-0.6, 0.5, k)); net(g, [[-80, 0], [80, 0]], 5, GO); kh(g, curve([[80, 0, 1], [98, -7], [116, 0, 1], [98, 7]]), THEP, null, 2.4); g.restore(); } }; });
// -- tung ho: gio nam dam, het
themThe('tungho', (t) => { const q = Math.sin(t * 3.1); return { rig: 'F', the: 'dung', khom: 0.04, tayP: [36, -96 - q * 8], banP: 'nam', coP: -1.5, tayT: [-30, 20], banT: 'nam', dauY: -1, mieng: 1 }; });
// -- danh trong tran
themThe('danhtrong', (t) => { const q = Math.sin(t * 5.4), p = Math.cos(t * 5.4); return { rig: 'F', the: 'dung', khom: 0.06, tayP: [44, -52 - q * 26], banP: 'nam', coP: -0.8, tayT: [-44, -52 - p * 26], banT: 'nam', coT: 0.8,
  vatTruoc: (g) => { g.save(); g.translate(2, -16); vat(g, 'trongtran', 0, 0, { r: 50 }); g.restore();
    for (const [X, Y] of [[44, -52 - q * 26], [-44, -52 - p * 26]]) { g.save(); g.translate(X, Y); g.rotate(X > 0 ? 0.9 : -0.9); net(g, [[0, 0], [0, 54]], 5, GO); kh(g, ell(0, 58, 8, 8), '#d8c89a', null, 2.2); g.restore(); } } }; });
// -- thoi tu va
themThe('thoituva', (t) => ({ rig: 'S', nga: -0.06, hy: -92, cP: [-24, -10], cT: [24, -10], bP: -0.2, bT: 0.24, tP: [34, -138], tT: [16, -128], banP: 'nam', banT: 'nam', dau: -0.2,
  vat: (g) => { g.save(); g.translate(16, -156); g.rotate(-0.5); vat(g, 'tuva', 0, 0, { dai: 170 }); g.restore(); } }));
// -- vac co
themThe('vacco', (t) => ({ rig: 'S', nga: 0.06, hy: -88 + Math.sin(t * 0.9) * 2, cP: [-22, -10], cT: [24, -10], bP: -0.16, bT: 0.24, tP: [32, -124], tT: [18, -84], banP: 'nam', banT: 'nam',
  vat: (g) => { g.save(); g.translate(34, 0); g.rotate(0.16); vat(g, 'cotran', 0, 0, { cao: 300, w: 92, t }); g.restore(); } }));
// -- truc nga: trung don, ngua ra sau
themThe('trungdon', (t) => ({ rig: 'S', nga: -0.5, hy: -72, cP: [-50, -8], cT: [40, -14], bP: -0.6, bT: 0.2, tP: [-30, -118], tT: [44, -96], banP: 'buong', banT: 'mo', dau: -0.4, khom: -0.12, bc: 'dau' }));
// -- guc nga: nam sap
themThe('gucnga', () => ({ rig: 'S', nga: 1.42, hy: -24, cP: [-54, 10], cT: [-20, 14], bP: -0.2, bT: 0.1, tP: [48, -14], tT: [24, 6], banP: 'buong', banT: 'buong', dau: 0.3, bc: 'nhammat' }));
// -- quy hang
themThe('quyhang', () => ({ rig: 'S', nga: 0.24, hy: -52, quy: 1, cP: [-20, 6], cT: [18, 6], bP: -0.1, bT: 0.1, tP: [18, -56], tT: [-6, -50], banP: 'mo', banT: 'mo', dau: 0.34, bc: 'sohai' }));
// -- cuoi ngua (dung voi con vat 'ngua' dat duoi)
themThe('cuoingua', (t) => { const q = Math.sin(t * 5.6); return { rig: 'S', nga: 0.16, hy: -210 + q * 5, cP: [-30, -118], cT: [24, -118], bP: -0.8, bT: -0.8, tP: [40, -232], tT: [6, -226], banP: 'nam', banT: 'nam', bay: 1,
  vat: (g) => { g.save(); g.translate(40, -236); g.rotate(0.9); vat(g, 'dao', 0, 0, { dai: 200, s: 0.92 }); g.restore(); } }; });

// ======================= 3. THE DOI =======================
themDoi('daugiao', (t, o, q) => { const r = Math.sin(t * 3.4); q.dat(-150, 1, 150, -1);
  return { A: { p: { rig: 'S', nga: 0.34, hy: -84, cP: [-48, -10], cT: [38, -10], bP: -0.4, bT: 0.44, tP: q.sA([46 + r * 12, -108]), tT: q.sA([-8, -98]), banP: 'nam', banT: 'nam', gP: 1, vat: (g) => { g.save(); g.translate(26 + r * 12, -106); g.rotate(1.5); vat(g, 'giaotran', 0, 0, { dai: 330 }); g.restore(); } }, m: { xoay: 0.34, bc: 'quyet_sat' } },
    B: { p: { rig: 'S', nga: 0.34, hy: -84, cP: [48, -10], cT: [-38, -10], bP: 0.4, bT: -0.44, tP: q.sB([-46 - r * 12, -108]), tT: q.sB([8, -98]), banP: 'nam', banT: 'nam', gP: 1, vat: (g) => { g.save(); g.translate(-26 - r * 12, -106); g.rotate(-1.5); vat(g, 'giaotran', 0, 0, { dai: 330 }); g.restore(); } }, m: { xoay: -0.34, bc: 'canrang' } },
    giua: ((g) => { if (Math.abs(r) < 0.8) return; sc(g, (g) => { g.globalAlpha = (Math.abs(r) - 0.8) * 4; g.fillStyle = rg(g, 0, -110, 46, [0, '#fff6d8'], [1, '#ffb85a00']); g.fillRect(-60, -170, 120, 120); }); }) }; });
themDoi('chemkhien', (t, o, q) => { const k = (Math.sin(t * 3) + 1) / 2; q.dat(-116, 1, 116, -1);
  return { A: { p: { rig: 'S', nga: 0.26, hy: -86, cP: [-40, -10], cT: [34, -10], bP: -0.34, bT: 0.4, tP: q.sA([40, -132 + k * 40]), tT: q.sA([-12, -96]), banP: 'nam', banT: 'nam', vat: (g) => { g.save(); g.translate(42, -130 + k * 40); g.rotate(lerp(-1.4, 0.7, em(k))); vat(g, 'dao', 0, 0, { dai: 205 }); g.restore(); } }, m: { xoay: 0.3, bc: 'quyet_sat' } },
    B: { p: { rig: 'S', nga: -0.14, hy: -80, cP: [34, -10], cT: [-28, -10], bP: 0.26, bT: -0.3, tP: q.sB([-30, -98]), tT: q.sB([-8, -84]), banP: 'nam', banT: 'nam', quy: 0.3, vat: (g) => { g.save(); g.translate(-46, -18); vat(g, 'khientran', 0, 0, { w: 96, h: 134 }); g.restore(); } }, m: { xoay: -0.2, bc: 'canrang' } },
    giua: ((g) => { if (k < 0.82) return; sc(g, (g) => { g.globalAlpha = (k - 0.82) * 5; g.fillStyle = rg(g, -24, -92, 54, [0, '#ffffff'], [1, '#ffcf7a00']); g.fillRect(-90, -150, 140, 120); }); }) }; });
themDoi('vatnhau', (t, o, q) => { const r = Math.sin(t * 1.9) * 0.5; q.dat(-54, 1, 54, -1);
  return { A: { p: { rig: 'S', nga: 0.5 + r * 0.1, hy: -82, cP: [-40, -10], cT: [24, -10], bP: -0.4, bT: 0.3, tP: q.sA([46, -104]), tT: q.sA([40, -84]), banP: 'nam', banT: 'nam', khom: 0.14 }, m: { xoay: 0.5, bc: 'canrang' } },
    B: { p: { rig: 'S', nga: 0.5 - r * 0.1, hy: -82, cP: [40, -10], cT: [-24, -10], bP: 0.4, bT: -0.3, tP: q.sB([-46, -104]), tT: q.sB([-40, -84]), banP: 'nam', banT: 'nam', khom: 0.14 }, m: { xoay: -0.5, bc: 'canrang' } } }; });
themDoi('hatnga', (t, o, q) => { const k = clamp((Math.sin(t * 1.6) + 1) / 2 * 1.4); q.dat(-120, 1, 120 - k * 30, -1);
  return { A: { p: { rig: 'S', nga: 0.36, hy: -86, cP: [-44, -10], cT: [36, -10], bP: -0.4, bT: 0.44, tP: q.sA([40 + k * 24, -104]), tT: q.sA([-10, -94]), banP: 'che', banT: 'nam', gP: 1, vat: (g) => { g.save(); g.translate(50, -18); vat(g, 'khientran', 0, 0, { w: 92, h: 126 }); g.restore(); } }, m: { xoay: 0.34, bc: 'quyet_sat' } },
    B: { p: { rig: 'S', nga: -0.3 - k * 0.9, hy: -78 + k * 34, cP: [38, -8 - k * 10], cT: [-26, -10], bP: 0.3, bT: -0.2, tP: q.sB([-40, -96 + k * 30]), tT: q.sB([20, -70 + k * 30]), banP: 'buong', banT: 'mo', dau: -0.4 }, m: { xoay: -0.4, bc: 'dau' } } }; });
themDoi('dambi', (t, o, q) => { q.dat(-96, 1, 96, -1);
  return { A: { p: { rig: 'S', nga: 0.4, hy: -84, cP: [-46, -10], cT: [38, -10], bP: -0.42, bT: 0.46, tP: q.sA([62, -100]), tT: q.sA([-6, -96]), banP: 'nam', banT: 'nam', gP: 1, vat: (g) => { g.save(); g.translate(34, -98); g.rotate(1.57); vat(g, 'giaotran', 0, 0, { dai: 330 }); g.restore(); } }, m: { xoay: 0.36, bc: 'lanhlung' } },
    B: { p: { rig: 'S', nga: -0.44, hy: -74, cP: [34, -8], cT: [-22, -12], bP: 0.3, bT: -0.2, tP: q.sB([-28, -118]), tT: q.sB([30, -92]), banP: 'mo', banT: 'buong', dau: -0.42 }, m: { xoay: -0.3, bc: 'dau' } },
    giua: ((g) => { g.save(); g.globalAlpha = 0.9; g.fillStyle = '#8c1f1c'; for (let i = 0; i < 5; i++) g.fill(ell(70 + i * 9, -96 + i * 6, 4 - i * 0.4, 2.6)); g.restore(); }) }; });

// ======================= 4. HIEU UNG TRAN =======================
// mua ten: loat ten bay vong cung qua khung
export function muaTen(g, o = {}) { const t = o.t || 0, n = o.n || 26, r = rng(o.seed || 11), s = o.huong ?? 1, X = o.x ?? 0, Y = o.y ?? 0, L = o.xa || 1500, H0 = o.cao || 420, v = o.toc || 0.5;
  for (let i = 0; i < n; i++) { const k = ((t * v + r()) % 1), x = X + s * (k * L - L * 0.1), y = Y - Math.sin(k * Math.PI) * H0 * (0.6 + r() * 0.7) - r() * 60;
    const a = Math.atan2(-Math.cos(k * Math.PI) * H0 * 3.1, s * L); g.save(); g.translate(x, y); g.rotate(a); g.globalAlpha = clamp(Math.sin(k * Math.PI) * 2.4);
    net(g, [[-26, 0], [16, 0]], 2.6, '#6a5a44'); kh(g, curve([[16, 0, 1], [24, -3], [32, 0, 1], [24, 3]]), '#cfd6dc', null, 1.4); net(g, [[-26, 0], [-20, -4]], 1.8, '#e8e2d0'); net(g, [[-26, 0], [-20, 4]], 1.8, '#e8e2d0'); g.restore(); } }
// ten cam xuong dat / khien
export function tenCam(g, o = {}) { const n = o.n || 9, r = rng(o.seed || 5), w = o.w || 500;
  for (let i = 0; i < n; i++) { const x = (r() - 0.5) * w, a = -0.7 - r() * 0.6; g.save(); g.translate(x, o.y || 0); g.rotate(a); net(g, [[0, 0], [60 + r() * 26, 0]], 3, '#6a5a44'); net(g, [[58, 0], [66, -5]], 2, '#e8e2d0'); net(g, [[58, 0], [66, 5]], 2, '#e8e2d0'); g.restore(); } }
// bui tran: man bui cuon duoi chan
export function buiTran(g, o = {}) { const t = o.t || 0, r = rng(o.seed || 7), n = o.n || 14, w = o.w || 1500, c = o.mau || '#c7b393';
  g.save(); g.globalAlpha = (o.a ?? 0.5); for (let i = 0; i < n; i++) { const u = (t * (0.05 + r() * 0.06) + r()) % 1, x = (r() - 0.5) * w + Math.sin(t * 0.5 + i) * 30, y = (o.y || 0) - u * (o.cao || 150), R0 = (40 + r() * 90) * (0.5 + u);
    g.fillStyle = c; g.globalAlpha = (o.a ?? 0.5) * Math.sin(u * Math.PI) * 0.6; g.beginPath(); g.ellipse(x, y, R0, R0 * 0.6, 0, 0, TAU); g.fill(); } g.restore(); }
// rung giao: hang giao nhap nho phia sau (bong)
export function rungGiao(g, o = {}) { const t = o.t || 0, n = o.n || 22, w = o.w || 1600, c = o.mau || '#4a3f36', r = rng(o.seed || 9);
  g.save(); g.globalAlpha = o.a ?? 0.85; for (let i = 0; i < n; i++) { const x = -w / 2 + i * w / (n - 1) + (r() - 0.5) * 26, h = (o.cao || 230) * (0.8 + r() * 0.4), a = Math.sin(t * 1.3 + i * 0.7) * 0.05 + (r() - 0.5) * 0.12;
    g.save(); g.translate(x, o.y || 0); g.rotate(a); net(g, [[0, 0], [0, -h]], 4, c); kh(g, curve([[0, -h - 26, 1], [6, -h - 8], [0, -h + 2, 1], [-6, -h - 8]]), mix(c, '#cfd6dc', 0.5), null, 1.8); g.restore(); } g.restore(); }
// hang khien: tuong khien ap sat
export function tuongKhien(g, o = {}) { const n = o.n || 9, w = o.w || 1200, c = o.mau || '#7a4430', t = o.t || 0;
  for (let i = 0; i < n; i++) { const x = -w / 2 + i * w / (n - 1), y = (o.y || 0) + Math.sin(t * 1.6 + i) * 2;
    g.save(); g.translate(x, y); vat(g, 'khientran', 0, 0, { w: w / n * 1.08, h: (o.cao || 130), mau: i % 2 ? c : mix(c, '#000', 0.12) }); g.restore(); } }
// hang co bay
export function coBay(g, o = {}) { const n = o.n || 5, w = o.w || 1200, t = o.t || 0;
  for (let i = 0; i < n; i++) { const x = -w / 2 + i * w / (n - 1); g.save(); g.translate(x, o.y || 0); vat(g, 'cotran', 0, 0, { cao: (o.cao || 320) * (0.92 + (i % 2) * 0.12), w: 84, t: t + i * 0.4, mau: o.mau, chu: o.chu }); g.restore(); } }
// bong xung tran: hang bong den chay toi
export function bongXungTran(g, o = {}) { const n = o.n || 12, w = o.w || 1500, t = o.t || 0, r = rng(o.seed || 13), c = o.mau || '#3a3330', s = o.huong ?? 1;
  g.save(); g.globalAlpha = o.a ?? 0.9; for (let i = 0; i < n; i++) { const ph = r() * 9, x = -w / 2 + ((i / n * w + t * (o.toc || 70)) % w) * 1, y = (o.y || 0) - Math.abs(Math.sin(t * 6 + ph)) * 7, sc0 = (o.s2 || 1) * (0.86 + r() * 0.3);
    g.save(); g.translate(s * (x), y); g.scale(s * sc0, sc0); nguoiXa(g, i * 3 + 2, { mau: c, dau: 0 }); muTru(g, -190, mix(c, '#cfd6dc', 0.22));
    g.save(); g.translate(26, -150); g.rotate(1.2); net(g, [[0, 0], [150, 0]], 4, c); g.restore(); g.restore(); } g.restore(); }
// khoi lua chien truong
export function khoiLua(g, o = {}) { const t = o.t || 0, r = rng(o.seed || 17), X = o.x || 0, Y = o.y || 0;
  for (let i = 0; i < (o.n || 10); i++) { const u = (t * 0.12 + r()) % 1, y = Y - u * (o.cao || 300), x = X + Math.sin(t * 0.4 + i) * 40 * u, R0 = (26 + r() * 46) * (0.5 + u * 1.3);
    g.save(); g.globalAlpha = 0.5 * (1 - u); g.fillStyle = o.mau || '#4a4038'; g.beginPath(); g.ellipse(x, y, R0, R0 * 0.78, 0, 0, TAU); g.fill(); g.restore(); }
  if (o.lua !== 0) sc(g, (g) => { for (let i = 0; i < 6; i++) { const q = Math.sin(t * 6 + i * 1.3); g.globalAlpha = 0.5 + q * 0.3; g.fillStyle = rg(g, X, Y - 20, 70, [0, '#ffd27a'], [0.5, '#e0661ebb'], [1, '#e0661e00']); g.fillRect(X - 80, Y - 110, 160, 130); } }); }
// va cham binh khi: tia loe
export function toeLua(g, o = {}) { const t = o.t || 0, k = (Math.sin(t * (o.nhanh || 5)) + 1) / 2; if (k < 0.7) return; const a = (k - 0.7) * 3.4, X = o.x || 0, Y = o.y || -100;
  sc(g, (g) => { g.globalAlpha = a; g.fillStyle = rg(g, X, Y, o.r || 60, [0, '#fffce8'], [0.4, '#ffd27acc'], [1, '#ffb85a00']); g.fillRect(X - 90, Y - 90, 180, 180);
    const r = rng(o.seed || 3); for (let i = 0; i < 9; i++) { const ang = r() * TAU, d = (0.3 + r() * 0.9) * (o.r || 60); net(g, [[X, Y], [X + Math.cos(ang) * d, Y + Math.sin(ang) * d]], 2.4, '#ffe9a8', a * 0.9); } }); }
// mau van: vet mau bay
export function mauVan(g, o = {}) { const r = rng(o.seed || 23), X = o.x || 0, Y = o.y || -90, k = clamp(o.k ?? 1);
  g.save(); g.globalAlpha = 0.85 * k; g.fillStyle = o.mau || '#8c1f1c'; for (let i = 0; i < (o.n || 8); i++) { const a = -0.3 + r() * 1.2, d = (0.2 + r()) * (o.xa || 80) * k; g.fill(ell(X + Math.cos(a) * d, Y + Math.sin(a) * d, 4.6 - i * 0.3, 2.6)); } g.restore(); }

// ======================= 5. KHOI DAM DONG =======================
// doiquan: mot khoi quan — nhieu hang, hang xa nho dan, co bong va rung giao
T('doiquan', (g, o = {}) => { const t = o.t || 0, hang = o.hang || 3, moi = o.moi || 7, w = o.w || 900, c = o.mau || '#4a4038', s = o.huong ?? 1, r = rng(o.seed || 4), di = o.di ?? 0;
  if (o.giao !== 0) rungGiao(g, { t, n: moi + 6, w: w * 1.08, y: -16, cao: (o.cao || 240) * 1.55, mau: toi(c, 0.22), a: 0.8, seed: (o.seed || 4) + 1 });
  for (let h = hang - 1; h >= 0; h--) { const sc0 = 0.74 + h * 0.13, y = -h * 16;
    for (let i = 0; i < moi; i++) { const ph = r() * 9, x = -w / 2 + (i + (h % 2 ? 0.5 : 0)) * w / moi + (r() - 0.5) * 18 + (di ? Math.sin(t * 2 + ph) * 6 : 0);
      g.save(); g.translate(x, y - (di ? Math.abs(Math.sin(t * 5.4 + ph)) * 6 : 0)); g.scale(s * sc0, sc0);
      const cc = h ? mix(c, '#8a8f94', 0.14 * h) : c; nguoiXa(g, i * 5 + h * 11 + (o.seed || 4), { mau: cc, dau: 0 });
      muTru(g, -190, o.muC || mix(cc, '#cfd6dc', 0.3)); g.restore(); } }
  if (o.co) coBay(g, { n: o.co, w: w * 0.9, y: -4, t, cao: 300, mau: o.coC, chu: o.chu }); });
// hangkhien: tuong khien + linh sau khien
T('hangkhien', (g, o = {}) => { const t = o.t || 0, n = o.n || 8, w = o.w || 1000, c = o.mau || '#4a4038';
  for (let i = 0; i < n; i++) { g.save(); g.translate(-w / 2 + (i + 0.5) * w / n, -6); g.scale(0.82, 0.82); nguoiXa(g, i * 7 + 3, { mau: c, dau: 0 }); muTru(g, -190, o.muC || '#9aa3aa'); g.restore(); }
  tuongKhien(g, { n, w, t, y: 0, cao: 140, mau: o.khienC || '#7a4430' }); });
// xungtran: hai hang bong lao vao nhau + bui
T('xungtran', (g, o = {}) => { const t = o.t || 0, w = o.w || 1500;
  bongXungTran(g, { t, n: o.n || 10, w, y: -4, huong: 1, mau: o.mauA || '#3f3a34', toc: o.toc || 60, seed: 3 });
  bongXungTran(g, { t: t + 1.7, n: o.n || 10, w, y: -2, huong: -1, mau: o.mauB || '#2f3440', toc: o.toc || 60, seed: 8 });
  buiTran(g, { t, w: w * 0.9, y: 6, cao: 170, a: 0.45, n: 16, seed: 2 }); });
// tran: goi hieu ung tran theo ten
T('tran', (g, o = {}) => { const f = { muaten: muaTen, tencam: tenCam, bui: buiTran, runggiao: rungGiao, tuongkhien: tuongKhien, cobay: coBay, bongxung: bongXungTran, khoilua: khoiLua, toelua: toeLua, mauvan: mauVan }[o.loai || 'muaten'];
  if (f) f(g, { ...o, x: 0, y: o.cao ?? 0 }); });

// ======================= 6. VOI CHIEN, KY BINH, TUONG (theo tranh Hai Ba Trung) =======================
// -- banh voi: ghe go son do - vang co lan can va diem tua
T('banhvoi', (g, o = {}) => { const w = o.w || 150, h = o.h || 80, c = o.mau || '#b5322c';
  kh(g, R(-w / 2, -h, w, h, 6), c, (g) => { g.fillStyle = DONG; g.fillRect(-w / 2 + 6, -h + 8, w - 12, 7); g.fillRect(-w / 2 + 6, -16, w - 12, 7);
    for (let i = 0; i < 5; i++) kh(g, ell(-w / 2 + 18 + i * (w - 36) / 4, -h / 2, 9, 11), '#e8c868', (g) => kh(g, ell(-w / 2 + 18 + i * (w - 36) / 4, -h / 2, 3.6), c, null, 1.2), 2) }, 3.4);
  for (const s of [-1, 1]) { net(g, [[s * w / 2, -h], [s * w / 2, -h - 44]], 7, DONG); kh(g, ell(s * w / 2, -h - 48, 7, 8), '#e8c868', null, 2.2); }
  net(g, [[-w / 2, -h - 36], [w / 2, -h - 36]], 5, DONG);
  for (let i = 0; i < 7; i++) { const x = -w / 2 + 10 + i * (w - 20) / 6; net(g, [[x, 0], [x, 16]], 3.4, '#e8c868'); kh(g, ell(x, 19, 4), c, null, 1.4); } });
// -- voi chien: voi + bành + chăn phủ thêu + ngù tai + bành trán
themConVat('voichien', (g, o = {}) => { const t = o.t || 0, c1 = o.mau1 || '#b5322c', c2 = o.mau2 || '#2f8a6a';
  conVat(g, 'voi', 0, 0, { ...o, s: 1, lat: 0 });
  const nh = o.di ? Math.sin(((o.pha ?? t) / 2) % 1 * TAU * 2) * 2.6 : Math.sin(t * 1.7) * 0.8;
  g.save(); g.translate(0, nh);
  // chan phu lung va suon
  kh(g, curve([[-132, -318, 1], [-10, -330], [86, -312, 1], [84, -206], [40, -182, 1], [-96, -188], [-134, -214, 1]]), c1, (g) => {
    g.fillStyle = DONG; g.fillRect(-140, -232, 240, 10); g.fillRect(-140, -320, 240, 9);
    g.save(); g.beginPath(); g.rect(-140, -316, 240, 86); g.clip(); g.fillStyle = c2;
    for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(-116 + i * 38, -272, 15, 19, 0, 0, TAU); g.fill(); }
    g.fillStyle = '#e8c868'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(-116 + i * 38, -272, 6.5, 8, 0, 0, TAU); g.fill(); } g.restore(); }, 3.6);
  for (let i = 0; i < 8; i++) { const x = -128 + i * 30, L = 16 + (i % 2) * 7; net(g, [[x, -186], [x + Math.sin(t * 2 + i) * 3, -186 + L]], 4, '#e8c868'); }
  // banh tren lung
  g.save(); g.translate(-28, -318); vat(g, 'banhvoi', 0, 0, { w: 160, h: 84, mau: c1 }); g.restore();
  // khan tran + nhac tai
  kh(g, curve([[74, -330, 1], [122, -334], [140, -306, 1], [132, -276], [96, -268, 1], [72, -290]]), c1, (g) => { kh(g, ell(106, -300, 15, 17), '#e8c868', (g) => kh(g, ell(106, -300, 6), c1, null, 1.4), 2.4); }, 3);
  net(g, [[106, -268], [106, -248]], 3.4, '#e8c868'); kh(g, curve([[106, -246, 1], [114, -236], [106, -224, 1], [98, -236]]), DO, null, 2);
  g.restore(); });
// -- ngua chien: ngua + yen + chan phu + day cuong
themConVat('nguachien', (g, o = {}) => { const t = o.t || 0, c1 = o.mau1 || '#2f4f7a';
  conVat(g, 'ngua', 0, 0, { ...o, s: 1, lat: 0 });
  const nh = Math.sin(t * 1.7) * 0.8; g.save(); g.translate(0, nh);
  kh(g, curve([[-56, -256, 1], [0, -262], [42, -252, 1], [40, -196, 1], [-6, -186], [-58, -194, 1]]), c1, (g) => { g.fillStyle = DONG; g.fillRect(-62, -206, 110, 7); g.fillRect(-62, -258, 110, 6); }, 3);
  kh(g, curve([[-30, -262, 1], [-22, -288], [0, -294, 1], [22, -288], [30, -262, 1], [16, -254], [-16, -254]]), '#6b4528', (g) => { net(g, [[-26, -268], [26, -268]], 3.4, '#4a3524', 0.7); kh(g, ell(0, -288, 7, 6), DONG, null, 1.8); }, 3.2);
  for (const s of [-1, 1]) { net(g, [[s * 26, -258], [s * 32, -224]], 5, '#4a3524'); kh(g, R(s * 32 - 9, -226, 18, 11, 3), DONG, null, 2.2); }
  net(g, [[-24, -262], [-30, -248]], 4, '#4a3524'); net(g, [[26, -262], [32, -248]], 4, '#4a3524');
  net(g, [[40, -258], [86, -240], [104, -224]], 3.4, '#4a3524'); kh(g, ell(96, -232, 5), DONG, null, 1.6);
  for (let i = 0; i < 4; i++) net(g, [[-58 + i * 34, -188], [-58 + i * 34 + Math.sin(t * 2 + i) * 2, -172]], 3.4, '#e8c868');
  g.restore(); });
// -- co duoi nheo tam giac (cam tay / cam tren giao)
T('cotamgiac', (g, o = {}) => { const h = o.cao || 260, w = o.w || 110, t = o.t || 0, c = o.mau || DO, c2 = o.mau2 || '#e8c868';
  net(g, [[0, 0], [0, -h]], 6, GO); kh(g, curve([[0, -h - 44, 1], [7, -h - 16], [5, -h + 2, 1], [-5, -h + 2, 1], [-7, -h - 16]]), THEP, null, 2.4);
  const y0 = -h + 16, hc = o.caoCo || 96, n = 6, P = [];
  for (let i = 0; i <= n; i++) { const u = i / n; P.push([4 + u * w, y0 + Math.sin(t * 2.6 + u * 4) * 9 * u]); }           // mep tren
  P.push([4 + w - 26, y0 + hc * 0.5 + Math.sin(t * 2.6 + 4.6) * 9]);                                                        // khuyet duoi nheo
  for (let i = n; i >= 0; i--) { const u = i / n; P.push([4 + u * w, y0 + hc * (1 - u * 0.18) + Math.sin(t * 2.6 + u * 4 + 0.7) * 9 * u]); }  // mep duoi
  kh(g, curve(P), c, (g) => { net(g, [[10, y0 + 14], [w - 16, y0 + 20]], 5, c2, 0.85); net(g, [[10, y0 + hc - 14], [w - 22, y0 + hc - 16]], 5, c2, 0.7);
    kh(g, ell(w * 0.42, y0 + hc * 0.5, 13, 15), c2, (g) => kh(g, ell(w * 0.42, y0 + hc * 0.5, 5.4), c, null, 1.4), 2.2); }, 3); });
// -- mu tuong vang (kieu khan vanh dat vang trong tranh)
themMu('mutuong', { truoc(g, v) { const c = v.muC || '#e2b63c';
  kh(g, curve([[-44, -46, 1], [-50, -78], [-30, -100], [0, -106, 1], [30, -100], [50, -78], [44, -46, 1]]), c, (g) => {
    net(g, [[-46, -62], [46, -62]], 4, toi(c, 0.28), 0.8); net(g, [[-42, -80], [42, -80]], 3.4, toi(c, 0.28), 0.6);
    kh(g, curve([[0, -104, 1], [14, -88], [0, -74, 1], [-14, -88]]), '#b5322c', (g) => kh(g, ell(0, -89, 4.6), '#f2e6c6', null, 1.2), 2.2); }, 3.6);
  kh(g, R(-48, -50, 96, 13, 4), toi(c, 0.16), null, 2.8);
  for (const s of [-1, 1]) { net(g, [[s * 46, -44], [s * 56, -10]], 4.4, '#b5322c'); } } });
themMu('mutru', { truoc(g, v) { const c = v.muC || '#9aa3aa';
  kh(g, curve([[-42, -46, 1], [-40, -78], [0, -104, 1], [40, -78], [42, -46, 1]]), c, (g) => { net(g, [[0, -100], [0, -50]], 3, toi(c, 0.35), 0.6); }, 3.4);
  kh(g, R(-46, -50, 92, 12, 3), toi(c, 0.22), null, 2.8); net(g, [[0, -104], [0, -124]], 4.4, '#b5322c'); kh(g, ell(0, -128, 5.4), '#e2b63c', null, 1.8);
  for (const s of [-1, 1]) kh(g, curve([[s * 44, -46, 1], [s * 54, -22], [s * 48, 4, 1], [s * 34, -6]]), toi(c, 0.1), null, 2.4); } });
// -- ao choang sau lung
themPhu('choang', (g, v, bo, c, o) => { if (!c.lung) return; const w = beRong(v, 30) + 16, t = o.t || 0;
  kh(g, curve([[-w, -8, 1], [0, -16], [w, -8, 1], [w + 18 + Math.sin(t * 1.4) * 6, 92], [0, 118], [-w - 18 - Math.sin(t * 1.4 + 1) * 6, 92]]), o.mau || '#c23a2c', (g) => { net(g, [[-w, 10], [w, 10]], 4, mix(o.mau || '#c23a2c', '#000', 0.25), 0.5); }, 3.4); });

// -- tu the cuoi voi / cuoi ngua (nguoi dat tren con vat, dung voi y)
themThe('cuoivoi', (t) => { const q = Math.sin(t * 1.5); return { rig: 'S', nga: 0.06, hy: -86 - q * 2, cP: [-26, -4], cT: [20, -4], bP: -0.9, bT: -0.85, tP: [34, -176 - q * 5], tT: [-28, -92], banP: 'nam', banT: 'nam', quy: 0.9, dau: -0.14,
  vat: (g) => { g.save(); g.translate(36, -178 - q * 5); g.rotate(-0.2); vat(g, 'kiem', 0, 0, { dai: 240, s: 1 }); g.restore(); } }; });
themThe('cuoivoico', (t) => ({ rig: 'S', nga: 0.04, hy: -86 + Math.sin(t * 1.3) * 2, cP: [-24, -4], cT: [20, -4], bP: -0.9, bT: -0.85, tP: [32, -120], tT: [16, -70], banP: 'nam', banT: 'nam', quy: 0.9,
  vat: (g) => { g.save(); g.translate(34, 30); g.rotate(0.1); vat(g, 'cotamgiac', 0, 0, { cao: 330, w: 120, t: 0 }); g.restore(); } }));
themThe('cuoinguagiao', (t) => { const q = Math.sin(t * 5.4); return { rig: 'S', nga: 0.2, hy: -208 + q * 5, cP: [-32, -116], cT: [22, -116], bP: -0.78, bT: -0.78, tP: [44, -226], tT: [8, -222], banP: 'nam', banT: 'nam', bay: 1,
  vat: (g) => { g.save(); g.translate(26, -224); g.rotate(1.42); vat(g, 'giaotran', 0, 0, { dai: 330 }); g.restore(); } }; });

// -- vai moi
themVai('nutuong', { nhom: 'nuockhac', nhan: 'Nữ tướng', nuoc: 'Việt, thời Trưng – Triệu', nu: 1, tuoi: 30, da: 1, mat: 'nhon', kmat: 'cup', kmay: 'thang', mui: 'nho', kmieng: 'day', tuthe: 'cuoivoi',
  toc: { sau: 'buito', truoc: 'regiua' },
  bo: {
    tran: { ao: { k: 'giao', tay: 'thung', mau: '#c9a03a', lot: '#f2e6c6', van: 'may', vanC: '#8a6a2a' }, duoi: { k: 'vay', mau: '#2f6a8a' }, chan: { k: 'hai', mau: '#4a3524' },
      phu: [{ k: 'giap', mau: '#c9a03a' }, { k: 'choang', mau: '#c23a2c' }], dau: { mu: 'mutuong', muC: '#e2b63c' } },
    le: { ao: { k: 'giao', tay: 'thung', mau: '#8a3f9a', lot: '#f2e6c6', van: 'hoa', vanC: '#d8a8e0' }, duoi: { k: 'vay', mau: '#2f8a6a' }, chan: { k: 'hai', mau: '#4a3524' },
      phu: [{ k: 'giap', mau: '#c9a03a' }, { k: 'choang', mau: '#e2b63c' }], dau: { mu: 'mutuong', muC: '#e2b63c' } },
    thuong: { ao: { k: 'giao', tay: 'hep', mau: '#2f6a8a', lot: '#f2e6c6' }, duoi: { k: 'vay', mau: '#3a4a5a' }, chan: { k: 'hai', mau: '#4a3524' }, phu: [{ k: 'that', mau: '#c23a2c' }] } } });
themVai('tuongquan', { nhom: 'nuockhac', nhan: 'Tướng quân', nuoc: 'Việt', tuoi: 44, da: 3, mat: 'hop', kmat: 'ti', kmay: 'kiem', mui: 'cao', kmieng: 'chumchim', rau: 'vuongria', dang: 'dam', tuthe: 'ghimgiao',
  toc: { sau: 'buigay', truoc: 'chainguoc' },
  bo: {
    tran: { ao: { k: 'giao', tay: 'hep', mau: '#4a4a52', lot: '#d8cfba' }, duoi: { k: 'quan', mau: '#2f3038' }, chan: { k: 'ung', mau: '#3a2c22' },
      phu: [{ k: 'giap', mau: '#8a8f94' }, { k: 'choang', mau: '#6a2a2a' }], dau: { mu: 'mutru', muC: '#9aa3aa' } },
    thuong: { ao: { k: 'giao', tay: 'thung', mau: '#5a6a4a', lot: '#e4dcc6' }, duoi: { k: 'quan', mau: '#3a4030' }, chan: { k: 'hai', mau: '#4a3524' }, phu: [{ k: 'that', mau: '#6b4a30' }] } } });
themVai('kybinh', { nhom: 'nuockhac', nhan: 'Kỵ binh', tuoi: 26, da: 2, mat: 'vuong', kmat: 'loi', kmay: 'xech', mui: 'hech', kmieng: 'rong', tuthe: 'cuoinguagiao',
  toc: { sau: 'buigay', truoc: 'gon' },
  bo: { tran: { ao: { k: 'giao', tay: 'hep', mau: '#7a5a3a', lot: '#d8cfba' }, duoi: { k: 'quan', mau: '#4a3a2a' }, chan: { k: 'ung', mau: '#3a2c22' }, phu: [{ k: 'giap', mau: '#8a8f94' }], dau: { mu: 'mutru' } },
    thuong: { ao: { k: 'giao', tay: 'hep', mau: '#6b5a44', lot: '#e4dcc6' }, duoi: { k: 'quan', mau: '#4a4034' }, chan: { k: 'hai', mau: '#4a3524' }, phu: [{ k: 'that', mau: '#5a4030' }] } } });
themVai('linhgiao', { nhom: 'nuockhac', nhan: 'Lính cầm giáo', tuoi: 22, da: 2, mat: 'det', kmat: 'to', kmay: 'cum', mui: 'hech', kmieng: 'day', tuthe: 'ghimgiao',
  toc: { sau: 'buigay', truoc: 'gon' },
  bo: { tran: { ao: { k: 'giao', tay: 'hep', mau: '#4f6a8a', lot: '#d8cfba' }, duoi: { k: 'quan', mau: '#3a4a5a' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#6b4a30' }], dau: { mu: 'mutru', muC: '#8a9298' } },
    thuong: { ao: { k: 'giao', tay: 'hep', mau: '#6b5a44', lot: '#e4dcc6' }, duoi: { k: 'quan', mau: '#4a4034' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#5a4030' }] } } });

// ======================= DIEU PHOI HIEU UNG TREN BO =======================
// Goi mot cho trong canh: vat(g,'tranBo',x,y,{loai:'ten'|'khoi'|'bui'|'giao'|'khien'|'co'|'bong'|'lua'|'toe'|'mau'})
themVat('tranBo', (g, o = {}) => { const t = o.t ?? (M.t || 0), k = o.loai || 'ten';
  if (k === 'ten') return muaTen(g, t, o);
  if (k === 'khoi') return khoiLua(g, t, o);
  if (k === 'bui') return buiTran(g, t, o);
  if (k === 'giao') return rungGiao(g, t, o);
  if (k === 'khien') return tuongKhien(g, t, o);
  if (k === 'co') return coBay(g, t, o);
  if (k === 'bong') return bongXungTran(g, t, o);
  if (k === 'lua') return toeLua(g, t, o);
  if (k === 'mau') return mauVan(g, t, o);
  return muaTen(g, t, o); });

// cac hieu ung dung truc tiep lam do vat trong canh
themVat('muaten', (g, o = {}) => muaTen(g, o.t ?? (M.t || 0), o));
themVat('khoilua', (g, o = {}) => khoiLua(g, o.t ?? (M.t || 0), o));
themVat('buitran', (g, o = {}) => buiTran(g, o.t ?? (M.t || 0), o));
themVat('rronggiao', (g, o = {}) => rungGiao(g, o.t ?? (M.t || 0), o));

// can vat cho hai mon hay dung
themVatGan('batsat', 'Bát ăn của lính', 'gom', (g, o, cu) => {
  g.save(); g.translate(-40, 250); g.rotate(-0.08); g.scale(6.2, 6.2); vat(g, 'batsat', 0, 0, { vo: cu > 0.6 ? 1 : 0 }); g.restore();
  g.save(); g.translate(330, 300); g.rotate(0.22); g.scale(4.1, 4.1); vat(g, 'batsat', 0, 0, { vo: 0 }); g.restore(); });
themVatGan('cosoaitran', 'Cờ soái chữ Trần', 'vai', (g, o, cu) => { g.save(); g.translate(0, 230); g.scale(1.5, 1.5); vat(g, 'cosoaitran', 0, 0, { cao: 300, w: 150, caoCo: 110, t: o.t || 0 }); g.restore(); });

// ======================= 20. LINH NHIN CHINH DIEN, CO MAT =======================
// nguoiXa ve nguoi quay lung nen khong co mat. Dung linhTruoc cho moi hang du gan
// de thay mat (tu z ~2600 tro vao). Hai phe khac han nhau:
//   tran   : non da tron cong, giap vay xanh reu / nau dat, giao thang, khien may tron, co 陳
//   nguyen : mu tru nhon cao co che gay, giap xanh thep / do sam, dao cong + cung, ria mep, co 元
export const PHE = {
  tran: { ao: ['#55614e', '#4b5a48', '#5d6450'], vien: '#3a4436', giap: '#6d6a52', mu: '#6b5a42',
    vienMu: '#4a3c2a', dai: '#8c6a3c', khan: '#9c3a2c', da: ['#e2ad80', '#d19a6c', '#b97e54'] },
  nguyen: { ao: ['#4f5f73', '#475468', '#58637a'], vien: '#2f3a49', giap: '#8a9298', mu: '#8a9298',
    vienMu: '#5a6269', dai: '#8c3a2c', khan: '#3f4a5c', da: ['#e8bd94', '#d7a97e', '#c08f62'] },
};

// mat don gian: mat, chan may, mui, mieng. Ve o goc (0,0) la giua mat.
const matLinh = (g, s, o = {}) => { const r = rng(o.seed || 1), da = o.da || '#d19a6c', R0 = 30;
  kh(g, ell(0, 0, R0, R0 * 1.08), da, (q) => { q.fillStyle = toi(da, 0.12); q.fill(ell(0, R0 * 0.5, R0 * 0.92, R0 * 0.5)); }, 3, INK);
  const lx = 11.5, ly = -2, mo2 = o.nham ? 1 : 0;
  for (const u of [-1, 1]) {
    if (mo2) { net(g, [[u * lx - 7, ly], [u * lx + 7, ly]], 3, INK, 0.9); }
    else { kh(g, ell(u * lx, ly, 6.4, 7.4), '#fdfaf4', null, 2.4, INK);
      kh(g, ell(u * lx + (o.liec || 0) * 2, ly + 0.6, 3.5, 4.2), '#241a18', null, 0); }
    // chan may: du / quyet
    const gn = o.gian ?? 0.5;
    net(g, [[u * lx - 9, ly - 13 + gn * 3 * u * 0], [u * lx + 9, ly - 16 - gn * 5]].map(([a, b]) => (u > 0 ? [a, b] : [a, b])), 3.6, toi(da, 0.72), 0.95);
  }
  net(g, [[0, -3], [0, 8]], 2.6, toi(da, 0.5), 0.75);                       // song mui
  if (o.het) net(g, [[-7, 17], [0, 21], [7, 17]], 3.2, '#7d3b32', 0.95);    // mieng ho: chu O / cong
  else net(g, [[-7, 18], [7, 18]], 3, '#7d3b32', 0.9);
  if (o.ria) { net(g, [[-11, 13], [-3, 15]], 3.4, '#3b2a22', 0.9); net(g, [[11, 13], [3, 15]], 3.4, '#3b2a22', 0.9); }
  if (o.rau) kh(g, curve([[-9, 20, 1], [-6, 34], [0, 40], [6, 34], [9, 20, 1]]), '#3b2a22', null, 2.4, INK);
};

// mu cua tung phe, ve quanh (0,0) la giua mat
const muPhe = (g, ben, P, s) => {
  if (ben === 'nguyen') {                                                   // mu tru nhon, co che gay hai ben
    kh(g, curve([[-30, -18, 1], [-30, -40], [0, -72, 1], [30, -40], [30, -18, 1]]), P.mu,
      (q) => { net(q, [[0, -66], [0, -20]], 2.6, toi(P.mu, 0.3), 0.7); net(q, [[-20, -34], [20, -34]], 2.4, toi(P.mu, 0.26), 0.6); }, 3, INK);
    kh(g, R(-33, -22, 66, 9, 3), toi(P.mu, 0.26), null, 2.4, INK);
    net(g, [[0, -72], [0, -92]], 3.6, '#a8352c');                           // chom do
    for (const u of [-1, 1]) kh(g, curve([[u * 30, -18, 1], [u * 38, 4], [u * 32, 24], [u * 22, 18, 1]]), toi(P.mu, 0.14), null, 2.6, INK);
  } else {                                                                  // non da tron, vanh thap, nut dong
    kh(g, curve([[-32, -14, 1], [-31, -36], [0, -54, 1], [31, -36], [32, -14, 1]]), P.mu,
      (q) => { net(q, [[-24, -30], [24, -30]], 2.6, toi(P.mu, 0.3), 0.7); }, 3, INK);
    kh(g, curve([[-38, -12, 1], [0, -22], [38, -12, 1], [0, -4]]), toi(P.mu, 0.2), null, 2.6, INK);
    kh(g, ell(0, -50, 5.5, 5.5), '#c9a24a', null, 2.2, INK);
  }
};

// linhTruoc: mot nguoi linh nhin thang, co mat. s = ti le (1 ~ cao 300).
// o: { ben, the, seed, t, da, nham, het, liec }
// the: 'dung' | 'giao' | 'khien' | 'cung' | 'dao' | 'ho' | 'chay' | 'nga'
export const linhTruoc = (g, s = 1, o = {}) => {
  const ben = o.ben === 'nguyen' ? 'nguyen' : 'tran', P = PHE[ben];
  const r = rng((o.seed || 1) * 7 + (ben === 'nguyen' ? 31 : 3)), t = o.t || 0;
  const ao = P.ao[Math.floor(r() * P.ao.length)], da = o.da || P.da[Math.floor(r() * P.da.length)];
  const the = o.the || 'dung', nhip = Math.sin(t * 2.2 + r() * 6) * 2.4;     // tho nhe
  g.save(); g.scale(s, s); g.translate(0, nhip * 0.3);
  const H = 300, vaiY = -H * 0.6, dauY = -H * 0.775;
  // chan
  for (const u of [-1, 1]) { const bc = the === 'chay' ? u * 34 : u * 20;
    kh(g, curve([[u * 7, vaiY + 118, 1], [u * 17, -62], [bc + u * 5, -10], [bc - u * 13, 2, 1], [u * 6, -62]]), toi(ao, 0.3), null, 3, INK);
    kh(g, curve([[bc + u * 7, -12, 1], [bc + u * 15, 2], [bc - u * 15, 4, 1], [bc - u * 14, -10, 1]]), '#3a2d24', null, 2.4, INK); }
  // than: giap vay hoac ao
  kh(g, curve([[-34, vaiY, 1], [-40, vaiY + 70], [-32, vaiY + 128, 1], [32, vaiY + 128, 1], [40, vaiY + 70], [34, vaiY, 1]]), ao, (q) => {
    q.fillStyle = toi(ao, 0.22); q.fill(R(-34, vaiY + 96, 68, 34, 2));
    for (let j = 0; j < 4; j++) net(q, [[-30, vaiY + 20 + j * 24], [30, vaiY + 20 + j * 24]], 3, P.giap, 0.55);   // hang vay giap
    net(q, [[0, vaiY + 4], [0, vaiY + 96]], 3.2, toi(ao, 0.44), 0.7);
    kh(q, R(-36, vaiY + 86, 72, 13, 3), P.dai, null, 2.4, INK);
  }, 3.2, INK);
  if (ben === 'tran') kh(g, curve([[-14, vaiY - 2, 1], [0, vaiY + 26], [14, vaiY - 2, 1]]), P.khan, null, 2.4, INK);  // khan co do
  // tay: ve tu vai den ban tay, roi vu khi cam o ban tay
  const tay = (u, hx, hy, c) => { const vx = u * 36, vy = vaiY + 14;
    const mx2 = (vx + hx) / 2 + u * 14, my2 = (vy + hy) / 2 + 6;
    kh(g, curve([[vx, vy + 11, 1], [mx2 + u * 5, my2 + 9], [hx + u * 7, hy + 9, 1], [hx - u * 7, hy - 9, 1],
      [mx2 - u * 5, my2 - 9], [vx, vy - 11, 1]]), c || toi(ao, 0.06), null, 2.8, INK);
    kh(g, ell(hx, hy, 8.5, 9), da, null, 2.4, INK); };                       // ban tay
  if (the === 'giao' || the === 'dung') {                                    // giao dung, ghi sat than
    const hx = 68, hy = vaiY + 36; g.save(); g.translate(hx, hy); g.rotate(-0.06);
    net(g, [[0, -224], [0, 128]], 7.5, '#6b4a30');
    kh(g, curve([[0, -286, 1], [11, -242], [9, -218, 1], [-9, -218, 1], [-11, -242]]), '#9aa3aa', (q) => net(q, [[0, -278], [0, -220]], 2.2, '#cdd4d9', 0.8), 2.8, INK);
    kh(g, R(-6, -214, 12, 15, 3), '#a8352c', null, 2.2, INK); g.restore(); tay(1, hx, hy);
  } else if (the === 'dao') {                                                // dao cong gio cao, lech ra ngoai dau
    const hx = 80, hy = vaiY + 4; g.save(); g.translate(hx, hy); g.rotate(-0.42);
    kh(g, curve([[0, 6, 1], [18, -56], [34, -128], [19, -139, 1], [5, -64], [-7, -2, 1]]), '#b7bfc5', (q) => net(q, [[4, -14], [20, -118]], 2.2, '#e4eaee', 0.7), 2.8, INK);
    kh(g, R(-9, 2, 20, 10, 3), '#c9a24a', null, 2.2, INK); net(g, [[0, 12], [0, 44]], 7, '#4a362a'); g.restore(); tay(1, hx, hy + 14);
  } else if (the === 'cung') {                                               // cung keo, hai tay
    const hx = 62, hy = vaiY + 26; g.save(); g.translate(hx, hy);
    kh(g, curve([[6, -104, 1], [34, -58], [34, 58], [6, 104, 1]]), null, null, 0);
    net(g, [[6, -104], [26, -72], [32, -20], [32, 20], [26, 72], [6, 104]], 6, '#6b4a30', 1);
    net(g, [[6, -104], [-16, 0], [6, 104]], 2.4, '#efe6cf', 0.95);
    net(g, [[-16, 0], [40, 0]], 4, '#d8cdb0', 0.95);
    kh(g, curve([[44, -7, 1], [52, 0], [44, 7, 1]]), '#9aa3aa', null, 2, INK); g.restore();
    tay(1, hx + 26, hy); tay(-1, hx - 40, hy - 2, toi(ao, 0.14));
  } else if (the === 'khien') {                                              // khien truoc nguc, khong che mat
    const hx = -46, hy = vaiY + 56;
    kh(g, ell(hx, hy, 50, 54), ben === 'tran' ? '#7a4a2a' : '#5d4a52', (q) => {
      kh(q, ell(hx, hy, 24, 26), toi(ben === 'tran' ? '#7a4a2a' : '#5d4a52', 0.22), null, 2.4, INK);
      kh(q, ell(hx, hy, 8, 8), '#c9a24a', null, 2, INK);
      for (let j = 0; j < 6; j++) { const an2 = j * TAU / 6; net(q, [[hx + Math.cos(an2) * 26, hy + Math.sin(an2) * 28], [hx + Math.cos(an2) * 46, hy + Math.sin(an2) * 50]], 2.4, toi(ben === 'tran' ? '#7a4a2a' : '#5d4a52', 0.34), 0.7); }
    }, 3.2, INK);
    const gx = 66, gy = vaiY + 42; g.save(); g.translate(gx, gy); g.rotate(0.1); net(g, [[0, -190], [0, 110]], 7, '#6b4a30');
    kh(g, curve([[0, -246, 1], [10, -206], [8, -184, 1], [-8, -184, 1], [-10, -206]]), '#9aa3aa', null, 2.6, INK); g.restore(); tay(1, gx, gy);
  } else if (the === 'ho' || the === 'chay') {                               // gio vu khi len troi
    const hx = 74, hy = vaiY - 40; g.save(); g.translate(hx, hy); g.rotate(0.22);
    net(g, [[0, -150], [0, 70]], 7, '#6b4a30');
    kh(g, curve([[0, -206, 1], [10, -166], [8, -144, 1], [-8, -144, 1], [-10, -166]]), '#9aa3aa', null, 2.6, INK); g.restore(); tay(1, hx, hy + 12);
    tay(-1, -64, vaiY + 26);
  } else { tay(1, 56, vaiY + 70); tay(-1, -56, vaiY + 70); }
  // co: dinh co an sau vao trong dau (dau ve sau se trum len) nen khong co duong cat ngang.
  // Chi ve hai canh co, khong vien kin.
  kh(g, curve([[-14, dauY + 14, 1], [-16, vaiY + 10], [16, vaiY + 10], [14, dauY + 14, 1]]), da, null, 0);
  net(g, [[-14, dauY + 22], [-16, vaiY + 8]], 2.8, INK, 1);
  net(g, [[14, dauY + 22], [16, vaiY + 8]], 2.8, INK, 1);
  g.save(); g.beginPath(); g.rect(-18, dauY + 20, 36, 60); g.clip();
  g.globalAlpha = 0.5; kh(g, ell(0, dauY + 18, 20, 16), toi(da, 0.4), null, 0); g.restore();  // bong ham hat xuong co
  // dau
  g.save(); g.translate(0, dauY);
  matLinh(g, 1, { seed: (o.seed || 1) + 2, da, nham: o.nham, het: o.het ?? (the === 'ho' || the === 'chay'), liec: o.liec, ria: ben === 'nguyen' && r() > 0.4, gian: the === 'ho' ? 1 : 0.4 });
  muPhe(g, ben, P, s); g.restore();
  g.restore();
};

// hang linh nhin thang: dung cho cac hang gan may (thay ro mat)
export const hangTruoc = (g, n, w, s, o = {}) => {
  for (let i = 0; i < n; i++) { const x = -w / 2 + i * (w / Math.max(1, n - 1));
    g.save(); g.translate(x, (i % 2) * 6);
    linhTruoc(g, s * (0.97 + (i % 3) * 0.02), { ...o, seed: (o.seed || 1) + i * 3, t: (o.t || 0) + i * 0.4,
      the: (o.the2 && i % 3 === 2) ? o.the2 : o.the });
    g.restore(); }
};

// vat de xem thu / dung truc tiep trong canh
T('hanglinhtruoc', (g, o = {}) => hangTruoc(g, o.n || 7, o.w || 900, o.s || 1, o));
T('linhtruoc', (g, o = {}) => linhTruoc(g, o.s || 1, o));
