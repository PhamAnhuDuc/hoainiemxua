// vai_van.js — 18 hoa van vai + trang thai vai (moi, cu, va, rach, uot, bun). themVan(ten, (g, x, y, r) => {}, o) de them.
import { TAU, INK, net, mix, toi, sang, xam, rng, curve, kh } from './but.js';
const cung = (g, x, y, r, a = Math.PI, b = 0) => { g.beginPath(); g.arc(x, y, r, a, b); g.stroke(); };
const cham = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
export const VAN = {
  tron: null,
  hoa: (g, x, y, r) => { for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + r; g.beginPath(); g.ellipse(x + Math.cos(a) * 2.7, y + Math.sin(a) * 2.7, 2.1, 1.5, a, 0, TAU); g.fill(); } },
  may: (g, x, y) => { g.beginPath(); g.arc(x, y, 3.4, Math.PI, 0); g.arc(x + 5.4, y, 2.2, Math.PI, 0.6); g.moveTo(x - 6, y + 0.5); g.lineTo(x + 8, y + 0.5); g.stroke(); },
  tho: (g, x, y) => { g.beginPath(); g.arc(x, y, 5.6, 0, TAU); g.moveTo(x, y - 4); g.lineTo(x, y + 4); g.moveTo(x - 3.4, y - 2); g.lineTo(x + 3.4, y - 2); g.moveTo(x - 3.4, y + 2); g.lineTo(x + 3.4, y + 2); g.moveTo(x - 4, y); g.lineTo(x + 4, y); g.stroke(); },   // chu tho tron
  hoivan: (g, x, y) => { g.beginPath(); g.moveTo(x - 5, y + 4); g.lineTo(x - 5, y - 4); g.lineTo(x + 4, y - 4); g.lineTo(x + 4, y + 2); g.lineTo(x - 2, y + 2); g.lineTo(x - 2, y - 1); g.stroke(); },
  trong: (g, x, y) => { g.beginPath(); g.arc(x, y, 7.4, 0, TAU); g.stroke(); g.beginPath(); for (let i = 0; i <= 16; i++) { const k = i / 16, a = k * 7.6, q = 6 * (1 - k * 0.8); const X = x + Math.cos(a) * q, Y = y + Math.sin(a) * q; i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); cham(g, x + 5, y - 1, 1.3); },   // o rong tron
  phuong: (g, x, y) => { g.beginPath(); g.moveTo(x - 6, y + 3); g.quadraticCurveTo(x - 2, y - 6, x + 3, y - 3); g.quadraticCurveTo(x + 6, y - 1, x + 7, y - 5); g.moveTo(x - 1, y - 1); g.quadraticCurveTo(x - 1, y + 5, x - 6, y + 7); g.moveTo(x + 1, y - 1); g.quadraticCurveTo(x + 2, y + 4, x - 1, y + 8); g.stroke(); cham(g, x + 7, y - 5.4, 1.2); },
  cucday: (g, x, y, r) => { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; g.beginPath(); g.moveTo(x + Math.cos(a) * 1.2, y + Math.sin(a) * 1.2); g.lineTo(x + Math.cos(a) * 4.4, y + Math.sin(a) * 4.4); g.stroke(); } g.beginPath(); g.moveTo(x + 5, y + 2); g.quadraticCurveTo(x + 10, y + 7, x + 14, y + 1); g.stroke(); },
  sen: (g, x, y) => { for (const a of [-0.8, 0, 0.8]) { g.beginPath(); g.ellipse(x + Math.sin(a) * 3.4, y - Math.cos(a) * 3, 1.7, 3.8, a, 0, TAU); g.stroke(); } g.beginPath(); g.moveTo(x - 6, y + 2); g.quadraticCurveTo(x, y + 5, x + 6, y + 2); g.stroke(); },
  truc: (g, x, y, r) => { for (const a of [-0.5, 0.35, 1.1]) { g.beginPath(); g.ellipse(x + Math.sin(a) * 4, y + Math.cos(a) * 4, 1.2, 4.6, -a, 0, TAU); g.fill(); } },
  song: (g, x, y) => { for (const q of [6.6, 4.2, 1.9]) cung(g, x, y + 3, q); },   // thuy ba
  tram: (g, x, y) => { g.beginPath(); g.moveTo(x, y - 6); g.lineTo(x + 6, y); g.lineTo(x, y + 6); g.lineTo(x - 6, y); g.closePath(); g.stroke(); cham(g, x, y, 1.4); },
  cham: (g, x, y) => cham(g, x, y, 1.9),
  mai: (g, x, y, r) => { for (let i = 0; i < 5; i++) { const a = i / 5 * TAU - Math.PI / 2; cham(g, x + Math.cos(a) * 3, y + Math.sin(a) * 3, 1.9); } g.save(); g.globalAlpha *= 0.6; g.fillStyle = '#fff'; cham(g, x, y, 1.2); g.restore(); },
  thocam: (g, x, y, r) => { g.beginPath(); g.moveTo(x - 9, y + 3); g.lineTo(x - 4.5, y - 3); g.lineTo(x, y + 3); g.lineTo(x + 4.5, y - 3); g.lineTo(x + 9, y + 3); g.stroke(); if (r % 2) cham(g, x, y - 3.4, 1.4); },
  lagai: (g, x, y) => { g.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 7.4, y + Math.sin(a) * 7.4); } g.stroke(); },   // asanoha
  chanqua: (g, x, y) => { g.beginPath(); g.moveTo(x, y + 5); g.lineTo(x, y - 5); g.moveTo(x, y + 1); g.lineTo(x - 5, y - 4); g.moveTo(x, y + 1); g.lineTo(x + 5, y - 4); g.stroke(); },
};
// van ke (khong lap theo o)
const KE = {
  soc: (g, c, [x0, y0, x1, y1]) => { g.lineWidth = 2.6; for (let x = x0; x < x1; x += 11) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke(); } },
  caro: (g, c, [x0, y0, x1, y1]) => { g.lineWidth = 3; g.globalAlpha *= 0.6; for (let x = x0; x < x1; x += 13) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke(); } for (let y = y0; y < y1; y += 13) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); } },
  tho_: (g, c, [x0, y0, x1, y1]) => { const r = rng(7); g.lineWidth = 1; g.globalAlpha *= 0.42; for (let y = y0; y < y1; y += 4.6) { let x = x0 + r() * 14; while (x < x1) { const d = 7 + r() * 15; g.beginPath(); g.moveTo(x, y + r()); g.lineTo(x + d, y + r()); g.stroke(); x += d + 5 + r() * 14; } } },   // vai tho det tay
};
export const DS_VAN = [...Object.keys(VAN).filter((k) => VAN[k]), 'soc', 'caro', 'tho_'];
export const themVan = (ten, f) => { VAN[ten] = f; };
export function hoaVan(g, kieu, c, box, sz = 22) {
  if (!kieu || kieu === 'tron') return; g.save(); g.fillStyle = g.strokeStyle = c; g.lineWidth = 1.1; g.lineCap = 'round';
  if (KE[kieu]) KE[kieu](g, c, box); else { const f = VAN[kieu]; let r = 0; if (f) for (let y = box[1]; y < box[3]; y += sz * 0.86, r++) for (let x = box[0] + (r % 2) * sz / 2; x < box[2]; x += sz) f(g, x, y, r); }
  g.restore();
}
// mau vai theo trang thai
export function mauVai(sp, tt) { const c = sp.mau || '#efe3cd'; return tt === 'cu' || tt === 'va' || tt === 'rach' ? mix(xam(c, 0.34), '#cdb99a', 0.13) : tt === 'uot' ? toi(c, 0.24) : tt === 'bun' ? mix(c, '#7a5a3c', 0.14) : c; }
// ve ben trong 1 manh vai: hoa van + trang thai. sp = { mau, van, vanC }, box = khung toa do
export function trongVai(g, sp, tt, box, seed = 1) {
  const c = mauVai(sp, tt); hoaVan(g, sp.van, tt === 'cu' || tt === 'va' || tt === 'rach' ? mix(sp.vanC || sang(c), c, 0.35) : sp.vanC || sang(c, 0.35), box, sp.co || 22);
  if (!tt || tt === 'moi') return; const [x0, y0, x1, y1] = box, w = x1 - x0, h = y1 - y0, r = rng(seed * 97 + 5);
  if (tt === 'cu' || tt === 'va' || tt === 'rach') for (let i = 0; i < 9; i++) { const x = x0 + r() * w, y = y0 + r() * h; net(g, [[x, y], [x + 5 + r() * 6, y + (r() - 0.5) * 4]], 1.6, sang(c, 0.35), 0.5); }
  if (tt === 'va' || tt === 'rach') for (const [px, py, q] of [[0.36, 0.42, 1], [0.6, 0.66, 0.86], [0.44, 0.84, 0.8]]) { const x = x0 + w * px, y = y0 + h * py, m = mix(r() < 0.5 ? '#9a7f5a' : '#6d7f86', c, 0.35), s = 10 * q; kh(g, curve([[x - s, y - s, 1], [x + s, y - s * 0.9, 1], [x + s * 0.94, y + s, 1], [x - s * 0.9, y + s * 0.9, 1]]), m, null, 1.4); for (let i = -2; i <= 2; i++) { const k = i * s * 0.42; net(g, [[x + k, y - s - 2.4], [x + k, y - s + 2.6]], 1.3, INK, 0.7); net(g, [[x + k, y + s - 2.6], [x + k, y + s + 2.4]], 1.3, INK, 0.7); net(g, [[x - s - 2.4, y + k], [x - s + 2.4, y + k]], 1.3, INK, 0.7); net(g, [[x + s - 2.4, y + k], [x + s + 2.4, y + k]], 1.3, INK, 0.7); } }
  if (tt === 'uot') { for (let i = 0; i < 12; i++) { const x = x0 + r() * w, y = y0 + r() * h; net(g, [[x, y], [x + 1, y + 9 + r() * 14]], 2, '#cfe4f0', 0.34); } g.save(); g.globalAlpha *= 0.3; g.fillStyle = toi(c, 0.5); for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(x0 + r() * w, y0 + r() * h, 14, 20, 0, 0, TAU); g.fill(); } g.restore(); }
  if (tt === 'bun') { g.fillStyle = '#6b4a30'; for (let i = 0; i < 46; i++) { const k = Math.sqrt(r()), x = x0 + r() * w, y = y0 + k * h; g.save(); g.globalAlpha *= 0.55 + r() * 0.35; g.beginPath(); g.ellipse(x, y, 1.6 + r() * 5 * k, 1.4 + r() * 3.6 * k, r() * 3, 0, TAU); g.fill(); g.restore(); } }
}
