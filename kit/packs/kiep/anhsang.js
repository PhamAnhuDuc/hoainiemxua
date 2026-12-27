// anhsang.js — anh sang 2D: am sang nhan vat theo den (nhuom toi, am phia den, vien sang mep), quang, bong do, khoi mem, lua, toi vien, hat giay. Toa do khung 1920x1080.
import { TAU, curve, rg, rng, GHI } from './but.js';
export const W = 1920, H = 1080;
export const vaiVe = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };
const kho = new Map();
// lop tinh: ve 1 lan roi giu (s = he so net, >1 khi may day vao)
export const giu = (k, f, s = 1.1, w = W, h = H) => { let c = kho.get(k); if (!c) { c = vaiVe(w * s, h * s); const g = c.getContext('2d'); g.scale(s, s); f(g); kho.set(k, c); } return c; };
export const quang = (g, x, y, r, c, a = 1, op = 'screen') => { g.save(); g.globalCompositeOperation = op; g.globalAlpha *= a; g.fillStyle = rg(g, x, y, r, [0, c], [0.35, c + '77'], [1, c + '00']); g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); };
export const nhip = (t, a = 1) => 0.86 + 0.07 * Math.sin(t * 5.1 * a) + 0.05 * Math.sin(t * 8.3 * a + 1) + 0.03 * Math.sin(t * 12.7 * a + 2);   // lua chap chon
export const bong = (g, x, y, rx, ry, a = 0.45) => { g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(rx, ry); g.fillStyle = rg(g, 0, 0, 1, [0, '#12060a'], [0.6, '#12060acc'], [1, '#12060a00']); g.fillRect(-1, -1, 2, 2); g.restore(); };
export const toiVien = (g, c, a) => { g.save(); g.globalAlpha = a; const G = g.createRadialGradient(W / 2, H / 2, 420, W / 2, H / 2, 1160); G.addColorStop(0, c + '00'); G.addColorStop(1, c); g.fillStyle = G; g.fillRect(0, 0, W, H); g.restore(); };
export const hatGiay = (g) => g.drawImage(giu('_hat', (h) => { const im = h.getImageData(0, 0, W, H), r = rng(3); for (let i = 0; i < im.data.length; i += 4) { const v = r() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 6; } h.putImageData(im, 0, 0); }, 1), 0, 0);
export function lua(g, x, y, s, t, seed = 1) { for (const [c, k, a] of [['#e2521f', 1, 0.95], ['#f79a2c', 0.72, 0.95], ['#ffe08a', 0.42, 0.95]]) { const P = [[-46 * k, 0]]; for (let i = 0; i < 5; i++) { const u = -36 + i * 18, h = (46 + 26 * Math.sin(t * (6 + i * 1.3) + i * 2 + seed) + (i === 2 ? 34 : 0)) * k; P.push([u * k + Math.sin(t * 7 + i + seed) * 4 * k, -h, 1]); if (i < 4) P.push([(u + 9) * k, -h * 0.42]); } P.push([46 * k, 0]); g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= a; g.fillStyle = c; g.fill(curve(P)); g.restore(); } }
let L1, L2, l1, l2;
// chieu(g, ve(g), { den: [x, y], r, toi, dam, am, vien, net, huong: [x, y], a }): ve nhan vat ra lop rieng roi am sang theo den
const LEP = 48; // le quanh khung: nguoi bi mep khung cat khong sinh vien sang gia
export function chieu(g, ve, o) {
  const cw = g.canvas.width, ch = g.canvas.height, w = Math.max(cw, 640) + LEP * 2, h = Math.max(ch, 360) + LEP * 2; if (!L1 || L1.width < w || L1.height < h) { L1 = vaiVe(w, h); L2 = vaiVe(w, h); l1 = L1.getContext('2d'); l2 = L2.getContext('2d'); } const T = g.getTransform();
  // chi lam viec trong hop bao quanh nguoi (o.hop, toa do hien tai cua g): cung hinh, bot dien tich
  let x0 = 0, y0 = 0, x1 = w, y1 = h; if (o.hop) { const [a, b, c, d] = o.hop; x0 = Math.max(0, Math.floor(T.a * a + T.e + LEP)); y0 = Math.max(0, Math.floor(T.d * b + T.f + LEP)); x1 = Math.min(w, Math.ceil(T.a * c + T.e + LEP)); y1 = Math.min(h, Math.ceil(T.d * d + T.f + LEP)); if (x1 <= x0 || y1 <= y0) return; } const bw = x1 - x0, bh = y1 - y0, dan = (q, src, dx, dy) => q.drawImage(src, x0, y0, bw, bh, x0 + dx, y0 + dy, bw, bh);
  for (const q of [l1, l2]) { q.setTransform(1, 0, 0, 1, 0, 0); q.globalAlpha = 1; q.globalCompositeOperation = 'source-over'; q.clearRect(x0, y0, bw, bh); q.save(); q.beginPath(); q.rect(x0, y0, bw, bh); q.clip(); }
  l1.save(); l1.setTransform(T.a, T.b, T.c, T.d, T.e + LEP, T.f + LEP); GHI.le = LEP; ve(l1); GHI.le = 0; l1.restore();
  const hx = Math.sign(o.huong[0]) * o.net; dan(l2, L1, -hx, 0); l2.globalCompositeOperation = 'destination-in'; dan(l2, L1, 0, 0); l2.globalCompositeOperation = 'destination-out'; dan(l2, L1, -hx - o.huong[0], -o.huong[1]); l2.globalCompositeOperation = 'source-in'; l2.fillStyle = o.vien; l2.fillRect(x0, y0, bw, bh); l2.restore();
  l1.globalCompositeOperation = 'source-atop'; l1.setTransform(1, 0, 0, 1, 0, 0);
  const x = T.a * o.den[0] + T.e + LEP, y = T.d * o.den[1] + T.f + LEP, r = o.r * T.a;
  if (o.toi) { l1.fillStyle = rg(l1, x, y, r, [0, o.toi + '00'], [0.45, o.toi + Math.round(parseInt(o.dam || '9a', 16) * 0.33).toString(16).padStart(2, '0')], [1, o.toi + (o.dam || '9a')]); l1.fillRect(x0, y0, bw, bh); }
  l1.globalAlpha = o.a * (o.kAm ?? 0.34); l1.fillStyle = rg(l1, x, y, r * 0.8, [0, o.am], [1, o.am + '00']); l1.fillRect(x0, y0, bw, bh); l1.restore();
  const D = (src) => g.drawImage(src, x0, y0, bw, bh, x0 - LEP, y0 - LEP, bw, bh); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); D(L1); g.globalAlpha = o.a * 0.6; g.globalCompositeOperation = 'soft-light'; D(L2); g.globalCompositeOperation = 'source-over'; g.globalAlpha = o.a * 0.5; D(L2); g.restore();
}
