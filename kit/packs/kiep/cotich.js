// cotich.js — co tich Viet: Thach Sanh – Ly Thong, Mai An Tiem, Tam Cam, Son Tinh – Thuy Tinh, cay tre tram dot.
// Tao hinh bam theo tranh truyen co tich Viet Nam (ao canh nau, bui toc duoi, toc trai dao, khan mo qua).
// Tu lieu: references/tu-lieu-cotich.md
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
import { themToc } from './toc.js';
import { themPhu, beRong } from './ao.js';
import { themDoHoa } from './dohoa.js';
import { themCanh, M } from './may.js';
import { go, cot, tuongDat, vachGo, vachLa, reu, coBui, sanGach, sanGo, sanDat, sanDaLat, sanCo, duongMon, matNuoc, songNuoc } from './chatlieu.js';
import { hop, mai } from './nha.js';
import { cay, bui, hangCay, luyTre, tan, lua, sen } from './cay.js';
import { nguoiXa } from './do5.js';
import { d, dd, cv, v, vd, goc4, CU, MOI, DEM, NGAY } from './dung.js';
import { datDap, daTang } from './vietsu-aulac.js';

const T = themVat, GO2 = '#6b4a30', NAU = '#7a5230', XANH = '#2f7a5a', DO = '#c23a2c', VANG = '#d8b24a';

// ======================= 1. DO VAT =======================
T('riu', (g, o = {}) => { const L = o.dai || 220;                     // riu tieu phu
  net(g, [[0, 0], [-10, -L]], 11, INK); net(g, [[0, 0], [-10, -L]], 7, '#7a5a3c');
  g.save(); g.translate(-10, -L);
  // luoi riu: hep o cuong, loe ra va cong o luoi cat
  kh(g, curve([[-4, -16, 1], [-34, -30], [-64, -52, 1], [-88, -44], [-96, 0, 1], [-88, 44], [-64, 52, 1], [-34, 30], [-4, 16, 1]]), '#9aa3aa', (g) => {
    kh(g, curve([[-74, -48, 1], [-92, 0], [-74, 48, 1], [-62, 0]]), '#eaf0f4', null, 0);
    net(g, [[-24, -20], [-24, 20]], 3.4, '#767e86', 0.8); net(g, [[-52, -40], [-52, 40]], 2.6, '#8d969c', 0.45); }, 3.6);
  kh(g, R(-18, -26, 26, 52, 5), '#5a4a38', (g) => { for (let i = 0; i < 3; i++) net(g, [[-16, -16 + i * 16], [6, -18 + i * 16]], 3, '#7a6448', 0.7); }, 2.8); g.restore(); });
T('gocay', (g, o = {}) => { const r0 = o.r || 90, H = o.cao || 120;     // goc cay bi don, con tro len khoi dat
  for (let i = 0; i < 5; i++) { const s2 = i < 2 ? -1 : 1, x = s2 * (r0 * 0.62 + (i % 3) * r0 * 0.34);   // re banh ve
    kh(g, curve([[x - 30, 16, 1], [x - 6, -6], [x + 30, 18, 1], [x, 24]]), '#7a5a3c', null, 2.8); }
  kh(g, curve([[-r0, -H, 1], [-r0 * 1.12, -H * 0.4], [-r0 * 0.88, 14, 1], [r0 * 0.88, 14], [r0 * 1.12, -H * 0.4], [r0, -H, 1]]), '#8a6a44', (g) => { const r = rng(2);
      for (let i = 0; i < 16; i++) { const x = (r() - 0.5) * r0 * 1.9; net(g, [[x, -H + 6], [x + 5, 10]], 2.6, '#6b5236', 0.55); }
      g.globalAlpha = 0.3; g.fillStyle = '#5f4a30'; g.fillRect(r0 * 0.3, -H, r0, H + 16); g.globalAlpha = 1; }, 3.6);
  kh(g, ell(0, -H, r0, r0 * 0.34), '#d8b878', (g) => { for (let i = 1; i < 6; i++) kh(g, ell(0, -H, r0 * (1 - i * 0.165), r0 * 0.34 * (1 - i * 0.165)), 'transparent', null, 2, '#b89560');
      for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + 0.4; net(g, [[0, -H], [Math.cos(a) * r0 * 0.9, -H + Math.sin(a) * r0 * 0.3]], 2, '#b89560', 0.55); } }, 3.4); });
T('duahau', (g, o = {}) => { const r0 = o.r || 70, k = o.k || 'tron';   // qua dua hau: tron | bo | mieng
  if (k === 'tron') { kh(g, ell(0, 0, r0, r0 * 0.88), '#2f7a3a', (g) => { for (let i = -2; i < 3; i++) kh(g, curve([[i * r0 * 0.36, -r0 * 0.86, 1], [i * r0 * 0.36 + r0 * 0.1, 0], [i * r0 * 0.36, r0 * 0.86, 1]]), 'transparent', null, 5, '#1f5528'); }, 3.6);
    kh(g, curve([[0, -r0 * 0.88, 1], [8, -r0 * 1.04], [-6, -r0 * 1.16, 1]]), '#5a7a32', null, 2.4); return; }
  if (k === 'bo') { kh(g, curve([[-r0, 0, 1], [-r0 * 0.7, -r0 * 0.8], [0, -r0 * 0.98, 1], [r0 * 0.7, -r0 * 0.8], [r0, 0, 1]]), '#2f7a3a', (g) => {
      kh(g, curve([[-r0 * 0.9, 0, 1], [-r0 * 0.64, -r0 * 0.72], [0, -r0 * 0.88, 1], [r0 * 0.64, -r0 * 0.72], [r0 * 0.9, 0, 1]]), '#eef0d8', null, 0);
      kh(g, curve([[-r0 * 0.8, 0, 1], [-r0 * 0.56, -r0 * 0.64], [0, -r0 * 0.78, 1], [r0 * 0.56, -r0 * 0.64], [r0 * 0.8, 0, 1]]), '#d8323a', (g) => { const r = rng(3); for (let i = 0; i < 12; i++) kh(g, ell((r() - 0.5) * r0 * 1.3, -r() * r0 * 0.6, 4.4, 6), '#2a2420', null, 1.2); }, 0); }, 3.6); return; }
  kh(g, curve([[-r0, 0, 1], [0, -r0 * 0.66], [r0, 0, 1]]), '#2f7a3a', (g) => {
    kh(g, curve([[-r0 * 0.9, -r0 * 0.07, 1], [0, -r0 * 0.6], [r0 * 0.9, -r0 * 0.07, 1]]), '#eef0d8', null, 0);
    kh(g, curve([[-r0 * 0.78, -r0 * 0.14, 1], [0, -r0 * 0.54], [r0 * 0.78, -r0 * 0.14, 1]]), '#d8323a', (g) => { const r = rng(5); for (let i = 0; i < 8; i++) kh(g, ell((r() - 0.5) * r0 * 1.2, -r() * r0 * 0.34 - 4, 4, 5.6), '#2a2420', null, 1.1); }, 0); }, 3.4); });
T('ganhcui', (g, o = {}) => { const w = o.w || 150, r = rng(o.seed || 3);   // bo cui buoc day
  for (let i = 0; i < 11; i++) { const a = -0.42 + i * 0.085, L = w * (0.76 + (i % 3) * 0.09), y = -4 - (i % 4) * 7;
    g.save(); g.rotate(a * 0.5); net(g, [[-L / 2, y], [L / 2, y - 5]], 11, INK); net(g, [[-L / 2, y], [L / 2, y - 5]], 7.4, i % 2 ? '#7a5a3c' : '#8c6a44'); g.restore(); }
  kh(g, R(-13, -46, 26, 54, 5), '#9a7a44', (g) => { for (let i = 0; i < 3; i++) net(g, [[-13, -36 + i * 16], [13, -38 + i * 16]], 3, '#7a5e34', 0.7); }, 2.6); });
