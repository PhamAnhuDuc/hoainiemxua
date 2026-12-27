// taydu.js — bo TAY DU KY: do vat, mu, can tay, can vat, con vat, tu the, the doi, bieu cam, vai.
// Than tien - yeu quai ve theo loi chibi vien nau cua pack. Nguon: references/tu-lieu-taydu.md
import { TAU, INK, curve, ell, R, poly, kh, net, mix, toi, sang, lerp, clamp, em, rng, lg, rg } from './but.js';
import { themVat, vat, VAT, que, vanGo } from './vat.js';
import { themVatGan } from './vatgan.js';
import { themCan, tayCan } from './can.js';
import { themConVat } from './convat.js';
import { themThe, THE } from './the.js';
import { themDoi } from './doi.js';
import { BIEUCAM } from './bieucam.js';
import { themVai } from './vai.js';
import { themMu, MU } from './mu.js';
import { themPhu, beRong } from './ao.js';
import { chuHan } from './do.js';

const T = themVat, VANG = '#d9a63a', VANG2 = '#f0cf6a', SON = '#a5322a', MAY = '#f2f4f6';

// ================================ 1. DO VAT ================================
// thiet bang: gay sat hai dau vong vang. o: { dai, ngang: 1 (nam ngang) }
T('thietbang', (g, o = {}) => { const L = o.dai || 320, w = o.w || 13; g.save(); if (o.ngang) g.rotate(1.5708);
  net(g, [[0, 0], [0, -L]], w + 6, INK); net(g, [[0, 0], [0, -L]], w, o.mau || '#6f7a84');
  net(g, [[-w * 0.22, -8], [-w * 0.22, -L + 8]], w * 0.26, '#cfd8dc', 0.8);
  for (const y of [-14, -L + 14]) { kh(g, R(-w * 1.5, y - 16, w * 3, 32, 4), VANG, (g) => { net(g, [[-w * 1.5, y], [w * 1.5, y]], 3, '#a8762a', 0.7); }, 3); }
  g.restore(); });
// dinh ba chin rang
T('dinhba', (g, o = {}) => { const L = o.dai || 330; net(g, [[0, 0], [0, -L * 0.78]], 15, INK); net(g, [[0, 0], [0, -L * 0.78]], 10, '#6b4a30');
  kh(g, R(-52, -L * 0.86, 104, 22, 4), '#8a8f96', null, 3.2);
  for (let i = -2; i <= 2; i++) { const x = i * 24; kh(g, curve([[x - 8, -L * 0.86, 1], [x - 6, -L * 0.96], [x, -L * 1.06, 1], [x + 6, -L * 0.96], [x + 8, -L * 0.86, 1]]), '#cfd8dc', null, 2.6); }
  kh(g, R(-14, -L * 0.8, 28, 16, 3), VANG, null, 2.4); });
// bao truong (thien truong) 9 vong
T('baotruong', (g, o = {}) => { const L = o.dai || 330; net(g, [[0, 0], [0, -L * 0.82]], 13, INK); net(g, [[0, 0], [0, -L * 0.82]], 8, '#8a5f3e');
  kh(g, curve([[-26, -L * 0.82, 1], [-30, -L * 0.95], [0, -L * 1.06, 1], [30, -L * 0.95], [26, -L * 0.82, 1]]), VANG, (g) => { kh(g, ell(0, -L * 0.94, 11, 13), VANG2, null, 2); }, 3.2);
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { g.strokeStyle = VANG2; g.lineWidth = 3.4; g.stroke(ell(s * (20 + i * 4), -L * 0.84 + i * 11, 9, 9)); } });
// vong kim co
T('vongkimco', (g, o = {}) => { const r = o.r || 40; g.strokeStyle = INK; g.lineWidth = 11; g.stroke(ell(0, -r, r, r * 0.9)); g.strokeStyle = VANG; g.lineWidth = 7; g.stroke(ell(0, -r, r, r * 0.9));
  for (const s of [-1, 1]) { kh(g, curve([[s * 6, -r * 1.9, 1], [s * 20, -r * 2.1], [s * 13, -r * 1.72, 1]]), VANG2, null, 2.2); } });
// bat vang khat thuc
T('batvang', (g, o = {}) => { const w = o.w || 50; kh(g, curve([[-w, -w * 0.8, 1], [-w * 0.86, -w * 0.3], [-w * 0.5, 0, 1], [w * 0.5, 0, 1], [w * 0.86, -w * 0.3], [w, -w * 0.8, 1]]), o.mau || VANG, (g) => { g.fillStyle = lg(g, -w, 0, w, 0, [0, '#ffe9a8'], [0.5, VANG], [1, '#a8762a']); g.fillRect(-w, -w, w * 2, w); g.strokeStyle = '#a8762a'; g.lineWidth = 2.6; g.stroke(ell(0, -w * 0.62, w * 0.82, w * 0.2)); }, 3.4);
  kh(g, ell(0, -w * 0.8, w, w * 0.26), sang(o.mau || VANG, 0.3), null, 3); });
// ho lo tim (dung yeu quai)
T('holotim', (g, o = {}) => { const c = o.mau || '#7a4a8c';
  kh(g, curve([[-30, -34, 1], [-34, -60], [-16, -78], [-18, -96], [-11, -112, 1], [11, -112, 1], [18, -96], [16, -78], [34, -60], [30, -34, 1], [0, -16, 1]]), c, (g) => { g.fillStyle = lg(g, -34, 0, 34, 0, [0, '#ffffff55'], [0.45, '#ffffff00'], [1, '#1a102066']); g.fillRect(-34, -116, 68, 116); chuHan(g, '葫', 0, -56, '#e9c66a', 20); }, 4);
  kh(g, R(-9, -124, 18, 14, 2), VANG, null, 2.6); net(g, [[-14, -100], [-34, -74]], 4, '#c9a83a'); net(g, [[14, -100], [34, -74]], 4, '#c9a83a');
  if (o.khoi) { VAT.khoi?.(g, { t: o.t || 0, y: -128, cao: 180, rong: 26, a: 0.5, mau: '#c9a0e0' }); } });
// quat ba tieu
T('quatbatieu', (g, o = {}) => { const h = o.h || 170; net(g, [[0, 0], [0, -h * 0.34]], 11, INK); net(g, [[0, 0], [0, -h * 0.34]], 7, '#6b4a30');
  kh(g, curve([[-h * 0.5, -h * 0.4, 1], [-h * 0.42, -h * 0.82], [0, -h, 1], [h * 0.42, -h * 0.82], [h * 0.5, -h * 0.4, 1], [0, -h * 0.3, 1]]), o.mau || '#9aa84a', (g) => { for (let i = -4; i <= 4; i++) net(g, [[0, -h * 0.34], [i * h * 0.1, -h * 0.94]], 2.6, '#6f7a34', 0.8); g.strokeStyle = '#6f7a34'; g.lineWidth = 2.4; g.stroke(curve([[-h * 0.44, -h * 0.5], [0, -h * 0.42], [h * 0.44, -h * 0.5]], false)); }, 3.6); });
