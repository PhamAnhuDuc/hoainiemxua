// vohiep.js — bo VO HIEP (kieu truyen Kim Dung): do vat, mu, can tay, can vat, con vat, tu the, the doi, bieu cam, vai.
// Ten dat theo KIEU nhan vat / do vat, khong lay ten rieng tac pham. Nguon: references/tu-lieu-vohiep.md
import { TAU, INK, curve, ell, R, poly, kh, net, mix, toi, sang, lerp, clamp, em, rng, lg, rg } from './but.js';
import { themVat, vat, VAT, que, vanGo } from './vat.js';
import { themVatGan } from './vatgan.js';
import { themCan, tayCan } from './can.js';
import { themConVat } from './convat.js';
import { themThe, THE, nhipBuoc, buocBen } from './the.js';
import { themDoi } from './doi.js';
import { BIEUCAM } from './bieucam.js';
import { themVai } from './vai.js';
import { themMu } from './mu.js';
import { go } from './chatlieu.js';
import { chuHan } from './do.js';

const T = themVat, GO2 = '#7a4a30', THEP = '#cfd8dc', VANG = '#d9a63a', SON = '#a5322a';

// ================================ 1. DO VAT ================================
// kiem: chuoi o goc (0,0), luoi chia len. o: { dai, vo: 1 (trong bao), tua, mau }
T('kiem', (g, o = {}) => { const L = o.dai || 300, tu = o.tua || SON;
  net(g, [[0, 0], [0, 26]], 13, INK); net(g, [[0, 0], [0, 26]], 8, '#4a3a2c');   // chuoi
  for (let i = 0; i < 4; i++) net(g, [[-5, 4 + i * 6], [5, 4 + i * 6]], 2.4, VANG, 0.8);
  kh(g, R(-17, -8, 34, 11, 3), VANG, null, 2.8);   // chan kiem
  if (o.vo) { kh(g, curve([[-11, -10, 1], [-10, -L * 0.6], [-7, -L, 1], [7, -L, 1], [10, -L * 0.6], [11, -10, 1]]), o.mau || '#2f4a3a', (g) => { for (const y of [-L * 0.3, -L * 0.62, -L * 0.86]) kh(g, R(-12, y, 24, 10, 2), VANG, null, 2); g.fillStyle = '#ffffff22'; g.fillRect(-11, -L, 5, L); }, 3.4); }
  else { kh(g, curve([[-9, -10, 1], [-8, -L * 0.72], [0, -L, 1], [8, -L * 0.72], [9, -10, 1]]), THEP, (g) => { net(g, [[0, -14], [0, -L + 10]], 2.4, '#8fa0a8', 0.9); g.fillStyle = '#ffffff99'; g.fillRect(-7, -L, 4, L); }, 3); }
  kh(g, ell(0, -2, 7), '#6a4a2c', null, 2.4);
  for (let i = 0; i < 3; i++) net(g, [[2 + i * 3, 24], [6 + i * 5, 46 + i * 7], [2 + i * 4, 64 + i * 8]], 3.4, i & 1 ? sang(tu, 0.2) : tu);   // tua
});
// dao: luoi cong mot be, tua do
T('dao', (g, o = {}) => { const L = o.dai || 290;
  net(g, [[0, 0], [-3, 30]], 13, INK); net(g, [[0, 0], [-3, 30]], 8, '#3f2f26'); kh(g, ell(0, -4, 19, 8), VANG, null, 2.8);
  kh(g, curve([[-8, -12, 1], [-16, -L * 0.6], [-6, -L, 1], [9, -L * 0.75], [9, -12, 1]]), o.mau || THEP, (g) => { net(g, [[6, -20], [6, -L * 0.8]], 2.6, '#9aa8b0', 0.9); g.fillStyle = '#ffffff88'; g.fill(curve([[-6, -20], [-13, -L * 0.6], [-5, -L * 0.96], [-2, -L * 0.6]])); }, 3.2);
  for (let i = 0; i < 3; i++) net(g, [[-4 - i * 3, 28], [-9 - i * 5, 50 + i * 7], [-4 - i * 4, 68 + i * 8]], 3.4, i & 1 ? '#e05a4a' : SON); });
// gia kiem: ke go 3 tang, 3 thanh kiem nam ngang
T('giakiem', (g, o = {}) => { const w = o.w || 150, h = o.h || 210;
  for (const s of [-1, 1]) { kh(g, R(s * w / 2 - 11, -h, 22, h, 3), GO2, (g) => vanGo(g, s * w / 2 - 11, -h, 22, h, GO2, s + 3, 2.4), 3.4); for (let i = 0; i < 3; i++) kh(g, poly([s * w / 2 - 11, -h + 36 + i * 56], [s * w / 2 - 11 - s * 20, -h + 26 + i * 56], [s * w / 2 - 11 - s * 20, -h + 42 + i * 56], [s * w / 2 - 11, -h + 50 + i * 56]), toi(GO2, 0.18), null, 2.6); }
  kh(g, R(-w / 2 - 34, -14, w + 68, 16, 3), toi(GO2, 0.1), null, 3.2); kh(g, R(-w / 2 - 20, -h - 14, w + 40, 15, 3), toi(GO2, 0.1), null, 3);
  for (let i = 0; i < 3; i++) { const y = -h + 34 + i * 56; g.save(); g.translate(-w / 2 - 14, y); g.rotate(1.5708); vat(g, 'kiem', 0, 0, { dai: w + 60, vo: 1, mau: ['#2f4a3a', '#5a2f2a', '#2f3a5a'][i], s: 0.92 }); g.restore(); } });
// vo ruou gom, giay do dan nap, chu Han
T('voruou', (g, o = {}) => { const c = o.mau || '#6b4a38', r = rng(o.seed || 3);
  kh(g, curve([[-34, -6, 1], [-46, -56], [-40, -104], [-22, -126, 1], [22, -126, 1], [40, -104], [46, -56], [34, -6, 1]]), c, (g) => { g.fillStyle = lg(g, -46, 0, 46, 0, [0, '#ffffff33'], [0.4, '#ffffff00'], [1, '#2a142055']); g.fillRect(-46, -130, 92, 130); for (let i = 0; i < 5; i++) net(g, [[-44 + r() * 14, -40 - r() * 60], [-30 + r() * 20, -20 - r() * 50]], 2, toi(c, 0.3), 0.5); }, 4);
  kh(g, R(-25, -142, 50, 20, 3), '#c23a2c', (g) => chuHan(g, o.chu || '酒', 0, -131, '#f6e8c0', 17), 3); kh(g, ell(0, -142, 25, 7), '#e0cfae', null, 2.6);
  if (o.day !== 0) { net(g, [[-26, -118], [0, -112], [26, -118]], 4, '#8a6a3a'); } });
// chen ruou nho
T('chenruou', (g, o = {}) => { const c = o.mau || '#efe6d2'; kh(g, curve([[-17, -26, 1], [-13, -8], [-8, 0, 1], [8, 0, 1], [13, -8], [17, -26, 1]]), c, (g) => { g.fillStyle = '#b5813a'; g.fill(ell(0, -22, 13, 4)); net(g, [[-15, -20], [15, -20]], 2, '#8fa8b0', 0.7); }, 3); kh(g, ell(0, -26, 17, 5), toi(c, 0.12), null, 2.6); });
// ho lo ruou co day deo
T('holoruou', (g, o = {}) => { const c = o.mau || '#c99a4a';
  kh(g, curve([[-30, -34, 1], [-34, -60], [-16, -78], [-18, -96], [-11, -112, 1], [11, -112, 1], [18, -96], [16, -78], [34, -60], [30, -34, 1], [0, -16, 1]]), c, (g) => { g.fillStyle = lg(g, -34, 0, 34, 0, [0, '#ffffff44'], [0.45, '#ffffff00'], [1, '#2a142066']); g.fillRect(-34, -116, 68, 116); net(g, [[-20, -70], [20, -70]], 2.4, toi(c, 0.35), 0.6); }, 4);
  kh(g, R(-9, -124, 18, 14, 2), '#6b4a30', null, 2.6); net(g, [[-14, -100], [-34, -74], [-28, -44]], 4, '#8a3a2c'); net(g, [[14, -100], [34, -74], [28, -44]], 4, '#8a3a2c'); });