T('dontre', (g, o = {}) => { const L = o.dai || 300; net(g, [[-L / 2, 0], [L / 2, -6]], 11, '#b9a35c'); for (let i = 1; i < 5; i++) kh(g, ell(-L / 2 + i * L / 5, -i * 1.2, 6, 8), '#9a8646', null, 2); });
T('caytretramdot', (g, o = {}) => { const h = o.cao || 460, n = o.n || 9, t = o.t || 0;   // cay tre nhieu dot, dot lech mau
  for (let i = 0; i < n; i++) { const y = -i * (h / n), w = 26 - i * 0.8, lac = Math.sin(t * 1.2 + i * 0.5) * i * 0.8;
    kh(g, R(-w / 2 + lac, y - h / n, w, h / n), i % 3 === 0 ? '#9ab85a' : '#7fa348', (g) => net(g, [[-w / 2 + lac + 3, y - h / n + 6], [-w / 2 + lac + 3, y - 6]], 2.4, '#5f7f34', 0.6), 3);
    kh(g, ell(lac, y - h / n, w * 0.56, 5), '#6f9240', null, 2.2); }
  for (let i = 0; i < 4; i++) { const y = -h + i * 22, s2 = i % 2 ? 1 : -1; kh(g, curve([[0, y, 1], [s2 * 60, y - 26], [s2 * 110, y - 14, 1], [s2 * 56, y - 6]]), '#7fa348', null, 2.4); } });
T('hainguoi', (g, o = {}) => { const r0 = o.r || 40; kh(g, ell(0, 0, r0, r0 * 0.5), '#d8cdb0', null, 3); });  // chiec hai / giay thua
T('yemdao', (g, o = {}) => { const w = o.w || 70; kh(g, curve([[-w / 2, -w * 0.6, 1], [w / 2, -w * 0.6, 1], [0, w * 0.5, 1]]), DO, (g) => net(g, [[-w * 0.3, -w * 0.4], [w * 0.3, -w * 0.4]], 3, VANG, 0.7), 3); });
T('hudat', (g, o = {}) => { const r0 = o.r || 54; kh(g, curve([[-r0 * 0.6, -r0 * 1.5, 1], [-r0, -r0 * 0.8], [-r0 * 0.9, 0, 1], [r0 * 0.9, 0], [r0, -r0 * 0.8], [r0 * 0.6, -r0 * 1.5, 1]]), '#8a6a4a', (g) => { net(g, [[-r0 * 0.95, -r0 * 0.6], [r0 * 0.95, -r0 * 0.6]], 4, '#6a5038', 0.7); }, 3.4);
  kh(g, ell(0, -r0 * 1.5, r0 * 0.6, r0 * 0.2), '#6a5038', null, 2.6); });
T('xuongca', (g, o = {}) => { const L = o.dai || 90; net(g, [[-L / 2, 0], [L / 2, 0]], 3.4, '#e6e0cc'); for (let i = 0; i < 7; i++) { const x = -L / 2 + 10 + i * (L - 24) / 6; net(g, [[x, -14], [x, 14]], 2.4, '#e6e0cc'); } kh(g, ell(-L / 2 - 8, 0, 10, 9), '#e6e0cc', (g) => kh(g, ell(-L / 2 - 10, -2, 2.4), '#2a2420', null, 1), 2.2); });
T('thuyenmui', (g, o = {}) => { const L = o.dai || 220, t = o.t || 0; g.save(); g.translate(0, Math.sin(t * 1.1) * 3);
  kh(g, curve([[-L / 2, -26, 1], [-L * 0.46, -48], [0, -40, 1], [L * 0.46, -48], [L / 2, -26, 1], [L * 0.3, 14], [-L * 0.3, 14]]), '#8a6a44', (g) => { vanGo(g, -L / 2, -34, L, 46, '#8a6a44', 4, 2.4); }, 3.4);
  kh(g, R(-20, -40, 40, 16, 3), '#6b4a30', null, 2.2); g.restore(); });
T('nuicao', (g, o = {}) => { const h = o.cao || 400, w = o.w || 460;    // nui Tan Vien ba dinh
  kh(g, curve([[-w / 2, 0, 1], [-w * 0.34, -h * 0.5], [-w * 0.2, -h * 0.72], [-w * 0.08, -h * 0.66], [0, -h, 1], [w * 0.1, -h * 0.64], [w * 0.22, -h * 0.74], [w * 0.36, -h * 0.48], [w / 2, 0, 1]]), '#8a8a7c', (g) => { daTang(g, w, h, '#8a8a7c', o.seed || 3);
    kh(g, curve([[-w * 0.22, -h * 0.7, 1], [0, -h * 0.93], [w * 0.24, -h * 0.72, 1]]), '#9a9a8c', null, 0);
    for (let i = 0; i < 14; i++) { const r = rng((o.seed || 3) * 7 + i), u = (r() - 0.5) * 1.5, yy = -h * (0.1 + r() * 0.42);
      g.globalAlpha = 0.5; kh(g, ell(u * w * 0.5, yy, w * 0.045, h * 0.028), '#5f7a48', null, 0); g.globalAlpha = 1; } }, 4); });
T('nuocdang', (g, o = {}) => { const w = o.w || 1200, t = o.t || 0, k = o.k ?? 0.5;   // nuoc dang len tung dot
  g.save(); g.fillStyle = '#3f6a84'; g.fillRect(-w / 2, -k * 400, w, k * 400 + 20);
  g.fillStyle = '#5f8ea8'; for (let i = 0; i < 5; i++) { const y = -k * 400 + i * 24; g.globalAlpha = 0.5 - i * 0.07;
    g.beginPath(); g.moveTo(-w / 2, y); for (let x = -w / 2; x <= w / 2; x += 44) g.lineTo(x, y - Math.sin(x / 110 + t * 2.4 + i) * 13); g.lineTo(w / 2, y + 30); g.lineTo(-w / 2, y + 30); g.fill(); }
  g.globalAlpha = 0.85; g.fillStyle = '#eaf4f6'; for (let i = 0; i < 16; i++) { const r = rng(i + 2), x = (r() - 0.5) * w, kk = ((t * 1.2 + r()) % 1);
    g.globalAlpha = 0.6 * (1 - kk); g.fill(ell(x, -k * 400 - kk * 60, 26 + kk * 30, 7)); } g.restore(); });

// ======================= 2. CON VAT =======================
themConVat('quakhoang', (g, o = {}) => { const t = o.t || 0, c = '#2e2a30';   // con qua
  kh(g, curve([[-46, -36, 1], [-26, -62], [12, -62], [40, -38, 1], [32, -10], [-8, -4, 1], [-44, -14]]), c, (g) => net(g, [[-26, -34], [16, -30]], 2.4, '#4a444c', 0.7), 3.4);
  kh(g, curve([[-46, -36, 1], [-82, -22], [-92, -6, 1], [-50, -16]]), c, null, 2.6);
  kh(g, ell(44, -56, 15, 13), c, (g) => { g.fillStyle = '#e8e2d0'; g.fill(ell(48, -59, 3)); }, 2.6);
  kh(g, curve([[58, -56, 1], [80, -52], [58, -48, 1]]), '#7a6a3a', null, 2);
  for (const x of [-10, 12]) { net(g, [[x, -4], [x, 12]], 4, '#5a4a30'); net(g, [[x - 6, 12], [x + 7, 12]], 3.4, '#5a4a30'); } });
themConVat('cabong', (g, o = {}) => { const t = o.t || 0, q = Math.sin(t * 3) * 0.14;   // ca bong
  g.save(); g.rotate(q); kh(g, curve([[-56, 0, 1], [-20, -26], [26, -22], [54, 0, 1], [26, 22], [-20, 26]]), '#5a6a74', (g) => { g.fillStyle = '#8fa0aa'; g.fill(ell(-4, 8, 40, 11)); net(g, [[-20, -8], [24, -6]], 2.4, '#44525c', 0.6); }, 3.4);
  kh(g, curve([[-56, 0, 1], [-86, -22], [-80, 0, 1], [-86, 22]]), '#5a6a74', null, 2.6);
  kh(g, ell(40, -6, 5), '#e8e2d0', (g) => kh(g, ell(41, -6, 2), '#2a2420', null, 1), 1.8); g.restore(); });