// cuon kinh buoc vai vang
T('kinhthu', (g, o = {}) => { const w = o.w || 110, h = o.h || 70;
  kh(g, R(-w / 2, -h, w, h, 4), o.mau || '#e0c98a', (g) => { for (let i = 0; i < 6; i++) net(g, [[-w / 2 + 8 + i * (w - 16) / 5, -h + 6], [-w / 2 + 8 + i * (w - 16) / 5, -6]], 2.4, '#b8a06a', 0.8); }, 3.4);
  net(g, [[-w / 2 - 4, -h * 0.62], [w / 2 + 4, -h * 0.62]], 9, SON); kh(g, R(-20, -h - 16, 40, 20, 3), '#c23a2c', (g) => chuHan(g, '經', 0, -h - 6, '#f6e8c0', 14), 2.6); });
// trang hat
T('tranghat', (g, o = {}) => { const r = o.r || 34, c = o.mau || '#7a4a30'; for (let i = 0; i < 18; i++) { const a = i * TAU / 18; kh(g, ell(Math.cos(a) * r, -r + Math.sin(a) * r * 0.9, 6.4), i % 6 === 0 ? '#c9a862' : c, null, 1.8); } });
// dao tien tren canh
T('daotien', (g, o = {}) => { const s = o.s2 || 1; kh(g, curve([[0, -34, 1], [-26, -50], [-22, -82], [0, -96, 1], [22, -82], [26, -50]]), '#f3a8a0', (g) => { g.fillStyle = '#e88a90'; g.fill(ell(10, -70, 13, 20)); g.fillStyle = '#f9d0c4'; g.fill(ell(-10, -76, 10, 14)); net(g, [[0, -96], [0, -40]], 2.4, '#d98a84', 0.6); }, 3.4);
  net(g, [[0, -96], [10, -112]], 4, '#6a5a38'); kh(g, curve([[10, -112, 1], [30, -126], [44, -112, 1], [26, -104]]), '#5f8a48', null, 2.4); });
// dam may (can dau van): dat duoi chan
T('dammay', (g, o = {}) => { const w = o.w || 200, t = o.t || 0, c = o.mau || MAY;
  for (let i = 0; i < 3; i++) { const k = 1 - i * 0.22, y = -i * 13 + Math.sin(t * 1.2 + i) * 3;
    kh(g, curve([[-w / 2 * k, y, 1], [-w * 0.3 * k, y - 28 * k], [-w * 0.08 * k, y - 16 * k], [w * 0.1 * k, y - 34 * k], [w * 0.32 * k, y - 18 * k], [w / 2 * k, y, 1], [w * 0.2 * k, y + 14 * k], [-w * 0.2 * k, y + 14 * k]]), i ? sang(c, 0.1 * i) : c, null, 3.4); } });
// lo bat quai
T('lobatquai', (g, o = {}) => { const t = o.t || 0, c = o.mau || '#7a6a58';
  for (const x of [-50, 0, 50]) { net(g, [[x * 0.6, -34], [x, 0]], 14, INK); net(g, [[x * 0.6, -34], [x, 0]], 9, toi(c, 0.3)); }
  kh(g, curve([[-70, -38, 1], [-82, -110], [-62, -168], [-30, -186, 1], [30, -186, 1], [62, -168], [82, -110], [70, -38, 1]]), c, (g) => { g.strokeStyle = VANG; g.lineWidth = 3; for (let i = 0; i < 3; i++) g.stroke(ell(0, -72 - i * 34, 62 - i * 7, 11));
    for (let i = 0; i < 8; i++) { const a = i * TAU / 8; net(g, [[Math.cos(a) * 34, -112 + Math.sin(a) * 34], [Math.cos(a) * 46, -112 + Math.sin(a) * 46]], 3.4, VANG2, 0.9); }
    kh(g, ell(0, -112, 24), '#2a2630', (g) => { kh(g, ell(0, -124, 12, 12), '#efe6d2', null, 1.6); kh(g, ell(0, -100, 12, 12), '#2a2630', null, 1.6); }, 2.4); }, 4.2);
  kh(g, R(-30, -66, 60, 36, 4), '#2a1a16', (g) => { const k = 0.8 + 0.2 * Math.sin(t * 6); g.fillStyle = rg(g, 0, -44, 34 * k, [0, '#ffe08a'], [0.5, '#f07a28cc'], [1, '#f07a2800']); g.fillRect(-36, -70, 72, 44); }, 2.8);
  kh(g, ell(0, -186, 36, 10), toi(c, 0.2), null, 3); if (o.khoi !== 0) VAT.khoi?.(g, { t, y: -196, cao: 210, rong: 32, a: 0.44, mau: '#e0d0a8' }); });
// bua chu (giay vang chu do)
T('buachu', (g, o = {}) => { const h = o.h || 120, w = o.w || 34; kh(g, R(-w / 2, -h, w, h, 2), '#e9c66a', (g) => { g.strokeStyle = '#c23a2c'; g.lineWidth = 3; for (let i = 0; i < 5; i++) { const y = -h + 16 + i * (h - 26) / 5; g.beginPath(); g.moveTo(-w / 4, y); g.lineTo(w / 4, y - 4); g.stroke(); g.beginPath(); g.arc(0, y + 6, 5, 0.3, 3); g.stroke(); } net(g, [[0, -h + 8], [0, -8]], 2.4, '#c23a2c', 0.8); }, 3); });
// chuong tien treo
T('chuongtien', (g, o = {}) => { const h = o.h || 70; kh(g, curve([[-h * 0.44, 0, 1], [-h * 0.42, -h * 0.5], [-h * 0.2, -h * 0.9], [0, -h, 1], [h * 0.2, -h * 0.9], [h * 0.42, -h * 0.5], [h * 0.44, 0, 1]]), o.mau || '#b8923a', (g) => { g.strokeStyle = '#8a6a2a'; g.lineWidth = 2.6; g.stroke(ell(0, -h * 0.45, h * 0.4, h * 0.1)); }, 3.4);
  kh(g, ell(0, 0, h * 0.44, h * 0.11), toi(o.mau || '#b8923a', 0.2), null, 3); kh(g, ell(0, -h - 6, 7, 8), VANG, null, 2.4); });
// cot da (nui de): tang da lon co bua dan
T('cotda', (g, o = {}) => { const h = o.h || 400, w = o.w || 220, r = rng(o.seed || 5);
  kh(g, curve([[-w / 2, 0, 1], [-w * 0.46, -h * 0.4], [-w * 0.38, -h * 0.78], [-w * 0.2, -h, 1], [w * 0.24, -h * 0.96], [w * 0.42, -h * 0.6], [w / 2, 0, 1]]), '#8f8a80', (g) => { for (let i = 0; i < 50; i++) { const x = -w / 2 + r() * w, y = -r() * h; g.fillStyle = mix('#8f8a80', r() < 0.5 ? '#6a645c' : '#a8a298', r() * 0.6); g.fill(ell(x, y, 16 + r() * 26, 7 + r() * 11, r())); } }, 4.4);
  if (o.bua !== 0) { g.save(); g.translate(-w * 0.04, -h * 0.72); g.rotate(-0.08); vat(g, 'buachu', 0, 0, { h: h * 0.3, w: w * 0.3 }); g.restore(); } });