// bia da dung, chu Han khac chim
T('biada', (g, o = {}) => { const h = o.h || 200, w = o.w || 92, r = rng(o.seed || 5);
  kh(g, R(-w / 2 - 20, -26, w + 40, 28, 3), '#8f8a7e', null, 3.4);
  kh(g, curve([[-w / 2, -26, 1], [-w / 2, -h + 20], [0, -h, 1], [w / 2, -h + 20], [w / 2, -26, 1]]), '#a39c8e', (g) => { for (let i = 0; i < 40; i++) { const x = -w / 2 + r() * w, y = -h + r() * h; g.fillStyle = mix('#a39c8e', r() < 0.5 ? '#7a7366' : '#c4bdac', r() * 0.6); g.fill(ell(x, y, 6 + r() * 7, 3 + r() * 4)); } chuHan(g, o.chu || '劍', 0, -h * 0.58, '#4a443a', w * 0.52); if (o.chu2) chuHan(g, o.chu2, 0, -h * 0.3, '#4a443a', w * 0.36); }, 4); });
// co phuon mon phai (dd: co t)
T('cophuon', (g, o = {}) => { const t = o.t || 0, h = o.h || 300, w = o.w || 60, c = o.mau || SON;
  net(g, [[0, 0], [0, -h]], 11, INK); net(g, [[0, 0], [0, -h]], 6.4, '#6b4a30'); kh(g, ell(0, -h - 6, 7), VANG, null, 2.4);
  const P = [[0, -h + 14, 1]]; for (let i = 1; i <= 6; i++) { const u = i / 6, dx = Math.sin(t * 1.2 + u * 2.6) * 11 * u; P.push([w * u + dx, -h + 14 + u * 14]); }
  for (let i = 6; i >= 1; i--) { const u = i / 6, dx = Math.sin(t * 1.2 + u * 2.6) * 11 * u; P.push([w * u + dx, -h + 14 + u * 14 + h * 0.66]); } P.push([0, -h + 14 + h * 0.66, 1]);
  kh(g, curve(P), c, (g) => { chuHan(g, o.chu || '令', w * 0.5 + Math.sin(t * 1.2 + 1) * 6, -h + h * 0.3, '#f6e8c0', w * 0.72); g.fillStyle = '#00000022'; g.fillRect(0, -h, 10, h); }, 3.6);
  for (let i = 0; i < 4; i++) net(g, [[w * (i + 1) / 5, -h + 14 + h * 0.66 + i], [w * (i + 1) / 5 + 4, -h + 14 + h * 0.78]], 3, sang(c, 0.2)); });
// bao hanh ly: boc vai buoc cheo + non la nho
T('baohanhly', (g, o = {}) => { const c = o.mau || '#a89a74';
  kh(g, curve([[-52, -8, 1], [-58, -46], [-30, -72], [0, -78, 1], [30, -72], [58, -46], [52, -8, 1]]), c, (g) => { for (let i = 0; i < 7; i++) net(g, [[-50 + i * 17, -8], [-44 + i * 17, -66]], 2.4, toi(c, 0.22), 0.7); g.fillStyle = '#2a142033'; g.fillRect(8, -78, 52, 72); }, 4);
  net(g, [[-54, -40], [54, -40]], 7, '#7a3a2c'); net(g, [[-6, -78], [6, -78], [0, -96], [-6, -78]], 5, '#7a3a2c');
  if (o.non !== 0) { g.save(); g.translate(34, -66); g.rotate(0.3); kh(g, curve([[-40, 0, 1], [-20, -16], [0, -22, 1], [20, -16], [40, 0, 1]]), '#c9a862', (g) => { for (let i = 0; i < 6; i++) net(g, [[-34 + i * 14, -2], [-28 + i * 12, -17]], 1.8, '#8a7040', 0.7); }, 3); g.restore(); } });
// ban tinh
T('bantinh', (g, o = {}) => { const w = o.w || 110, h = o.h || 66; kh(g, R(-w / 2, -h, w, h, 3), GO2, (g) => { kh(g, R(-w / 2 + 7, -h + 7, w - 14, h - 14, 2), '#3a2a22', null, 2.4); net(g, [[-w / 2 + 7, -h * 0.66], [w / 2 - 7, -h * 0.66]], 4, GO2); for (let i = 0; i < 9; i++) { const x = -w / 2 + 12 + i * (w - 24) / 8; net(g, [[x, -h + 8], [x, -8]], 2, '#8a7a60', 0.8); for (const y of [-h + 14, -h + 22, -h * 0.5, -h * 0.5 + 9, -h * 0.5 + 18]) { g.fillStyle = '#c9a862'; g.fill(ell(x, y, 4.6, 3.2)); } } }, 3.6); });
// ngoc boi treo tua
T('ngocboi', (g, o = {}) => { const c = o.mau || '#8fc4a8'; kh(g, ell(0, -34, 24, 24), c, (g) => { kh(g, ell(0, -34, 8), '#f6f8f2', null, 2.2); g.strokeStyle = sang(c, 0.4); g.lineWidth = 2; g.stroke(ell(0, -34, 17)); }, 3.2); net(g, [[0, -58], [0, -82]], 3.4, '#a5322a'); for (let i = 0; i < 3; i++) net(g, [[-4 + i * 4, -10], [-6 + i * 6, 10]], 3, i & 1 ? '#e05a4a' : SON); });
// bi kip: sach chi khau, giay vang
T('bikip', (g, o = {}) => { const w = o.w || 86, h = o.h || 116; kh(g, R(-w / 2, -h, w, h, 2), o.mau || '#d9c28a', (g) => { kh(g, R(-w / 2 + 6, -h + 6, w - 12, h - 12, 1), '#efe2b8', null, 2); chuHan(g, o.chu || '劍譜', 0, -h * 0.5, '#5a3a2a', w * 0.3); for (let i = 0; i < 5; i++) kh(g, ell(-w / 2 + 9, -h + 16 + i * (h - 30) / 4, 2.6), '#8a6a3a', null, 1.4); }, 3.4); kh(g, R(-w / 2 - 3, -h, 7, h, 1), '#8a3a2c', null, 2.4); });
// am khi: hop go mo nap, phi tieu
T('amkhi', (g, o = {}) => { kh(g, R(-40, -26, 80, 26, 2), '#3f2f26', (g) => vanGo(g, -40, -26, 80, 26, '#3f2f26', 4, 2.2), 3.2);
  g.save(); g.translate(-40, -26); g.rotate(-0.5); kh(g, R(0, -10, 80, 10, 2), '#5a4336', null, 2.8); g.restore();
  for (let i = 0; i < 3; i++) { const x = -22 + i * 22; kh(g, poly([x, -34], [x + 6, -26], [x, -18], [x - 6, -26]), THEP, null, 2.2); net(g, [[x, -18], [x, -27]], 2, '#8fa0a8', 0.8); } });
// gay truc (danh cho / an may)
T('gaydanhcho', (g, o = {}) => { const h = o.h || 280, c = o.mau || '#9aa84a'; net(g, [[0, 0], [-4, -h * 0.5], [2, -h]], 11, INK); net(g, [[0, 0], [-4, -h * 0.5], [2, -h]], 6.4, c);
  for (let i = 1; i < 6; i++) { const y = -h * i / 6; net(g, [[-8, y], [8, y]], 3, toi(c, 0.35), 0.8); } kh(g, ell(2, -h - 3, 6, 4), toi(c, 0.2), null, 2); });
