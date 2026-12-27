// vietsu-le.js — khoi nghia Lam Son & nha Le so (1418–1527): Chi Lang, Dong Quan, Ho Guom, Lam Kinh.
// Quan Minh dung tao hinh Minh dung nien dai; quan Lam Son dung ao nau, non chop, giap da.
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
import { go, cot, tuongVua, tuongGach, tuongDa, vachGo, reu, coBui, sanGach, sanGo, sanDat, sanDaLat, sanCo, duongMon, matNuoc, songNuoc } from './chatlieu.js';
import { hop, mai, bacThem } from './nha.js';
import { cay, bui, hangCay, luyTre, tan, lua } from './cay.js';
import { nguoiXa } from './do5.js';
import { chuHan } from './do.js';
import { d, dd, cv, v, vd, goc4, CU, MOI, DEM, NGAY } from './dung.js';
import { datDap, daTang } from './vietsu-aulac.js';
import { muTru } from './quandoi.js';

const T = themVat, GO2 = '#6b4a30', THEP = '#c6ced4', SON = '#8a2f28', VANG = '#c9a03a', LUC = '#3f6a4a', NAU = '#6b5a44';

// ======================= 1. DO VAT =======================
T('guomthuanthien', (g, o = {}) => { const L = o.dai || 250, sang2 = o.sang ?? 0;   // guom Thuan Thien, chuoi vang, luoi thang
  net(g, [[0, 0], [0, -L]], 15, INK); net(g, [[0, 0], [0, -L]], 10, THEP); net(g, [[-2.6, -L + 14], [-2.6, -18]], 3, '#ffffff', 0.75);
  kh(g, curve([[0, -L - 18, 1], [5, -L + 2], [-5, -L + 2, 1]]), THEP, null, 2.4);
  kh(g, R(-32, -10, 64, 15, 5), VANG, (g) => { for (let i = -1; i < 2; i++) kh(g, ell(i * 19, -2.6, 4), SON, null, 1.4); }, 3);
  kh(g, R(-14, 5, 28, 76, 7), '#4a3a2c', (g) => { for (let i = 0; i < 4; i++) net(g, [[-14, 16 + i * 17], [14, 12 + i * 17]], 4, '#6a5340', 0.8); }, 3);
  kh(g, ell(0, 86, 12, 9), VANG, null, 2.4);
  if (sang2 > 0) { g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = sang2 * 0.7;
    g.fillStyle = lg(g, -40, -L, 40, 40, [0, '#dff0ff00'], [0.4, '#cfe8ffcc'], [1, '#cfe8ff00']); g.fillRect(-60, -L - 40, 120, L + 80); g.restore(); } });
T('anbac', (g, o = {}) => { const w = o.w || 86; kh(g, R(-w / 2, -w * 0.5, w, w * 0.5, 4), '#8d969c', (g) => { kh(g, R(-w * 0.36, -w * 0.42, w * 0.72, w * 0.34, 2), '#6f7880', null, 2); }, 3.2);
  kh(g, curve([[-w * 0.2, -w * 0.5, 1], [-w * 0.16, -w * 0.78], [w * 0.16, -w * 0.78], [w * 0.2, -w * 0.5, 1]]), '#8d969c', null, 2.6); });
T('binhngocuon', (g, o = {}) => { const w = o.w || 170, h = o.h || 110;     // cuon Binh Ngo dai cao mo rong
  kh(g, R(-w / 2, -h, w, h, 3), '#efe6cc', (g) => { for (let i = 0; i < 8; i++) net(g, [[-w / 2 + 14 + i * (w - 30) / 7, -h + 12], [-w / 2 + 14 + i * (w - 30) / 7, -12]], 2.2, '#5a4030', 0.45); }, 3);
  for (const s of [-1, 1]) kh(g, ell(s * (w / 2 + 10), -h / 2, 11, h / 2 + 4), GO2, null, 2.8); });
T('bialamson', (g, o = {}) => { const h = o.cao || 230, w = o.w || 130;
  kh(g, curve([[-w / 2, 0, 1], [-w / 2, -h * 0.8], [0, -h, 1], [w / 2, -h * 0.8], [w / 2, 0, 1]]), '#9a948a', (g) => { daTang(g, w, h, '#9a948a', 3);
    g.globalAlpha = 0.8; chuHan(g, '藍山', 0, -h * 0.5, '#4a4438', Math.round(h * 0.2)); g.globalAlpha = 1; }, 3.6);
  kh(g, R(-w * 0.62, 0, w * 1.24, 20, 3), '#8a8478', null, 3); });
T('hoaphao', (g, o = {}) => { const L = o.dai || 150;                        // hoa phao (sung than co) tren gia go
  kh(g, curve([[-L / 2, -14, 1], [L * 0.4, -18], [L / 2, -10, 1], [L * 0.4, 10], [-L / 2, 14, 1]]), '#59595a', (g) => { net(g, [[-L * 0.3, -2], [L * 0.36, -4]], 3, '#8a8a8c', 0.6); }, 3.2);
  kh(g, ell(L / 2, 0, 7, 12), '#3a3a3c', null, 2.4);
  net(g, [[-L * 0.2, 12], [-L * 0.34, 54]], 9, GO2); net(g, [[L * 0.16, 12], [L * 0.3, 54]], 9, GO2); net(g, [[-L * 0.34, 54], [L * 0.3, 54]], 7, GO2); });
T('thuyennan', (g, o = {}) => { const L = o.dai || 220, t = o.t || 0; g.save(); g.translate(0, Math.sin(t * 1.1) * 2.6);
  kh(g, curve([[-L / 2, -24, 1], [-L * 0.42, -40], [0, -46, 1], [L * 0.42, -40], [L / 2, -24, 1], [L * 0.3, 16], [-L * 0.3, 16]]), '#9a8356', (g) => { for (let i = 0; i < 9; i++) net(g, [[-L * 0.44 + i * L * 0.1, -40], [-L * 0.4 + i * L * 0.1, 12]], 2.4, '#7a6540', 0.7); net(g, [[-L * 0.46, -12], [L * 0.46, -12]], 4, '#7a6540', 0.8); }, 3.4); g.restore(); });
T('conghia', (g, o = {}) => { const h = o.cao || 300, w = o.w || 130, t = o.t || 0;   // co nghia quan Lam Son: nen vang, chu
  net(g, [[0, 0], [0, -h]], 7, GO2); kh(g, curve([[0, -h - 36, 1], [8, -h - 12], [6, -h + 2, 1], [-6, -h + 2, 1], [-8, -h - 12]]), THEP, null, 2.2);
  const y0 = -h + 12, hc = o.caoCo || 130, P = [];
  for (let i = 0; i <= 6; i++) { const u = i / 6; P.push([5 + u * w, y0 + Math.sin(t * 2.2 + u * 3.2) * 9 * u]); }
  for (let i = 6; i >= 0; i--) { const u = i / 6; P.push([5 + u * w, y0 + hc + Math.sin(t * 2.2 + u * 3.2 + 0.7) * 9 * u]); }
  kh(g, curve(P), o.mau || '#d8b24a', (g) => { net(g, [[10, y0 + 10], [w - 8, y0 + 16]], 4, SON, 0.8); net(g, [[10, y0 + hc - 10], [w - 10, y0 + hc - 6]], 4, SON, 0.8);
    g.fillStyle = SON; g.font = `700 ${Math.round(hc * 0.42)}px serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.chu || '黎', 5 + w * 0.5, y0 + hc * 0.5); }, 3); });
T('comminh', (g, o = {}) => { const h = o.cao || 300, w = o.w || 120, t = o.t || 0;   // co quan Minh: nen lam, vien do
  net(g, [[0, 0], [0, -h]], 7, '#4a3a2a'); const y0 = -h + 12, hc = o.caoCo || 128, P = [];
  for (let i = 0; i <= 6; i++) { const u = i / 6; P.push([5 + u * w, y0 + Math.sin(t * 2 + u * 3) * 8 * u]); }
  for (let i = 6; i >= 0; i--) { const u = i / 6; P.push([5 + u * w, y0 + hc + Math.sin(t * 2 + u * 3 + 0.7) * 8 * u]); }
  kh(g, curve(P), '#2f4f7a', (g) => { net(g, [[8, y0 + 8], [w - 6, y0 + 12]], 5, SON, 0.85); net(g, [[8, y0 + hc - 8], [w - 8, y0 + hc - 4]], 5, SON, 0.85);
    g.fillStyle = '#e8dcb0'; g.font = `700 ${Math.round(hc * 0.4)}px serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.chu || '明', 5 + w * 0.5, y0 + hc * 0.5); }, 3); });