// ================================ 2. MU ================================
// mat hau: long vang nau bao quanh, chua mat hinh qua dao de lo mat - mui - mieng, vanh kim co tren tran
const LONG = '#b07a3e', LONG2 = '#8a5a2c';
themMu('kimco', { cheToc: 1, truoc(g, v, gn) {
    if (gn === 'lg') { g.strokeStyle = INK; g.lineWidth = 11; g.stroke(ell(0, -40, 48, 18)); g.strokeStyle = VANG; g.lineWidth = 7; g.stroke(ell(0, -40, 48, 18)); return; }
    const lech = gn === 'ng' ? 10 : 0;
    // tai khi nhon, co long
    for (const s of [-1, 1]) { const x = s * 54 + lech; kh(g, curve([[x - s * 6, -40, 1], [x + s * 12, -54], [x + s * 18, -30], [x + s * 6, -12, 1], [x - s * 8, -18]]), LONG, (g) => { kh(g, ell(x + s * 4, -32, 7, 11, s * 0.3), '#e8c49a', null, 1.8); }, 3.2); }
    // vanh long: ngoai theo khuon mat, trong la lo hinh qua dao
    const ngoai = curve([[-54 + lech, -18, 1], [-52 + lech, 10], [-44 + lech, 32], [-24 + lech, 48], [0 + lech, 54, 1], [24 + lech, 48], [44 + lech, 32], [52 + lech, 10], [54 + lech, -18, 1], [44 + lech, -44], [18 + lech, -58], [0 + lech, -60, 1], [-18 + lech, -58], [-44 + lech, -44]]);
    const trong = curve([[0 + lech, -40, 1], [-20 + lech, -30], [-31 + lech, -8], [-33 + lech, 12, 1], [-26 + lech, 32], [-12 + lech, 43], [0 + lech, 45, 1], [12 + lech, 43], [26 + lech, 32], [33 + lech, 12, 1], [31 + lech, -8], [20 + lech, -30]]);
    const P = new Path2D(); P.addPath(ngoai); P.addPath(trong);
    g.save(); g.fillStyle = LONG; g.fill(P, 'evenodd');
    g.save(); g.clip(P, 'evenodd'); g.fillStyle = LONG2; const r = rng(4); for (let i = 0; i < 90; i++) { const a = r() * TAU, d = 30 + r() * 26; g.save(); g.translate(lech + Math.cos(a) * d, Math.sin(a) * d - 6); g.rotate(a + 1.57); g.fillRect(-1.6, -7, 3.2, 14); g.restore(); } g.restore();
    g.strokeStyle = INK; g.lineWidth = 4.2; g.stroke(ngoai); g.lineWidth = 3.4; g.stroke(trong); g.restore();
    // vien do quanh hoc mat + song mui
    g.save(); g.globalAlpha = 0.5; g.strokeStyle = '#c2603a'; g.lineWidth = 6;
    for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 19 + lech, -6, 17, 15, 0, 0, TAU); g.stroke(); } g.restore();
    // mom nho: duong vien quanh mieng + hai lo mui
    g.save(); g.strokeStyle = '#c99a6a'; g.lineWidth = 3; g.beginPath(); g.ellipse(lech, 26, 23, 17, 0, 0, TAU); g.stroke();
    g.fillStyle = '#a06a44'; g.fill(ell(lech - 7, 13, 3.6, 2.6)); g.fill(ell(lech + 7, 13, 3.6, 2.6)); g.restore();
    // vanh kim co
    g.strokeStyle = INK; g.lineWidth = 11; g.stroke(ell(lech, -40, 44, 16)); g.strokeStyle = VANG; g.lineWidth = 7; g.stroke(ell(lech, -40, 44, 16)); g.strokeStyle = VANG2; g.lineWidth = 2.6; g.stroke(ell(lech, -42, 44, 16));
    for (const s of [-1, 1]) kh(g, curve([[s * 6 + lech, -54, 1], [s * 19 + lech, -64], [s * 12 + lech, -48, 1]]), VANG2, null, 2.2); } });
// mu long tri: hai chiec long tri dai cong (bo Te Thien Dai Thanh)
themMu('longtri', { cheToc: 1, truoc(g, v, gn, X, L) { MU.kimco.truoc(g, v, gn);
    for (const s of [-1, 1]) { const P = curve([[s * 22, -56], [s * 76, -92], [s * 134, -118], [s * 186, -112]], false); g.strokeStyle = INK; g.lineWidth = 9; g.stroke(P); g.strokeStyle = '#8a5a2c'; g.lineWidth = 5; g.stroke(P);
      for (let i = 0; i < 9; i++) { const u = (i + 0.6) / 9, x = s * lerp(22, 186, u ** 0.85), y = lerp(-56, -112, u ** 0.7) - Math.sin(u * 3) * 10, w = lerp(7, 15, Math.sin(u * 3.14)), h = lerp(11, 26, Math.sin(u * 3.14));
        kh(g, ell(x, y, w, h, s * (0.9 + u * 0.7)), i % 3 === 0 ? '#2b2532' : i & 1 ? '#e0b44a' : '#b8862a', null, 2); } } } });
themMu('tailon', { cheToc: 1, truoc(g, v, gn) { const c = v.da2 || '#9a8a84', lech = gn === 'ng' ? 10 : 0; if (gn === 'lg') return;
    // hai tai to ru xuong hai ben
    for (const s of [-1, 1]) { const x = s * 44 + lech; kh(g, curve([[x - s * 8, -44, 1], [x + s * 30, -50], [x + s * 42, -6], [x + s * 26, 34, 1], [x + s * 2, 22], [x - s * 10, -10]]), c, (g) => { g.fillStyle = toi(c, 0.16); g.fill(curve([[x + s * 2, -34], [x + s * 26, -34], [x + s * 22, 14], [x + s * 6, 14]])); }, 3.4); }
    // mom lon dua ra truoc, hai lo mui to
    kh(g, curve([[-28 + lech, 16, 1], [-30 + lech, 36], [-16 + lech, 46], [0 + lech, 48, 1], [16 + lech, 46], [30 + lech, 36], [28 + lech, 16, 1], [0 + lech, 8, 1]]), c, (g) => { g.fillStyle = sang(c, 0.12); g.fill(ell(lech, 34, 24, 13));
      for (const s of [-1, 1]) kh(g, ell(lech + s * 9, 32, 5.4, 7), toi(c, 0.42), null, 2); net(g, [[lech, 24], [lech, 42]], 2.4, toi(c, 0.3), 0.6); }, 3.6);
    // hai rang nanh nho chia ra
    for (const s of [-1, 1]) kh(g, curve([[lech + s * 15, 44, 1], [lech + s * 20, 54], [lech + s * 10, 46, 1]]), '#f2ead8', null, 2); } });
themMu('tyluc', { truoc(g, v) { kh(g, curve([[-40, -58, 1], [-44, -96], [0, -108, 1], [44, -96], [40, -58, 1]]), v.muC || '#c9a03a', (g) => { for (let i = 0; i < 3; i++) kh(g, R(-26 + i * 18, -98, 14, 22, 3), '#e0c070', (g) => kh(g, ell(-19 + i * 18, -87, 4), '#8a6a2a', null, 1.2), 1.8); }, 3.6);
    kh(g, R(-46, -62, 92, 14, 3), toi(v.muC || '#c9a03a', 0.2), null, 2.8); net(g, [[-44, -54], [-54, -16]], 4, '#c9a03a'); net(g, [[44, -54], [54, -16]], 4, '#c9a03a') } });