// moc nhan (nguoi go tap vo)
T('mocnhan', (g, o = {}) => { const h = o.h || 300; kh(g, R(-34, -h, 68, h, 8), GO2, (g) => vanGo(g, -34, -h, 68, h, GO2, 7, 2.6), 4);
  kh(g, ell(0, -h - 20, 26, 24), '#8a5a38', (g) => { net(g, [[-10, -h - 24], [-4, -h - 24]], 3, INK, 0.6); net(g, [[4, -h - 24], [10, -h - 24]], 3, INK, 0.6); }, 3.4);
  for (const [x, y, r] of [[-30, -h + 60, -0.5], [30, -h + 60, 0.5], [0, -h + 120, 1.57]]) { g.save(); g.translate(x, y); g.rotate(r); kh(g, R(0, -9, 72, 18, 6), '#9a6a44', null, 3); g.restore(); }
  kh(g, R(-56, -18, 112, 20, 4), toi(GO2, 0.2), null, 3.2); });
// lu huong ba chan co khoi
T('luhuong', (g, o = {}) => { const c = o.mau || '#8a7a5a', s = o.s2 || 1;
  for (const x of [-26, 0, 26]) net(g, [[x * 0.7, -14], [x, 0]], 8, toi(c, 0.3));
  kh(g, curve([[-40, -16, 1], [-44, -44], [-30, -62, 1], [30, -62, 1], [44, -44], [40, -16, 1]]), c, (g) => { net(g, [[-36, -40], [36, -40]], 3, VANG, 0.7); for (let i = 0; i < 5; i++) kh(g, ell(-26 + i * 13, -30, 4), toi(c, 0.4), null, 1.6); }, 3.6);
  for (const s2 of [-1, 1]) kh(g, R(s2 * 44 - 7, -62, 14, 26, 4), c, null, 2.6);
  kh(g, ell(0, -62, 31, 8), toi(c, 0.16), null, 2.8);
  if (o.huong !== 0) for (const x of [-8, 0, 8]) { net(g, [[x * 0.6, -62], [x, -92]], 3, '#a8743c'); g.fillStyle = '#ffb347'; g.fill(ell(x, -93, 2.6)); }
  if (o.khoi !== 0) VAT.khoi?.(g, { t: o.t || 0, y: -94, cao: 150, rong: 22, a: 0.4 }); });
// dan lo: lo luyen dan ba chan, lua trong bung
T('danlo', (g, o = {}) => { const c = o.mau || '#6a5f52', t = o.t || 0;
  for (const x of [-44, 0, 44]) { net(g, [[x * 0.6, -30], [x, 0]], 13, INK); net(g, [[x * 0.6, -30], [x, 0]], 8, toi(c, 0.3)); }
  kh(g, curve([[-62, -34, 1], [-72, -90], [-56, -132], [-30, -146, 1], [30, -146, 1], [56, -132], [72, -90], [62, -34, 1]]), c, (g) => { for (let i = 0; i < 4; i++) { g.strokeStyle = VANG; g.lineWidth = 2.4; g.stroke(ell(0, -60 - i * 24, 54 - i * 6, 9)); } chuHan(g, '丹', 0, -92, '#e9c66a', 36); }, 4);
  kh(g, R(-26, -56, 52, 34, 4), '#2a1a16', (g) => { const k = 0.8 + 0.2 * Math.sin(t * 6); g.fillStyle = rg(g, 0, -34, 30 * k, [0, '#ffd27a'], [0.5, '#f07a28cc'], [1, '#f07a2800']); g.fillRect(-30, -60, 60, 40); }, 2.8);
  kh(g, ell(0, -146, 31, 9), toi(c, 0.2), null, 3); kh(g, curve([[-34, -150, 1], [-20, -168], [0, -176, 1], [20, -168], [34, -150, 1]]), toi(c, 0.1), null, 3.2);
  if (o.khoi !== 0) VAT.khoi?.(g, { t, y: -178, cao: 190, rong: 30, a: 0.42, mau: '#cfe0d0' }); });
// giuong da (han ngoc sang)
T('giuongda', (g, o = {}) => { const w = o.w || 300, h = o.h || 66, c = o.mau || '#b8c4c8';
  kh(g, R(-w / 2, -h, w, h, 4), c, (g) => { const r = rng(4); for (let i = 0; i < 30; i++) { const x = -w / 2 + r() * w, y = -h + r() * h; g.fillStyle = mix(c, r() < 0.5 ? '#8fa0a8' : '#eaf2f4', r() * 0.5); g.fill(ell(x, y, 12 + r() * 14, 4 + r() * 5)); } g.fillStyle = '#ffffff55'; g.fillRect(-w / 2, -h, w, 7); }, 4);
  kh(g, ell(0, -h, w / 2, 11), sang(c, 0.18), null, 3); if (o.chieu !== 0) { g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.4; g.fillStyle = rg(g, 0, -h, w * 0.6, [0, '#cfe8ff'], [1, '#cfe8ff00']); g.fillRect(-w, -h - 90, w * 2, 180); g.restore(); } });
// quat long vu
T('quatlong', (g, o = {}) => { net(g, [[0, 0], [0, -40]], 7, INK); net(g, [[0, 0], [0, -40]], 4, '#5a4336'); kh(g, curve([[-46, -52, 1], [-36, -104], [0, -124, 1], [36, -104], [46, -52, 1], [0, -40, 1]]), o.mau || '#efe8d6', (g) => { for (let i = -5; i <= 5; i++) net(g, [[0, -44], [i * 8.6, -110 - Math.abs(i) * -2]], 2.4, '#c9bfa8', 0.8); }, 3.4); });

// ================================ 2. MU ================================
themMu('nonrong', { truoc(g, v, gn, X, L) { const w = gn === 'tr' ? 118 : 104; kh(g, curve([[-w, -48, 1], [-w * 0.6, -70], [0, -80, 1], [w * 0.6, -70], [w, -48, 1], [w * 0.7, -40], [0, -48, 1], [-w * 0.7, -40]]), v.muC || '#c9a862', (g) => { for (let i = 0; i < 11; i++) net(g, [[-w + i * w / 5.5, -46], [-w * 0.74 + i * w * 0.135, -72]], 2, '#8a7040', 0.7); }, 4); kh(g, curve([[-34, -70, 1], [-30, -96], [0, -106, 1], [30, -96], [34, -70, 1]]), toi(v.muC || '#c9a862', 0.14), null, 3.4); if (v.rem) { g.save(); g.globalAlpha = 0.62; kh(g, curve([[-w * 0.92, -46, 1], [-w * 0.86, 30], [0, 44, 1], [w * 0.86, 30], [w * 0.92, -46, 1]]), '#e6e2d4', null, 2.6); g.restore(); } }, cheToc: 1 });
themMu('daoquan', { truoc(g, v) { kh(g, R(-26, -104, 52, 46, 4), v.muC || '#2f4a3a', (g) => { kh(g, ell(0, -80, 9), VANG, null, 2); }, 3.6); kh(g, R(-32, -62, 64, 13, 3), toi(v.muC || '#2f4a3a', 0.2), null, 3); net(g, [[-30, -56], [-40, -24]], 4, '#2f4a3a'); net(g, [[30, -56], [40, -24]], 4, '#2f4a3a'); } });
themMu('khanbit', { truoc(g, v) { kh(g, curve([[-46, -62, 1], [-48, -10], [0, 6, 1], [48, -10], [46, -62, 1]]), v.muC || '#2a2630', null, 3.6); kh(g, curve([[-50, -72, 1], [0, -92, 1], [50, -72, 1], [48, -50, 1], [-48, -50, 1]]), v.muC || '#2a2630', null, 3.6); }, cheToc: 1 });

// ================================ 3. CAN TAY ================================
const AO2 = { mau: '#3f5a7a', van: null, gau: '#e6ddc6' };
themCan('namchuoi', (g, o) => { const r = Math.sin(o.t * 0.8) * 2.4;   // nam chuoi kiem
  g.save(); g.translate(40, r); g.rotate(0.24); net(g, [[0, -330], [0, 180]], 30, INK); net(g, [[0, -330], [0, 180]], 21, THEP); net(g, [[-6, -330], [-6, 120]], 6, '#ffffff', 0.7); kh(g, R(-56, 110, 112, 26, 6), VANG, null, 4); kh(g, R(-26, 136, 52, 160, 8), '#4a3a2c', (g) => { for (let i = 0; i < 6; i++) net(g, [[-26, 150 + i * 26], [26, 144 + i * 26]], 5, '#6a5340', 0.8); }, 4); g.restore();
  tayCan(g, 'nam', { x: -128, y: 150 + r, goc: -0.12, s: 1.18, da: o.da, gia: o.gia, ao: { ...AO2, ...o.ao } }); });