themConVat('chimvang', (g, o = {}) => { const t = o.t || 0, c = o.mau || '#e0a93c';   // chim phuong tha hat
  const f = Math.sin(t * 7);
  kh(g, curve([[-34, -26, 1], [-14, -46], [16, -44], [36, -26, 1], [28, -6], [-6, -2, 1], [-32, -8]]), c, null, 3);
  kh(g, curve([[-6, -36, 1], [-26, -58 - f * 22], [10, -52 - f * 14, 1]]), sang(c, 0.2), null, 2.4);
  kh(g, ell(38, -40, 12, 11), c, (g) => { g.fillStyle = '#2a2420'; g.fill(ell(42, -43, 2.2)); }, 2.4);
  kh(g, curve([[48, -40, 1], [66, -37], [48, -34, 1]]), '#b5322c', null, 2);
  kh(g, curve([[-34, -26, 1], [-74, -14], [-80, 0, 1], [-38, -8]]), c, null, 2.4); });

// ======================= 3. TOC, MU, PHU =======================
// bui toc tren dinh, duoi toc xoa sau gay (kieu Thach Sanh trong tranh truyen)
themToc('sau', 'buiduoi', (g, v, gn, y, L) => { const c = v.tocC || '#241c1e';
  if (gn === 'lg') { kh(g, curve([[-26, -6, 1], [-30, 30], [-14, 72], [0, 84, 1], [16, 70], [30, 28], [26, -6, 1]]), c, (g) => { for (let i = -4; i < 5; i++) net(g, [[i * 6, 4], [i * 7, 74]], 1.4, mix(c, '#fff', 0.18), 0.5); }, 3.4); return; }
  const s2 = gn === 'ng' ? -1 : 1, x0 = gn === 'ng' ? -40 : -(y || 0) * 34 - 14;
  kh(g, curve([[x0 - 14, -4, 1], [x0 - 26, 34], [x0 - 14, 76], [x0 + 4, 88, 1], [x0 + 16, 60], [x0 + 14, 14, 1]]), c, (g) => { for (let i = 0; i < 4; i++) net(g, [[x0 - 12 + i * 7, 6], [x0 - 10 + i * 8, 78]], 1.4, mix(c, '#fff', 0.2), 0.5); }, 3.2);
  const bx = x0 * 0.3 + 4;
  kh(g, curve([[bx - 22, -46, 1], [bx - 18, -62], [bx, -70, 1], [bx + 18, -62], [bx + 22, -46, 1]]), c, null, 0);
  kh(g, ell(bx, -66, 19, 17, 0.15), c, (g) => { for (let i = -2; i < 3; i++) net(g, [[bx + i * 6, -78], [bx + 2 + i * 5, -54]], 1.4, mix(c, '#fff', 0.2), 0.5); }, 3);
  kh(g, R(bx - 14, -56, 30, 9, 4), '#b5322c', null, 2.2);
  kh(g, curve([[bx + 13, -64, 1], [bx + 34, -46], [bx + 28, -14, 1], [bx + 12, -36]]), c, null, 2.6); });
themToc('truoc', 'buiduoi', (g, v, gn, X) => { const c = v.tocC || '#241c1e'; if (gn === 'lg') return;
  kh(g, curve([[-47, 2, 1], [-44, -18], [-30, -28, 1], [-10 + X, -22], [8 + X, -30, 1], [28, -24], [44, -18], [47, 2, 1], [40, -12], [20 + X, -20, 1], [0 + X, -14], [-24, -16, 1], [-40, -8]]), c, (g) => { for (let i = -5; i < 6; i++) net(g, [[i * 8 + X * 0.4, -24], [i * 9 + X * 0.5, -2]], 1.4, mix(c, '#fff', 0.2), 0.5); }, 3.2);
  kh(g, R(-46, -6, 92, 11, 5), '#b5322c', (g) => net(g, [[-40, -1], [40, -1]], 2, '#8a2420', 0.6), 2.4); });
themMu('khanmoqua', { truoc(g, v) { const c = v.muC || '#6a2a2a';     // khan mo qua / khan dong Ly Thong
  kh(g, curve([[-44, -44, 1], [-48, -74], [0, -92, 1], [48, -74], [44, -44, 1]]), c, (g) => { for (let i = 0; i < 3; i++) net(g, [[-46, -52 - i * 13], [46, -56 - i * 13]], 3.4, sang(c, 0.18), 0.7); }, 3.4);
  kh(g, curve([[-12, -88, 1], [0, -102], [12, -88, 1]]), c, null, 2.6); } });
themMu('khanbuoc', { truoc(g, v) { const c = v.muC || '#3a5a4a';      // khan buoc tran (vo Mai An Tiem)
  kh(g, R(-46, -58, 92, 16, 4), c, (g) => net(g, [[-44, -50], [44, -50]], 2.6, sang(c, 0.22), 0.7), 3);
  kh(g, curve([[42, -56, 1], [62, -48], [56, -30, 1], [40, -42]]), c, null, 2.4); } });
themPhu('khoacvai', (g, v, bo, c, o) => { if (c.lung) return; const w = beRong(v, 20) + 6;   // tam vai vat cheo vai (Mai An Tiem)
  kh(g, curve([[-w, -14, 1], [-w * 0.3, -22], [w * 0.5, 44], [w * 0.8, 96, 1], [w * 0.4, 102], [-w * 0.2, 40], [-w, 4, 1]]), o.mau || '#3f5a8a', (g) => net(g, [[-w * 0.6, -4], [w * 0.5, 74]], 4, mix(o.mau || '#3f5a8a', '#fff', 0.2), 0.5), 3.2); });
themPhu('aokhongtay', (g, v, bo, c, o) => { if (c.lung) return; const w = beRong(v, 16) + 14;  // ao canh khong tay (Thach Sanh)
  kh(g, curve([[-w, -10, 1], [0, -18], [w, -10, 1], [w - 4, 92, 1], [0, 100], [-w + 4, 92, 1]]), o.mau || '#4a2d1a', (g) => {
    kh(g, curve([[-w * 0.44, -14, 1], [0, 46], [w * 0.44, -14, 1], [w * 0.2, -16], [0, 22], [-w * 0.2, -16]]), mix(o.mau || '#4a2d1a', '#000', 0.3), null, 0); }, 3.2);
  kh(g, curve([[-w - 2, 56, 1], [w + 2, 56, 1], [w, 74, 1], [-w, 74, 1]]), '#5a3a22', (g) => { kh(g, ell(0, 65, 13, 11), '#4a2f1c', null, 2); }, 2.6); });

// ======================= 4. TU THE =======================
themThe('vacriu', (t) => ({ rig: 'S', nga: 0.1, hy: -90, cP: [-26, -10], cT: [22, -10], bP: -0.62, bT: 0.26, tP: [36, -140], tT: [-28, -92], banP: 'nam', banT: 'buong',
  vat: (g) => { g.save(); g.translate(40, -142); g.rotate(-2.42); vat(g, 'riu', 0, 0, { dai: 200 }); g.restore(); } }));
themThe('bonriu', (t) => { const k = (Math.sin(t * 2.2) + 1) / 2; return { rig: 'S', nga: 0.3, hy: -84, cP: [-32, -10], cT: [26, -10], bP: -0.4 + k * 1.1, bT: 0.3 + k * 0.8, tP: [40, -160 + k * 100], tT: [12, -140 + k * 94], banP: 'nam', banT: 'nam', khom: 0.1 + k * 0.2, bc: 'canrang',
  vat: (g) => { g.save(); g.translate(40, -158 + k * 100); g.rotate(lerp(-1.3, 1.1, em(k))); vat(g, 'riu', 0, 0, { dai: 200 }); g.restore(); } }; });
themThe('canmieng', (t) => ({ rig: 'S', nga: 0.08, hy: -88, cP: [-24, -10], cT: [20, -10], bP: -0.78, bT: 0.3, tP: [40, -150], tT: [-16, -96], banP: 'nam', banT: 'buong', dau: -0.04, bc: 'vui',
  vat: (g) => { g.save(); g.translate(48, -156); g.rotate(0.5); vat(g, 'duahau', 0, 0, { r: 34, k: 'mieng' }); g.restore(); } }));