themMu('binhthien', { truoc(g, v) { kh(g, R(-34, -92, 68, 36, 4), v.muC || '#2a2630', null, 3.4); kh(g, R(-62, -110, 124, 20, 2), '#1a1620', (g) => { g.fillStyle = VANG; g.fillRect(-60, -108, 120, 4); }, 3.4);
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const x = s * 46; net(g, [[x, -92], [x, -92 + 10 + i * 9]], 2.6, i & 1 ? '#c23a2c' : VANG2); kh(g, ell(x, -92 + 12 + i * 9, 4.4), i & 1 ? '#efe6d2' : VANG, null, 1.4); } } });
themMu('mungoc', { truoc(g, v) { kh(g, curve([[-40, -56, 1], [-36, -92], [0, -104, 1], [36, -92], [40, -56, 1]]), v.muC || '#efe6d2', (g) => { kh(g, ell(0, -86, 13, 15), '#8fc4a8', null, 2.2); }, 3.4);
    for (const s of [-1, 1]) kh(g, curve([[s * 36, -74, 1], [s * 62, -84], [s * 56, -56, 1], [s * 34, -60]]), '#f6efe0', null, 2.6); } });

// ca sa vat cheo vai trai, vien vang o nep
themPhu('cakhasa', (g, v, bo, c, o) => { if (c.lung) return; const m = o.mau || '#c23a2c', b = v.vaiR || 0;
  kh(g, curve([[-22 - b, -8, 1], [-40 - b, 16], [-34, 64], [-6, 104, 1], [30, 96], [8, 46], [4, 2, 1]]), m, (g) => { g.fillStyle = toi(m, 0.18); g.fill(curve([[-20 - b, 0], [-30, 40], [-8, 92], [6, 88], [-6, 40], [-6, 2]]));
    g.strokeStyle = '#e9c66a'; g.lineWidth = 2.4; g.stroke(curve([[-18 - b, -2], [-30, 42], [-4, 98]], false)); g.stroke(curve([[0, 2], [6, 46], [26, 92]], false)); }, 3);
  kh(g, ell(-26 - b, 6, 7, 8), '#e9c66a', null, 2); });

// chuoi chin cai so deo truoc nguc (Sa Tang)
themPhu('chuoiso', (g, v, bo, c, o) => { if (c.lung) { net(g, [[-19, 4], [0, -4], [19, 4]], 6, INK); net(g, [[-19, 4], [0, -4], [19, 4]], 3.4, '#6a5a4a'); return; }
  const R0 = o.r || 26, n = 9; for (let i = 0; i < n; i++) { const a = Math.PI * (i + 0.5) / n, x = -Math.cos(a) * (R0 + 4), y = 6 + Math.sin(a) * (o.dai || 44);
    kh(g, curve([[x - 7, y - 4, 1], [x - 7, y + 3], [x - 4, y + 9, 1], [x + 4, y + 9, 1], [x + 7, y + 3], [x + 7, y - 4, 1], [x, y - 9, 1]]), o.mau || '#e6dcc6', (g) => { g.fillStyle = '#4a4038'; g.fill(ell(x - 2.6, y - 1, 2.1, 2.4)); g.fill(ell(x + 2.6, y - 1, 2.1, 2.4)); net(g, [[x - 3, y + 6], [x + 3, y + 6]], 1.4, '#6a5f54', 0.8); }, 1.8); } });
// quan da ho quan ngang hong (Ngo Khong)
themPhu('daho', (g, v, bo, c, o) => { if (c.lung) return; const y = o.y ?? 58, w = beRong(v, y) + 7, h = o.h || 44, r = rng(3);
  kh(g, curve([[-w, y - 4, 1], [0, y + 2], [w, y - 4, 1], [w - 2, y + h, 1], [0, y + h + 7], [-w + 2, y + h, 1]]), o.mau || '#d9a040', (g) => {
    g.save(); g.beginPath(); g.rect(-w, y - 8, w * 2, h + 16); g.clip();
    for (let i = 0; i < 16; i++) { const x = -w + r() * w * 2, yy = y + r() * h; g.fillStyle = '#4a3020'; g.save(); g.translate(x, yy); g.rotate((r() - 0.5) * 0.7); g.fillRect(-2.6, -8, 5.2, 16); g.restore(); } g.restore();
    net(g, [[-w, y + h], [0, y + h + 6], [w, y + h]], 2.4, '#8a5a2c', 0.7); }, 3);
  for (let i = -2; i <= 2; i++) kh(g, curve([[i * w / 2.6 - 6, y + h + 2, 1], [i * w / 2.6, y + h + 16], [i * w / 2.6 + 6, y + h + 2, 1]]), o.mau || '#d9a040', null, 2.2); });

// ================================ 3. CON VAT ================================
themConVat('khi', (g, o) => { const t = o.t || 0, c = o.mau || '#b9834a', k = Math.sin(t * 2.2);
  net(g, [[-28, -30], [-54, -44 + k * 7], [-62, -70 + k * 9]], 9, INK); net(g, [[-28, -30], [-54, -44 + k * 7], [-62, -70 + k * 9]], 5.4, c);   // duoi
  kh(g, ell(0, -34, 26, 24), c, (g) => { kh(g, ell(0, -28, 16, 14), '#e0bb8a', null, 2); }, 3.4);
  for (const [x, y] of [[-14, -4], [14, -4]]) { net(g, [[x * 0.7, -22], [x, y]], 8, INK); net(g, [[x * 0.7, -22], [x, y]], 4.4, c); }
  net(g, [[-20, -40], [-34, -22 + k * 4]], 8, INK); net(g, [[-20, -40], [-34, -22 + k * 4]], 4.4, c); net(g, [[20, -40], [34, -24 - k * 4]], 8, INK); net(g, [[20, -40], [34, -24 - k * 4]], 4.4, c);
  kh(g, ell(6, -62, 20, 19), c, (g) => { kh(g, ell(9, -58, 13, 12), '#f0d2a8', null, 2); g.fillStyle = INK; g.fill(ell(4, -64, 2.6)); g.fill(ell(15, -64, 2.6)); net(g, [[6, -54], [14, -54]], 2, INK, 0.8); }, 3.2);
  for (const s of [-1, 1]) kh(g, ell(6 + s * 19, -66, 7, 9), c, null, 2.4); });