themCan('batquyet', (g, o) => { const k = 0.5 + 0.5 * Math.sin(o.t * 1.1);   // bat quyet, co quang khi
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.3 + k * 0.3; g.fillStyle = rg(g, 0, -40, 300, [0, '#cfe8ff'], [0.4, '#8fb8ff55'], [1, '#8fb8ff00']); g.fillRect(-340, -380, 680, 680); g.restore();
  tayCan(g, 'chi', { x: -150, y: 140, goc: -0.5, s: 1.2, da: o.da, gia: o.gia, ao: { ...AO2, thung: 1, ...o.ao } }); tayCan(g, 'nam', { x: 190, y: 180, goc: Math.PI + 0.3, lat: -1, s: 1.14, da: o.da, gia: o.gia, ao: { ...AO2, thung: 1, ...o.ao } }); });
themCan('camchen', (g, o) => { const y = Math.sin(o.t * 0.9) * 6; g.save(); g.translate(0, y); vat(g, 'chenruou', 0, 40, { s: 4.4 }); g.restore(); tayCan(g, 'nang', { x: -176, y: 150 + y, goc: 0.1, s: 1.16, da: o.da, gia: o.gia, ao: { ...AO2, ...o.ao } }); tayCan(g, 'nang', { x: 176, y: 150 + y, goc: Math.PI - 0.1, lat: -1, s: 1.16, da: o.da, gia: o.gia, ao: { ...AO2, ...o.ao } }); });
themCan('rutamkhi', (g, o) => { const k = 0.5 - 0.5 * Math.cos(o.t * 1.4);
  tayCan(g, 'nhon', { x: -140, y: 90 - k * 40, goc: 0.2, s: 1.18, da: o.da, gia: o.gia, ao: { ...AO2, mau: '#2f3a44', ...o.ao }, vat: (g) => { g.save(); g.translate(150, -20); g.rotate(-0.3); kh(g, poly([0, -74], [20, -20], [0, 40], [-20, -20]), THEP, (g) => { net(g, [[0, -70], [0, 36]], 3, '#8fa0a8', 0.8); }, 3.4); net(g, [[0, 40], [-6, 86], [6, 120]], 4, SON); g.restore(); } }); });

// ================================ 4. CAN VAT ================================
themVatGan('kiemtua', 'Kiếm có tua đỏ', 'kimloai', (g, o, cu) => { g.save(); g.rotate(-0.26); g.scale(2.1, 2.1);
  net(g, [[0, -170], [0, 90]], 26, INK); net(g, [[0, -170], [0, 90]], 18, cu ? '#9aa8ac' : THEP); net(g, [[-5, -165], [-5, 60]], 5, '#ffffff', 0.7);
  kh(g, R(-46, 84, 92, 20, 5), cu ? '#a8863a' : VANG, null, 3.6); kh(g, R(-20, 102, 40, 120, 7), '#4a3a2c', (g) => { for (let i = 0; i < 5; i++) net(g, [[-20, 116 + i * 22], [20, 110 + i * 22]], 4.4, '#6a5340', 0.8); }, 3.6); kh(g, ell(0, 226, 15, 9), cu ? '#a8863a' : VANG, null, 3);
  for (let i = 0; i < 4; i++) net(g, [[3 + i * 3, 232], [9 + i * 6, 276 + i * 8], [3 + i * 5, 310 + i * 9]], 7, i & 1 ? '#e05a4a' : SON); g.restore(); });
themVatGan('ngocboi', 'Ngọc bội', 'gom', (g, o, cu) => { g.save(); g.scale(2.4, 2.4); const c = cu ? '#8aa89a' : '#8fc4a8';
  kh(g, ell(0, 0, 86, 86), c, (g) => { kh(g, ell(0, 0, 30), '#f6f8f2', null, 3); g.strokeStyle = sang(c, 0.4); g.lineWidth = 4; g.stroke(ell(0, 0, 62)); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; net(g, [[Math.cos(a) * 34, Math.sin(a) * 34], [Math.cos(a) * 58, Math.sin(a) * 58]], 3, sang(c, 0.3), 0.8); } }, 5);
  net(g, [[0, -86], [0, -130]], 6, '#a5322a'); for (let i = 0; i < 3; i++) net(g, [[-8 + i * 8, 86], [-12 + i * 12, 150]], 6, i & 1 ? '#e05a4a' : SON); g.restore(); });
themVatGan('bikip', 'Bí kíp võ công', 'giay', (g, o, cu) => { g.save(); g.scale(2.6, 2.6);
  kh(g, R(-100, -136, 200, 272, 4), cu ? '#c4ab76' : '#d9c28a', (g) => { kh(g, R(-88, -124, 176, 248, 2), cu ? '#dccfa4' : '#efe2b8', null, 3); chuHan(g, '九陰真經', 0, 0, '#5a3a2a', 46); for (let i = 0; i < 6; i++) kh(g, ell(-90, -110 + i * 44, 4), '#8a6a3a', null, 2); }, 5);
  kh(g, R(-106, -136, 14, 272, 2), '#8a3a2c', null, 3.4); g.restore(); });
themVatGan('holoruou', 'Hồ lô rượu', 'go', (g, o, cu) => { g.save(); g.scale(2.4, 2.4); vat(g, 'holoruou', 0, 56, { s: 1.5, mau: cu ? '#a8803a' : '#c99a4a' }); g.restore(); });

// ================================ 5. CON VAT ================================
themConVat('ung', (g, o) => { const t = o.t || 0, k = Math.sin(t * 3.4), c = o.mau || '#5a4436';   // chim ung / dieu: bay luon
  const dai = o.lon ? 1.5 : 1; g.save(); g.scale(dai, dai); g.translate(0, o.bay ? 0 : -20);
  kh(g, curve([[-18, 0, 1], [-10, -16], [16, -20], [34, -12, 1], [20, 4], [-6, 8]]), c, null, 3.4);
  kh(g, ell(38, -18, 13, 11), c, (g) => { g.fillStyle = INK; g.fill(ell(44, -20, 2.6)); kh(g, poly([48, -17], [62, -13], [48, -9]), '#e9c66a', null, 2); }, 3);
  for (const s of [1, -1]) { const a = k * 0.5 * s + (s > 0 ? -0.2 : 0.2); g.save(); g.rotate(a); kh(g, curve([[0, -14, 1], [-26, -40 - s * 8], [-60, -44], [-86, -30, 1], [-54, -16], [-16, -8]]), s > 0 ? c : toi(c, 0.18), (g) => { for (let i = 0; i < 5; i++) net(g, [[-20 - i * 13, -36 + i * 4], [-26 - i * 13, -16 + i * 3]], 2.4, toi(c, 0.35), 0.7); }, 3); g.restore(); }
  kh(g, curve([[-18, -2, 1], [-40, 2], [-52, 10], [-36, 10, 1], [-16, 6]]), toi(c, 0.1), null, 2.8); g.restore(); });
themConVat('ran', (g, o) => { const t = o.t || 0, c = o.mau || '#6f8a44', L = o.dai || 180; const P = []; for (let i = 0; i <= 12; i++) { const u = i / 12; P.push([-L / 2 + u * L, -10 - Math.sin(u * 7 + t * 2.4) * 13 * (1 - u * 0.4)]); }
  net(g, P, 17, INK); net(g, P, 12, c); for (let i = 0; i < 10; i++) { const u = i / 10, x = -L / 2 + u * L; net(g, [[x, -16 - Math.sin(u * 7 + t * 2.4) * 13], [x, -4 - Math.sin(u * 7 + t * 2.4) * 13]], 3.4, toi(c, 0.35), 0.7); }
  const h = P[12]; kh(g, ell(h[0] + 8, h[1], 14, 10), c, (g) => { g.fillStyle = '#e9c63a'; g.fill(ell(h[0] + 13, h[1] - 3, 2.6)); net(g, [[h[0] + 20, h[1] + 2], [h[0] + 32, h[1] + 5], [h[0] + 24, h[1] + 7]], 2.4, '#c23a2c'); }, 3); });