T('voiga', (g, o = {}) => { const w = o.w || 200; kh(g, R(-w / 2, -24, w, 24, 3), '#7a6a4e', null, 3);   // gia dat sung / vat can
  for (let i = 0; i < 4; i++) { const x = -w / 2 + 24 + i * (w - 48) / 3; net(g, [[x, -24], [x - 14, -74]], 7, '#6b5a3c'); net(g, [[x, -24], [x + 14, -74]], 7, '#6b5a3c'); } });
T('damoc', (g, o = {}) => { const r0 = o.r || 70; kh(g, curve([[-r0, 0, 1], [-r0 * 0.8, -r0 * 0.7], [0, -r0 * 0.95, 1], [r0 * 0.84, -r0 * 0.6], [r0, 0, 1]]), '#8a8a80', (g) => daTang(g, r0 * 2, r0, '#8a8a80', o.seed || 2), 3.6); });

// ======================= 2. CON VAT =======================
export const veRuaVang = (g, o = {}) => { const t = o.t || 0, c = o.mau || '#5f7a52';
  kh(g, curve([[-96, -6, 1], [-66, -82], [0, -100, 1], [66, -82], [96, -6, 1], [44, 10], [-44, 10]]), c, (g) => {
    for (let i = -2; i < 3; i++) kh(g, curve([[i * 34 - 15, -24, 1], [i * 34, -66], [i * 34 + 15, -24, 1], [i * 34, -14]]), mix(c, VANG, 0.4), null, 2.2);
    g.globalAlpha = 0.5; g.fillStyle = '#e8d88a'; g.fill(ell(0, -54, 70, 24)); g.globalAlpha = 1; }, 3.8);
  net(g, [[88, -22], [118 + Math.sin(t * 1.2) * 5, -46]], 16, INK); net(g, [[88, -22], [118 + Math.sin(t * 1.2) * 5, -46]], 12, '#7f9268');
  kh(g, ell(128 + Math.sin(t * 1.2) * 5, -52, 16, 13), '#7f9268', (g) => { g.fillStyle = INK; g.fill(ell(134, -56, 2.6)); }, 2.6);
  for (const x of [-58, 48]) kh(g, ell(x, 6, 16, 10), '#7f9268', null, 2.4); };
themConVat('ruavang', (g, o = {}) => veRuaVang(g, o));

// ======================= 3. MU, PHU =======================
themMu('muxungthien', { truoc(g, v) { const c = v.muC || '#2a2a30';    // mu xung thien cua vua Le so
  kh(g, curve([[-44, -46, 1], [-46, -86], [0, -104, 1], [46, -86], [44, -46, 1]]), c, (g) => { net(g, [[-44, -64], [44, -64]], 3.4, sang(c, 0.18), 0.7); }, 3.4);
  kh(g, R(-48, -50, 96, 13, 4), VANG, null, 2.8);
  for (const s of [-1, 1]) kh(g, curve([[s * 22, -102, 1], [s * 30, -140], [s * 16, -148, 1], [s * 10, -112]]), c, (g) => net(g, [[s * 20, -140], [s * 16, -112]], 2.4, VANG, 0.7), 2.8);
  kh(g, ell(0, -92, 11, 9), VANG, null, 2.2); } });
themMu('nonchoplam', { truoc(g, v) { const c = v.muC || '#b99a5c';      // non chop nghia quan
  kh(g, curve([[-56, -40, 1], [0, -106], [56, -40, 1]]), c, (g) => { for (let i = 1; i < 5; i++) net(g, [[-56 + i * 11, -40 - i * 2], [0, -106 + i * 13]], 2, toi(c, 0.26), 0.55); for (let i = 1; i < 5; i++) net(g, [[56 - i * 11, -40 - i * 2], [0, -106 + i * 13]], 2, toi(c, 0.26), 0.55); }, 3.4);
  kh(g, ell(0, -106, 7, 5), toi(c, 0.3), null, 2); net(g, [[-28, -24], [28, -24]], 3, '#8a3a2c', 0.8); } });
themMu('muquanminh', { truoc(g, v) { const c = v.muC || '#2a2a30';      // mu o sa quan Minh: canh chuon dai ngang
  kh(g, curve([[-40, -46, 1], [-42, -84], [0, -98, 1], [42, -84], [40, -46, 1]]), c, (g) => { net(g, [[-40, -66], [40, -66]], 3.2, sang(c, 0.2), 0.6); }, 3.4);
  kh(g, R(-44, -50, 88, 12, 3), toi(c, 0.2), null, 2.6);
  for (const s of [-1, 1]) kh(g, ell(s * 70, -70, 30, 9), c, (g) => net(g, [[s * 48, -70], [s * 92, -70]], 2.2, sang(c, 0.25), 0.7), 2.8); } });
themMu('mutruminh', { truoc(g, v) { const c = v.muC || '#b0a070';
  kh(g, curve([[-42, -46, 1], [-40, -84], [0, -106, 1], [40, -84], [42, -46, 1]]), c, (g) => { net(g, [[0, -104], [0, -50]], 3, toi(c, 0.32), 0.6); net(g, [[-40, -72], [40, -72]], 3, toi(c, 0.3), 0.6); }, 3.4);
  net(g, [[0, -106], [0, -128]], 5, SON); for (let i = 0; i < 5; i++) net(g, [[0, -128], [Math.sin(i * 1.3) * 18, -158 - i * 4]], 3.4, SON);
  kh(g, R(-46, -50, 92, 12, 3), VANG, null, 2.6);
  for (const s of [-1, 1]) kh(g, curve([[s * 40, -48, 1], [s * 58, -40], [s * 58, -6, 1], [s * 42, 2]]), toi(c, 0.1), null, 2.4); } });
themPhu('giapminh', (g, v, bo, c, o) => { if (c.lung) return; const w = beRong(v, 24) + 10, mau = o.mau || '#8d969c';  // giap phien kim loai kieu Minh
  kh(g, curve([[-w, -8, 1], [0, -16], [w, -8, 1], [w - 2, 90, 1], [0, 100], [-w + 2, 90, 1]]), mau, (g) => {
    for (let r = 0; r < 5; r++) for (let i = -3; i < 4; i++) kh(g, ell(i * (w / 3.4) + (r % 2 ? w / 6.8 : 0), 4 + r * 20, w / 8, 11), r % 2 ? sang(mau, 0.12) : toi(mau, 0.1), null, 1.5); }, 3.2);
  kh(g, ell(0, 36, w * 0.3, w * 0.3), VANG, (g) => kh(g, ell(0, 36, w * 0.12), SON, null, 1.6), 2.6); });
themPhu('giapda', (g, v, bo, c, o) => { if (c.lung) return; const w = beRong(v, 22) + 6, mau = o.mau || '#6b4a30';   // giap da nghia quan
  kh(g, curve([[-w, -4, 1], [0, -12], [w, -4, 1], [w - 4, 78, 1], [0, 88], [-w + 4, 78, 1]]), mau, (g) => {
    for (let r = 0; r < 3; r++) net(g, [[-w + 4, 12 + r * 24], [w - 4, 12 + r * 24]], 4, toi(mau, 0.3), 0.8);
    for (let i = -2; i < 3; i++) net(g, [[i * (w / 2.6), 0], [i * (w / 2.6), 82]], 3, toi(mau, 0.24), 0.6); }, 3.2); });

// ======================= 4. TU THE =======================
themThe('rutguom', (t) => { const k = clamp((Math.sin(t * 1.3) + 1) / 2 * 1.2); return { rig: 'S', nga: 0.1, hy: -90, cP: [-26, -10], cT: [22, -10], bP: -0.2 - k * 0.7, bT: 0.26, tP: [40 + k * 20, -112 - k * 64], tT: [-18, -92], banP: 'nam', banT: 'nam', bc: 'quyet',
  vat: (g) => { g.save(); g.translate(44 + k * 20, -112 - k * 64); g.rotate(lerp(1.2, -0.5, em(k))); vat(g, 'guomthuanthien', 0, 0, { dai: 230, sang: k * 0.8 }); g.restore(); } }; });