themConVat('rong', (g, o) => { const t = o.t || 0, c = o.mau || '#5f9a7a', L = o.dai || 320, n = 14;
  const P = []; for (let i = 0; i <= n; i++) { const u = i / n; P.push([-L / 2 + u * L, -40 - Math.sin(u * 6 + t * 1.8) * 34 * (1 - u * 0.3)]); }
  net(g, P, 26, INK); net(g, P, 19, c); for (let i = 0; i < n; i++) { const u = i / n, x = -L / 2 + u * L, y = -40 - Math.sin(u * 6 + t * 1.8) * 34 * (1 - u * 0.3); kh(g, curve([[x - 9, y - 10, 1], [x, y - 24], [x + 9, y - 10, 1]]), sang(c, 0.3), null, 1.8); }
  const h = P[n], a = Math.atan2(h[1] - P[n - 1][1], h[0] - P[n - 1][0]); g.save(); g.translate(h[0], h[1]); g.rotate(a);
  kh(g, curve([[-16, -18, 1], [26, -22], [48, -8], [46, 10, 1], [10, 16], [-16, 12, 1]]), c, (g) => { g.fillStyle = INK; g.fill(ell(22, -10, 3.4)); net(g, [[34, 4], [48, 6]], 2.6, '#c23a2c'); }, 3.2);
  for (const s of [-1, 1]) net(g, [[0, s * 10], [-24, s * 30], [-44, s * 26]], 4, '#e0c070'); kh(g, curve([[-6, -20, 1], [-26, -44], [-2, -36, 1]]), '#e0c070', null, 2.2); g.restore();
  for (let i = 2; i < n - 1; i += 4) { const u = i / n, x = -L / 2 + u * L, y = -40 - Math.sin(u * 6 + t * 1.8) * 34 * (1 - u * 0.3); for (const s of [-1, 1]) { net(g, [[x, y + 8], [x + 10 * s, y + 28], [x - 4 * s, y + 38]], 7, INK); net(g, [[x, y + 8], [x + 10 * s, y + 28], [x - 4 * s, y + 38]], 4, c); } } });
themConVat('hotrang', (g, o) => { const t = o.t || 0, c = o.mau || '#e8dcc8', k = Math.sin(t * 1.6);
  kh(g, curve([[-54, -46, 1], [-30, -74], [30, -72], [54, -44, 1], [40, -16], [-40, -18]]), c, (g) => { for (let i = 0; i < 5; i++) net(g, [[-36 + i * 18, -70], [-32 + i * 18, -30]], 5, '#6a5a4a', 0.7); }, 3.6);
  for (const [x, y] of [[-40, 0], [-20, 0], [24, 0], [44, 0]]) { net(g, [[x * 0.9, -22], [x, y]], 11, INK); net(g, [[x * 0.9, -22], [x, y]], 6.4, c); }
  net(g, [[54, -44], [78, -56 + k * 6]], 9, INK); net(g, [[54, -44], [78, -56 + k * 6]], 5, c);
  kh(g, ell(-62, -62, 26, 23), c, (g) => { g.fillStyle = INK; g.fill(ell(-70, -66, 3)); g.fill(ell(-54, -66, 3)); net(g, [[-66, -52], [-58, -52]], 2.4, INK, 0.8); for (let i = 0; i < 3; i++) net(g, [[-74 + i * 10, -78], [-72 + i * 10, -86]], 4, '#6a5a4a', 0.8); }, 3.2);
  for (const s of [-1, 1]) kh(g, ell(-62 + s * 18, -82, 8, 9), c, null, 2.4); });

// ================================ 4. TU THE ================================
themThe('muagay', (t) => { const q = Math.sin(t * 2.8); return { rig: 'F', the: 'dung', khom: 0.05 + q * 0.03, tayP: [56 + q * 10, -40 - q * 14], banP: 'nam', coP: -0.8, latP: 1, tayT: [-50, 6 + q * 10], banT: 'nam', coT: 0.4,
  vatTren: (g) => { g.save(); g.translate(50 + q * 10, -40 - q * 14); g.rotate(q * 2.4); vat(g, 'thietbang', 0, 160, { dai: 320, s: 0.95 }); g.restore(); } }; });
themThe('candauvan', (t) => { const q = Math.sin(t * 1.1); return { rig: 'S', nga: 0.2, hy: -112 + q * 5, cP: [-34, -34 + q * 4], cT: [30, -46 - q * 4], bP: 0.3, bT: -0.4, tP: [54, -148], tT: [-36, -124], banP: 'che', banT: 'nam', coP: -0.9,
  vat: (g) => { g.save(); g.translate(0, 6); vat(g, 'dammay', 0, 0, { w: 190, t }); g.restore(); } }; });
themThe('nhinxatay', (t) => ({ rig: 'F', the: 'dung', khom: 0.04, tayP: [34, -56], banP: 'che', coP: -1.3, latP: 1, gapP: -1, tayT: [-44, 26], banT: 'nam', dauY: -2 }));
themThe('vacdinhba', (t) => ({ rig: 'F', the: 'dung', khom: 0.03, tayP: [48, -34], banP: 'nam', coP: -0.5, latP: 1, tayT: [-30, 36], banT: 'buong',
  vatSau: (g) => { g.save(); g.translate(44, -40); g.rotate(-0.5); vat(g, 'dinhba', 0, 120, { dai: 330, s: 0.95 }); g.restore(); } }));
themThe('niemchu', (t) => { const k = 0.5 + 0.5 * Math.sin(t * 1.4); return { rig: 'F', the: 'dung', tayT: [-12, 18], tayP: [12, 18], banT: 'chap', banP: 'chap', coT: 0.5, coP: -0.5, dauY: 1, khom: 0.02 + k * 0.01 }; });
themThe('bitroi', (t) => { const q = Math.sin(t * 1.8) * 0.04; return { rig: 'F', the: 'dung', khom: 0.1 + q, tayT: [-24, 52], tayP: [24, 52], banT: 'nam', banP: 'nam', coT: 0.7, coP: -0.7, dauY: 3,
  vatTruoc: (g) => { for (let i = 0; i < 3; i++) { const y = 10 + i * 22; net(g, [[-36, y], [36, y]], 5.4, '#a89a74'); net(g, [[-36, y + 2], [36, y + 2]], 2, '#8a7a5a', 0.7); } net(g, [[0, 8], [0, 76]], 5, '#a89a74'); } }; });
themThe('bayluon', (t) => { const q = Math.sin(t * 0.9); return { rig: 'S', nga: 0.5, hy: -150 + q * 8, cP: [-50, -74 + q * 6], cT: [-18, -104 - q * 6], bP: 0.7, bT: -0.5, tP: [56, -170], tT: [20, -186], banP: 'buong', banT: 'buong', bay: 1 }; });

// ================================ 5. THE DOI ================================
// bai su: tro quy lay, thay dung chap tay
themDoi('baisu', (t, o, q) => { const k = o.k ?? 0.5 + 0.5 * Math.sin(t * 0.5); q.dat(-26, 1, 62, -1);
  return { A: { p: { rig: 'S', quy: 1, hy: lerp(-48, -36, k), nga: lerp(0.1, 1.2, k), cong: lerp(0, 8, k), dau: lerp(0, 1.1, k), tP: q.sA([lerp(40, 86, k), lerp(-96, -12, k)]), tT: q.sA([lerp(44, 94, k), lerp(-98, -14, k)]), banP: k < 0.5 ? 'chap' : 'up', banT: k < 0.5 ? 'chap' : 'up', gP: 1, gT: 1 }, m: { xoay: 0.5, bc: 'thuong' } },
    B: { p: { rig: 'S', nga: 0.04, hy: -88, cP: [-18, -10], cT: [18, -10], tP: q.sB([-18, -118]), tT: q.sB([-22, -122]), banP: 'chap', banT: 'chap', coP: 0.4, coT: -0.4 }, m: { xoay: -0.4, bc: 'binhthan' } },
    lop: [['A', 'sau'], ['A', 'than'], ['A', 'truoc'], ['B', 'sau'], ['B', 'than'], ['B', 'truoc']] }; });