// ================================ 6. TU THE ================================
themThe('xuatkiem', (t, o = {}) => ({ rig: 'F', the: 'dung', khom: 0.03, tayP: [66, -30 + Math.sin(t * 0.9) * 2], banP: 'nam', coP: -0.5, latP: 1, tayT: [-40, 24], banT: 'chi', coT: 0.3,
  vatTren: (g) => { g.save(); g.translate(72, -34); g.rotate(1.1); vat(g, 'kiem', 0, 0, { dai: 230, s: 0.92 }); g.restore(); } }));
themThe('vungkiem', (t, o = {}) => { const q = Math.sin(t * 2.2); return { rig: 'F', the: 'dung', khom: 0.06 + q * 0.03, tayP: [54 + q * 14, -54 - q * 18], banP: 'nam', coP: -0.9, latP: 1, tayT: [-48, 10 + q * 8], banT: 'nam', coT: 0.2,
  vatTren: (g) => { g.save(); g.translate(60 + q * 14, -58 - q * 18); g.rotate(-0.4 + q * 0.9); vat(g, 'kiem', 0, 0, { dai: 240, s: 0.95 }); g.restore(); } }; });
themThe('thukiem', (t, o = {}) => ({ rig: 'S', nga: 0.1, hy: -86, cP: [-26, -10], cT: [30, -10], bP: -0.2, bT: 0.3, tP: [54, -120 + Math.sin(t * 0.8) * 2], tT: [-18, -104], banP: 'nam', banT: 'chi', coP: -0.3,
  vat: (g) => { g.save(); g.translate(58, -124); g.rotate(0.5); vat(g, 'kiem', 0, 0, { dai: 240, s: 0.95 }); g.restore(); } }));
themThe('phongchuong', (t, o = {}) => { const k = 0.5 + 0.5 * Math.sin(t * 1.3); return { rig: 'S', nga: 0.22, hy: -84, cP: [-34, -10], cT: [36, -10], bP: -0.3, bT: 0.4, tP: [58 + k * 26, -112], tT: [-6, -96], banP: 'che', banT: 'nam', coP: -1.3, gP: 1,
  vat: (g) => { g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.3 + k * 0.4; g.fillStyle = rg(g, 74 + k * 26, -112, 62, [0, '#dff0ff'], [0.4, '#9fc8ff66'], [1, '#9fc8ff00']); g.fillRect(0, -190, 200, 170); g.restore(); } }; });
themThe('vancong', (t, o = {}) => { const k = 0.5 + 0.5 * Math.sin(t * 0.7); return { rig: 'F', the: 'ngoi', tayT: [-26, 58], tayP: [26, 58], banT: 'up', banP: 'up', coT: -0.4, coP: 0.4, dauY: -2,
  vatTruoc: (g) => { g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.22 + k * 0.3; g.fillStyle = rg(g, 0, 46, 74, [0, '#eaf6ff'], [0.4, '#9fc8ff55'], [1, '#9fc8ff00']); g.fillRect(-90, -30, 180, 150); g.restore(); } }; });
themThe('ngoithien', (t) => ({ rig: 'F', the: 'ngoi', tayT: [-24, 62], tayP: [24, 62], banT: 'up', banP: 'up', coT: -0.3, coP: 0.3, dauY: 1, mat: { nham: 1 } }));
themThe('khinhcong', (t, o = {}) => { const q = Math.sin(t * 1.1); return { rig: 'S', nga: 0.26, hy: -150 + q * 6, cP: [-44, -56 + q * 5], cT: [34, -84 - q * 5], bP: 0.5, bT: -0.6, tP: [48, -176], tT: [-40, -150], banP: 'che', banT: 'buong', coP: -0.9, bay: 1 }; });
themThe('phattayao', (t) => { const q = Math.sin(t * 1.5); return { rig: 'F', the: 'dung', khom: 0.02, tayP: [58 + q * 18, -16 - q * 10], banP: 'buong', coP: -0.6, latP: 1, tayT: [-30, 36], banT: 'nam' }; });
themThe('uongho', (t) => { const k = 0.5 + 0.5 * Math.sin(t * 0.8); return { rig: 'F', the: 'dung', dauY: -3 - k * 3, tayP: [30, -48 - k * 8], banP: 'nam', coP: -1.5, latP: 1, tayT: [-34, 40], banT: 'buong',
  vatTren: (g) => { g.save(); g.translate(34, -54 - k * 8); g.rotate(2.2 + k * 0.4); vat(g, 'holoruou', 0, 0, { s: 0.52 }); g.restore(); } }; });
themThe('diemhuyet', (t) => { const k = 0.5 - 0.5 * Math.cos(t * 1.8); return { rig: 'S', nga: 0.16, hy: -88, cP: [-30, -10], cT: [32, -10], tP: [52 + k * 30, -130], tT: [-12, -100], banP: 'chi', banT: 'nam', coP: -0.2, gP: 1 }; });
themThe('chonggaycai', (t) => ({ rig: 'F', the: 'dung', khom: 0.08, tayP: [50, 20], banP: 'nam', coP: 0.3, tayT: [-32, 40], banT: 'buong', vatTruoc: (g) => vat(g, 'gaydanhcho', 54, 52, { h: 250, s: 1 }) }));

// ================================ 7. THE DOI ================================
// dau kiem: hai nguoi cheo kiem, luoi cham nhau o giua
themDoi('daukiem', (t, o, q) => { const r = Math.sin(t * 2.6) * 4, W = [0, -150 + r];
  q.dat(-96, 1, 96, -1);
  const kiemA = (g) => { g.save(); g.translate(60, -140); g.rotate(0.85); vat(g, 'kiem', 0, 0, { dai: 230, s: 0.95 }); g.restore(); };
  const kiemB = (g) => { g.save(); g.translate(-60, -140); g.rotate(-0.85); vat(g, 'kiem', 0, 0, { dai: 230, s: 0.95, lat: -1 }); g.restore(); };
  return { A: { p: { rig: 'S', nga: 0.2, hy: -84, cP: [-34, -10], cT: [34, -10], bP: -0.3, bT: 0.4, tP: q.sA([34, -144 + r]), tT: q.sA([-4, -104]), banP: 'nam', banT: 'chi', coP: -0.6, gP: 1, vat: kiemA }, m: { xoay: 0.2, bc: 'quyet' } },
    B: { p: { rig: 'S', nga: 0.2, hy: -84, cP: [34, -10], cT: [-34, -10], bP: 0.3, bT: -0.4, tP: q.sB([-34, -144 - r]), tT: q.sB([4, -104]), banP: 'nam', banT: 'chi', coP: -0.6, gP: 1, vat: kiemB }, m: { xoay: -0.2, bc: 'canrang' } },
    giua: ((g) => { g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.5 + 0.3 * Math.sin(t * 9); g.fillStyle = rg(g, 0, -150, 46, [0, '#fff6cc'], [1, '#ffd98a00']); g.fillRect(-60, -210, 120, 120); g.restore(); } ) }; });
// do don: A giang tay che cho B dang quy phia sau
themDoi('dodon', (t, o, q) => { const r = Math.sin(t * 1.2) * 2; q.dat(-40, 1, 54, 1);
  return { A: { p: { rig: 'S', nga: 0.14, hy: -86, cP: [-30, -10], cT: [30, -10], tP: q.sA([44, -132 + r]), tT: q.sA([-34, -118 + r]), banP: 'che', banT: 'che', coP: -1.2, coT: -1.2, gP: 1 }, m: { xoay: 0.3, bc: 'quyet' } },
    B: { p: { rig: 'S', quy: 1, hy: -44, nga: 0.2, dau: -0.1, tP: q.sB([18, -56]), tT: q.sB([24, -62]), banP: 'nam', banT: 'nam' }, m: { xoay: 0.6, bc: 'so', nhin: [0.4, -0.5] } },
    lop: [['B', 'sau'], ['B', 'than'], ['B', 'truoc'], ['A', 'sau'], ['A', 'than'], ['A', 'truoc']] }; });