themThe('omdua', () => ({ rig: 'S', nga: 0.14, hy: -84, cP: [-28, -10], cT: [24, -10], bP: -0.3, bT: 0.28, tP: [40, -98], tT: [-6, -92], banP: 'om', banT: 'om', khom: 0.14,
  vat: (g) => { g.save(); g.translate(16, -104); vat(g, 'duahau', 0, 0, { r: 50 }); g.restore(); } }));
themThe('gieohat', (t) => { const k = (Math.sin(t * 1.8) + 1) / 2; return { rig: 'S', nga: 0.26, hy: -76, cP: [-26, -8], cT: [22, -8], bP: -0.2 - k * 0.4, bT: 0.28, tP: [40, -96 - k * 24], tT: [8, -74], banP: 'mo', banT: 'nam', khom: 0.24, dau: 0.26 }; });
themThe('chomsay', () => ({ rig: 'S', nga: 0.34, hy: -56, cP: [-30, -6], cT: [24, -6], bP: -0.3, bT: 0.32, tP: [36, -62], tT: [8, -56], banP: 'mo', banT: 'mo', quy: 0.9, khom: 0.4, dau: 0.46, bc: 'buon' }));
themThe('vongcay', (t) => ({ rig: 'S', nga: 0.1, hy: -88, cP: [-24, -10], cT: [20, -10], bP: -1.3, bT: -1.2, tP: [24, -214 + Math.sin(t * 1.4) * 4], tT: [-20, -214 + Math.cos(t * 1.4) * 4], banP: 'nam', banT: 'nam', dau: -0.4, bc: 'nguong' }));
themThe('ganhdon', (t) => { const q = Math.sin(t * 2.4) * 4; return { rig: 'S', nga: 0.1, hy: -88, cP: [-24, -10], cT: [20, -10], bP: -0.66, bT: 0.3, tP: [34, -152 + q * 0.3], tT: [-20, -96], banP: 'nam', banT: 'buong', khom: 0.08,
  vat: (g) => { g.save(); g.translate(0, -148 + q); g.rotate(-0.05); vat(g, 'dontre', 0, 0, { dai: 320 });
    for (const s of [-1, 1]) { net(g, [[s * 140, -4], [s * 140, 40]], 3, '#8a7a50'); g.save(); g.translate(s * 140, 54); vat(g, 'ganhcui', 0, 0, { w: 110, seed: s + 4 }); g.restore(); } g.restore(); } }; });
themThe('chithang', () => ({ rig: 'S', nga: 0.1, hy: -90, cP: [-24, -10], cT: [20, -10], bP: -0.8, bT: 0.3, tP: [54, -162], tT: [-14, -92], banP: 'chi', banT: 'nam', bc: 'ngaonghe' }));
themThe('danbau', (t) => ({ rig: 'S', nga: 0.18, hy: -64, cP: [-24, -8], cT: [20, -8], bP: -0.26, bT: 0.34, tP: [36, -78], tT: [2, -70], banP: 'chi', banT: 'nam', quy: 1, khom: 0.2, dau: 0.2,
  vat: (g) => { g.save(); g.translate(8, -62); net(g, [[-70, 0], [84, -6]], 7, '#8a6a44'); net(g, [[-66, -6], [80, -12]], 2, '#e8e2d0'); kh(g, ell(-78, 2, 12, 10), '#6b4a30', null, 2.2); g.restore(); } }));

// ======================= 5. THE DOI =======================
themDoi('duhen', (t, o, q) => { q.dat(-78, 1, 78, -1);                 // Ly Thong du Thach Sanh
  return { A: { p: { rig: 'S', nga: 0.12, hy: -92, cP: [-24, -10], cT: [20, -10], bP: -0.18, bT: 0.9, tP: q.sA([34, -100]), tT: q.sA([56, -144]), banP: 'nam', banT: 'dua' }, m: { xoay: 0.46, bc: 'vui' } },
    B: { p: { rig: 'S', nga: 0.08, hy: -94, cP: [22, -10], cT: [-18, -10], bP: 0.2, bT: -0.2, tP: q.sB([-34, -104]), tT: q.sB([-10, -92]), banP: 'nam', banT: 'nam' }, m: { xoay: -0.46, bc: 'nghingo' } } }; });
themDoi('chiadua', (t, o, q) => { q.dat(-72, 1, 72, -1);               // chia mieng dua
  return { A: { p: { rig: 'S', nga: 0.12, hy: -86, cP: [-24, -10], cT: [20, -10], bP: -0.2, bT: 0.7, tP: q.sA([32, -96]), tT: q.sA([48, -132]), banP: 'nam', banT: 'dua' }, m: { xoay: 0.44, bc: 'vui' } },
    B: { p: { rig: 'S', nga: 0.1, hy: -62, cP: [20, -8], cT: [-16, -8], bP: 0.26, bT: -0.7, tP: q.sB([-30, -80]), tT: q.sB([-44, -108]), banP: 'nam', banT: 'mo', s: 0.78 }, m: { xoay: -0.44, bc: 'vui' } },
    giua: ((g) => { g.save(); g.translate(0, -118); vat(g, 'duahau', 0, 0, { r: 36, k: 'mieng' }); g.restore(); }) }; });
themDoi('chongnuoc', (t, o, q) => { const k = Math.sin(t * 3.2); q.dat(-96, 1, 96, -1);   // Son Tinh – Thuy Tinh doi dau
  return { A: { p: { rig: 'S', nga: 0.2, hy: -96, cP: [-28, -10], cT: [24, -10], bP: -1.2, bT: 0.3, tP: q.sA([40, -208 + k * 8]), tT: q.sA([14, -96]), banP: 'mo', banT: 'nam' }, m: { xoay: 0.48, bc: 'quyet' } },
    B: { p: { rig: 'S', nga: 0.2, hy: -96, cP: [28, -10], cT: [-24, -10], bP: 1.2, bT: -0.3, tP: q.sB([-40, -208 - k * 8]), tT: q.sB([-14, -96]), banP: 'mo', banT: 'nam' }, m: { xoay: -0.48, bc: 'gian' } },
    giua: ((g) => { g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.6 + Math.abs(k) * 0.3;
      g.fillStyle = rg(g, 0, -190, 130, [0, '#ffffff'], [0.4, '#8fd4ff99'], [1, '#8fd4ff00']); g.fillRect(-150, -320, 300, 260); g.restore();
      for (let i = 0; i < 5; i++) { const a = -1.2 + i * 0.6; net(g, [[0, -190], [Math.cos(a) * 80, -190 + Math.sin(a) * 80]], 4, '#cfe8ff', 0.7); } }) }; });

// ======================= 6. BIEU CAM, CAN =======================
BIEUCAM.ngaynghe = { ...BIEUCAM.thuong, may: 0.4, mo: 1, cong: 0.3, nhinY: -0.14 };
BIEUCAM.tinhranh = { ...BIEUCAM.vui, may: 0.3, nheo: 0.4, cong: 0.6, mep: 0.9, nhinX: 0.4 };
BIEUCAM.tuituy = { ...BIEUCAM.buon, may: -0.6, nheo: 0.5, cong: -0.6, le: 0.6, nhinY: 0.3 };
const AO6 = { mau: '#6b4228', van: null, gau: '#e4dcc6' };
themCan('camriu', (g, o) => { const r = Math.sin(o.t * 0.9) * 2.6;
  g.save(); g.translate(50, 40 + r); g.rotate(0.3); g.scale(1.7, 1.7); vat(g, 'riu', 0, 60, { dai: 280 }); g.restore();
  tayCan(g, 'nam', { x: -120, y: 170 + r, goc: -0.12, s: 1.2, da: o.da, gia: o.gia, ao: { ...AO6, ...o.ao } }); });
themCan('cammieng', (g, o) => { const r = Math.sin(o.t * 0.8) * 5;
  g.save(); g.translate(30, 10 + r); g.rotate(0.16); g.scale(3.2, 3.2); vat(g, 'duahau', 0, 0, { r: 52, k: 'mieng' }); g.restore();
  tayCan(g, 'nang', { x: -174, y: 170 + r, goc: 0.1, s: 1.16, da: o.da, gia: o.gia, ao: { ...AO6, mau: '#2f7a5a', ...o.ao } }); });