// ap giai: A di truoc cam day, B bi troi di sau
themDoi('apgiai', (t, o, q) => { const p = (o.pha ?? t * 0.62) * TAU, c = Math.cos(p); q.dat(-72, 1, 72, 1);
  return { A: { p: { ...THE.diben(t, { pha: p }), tP: q.sA([46, -118]), banP: 'nam', coP: -0.3 }, m: { xoay: 0.3 } },
    B: { p: { ...THE.diben(t, { pha: p + 0.7 }), tP: q.sB([-28, -58]), tT: q.sB([-24, -62]), banP: 'nam', banT: 'nam', nga: 0.14, dau: 0.1 }, m: { xoay: 0.2, bc: 'buon', nhin: [-0.4, 0.3] } },
    giua: ((g) => { net(g, [[-30, -130 + c * 3], [40, -84]], 4.4, '#a89a74'); }),
    lop: [['A', 'sau'], ['A', 'than'], ['A', 'truoc'], ['B', 'sau'], ['B', 'than'], ['B', 'truoc']] }; });
// giao chien: A vung gay, B do bang dinh ba
themDoi('giaochien', (t, o, q) => { const r = Math.sin(t * 3.2) * 5; q.dat(-104, 1, 104, -1);
  return { A: { p: { rig: 'S', nga: 0.24, hy: -86, cP: [-40, -10], cT: [36, -10], bP: -0.3, bT: 0.4, tP: q.sA([40, -158 + r]), tT: q.sA([-6, -110]), banP: 'nam', banT: 'nam', coP: -0.7, gP: 1, vat: (g) => { g.save(); g.translate(52, -150); g.rotate(1.2); vat(g, 'thietbang', 0, 140, { dai: 300, s: 0.95 }); g.restore(); } }, m: { xoay: 0.25, bc: 'quyet_sat' } },
    B: { p: { rig: 'S', nga: 0.24, hy: -86, cP: [40, -10], cT: [-36, -10], bP: 0.3, bT: -0.4, tP: q.sB([-40, -150 - r]), tT: q.sB([6, -108]), banP: 'nam', banT: 'nam', coP: -0.7, gP: 1, vat: (g) => { g.save(); g.translate(-52, -144); g.rotate(-1.3); vat(g, 'dinhba', 0, 140, { dai: 300, s: 0.95 }); g.restore(); } }, m: { xoay: -0.25, bc: 'canrang' } },
    giua: ((g) => { g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.5 + 0.35 * Math.sin(t * 11); g.fillStyle = rg(g, 0, -160, 54, [0, '#fff6cc'], [1, '#ffd98a00']); g.fillRect(-70, -230, 140, 140); g.restore(); } ) }; });

// ================================ 6. BIEU CAM ================================
BIEUCAM.tinhquai = { ...BIEUCAM.vui, may: 0.5, nheo: 0.6, mo: 0.78, cong: 0.9, mep: 0.9, rong: 1.2, nhinY: -0.2 };
BIEUCAM.thamlam = { ...BIEUCAM.vui, may: 0.3, mo: 1, nheo: 0.1, cong: 0.8, ha: 0.7, rong: 1.5, mohoi: 0.4, nhinY: -0.3 };
BIEUCAM.tubi = { ...BIEUCAM.binhthan, may: 0.25, mo: 0.52, nheo: 0.3, cong: 0.4, rong: 0.92, nhinY: 0.3 };
BIEUCAM.kinhhoang = { ...BIEUCAM.so, may: 1, mo: 1.25, nheo: 0, ha: 1, rong: 1.3, run: 1, mohoi: 1, tai: 0.5 };

// ================================ 7. CAN TAY ================================
const AO3 = { mau: '#c9922e', van: null, gau: '#efe6d2' };
themCan('namgay', (g, o) => { const r = Math.sin(o.t * 1.1) * 3;
  g.save(); g.translate(30, r); g.rotate(0.2); net(g, [[0, -340], [0, 330]], 46, INK); net(g, [[0, -340], [0, 330]], 36, '#6f7a84'); net(g, [[-11, -340], [-11, 330]], 9, '#cfd8dc', 0.7);
  for (const y of [-250, 250]) kh(g, R(-32, y - 26, 64, 52, 8), '#d9a63a', (g) => net(g, [[-32, y], [32, y]], 4, '#a8762a', 0.7), 4); g.restore();
  tayCan(g, 'nam', { x: -140, y: 120 + r, goc: -0.1, s: 1.24, da: o.da ?? '#c9945a', gia: o.gia, ao: { ...AO3, ...o.ao } }); });
themCan('batan', (g, o) => { const k = 0.5 + 0.5 * Math.sin(o.t * 1.2);
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.28 + k * 0.34; g.fillStyle = rg(g, 0, -20, 320, [0, '#fff2cc'], [0.4, '#ffd98a55'], [1, '#ffd98a00']); g.fillRect(-340, -380, 680, 680); g.restore();
  tayCan(g, 'chi', { x: -160, y: 150, goc: -0.44, s: 1.22, da: o.da, gia: o.gia, ao: { mau: '#c9922e', van: null, gau: '#efe6d2', thung: 1, ...o.ao } });
  tayCan(g, 'chap', { x: 180, y: 180, goc: Math.PI + 0.3, lat: -1, s: 1.16, da: o.da, gia: o.gia, ao: { mau: '#c9922e', van: null, gau: '#efe6d2', thung: 1, ...o.ao } }); });
themCan('lantrang', (g, o) => { const k = (o.t * 0.5) % 1;
  tayCan(g, 'nhon', { x: -150, y: 110, goc: 0.12, s: 1.18, da: o.da, gia: o.gia, ao: { mau: '#8a5f3e', van: null, gau: '#efe6d2', thung: 1, ...o.ao },
    vat: (g) => { for (let i = 0; i < 9; i++) { const x = 60 + i * 34, y = -30 + Math.sin(i * 0.8 + k * 6) * 10; kh(g, ell(x, y, 15), i % 4 === 0 ? '#c9a862' : '#7a4a30', null, 3); } net(g, [[52, -26], [340, -14]], 4, '#5a3a24', 0.8); } }); });

// ================================ 8. CAN VAT ================================
themVatGan('thietbang', 'Thiết bảng', 'kimloai', (g, o, cu) => { g.save(); g.rotate(-0.3); g.scale(2.2, 2.2);
  net(g, [[0, -220], [0, 220]], 40, INK); net(g, [[0, -220], [0, 220]], 31, cu ? '#5f6a74' : '#6f7a84'); net(g, [[-9, -215], [-9, 215]], 8, '#cfd8dc', 0.7);
  for (const y of [-190, 190]) kh(g, R(-30, y - 24, 60, 48, 8), cu ? '#a8863a' : VANG, (g) => { net(g, [[-30, y], [30, y]], 4, '#a8762a', 0.7); net(g, [[-30, y - 14], [30, y - 14]], 2.6, '#f0cf6a', 0.6); }, 4); g.restore(); });