themThe('giuongguom', (t) => ({ rig: 'S', nga: 0.04, hy: -94, cP: [-24, -10], cT: [20, -10], bP: -1.2, bT: 0.24, tP: [34, -214 + Math.sin(t * 1.1) * 4], tT: [-16, -92], banP: 'nam', banT: 'nam', dau: -0.2, bc: 'khangkhai',
  vat: (g) => { g.save(); g.translate(36, -216); g.rotate(0.04); vat(g, 'guomthuanthien', 0, 0, { dai: 240, sang: 0.5 + 0.3 * Math.sin(t * 2) }); g.restore(); } }));
themThe('traguom', (t) => { const k = clamp(t % 4 / 4 * 1.4); return { rig: 'S', nga: 0.2, hy: -88, cP: [-26, -10], cT: [22, -10], bP: -0.5, bT: 0.26, tP: [56, -126 + k * 50], tT: [-14, -92], banP: 'mo', banT: 'nam', khom: 0.1, dau: 0.26, bc: 'trangnghiem',
  vat: (g) => { g.save(); g.translate(60, -124 + k * 50); g.rotate(0.9 + k * 0.5); vat(g, 'guomthuanthien', 0, 0, { dai: 230, sang: 0.4 }); g.restore(); } }; });
themThe('phuckich', () => ({ rig: 'S', nga: 0.5, hy: -52, cP: [-34, -4], cT: [26, -4], bP: -0.34, bT: 0.3, tP: [40, -58], tT: [10, -52], banP: 'nam', banT: 'nam', quy: 0.9, khom: 0.4, dau: -0.1, bc: 'quyet',
  vat: (g) => { g.save(); g.translate(42, -56); g.rotate(-0.9); vat(g, 'cung', 0, 0, { keo: 0.9 }); g.restore(); } }));
themThe('vietbinhngo', () => ({ rig: 'S', nga: 0.3, hy: -62, cP: [-24, -8], cT: [20, -8], bP: -0.26, bT: 0.3, tP: [34, -66], tT: [6, -58], banP: 'but', banT: 'nam', quy: 0.6, khom: 0.3, dau: 0.42,
  vat: (g) => { g.save(); g.translate(34, -62); g.rotate(0.6); net(g, [[0, 0], [0, 64]], 5, GO2); kh(g, curve([[-4, 64, 1], [4, 64], [0, 86, 1]]), '#2a2420', null, 1.6); g.restore(); } }));
themThe('banphao', (t) => { const k = (Math.sin(t * 1.6) + 1) / 2; return { rig: 'S', nga: 0.34, hy: -58, cP: [-32, -6], cT: [26, -6], bP: -0.3, bT: 0.3, tP: [38, -62], tT: [10, -56], banP: 'nam', banT: 'chi', quy: 0.8, khom: 0.36, bc: 'canrang',
  vat: (g) => { g.save(); g.translate(46, -40); vat(g, 'hoaphao', 0, 0, { dai: 160 });
    if (k > 0.86) { g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = (k - 0.86) * 7; g.fillStyle = rg(g, 80, 0, 110, [0, '#fff6d0'], [0.4, '#ffa43a99'], [1, '#ffa43a00']); g.fillRect(-40, -110, 240, 220); g.restore(); } g.restore(); } }; });
themThe('vacgao', () => ({ rig: 'S', nga: 0.28, hy: -84, cP: [-26, -10], cT: [22, -10], bP: -0.7, bT: 0.3, tP: [26, -150], tT: [-4, -140], banP: 'nam', banT: 'nam', khom: 0.3,
  vat: (g) => { g.save(); g.translate(2, -176); g.rotate(-0.08); kh(g, R(-66, -40, 132, 56, 10), '#d8cdb0', (g) => { for (let i = 0; i < 4; i++) net(g, [[-60, -32 + i * 14], [60, -34 + i * 14]], 3, '#b8ad92', 0.6); }, 3.2); g.restore(); } }));
themThe('keoxe', (t) => { const q = Math.sin(t * 2.6) * 4; return { rig: 'S', nga: 0.5, hy: -78 + q * 0.3, cP: [-34, -8], cT: [28, -8], bP: -0.2, bT: 0.26, tP: [48, -84], tT: [18, -78], banP: 'nam', banT: 'nam', khom: 0.42, dau: 0.2 }; });

// ======================= 5. THE DOI =======================
themDoi('traoguom', (t, o, q) => { q.dat(-76, 1, 76, -1);
  return { A: { p: { rig: 'S', nga: 0.14, hy: -90, cP: [-24, -10], cT: [20, -10], bP: -0.3, bT: 0.26, tP: q.sA([46, -112]), tT: q.sA([12, -88]), banP: 'dua', banT: 'nam' }, m: { xoay: 0.46, bc: 'trangnghiem' } },
    B: { p: { rig: 'S', nga: 0.1, hy: -76, cP: [22, -8], cT: [-18, -8], bP: 0.26, bT: -0.24, tP: q.sB([-40, -104]), tT: q.sB([-10, -84]), banP: 'mo', banT: 'mo', quy: 0.4 }, m: { xoay: -0.46, bc: 'nguong' } },
    giua: ((g) => { g.save(); g.translate(0, -112); g.rotate(1.5); vat(g, 'guomthuanthien', 0, 0, { dai: 210, sang: 0.5 }); g.restore(); }) }; });
themDoi('bathang', (t, o, q) => { q.dat(-66, 1, 66, -1);
  return { A: { p: { rig: 'S', nga: 0.16, hy: -92, cP: [-28, -10], cT: [24, -10], bP: -0.4, bT: 0.26, tP: q.sA([44, -124]), tT: q.sA([14, -94]), banP: 'nam', banT: 'nam' }, m: { xoay: 0.46, bc: 'quyet' } },
    B: { p: { rig: 'S', nga: 0.1, hy: -58, cP: [22, -6], cT: [-18, -6], bP: 0.3, bT: -0.3, tP: q.sB([-24, -70]), tT: q.sB([-6, -62]), banP: 'mo', banT: 'mo', quy: 1, khom: 0.34, dau: 0.46 }, m: { xoay: -0.46, bc: 'so' } } }; });
themDoi('bansacho', (t, o, q) => { q.dat(-70, 1, 70, -1);   // ban bac viec nuoc tren chieu
  return { A: { p: { rig: 'S', nga: 0.12, hy: -62, cP: [-22, -6], cT: [18, -6], bP: -0.2, bT: 0.3, tP: q.sA([34, -74]), tT: q.sA([8, -66]), banP: 'chi', banT: 'nam', quy: 1, khom: 0.16 }, m: { xoay: 0.44, bc: 'trangnghiem' } },
    B: { p: { rig: 'S', nga: 0.12, hy: -62, cP: [20, -6], cT: [-16, -6], bP: 0.2, bT: -0.26, tP: q.sB([-30, -72]), tT: q.sB([-8, -64]), banP: 'chap', banT: 'chap', quy: 1, khom: 0.18 }, m: { xoay: -0.44, bc: 'quyet' } },
    giua: ((g) => { kh(g, R(-56, -18, 112, 18, 3), '#8a6a44', null, 2.6); g.save(); g.translate(0, -18); vat(g, 'binhngocuon', 0, 0, { w: 100, h: 62 }); g.restore(); }) }; });

// ======================= 6. BIEU CAM, CAN =======================
BIEUCAM.uatuc = { ...BIEUCAM.gian, may: -0.8, nheo: 0.7, mo: 0.5, cong: -0.7, le: 0.5, run: 0.6 };
BIEUCAM.hanhoan = { ...BIEUCAM.vui, may: 0.6, mo: 1.1, cong: 0.9, ha: 0.9, rong: 1.4, le: 0.3 };
const AO5 = { mau: '#6b5a44', van: null, gau: '#e4dcc6' };
themCan('namguomthuanthien', (g, o) => { const r = Math.sin(o.t * 0.9) * 2.6, k = 0.4 + 0.4 * Math.sin(o.t * 1.4);
  g.save(); g.translate(40, r); g.rotate(0.16); g.scale(1.6, 1.6); vat(g, 'guomthuanthien', 0, 110, { dai: 360, sang: k }); g.restore();
  tayCan(g, 'nam', { x: -130, y: 166 + r, goc: -0.1, s: 1.18, da: o.da, gia: o.gia, ao: { ...AO5, mau: '#8a6a3a', ...o.ao } }); });
