// tay.js — canh tay noi khop (IK), 6 kieu tay ao, 12 kieu ban tay co ngon. Goc ban tay = co tay, huong +x.
import { INK, curve, ell, kh, net, toi, sang, lerp, clamp, matDat } from './but.js';
import { layDa } from './mat.js'; import { GHI } from './but.js';
import { trongVai, mauVai } from './vai_van.js';
export function ik(S, H, a, b, dau) { // khuyu / goi; tra ve [khop giua, dau mut da ghim trong tam voi]
  let dx = H[0] - S[0], dy = H[1] - S[1], d = Math.hypot(dx, dy) || 1; const m = (a + b) * 0.985, n = Math.abs(a - b) + 6;
  if (d > m || d < n) { const q = d > m ? m : n; H = [S[0] + dx / d * q, S[1] + dy / d * q]; dx = H[0] - S[0]; dy = H[1] - S[1]; d = q; }
  const A = Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1)) * dau, g = Math.atan2(dy, dx) + A;
  return [[S[0] + Math.cos(g) * a, S[1] + Math.sin(g) * a], H];
}
// ---------- ban tay ----------
const ngon = (g, da, pts, lw = 2.5) => kh(g, curve(pts), da, null, lw);
export const BANTAY = {
  nam(g, da, s) { kh(g, curve([[-3, -7], [6, -9.5], [14, -7], [16, 0], [13, 7], [5, 9], [-3, 7]]), da, (g) => { g.fillStyle = s; g.fillRect(-5, 3.5, 40, 10); }, 3); net(g, [[8, -4.5], [14, -4]], 1.6); net(g, [[8, 0], [15, 0.4]], 1.6); net(g, [[8, 4], [13, 4.4]], 1.6); ngon(g, da, [[0, -5], [4, -11], [9, -10], [9, -4], [4, -2]], 2.4); },
  mo(g, da, s) { kh(g, curve([[-3, -7], [6, -9], [16, -8], [21, -4], [17, -2], [22, 1], [17, 3], [20, 6], [10, 9], [-3, 7]]), da, (g) => { g.fillStyle = s; g.fillRect(-5, 4, 40, 10); }, 3); ngon(g, da, [[1, -7], [6, -14], [10, -13], [8, -6]], 2.6); net(g, [[12, -3], [17, -2.4]], 1.6); net(g, [[12, 2], [17, 2.6]], 1.6); },
  chi(g, da, s) { ngon(g, da, [[8, -7], [20, -7.6], [26, -5.6], [25, -2.6], [18, -1.4], [8, -1]], 2.8); kh(g, curve([[-3, -7], [6, -9], [13, -6], [14.5, 1], [12, 7], [4, 8.6], [-3, 7]]), da, (g) => { g.fillStyle = s; g.fillRect(-5, 3.5, 40, 10); }, 3); net(g, [[8, 0.6], [14, 0.8]], 1.6); net(g, [[7, 4.2], [12, 4.4]], 1.6); ngon(g, da, [[1, -4], [7, -7.6], [11, -4], [6, -0.4]], 2.2); },
  dua(g, da, s) { for (const y of [-2.4, 1.6]) { net(g, [[-4, y - 5], [38, y + 6]], 4.6, INK); net(g, [[-4, y - 5], [38, y + 6]], 2, '#c98f4e'); } BANTAY.nam(g, da, s); ngon(g, da, [[7, -7], [15, -7], [19, -2], [15, 0], [8, -2]], 2.4); },
  but(g, da, s) { g.save(); g.translate(10, 0); g.rotate(1.32); net(g, [[-34, 0], [16, 0]], 5, INK); net(g, [[-34, 0], [16, 0]], 2.4, '#b98245'); kh(g, curve([[15, -3.4], [23, -3.6], [33, 0, 1], [23, 3.6], [15, 3.4]]), '#2a2226', null, 1.6); g.restore(); kh(g, curve([[-3, -7], [6, -9], [13, -6], [15, 0], [12, 7], [4, 8.6], [-3, 7]]), da, (g) => { g.fillStyle = s; g.fillRect(-5, 3.5, 40, 10); }, 3); ngon(g, da, [[5, -8], [13, -9], [17, -3], [13, 1], [6, -2]], 2.4); net(g, [[8, 3.4], [13, 3.6]], 1.6); },
  bung(g, da, s) { kh(g, curve([[-3, -5], [5, -4], [14, -6], [21, -8], [24, -5], [20, 0], [12, 6], [3, 8], [-3, 6]]), da, (g) => { g.fillStyle = s; g.fillRect(-5, 3, 40, 10); }, 3); net(g, [[13, -2], [20, -5]], 1.6); net(g, [[11, 2], [17, -0.6]], 1.6); ngon(g, da, [[0, -4], [5, -12], [9, -11], [7, -3]], 2.4); },
  chap(g, da, s) { kh(g, curve([[-3, -5], [6, -6], [18, -5], [27, -2.4], [27, 1], [18, 4], [6, 6], [-3, 5]]), da, (g) => { g.fillStyle = s; g.fillRect(-5, 2, 40, 10); }, 3); net(g, [[6, 0], [26, -0.6]], 1.6); ngon(g, da, [[2, -5], [8, -10], [13, -9], [10, -4]], 2.3); },   // hai ban tay ap nhau nhin canh
  natay(g, da, s) { kh(g, curve([[-3, -7], [6, -8], [13, -8], [16, -3], [15, 4], [10, 8], [3, 8], [-3, 7]]), da, (g) => { g.fillStyle = s; g.fillRect(-5, 4, 40, 10); }, 3); for (const y of [-5, -1, 3]) ngon(g, da, [[8, y - 1.6], [16, y - 2], [18, y + 0.8], [15, y + 2.6], [8, y + 2]], 2); },   // bao quanh tay nguoi khac
  om(g, da, s) { for (const [y, l] of [[6.4, 16], [2.4, 20], [-2, 20.5], [-6, 17]]) ngon(g, da, [[5, y - 2.4], [l - 2, y - 2.4], [l + 1, y], [l - 2, y + 2.3], [5, y + 2.3]], 2.4); kh(g, curve([[-3, -7], [5, -9], [10, -8], [11, 0], [10, 8], [4, 9], [-3, 7]]), da, (g) => { g.fillStyle = s; g.fillRect(-5, 4, 14, 10); }, 0); net(g, [[-3, -7], [5, -9], [9, -8.4]], 3); net(g, [[-3, 7], [4, 9], [9, 8.8]], 3); ngon(g, da, [[-1, -6], [4, -14], [9, -14], [7, -6]], 2.4); },
  che(g, da, s) { BANTAY.om(g, da, s); },
  buong(g, da, s) { kh(g, curve([[-3, -6], [5, -8], [13, -6], [18, -3], [20, 1], [16, 4], [9, 7], [-3, 6]]), da, (g) => { g.fillStyle = s; g.fillRect(-5, 3, 40, 10); }, 3); net(g, [[10, -2.6], [17, -1.4]], 1.5); net(g, [[10, 1], [18, 1.6]], 1.5); ngon(g, da, [[0, -5], [5, -10], [12, -9], [11, -5], [6, -3]], 2.3); },
  up(g, da, s) { kh(g, curve([[-3, -5], [6, -6], [16, -3], [25, 2], [26, 5], [16, 6], [-2, 6]]), da, (g) => { g.fillStyle = s; g.fillRect(-5, 3, 40, 10); }, 3); net(g, [[13, 0], [21, 3]], 1.5); net(g, [[9, 2], [16, 4.6]], 1.5); },   // ap xuong san
};
export function banTay(g, x, y, goc, da, kieu = 'nam', lat = 1) { g.save(); g.translate(x, y); g.rotate(goc); g.scale(1, lat); (BANTAY[kieu] || BANTAY.nam)(g, da, toi(da, 0.16)); g.restore(); }