themVatGan('vongkimco', 'Vòng kim cô', 'kimloai', (g, o, cu) => { g.save(); g.scale(2.6, 2.6);
  g.strokeStyle = INK; g.lineWidth = 17; g.stroke(ell(0, 0, 96, 84)); g.strokeStyle = cu ? '#a8863a' : VANG; g.lineWidth = 11; g.stroke(ell(0, 0, 96, 84));
  g.strokeStyle = '#f0cf6a'; g.lineWidth = 3; g.stroke(ell(0, -3, 96, 84));
  for (const s of [-1, 1]) kh(g, curve([[s * 12, -84, 1], [s * 44, -112], [s * 26, -70, 1]]), cu ? '#a8863a' : VANG2, null, 3); g.restore(); });
themVatGan('kinhthu', 'Cuộn kinh', 'giay', (g, o, cu) => { g.save(); g.scale(2.4, 2.4); vat(g, 'kinhthu', 0, 40, { w: 230, h: 150, mau: cu ? '#cbb078' : '#e0c98a' }); g.restore(); });
themVatGan('batvang', 'Bát vàng khất thực', 'kimloai', (g, o, cu) => { g.save(); g.scale(2.6, 2.6); vat(g, 'batvang', 0, 50, { w: 100, mau: cu ? '#b8923a' : VANG }); g.restore(); });

// ================================ 9. VAI ================================
const GIAY = { k: 'giay', mau: '#3a2f2c' }, UNG = { k: 'ung', mau: '#2b2532' }, QT = { k: 'quan', mau: '#efe8d8' }, N = 'nuockhac';
const that = (mau, rong = 8, dai = 70) => ({ mau, rong, dai });
themVai('ngokhong', { mui: 'hech', nhom: N, nhan: 'Hầu vương', nuoc: 'Trung Quốc, truyện thần tiên', tuoi: 26, da: '#f0d0ac', da2: '#b07a3e', mat: 'vuongco', kmat: 'motmi', kmay: 'cum', kmieng: 'day', toc: { sau: 'khong', truoc: 'khong' }, tocC: '#6a4a2c', tuthe: 'muagay', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#d9a63a', ve: '#b8872a', lot: '#f6efe0', dai: 100, van: 'may', vanC: '#f6e0a0' }, that: that('#c23a2c', 9), duoi: { k: 'quan', mau: '#a5322a' }, chan: { k: 'ung', mau: '#2b2532' }, phu: [{ k: 'daho' }], dau: { mu: 'kimco' } },
  giap: { ao: { k: 'giao', tay: 'thuong', mau: '#d9a63a', ve: '#b8872a', lot: '#c23a2c', dai: 102, van: 'tho', vanC: '#f6e0a0' }, that: that('#c23a2c', 9), duoi: { k: 'quan', mau: '#a5322a' }, chan: UNG, phu: [{ k: 'giap', mau: '#c9a03a' }, { k: 'daho' }], dau: { mu: 'longtri' } },
  trangphu: { ao: { k: 'giao', tay: 'thuong', mau: '#e8dcc0', ve: '#c9bda0', lot: '#f6efe0', dai: 100 }, that: that('#7a2a24', 8), duoi: { k: 'quan', mau: '#c9bda0' }, chan: { k: 'dat' }, dau: { mu: 'kimco' } } } });
themVai('batgioi', { mui: 'tron', nhom: N, nhan: 'Trư Bát Giới', nuoc: 'Trung Quốc, truyện thần tiên', tuoi: 34, da: '#9a8a84', da2: '#9a8a84', mat: 'dai', kmat: 'sup', kmay: 'ram', kmieng: 'mong', dang: 'dam', bungR: 16, toc: { sau: 'khong', truoc: 'khong' }, tuthe: 'vacdinhba', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#3f5a7a', ve: '#2a3f5a', lot: '#c9bfa8', dai: 112 }, that: that('#5a4436', 10), duoi: { k: 'quan', mau: '#c9bfa8' }, chan: { k: 'dat' }, dau: { mu: 'tailon' } },
  nau: { ao: { k: 'giao', tay: 'thuong', mau: '#6a5a44', ve: '#4a3f30', lot: '#d9cdb4', dai: 110 }, that: that('#4a3a2c', 9), duoi: { k: 'quan', mau: '#c9bfa8' }, chan: { k: 'dep' }, dau: { mu: 'tailon' } } } });
themVai('satang', { kmieng: 'chumchim', mui: 'cao', nhom: N, nhan: 'Sa Tăng', nuoc: 'Trung Quốc, truyện thần tiên', tuoi: 42, da: 5, mat: 'moc', kmat: 'cup', kmay: 'cum', rau: 'bachom', tocC: '#2a2420', toc: { sau: 'roi', truoc: 'roi' }, vaiR: 7, tuthe: ['camvat', { vat: 'baotruong', x: 50, y: 20, dy: 120, s: 0.9 }], bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#8a7a4a', ve: '#6a5a34', lot: '#e6dcc6', dai: 122 }, that: that('#4a3a2c', 10), duoi: QT, chan: { k: 'dat' }, phu: [{ k: 'chuoiso' }], dau: { mu: 'khong' } },
  le: { ao: { k: 'vien', tay: 'thung', mau: '#9a8a5a', ve: '#f6efe0', dai: 126, thung: 40 }, that: that('#5a4436', 9), duoi: QT, chan: GIAY, phu: [{ k: 'chuoiso' }], dau: { mu: 'khong' } } } });
// Duong Tang dung chung cau truc voi vai 'nhasu' co san: ca sa + mu That Phat, chi doi mau sang gam do - vang
themVai('duongtang', { mui: 'khoam', nhom: N, nhan: 'Đường Tăng', nuoc: 'Trung Quốc, truyện thần tiên', tuoi: 30, da: 0, mat: 'tamgiac', kmat: 'ti', kmay: 'kiem', kmieng: 'vua', toc: { sau: 'khong', truoc: 'troc' }, tuthe: 'niemchu', bo: {
  le: { ao: { k: 'giao', tay: 'thung', mau: '#d9a63a', ve: '#b8872a', lot: '#f6efe0', dai: 140, thung: 48, van: 'may', vanC: '#f0cf6a' }, duoi: { k: 'quan', mau: '#c9a84a' }, phu: [{ k: 'casa', mau: '#c23a2c' }, { k: 'trang', dai: 46, mau: '#7a4a30' }], chan: { k: 'giay', mau: '#7a5030' }, dau: { mu: 'thatphat', muC: '#d9a63a' } },
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#c9a84a', ve: '#a8862a', lot: '#e6dcc6', dai: 136 }, duoi: { k: 'quan', mau: '#b8a060' }, phu: [{ k: 'trang', dai: 52, mau: '#7a4a30' }], chan: { k: 'guoc' } },
  dirung: { ao: { k: 'giao', tay: 'thuong', mau: '#b8a884', ve: '#9a8a66', lot: '#e6dcc6', dai: 136 }, duoi: { k: 'quan', mau: '#a89a78' }, phu: [{ k: 'casa', mau: '#a5322a' }, { k: 'trang', dai: 46 }], chan: { k: 'dep' }, dau: { mu: 'thatphat', muC: '#c9a03a' } } } });