// truyen noi luc: B ngoi xep bang, A quy sau lung, hai ban tay ap lung B
themDoi('truyennoiluc', (t, o, q) => { const k = 0.5 + 0.5 * Math.sin(t * 0.9); q.dat(-56, 1, 16, 1);
  return { A: { p: { rig: 'S', quy: 1, hy: -40, nga: 0.16, tP: q.sA([44, -70]), tT: q.sA([40, -84]), banP: 'che', banT: 'che', coP: -1.1, coT: -1.1, gP: 1 }, m: { xoay: 0.4, bc: 'quyet' } },
    B: { p: { rig: 'F', the: 'ngoi', tayT: [-24, 62], tayP: [24, 62], banT: 'up', banP: 'up', coT: -0.3, coP: 0.3 }, m: { xoay: 0.1, bc: 'met' } },
    giua: ((g) => { g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.25 + k * 0.35; g.fillStyle = rg(g, 0, -80, 96, [0, '#eaf6ff'], [0.4, '#9fc8ff55'], [1, '#9fc8ff00']); g.fillRect(-120, -190, 240, 200); g.restore(); } ) }; });
// cham chen: hai nguoi ngoi doi dien nang chen ruou
themDoi('dochen', (t, o, q) => { const r = Math.sin(t * 1.1) * 2; q.dat(-72, 1, 72, -1);
  const chen = (s) => (g) => { g.save(); g.translate(s * 22, -96 + r); vat(g, 'chenruou', 0, 0, { s: 0.85 }); g.restore(); };
  return { A: { p: { rig: 'S', xb: 1, hy: -20, nga: 0.08, tP: q.sA([30, -98 + r]), tT: q.sA([34, -56]), banP: 'nam', banT: 'buong', coP: -0.5, vat: chen(1) }, m: { xoay: 0.35, bc: 'vui' } },
    B: { p: { rig: 'S', xb: 1, hy: -20, nga: 0.08, tP: q.sB([-30, -98 - r]), tT: q.sB([-34, -56]), banP: 'nam', banT: 'buong', coP: -0.5, vat: chen(-1) }, m: { xoay: -0.35, bc: 'vui' } } }; });

// ================================ 8. BIEU CAM ================================
BIEUCAM.quyet_sat = { ...BIEUCAM.quyet, may: -0.9, nheo: 0.7, mo: 0.74, rang: 0.5, cong: -0.3, rong: 0.86 };
BIEUCAM.ngaonghe = { ...BIEUCAM.binhthan, may: 0.3, nheo: 0.3, mo: 0.8, cong: 0.5, mep: 0.8, rong: 1, nhinY: -0.15 };
BIEUCAM.noithuong = { ...BIEUCAM.om, may: 0.7, nheo: 0.6, mo: 0.5, rang: 0.7, cong: -0.6, tai: 0.7, mohoi: 0.8, run: 0.7 };
BIEUCAM.cuongong = { ...BIEUCAM.vui, may: 0.4, nheo: 0.3, cong: 1, ha: 0.8, rong: 1.5, mep: 0.4, nhinY: -0.2 };

// ================================ 9. VAI ================================
const GIAY = { k: 'giay', mau: '#3a2f2c' }, UNG = { k: 'ung', mau: '#2b2532' }, QT = { k: 'quan', mau: '#efe8d8' };
const that = (mau, rong = 8, dai = 70) => ({ mau, rong, dai });
const N = 'nuockhac';
themVai('hiepkhach', { kmieng: 'chumchim', mui: 'be', nhom: N, nhan: 'Hiệp khách', nuoc: 'Trung Quốc, giang hồ', tuoi: 28, da: 1, mat: 'hamban', kmat: 'dai', kmay: 'ram', toc: { sau: 'buidinh', truoc: 'chainguoc' }, tuthe: 'thukiem', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#3f5a7a', ve: '#2b3a52', lot: '#f6efe0', dai: 120, van: 'may', vanC: '#6f8aa8' }, that: that('#2b2532'), duoi: QT, chan: GIAY, dau: { mu: 'khong' } },
  duong: { ao: { k: 'giao', tay: 'thuong', mau: '#7a6a52', ve: '#5a4a38', lot: '#efe6d2', dai: 118 }, that: that('#4a3a2c'), duoi: { k: 'quan', mau: '#d9cdb4' }, chan: GIAY, phu: [{ k: 'khanvat', mau: '#8a7a5a' }], dau: { mu: 'nonrong', muC: '#c9a862' } },
  le: { ao: { k: 'vien', tay: 'thung', mau: '#2f4a3a', ve: '#f6efe0', dai: 136, thung: 42 }, that: that('#7a4a2c', 9), duoi: QT, chan: UNG, dau: { mu: 'duongcan' } } } });
themVai('nuhiep', { kmieng: 'day', mui: 'cao', nhom: N, nhan: 'Nữ hiệp', nuoc: 'Trung Quốc, giang hồ', nu: 1, tuoi: 22, da: '#f9dfc6', mat: 'xoan', kmat: 'loi', kmay: 'laLieu', moi: '#c0392f', toc: { sau: 'buidinh', truoc: 'regiua' }, tuthe: 'thukiem', bo: {
  thuong: { ao: { k: 'giao', tay: 'thung', mau: '#f1ece0', ve: '#cfd8dc', lot: '#f6efe0', dai: 96, thung: 36 }, that: that('#8fa8b0', 6, 64), duoi: { k: 'vay', mau: '#e9e4d6', dai: 6, xep: 11, no: 1.1, gau: '#8fa8b0' }, chan: { k: 'giay', mau: '#e0d6c0' }, dau: { mu: 'khong', tram: 'hoa' } },
  lam: { ao: { k: 'giao', tay: 'thung', mau: '#4f7a9a', ve: '#2f5a7a', lot: '#f6efe0', dai: 96, thung: 34, van: 'mai', vanC: '#9fc4d8' }, that: that('#2f4a5a', 6, 64), duoi: { k: 'vay', mau: '#dfe8ec', dai: 6, xep: 11, no: 1.08 }, chan: { k: 'giay', mau: '#4a4038' }, dau: { mu: 'khong', tram: 'vang' } } } });
themVai('daosi', { kmieng: 'rong', mui: 'nho', nhom: N, nhan: 'Đạo sĩ', nuoc: 'Trung Quốc, đạo quán', tuoi: 46, da: 1, mat: 'nhon', kmat: 'loi', kmay: 'cum', rau: 'bachom', toc: { sau: 'traidao', truoc: 'chainguoc' }, tuthe: ['camvat', { vat: 'phattran', x: 46, y: 34, r: -0.1 }], bo: {
  thuong: { ao: { k: 'giao', tay: 'thung', mau: '#2f4a3a', ve: '#1f3328', lot: '#efe6d2', dai: 140, thung: 46 }, that: that('#8a7a4a', 7), duoi: QT, chan: GIAY, dau: { mu: 'daoquan', muC: '#2f4a3a' } },
  le: { ao: { k: 'vien', tay: 'thung', mau: '#d9c9a0', ve: '#f6efe0', dai: 142, thung: 50, van: 'may', vanC: '#b8a878' }, that: that('#7a2a24', 8), duoi: QT, chan: UNG, dau: { mu: 'daoquan', muC: '#7a4a2c' } } } });
themVai('chuongmon', { taiDai: 1, kmieng: 'rong', mui: 'tet', nhom: N, nhan: 'Chưởng môn', nuoc: 'Trung Quốc, giang hồ', tuoi: 64, da: 2, mat: 'gocao', kmat: 'sup', kmay: 'ram', rau: 'bachom', tocC: '#cfc8c2', dang: 'dam', toc: { sau: 'traidao', truoc: 'chainguoc' }, tuthe: 'chapsau', bo: {
  le: { ao: { k: 'vien', tay: 'thung', mau: '#6b3a58', ve: '#f6efe0', dai: 146, thung: 52, van: 'may', vanC: '#a87aa0' }, that: that('#2b2532', 9), duoi: QT, chan: UNG, dau: { mu: 'duongcan', muC: '#2b2532' } },
  thuong: { ao: { k: 'giao', tay: 'thung', mau: '#4a4a52', ve: '#33333a', lot: '#efe6d2', dai: 142, thung: 44 }, that: that('#5a4436', 8), duoi: QT, chan: GIAY, dau: { mu: 'daoquan', muC: '#4a4a52' } } } });