themCan('vietbinhngo', (g, o) => { const r = Math.sin(o.t * 1.1) * 3;
  g.save(); g.translate(-10, 130); g.scale(2.6, 2.6); vat(g, 'binhngocuon', 0, 0, { w: 220, h: 130 }); g.restore();
  g.save(); g.translate(60, 60 + r); g.rotate(0.7); net(g, [[0, -170], [0, 90]], 11, GO2); kh(g, curve([[-9, 90, 1], [9, 90], [0, 148, 1]]), '#2a2420', null, 2.4); g.restore();
  tayCan(g, 'but', { x: -118, y: 170 + r, goc: -0.3, s: 1.16, da: o.da, gia: o.gia, ao: { ...AO5, thung: 1, ...o.ao } }); });
themCan('chamtay', (g, o) => { g.save(); g.translate(20, 40); g.scale(3.2, 3.2); vat(g, 'anbac', 0, 0, { w: 90 }); g.restore();
  tayCan(g, 'ngua', { x: -150, y: 170, goc: -0.24, s: 1.3, da: o.da, gia: o.gia, ao: { ...AO5, ...o.ao } }); });
themVatGan('guomthuanthien', 'Gươm Thuận Thiên', 'kimloai', (g, o, cu) => { g.save(); g.translate(0, 120); g.scale(1.9, 1.9); vat(g, 'guomthuanthien', 0, 0, { dai: 330, sang: cu ? 0 : 0.5 }); g.restore(); });
themVatGan('binhngocuon', 'Bình Ngô đại cáo', 'giay', (g, o, cu) => { g.save(); g.translate(0, 60); g.scale(2.6, 2.6); vat(g, 'binhngocuon', 0, 0, { w: 250, h: 160 }); g.restore(); });
themVatGan('anbac', 'Ấn bạc', 'kimloai', (g, o, cu) => { g.save(); g.translate(0, 110); g.scale(3.4, 3.4); vat(g, 'anbac', 0, 0, { w: 110 }); g.restore(); });
themVatGan('hoaphao', 'Hoả pháo', 'tre', (g, o, cu) => { g.save(); g.translate(0, 100); g.scale(2.4, 2.4); vat(g, 'hoaphao', 0, 0, { dai: 240 }); g.restore(); });

// ======================= 7. DOI HINH =======================
T('doinghiaquan', (g, o = {}) => { const n = o.n || 8, w = o.w || 700, c = o.mau || NAU, lop = o.lop || 1;
  for (let i = 0; i < n; i++) { const x = -w / 2 + i * (w / (n - 1)), s = (o.s || 1) * (0.95 + (i % 3) * 0.035);
    g.save(); g.translate(x, (i % 2) * 5); g.scale(s, s);
    g.save(); g.translate(16, -148); g.rotate(-0.3); net(g, [[0, 0], [0, 180]], 6, GO2); kh(g, curve([[0, -46, 1], [8, -16], [6, 2, 1], [-6, 2, 1], [-8, -16]]), THEP, null, 2.2); g.restore();
    nguoiXa(g, 1, { mau: c, dau: 0 });
    kh(g, curve([[-40, -246, 1], [0, -296], [40, -246, 1]]), '#cdae6a', (g) => { for (let k = 1; k < 4; k++) net(g, [[-40 + k * 11, -246], [0, -296 + k * 11]], 1.8, '#9a8250', 0.5); }, 2.4);
    kh(g, curve([[-27, -212, 1], [27, -212, 1], [25, -152, 1], [0, -144], [-25, -152, 1]]), sang(c, 0.14), (g) => { for (let k = 0; k < 3; k++) net(g, [[-25, -202 + k * 19], [25, -202 + k * 19]], 3, toi(c, 0.26), 0.75); }, 2.2);
    net(g, [[-30, -150], [30, -150]], 5, '#8a3f2c', 0.85); net(g, [[-20, -238], [20, -238]], 3.4, sang(c, 0.3), 0.6); g.restore(); }
  if (lop > 1) { g.save(); g.globalAlpha = 0.55; g.translate(24, -32); g.scale(0.86, 0.86); vat(g, 'doinghiaquan', 0, 0, { ...o, lop: lop - 1, n: n - 1, w: w * 0.92 }); g.restore(); } });
T('doiminh', (g, o = {}) => { const n = o.n || 8, w = o.w || 700, c = o.mau || '#5a6a7a', lop = o.lop || 1;
  for (let i = 0; i < n; i++) { const x = -w / 2 + i * (w / (n - 1)), s = (o.s || 1) * (0.95 + (i % 3) * 0.035);
    g.save(); g.translate(x, (i % 2) * 5); g.scale(s, s);
    g.save(); g.translate(18, -150); g.rotate(-0.42); net(g, [[0, 0], [0, 196]], 6, '#4a3a2a'); kh(g, curve([[0, -52, 1], [9, -18], [7, 2, 1], [-7, 2, 1], [-9, -18]]), THEP, null, 2.2); g.restore();
    nguoiXa(g, 1, { mau: c, dau: 0 }); muTru(g, -250, '#c0b084');
    kh(g, curve([[-27, -214, 1], [27, -214, 1], [25, -152, 1], [0, -144], [-25, -152, 1]]), sang(c, 0.16), (g) => { for (let k = 0; k < 3; k++) for (let j = -1; j < 2; j++) kh(g, ell(j * 16, -202 + k * 19, 8, 6.4), k % 2 ? sang(c, 0.3) : sang(c, 0.06), null, 1.3); }, 2.2);
    net(g, [[-30, -150], [30, -150]], 5, '#2f4f7a', 0.9); g.restore(); }
  if (lop > 1) { g.save(); g.globalAlpha = 0.55; g.translate(24, -32); g.scale(0.86, 0.86); vat(g, 'doiminh', 0, 0, { ...o, lop: lop - 1, n: n - 1, w: w * 0.92 }); g.restore(); } });