themVai('quanam', { mui: 'cao', nhom: N, nhan: 'Bồ Tát', nuoc: 'Trung Quốc, truyện thần tiên', nu: 1, tuoi: 30, da: '#fbeee4', mat: 'tron', kmat: 'motmi', kmay: 'thang', kmieng: 'rong', moi: '#c0392f', hoatai: 'ngoc', toc: { sau: 'buidinh', truoc: 'regiua' }, tuthe: 'chapbung', bo: {
  le: { ao: { k: 'giao', tay: 'thung', mau: '#f6f2e8', ve: '#dfe4ea', lot: '#ffffff', dai: 142, thung: 50 }, that: that('#8fc4a8', 6, 70), duoi: { k: 'vay', mau: '#eef2f0', dai: 6, xep: 13, no: 1.12, gau: '#8fc4a8' }, phu: [{ k: 'trang', mau: '#7a4a30' }], chan: { k: 'dep' }, dau: { mu: 'mungoc', muC: '#f6f2e8' } },
  luc: { ao: { k: 'giao', tay: 'thung', mau: '#dfeae4', ve: '#b8ccc0', lot: '#ffffff', dai: 140, thung: 46, van: 'sen', vanC: '#cfe0d4' }, that: that('#8fc4a8', 6, 70), duoi: { k: 'vay', mau: '#f1f4f0', dai: 6, xep: 13, no: 1.1 }, chan: { k: 'dep' }, dau: { mu: 'mungoc', muC: '#eef4ee' } } } });
themVai('ngochoang', { kmieng: 'vua', mui: 'khoam', nhom: N, nhan: 'Ngọc Hoàng', nuoc: 'Trung Quốc, truyện thần tiên', tuoi: 58, da: 0, mat: 'hop', kmat: 'cup', kmay: 'caocong', rau: 'bachom', tocC: '#cfc8c2', toc: { sau: 'gon', truoc: 'chainguoc' }, tuthe: 'chapbung', bo: {
  trieu: { ao: { k: 'vien', tay: 'thung', mau: '#d9a233', ve: '#f6efe0', dai: 148, thung: 54, van: 'may', vanC: '#f8e09a', o: { k: 'rong', nen: '#b5382e' } }, phu: [{ k: 'daidai', mau: '#7a2a3a' }], duoi: { k: 'vay', mau: '#b5382e', dai: 8 }, chan: UNG, dau: { mu: 'binhthien', muC: '#2a2630' } },
  thuong: { ao: { k: 'vien', tay: 'thung', mau: '#c9922e', ve: '#f6efe0', dai: 144, thung: 46 }, phu: [{ k: 'daidai', mau: '#2b2532' }], duoi: QT, chan: UNG, dau: { mu: 'duongcan', muC: '#2b2532' } } } });
themVai('laoquan', { kmieng: 'nho', mui: 'cao', nhom: N, nhan: 'Lão quân luyện đan', nuoc: 'Trung Quốc, truyện thần tiên', tuoi: 80, da: 1, mat: 'dien', kmat: 'ti', kmay: 'cum', rau: 'bachom', tocC: '#e0dcd6', dang: 'gay', toc: { sau: 'traidao', truoc: 'chainguoc' }, tuthe: ['camvat', { vat: 'phattran', x: 46, y: 34, r: -0.1 }], bo: {
  thuong: { ao: { k: 'giao', tay: 'thung', mau: '#dfe4de', ve: '#b8c0b8', lot: '#f6efe0', dai: 142, thung: 46 }, that: that('#8a7a4a', 7), duoi: QT, chan: GIAY, dau: { mu: 'daoquan', muC: '#cfd6ce' } },
  le: { ao: { k: 'vien', tay: 'thung', mau: '#c9c2a8', ve: '#f6efe0', dai: 144, thung: 50, van: 'may', vanC: '#a8a088' }, that: that('#7a2a24', 8), duoi: QT, chan: UNG, dau: { mu: 'daoquan', muC: '#8a7a4a' } } } });
themVai('thienbinh', { kmieng: 'rong', mui: 'be', nhom: N, nhan: 'Thiên binh', nuoc: 'Trung Quốc, truyện thần tiên', tuoi: 28, da: 1, mat: 'tron', kmat: 'sau', kmay: 'thang', toc: { sau: 'gon', truoc: 'chainguoc' }, tuthe: 'camgiao', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#9aa0a8', ve: '#6f7680', lot: '#c23a2c', dai: 112, van: 'tho', vanC: '#cfd8dc' }, that: that('#2b2532', 9), duoi: { k: 'quan', mau: '#5f6a74' }, chan: UNG, dau: { mu: 'binhdinh', muC: '#8a8f96' } },
  vang: { ao: { k: 'giao', tay: 'thuong', mau: '#c9a84a', ve: '#a8862a', lot: '#c23a2c', dai: 112, van: 'tho', vanC: '#f0d98a' }, that: that('#2b2532', 9), duoi: { k: 'quan', mau: '#8a6a2a' }, chan: UNG, dau: { mu: 'binhdinh', muC: '#c9a84a' } } } });
themVai('yeunu', { kmieng: 'mong', mui: 'tron', nhom: N, nhan: 'Yêu nữ', nuoc: 'Trung Quốc, truyện thần tiên', nu: 1, tuoi: 24, da: '#f9dfc6', mat: 'dien', kmat: 'to', kmay: 'laLieu', moi: '#b5283a', toc: { sau: 'buidinh', truoc: 'regiua' }, dayToc: '#7a2a5a', tuthe: 'muaquat', bo: {
  thuong: { ao: { k: 'giao', tay: 'thung', mau: '#8a3a6a', ve: '#5f2048', lot: '#f6efe0', dai: 96, thung: 38, van: 'hoa', vanC: '#c070a0' }, that: that('#2a1a2c', 6, 64), duoi: { k: 'vay', mau: '#c9507a', dai: 6, xep: 11, no: 1.12, gau: '#f0c8d8' }, chan: { k: 'giay', mau: '#5f2048' }, dau: { mu: 'khong', tram: 'hoa' } },
  luc: { ao: { k: 'giao', tay: 'thung', mau: '#3f6a5a', ve: '#27463c', lot: '#f6efe0', dai: 96, thung: 36 }, that: that('#1f2f28', 6, 64), duoi: { k: 'vay', mau: '#6fa890', dai: 6, xep: 11, no: 1.1 }, chan: { k: 'giay', mau: '#27463c' }, dau: { mu: 'khong', tram: 'vang' } } } });
themVai('longvuong', { kmieng: 'nho', mui: 'cao', nhom: N, nhan: 'Long vương', nuoc: 'Trung Quốc, truyện thần tiên', tuoi: 60, da: 1, mat: 'tranvat', kmat: 'cup', kmay: 'ram', rau: 'bachom', tocC: '#5f7a74', toc: { sau: 'roi', truoc: 'chainguoc' }, tuthe: 'chapsau', bo: {
  le: { ao: { k: 'vien', tay: 'thung', mau: '#3f8a8a', ve: '#f6efe0', dai: 146, thung: 52, van: 'may', vanC: '#8fd0cc' }, phu: [{ k: 'daidai', mau: '#1f4a4a' }], duoi: { k: 'vay', mau: '#2f6a6a', dai: 8 }, chan: UNG, dau: { mu: 'duongcan', muC: '#2f6a6a' } },
  thuong: { ao: { k: 'giao', tay: 'thung', mau: '#2f6a6a', ve: '#1f4a4a', lot: '#dfeae8', dai: 142, thung: 44 }, that: that('#1f3a3a', 9), duoi: QT, chan: UNG, dau: { mu: 'khong' } } } });