themVai('detu', { kmieng: 'mong', mui: 'be', nhom: N, nhan: 'Đệ tử môn phái', nuoc: 'Trung Quốc, giang hồ', tuoi: 17, da: 0, mat: 'xoan', kmat: 'sup', kmay: 'thang', toc: { sau: 'buidinh', truoc: 'chainguoc' }, tuthe: 'chapbung', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#9aa0a8', ve: '#6f7680', lot: '#f1ece0', dai: 112 }, that: that('#4a4038', 7), duoi: { k: 'quan', mau: '#e6dfcc' }, chan: GIAY, dau: { mu: 'khong' } },
  lao: { ao: { k: 'giao', tay: 'thuong', mau: '#8a7a5a', ve: '#6a5a40', lot: '#efe6d2', dai: 108 }, that: that('#5a4436', 6), duoi: { k: 'quan', mau: '#d9cdb4' }, chan: { k: 'dat' }, dau: { mu: 'khong' } } } });
themVai('nudetu', { kmieng: 'mong', mui: 'nhon', nhom: N, nhan: 'Nữ đệ tử', nuoc: 'Trung Quốc, giang hồ', nu: 1, tuoi: 18, da: '#f9dfc6', mat: 'tronco', kmat: 'dai', kmay: 'caocong', moi: '#c94a4a', toc: { sau: 'haibui', truoc: 'regiua' }, tuthe: 'chapbung', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#cfd8dc', ve: '#8fa8b0', lot: '#f6efe0', dai: 92 }, that: that('#8fa8b0', 6, 60), duoi: { k: 'vay', mau: '#e9e4d6', dai: 6, xep: 9, no: 1.06 }, chan: { k: 'giay', mau: '#7a6a58' }, dau: { mu: 'khong', tram: 'hoa' } },
  luyen: { ao: { k: 'giao', tay: 'thuong', mau: '#9aa84a', ve: '#6f7a34', lot: '#f1ece0', dai: 90 }, that: that('#5a4436', 6, 60), duoi: { k: 'quan', mau: '#e6dfcc' }, chan: { k: 'giay', mau: '#4a4038' }, dau: { mu: 'khong' } } } });
themVai('satthu', { kmieng: 'mong', mui: 'hech', nhom: N, nhan: 'Sát thủ áo đen', nuoc: 'Trung Quốc, giang hồ', tuoi: 30, da: 1, mat: 'banh', kmat: 'to', kmay: 'cum', toc: { sau: 'gon', truoc: 'chainguoc' }, tuthe: 'thukiem', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#2a2630', ve: '#17141c', lot: '#3a3340', dai: 116 }, that: that('#17141c', 8), duoi: { k: 'quan', mau: '#2f2b36' }, chan: { k: 'giay', mau: '#17141c' }, dau: { mu: 'khanbit', muC: '#2a2630' } },
  tra: { ao: { k: 'giao', tay: 'thuong', mau: '#6a5f52', ve: '#4a4238', lot: '#efe6d2', dai: 114 }, that: that('#4a3a2c', 7), duoi: { k: 'quan', mau: '#d9cdb4' }, chan: GIAY, dau: { mu: 'nonrong', muC: '#b89a62', rem: 1 } } } });
themVai('tieunhi', { mui: 'nhon', nhom: N, nhan: 'Tiểu nhị khách điếm', nuoc: 'Trung Quốc, giang hồ', tuoi: 21, da: 1, mat: 'moc', kmat: 'motmi', kmay: 'xech', kmieng: 'mong', toc: { sau: 'gon', truoc: 'chainguoc' }, tuthe: ['camvat', { vat: 'khaytra', x: 54, y: 30, dy: -10, s: 0.8 }], bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#c9b48a', ve: '#a08a5a', lot: '#f1ece0', dai: 104 }, that: that('#7a3a2c', 7), duoi: { k: 'quan', mau: '#e6dfcc' }, chan: { k: 'dep' }, phu: [{ k: 'khanvat', mau: '#e0d6c0' }], dau: { mu: 'khandong', muC: '#8a7a5a' } },
  lao: { ao: { k: 'giao', tay: 'thuong', mau: '#a89a74', ve: '#80714e', lot: '#efe6d2', dai: 102 }, that: that('#5a4436', 6), duoi: { k: 'quan', mau: '#d9cdb4' }, chan: { k: 'dat' }, dau: { mu: 'khandong', muC: '#6a5a40' } } } });
themVai('caibang', { kmieng: 'rong', mui: 'nho', nhom: N, nhan: 'Đệ tử cái bang', nuoc: 'Trung Quốc, giang hồ', tuoi: 36, da: 2, mat: 'tronco', kmat: 'sau', kmay: 'kiem', rau: 'ria', toc: { sau: 'roi', truoc: 'roi' }, tuthe: 'chonggaycai', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#8a7a5a', ve: '#6a5a40', lot: '#d9cdb4', dai: 110, va: 1 }, that: that('#5a4436', 7), duoi: { k: 'quan', mau: '#bdb193' }, chan: { k: 'dat' }, dau: { mu: 'khong' } },
  ret: { ao: { k: 'giao', tay: 'thuong', mau: '#6a5f52', ve: '#4a4238', lot: '#c9bfa8', dai: 112, va: 1 }, that: that('#4a3a2c', 7), duoi: { k: 'quan', mau: '#a89a7a' }, chan: { k: 'dat' }, phu: [{ k: 'khanvat', mau: '#8a7a5a' }], dau: { mu: 'khong' } } } });
themVai('magiao', { kmieng: 'rong', mui: 'hech', nhom: N, nhan: 'Giáo chúng ma giáo', nuoc: 'Trung Quốc, giang hồ', tuoi: 33, da: 1, mat: 'tronco', kmat: 'to', kmay: 'cum', toc: { sau: 'buidinh', truoc: 'chainguoc' }, tuthe: 'camgiao', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#7a2a24', ve: '#4f1a18', lot: '#2a1a18', dai: 118, van: 'may', vanC: '#b05a4a' }, that: that('#17141c', 9), duoi: { k: 'quan', mau: '#3a2f2c' }, chan: UNG, dau: { mu: 'khong' } },
  le: { ao: { k: 'vien', tay: 'thung', mau: '#2a2630', ve: '#f6efe0', dai: 138, thung: 44, van: 'may', vanC: '#7a4a7a' }, that: that('#a5322a', 9), duoi: { k: 'quan', mau: '#3a3340' }, chan: UNG, dau: { mu: 'duongcan', muC: '#17141c' } } } });
themVai('laotienboi', { kmieng: 'chumchim', mui: 'khoam', nhom: N, nhan: 'Lão tiền bối', nuoc: 'Trung Quốc, giang hồ', tuoi: 78, da: 2, mat: 'dai', kmat: 'cup', kmay: 'cum', rau: 'bachom', tocC: '#d6d0ca', dang: 'gay', toc: { sau: 'roi', truoc: 'chainguoc' }, tuthe: 'uongho', bo: {
  thuong: { ao: { k: 'giao', tay: 'thung', mau: '#a89a74', ve: '#80714e', lot: '#efe6d2', dai: 136, thung: 40 }, that: that('#5a4436', 7), duoi: QT, chan: { k: 'dep' }, dau: { mu: 'khong' } },
  le: { ao: { k: 'vien', tay: 'thung', mau: '#6f8a9a', ve: '#f6efe0', dai: 140, thung: 46 }, that: that('#4a3a2c', 8), duoi: QT, chan: GIAY, dau: { mu: 'dongpha' } } } });