themCan('gieohatdua', (g, o) => { const k = (Math.sin(o.t * 1.6) + 1) / 2;
  tayCan(g, 'mo', { x: -60, y: 60, goc: 0.5, s: 1.3, da: o.da, gia: o.gia, ao: { ...AO6, mau: '#3f5a8a', ...o.ao } });
  for (let i = 0; i < 7; i++) { const kk = ((k + i / 7) % 1); kh(g, ell(30 + i * 24, 90 + kk * 220, 7, 10, 0.4), '#2a2420', null, 1.6); } });
themCan('batcabong', (g, o) => { g.save(); g.translate(20, 40); g.scale(1.8, 1.8); conVat(g, 'cabong', 0, 0, { t: o.t }); g.restore();
  tayCan(g, 'ngua', { x: -170, y: 160, goc: -0.2, s: 1.26, da: o.da, gia: o.gia, ao: { ...AO6, mau: '#5a6a4a', ...o.ao } });
  tayCan(g, 'ngua', { x: 186, y: 176, goc: Math.PI + 0.2, lat: -1, s: 1.26, da: o.da, gia: o.gia, ao: { ...AO6, mau: '#5a6a4a', ...o.ao } }); });
themVatGan('duahau', 'Quả dưa hấu', 'gom', (g, o, cu) => { g.save(); g.translate(-120, 110); g.scale(2.3, 2.3); vat(g, 'duahau', 0, 0, { r: 86 }); g.restore();
  g.save(); g.translate(170, 140); g.scale(2.1, 2.1); vat(g, 'duahau', 0, 0, { r: 80, k: 'bo' }); g.restore(); });
themVatGan('riu', 'Rìu tiều phu', 'kimloai', (g, o, cu) => { g.save(); g.translate(40, 180); g.rotate(-0.4); g.scale(1.9, 1.9); vat(g, 'riu', 0, 0, { dai: 330 }); g.restore(); });
themVatGan('hainguoi', 'Chiếc hài', 'vai', (g, o, cu) => { g.save(); g.translate(0, 120); g.scale(3.6, 3.6); vat(g, 'hainguoi', 0, 0, { r: 70 }); g.restore(); });
themVatGan('xuongca', 'Xương cá bống', 'gom', (g, o, cu) => { g.save(); g.translate(0, 110); g.scale(3.4, 3.4); vat(g, 'xuongca', 0, 0, { dai: 170 }); g.restore(); });

