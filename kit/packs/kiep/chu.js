// chu.js — lop chu cua pack kiep: phu de, nhan hop co duoi, bong thoai, bang do ghi nam, o dem vat xuyen phim. Toa do khung 1920x1080. k = 0..1 do hien.
import { INK, curve, ell, R, poly, kh, net, toi, sang, clamp, em, rng } from './but.js';
export const BV = '"Be Vietnam Pro", sans-serif';
export const HOPCHU = [];   // cac khung chu ve trong khung hinh hien tai (kiem.mjs doc de do chu che mat, che vat)
export const ghiHop = (k, x, y, w, h, them) => HOPCHU.push({ k, x, y, w, h, ...them });
export const bat = (k) => { k = clamp(k); return k >= 1 ? 1 : 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2); };   // nay nhe khi hien
const phong = (g, sz, w = 800) => { g.font = `${w} ${sz}px ${BV}`; };
export const rongChu = (g, s, sz, w) => { g.save(); phong(g, sz, w); const r = g.measureText(s).width; g.restore(); return r; };
// chia chu thanh dong khong qua rong w
export function xuongDong(g, s, sz, w, dam = 800) {
  if (Array.isArray(s)) return s; g.save(); phong(g, sz, dam); const ra = []; for (const doan of String(s).split('\n')) { let d = ''; for (const t of doan.split(' ')) { const q = d ? d + ' ' + t : t; if (d && g.measureText(q).width > w) { ra.push(d); d = t; } else d = q; } ra.push(d); }
  // can hai dong cuoi cho khoi le mot chu
  const n = ra.length; if (n > 1 && !ra[n - 1].includes(' ')) { const a = ra[n - 2].split(' '); if (a.length > 2) { ra[n - 1] = a.pop() + ' ' + ra[n - 1]; ra[n - 2] = a.join(' '); } }
  g.restore(); return ra;
}
export function chu(g, s, x, y, o = {}) { g.save(); phong(g, o.co || 44, o.dam || 800); g.textAlign = o.can || 'center'; g.textBaseline = 'alphabetic'; g.globalAlpha *= o.a ?? 1; if (o.vien) { g.lineJoin = 'round'; g.lineWidth = o.vien; g.strokeStyle = o.mauVien || '#1d100d'; g.strokeText(s, x, y); } g.fillStyle = o.mau || INK; g.fillText(s, x, y); g.restore(); }