// ================= 10. BINH KHI BO SUNG (phac theo ban dien anh) =================
const V2 = themVat, INK2 = INK;
// kiem co tua do o chuoi
V2('kiemtua', (g, o = {}) => { const L = o.dai || 300, t = o.t || 0;
  net(g, [[0, 0], [0, -L * 0.22]], 13, INK); net(g, [[0, 0], [0, -L * 0.22]], 8, '#3a2a22');
  kh(g, R(-9, -L * 0.24, 18, 12, 2), '#c9a03a', null, 2.4);
  kh(g, R(-30, -L * 0.28, 60, 13, 4), '#c9a03a', (g) => { net(g, [[-30, -L * 0.28 + 6], [30, -L * 0.28 + 6]], 2.4, '#8a6a2a', 0.7); }, 3);
  kh(g, curve([[-11, -L * 0.28, 1], [-9, -L * 0.72], [0, -L, 1], [9, -L * 0.72], [11, -L * 0.28, 1]]), '#cfd8dc', (g) => { g.fillStyle = '#eef4f6'; g.fill(curve([[-4, -L * 0.3], [-3, -L * 0.74], [0, -L * 0.96], [2, -L * 0.74], [3, -L * 0.3]])); }, 3);
  for (let i = 0; i < 5; i++) { const x = -8 + i * 4, sw = Math.sin(t * 2.4 + i) * 5; net(g, [[x * 0.4, -L * 0.2], [x + sw, -L * 0.06], [x * 1.3 + sw, L * 0.1]], 3.4, '#a5322a'); } });
// dao don dao luoi cong
V2('daodon', (g, o = {}) => { const L = o.dai || 300; net(g, [[0, 0], [0, -L * 0.3]], 13, INK); net(g, [[0, 0], [0, -L * 0.3]], 8, '#4a3328');
  kh(g, ell(0, -L * 0.3, 20, 8), '#c9a03a', null, 2.6);
  kh(g, curve([[-10, -L * 0.32, 1], [-12, -L * 0.6], [-6, -L * 0.88], [14, -L, 1], [22, -L * 0.86], [16, -L * 0.56], [11, -L * 0.32, 1]]), '#cfd8dc', (g) => { net(g, [[-4, -L * 0.36], [2, -L * 0.9]], 2.6, '#9fb0b8', 0.8); }, 3.2); });
// roi mem (nhuyen tien) chin dot
V2('roimem', (g, o = {}) => { const t = o.t || 0, n = o.n || 9, L = o.dai || 260;
  net(g, [[0, 0], [0, -34]], 12, INK); net(g, [[0, 0], [0, -34]], 7, '#3a2a22');
  let x = 0, y = -36; for (let i = 0; i < n; i++) { const a = Math.sin(t * 2 + i * 0.7) * 0.4 + (o.cong ?? 0.25) * i / n; x += Math.sin(a) * L / n; y -= Math.cos(a) * L / n;
    kh(g, ell(x, y, 8 - i * 0.3, 9 - i * 0.3), i & 1 ? '#8a8f96' : '#cfd8dc', null, 2.2); }
  kh(g, ell(x, y - 8, 7), '#c9a03a', null, 2) });
// truy thu (dao gam)
V2('truythu', (g, o = {}) => { const L = o.dai || 130; net(g, [[0, 0], [0, -L * 0.34]], 11, INK); net(g, [[0, 0], [0, -L * 0.34]], 6.4, '#2b2532');
  kh(g, R(-14, -L * 0.38, 28, 9, 2), '#c9a03a', null, 2.2);
  kh(g, curve([[-7, -L * 0.4, 1], [-6, -L * 0.78], [0, -L, 1], [6, -L * 0.78], [7, -L * 0.4, 1]]), '#dfe8ec', null, 2.6); });
// phi tieu (am khi hinh sao)
V2('phitieu', (g, o = {}) => { const r = o.r || 46, P = []; for (let i = 0; i < 8; i++) { const a = i * TAU / 8 - 1.5708, d = i % 2 ? r * 0.4 : r; P.push([Math.cos(a) * d, Math.sin(a) * d - r, 1]); }
  kh(g, curve(P), o.mau || '#9fb0b8', (g) => { g.fillStyle = '#6f7680'; for (let i = 0; i < 4; i++) { const a = i * TAU / 4 - 1.5708; g.fill(ell(Math.cos(a) * r * 0.6, Math.sin(a) * r * 0.6 - r, r * 0.1)); } }, 3);
  kh(g, ell(0, -r, r * 0.22), '#2b2532', null, 2.2); });
// ngan cham (kim bac) cam tren tay hoac bay
V2('nganchim', (g, o = {}) => { const L = o.dai || 46; net(g, [[0, 0], [0, -L]], 4.4, INK); net(g, [[0, 0], [0, -L]], 2.2, '#dfe8ec'); kh(g, ell(0, 2, 3.4), '#c9a03a', null, 1.6); });
// thiet phien (quat sat)
V2('thietphien', (g, o = {}) => { const h = o.h || 140, mo2 = o.mo ?? 1;
  net(g, [[0, 0], [0, -h * 0.3]], 9, INK); net(g, [[0, 0], [0, -h * 0.3]], 5, '#2b2532');
  if (mo2) { kh(g, curve([[-h * 0.42, -h * 0.4, 1], [-h * 0.34, -h * 0.8], [0, -h, 1], [h * 0.34, -h * 0.8], [h * 0.42, -h * 0.4, 1], [0, -h * 0.3, 1]]), o.mau || '#2f3a44', (g) => { for (let i = -3; i <= 3; i++) net(g, [[0, -h * 0.32], [i * h * 0.12, -h * 0.94]], 3, '#8a9099', 0.9);
      g.strokeStyle = '#c9a03a'; g.lineWidth = 2.6; g.stroke(curve([[-h * 0.36, -h * 0.5], [0, -h * 0.42], [h * 0.36, -h * 0.5]], false)); }, 3.4); }
  else { kh(g, R(-9, -h, 18, h * 0.72, 3), o.mau || '#2f3a44', null, 3); } });
// mat na sat (sat thu / ma giao)
V2('matnasat', (g, o = {}) => { kh(g, curve([[-34, -52, 1], [-38, -16], [-24, 10], [0, 18, 1], [24, 10], [38, -16], [34, -52, 1], [0, -60, 1]]), o.mau || '#8a8f96', (g) => {
    for (const s of [-1, 1]) kh(g, curve([[s * 8, -36, 1], [s * 26, -40], [s * 28, -26, 1], [s * 10, -24]]), '#2b2532', null, 2);
    net(g, [[-16, -4], [16, -4]], 3, '#3a3f46', 0.8); net(g, [[0, -34], [0, -8]], 2.4, '#6f7680', 0.7); }, 3.4); });
// truong thuong co tua do
V2('truongthuong', (g, o = {}) => { const L = o.dai || 420, t = o.t || 0; net(g, [[0, 0], [0, -L * 0.84]], 11, INK); net(g, [[0, 0], [0, -L * 0.84]], 6.4, '#5a4030');
  for (let i = 0; i < 4; i++) { const sw = Math.sin(t * 2.2 + i) * 4; net(g, [[0, -L * 0.84], [(i - 1.5) * 6 + sw, -L * 0.74]], 4.4, '#a5322a'); }
  kh(g, curve([[-7, -L * 0.86, 1], [-6, -L * 0.94], [0, -L, 1], [6, -L * 0.94], [7, -L * 0.86, 1]]), '#dfe8ec', null, 2.6); });
// song con (hai khuc con noi day)
V2('songcon', (g, o = {}) => { const L = o.dai || 120, a = o.goc ?? 0.6;
  net(g, [[0, 0], [0, -L]], 13, INK); net(g, [[0, 0], [0, -L]], 8, '#4a3328');
  net(g, [[0, -L], [Math.sin(a) * 26, -L - 22]], 3.4, '#8a8f96');
  g.save(); g.translate(Math.sin(a) * 26, -L - 22); g.rotate(a + 1.2); net(g, [[0, 0], [0, -L]], 13, INK); net(g, [[0, 0], [0, -L]], 8, '#4a3328'); g.restore(); });