// ======================= 8. VAI =======================
themVai('leloi', { nhom: 'vietco', nhan: 'Chủ tướng Lam Sơn', nuoc: 'Đại Việt, TK XV', tuoi: 42, da: 3, mat: 'vuongco', kmat: 'sau', kmay: 'kiem', mui: 'khoam', kmieng: 'rong', rau: 'bachom', dang: 'dam', tuthe: 'giuongguom',
  toc: { sau: 'buigay', truoc: 'chainguoc' },
  bo: { tran: { ao: { k: 'giao', tay: 'hep', mau: '#4a4a3a', lot: '#d8cfba' }, duoi: { k: 'quan', mau: '#36362c' }, chan: { k: 'ung', mau: '#3a2c22' }, phu: [{ k: 'giapda', mau: '#6b4a30' }, { k: 'choang', mau: '#8a2f28' }], dau: { mu: 'nonchoplam' } },
    le: { ao: { k: 'giao', tay: 'thung', mau: '#c9a03a', lot: '#f2e6c6', van: 'may', vanC: '#8a6a2a' }, duoi: { k: 'quan', mau: '#8a6a2a' }, chan: { k: 'hai', mau: '#3a2c22' }, phu: [{ k: 'daidai', mau: '#6a2a2a' }], dau: { mu: 'muxungthien' } },
    thuong: { ao: { k: 'giao', tay: 'hep', mau: '#5a6a4a', lot: '#e4dcc6' }, duoi: { k: 'quan', mau: '#3f4a3e' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#6b4a30' }] } } });
themVai('nguyentrai', { nhom: 'vietco', nhan: 'Quân sư Lam Sơn', nuoc: 'Đại Việt', tuoi: 45, da: 1, mat: 'dailoi', kmat: 'dai', kmay: 'caocong', mui: 'cao', kmieng: 'mong', rau: 'camchi', tuthe: 'dung',
  toc: { sau: 'buigay', truoc: 'regiua' },
  bo: { le: { ao: { k: 'giao', tay: 'thung', mau: '#2f4f6a', lot: '#f2e6c6' }, duoi: { k: 'quan', mau: '#28384a' }, chan: { k: 'hai', mau: '#3a2c22' }, phu: [{ k: 'daidai', mau: '#6b4a30' }], dau: { mu: 'khanxeptran', muC: '#2a2a32' } },
    thuong: { ao: { k: 'giao', tay: 'thung', mau: '#6b6a58', lot: '#efe8d4' }, duoi: { k: 'quan', mau: '#4a4a3c' }, chan: { k: 'hai', mau: '#4a3524' }, phu: [{ k: 'that', mau: '#5a4030' }], dau: { mu: 'khanxeptran', muC: '#3a3a42' } } } });
themVai('nghiaquan', { nhom: 'vietco', nhan: 'Nghĩa quân Lam Sơn', nuoc: 'Đại Việt', tuoi: 26, da: 4, mat: 'gocao', kmat: 'hat', kmay: 'ram', mui: 'tet', kmieng: 'vua', tuthe: 'phuckich',
  toc: { sau: 'buigay', truoc: 'buidinh' },
  bo: { tran: { ao: { k: 'giao', tay: 'hep', mau: '#6b5a44', lot: '#d8cfba' }, duoi: { k: 'quan', mau: '#4a4034' }, chan: { k: 'dat' }, phu: [{ k: 'giapda', mau: '#5a4030' }], dau: { mu: 'nonchoplam' } },
    thuong: { ao: { k: 'tran' }, duoi: { k: 'quan', mau: '#54483a' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#6b4a30' }] } } });
themVai('nunghiaquan', { nhom: 'vietco', nhan: 'Nữ nghĩa quân', nuoc: 'Đại Việt', nu: 1, tuoi: 24, da: 2, mat: 'tamgiac', kmat: 'xech', kmay: 'xech', mui: 'nho', kmieng: 'mong', tuthe: 'vacgao',
  toc: { sau: 'buito', truoc: 'regiua' },
  bo: { thuong: { ao: { k: 'giao', tay: 'hep', mau: '#7a6a50', lot: '#e4dcc6' }, duoi: { k: 'vay', mau: '#4a4a3c' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#8a3f2c' }], dau: { mu: 'khanvat', muC: '#5a4a38' } },
    tran: { ao: { k: 'giao', tay: 'hep', mau: '#5a6a4a', lot: '#dcd6bc' }, duoi: { k: 'quan', mau: '#3f4a3e' }, chan: { k: 'dat' }, phu: [{ k: 'giapda', mau: '#6b4a30' }], dau: { mu: 'nonchoplam' } } } });
themVai('tuongminh', { nhom: 'nuockhac', nhan: 'Tướng nhà Minh', nuoc: 'Nhà Minh', tuoi: 46, da: 1, mat: 'banh', kmat: 'loi', kmay: 'cum', mui: 'hech', kmieng: 'rong', rau: 'quaiham', dang: 'dam', tuthe: 'dung',
  toc: { sau: 'buigay', truoc: 'gon' },
  bo: { tran: { ao: { k: 'giao', tay: 'hep', mau: '#2f4f7a', lot: '#dcd6bc' }, duoi: { k: 'quan', mau: '#28384a' }, chan: { k: 'ung', mau: '#2f241c' }, phu: [{ k: 'giapminh', mau: '#9aa3aa' }, { k: 'choang', mau: '#8a2f28' }], dau: { mu: 'mutruminh' } },
    le: { ao: { k: 'giao', tay: 'thung', mau: '#8a2f28', lot: '#efe2c4', van: 'may', vanC: '#d8a84a' }, duoi: { k: 'quan', mau: '#5a241f' }, chan: { k: 'hai', mau: '#2f241c' }, phu: [{ k: 'daidai', mau: '#c9a03a' }], dau: { mu: 'muquanminh' } } } });
themVai('linhminh', { nhom: 'nuockhac', nhan: 'Lính nhà Minh', nuoc: 'Nhà Minh', tuoi: 27, da: 2, mat: 'dien', kmat: 'ti', kmay: 'thang', mui: 'be', kmieng: 'nho', tuthe: 'ghimgiao',
  toc: { sau: 'buigay', truoc: 'gon' },
  bo: { tran: { ao: { k: 'giao', tay: 'hep', mau: '#5a6a7a', lot: '#d8cfba' }, duoi: { k: 'quan', mau: '#3f4a56' }, chan: { k: 'ung', mau: '#3a2c22' }, phu: [{ k: 'giapminh', mau: '#8d969c' }], dau: { mu: 'mutruminh', muC: '#a89a68' } },
    thuong: { ao: { k: 'giao', tay: 'hep', mau: '#6a7a88', lot: '#dcd6bc' }, duoi: { k: 'quan', mau: '#4a5460' }, chan: { k: 'ung', mau: '#3a2c22' }, phu: [{ k: 'that', mau: '#5a4030' }] } } });
themVai('quanvanle', { nhom: 'vietco', nhan: 'Quan văn thời Lê', nuoc: 'Đại Việt', tuoi: 52, da: 1, mat: 'hop', kmat: 'sup', kmay: 'thua', mui: 'nho', kmieng: 'mong', rau: 'bachom', tuthe: 'dung',
  toc: { sau: 'buigay', truoc: 'regiua' },
  bo: { le: { ao: { k: 'giao', tay: 'thung', mau: '#3f6a4a', lot: '#f2e6c6', van: 'may', vanC: '#9ac4a8' }, duoi: { k: 'quan', mau: '#2f4a38' }, chan: { k: 'hai', mau: '#3a2c22' }, phu: [{ k: 'daidai', mau: '#6b4a30' }], dau: { mu: 'muquanminh', muC: '#2a2a30' } },
    thuong: { ao: { k: 'giao', tay: 'thung', mau: '#6b6a58', lot: '#efe8d4' }, duoi: { k: 'quan', mau: '#4a4a3c' }, chan: { k: 'hai', mau: '#4a3524' }, phu: [{ k: 'that', mau: '#5a4030' }] } } });
themVai('danphu', { nhom: 'vietco', nhan: 'Dân phu tải lương', nuoc: 'Đại Việt', tuoi: 36, da: 4, mat: 'moc', kmat: 'motmi', kmay: 'cum', mui: 'hech', kmieng: 'day', tuthe: 'keoxe',
  toc: { sau: 'buigay', truoc: 'buidinh' }, dau: ['nhem'],
  bo: { laodong: { ao: { k: 'tran' }, duoi: { k: 'quan', mau: '#5a4a38' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#6b4a30' }], dau: { mu: 'nonchoplam', muC: '#a89060' } },
    thuong: { ao: { k: 'giao', tay: 'hep', mau: '#7a6a50', lot: '#dcd6bc' }, duoi: { k: 'quan', mau: '#4a4034' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#5a4030' }] } } });

// ======================= 9. DO HOA =======================
themDoHoa('bandochilang', (g, t, a, tg) => { const k = clamp(t / 3);
  g.fillStyle = '#e8dfc4'; g.fillRect(0, 0, 1000, 700);
  g.save(); g.strokeStyle = '#8a7a56'; g.lineWidth = 46; g.globalAlpha = 0.5;
  g.beginPath(); g.moveTo(120, 600); g.bezierCurveTo(340, 540, 420, 360, 660, 300); g.bezierCurveTo(800, 266, 880, 200, 940, 150); g.stroke(); g.restore();
  for (const [x, y, r0] of [[220, 300, 90], [430, 220, 110], [700, 150, 96], [340, 560, 80], [620, 480, 100], [860, 400, 86]]) {
    kh(g, curve([[x - r0, y, 1], [x - r0 * 0.6, y - r0 * 0.9], [x, y - r0 * 1.2, 1], [x + r0 * 0.7, y - r0 * 0.8], [x + r0, y, 1]]), '#9a9a8a', (g) => daTang(g, r0 * 2, r0 * 1.2, '#9a9a8a', x), 3.4); }
  const n = Math.round(clamp(k * 1.5) * 9);
  for (let i = 0; i < n; i++) { const x = 300 + i * 62, y = 470 - i * 24; g.save(); g.translate(x, y); g.scale(0.5, 0.5); nguoiXa(g, 1, { mau: NAU, dau: 0 }); g.restore(); }
  if (k > 0.75) { g.save(); g.globalAlpha = clamp((k - 0.75) * 4); g.fillStyle = SON; g.font = '700 32px serif'; g.textAlign = 'center'; g.fillText('ẢI CHI LĂNG — 1427', 500, 660); g.restore(); } });
themDoHoa('binhngodaicao', (g, t, a, tg) => { const k = clamp(t / 2.8);
  g.fillStyle = '#efe6cc'; g.fillRect(0, 0, 1000, 700);
  g.save(); g.translate(500, 330); g.scale(2.3, 2.3); g.globalAlpha = clamp(k * 2); vat(g, 'binhngocuon', 0, 0, { w: 280, h: 190 }); g.restore();
  if (k > 0.5) { g.save(); g.globalAlpha = clamp((k - 0.5) * 3); g.fillStyle = '#5a4030'; g.font = '600 27px serif'; g.textAlign = 'center';
    g.fillText('Bình Ngô đại cáo — Nguyễn Trãi, 1428', 500, 620); g.restore(); } });

// ======================= 10. BOI CANH =======================
const demL = (den) => den.map((a) => ({ khi: ['dem'], ...a }));
// vach nui da voi dung dung kieu Chi Lang
const vachNui = (g, w, h, seed = 2, c = '#8a8a7e') => { const r = rng(seed), P = [[-w / 2, 0, 1]];
  for (let i = 0; i <= 10; i++) { const u = i / 10, k = Math.sin(u * Math.PI) ** 0.7; P.push([-w / 2 + u * w, -h * (0.3 + 0.7 * k) * (0.9 + 0.12 * Math.sin(u * 7 + seed)) - r() * h * 0.05]); }
  P.push([w / 2, 0, 1]);
  kh(g, curve(P), c, (g) => { daTang(g, w, h, c, seed);
    for (let i = 0; i < 7; i++) { const x = (r() - 0.5) * w, y = -h * (0.2 + r() * 0.6); net(g, [[x, y], [x + 14, y + 60], [x + 4, y + 120]], 3, toi(c, 0.36), 0.6); }
    for (let i = 0; i < 5; i++) { const x = (r() - 0.5) * w * 0.8, y = -h * (0.4 + r() * 0.5); g.save(); g.translate(x, y); g.scale(0.5, 0.5); cay(g, 'tre', { cao: 180, seed: i + seed }); g.restore(); } }, 4); };

// ================= CAN CU LAM SON =================
themCanh('lamson', { nhan: 'Căn cứ Lam Sơn', nhom: 'vietco', ngoai: 1, gio: 'sang', hat: 163, xaSan: 2200, gan: 880, troi: { nui: [72, 48, 0.1], lom: 0.8 },
  san: sanDat('#8a7c5c', { day: 0.5, co: 1 }),
  trenSan(q, { p }) { duongMon(q, p, [[-60, 1700, 130], [20, 1000, 160], [-20, 300, 190]], '#a8956e');
    const r = rng(8); for (let i = 0; i < 60; i++) { const [x, y, s] = p((r() - 0.5) * 2000, r() * 1400); coBui(q, x, y, s * 0.8, r, '#6f8e46'); } },
  vat: (m) => [
    v(0, 2180, (g) => { for (let i = 0; i < 4; i++) { g.save(); g.translate(-1700 + i * 1150, 0); vachNui(g, 1500, 820 + (i % 3) * 170, i + 2); g.restore(); } }, { ten: 'nuixa' }),
    ...[[-820, 1500, 3], [840, 1600, 6]].map(([x, z, sd]) => v(x, z, (g) => { const w = 400, h = 170;
      kh(g, R(-w / 2, -h, w, h), '#b4a582', (g) => { const r = rng(sd); for (let i = 0; i < 18; i++) { const X = (r() - 0.5) * w, Y = -r() * h; g.globalAlpha = 0.3; g.fillStyle = '#9a8c6c'; g.fill(ell(X, Y, 22, 8)); } g.globalAlpha = 1; }, 3.6);
      g.translate(0, -h); mai(g, 470, 140, { loai: 'tranh', dinh: 0.66, cong: 0.22 }); }, { ten: 'leu' + sd, bong: 250 })),
    v(0, 1400, (g) => vat(g, 'conghia', 0, 0, { cao: 460, w: 170, caoCo: 160, t: M.t || 0, chu: '黎' }), { ten: 'conghia', bong: 70 }),
    v(-560, 1320, (g) => vat(g, 'doinghiaquan', 0, 0, { n: 7, w: 600, lop: 2, mau: NAU, s: 0.9 }), { ten: 'doinq' }),
    v(560, 1080, (g) => { kh(g, R(-90, -40, 180, 40, 4), GO2, null, 3); for (let i = 0; i < 4; i++) { g.save(); g.translate(-58 + i * 38, -40); g.rotate(-0.2 + i * 0.13); vat(g, 'cung', 0, 0, { keo: 0 }); g.restore(); } }, { ten: 'giacung', bong: 60 }),
    v(-280, 700, (g) => { d('bepba', 0, 0, { s: 1.1 });
      g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.4; g.fillStyle = rg(g, 0, -30, 130, [0, '#ffd88a'], [1, '#ffd88a00']); g.fillRect(-140, -180, 280, 220); g.restore(); }, { ten: 'bep', bong: 70 }),
    v(300, 620, (g) => vat(g, 'bialamson', 0, 0, { cao: 220, w: 124 }), { ten: 'bia', bong: 70 }),
    v(-760, 620, (g) => { for (let i = 0; i < 4; i++) { g.save(); g.translate(i * 20 - 30, -i * 8); vat(g, 'thuyennan', 0, 0, { dai: 170, t: M.t || 0 }); g.restore(); } }, { ten: 'thuyenup', bong: 50 }),
    ...[[-1150, 1300], [1180, 1400]].map(([x, z], i) => v(x, z, (g) => luyTre(g, { cao: 540, seed: i + 3 }), { ten: 'tre' + i, bong: 110, lay: 0.9 })),
    cv('trau', 820, 820, { bong: 60, khi: NGAY }), cv('ga', -180, 520, { bong: 22, khi: NGAY })],
  den: demL([{ x: -280, y: 200, z: 760, r: 700, loai: 'lua', m: 0.8 }, { x: 200, y: 900, z: 1400, r: 1400, loai: 'trang', m: 0.6 }]),
  dienanh: { suong: 0.36, no: 0.12 },
  goc: { toan: { x: 0, y: 222, z: -560, f: 1070, hor: 602 }, trung: { x: -50, y: 192, z: 280, f: 1210, hor: 592 }, can: { x: 240, y: 170, z: 560, f: 1340, hor: 582 },
    co: { x: 0, y: 210, z: 820, f: 1180, hor: 572 }, thap: { x: 0, y: 60, z: 400, f: 1040, hor: 860 } },
  dung: { giua: [0, 480], bep: [-280, 540], bia: [300, 460], doi: [-520, 840] } });

// ================= AI CHI LANG =================
themCanh('chilang', { nhan: 'Ải Chi Lăng', nhom: 'vietco', ngoai: 1, gio: 'chieu', hat: 164, xaSan: 2000, gan: 820, troi: { nui: [84, 56, 0], lom: 1 },
  san: sanDat('#7f7256', { day: 0.6 }),
  trenSan(q, { p }) { duongMon(q, p, [[0, 1800, 120], [-30, 1100, 150], [20, 400, 180], [0, -100, 210]], '#9a8a66');
    const r = rng(11); for (let i = 0; i < 46; i++) { const [x, y, s] = p((r() - 0.5) * 1700, r() * 1300); q.globalAlpha = 0.5; q.fillStyle = '#6a604a'; q.fill(ell(x, y, 22 * s, 7 * s)); } q.globalAlpha = 1;
    for (let i = 0; i < 24; i++) { const [x, y, s] = p((r() - 0.5) * 1500, r() * 1200); coBui(q, x, y, s * 0.6, r, '#6f8e46'); } },
  vat: (m) => [
    v(0, 2150, (g) => { for (let i = 0; i < 3; i++) { g.save(); g.translate((i - 1) * 1250, 0); vachNui(g, 1500, 560 + (i % 2) * 120, i + 5, '#7f7f74'); g.restore(); } }, { ten: 'nuichan' }),
    ...[-1, 1].map((s) => v(s * 980, 1150, (g) => vachNui(g, 1300, 1450, s + 7, '#8a8a7e'), { ten: 'vach' + s, bong: 200 })),
    ...[-1, 1].map((s) => v(s * 760, 620, (g) => vachNui(g, 900, 1500, s + 11, '#948f80'), { ten: 'vachgan' + s, bong: 180 })),
    ...[[-320, 1300, 2], [360, 1400, 5], [-180, 900, 8], [280, 820, 11]].map(([x, z, sd]) => v(x, z, (g) => vat(g, 'damoc', 0, 0, { r: 80 + (sd % 3) * 26, seed: sd }), { ten: 'da' + sd, bong: 70 })),
    v(-420, 1050, (g) => { for (let i = 0; i < 5; i++) { g.save(); g.translate(i * 24 - 48, -i * 10); g.rotate(-0.3 + i * 0.14); vat(g, 'coctran', 0, 0, { cao: 180 }); g.restore(); } }, { ten: 'chongai', bong: 60 }),
    v(560, 980, (g) => vat(g, 'voiga', 0, 0, { w: 220 }), { ten: 'rao', bong: 50 }),
    v(0, 1550, (g) => vat(g, 'comminh', 0, 0, { cao: 340, w: 120, caoCo: 130, t: M.t || 0 }), { ten: 'cominh' }),
    v(-880, 520, (g) => vat(g, 'conghia', 0, 0, { cao: 360, w: 140, caoCo: 140, t: M.t || 0 }), { ten: 'conghia' }),
    v(0, 1560, (g) => vat(g, 'doiminh', 0, 0, { n: 9, w: 860, lop: 3, mau: '#5a6a7a', s: 0.86 }), { ten: 'doiminh' }),
    ...[-1, 1].map((s) => v(s * 820, 880, (g) => { g.save(); g.scale(0.9, 0.9); vat(g, 'doinghiaquan', 0, 0, { n: 4, w: 300, mau: NAU }); g.restore(); }, { ten: 'phuc' + s })),
    ...[[-1250, 1600], [1280, 1700]].map(([x, z], i) => v(x, z, (g) => cay(g, 'tre', { cao: 420, seed: i + 6 }), { ten: 'tre' + i, bong: 90, lay: 0.9 }))],
  den: demL([{ x: 0, y: 900, z: 1400, r: 1600, loai: 'trang', m: 0.55 }]),
  dienanh: { suong: 0.44, bui: 0.5, no: 0.14, mau: 0.52 },
  goc: { toan: { x: 0, y: 224, z: -620, f: 1060, hor: 600 }, trung: { x: -40, y: 194, z: 240, f: 1200, hor: 590 }, can: { x: 220, y: 172, z: 540, f: 1340, hor: 580 },
    ai: { x: 0, y: 250, z: 640, f: 1150, hor: 556 }, thap: { x: 0, y: 58, z: 380, f: 1030, hor: 870 } },
  dung: { giua: [0, 460], ai: [0, 900], vach: [-700, 620], duong: [0, 1100] } });

// ================= THANH DONG QUAN BI VAY =================
themCanh('dongquan', { nhan: 'Thành Đông Quan bị vây', nhom: 'vietco', ngoai: 1, gio: 'chieu', hat: 164, xaSan: 2400, gan: 900, troi: { nui: [36, 24, -0.2], lom: 0.3 },
  san: sanDat('#978a68', { day: 0.5 }),
  trenSan(q, { p }) { const r = rng(13); for (let i = 0; i < 54; i++) { const [x, y, s] = p((r() - 0.5) * 2200, r() * 1500); q.globalAlpha = 0.42; q.fillStyle = '#7a6f54'; q.fill(ell(x, y, 26 * s, 8 * s)); } q.globalAlpha = 1; },
  vat: (m) => [
    v(0, 2200, (g) => { const w = 3000, h = 480;
      kh(g, R(-w / 2, -h, w, h), '#a09078', (g) => tuongGach(g, w, h, '#a09078', { seed: 3 }), 4);
      for (let i = 0; i < 22; i++) { const x = -w / 2 + 40 + i * (w - 80) / 21; kh(g, R(x - 24, -h - 44, 48, 46, 3), '#a09078', (g) => tuongGach(g, 48, 46, '#a09078', { seed: i }), 3); }
      kh(g, curve([[-170, 0, 1], [-170, -230], [0, -300, 1], [170, -230], [170, 0, 1]]), '#3a2c22', (g) => { vanGo(g, -168, -298, 336, 296, '#4a3828', 9, 2.4); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) kh(g, ell(s * 86, -40 - i * 48, 7.4), '#9a7a3e', null, 1.6); }, 4);
      g.save(); g.translate(0, -h - 44); kh(g, R(-300, -180, 600, 180), '#9a8a70', (g) => tuongGach(g, 600, 180, '#9a8a70', { seed: 7 }), 3.6); g.translate(0, -180); mai(g, 700, 160, { loai: 'ong', dinh: 0.6, cong: 0.55 }); g.restore(); }, { ten: 'thanh', bong: 560 }),
    ...[-1, 1].map((s) => v(s * 620, 2130, (g) => vat(g, 'comminh', 0, 0, { cao: 380, w: 130, caoCo: 140, t: M.t || 0 }), { ten: 'cominh' + s })),
    // vong vay: doi nghia quan dan hang truoc thanh
    v(-620, 1720, (g) => vat(g, 'doinghiaquan', 0, 0, { n: 8, w: 720, lop: 2, mau: NAU, s: 0.86 }), { ten: 'vayT' }),
    v(660, 1780, (g) => vat(g, 'doinghiaquan', 0, 0, { n: 7, w: 640, lop: 2, mau: '#5a6a4a', s: 0.86 }), { ten: 'vayP' }),
    v(-220, 1480, (g) => vat(g, 'conghia', 0, 0, { cao: 420, w: 150, caoCo: 150, t: M.t || 0, chu: '黎' }), { ten: 'conghia', bong: 70 }),
    ...[[-820, 950], [840, 1010]].map(([x, z], i) => v(x, z, (g) => { vat(g, 'hoaphao', 0, 0, { dai: 190 });
      g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.3 + 0.25 * Math.max(0, Math.sin((M.t || 0) * 1.6 + i)); g.fillStyle = rg(g, 100, 0, 150, [0, '#ffe2a0'], [1, '#ffe2a000']); g.fillRect(-60, -160, 320, 300); g.restore(); }, { ten: 'phao' + i, bong: 60 })),
    v(-240, 760, (g) => vat(g, 'voiga', 0, 0, { w: 260 }), { ten: 'rao', bong: 50 }),
    v(320, 700, (g) => { kh(g, R(-80, -36, 160, 36, 4), GO2, null, 3); for (let i = 0; i < 3; i++) { g.save(); g.translate(-44 + i * 44, -36); vat(g, 'khiendamay', 0, 0, { w: 62, h: 76 }); g.restore(); } }, { ten: 'giakhien', bong: 50 }),
    ...[[-1300, 1800], [1320, 1900]].map(([x, z], i) => v(x, z, (g) => luyTre(g, { cao: 480, seed: i + 9 }), { ten: 'tre' + i, bong: 100, lay: 0.9 }))],
  den: demL([{ x: 0, y: 900, z: 1500, r: 1600, loai: 'trang', m: 0.55 }, { x: -820, y: 180, z: 920, r: 520, loai: 'lua', m: 0.6 }]),
  dienanh: { suong: 0.4, bui: 0.52, no: 0.15, mau: 0.5 },
  goc: { toan: { x: 0, y: 226, z: -640, f: 1060, hor: 600 }, trung: { x: -40, y: 196, z: 240, f: 1200, hor: 590 }, can: { x: 230, y: 172, z: 540, f: 1340, hor: 580 },
    thanh: { x: 0, y: 240, z: 900, f: 1140, hor: 556 }, thap: { x: 0, y: 58, z: 380, f: 1030, hor: 870 } },
  dung: { giua: [0, 460], vay: [-560, 1100], co: [0, 900], phao: [-820, 760] } });

// ================= HO GUOM TRA GUOM =================
themCanh('hoguom', { nhan: 'Hồ Gươm — trả gươm', nhom: 'vietco', ngoai: 1, gio: 'sang', hat: 162, xaSan: 760, gan: 820, troi: { nui: [30, 20, 0.2], lom: 0.4 },
  san: sanCo('#7a8f52', { day: 0.4 }),
  trenSan(q, { p }) { const r = rng(21); for (let i = 0; i < 40; i++) { const [x, y, s] = p((r() - 0.5) * 1500, r() * 600); coBui(q, x, y, s * 0.8, r, '#6f8e46'); } },
  dong: (g, t, m, M2) => { g.save(); g.globalAlpha = 0.34; g.fillStyle = '#eef4f2'; for (let i = 0; i < 5; i++) { const y = 470 + i * 24, k = ((t * 0.04 + i / 5) % 1); g.beginPath(); g.ellipse(-800 + k * 2500, y, 380, 26, 0, 0, TAU); g.fill(); } g.restore(); },
  vat: (m) => [
    v(0, 2000, (g) => { const t = M.t || 0, c1 = '#3f6a66', c2 = '#6b9a92';
      g.fillStyle = c1; g.fillRect(-4000, -1300, 8000, 1320);
      for (let i = 0; i < 9; i++) { const y = -1300 + i * 145; g.globalAlpha = 0.5 - i * 0.04; g.fillStyle = i % 2 ? c2 : sang(c2, 0.14);
        g.beginPath(); g.moveTo(-4000, y); for (let x = -4000; x <= 4000; x += 60) g.lineTo(x, y - Math.sin(x / 150 + t * (0.7 + i * 0.1)) * 9); g.lineTo(4000, y + 24); g.lineTo(-4000, y + 24); g.fill(); }
      g.globalAlpha = 0.8; g.fillStyle = '#eaf4f2'; for (let i = 0; i < 40; i++) { const r = rng(i + 2), x = (r() - 0.5) * 7000, y = -1300 * (r() ** 1.5), k = ((t * 0.5 + r()) % 1); g.globalAlpha = 0.55 * (1 - k); g.fill(ell(x, y, 36 + k * 34, 6)); } g.globalAlpha = 1; }, { ten: 'ho' }),
    v(240, 1450, (g) => { // thap Rua tren go
      kh(g, ell(0, 0, 190, 54), '#8f9a7a', (g) => daTang(g, 380, 60, '#8f9a7a', 4), 3.4);
      kh(g, R(-80, -140, 160, 140), '#a89c84', (g) => tuongGach(g, 160, 140, '#a89c84', { seed: 5 }), 3.4);
      kh(g, R(-62, -250, 124, 110), '#a89c84', (g) => tuongGach(g, 124, 110, '#a89c84', { seed: 6 }), 3.2);
      kh(g, R(-46, -336, 92, 86), '#a89c84', (g) => tuongGach(g, 92, 86, '#a89c84', { seed: 7 }), 3);
      g.save(); g.translate(0, -336); mai(g, 130, 48, { loai: 'ong', dinh: 0.5, cong: 0.5 }); g.restore();
      for (const [y, w] of [[-140, 170], [-250, 134], [-336, 100]]) kh(g, R(-w / 2, y - 14, w, 16, 3), '#978b74', null, 2.4); }, { ten: 'thap', bong: 180 }),
    v(-150, 1280, (g) => { const t = M.t || 0, k = clamp(Math.sin(t * 0.3) * 0.5 + 0.5);  // rua vang noi len
      g.save(); g.translate(0, (1 - k) * 56); g.globalAlpha = 0.55 + k * 0.45; g.scale(1.1, 1.1); veRuaVang(g, { t }); g.restore();
      if (k > 0.4) { g.save(); g.translate(120, -150); g.rotate(-0.26); vat(g, 'guomthuanthien', 0, 0, { dai: 150, sang: (k - 0.4) * 1.2 }); g.restore(); }
      g.globalAlpha = 0.6; g.fillStyle = '#dff0ec'; for (let i = 0; i < 3; i++) kh(g, ell(0, 8 + i * 5, 110 + i * 46, 22 + i * 7), 'transparent', null, 3, '#cfe4e0'); g.globalAlpha = 1; }, { ten: 'rua' }),
    v(-700, 1300, (g) => cay(g, 'lieu', { cao: 520, seed: 3 }), { ten: 'lieuT', bong: 120, lay: 1 }),
    v(760, 1380, (g) => cay(g, 'lieu', { cao: 500, seed: 6 }), { ten: 'lieuP', bong: 120, lay: 1 }),
    v(-320, 620, (g) => { kh(g, R(-120, -26, 240, 26, 4), '#8a8478', (g) => daTang(g, 240, 26, '#8a8478', 2), 3); }, { ten: 'bokè' }),
    cv('co', 620, 1150, { bong: 40, khi: NGAY }), cv('chim', -500, 1500, { y: 760, bay: 1, khi: NGAY })],
  den: demL([{ x: 0, y: 900, z: 1400, r: 1600, loai: 'trang', m: 0.6 }]),
  dienanh: { suong: 0.4, no: 0.14 },
  goc: { toan: { x: 0, y: 220, z: -560, f: 1070, hor: 600 }, trung: { x: -40, y: 192, z: 220, f: 1210, hor: 590 }, can: { x: 200, y: 170, z: 520, f: 1340, hor: 580 },
    ho: { x: 0, y: 250, z: 560, f: 1140, hor: 552 }, rua: { x: -150, y: 185, z: 760, f: 1250, hor: 582 }, thap: { x: 0, y: 58, z: 360, f: 1030, hor: 868 } },
  dung: { giua: [0, 420], bo: [-320, 500], rua: [-120, 760] } });

// ================= SAN DIEN LAM KINH =================
themCanh('lamkinh', { nhan: 'Sân điện Lam Kinh', nhom: 'vietco', ngoai: 1, gio: 'sang', hat: 163, xaSan: 1900, gan: 780, troi: { nui: [40, 28, 0.2] },
  san: sanDaLat('#a8a090', { o: 150 }),
  trenSan(q, { p }) { const r = rng(5); for (let i = 0; i < 22; i++) { const [x, y, s] = p((r() - 0.5) * 1600, r() * 1000); q.save(); q.translate(x, y); q.scale(s, s); reu(q, r, 90, 20); q.restore(); } },
  vat: (m) => [
    v(0, 1700, (g) => { kh(g, R(-900, -420, 1800, 420), '#9a7a52', (g) => vachGo(g, 1800, 420, '#9a7a52', { seed: 3 }), 4);
      for (let i = -4; i < 5; i++) { net(g, [[i * 200, 0], [i * 200, -420]], 34, SON); vanGo(g, i * 200 - 17, -420, 34, 420, SON, i + 5, 2.2); }
      kh(g, curve([[-170, 0, 1], [-170, -300], [0, -360, 1], [170, -300], [170, 0, 1]]), '#5a3a26', (g) => { vanGo(g, -168, -358, 336, 356, '#6a4630', 9, 2.6); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) kh(g, ell(s * 86, -48 - i * 52, 8), VANG, null, 1.8); }, 4);
      g.translate(0, -420); mai(g, 2000, 240, { loai: 'ong', dinh: 0.62, cong: 0.6 }); }, { ten: 'dien', bong: 480 }),
    v(0, 1480, (g, q, K) => bacThem(g, K, 560, 4, 28, 54, '#b0a894'), { ten: 'them' }),
    ...[-1, 1].map((s) => v(s * 420, 1300, (g) => { kh(g, curve([[-60, 0, 1], [-50, -70], [-20, -110], [20, -120, 1], [56, -74], [62, 0, 1]]), '#9a948a', (g) => daTang(g, 130, 120, '#9a948a', s + 4), 3.6);
      kh(g, ell(0, -126, 26, 20), '#9a948a', (g) => { g.fillStyle = '#6f6a62'; g.fill(ell(-8, -130, 5)); g.fill(ell(10, -130, 5)); }, 2.6); }, { ten: 'nghe' + s, bong: 90 })),
    ...[-1, 1].map((s) => v(s * 700, 1100, (g) => vat(g, 'conghia', 0, 0, { cao: 440, w: 150, caoCo: 150, t: M.t || 0, chu: s > 0 ? '黎' : '順' }), { ten: 'co' + s })),
    v(0, 900, (g) => { kh(g, R(-130, -48, 260, 48, 5), '#6a3a2a', (g) => vanGo(g, -128, -46, 256, 44, '#6a3a2a', 5, 2.2), 3.4); d('luhuong', 0, -48, { s: 1.1 }); }, { ten: 'huongan', bong: 80 }),
    ...[[-300, 700], [300, 700]].map(([x, z], i) => v(x, z, (g) => { net(g, [[0, 0], [0, -200]], 12, GO2); kh(g, ell(0, -220, 26, 30), '#e8c868', null, 2.6); }, { ten: 'den' + i, bong: 50 })),
    ...[[-1100, 1500], [1120, 1600]].map(([x, z], i) => v(x, z, (g) => cay(g, 'da', { cao: 560, seed: i + 4 }), { ten: 'cay' + i, bong: 130, lay: 0.7 }))],
  den: demL([{ x: 0, y: 240, z: 860, r: 700, loai: 'dau' }, { x: -200, y: 900, z: 1400, r: 1500, loai: 'trang', m: 0.6 }]),
  dienanh: { suong: 0.26, no: 0.12 },
  goc: { toan: { x: 0, y: 220, z: -460, f: 1070, hor: 600 }, trung: { x: -40, y: 194, z: 260, f: 1200, hor: 590 }, can: { x: 200, y: 172, z: 560, f: 1340, hor: 580 },
    dien: { x: 0, y: 220, z: 920, f: 1160, hor: 566 }, thap: { x: 0, y: 60, z: 420, f: 1040, hor: 856 } },
  dung: { giua: [0, 520], them: [0, 1300], huongan: [0, 760], trai: [-300, 620], phai: [300, 620] } });