// phu de: trang vien den, 1-2 dong, day khung
export function phuDe(g, s) {
  const ds = xuongDong(g, s, 43, 1420), n = ds.length; let rong = 0; ds.forEach((d, i) => { const y = 1036 - (n - 1 - i) * 54; chu(g, d, 960, y, { co: 43, mau: '#ffffff', vien: 12 }); rong = Math.max(rong, rongChu(g, d, 43)); }); ghiHop('phude', 960 - rong / 2, 1036 - (n - 1) * 54 - 40, rong, n * 54);
}
const NEN = { vang: ['#f0cd7c', '#b07a35'], hong: ['#f2c3b4', '#b0604c'], xanh: ['#cfe0b4', '#6f8f56'], kem: ['#fff3d8', '#b9925c'], do: ['#a8352c', '#f0cd7c'] };
// nhan hop: duoi = [dx, dy] diem nhon chi vao vat / nguoi
export function nhan(g, s, x, y, k = 1, o = {}) {
  if (k <= 0) return; const [c, v] = NEN[o.mau || 'vang'], sz = o.co || 40, ds = xuongDong(g, s, sz, o.rong || 620), w = Math.max(...ds.map((d) => rongChu(g, d, sz))) + 64, h = ds.length * sz * 1.22 + 30, q = 0.6 + 0.4 * bat(k);
  g.save(); g.translate(x, y); g.scale(q, q); g.globalAlpha *= clamp(k * 2); const P = new Path2D(); P.addPath(R(-w / 2, -h / 2, w, h, 12)); g.fillStyle = '#0005'; g.fill(R(-w / 2 + 6, -h / 2 + 7, w, h, 12));
  if (o.duoi) { const dx = o.duoi[0] - x, dy = o.duoi[1] - y, L = Math.hypot(dx, dy) || 1, ngang = Math.abs(dy) < h / 2, bx = clamp(dx * 0.4, -w / 2 + 40, w / 2 - 40), by = Math.sign(dy) * h / 2, ex = dx / L * Math.min(L, 150 + h / 2), ey = dy / L * Math.min(L, 80 + h / 2), T = ngang ? [[Math.sign(dx) * (w / 2 - 3), -13], [ex + Math.sign(dx) * w * 0.42, ey * 0.7], [Math.sign(dx) * (w / 2 - 3), 13]] : [[bx - 17, by - Math.sign(dy) * 3], [ex, ey], [bx + 17, by - Math.sign(dy) * 3]]; kh(g, poly(...T), c, null, 5); g.fillStyle = c; }
  kh(g, P, c, (g) => { g.strokeStyle = v; g.lineWidth = 3; g.stroke(R(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, 7)); }, 5);
  if (o.duoi) { g.fillStyle = c; } ds.forEach((d, i) => chu(g, d, 0, -h / 2 + 15 + sz * 0.98 + i * sz * 1.22, { co: sz, mau: o.mau === 'do' ? '#fff3d8' : INK })); g.restore(); ghiHop('nhan', x - w / 2, y - h / 2, w, h, { chu: s });
}
// bong thoai: tam (x, y), duoi chi vao mieng (dx, dy). kieu 'nghi' = bong nghi, 'to' = quat, vien rang cua
export function thoai(g, s, x, y, dx, dy, k = 1, o = {}) {
  if (k <= 0) return; const sz = o.co || 46, ds = xuongDong(g, s, sz, o.rong || 560), w = Math.max(...ds.map((d) => rongChu(g, d, sz))) + 78, h = ds.length * sz * 1.26 + 44, q = bat(k), c = '#fff8e6', l = -w / 2, tp = -h / 2, ex = dx - x, ey = dy - y;
  g.save(); g.translate(dx, dy); g.scale(q, q); g.translate(-dx, -dy); g.translate(x, y); const P = o.kieu === 'to' ? rang(w, h) : o.kieu === 'nghi' ? may(w, h) : R(l, tp, w, h, 28); g.save(); g.translate(6, 8); g.fillStyle = '#0004'; g.fill(P); g.restore();
  if (o.kieu === 'nghi') { kh(g, P, c, null, 6); for (const [u, r] of [[0.62, 17], [0.82, 10]]) kh(g, ell(ex * u, Math.sign(ey) * h / 2 + (ey - Math.sign(ey) * h / 2) * u * 0.9, r, r * 0.8), c, null, 5); }
  else { const duoi = Math.sign(ey) || 1, bx = clamp(ex * 0.45, l + 60, -l - 60), T = Math.abs(ey) < h / 2 + 4 ? [[Math.sign(ex) * (w / 2 - 5), -20], [ex, ey], [Math.sign(ex) * (w / 2 - 5), 20]] : [[bx - 24, duoi * (h / 2 - 5)], [ex, ey], [bx + 24, duoi * (h / 2 - 5)]]; g.strokeStyle = INK; g.lineWidth = 12; g.lineJoin = 'round'; g.stroke(poly(...T)); g.stroke(P); g.fillStyle = c; g.fill(P); g.fill(poly(...T)); }
  ds.forEach((d, i) => chu(g, d, 0, tp + 22 + sz * 1.0 + i * sz * 1.26, { co: sz })); g.restore(); ghiHop('thoai', x - w / 2, y - h / 2, w, h, { chu: s, neo: [dx, dy] });
}
const rang = (w, h) => { const P = [], n = 22; for (let i = 0; i < n * 2; i++) { const a = i / n * Math.PI, r = i & 1 ? 1 : 1.16; const c = Math.cos(a), s = Math.sin(a), m = Math.pow(Math.pow(Math.abs(c), 4) + Math.pow(Math.abs(s), 4), -0.25); P.push([c * m * (w / 2) * r, s * m * (h / 2) * (i & 1 ? 1 : 1.24)]); } return poly(...P); };
const may = (w, h) => { const P = new Path2D(), n = 14; P.addPath(R(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 30)); const Q = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), m = Math.pow(Math.pow(Math.abs(c), 4) + Math.pow(Math.abs(s), 4), -0.25); Q.push([c * m * (w / 2 - 4), s * m * (h / 2 - 4)]); } const K = []; Q.forEach((p, i) => { const q = Q[(i + 1) % n], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, L = Math.hypot(mx / (w / 2), my / (h / 2)) || 1; K.push([p[0], p[1], 1], [mx * (1 + 0.13 / L * (h / w) * 1.4), my * (1 + 0.24 / L)]); }); return curve(K); };
// bang do goc trai ghi nam; phu = dong nho (nien hieu)
export function bangNam(g, s, phu, k = 1) {
  if (k <= 0) return; g.save(); const w = Math.max(rongChu(g, s, 58), phu ? rongChu(g, phu, 30, 700) : 0) + 110, h = phu ? 124 : 88; g.translate(-(1 - em(k)) * (w + 60), 0);
  g.fillStyle = '#0005'; g.fill(poly([0, 74], [w + 8, 74], [w - 26, 74 + h / 2], [w + 8, 74 + h], [0, 74 + h])); kh(g, poly([-10, 64], [w, 64], [w - 34, 64 + h / 2], [w, 64 + h], [-10, 64 + h]), '#a8352c', (g) => { net(g, [[-10, 76], [w - 14, 76]], 3, '#f0cd7c'); net(g, [[-10, 52 + h], [w - 14, 52 + h]], 3, '#f0cd7c'); g.fillStyle = '#fff2'; g.fillRect(-10, 64, w, 26); }, 5);
  chu(g, s, 42, 64 + 64, { co: 58, can: 'left', mau: '#fff3d8' }); if (phu) chu(g, phu, 44, 64 + 104, { co: 30, dam: 700, can: 'left', mau: '#f6d79a' }); g.restore(); ghiHop('nam', 0, 64, w, h);
}
// o dem goc phai: so chay + nhan (hinh nho ve boi o.ve)
export function oDem(g, so, s, k = 1, o = {}) {
  if (k <= 0) return; const a = typeof so === 'number' ? Math.round(so).toLocaleString('vi-VN') : so, w = Math.max(rongChu(g, a, 74), rongChu(g, s, 30, 700)) + 90 + (o.ve ? 110 : 0), h = 146, x = 1870 - w, y = 56 - (1 - em(k)) * 240; g.save();
  g.fillStyle = '#0005'; g.fill(R(x + 6, y + 8, w, h, 16)); kh(g, R(x, y, w, h, 16), '#efe0bd', (g) => { const r = rng(4); for (let i = 0; i < 50; i++) { const u = x + r() * w, v = y + r() * h; net(g, [[u, v], [u + 26, v + r() * 10 - 5]], 1.6, '#cdb27c', 0.6); } g.strokeStyle = '#b07a35'; g.lineWidth = 3; g.stroke(R(x + 9, y + 9, w - 18, h - 18, 9)); }, 5);
  const nay = o.nay ? 1 + 0.16 * Math.max(0, 1 - o.nay * 4) : 1, cx = x + (w + (o.ve ? 100 : 0)) / 2; if (o.ve) { g.save(); g.translate(x + 66, y + h / 2); o.ve(g); g.restore(); } g.save(); g.translate(cx, y + 80); g.scale(nay, nay); chu(g, a, 0, 0, { co: 74, mau: '#a8352c' }); g.restore(); chu(g, s, cx, y + 122, { co: 30, dam: 700, mau: '#5a3a26' }); g.restore(); ghiHop('dem', x, 56, w, h);
}
// con dau tron do (triện nhan vat, dau "THAT")
export function dau(g, s, x, y, r, k = 1, o = {}) { if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(o.xoay ?? -0.12); const q = 1 + (1 - em(k)) * 1.1; g.scale(q, q); g.globalAlpha *= clamp(k * 1.6) * 0.92; g.strokeStyle = o.mau || '#b3322a'; g.lineWidth = r * 0.09; const w = rongChu(g, s, r * 0.5) / 2 + r * 0.32; g.stroke(R(-w, -r * 0.5, w * 2, r, r * 0.12)); g.lineWidth = r * 0.035; g.stroke(R(-w + r * 0.1, -r * 0.4, w * 2 - r * 0.2, r * 0.8, r * 0.08)); chu(g, s, 0, r * 0.18, { co: r * 0.5, mau: o.mau || '#b3322a' }); g.restore(); }