// ======================= 7. VAI =======================
themVai('thachsanh', { nhom: 'cotich', nhan: 'Chàng tiều phu', nuoc: 'Cổ tích Việt', tuoi: 22, da: 3, mat: 'hamban', kmat: 'xech', kmay: 'ram', mui: 'cao', kmieng: 'rong', dang: 'dam', tuthe: 'vacriu',
  toc: { sau: 'buiduoi', truoc: 'buiduoi' },
  bo: { thuong: { ao: { k: 'doi', tay: 'tran', mau: '#6b4228', lot: '#e4dcc6', dai: 96 }, duoi: { k: 'quan', mau: '#3a2f26' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#4a2d1a' }] },
    le: { ao: { k: 'giao', tay: 'hep', mau: '#6b4228', lot: '#e4dcc6' }, duoi: { k: 'quan', mau: '#3a2f26' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#5a3a22' }] },
    tran: { ao: { k: 'doi', tay: 'tran', mau: '#4a3020', lot: '#d8cdb0', dai: 88, tt: 'rach' }, duoi: { k: 'quan', mau: '#2f2820' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#8a3f2c' }] } } });
themVai('lythong', { nhom: 'cotich', nhan: 'Người bán rượu', nuoc: 'Cổ tích Việt', tuoi: 38, da: 1, mat: 'phinh', kmat: 'loi', kmay: 'xech', mui: 'hech', kmieng: 'rong', tuthe: 'chithang',
  toc: { sau: 'buigay', truoc: 'gon' },
  bo: { thuong: { ao: { k: 'giao', tay: 'thung', mau: '#8a4234', lot: '#e4d2c0' }, duoi: { k: 'quan', mau: '#5a3028' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#4a2a22' }], dau: { mu: 'khanmoqua', muC: '#6a2a2a' } },
    le: { ao: { k: 'giao', tay: 'thung', mau: '#6a2f28', lot: '#efe2c4' }, duoi: { k: 'quan', mau: '#4a221c' }, chan: { k: 'hai', mau: '#3a2c22' }, phu: [{ k: 'daidai', mau: '#c9a03a' }], dau: { mu: 'khanmoqua', muC: '#4a1f1f' } } } });
themVai('maiantiem', { nhom: 'cotich', nhan: 'Người trồng dưa', nuoc: 'Cổ tích Việt', tuoi: 34, da: 4, mat: 'vuongco', kmat: 'hat', kmay: 'thang', mui: 'tet', kmieng: 'vua', dang: 'dam', tuthe: 'omdua',
  toc: { sau: 'xoa', truoc: 'regiua' },
  bo: { thuong: { ao: { k: 'doi', tay: 'tran', mau: '#7a6a4a', lot: '#e4dcc6', dai: 92 }, duoi: { k: 'quan', mau: '#3f5a8a' }, chan: { k: 'dat' }, phu: [{ k: 'khoacvai', mau: '#3f5a8a' }, { k: 'that', mau: '#5a4a30' }], dau: { mu: 'khanbuoc', muC: '#b5322c' } },
    le: { ao: { k: 'giao', tay: 'hep', mau: '#5a7a6a', lot: '#e4dcc6' }, duoi: { k: 'quan', mau: '#3a4a52' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#b5322c' }] } } });
themVai('vantiem', { nhom: 'cotich', nhan: 'Vợ người trồng dưa', nuoc: 'Cổ tích Việt', nu: 1, tuoi: 30, da: 2, mat: 'xoan', kmat: 'to', kmay: 'laLieu', mui: 'nho', kmieng: 'mong', tuthe: 'canmieng',
  toc: { sau: 'buito', truoc: 'regiua' },
  bo: { thuong: { ao: { k: 'giao', tay: 'thung', mau: '#2f8a6a', lot: '#e8dc8a' }, duoi: { k: 'vay', mau: '#5a6a7a' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#c9a03a' }], dau: { mu: 'khanbuoc', muC: '#2a4a3a' } },
    le: { ao: { k: 'giao', tay: 'thung', mau: '#8a6a9a', lot: '#f2e6c6' }, duoi: { k: 'vay', mau: '#4a5a6a' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#c9a03a' }] } } });
themVai('betraidao', { nhom: 'cotich', nhan: 'Bé tóc trái đào', nuoc: 'Cổ tích Việt', tuoi: 7, da: 2, mat: 'bau', kmat: 'trontho', kmay: 'ngan', mui: 'be', kmieng: 'nho', tuthe: 'canmieng',
  toc: { sau: 'traidao', truoc: 'traidao' },
  bo: { thuong: { ao: { k: 'giao', tay: 'hep', mau: '#e0a93c', lot: '#f4ecd4' }, duoi: { k: 'quan', mau: '#4a6a8a' }, chan: { k: 'dat' }, phu: [{ k: 'yemdao' }] },
    le: { ao: { k: 'giao', tay: 'thung', mau: '#b5322c', lot: '#f4ecd4' }, duoi: { k: 'quan', mau: '#3a4a5a' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#c9a03a' }] } } });
themVai('cotam', { nhom: 'cotich', nhan: 'Cô Tấm', nuoc: 'Cổ tích Việt', nu: 1, tuoi: 18, da: 0, mat: 'tronco', kmat: 'cup', kmay: 'laLieu', mui: 'nho', kmieng: 'chumchim', tuthe: 'chomsay',
  toc: { sau: 'buito', truoc: 'regiua' },
  bo: { thuong: { ao: { k: 'giao', tay: 'hep', mau: '#9aa88a', lot: '#efe8d4' }, duoi: { k: 'vay', mau: '#5a5a4a' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#7a6a4a' }], dau: { mu: 'khanvat', muC: '#6a6a56' } },
    le: { ao: { k: 'giao', tay: 'thung', mau: '#e4dcc6', lot: '#f6f0e2', van: 'hoa', vanC: '#d8a8b8' }, duoi: { k: 'vay', mau: '#b5322c' }, chan: { k: 'hai', mau: '#8a3f2c' }, phu: [{ k: 'that', mau: '#c9a03a' }] } } });
themVai('cocam', { nhom: 'cotich', nhan: 'Cô Cám', nuoc: 'Cổ tích Việt', nu: 1, tuoi: 17, da: 1, mat: 'det', kmat: 'ti', kmay: 'xech', mui: 'hech', kmieng: 'rong', tuthe: 'dung',
  toc: { sau: 'haibui', truoc: 'relech' },
  bo: { thuong: { ao: { k: 'giao', tay: 'hep', mau: '#c9a03a', lot: '#f2e6c6' }, duoi: { k: 'vay', mau: '#8a6a3a' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#b5322c' }] },
    le: { ao: { k: 'giao', tay: 'thung', mau: '#d8a8c0', lot: '#f6f0e2' }, duoi: { k: 'vay', mau: '#8a4a6a' }, chan: { k: 'hai', mau: '#8a3f2c' }, phu: [{ k: 'that', mau: '#c9a03a' }] } } });
themVai('sontinh', { nhom: 'cotich', nhan: 'Thần núi', nuoc: 'Cổ tích Việt', tuoi: 30, da: 3, mat: 'gocao', kmat: 'sau', kmay: 'kiem', mui: 'khoam', kmieng: 'vua', dang: 'dam', tuthe: 'dung',
  toc: { sau: 'xoa', truoc: 'chainguoc' },
  bo: { le: { ao: { k: 'giao', tay: 'thung', mau: '#5a7a4a', lot: '#e8dcc0', van: 'may', vanC: '#9ac48a' }, duoi: { k: 'quan', mau: '#3f5a38' }, chan: { k: 'dat' }, phu: [{ k: 'choang', mau: '#6b5a3c' }, { k: 'that', mau: '#c9a03a' }] },
    thuong: { ao: { k: 'doi', tay: 'tran', mau: '#5a7a4a', lot: '#e4dcc6', dai: 94 }, duoi: { k: 'quan', mau: '#4a5a3a' }, chan: { k: 'dat' }, phu: [{ k: 'khoacvai', mau: '#4a6a3a' }] } } });
themVai('thuytinh', { nhom: 'cotich', nhan: 'Thần nước', nuoc: 'Cổ tích Việt', tuoi: 30, da: 0, mat: 'dailoi', kmat: 'loi', kmay: 'xech', mui: 'nhon', kmieng: 'rong', dang: 'gay', tuthe: 'dung',
  toc: { sau: 'xoa', truoc: 'relech' }, tocC: '#2a3f52',
  bo: { le: { ao: { k: 'giao', tay: 'thung', mau: '#2f6a8a', lot: '#dff0f4', van: 'may', vanC: '#8fd0e4' }, duoi: { k: 'quan', mau: '#24506a' }, chan: { k: 'dat' }, phu: [{ k: 'choang', mau: '#1f4a62' }, { k: 'that', mau: '#8fd0e4' }] },
    thuong: { ao: { k: 'doi', tay: 'tran', mau: '#2f6a8a', lot: '#dff0f4', dai: 94 }, duoi: { k: 'quan', mau: '#2f5a74' }, chan: { k: 'dat' }, phu: [{ k: 'khoacvai', mau: '#1f4a62' }] } } });
themVai('tieuphugia', { nhom: 'cotich', nhan: 'Lão tiều phu', nuoc: 'Cổ tích Việt', tuoi: 68, da: 4, mat: 'gay', kmat: 'sup', kmay: 'thua', mui: 'khoam', kmieng: 'mong', rau: 'bachomdai', taiDai: 1, gia: 0.85, tuthe: 'ganhdon',
  toc: { sau: 'buigay', truoc: 'regiua' },
  bo: { thuong: { ao: { k: 'giao', tay: 'hep', mau: '#7a6a50', lot: '#dcd6bc' }, duoi: { k: 'quan', mau: '#4a4034' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#5a4030' }], dau: { mu: 'nonchoplam', muC: '#a89060' } } } });

// ======================= 8. DO HOA =======================
themDoHoa('dodaocotich', (g, t, a, tg) => { const k = clamp(t / 3);     // ban do dao hoang trong truyen dua hau
  g.fillStyle = '#e8dfc0'; g.fillRect(0, 0, 1000, 700);
  g.save(); g.globalAlpha = 0.5; g.fillStyle = '#7fa8b8'; g.fillRect(0, 0, 1000, 700); g.restore();
  kh(g, curve([[220, 520, 1], [280, 380], [430, 300], [600, 320, 1], [740, 420], [700, 540], [460, 580, 1]]), '#d8c89a', (g) => { daTang(g, 520, 280, '#d8c89a', 3); }, 4);
  const n = Math.round(clamp(k * 1.6) * 7);
  for (let i = 0; i < n; i++) { const x = 330 + (i % 4) * 90, y = 400 + Math.floor(i / 4) * 80; g.save(); g.translate(x, y); g.scale(0.5, 0.5); vat(g, 'duahau', 0, 0, { r: 70 }); g.restore(); }
  if (k > 0.8) { g.save(); g.globalAlpha = clamp((k - 0.8) * 5); g.fillStyle = '#5a4030'; g.font = '700 30px serif'; g.textAlign = 'center'; g.fillText('ĐẢO HOANG', 490, 650); g.restore(); } });
themDoHoa('ketruyen', (g, t, a, tg) => { const k = clamp(t / 2.4), ds = a.muc || ['Ngày xưa…', 'Có một người…', 'Rồi một hôm…'];
  g.fillStyle = '#efe6cc'; g.fillRect(0, 0, 1000, 700);
  g.save(); g.strokeStyle = '#c9b78a'; g.lineWidth = 7; g.strokeRect(40, 40, 920, 620); g.restore();
  g.fillStyle = '#5a4030'; g.font = '600 34px serif'; g.textAlign = 'left';
  ds.forEach((m2, i) => { if (k > i / ds.length) { g.save(); g.globalAlpha = clamp((k - i / ds.length) * 4); g.fillText('• ' + m2, 110, 200 + i * 90); g.restore(); } }); });

// ======================= 9. BOI CANH =======================
const demCT = (den) => den.map((a) => ({ khi: ['dem'], ...a }));

// ================= KHU RUNG GOC DA (Thach Sanh) =================
themCanh('rungcotich', { nhan: 'Khu rừng gốc đa', nhom: 'vietco', ngoai: 1, gio: 'sang', hat: 163, xaSan: 2050, gan: 820, troi: { nui: [40, 26, 0.2], lom: 0.5 },
  san: sanDat('#8a7a56', { day: 0.5, co: 1 }),
  trenSan(q, { p }) { duongMon(q, p, [[-120, 1600, 150], [40, 900, 180], [0, 240, 200]], '#a89468');
    const r = rng(6); for (let i = 0; i < 70; i++) { const [x, y, s2] = p((r() - 0.5) * 2000, r() * 1500); coBui(q, x, y, s2 * 0.85, r, '#6f8e46'); } },
  vat: (m) => [
    v(0, 2000, (g) => hangCay(g, 9000, { h: 430, seed: 5, la: '#4f7a44' }), { ten: 'rungxa' }),
    ...[[-1280, 1700, 3], [1320, 1820, 8]].map(([x, z, sd]) => v(x, z, (g) => cay(g, 'da', { cao: 940, seed: sd }), { ten: 'da' + sd, bong: 180, lay: 0.6 })),
    v(-700, 1380, (g) => cay(g, 'thuong', { cao: 620, seed: 7 }), { ten: 'cay1', bong: 120, lay: 0.8 }),
    v(820, 1300, (g) => luyTre(g, { cao: 520, seed: 9 }), { ten: 'tre', bong: 110, lay: 0.9 }),
    v(-120, 760, (g) => vat(g, 'gocay', 0, 0, { r: 96 }), { ten: 'gocay', bong: 80 }),
    v(-10, 756, (g) => { g.save(); g.rotate(0.36); vat(g, 'riu', 0, 0, { dai: 210 }); g.restore(); }, { ten: 'riu', bong: 30 }),
    v(-420, 680, (g) => vat(g, 'ganhcui', 0, 0, { w: 180, seed: 2 }), { ten: 'cui', bong: 50 }),
    ...[[-620, 980, 4], [640, 920, 7]].map(([x, z, sd]) => v(x, z, (g) => bui(g, { w: 230, h: 140, seed: sd }), { ten: 'bui' + sd, bong: 40, lay: 0.8 })),
    cv('chim', 520, 1100, { bong: 0, khi: NGAY })],
  den: demCT([{ x: 0, y: 900, z: 1200, r: 1300, loai: 'trang', m: 0.55 }]),
  dienanh: { suong: 0.3, no: 0.1 },
  goc: { toan: { x: 0, y: 218, z: -600, f: 1070, hor: 598 }, trung: { x: -80, y: 192, z: 220, f: 1200, hor: 590 },
    can: { x: -120, y: 168, z: 520, f: 1330, hor: 580 }, goc: { x: -120, y: 196, z: 600, f: 1240, hor: 596 }, thap: { x: 0, y: 58, z: 360, f: 1040, hor: 850 } },
  dung: { giua: [0, 500], goc: [-120, 600], riu: [230, 660], cui: [-420, 540] } });

// ================= TUP LEU GOC DA =================
themCanh('leugocda', { nhan: 'Túp lều gốc đa', nhom: 'vietco', ngoai: 1, gio: 'chieu', hat: 163, xaSan: 1900, gan: 800, troi: { nui: [34, 22, -0.2], lom: 0.6 },
  san: sanDat('#90805c', { day: 0.45, co: 1 }),
  trenSan(q, { p }) { duongMon(q, p, [[120, 1500, 130], [60, 800, 160], [-40, 240, 180]], '#ac9a70');
    const r = rng(11); for (let i = 0; i < 50; i++) { const [x, y, s2] = p((r() - 0.5) * 1800, r() * 1300); coBui(q, x, y, s2 * 0.8, r, '#7a9450'); } },
  vat: (m) => [
    v(0, 1800, (g) => hangCay(g, 9000, { h: 340, seed: 4, la: '#5a7a46' }), { ten: 'rungxa' }),
    v(-640, 1240, (g) => cay(g, 'da', { cao: 1020, seed: 2 }), { ten: 'cayda', bong: 200, lay: 0.6 }),
    v(200, 1000, (g, q, K) => { hop(g, K, 320, 200, 230, { mau: '#b9a97e', tren: '#cdbd92', truoc: (g, w, h) => { vachLa(g, w, h, '#b08c52', { seed: 5 });
        kh(g, R(-48, -h + 14, 96, h - 14, 6), '#6b4a30', (g) => vanGo(g, -48, -h + 14, 96, h - 14, '#6b4a30', 4, 2), 2.8); } });
      g.save(); g.translate(0, -200); mai(g, 400, 136, { loai: 'tranh', dinh: 0.64, cong: 0.18, seed: 4 }); g.restore(); }, { ten: 'leu', bong: 180 }),
    v(-180, 820, (g) => vat(g, 'ganhcui', 0, 0, { w: 160, seed: 6 }), { ten: 'cui', bong: 46 }),
    v(420, 860, (g) => vat(g, 'hudat', 0, 0, { r: 48 }), { ten: 'hu', bong: 40 }),
    v(-400, 700, (g) => { g.save(); g.rotate(0.3); vat(g, 'riu', 0, 0, { dai: 200 }); g.restore(); }, { ten: 'riu', bong: 30 }),
    v(560, 1200, (g) => bui(g, { w: 220, h: 130, seed: 8 }), { ten: 'bui', bong: 40, lay: 0.8 }),
    cv('ga', 480, 620, { bong: 20, khi: NGAY }), cv('cho', -520, 640, { bong: 26, khi: NGAY })],
  den: demCT([{ x: 200, y: 160, z: 780, r: 620, loai: 'lua', m: 0.85 }]),
  dienanh: { suong: 0.26, no: 0.1 },
  goc: { toan: { x: 0, y: 216, z: -520, f: 1070, hor: 596 }, trung: { x: 100, y: 190, z: 240, f: 1200, hor: 588 },
    can: { x: 200, y: 170, z: 560, f: 1330, hor: 580 }, leu: { x: 200, y: 200, z: 500, f: 1200, hor: 594 }, thap: { x: 0, y: 58, z: 340, f: 1040, hor: 846 } },
  dung: { giua: [0, 480], cua: [200, 700], cui: [-180, 560], goccay: [-520, 900] } });

// ================= DAO HOANG (su tich dua hau) =================
themCanh('daohoang', { nhan: 'Đảo hoang trồng dưa', nhom: 'vietco', ngoai: 1, gio: 'sang', hat: 163, xaSan: 1750, gan: 860, troi: { nui: [20, 12, 0.4], lom: 0.2 },
  san: sanDat('#ded0a4', { day: 0.3 }),
  trenSan(q, { p }) { duongMon(q, p, [[-180, 1400, 170], [-60, 700, 190], [0, 200, 200]], '#e8dcb4');
    const r = rng(14); for (let i = 0; i < 26; i++) { const [x, y, s2] = p((r() - 0.5) * 1900, r() * 1200); coBui(q, x, y, s2 * 0.6, r, '#9aa858'); } },
  vat: (m) => [
    v(0, 1980, (g) => { const t = M.t || 0, w = 9000;                                   // bien
      g.fillStyle = '#5f8ea4'; g.fillRect(-w / 2, -240, w, 280);
      g.fillStyle = '#86b0c0'; for (let i = 0; i < 5; i++) { const y = -215 + i * 38; g.globalAlpha = 0.5 - i * 0.07;
        g.beginPath(); g.moveTo(-w / 2, y); for (let x = -w / 2; x <= w / 2; x += 70) g.lineTo(x, y - Math.sin(x / 150 + t * 1.4 + i) * 11); g.lineTo(w / 2, y + 44); g.lineTo(-w / 2, y + 44); g.fill(); }
      g.globalAlpha = 1; g.fillStyle = '#f2f6f2'; for (let i = 0; i < 14; i++) { const r = rng(i + 4), x = (r() - 0.5) * w * 0.6, k = ((t * 0.6 + r()) % 1);
        g.globalAlpha = 0.5 * (1 - k); g.fill(ell(x, -46 + k * 78, 44 + k * 50, 8)); } g.globalAlpha = 1; }, { ten: 'bien' }),
    ...[[-1080, 1480, 8], [1120, 1540, 11]].map(([x, z, sd]) => v(x, z, (g) => cay(g, 'dua', { cao: 700, seed: sd }), { ten: 'dua' + sd, bong: 130, lay: 1 })),
    v(-300, 900, (g) => { for (let i = 0; i < 8; i++) { const x = (i % 4 - 1.5) * 165, dz = Math.floor(i / 4) * 44, s2 = 0.95 - dz * 0.005;
        kh(g, curve([[x - 80, 6 - dz * 0.4, 1], [x, -12 - dz * 0.4], [x + 84, 8 - dz * 0.4, 1]]), 'transparent', null, 4.4, '#4f7a38');
        g.save(); g.translate(x, -dz * 0.4); g.scale(s2, s2); vat(g, 'duahau', 0, 0, { r: 56 }); g.restore(); } }, { ten: 'ruongdua', bong: 70 }),
    v(520, 1120, (g, q, K) => { hop(g, K, 260, 160, 190, { mau: '#c0ac7c', tren: '#d2bf92', truoc: (g, w, h) => vachLa(g, w, h, '#b08c52', { seed: 7 }) });
      g.save(); g.translate(0, -160); mai(g, 330, 116, { loai: 'la', dinh: 0.6, cong: 0.1, seed: 6 }); g.restore(); }, { ten: 'leula', bong: 140 }),
    v(-860, 1300, (g) => vat(g, 'thuyenmui', 0, 0, { dai: 280, t: M.t || 0 }), { ten: 'thuyen', bong: 60 }),
    v(680, 780, (g) => { g.save(); g.scale(0.85, 0.85); conVat(g, 'quakhoang', 0, 0, { t: M.t || 0 }); g.restore(); }, { ten: 'qua', bong: 26 })],
  den: demCT([{ x: 520, y: 150, z: 900, r: 560, loai: 'lua', m: 0.7 }]),
  dienanh: { suong: 0.22, no: 0.14 },
  goc: { toan: { x: 0, y: 216, z: -620, f: 1070, hor: 586 }, trung: { x: -150, y: 190, z: 200, f: 1200, hor: 580 },
    can: { x: -300, y: 168, z: 540, f: 1330, hor: 574 }, ruong: { x: -300, y: 174, z: 260, f: 1150, hor: 558 }, bien: { x: 0, y: 150, z: -200, f: 1080, hor: 520 }, thap: { x: 0, y: 56, z: 340, f: 1040, hor: 840 } },
  dung: { giua: [0, 500], ruong: [-300, 660], leu: [520, 840], bai: [-760, 1000] } });

// ================= BO AO LANG (Tam Cam) =================
themCanh('aolang', { nhan: 'Bờ ao làng', nhom: 'vietco', ngoai: 1, gio: 'chieu', hat: 163, xaSan: 1900, gan: 820, troi: { nui: [26, 16, -0.1], lom: 0.5 },
  san: sanCo('#86a556', { day: 0.5 }),
  trenSan(q, { p }) { duongMon(q, p, [[-200, 1300, 140], [-60, 700, 160], [20, 220, 180]], '#a89468'); },
  vat: (m) => [
    v(0, 1800, (g) => hangCay(g, 9000, { h: 320, seed: 4, la: '#5a7a46' }), { ten: 'rungxa' }),
    v(0, 1240, (g) => { const t = M.t || 0;                                             // mat ao
      g.save(); g.scale(1, 0.4); kh(g, ell(0, 0, 820, 400), '#6f93a0', (g) => { g.save(); g.clip(ell(0, 0, 820, 400));
          g.strokeStyle = '#9ec4ce'; g.lineWidth = 3; for (let i = 0; i < 9; i++) { const y = -340 + i * 86; g.globalAlpha = 0.45;
            g.beginPath(); g.moveTo(-800, y); for (let x = -800; x <= 800; x += 90) g.lineTo(x, y + Math.sin(x / 150 + t * 1.2 + i) * 16); g.stroke(); } g.restore(); }, 5); g.restore();
      for (let i = 0; i < 4; i++) { g.save(); g.translate(-420 + i * 260, -20 - (i % 2) * 12); sen(g, { n: 9, w: 150, seed: i + 2 }); g.restore(); } }, { ten: 'ao' }),
    v(-760, 1420, (g) => cay(g, 'cau', { cao: 600, seed: 4 }), { ten: 'cau1', bong: 100, lay: 0.9 }),
    v(840, 1500, (g) => luyTre(g, { cao: 620, seed: 6 }), { ten: 'tre', bong: 120, lay: 0.9 }),
    v(-620, 1120, (g) => cay(g, 'chuoi', { cao: 380, seed: 9 }), { ten: 'chuoi', bong: 70, lay: 1 }),
    v(-280, 800, (g) => { for (let i = 0; i < 3; i++) { const x = -140 + i * 92; kh(g, R(x, -24, 78, 24, 5), '#9a8a64', (g) => vanGo(g, x, -24, 78, 24, '#9a8a64', 3, 1.6), 2.6);
        net(g, [[x + 14, 0], [x + 14, 34]], 5, '#7a6a44'); net(g, [[x + 62, 0], [x + 62, 34]], 5, '#7a6a44'); } }, { ten: 'cauao', bong: 44 }),
    v(380, 840, (g) => vat(g, 'hudat', 0, 0, { r: 50 }), { ten: 'hu', bong: 40 }),
    v(-100, 1140, (g) => { g.save(); g.translate(0, -10); g.scale(0.62, 0.62); conVat(g, 'cabong', 0, 0, { t: M.t || 0 }); g.restore(); }, { ten: 'cabong', bong: 0 }),
    cv('vit', 300, 1180, { bong: 0, khi: NGAY }), cv('trau', -900, 980, { bong: 60, khi: NGAY })],
  den: demCT([{ x: 0, y: 820, z: 1100, r: 1200, loai: 'trang', m: 0.6 }]),
  dienanh: { suong: 0.28, no: 0.1 },
  goc: { toan: { x: 0, y: 216, z: -560, f: 1070, hor: 594 }, trung: { x: -80, y: 190, z: 220, f: 1200, hor: 586 },
    can: { x: -280, y: 168, z: 520, f: 1330, hor: 578 }, ao: { x: -100, y: 186, z: 760, f: 1240, hor: 568 }, thap: { x: 0, y: 58, z: 340, f: 1040, hor: 844 } },
  dung: { giua: [0, 500], bo: [-280, 640], hu: [380, 680] } });

// ================= NUI TAN VIEN (Son Tinh – Thuy Tinh) =================
themCanh('nuitanvien', { nhan: 'Núi Tản Viên nước dâng', nhom: 'vietco', ngoai: 1, gio: 'chieu', tiet: 'bao', hat: 163, xaSan: 2150, gan: 900, troi: { nui: [80, 54, 0], lom: 1 },
  san: sanDat('#7a7466', { day: 0.6, co: 1 }),
  trenSan(q, { p }) { const r = rng(13); for (let i = 0; i < 44; i++) { const [x, y, s2] = p((r() - 0.5) * 2100, r() * 1500); coBui(q, x, y, s2 * 0.7, r, '#5f7a44'); } },
  vat: (m) => [
    v(0, 2220, (g) => vat(g, 'nuicao', 0, 0, { cao: 1360, w: 1700, seed: 3 }), { ten: 'tanvien', bong: 280 }),
    ...[[-1480, 2000, 6], [1520, 2040, 9]].map(([x, z, sd]) => v(x, z, (g) => vat(g, 'nuicao', 0, 0, { cao: 840, w: 1200, seed: sd }), { ten: 'nuiben' + sd, bong: 220 })),
    ...[[-780, 1500, 5], [820, 1420, 8]].map(([x, z, sd]) => v(x, z, (g) => cay(g, 'thong', { cao: 600, seed: sd }), { ten: 'thong' + sd, bong: 110, lay: 1.1 })),
    v(0, 1120, (g) => vat(g, 'nuocdang', 0, 0, { w: 4600, t: M.t || 0, k: 0.5 + Math.sin((M.t || 0) * 0.3) * 0.24 }), { ten: 'nuoc' }),
    v(-420, 880, (g) => { for (let i = 0; i < 4; i++) { const r = rng(i + 2); g.save(); g.translate((i - 1.5) * 100, -r() * 18); daTang(g, 120, 86, '#8a8478', i + 2); g.restore(); } }, { ten: 'da', bong: 56 }),
    v(560, 820, (g) => { g.save(); g.scale(0.9, 0.9); daTang(g, 150, 110, '#948c7e', 7); g.restore(); }, { ten: 'da2', bong: 50 })],
  den: demCT([{ x: 0, y: 1000, z: 1500, r: 1500, loai: 'trang', m: 0.5 }]),
  dienanh: { suong: 0.46, no: 0.16 },
  dong: (g, t, m) => { g.save(); g.globalAlpha = 0.28; g.strokeStyle = '#cfe2ec'; g.lineWidth = 2.4;         // mua xien
    for (let i = 0; i < 80; i++) { const r = rng(i + 5), x = (r() - 0.5) * 2200, y = ((t * 950 + r() * 1200) % 1200) - 180;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x - 18, y + 48); g.stroke(); } g.restore(); },
  goc: { toan: { x: 0, y: 230, z: -900, f: 1060, hor: 572 }, trung: { x: -120, y: 196, z: 160, f: 1190, hor: 582 },
    can: { x: -420, y: 168, z: 540, f: 1330, hor: 576 }, nui: { x: 0, y: 250, z: -300, f: 1020, hor: 520 }, nuoc: { x: 0, y: 186, z: 700, f: 1150, hor: 560 }, thap: { x: 0, y: 56, z: 300, f: 1040, hor: 840 } },
  dung: { giua: [0, 500], bo: [-420, 660], chan: [0, 900] } });