// ---------- canh tay ----------
const TAYAO = { thuong: [14.5, 13], chen: [13, 9], thung: [15, 15], tran: [9.6, 7.6], xan: [14, 13], cut: [14, 14], phong: [16, 9] };
function ong(S, E, H, w0, w1, k1 = 1, k0 = 0) { // ong cong qua khuyu; tra ve hai mep L, R va tiep tuyen cuoi
  const C = [E[0] * 1.4 - (S[0] + H[0]) * 0.2, E[1] * 1.4 - (S[1] + H[1]) * 0.2], n = 9, L = [], RR = [], T = [], P = [];
  for (let i = 0; i <= n; i++) { const t = lerp(k0, k1, i / n), u = 1 - t, x = u * u * S[0] + 2 * u * t * C[0] + t * t * H[0], y = u * u * S[1] + 2 * u * t * C[1] + t * t * H[1]; let tx = 2 * u * (C[0] - S[0]) + 2 * t * (H[0] - C[0]), ty = 2 * u * (C[1] - S[1]) + 2 * t * (H[1] - C[1]); const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l; const w = lerp(w0, w1, i / n) + Math.sin(t * Math.PI) * 1.6; T.push([tx, ty]); P.push([x, y]); L.push([x - ty * w, y + tx * w]); RR.push([x + ty * w, y - tx * w]); }
  const loc = (A) => { const o = [A[0]], z = A[n]; for (let i = 1; i < n; i++) { const q = o[o.length - 1], k = T[i]; if ((A[i][0] - q[0]) * k[0] + (A[i][1] - q[1]) * k[1] > 2.5 && (z[0] - A[i][0]) * T[n][0] + (z[1] - A[i][1]) * T[n][1] > 2) o.push(A[i]); } o.push(z); return o; };
  return { L: loc(L), R: loc(RR), Lx: L, T: T[n], P, C, goc: Math.atan2(T[n][1], T[n][0]) };
}
// o: { sau (tay phia xa: toi hon), ban, co (goc co tay), lat, kin (vien kin vai: than nghieng), tay (kieu tay ao de len), nhan: tam vai }
export function tay(g, v, bo, S, H, dau, o = {}) {
  const da0 = layDa(v), da = o.sau ? toi(da0, 0.12) : da0, sp = o.sp || bo.tayAo || bo.khoac || bo.ao, tt = bo.tt, kt = o.tay || sp.tay || bo.ao.tay || (!bo.khoac && ['tran', 'yem', 'sari'].includes(bo.ao.k) ? 'tran' : 'thuong'), [w0a, w1a] = TAYAO[kt] || TAYAO.thuong, day = (v.vaiTay ?? 0);
  const xa = clamp((Math.hypot(H[0] - S[0], H[1] - S[1]) - 18) / 46), rut = lerp(0.74, 1, xa); // tay gan vai: rut ngan phoi canh
  if (dau === 'tu') { const d = Math.sign(S[0]) || 1, dg = (q) => { const e = ik(S, H, 39 * rut, 37 * rut, q)[0]; return e[0] * d + e[1] * 0.9; }; dau = dg(1) >= dg(-1) ? 1 : -1; } // khuyu luon huong ra ngoai va xuong
  const [E, K] = ik(S, H, 39 * rut, 37 * rut, dau); if (GHI.tay && o.ban && o.ban !== 'buong') { const h = Math.hypot(H[0] - K[0], H[1] - K[1]); if (h > 9) GHI.tay.push({ h, ban: o.ban }); } const w0 = w0a + day, w1 = w1a + day * 0.6, c = o.sau ? toi(mauVai(sp, tt), 0.2) : mauVai(sp, tt), lot = bo.ao.lot || '#f3dfc0';
  const da1 = () => { const T = ong(S, E, K, 11.5 + day * 0.7, 7.6), D = [...T.L, ...T.R.slice().reverse()]; let vien = curve(D); if (!o.kin && kt === 'tran') { const sn = [Math.sign(S[0]) * (Math.abs(S[0]) - 13), -1]; T.L[0][1] < T.R[0][1] ? D.unshift(sn) : D.push(sn); vien = curve(D, false); } kh(g, curve(D), da, (g) => { g.save(); g.globalAlpha *= 0.5; g.strokeStyle = toi(da, 0.3); g.lineWidth = 6; g.stroke(curve(T.Lx, false)); g.restore(); net(g, [[T.C[0] - 3, T.C[1] - 6], [T.C[0] + 1, T.C[1]], [T.C[0] - 3, T.C[1] + 5]], 1.6, INK, 0.35); }, 0); g.strokeStyle = INK; g.lineWidth = 3.8; g.lineCap = g.lineJoin = 'round'; g.stroke(vien); return T; };
  const ve = (T) => banTay(g, K[0] + (o.sau ? Math.cos(T.goc) * 2 : 0), K[1] + (o.sau ? Math.sin(T.goc) * 2 : 0), T.goc + (o.co || 0), da, o.ban || 'nam', o.lat || 1);
  if (kt === 'tran') { const T = da1(); ve(T); vong(g, v, K, T.goc, 8); return { E, K, goc: T.goc }; }
  if (kt === 'xan' || kt === 'cut') { const T0 = da1(); ve(T0); const k = kt === 'xan' ? 0.62 : 0.42, T = ong(S, E, K, w0, w1, k); manh(g, bo, sp, c, T, S, o, w1); g.save(); g.translate(...T.P[9]); g.rotate(T.goc); kh(g, curve([[-7, -w1 - 1.6, 1], [2, -w1 - 1.6, 1], [3.4, 0], [2, w1 + 1.6, 1], [-7, w1 + 1.6, 1], [-6, 0]]), kt === 'xan' ? sang(c, 0.16) : lot, null, 3); g.restore(); return { E, K, goc: T0.goc }; }
  const T = ong(S, E, K, w0, kt === 'thung' ? lerp(16, 22, 1) : w1);
  if (kt === 'thung') { // tay thung: mep duoi ru theo trong luc
    const ngang = 1 - Math.abs(T.T[1]) ** 1.5, dai = (sp.thung || 34) * ngang, sau = (A) => A.slice(-3).reduce((s, p) => s + p[1], 0), duoi = sau(T.L) > sau(T.R) ? T.L : T.R, n = duoi.length - 1; const day2 = duoi.map(([x, y, q], i) => { const k = clamp((i / n - 0.3) / 0.7); return [x, y + dai * k * k * (3 - 2 * k), q]; }); const lac = o.lac || 0; day2[n] = [day2[n][0] + lac, day2[n][1]]; const san = matDat(g); for (const q of day2) q[1] = Math.min(q[1], Math.max(san, H[1] + 6)); if (duoi === T.L) T.L = day2; else T.R = day2;
    if (!o.sau) ve(T); T.L[T.L.length - 1][2] = 1; T.R[T.R.length - 1][2] = 1; manh(g, bo, sp, c, T, S, o, w1); const a = T.L[T.L.length - 1], b = T.R[T.R.length - 1], mx = (a[0] + b[0]) / 2 - T.T[0] * 5, my = (a[1] + b[1]) / 2 - T.T[1] * 5; kh(g, curve([[a[0], a[1], 1], [mx + T.T[0] * 8, my + T.T[1] * 8], [b[0], b[1], 1], [mx, my]]), lot, (g) => { g.save(); g.globalAlpha *= 0.4; g.fillStyle = toi(lot, 0.5); g.fillRect(mx - 40, my + 6, 90, 60); g.restore(); }, 3); if (sp.gauSoc) sp.gauSoc.forEach((m, i) => { const q = 4 + i * 3.7; net(g, [[a[0] - T.T[0] * q, a[1] - T.T[1] * q], [mx - T.T[0] * q, my - T.T[1] * q], [b[0] - T.T[0] * q, b[1] - T.T[1] * q]], 3.5, m); }); else if (sp.gau) { net(g, [[a[0] - T.T[0] * 8, a[1] - T.T[1] * 8], [mx - T.T[0] * 8, my - T.T[1] * 8], [b[0] - T.T[0] * 8, b[1] - T.T[1] * 8]], 5, sp.gau, 0.9); }
    if (o.sau) ve(T); return { E, K, goc: T.goc }; }
  if (!o.sau) ve(T); T.L[T.L.length - 1][2] = 1; T.R[T.R.length - 1][2] = 1; manh(g, bo, sp, c, T, S, o, w1);
  g.save(); g.translate(...K); g.rotate(T.goc); const w = w1 + 0.5; kh(g, curve([[-6, -w, 1], [1, -w, 1], [2, 0], [1, w, 1], [-6, w, 1], [-5, 0]]), sp.gau || lot, (g) => { g.fillStyle = toi(sp.gau || lot, 0.25); g.fillRect(-9, 3, 20, 20); }, 3); g.restore();
  if (kt === 'chen') vong(g, v, K, T.goc, w1); if (o.sau) ve(T); return { E, K, goc: T.goc };
}
function manh(g, bo, sp, c, T, S, o, w1) {
  const D = [...T.L, ...T.R.slice().reverse()]; let vien;
  if (o.kin) vien = curve(D); else { const sn = [Math.sign(S[0]) * (Math.abs(S[0]) - 15), -3]; if (T.L[0][1] < T.R[0][1]) D.unshift(sn); else D.push(sn); vien = curve(D, false); }
  const xs = D.map((p) => p[0]), ys = D.map((p) => p[1]), b = [Math.min(...xs) - 6, Math.min(...ys) - 6, Math.max(...xs) + 6, Math.max(...ys) + 6];
  kh(g, curve(D), c, (g) => { trongVai(g, { ...sp, mau: sp.mau, co: 20 }, bo.tt === 'va' || bo.tt === 'rach' ? 'cu' : bo.tt, b, 3); g.save(); g.strokeStyle = toi(c, 0.34); g.globalAlpha *= 0.55; g.lineWidth = 11; g.stroke(curve(T.Lx, false)); g.restore(); const m = T.C; net(g, [[m[0] - 3, m[1] - 9], [m[0] + 1, m[1] - 1], [m[0] - 5, m[1] + 6]], 2, INK, 0.5); net(g, [[m[0] + 7, m[1] - 6], [m[0] + 6, m[1] + 3]], 1.6, INK, 0.36); if (bo.tt === 'va' && !o.sau) { const p = T.P[5]; kh(g, curve([[p[0] - 8, p[1] - 7, 1], [p[0] + 8, p[1] - 6, 1], [p[0] + 7, p[1] + 8, 1], [p[0] - 7, p[1] + 7, 1]]), '#a58a64', null, 1.4); for (let i = -1; i < 2; i++) { net(g, [[p[0] + i * 5, p[1] - 9], [p[0] + i * 5, p[1] - 4]], 1.2); net(g, [[p[0] + i * 5, p[1] + 5], [p[0] + i * 5, p[1] + 10]], 1.2); } } }, 0);
  g.strokeStyle = INK; g.lineWidth = 4.2; g.lineJoin = g.lineCap = 'round'; g.stroke(vien);
}
function vong(g, v, K, goc, w) { if (!v.vongtay) return; const c = { bac: '#dfe4e8', vang: '#e9bd4b', ngoc: '#7cc0a0', go: '#7a4a30', do: '#b5382e' }[v.vongtay]; g.save(); g.translate(...K); g.rotate(goc); kh(g, curve([[-4, -w, 1], [0, -w, 1], [1, 0], [0, w, 1], [-4, w, 1], [-3, 0]]), c, null, 2); g.restore(); }
