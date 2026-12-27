// dohoa.js — do hoa ke chuyen dat tren MAT THAT (go, giay do, vach dat), khong nen tron. DOHOA[kieu](g, t, a, tg) ; t = giay trong canh, tg(at, macdinh) = moc thoi gian cua cum chu.
//   sach · truc · giapha · bando · vach · thatdung · kiep · hoi · thu
import { INK, TAU, curve, ell, R, poly, kh, net, toi, sang, mix, lg, rg, rng, clamp, em, lerp } from './but.js';
import { chu, xuongDong, rongChu, bat, dau, ghiHop, BV } from './chu.js';
import { matBan } from './vatgan.js';
import { nguoi } from './nguoi.js'; import { layThe } from './the.js';
import { vaiVe, nhip } from './anhsang.js';
import { SOI, layVai } from './soi.js';

const kho = new Map(), giu = (k, f) => { if (!kho.has(k)) { const c = vaiVe(1920, 1080); f(c.getContext('2d')); kho.set(k, c); if (kho.size > 24) kho.delete(kho.keys().next().value); } return kho.get(k); };
const den = (g, t, x = 420, y = 60, m = 0.82) => { const n = 1 + Math.sin(t * 6.7) * 0.012 + Math.sin(t * 10.9) * 0.01; g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = rg(g, x, y, 2050 * n, [0, '#ffffff'], [0.4, '#ffe6bd'], [1, mix('#ffffff', '#3a1c1c', m)]); g.fillRect(-60, -60, 2040, 1200); g.restore(); };
// to giay do cu dat nghieng tren ban, vien so, bong do
export function toGiay(g, x, y, w, h, o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.xoay || 0); const r = rng(o.seed || 5), P = []; const n = 26; const c = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
  for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4], L = i % 2 ? h : w, m = Math.max(4, Math.round(L / (w / n))); for (let j = 0; j < m; j++) { const u = j / m, d = (r() - 0.5) * 7; P.push([lerp(a[0], b[0], u) + (i % 2 ? d : 0), lerp(a[1], b[1], u) + (i % 2 ? 0 : d)]); } }
  const D = poly(...P); g.save(); g.shadowColor = '#1a0a0caa'; g.shadowBlur = 34; g.shadowOffsetX = 16; g.shadowOffsetY = 20; g.fillStyle = '#e8d8ae'; g.fill(D); g.restore();
  kh(g, D, o.mau || '#ecdcb4', (g) => { for (let i = 0; i < w * h / 2600; i++) { const u = (r() - 0.5) * w, v = (r() - 0.5) * h, a = r() * 3; net(g, [[u, v], [u + Math.cos(a) * 30, v + Math.sin(a) * 12]], 1 + r() * 1.6, r() < 0.5 ? '#cbb27c' : '#f8efd2', 0.5); } g.fillStyle = rg(g, 0, 0, Math.max(w, h) * 0.62, [0, '#c8924a00'], [0.75, '#c8924a00'], [1, '#a8682c55']); g.fillRect(-w / 2, -h / 2, w, h); if (o.gap) for (const u of [-w / 6, w / 6]) { g.fillStyle = lg(g, u - 16, 0, u + 16, 0, [0, '#8a5a2c00'], [0.48, '#8a5a2c44'], [0.52, '#ffffff66'], [1, '#ffffff00']); g.fillRect(u - 16, -h / 2, 32, h); } }, 4.5); g.restore();
}
const giayDay = (g, seed = 5, o) => { g.drawImage(matBan('go'), 0, 0); toGiay(g, 960, 510, 1560, 900, { seed, ...o }); };
const daoVao = (g, t, z = 0.05, dx = 0) => { const k = 1 + z * em(t / 8); g.translate(960, 520); g.scale(k, k); g.translate(-960 + dx * em(t / 8), -520); };

// bo bien Viet Nam ve tay (kinh do, vi do), don gian hoa
const BO = [[108, 21.5], [107.4, 21.25], [107, 20.9], [106.75, 20.6], [106.55, 20.25], [106.2, 19.95], [105.9, 19.75], [105.8, 19.2], [105.65, 18.9], [105.95, 18.5], [106.3, 18.2], [106.5, 17.9], [106.5, 17.7], [106.9, 17.3], [107.3, 16.88], [107.65, 16.57], [107.88, 16.4], [108.02, 16.31], [108.07, 16.34], [108.2, 16.33], [108.1, 16.25], [108.21, 16.2], [108.13, 16.12], [108.2, 16.08], [108.3, 16.13], [108.27, 16.03], [108.42, 15.85], [108.7, 15.5], [109, 15.1], [109.1, 14.6], [109.25, 13.9], [109.3, 13.4], [109.45, 12.85], [109.2, 12.3], [109.25, 11.9], [109, 11.4], [108.6, 11.1], [108.1, 10.8], [107.6, 10.5], [107.05, 10.35], [106.8, 10.3], [106.7, 9.9], [106.6, 9.6], [106.2, 9.3], [105.6, 9], [105.1, 8.65], [104.75, 8.6], [104.85, 9.2], [105.05, 9.9], [104.7, 10.15], [104.45, 10.4]];
const BIEN = [[105, 10.9], [105.8, 11], [106.2, 11], [105.9, 11.6], [106.4, 11.7], [107.4, 12.3], [107.6, 12.9], [107.5, 13.9], [107.4, 14.6], [107.6, 15.3], [107.1, 15.9], [106.6, 16.5], [106.3, 17], [105.7, 17.7], [105.2, 18.4], [104.3, 18.9], [103.9, 19.4], [104.6, 19.7], [104.4, 20.3], [103.7, 20.7], [102.9, 21.2], [102.7, 21.7], [102.2, 22.4], [103, 22.5], [103.9, 22.6], [104.7, 22.8], [105.3, 23.3], [106.2, 22.9], [106.7, 22.6], [106.6, 22], [107.3, 21.7]];
export const NOI = { 'Thừa Phước': [108.06, 16.24], 'Nam Chân': [108.13, 16.135], 'Hà Nội': [105.85, 21.03], 'Huế': [107.58, 16.46], 'Đà Nẵng': [108.22, 16.07], 'Hải Vân': [108.13, 16.19], 'Hội An': [108.33, 15.88], 'Quảng Nam': [108.25, 15.87], 'Quảng Trị': [107.19, 16.74], 'Quảng Bình': [106.62, 17.47], 'Nghệ An': [105.68, 18.67], 'Thanh Hoá': [105.78, 19.8], 'Nam Định': [106.17, 20.42], 'Quảng Ngãi': [108.8, 15.12], 'Bình Định': [109.1, 13.9], 'Gia Định': [106.7, 10.78], 'Hà Tiên': [104.49, 10.38], 'Cửa Thuận An': [107.65, 16.57], 'Thăng Long': [105.85, 21.03], 'Lạng Sơn': [106.76, 21.85], 'Cao Bằng': [106.26, 22.67], 'Hoàng Sa': [112, 16.5], 'Trường Sa': [113.5, 9.8], 'Lý Sơn': [109.12, 15.38], 'Phan Thiết': [108.1, 10.93], 'Tân Sở': [106.83, 16.68], 'Cần Thơ': [105.78, 10.03], 'Châu Đốc': [105.12, 10.7] };
export const themNoi = (o) => Object.assign(NOI, o);

export const DOHOA = {
  // bia sach su dong gay chi + 1 cau trich / 1 dong ghi chu. a: { ten, phu, nam, chu, at }
  sach(g, t, a, tg) {
    daoVao(g, t); g.drawImage(matBan('go'), -30, -20, 1980, 1120); const k = bat(em(t / 0.7)); g.save(); g.translate(560, 520 + (1 - k) * 200); g.rotate(-0.07); g.save(); g.shadowColor = '#1a0a0ccc'; g.shadowBlur = 40; g.shadowOffsetX = 20; g.shadowOffsetY = 24; g.fillStyle = '#24344a'; g.fill(R(-270, -380, 540, 760, 8)); g.restore();
    for (let i = 5; i > 0; i--) kh(g, R(-268 + i * 3, -376 + i * 3, 540, 760, 4), '#e8d8ae', null, 2); kh(g, R(-270, -380, 540, 760, 6), a.mau || '#2f4a63', (g) => { const r = rng(8); for (let i = 0; i < 360; i++) net(g, [[(r() - 0.5) * 540, (r() - 0.5) * 760], [(r() - 0.5) * 540, (r() - 0.5) * 760]], 0.7, '#ffffff', 0.05); g.fillStyle = lg(g, -270, 0, -200, 0, [0, '#0006'], [1, '#0000']); g.fillRect(-270, -380, 80, 760); }, 6);
    net(g, [[222, -380], [222, 380]], 4, '#e8d8ae'); for (const y of [-330, -170, 0, 170, 330]) net(g, [[222, y], [272, y]], 5, '#e8d8ae'); const ds = a.ten.toUpperCase().split(' '), sz = Math.min(66, 560 / ds.length); kh(g, R(-190, -320, 150, 90 + ds.length * sz * 1.16, 4), '#f0e2bc', (g) => { g.strokeStyle = '#a8352c'; g.lineWidth = 3; g.stroke(R(-182, -312, 134, 74 + ds.length * sz * 1.16)); }, 4);
    ds.forEach((d, i) => { const s = Math.min(sz * 0.72, 118 / Math.max(1, rongChu(g, d, 1))); chu(g, d, -115, -250 + i * sz * 1.16, { co: s }); }); g.restore();
    toGiay(g, 1290, 500, 900, 620, { xoay: 0.02, seed: 9 }); g.save(); g.translate(1290, 500); g.rotate(0.02); const q = clamp((t - 0.4) / 0.5); chu(g, a.ten, 0, -210, { co: Math.min(60, 780 / rongChu(g, a.ten, 1)), a: q }); if (a.phu) chu(g, a.phu, 0, -158, { co: 32, dam: 700, mau: '#7a4a2c', a: q }); net(g, [[-330, -128], [330, -128]], 4, '#a8352c', q);
    const L = xuongDong(g, a.chu || '', 46, 760, 700), t0 = tg(a.at, 0.9); L.forEach((d, i) => { const kk = clamp((t - t0 - i * 0.35) / 0.4); chu(g, d, -380, -50 + i * 66, { co: 46, dam: 700, can: 'left', a: kk }); }); g.restore(); ghiHop('dohoa', 850, 200, 880, 600); den(g, t);
  },
  // truc thoi gian. a: { muc: [{ nam, chu, at, do }] }
  truc(g, t, a, tg) {
    daoVao(g, t, 0.03); g.drawImage(giu('trucgiay', (g) => giayDay(g, 11, { gap: 1 })), 0, 0); const M = a.muc, n = M.length, x0 = 400, x1 = 1520, y = 540, X = (i) => n === 1 ? 960 : lerp(x0, x1, i / (n - 1)), T = M.map((m, i) => tg(m.at, 0.4 + i * 0.9)); let ke = x0 - 60; T.forEach((q, i) => { const p = clamp((t - q + 0.5) / 0.5); if (p > 0) ke = Math.max(ke, lerp(i ? X(i - 1) : x0 - 60, X(i), em(p))); }); if (t > T[n - 1]) ke = lerp(X(n - 1), x1 + 70, em((t - T[n - 1]) / 0.6));
    net(g, [[x0 - 80, y], [lerp(x0, ke, 0.5), y + 3], [ke, y]], 11, INK); net(g, [[x0 - 78, y - 1], [ke, y - 1]], 5, '#7a3a24');
    M.forEach((m, i) => { const k = bat(clamp((t - T[i]) / 0.45)); if (t < T[i]) return; const tr = i % 2 ? 1 : -1, r = m.do ? 23 : 17; g.save(); g.translate(X(i), y); g.scale(k, k); kh(g, ell(0, 0, r), m.do ? '#b3322a' : '#e2b24c', null, 5); net(g, [[0, tr * r], [0, tr * 78]], 4); const w = Math.min(420, (x1 - x0) / Math.max(1, n - 1) * 1.7), ds = xuongDong(g, m.chu, 35, w, 700), h = ds.length * 43; chu(g, m.nam, 0, tr < 0 ? -92 - h : 136, { co: 58, mau: m.do ? '#b3322a' : INK }); ds.forEach((d, j) => chu(g, d, 0, (tr < 0 ? -92 - h + 46 : 184) + j * 43, { co: 35, dam: 700, mau: '#4a3020' })); g.restore(); }); ghiHop('dohoa', 210, 200, 1500, 640); den(g, t);
  },
  // gia pha: a.nguoi = [{ vai, ten, phu, x, y (0..1), at, mat: 1 (da mat) }], a.noi = [[0, 1], [0, 2]]
  giapha(g, t, a, tg) {
    daoVao(g, t, 0.03); g.drawImage(giu('gphagiay', (g) => giayDay(g, 21)), 0, 0); const P = a.nguoi.map((n) => [290 + n.x * 1340, 190 + n.y * 560]), T = a.nguoi.map((n, i) => tg(n.at, 0.3 + i * 0.6));
    for (const [i, j, vo] of a.noi || []) { const k = em((t - Math.max(T[i], T[j])) / 0.5); if (k <= 0) continue; const A = P[i], B = P[j], m = (A[1] + B[1]) / 2 + 40; const Q = vo ? [A, [lerp(A[0], B[0], k), A[1]]] : [[A[0], A[1] + 90, 1], [A[0], lerp(A[1] + 90, m, Math.min(1, k * 2)), 1], ...(k > 0.5 ? [[lerp(A[0], B[0], k * 2 - 1), m, 1], ...(k >= 1 ? [[B[0], B[1] - 90, 1]] : [])] : [])]; net(g, Q, 7, vo ? '#b3322a' : '#5a3a26'); }
    a.nguoi.forEach((n, i) => { if (t < T[i]) return; const k = bat((t - T[i]) / 0.45), [x, y] = P[i]; g.save(); g.translate(x, y); g.scale(k, k); kh(g, ell(0, 0, 92), n.mat ? '#cfc4ae' : '#e8c27a', (g) => { g.save(); g.translate(0, 268 * 1.28); g.scale(1.28, 1.28); if (n.mat) g.filter = 'grayscale(0.85)'; const v = layVai(n.vai); g.translate(0, -(1 - (v.kb0 || 1)) * 200); nguoi(g, v, layThe('dung', t), { xoay: 0.25, bc: n.bc || 'thuong' }, t); g.restore(); }, 6); chu(g, n.ten, 0, 140, { co: 38 }); if (n.phu) chu(g, n.phu, 0, 178, { co: 27, dam: 700, mau: '#7a4a2c' }); g.restore(); }); ghiHop('dohoa', 210, 120, 1500, 760); den(g, t);
  },
  // ban do ve tay tren giay do. a: { tam: [kinh, vi], rong (so do kinh do ca khung), noi: [{ ten, at, s, lech: [dx, dy] }], duong: [[...ten hoac [kinh, vi]]], tuyen: { at, het, vat: 'nguoi' }, song: [{ ten, x: [kinh, vi] }] }
  bando(g, t, a, tg) {
    const [lo, la] = a.tam || [107.5, 16], w = a.rong || 24, q = 1920 / w, cz = Math.cos(la * Math.PI / 180), C = ([x, y]) => [960 + (x - lo) * q, 500 - (y - la) * q / cz], L = (n) => C(Array.isArray(n) ? n : NOI[n] || (console.error('ban do thieu noi ' + n), [lo, la]));
    daoVao(g, t, 0.05); g.drawImage(giu('bd' + [lo, la, w], (g) => {
      g.drawImage(matBan('giay'), 0, 0); const B = [...BO, ...BIEN].map(C), P = curve(B); g.save(); g.fillStyle = '#7fa8a066'; g.fillRect(0, 0, 1920, 1080); const r = rng(3); for (let i = 0; i < 260; i++) { const x = r() * 1920, y = r() * 1080; net(g, [[x, y], [x + 16, y - 7], [x + 32, y], [x + 48, y - 6]], 2.2, '#4f7f80', 0.45); } g.restore();
      const dat = curve([[-3000, -3000, 1], ...BO.map(C), C([103, 11.5]), C([100, 13]), [-3000, 3000, 1]]); void dat; const LUC = new Path2D(); LUC.addPath(curve([...BO.map(C), C([103.5, 10.6]), C([102.2, 12]), C([100.6, 13.4]), C([99, 11]), C([96, 12]), C([96, 27]), C([113.6, 27]), C([113.4, 22.2]), C([111, 21.4]), C([110.2, 20.4]), C([109.7, 21.5]), C([108.4, 21.6])])); g.save(); g.lineWidth = 26; g.strokeStyle = '#4f7f8055'; g.stroke(LUC); g.restore(); kh(g, LUC, '#dcc792', null, 4); kh(g, P, '#e9cf8a', (g) => { g.lineWidth = 34; g.strokeStyle = '#c98a3a44'; g.stroke(P); }, 7);
      const nui = (x, y, s) => { const [X, Y] = C([x, y]), k = Math.min(1.25, s * q / 80); if (X < -60 || X > 1980 || Y < -60 || Y > 1140) return; kh(g, curve([[X - 46 * k, Y + 20 * k, 1], [X - 16 * k, Y - 26 * k], [X, Y - 40 * k], [X + 18 * k, Y - 22 * k], [X + 48 * k, Y + 20 * k, 1]]), '#a9a36c', (g) => { g.fillStyle = '#5f6b46aa'; g.fill(poly([X, Y - 44 * k], [X + 50 * k, Y + 22 * k], [X + 6 * k, Y + 22 * k])); }, Math.max(2.4, 3 * k)); }; const N = [[104, 21.8], [104.8, 22.3], [105.6, 22.4], [103.4, 21.6], [106.3, 21.9], [104.6, 20.4], [104.7, 19.3], [105, 18.7], [105.7, 18], [106.1, 17.3], [106.7, 16.8], [107.1, 16.3], [107.5, 15.9], [107.8, 15.3], [108, 14.7], [108.2, 14.1], [108.3, 13.5], [108.5, 12.8], [108.6, 12.1], [108, 11.8]]; const D = w < 9 ? N.flatMap(([x, y]) => [[x, y], [x + 0.32, y - 0.24], [x - 0.3, y - 0.3]]) : N; D.sort((u, v) => v[1] - u[1]).forEach(([x, y], i) => nui(x, y, w < 9 ? 0.5 : 1 + (i % 3) * 0.12)); if (w < 9) nui(108.1, 16.2, 0.62);
      // LUAT KENH: moi ban do hinh chu S cua Viet Nam deu phai co ca Hoang Sa va Truong Sa.
      // Quan dao nao nam trong khung thi ve tai cho; neu ra ngoai khung thi gom vao khung phu goc duoi phai,
      // dung cach ban do Viet Nam van lam.
      const QD = [[112, 16.5, 'Hoàng Sa', 9], [113.5, 9.8, 'Trường Sa', 11]], ngoai = [];
      const cum = (g, X, Y, n, so, co) => { for (let i = 0; i < so; i++) kh(g, ell(X + (r() - 0.5) * 90, Y + (r() - 0.5) * 70, 4 + r() * 5, 3 + r() * 3), '#e9cf8a', null, 2.6);
        chu(g, n, X, Y + 78, { co: co || 30, dam: 700, mau: '#2f4a50' }); };
      for (const [x, y, n, so] of QD) { const [X, Y] = C([x, y]);
        if (X > 60 && X < 1860 && Y > 60 && Y < 1000) cum(g, X, Y, n, so); else ngoai.push([n, so]); }
      if (ngoai.length) { const BW = 250, BH = 300, BX = 1920 - BW - 40, BY = 1080 - BH - 40;   // khung phu
        g.save(); kh(g, R(BX, BY, BW, BH, 6), '#cfe0dc', (q) => {
          const r2 = rng(5);
          q.fillStyle = '#8fb3ab'; for (let i = 0; i < 40; i++) q.fill(ell(BX + r2() * BW, BY + r2() * BH, 10 + r2() * 16, 3));
          q.save(); q.beginPath(); q.rect(BX, BY, BW, BH); q.clip();
          ngoai.forEach(([n, so], k) => cum(q, BX + BW / 2, BY + 78 + k * 128, n, so, 26));
          q.restore();
        }, 4, '#2f4a50');
        chu(g, 'Hoàng Sa · Trường Sa', BX + BW / 2, BY - 18, { co: 24, dam: 700, mau: '#2f4a50' });
        g.restore(); }
      const [X, Y] = [1740, 170]; g.save(); g.translate(X, Y); for (let i = 0; i < 8; i++) { g.save(); g.rotate(i * TAU / 8); kh(g, poly([0, i % 2 ? -52 : -84], [11, -14], [-11, -14]), i % 2 ? '#d9b868' : '#a8352c', null, 3); g.restore(); } kh(g, ell(0, 0, 15), '#f0e2bc', null, 4); chu(g, 'B', 0, -94, { co: 32 }); g.restore();
    }), 0, 0);
    const T = a.tuyen || {}, D = (a.duong || []).map(L); let dau_; if (D.length > 1) { const c = [0]; for (let i = 1; i < D.length; i++) c.push(c[i - 1] + Math.hypot(D[i][0] - D[i - 1][0], D[i][1] - D[i - 1][1])); const t0 = tg(T.at, 0.8), t1 = tg(T.het, t0 + 2.6), s = em((t - t0) / Math.max(0.3, t1 - t0)) * c.at(-1), Q = [D[0]]; for (let i = 1; i < D.length; i++) { if (c[i] <= s) Q.push(D[i]); else { const u = (s - c[i - 1]) / (c[i] - c[i - 1]); if (u > 0) Q.push([lerp(D[i - 1][0], D[i][0], u), lerp(D[i - 1][1], D[i][1], u)]); break; } } if (Q.length > 1) { const P = curve(Q, false); g.save(); g.lineCap = 'round'; g.lineWidth = 15; g.strokeStyle = '#fff4d2'; g.stroke(P); g.setLineDash([26, 17]); g.lineWidth = 9; g.strokeStyle = '#b3322a'; g.stroke(P); g.restore(); } dau_ = Q.at(-1); }
    (a.noi || []).forEach((n, i) => { const o = typeof n === 'string' ? { ten: n } : n, [x, y] = L(o.x || o.ten), k = bat((t - tg(o.at, 0.3 + i * 0.35)) / 0.4); if (t < tg(o.at, 0.3 + i * 0.35)) return; const [dx, dy] = o.lech || [34, -30]; g.save(); g.translate(x, y); g.scale(k, k); kh(g, ell(0, 0, o.to ? 19 : 12), o.to ? '#b3322a' : '#f0e2bc', null, 5); chu(g, o.s || o.ten, dx, dy, { co: o.to ? 50 : 38, can: dx < 0 ? 'right' : 'left', vien: 10, mauVien: '#f3e4bb' }); g.restore(); });
    if (dau_ && T.vai) { g.save(); g.translate(dau_[0], dau_[1] + 6); g.scale(0.5, 0.5); const chay = t > tg(T.at, 0.8) && t < tg(T.het, tg(T.at, 0.8) + 2.6); nguoi(g, layVai(T.vai), layThe(chay ? 'chay' : 'dung', t), { xoay: 0.6, bc: 'thuong' }, t); g.restore(); } den(g, t, 500, 100, 0.5);
  },
  // vach dem tren vach dat: a: { tu, den, at, het, chu, cu }
  vach(g, t, a, tg) {
    daoVao(g, t, 0.06, 20); g.drawImage(giu('vachdat' + (a.cu ? 1 : 0), (g) => { const c = a.cu ? '#8d7a62' : '#a98457', r = rng(12); g.fillStyle = c; g.fillRect(0, 0, 1920, 1080); for (let i = 0; i < 700; i++) { g.globalAlpha = 0.25; g.fillStyle = r() < 0.5 ? toi(c, 0.3) : sang(c, 0.3); g.fill(ell(r() * 1920, r() * 1080, 20 + r() * 80, 10 + r() * 26, r() * 3)); } g.globalAlpha = 1; for (let i = 0; i < 260; i++) { const x = r() * 1920, y = r() * 1080, b = r() * 3; net(g, [[x, y], [x + Math.cos(b) * 40, y + Math.sin(b) * 18]], 3.4, '#d9bd78', 0.75); } for (let i = 0; i < (a.cu ? 16 : 6); i++) { let x = r() * 1920, y = r() * 1080; const P = [[x, y]]; for (let j = 0; j < 6; j++) P.push([x += (r() - 0.5) * 90, y += 20 + r() * 50]); net(g, P, 4, toi(c, 0.55), 0.8); } for (const x of [90, 1830]) { kh(g, R(x - 60, -20, 120, 1120, 8), '#7a5230', (g) => { for (let i = 0; i < 9; i++) net(g, [[x - 50 + i * 12, -20], [x - 46 + i * 12 + r() * 8, 1100]], 3, '#4a2e1c', 0.6); }, 7); } }), 0, 0);
    const t0 = tg(a.at, 0.4), t1 = tg(a.het, t0 + 2.4), tu = a.tu || 0, N = Math.round(lerp(tu, a.den, clamp((t - t0) / Math.max(0.1, t1 - t0)))), toan = Math.max(a.den, tu), nhom = Math.ceil(toan / 5), cot = nhom > 60 ? 20 : nhom > 24 ? 14 : nhom > 10 ? 9 : 5, s = Math.min(1.5, 1500 / (cot * 118)), hg = Math.ceil(nhom / cot), h = Math.min(150 * s, 760 / hg), sy = h / (150 * s), r = rng(6), x0 = 960 - cot * 118 * s / 2, y0 = 470 - hg * h / 2; const vach = (P, moi) => { net(g, P.map(([x, y]) => [x + 3, y + 4]), 12 * s * sy, '#f0d8a0', 0.55); net(g, P, 11 * s * sy, moi ? '#2a160e' : '#4a2c1a'); };
    for (let i = 0; i < toan; i++) { const n = i / 5 | 0, j = i % 5, x = x0 + (n % cot) * 118 * s, y = y0 + (n / cot | 0) * h, a1 = (r() - 0.5) * 9 * s, a2 = (r() - 0.5) * 9 * s; if (i >= N) continue; j < 4 ? vach([[x + (18 + j * 21) * s, y + 14 * s * sy + a1], [x + (18 + j * 21) * s + a2, y + 112 * s * sy]], i === N - 1) : vach([[x + 2 * s, y + 92 * s * sy + a1], [x + 98 * s, y + 30 * s * sy + a2]], i === N - 1); }
    if (a.chu) { const S = N.toLocaleString('vi-VN') + ' ' + a.chu; g.save(); g.translate(960, 940); const w = rongChu(g, S, 62) + 90; kh(g, R(-w / 2, -66, w, 92, 12), '#efe0bd', null, 5); chu(g, S, 0, 2, { co: 62, mau: '#a8352c' }); g.restore(); ghiHop('dohoa', 960 - w0(g, S), 870, w0(g, S) * 2, 96); } den(g, t, 1500, 120, 0.8);
  },
  // the THAT / DUNG THEM. a: { that: [..], dung: [..], at: [...], nguon }
  thatdung(g, t, a, tg) {
    daoVao(g, t, 0.025); g.drawImage(giu('tdgo', (g) => { g.drawImage(matBan('go'), 0, 0); toGiay(g, 520, 480, 800, 800, { xoay: -0.018, seed: 3 }); toGiay(g, 1400, 480, 800, 800, { xoay: 0.02, seed: 7, mau: '#e4dcc8' }); }), 0, 0);
    [[520, a.that, 'THẬT', '#2f6b4a', -0.018, 0], [1400, a.dung, 'DỰNG THÊM', '#b3322a', 0.02, 50]].forEach(([x, M, s, c, xo, j0]) => { g.save(); g.translate(x, 480); g.rotate(xo); dau(g, s, 0, -300, 100, clamp((t - (j0 ? tg(a.atDung, 1.6) : 0.15)) / 0.3), { mau: c, xoay: -0.03 }); let y = -180; (M || []).forEach((m, i) => { const o = typeof m === 'string' ? { s: m } : m, t0 = tg(o.at, 0.7 + (j0 ? 1.8 : 0) + i * 0.6), k = em((t - t0) / 0.4), ds = xuongDong(g, o.s, 37, 620, 700); g.save(); g.globalAlpha *= k; g.translate((1 - k) * -30, 0); j0 ? (net(g, [[-338, y - 22], [-314, y + 2]], 7, c), net(g, [[-314, y - 22], [-338, y + 2]], 7, c)) : net(g, [[-342, y - 12, 1], [-330, y + 2, 1], [-308, y - 26, 1]], 8, c); ds.forEach((d, q) => chu(g, d, -284, y + q * 46, { co: 37, dam: 700, can: 'left' })); g.restore(); y += ds.length * 46 + 28; }); g.restore(); }); ghiHop('dohoa', 140, 90, 1640, 800); den(g, t);
  },
  // the mo kiep: a: { so, ten, nam, vai }
  kiep(g, t, a) {
    daoVao(g, t, 0.05); g.drawImage(giu('kiepgiay', (g) => { g.drawImage(matBan('vai'), 0, 0); toGiay(g, 960, 500, 1500, 780, { seed: 17, mau: '#f0e2bc' }); g.save(); g.globalAlpha = 0.4; const r = rng(9); for (let i = 0; i < 9; i++) { const y = 690 + i * 14, P = []; for (let j = 0; j <= 14; j++) P.push([240 + j * 103, y - Math.abs(Math.sin(j * 0.8 + i)) * (110 - i * 11) + r() * 10]); g.fillStyle = mix('#b59a6a', '#6f7a68', i / 9) + '55'; g.fill(curve([[240, 880, 1], ...P, [1680, 880, 1]])); } g.restore(); }), 0, 0);
    const k = bat(t / 0.55), v = a.vai && layVai(a.vai); if (v) { g.save(); g.beginPath(); g.rect(230, 130, 1460, 752); g.clip(); g.translate(1340, 905); g.scale(2.35, 2.35); nguoi(g, v, layThe(a.the || 'dung', t), { xoay: -0.35, bc: a.bc || 'thuong' }, t); g.restore(); }
    const x = v ? 690 : 960; g.save(); g.translate(x, 330); g.scale(k, k); chu(g, 'KIẾP THỨ', 0, -40, { co: 62, mau: '#7a4a2c' }); chu(g, String(a.so), 0, 170, { co: 230, mau: '#a8352c' }); g.restore(); const q = clamp((t - 0.6) / 0.5), ds = xuongDong(g, a.ten, 62, v ? 820 : 1200); ds.forEach((d, i) => chu(g, d, x, 610 + i * 72, { co: 62, a: q })); if (a.nam) chu(g, a.nam, x, 622 + ds.length * 72, { co: 38, dam: 700, mau: '#7a4a2c', a: clamp((t - 0.9) / 0.5) }); ghiHop('dohoa', x - 420, 230, 840, 600); den(g, t, 560, 80);
  },
  // cau hoi cuoi: 2 the lua chon. a: { hoi, a, b, atA, atB }
  hoi(g, t, a, tg) {
    daoVao(g, t, 0.03); g.drawImage(giu('hoigo', (g) => { g.drawImage(matBan('go'), 0, 0); toGiay(g, 960, 300, 1500, 330, { seed: 23, xoay: -0.006 }); }), 0, 0); xuongDong(g, a.hoi, 60, 1340).forEach((d, i, D) => chu(g, d, 960, 320 - (D.length - 1) * 38 + i * 76, { co: 60, a: clamp((t - 0.2 - i * 0.2) / 0.4) }));
    [[a.a, 560, a.atA, 1.4, '#2f6b4a', -0.04], [a.b, 1360, a.atB, 2.1, '#b3322a', 0.045]].forEach(([s, x, at, m, c, xo]) => { const t0 = tg(at, m), k = bat((t - t0) / 0.4); if (t < t0) return; g.save(); g.translate(x, 680); g.rotate(xo + Math.sin(t * 1.5 + x) * 0.008); g.scale(k, k); g.fillStyle = '#0006'; g.fill(R(-268, -118, 560, 270, 22)); kh(g, R(-280, -130, 560, 260, 22), '#b98a52', (g) => { const r = rng(x); for (let i = 0; i < 22; i++) net(g, [[-280, -130 + i * 13], [0, -128 + i * 13 + r() * 8], [280, -130 + i * 13]], 2, '#7a5230', 0.5); g.strokeStyle = '#5a3a22'; g.lineWidth = 5; g.stroke(R(-262, -112, 524, 224, 14)); }, 7); chu(g, s, 0, 34, { co: Math.min(104, 470 / rongChu(g, s, 1)), mau: c, vien: 14, mauVien: '#fff3d8' }); g.restore(); }); ghiHop('dohoa', 210, 150, 1500, 660); den(g, t);
  },
  // to thu / to trinh mo ra doc: a: { chu, ky, at, trien, cu }
  thu(g, t, a, tg) {
    daoVao(g, t, 0.06); g.drawImage(giu('thugo' + (a.cu ? 1 : 0) + (a.matban || 'go'), (g) => { g.drawImage(matBan(a.matban || 'go'), 0, 0); toGiay(g, 960, 490, 1180, 800, { seed: 31, xoay: -0.015, gap: 1, mau: a.cu ? '#d9c08c' : '#efe2be' }); if (a.cu) { const r = rng(8); g.save(); g.globalAlpha = 0.16; g.fillStyle = '#6a3a1c'; for (let i = 0; i < 9; i++) g.fill(ell(480 + r() * 960, 160 + r() * 640, 30 + r() * 90, 20 + r() * 60)); g.restore(); } }), 0, 0);
    g.save(); g.translate(960, 490); g.rotate(-0.015); const L = xuongDong(g, a.chu, a.co || 56, 960, 700), t0 = tg(a.at, 0.6), y0 = -(L.length - 1) * 40 - 20; L.forEach((d, i) => chu(g, d, 0, y0 + i * 80, { co: a.co || 56, dam: 700, a: clamp((t - t0 - i * 0.5) / 0.6), mau: '#2b1a20' })); if (a.ky) chu(g, a.ky, 300, 300, { co: 42, dam: 700, mau: '#5a3a2a', a: clamp((t - t0 - L.length * 0.5) / 0.6) }); if (a.trien) dau(g, a.trien, a.ky ? -330 : 330, 280, 92, clamp((t - t0 - 0.3) / 0.3)); g.restore(); ghiHop('dohoa', 440, 200, 1040, 560); den(g, t);
  },
};
const w0 = (g, s) => rongChu(g, s, 62) / 2 + 45;
export const themDoHoa = (ten, f) => { DOHOA[ten] = f; };

// ===================== DO HOA BO VO HIEP & TAY DU =====================
const giayCu = (g, mb = 'giay') => { g.drawImage(matBan(mb), 0, 0); };
const nuiVe = (g, x, y, w, h, c = '#5f5a4e') => { net(g, [[x - w, y], [x - w * 0.4, y - h], [x, y - h * 0.5], [x + w * 0.45, y - h * 1.12], [x + w, y]], 4, c, 0.9);
  net(g, [[x - w * 0.4, y - h], [x - w * 0.18, y - h * 0.5]], 2.6, c, 0.6); net(g, [[x + w * 0.45, y - h * 1.12], [x + w * 0.62, y - h * 0.5]], 2.6, c, 0.6); };
const songVe = (g, P, c = '#4f7f88') => { net(g, P, 9, c, 0.5); net(g, P, 4, sang(c, 0.35), 0.6); };
const chamNoi = (g, x, y, ten, o = {}) => { kh(g, ell(x, y, o.r || 13), o.mau || '#a5322a', null, 3); if (ten) chu(g, ten, x, y + (o.duoi ? 42 : -32), { co: o.co || 30, dam: 700, mau: '#3a2a1c', a: o.a ?? 1 }); };

// 1. ban do giang ho: nui - song - cac diem mon phai, co duong di hien dan
themDoHoa('bandogiangho', (g, t, a, tg) => { const DS = a.noi || [[300, 760, 'Khách điếm'], [620, 520, 'Rừng trúc'], [980, 360, 'Sơn môn'], [1320, 560, 'Luận kiếm'], [1600, 800, 'Quan ải']];
  daoVao(g, t, 0.05); g.drawImage(giu('bdgh' + DS.length, (g) => { giayCu(g);
    g.save(); g.globalAlpha = 0.5; g.fillStyle = '#cdb98a'; g.fillRect(0, 0, 1920, 1080); g.restore();
    for (let i = 0; i < 9; i++) nuiVe(g, 180 + i * 210, 470 - (i % 3) * 60, 78, 90 + (i % 4) * 34);
    songVe(g, [[60, 900], [420, 840], [760, 880], [1140, 800], [1520, 860], [1880, 790]]);
    songVe(g, [[980, 1060], [1020, 880], [1140, 800]], '#4f7f88');
    g.save(); g.globalAlpha = 0.3; g.strokeStyle = '#6a5a3a'; g.lineWidth = 3; g.strokeRect(54, 54, 1812, 972); g.restore();
    chu(g, a.ten || 'Giang hồ', 960, 150, { co: 70, dam: 800, mau: '#5a3a24' }); }), 0, 0);
  const k = tg ? tg(a.at, 0.4) : clamp(t / 3, 0, 1);
  // duong di noi cac diem, chay dan
  g.save(); g.setLineDash([14, 12]); g.lineDashOffset = -t * 30; g.strokeStyle = '#a5322a'; g.lineWidth = 5; g.globalAlpha = 0.9;
  const n = DS.length, ds = clamp(k * (n - 1), 0, n - 1); g.beginPath(); g.moveTo(DS[0][0], DS[0][1]);
  for (let i = 1; i < n; i++) { const u = clamp(ds - (i - 1), 0, 1); if (u <= 0) break; g.lineTo(lerp(DS[i - 1][0], DS[i][0], u), lerp(DS[i - 1][1], DS[i][1], u)); } g.stroke(); g.restore();
  DS.forEach(([x, y, ten], i) => { const u = clamp(ds - i + 1, 0, 1); if (u > 0) chamNoi(g, x, y, ten, { a: u, r: 11 + u * 4 }); });
  den(g, t); });

// 2. pho he mon phai: so do truyen thua
themDoHoa('phohe', (g, t, a, tg) => { const doi = a.doi || [['Tổ sư', 1], ['Chưởng môn', 2], ['Đệ tử', 4]];
  daoVao(g, t, 0.04); g.drawImage(giu('ph' + JSON.stringify(doi), (g) => { giayCu(g); g.save(); g.globalAlpha = 0.35; g.fillStyle = '#d8c7a0'; g.fillRect(0, 0, 1920, 1080); g.restore();
    g.strokeStyle = '#6a5a3a'; g.lineWidth = 3; g.globalAlpha = 0.35; g.strokeRect(70, 70, 1780, 940); g.globalAlpha = 1; }), 0, 0);
  const H = 880 / doi.length, k = tg ? tg(a.at, 0.5) : clamp(t / 3, 0, 1);
  doi.forEach(([ten, sl], i) => { const y = 200 + i * H, u = clamp(k * doi.length - i, 0, 1); if (u <= 0) return;
    for (let j = 0; j < sl; j++) { const x = 960 + (j - (sl - 1) / 2) * Math.min(420, 1500 / sl);
      g.save(); g.globalAlpha = u; kh(g, R(x - 130, y - 44, 260, 88, 8), '#f2e6c8', (g) => { g.strokeStyle = '#8a6a3a'; g.lineWidth = 2.4; g.strokeRect(x - 118, y - 32, 236, 64); }, 3.4);
        chu(g, sl > 1 ? ten + ' ' + (j + 1) : ten, x, y + 10, { co: 34, dam: 700, mau: '#3a2a1c' });
        if (i) { const px = 960, py = y - H + 44; net(g, [[x, y - 44], [x, y - 70], [px, py + 26], [px, py]], 3, '#6a5a3a', u * 0.7); } g.restore(); } });
  den(g, t); });

// 3. trang bi kip: hinh nguoi tap + huyet dao + chu
themDoHoa('bikip', (g, t, a, tg) => { daoVao(g, t, 0.04);
  g.drawImage(giu('bk', (g) => { giayCu(g); g.save(); g.globalAlpha = 0.4; g.fillStyle = '#e0cfa6'; g.fillRect(0, 0, 1920, 1080); g.restore();
    net(g, [[960, 90], [960, 990]], 3, '#8a6a3a', 0.35); for (const x of [120, 1800]) net(g, [[x, 90], [x, 990]], 3, '#8a6a3a', 0.3);
    net(g, [[120, 90], [1800, 90]], 3, '#8a6a3a', 0.3); net(g, [[120, 990], [1800, 990]], 3, '#8a6a3a', 0.3); }), 0, 0);
  const k = tg ? tg(a.at, 0.45) : clamp(t / 3, 0, 1);
  // nua trai: hinh nguoi tap the
  g.save(); g.translate(500, 640); g.scale(1.5, 1.5); g.globalAlpha = clamp(k * 2, 0, 1);
  try { nguoi(g, layVai(a.vai || 'hiepkhach', { bo: a.bo || 'thuong' }), layThe(a.the || 'vancong', t), {}, 1); } catch (e) { }
  g.restore();
  // huyet dao: cham do tren co the
  const HUYET = [[500, 356], [500, 430], [474, 492], [526, 492], [452, 560], [548, 560]];
  HUYET.forEach(([x, y], i) => { const u = clamp(k * 3 - i * 0.3, 0, 1); if (u <= 0) return; g.save(); g.globalAlpha = u;
    kh(g, ell(x, y, 9), '#a5322a', null, 2.4); g.strokeStyle = '#a5322a'; g.lineWidth = 2; g.globalAlpha = u * 0.5; g.beginPath(); g.arc(x, y, 16 + (1 - u) * 14, 0, TAU); g.stroke(); g.restore(); });
  // nua phai: cac dong chu doc
  const dong = a.dong || ['Khí trầm đan điền', 'Ý dẫn khí đi', 'Chín vòng chu thiên', 'Tâm tĩnh thì công thành'];
  dong.forEach((d, i) => { const u = clamp(k * dong.length - i, 0, 1); if (u <= 0) return; chu(g, d, 1380 - i * 0, 300 + i * 120, { co: 44, dam: 700, mau: '#3a2a1c', a: u }); });
  if (a.ten) chu(g, a.ten, 500, 220, { co: 56, dam: 800, mau: '#5a3a24', a: clamp(k * 4, 0, 1) });
  den(g, t); });

// 4. chien thu: thu moi ty vo, co dau son
themDoHoa('chienthu', (g, t, a, tg) => { daoVao(g, t, 0.05);
  g.drawImage(giu('ct', (g) => { giayCu(g); }), 0, 0);
  g.save(); toGiay(g, 960, 540, 1180, 820, { xoay: -0.015, seed: 7 }); g.restore();
  const dong = a.dong || ['Hẹn ngày rằm tháng tám', 'Trên đỉnh Luận Kiếm', 'Một trận phân cao thấp', 'Sống chết không oán'];
  const k = tg ? tg(a.at, 0.5) : clamp(t / 3, 0, 1);
  chu(g, a.ten || 'Chiến thư', 960, 250, { co: 72, dam: 800, mau: '#5a2a1c', a: clamp(k * 4, 0, 1) });
  dong.forEach((d, i) => { const u = clamp(k * dong.length - i, 0, 1); if (u <= 0) return; chu(g, d, 960, 400 + i * 96, { co: 46, dam: 600, mau: '#3a2a1c', a: u }); });
  const ud = clamp(k * 1.25 - 0.25, 0, 1); if (ud > 0) { g.save(); g.globalAlpha = ud; g.translate(1380, 820); g.rotate(0.1);
    kh(g, R(-66, -66, 132, 132, 8), '#c2402e', (g) => { g.strokeStyle = '#f6e8d8'; g.lineWidth = 5; g.strokeRect(-48, -48, 96, 96); chu(g, a.dau || 'Ấn', 0, 16, { co: 52, dam: 800, mau: '#f6e8d8' }); }, 0); g.restore(); }
  den(g, t); });

// 5. ban do duong thinh kinh: tu Truong An sang Tay Truc
themDoHoa('duongthinhkinh', (g, t, a, tg) => { const DS = a.noi || [[220, 820, 'Trường An'], [520, 700, 'Ngũ Hành Sơn'], [820, 820, 'Lưu Sa hà'], [1120, 620, 'Hoả Diệm Sơn'], [1420, 760, 'Nữ Nhi quốc'], [1700, 500, 'Lôi Âm tự']];
  daoVao(g, t, 0.05); g.drawImage(giu('dtk' + DS.length, (g) => { giayCu(g); g.save(); g.globalAlpha = 0.45; g.fillStyle = '#d9c293'; g.fillRect(0, 0, 1920, 1080); g.restore();
    for (let i = 0; i < 11; i++) nuiVe(g, 130 + i * 175, 520 - (i % 3) * 50, 66, 80 + (i % 4) * 30, '#6a5a44');
    songVe(g, [[60, 940], [400, 900], [820, 950], [1220, 880], [1620, 930], [1880, 870]]);
    g.save(); g.globalAlpha = 0.22; g.fillStyle = '#c9a060'; g.fillRect(1180, 560, 420, 160); g.restore();
    chu(g, a.ten || 'Đường thỉnh kinh', 960, 150, { co: 66, dam: 800, mau: '#5a3a24' }); }), 0, 0);
  const k = tg ? tg(a.at, 0.4) : clamp(t / 4, 0, 1), n = DS.length, ds = clamp(k * (n - 1), 0, n - 1);
  g.save(); g.setLineDash([16, 13]); g.lineDashOffset = -t * 34; g.strokeStyle = '#a5322a'; g.lineWidth = 6; g.globalAlpha = 0.92;
  g.beginPath(); g.moveTo(DS[0][0], DS[0][1]); for (let i = 1; i < n; i++) { const u = clamp(ds - (i - 1), 0, 1); if (u <= 0) break; g.lineTo(lerp(DS[i - 1][0], DS[i][0], u), lerp(DS[i - 1][1], DS[i][1], u)); } g.stroke(); g.restore();
  DS.forEach(([x, y, ten], i) => { const u = clamp(ds - i + 1, 0, 1); if (u > 0) chamNoi(g, x, y, ten, { a: u, r: 11 + u * 4, duoi: i % 2, mau: i === n - 1 ? '#c9a03a' : '#a5322a' }); });
  den(g, t); });

// 6. trang kinh: cuon kinh mo, dong chu doc, hoa sen hai ben
themDoHoa('trangkinh', (g, t, a, tg) => { daoVao(g, t, 0.04);
  g.drawImage(giu('tk', (g) => { giayCu(g); g.save(); g.globalAlpha = 0.5; g.fillStyle = '#e8d8ae'; g.fillRect(0, 0, 1920, 1080); g.restore();
    kh(g, R(90, 120, 1740, 840, 6), '#f4e8c8', null, 5);
    for (let i = 0; i <= 9; i++) net(g, [[150 + i * 180, 150], [150 + i * 180, 930]], 2.4, '#b89a60', 0.5);
    net(g, [[120, 150], [1800, 150]], 3.4, '#a5322a', 0.7); net(g, [[120, 930], [1800, 930]], 3.4, '#a5322a', 0.7);
    for (const x of [130, 1790]) { for (let i = 0; i < 3; i++) { const y = 300 + i * 240; kh(g, ell(x, y, 26, 18), '#f6d8e0', (g) => { kh(g, ell(x, y, 11, 8), '#f0b8c8', null, 1.6); }, 2.4); } } }), 0, 0);
  const dong = a.dong || ['Sắc tức thị không', 'Không tức thị sắc', 'Tâm vô quải ngại', 'Viễn ly điên đảo mộng tưởng'];
  const k = tg ? tg(a.at, 0.5) : clamp(t / 3, 0, 1);
  dong.forEach((d, i) => { const u = clamp(k * dong.length - i, 0, 1); if (u <= 0) return; { const col = 1560 - i * 330; d.split(' ').forEach((tu, j) => chu(g, tu, col, 300 + j * 86, { co: 40, dam: 700, mau: '#3a2a1c', a: u })); } });
  den(g, t); });

// 7. la bua: bua vang net son, dan len man hinh
themDoHoa('labua', (g, t, a, tg) => { daoVao(g, t, 0.06);
  g.drawImage(giu('lb', (g) => { g.drawImage(matBan('go'), 0, 0); }), 0, 0);
  const k = tg ? tg(a.at, 0.45) : clamp(t / 2.4, 0, 1), u = clamp(k * 2, 0, 1);
  g.save(); g.translate(960, 540); g.rotate((1 - u) * 0.2); g.scale(0.8 + u * 0.2, 0.8 + u * 0.2); g.globalAlpha = u;
  kh(g, R(-200, -420, 400, 840, 8), '#e9c66a', (g) => { g.fillStyle = lg(g, -200, 0, 200, 0, [0, '#d9b45a'], [0.45, '#f6e49a'], [1, '#d9b45a']); g.fillRect(-200, -420, 400, 840); }, 6);
  const net2 = clamp(k * 1.6 - 0.3, 0, 1); g.save(); g.strokeStyle = '#c2402e'; g.lineWidth = 11; g.lineCap = 'round';
  const B = [[[0, -340], [0, 300]], [[-90, -270], [90, -300]], [[-80, -150], [80, -176]], [[-70, -20], [70, -44]], [[-96, 110], [96, 86]], [[-60, 220], [60, 200]]];
  B.forEach((P, i) => { const v = clamp(net2 * B.length - i, 0, 1); if (v <= 0) return; g.globalAlpha = u * v;
    g.beginPath(); g.moveTo(P[0][0], P[0][1]); g.lineTo(lerp(P[0][0], P[1][0], v), lerp(P[0][1], P[1][1], v)); g.stroke(); });
  for (let i = 0; i < 4; i++) { const v = clamp(net2 * 4 - i, 0, 1); if (v <= 0) continue; g.globalAlpha = u * v * 0.9; g.beginPath(); g.arc(0, -210 + i * 150, 44, 0.4, 0.4 + v * 4.6); g.stroke(); }
  g.restore();
  if (a.ten) { g.globalAlpha = u; chu(g, a.ten, 0, 400, { co: 44, dam: 800, mau: '#8a2a20' }); } g.restore();
  den(g, t); });

// ---- ban do chien su: mui ten tien cong / phan cong, dau X cho canh quan bi diet ----
// a: { tam, rong, noi, mui: [{ tu, den, mau: 'dich'|'ta', at, cong, nhan }], x: [{ noi, at }] }
themDoHoa('bandotran', (g, t, a, tg) => {
  DOHOA.bando(g, t, { tam: a.tam, rong: a.rong, noi: a.noi }, tg);
  const [lo, la] = a.tam || [106, 21], w = a.rong || 10, q = 1920 / w, cz = Math.cos(la * Math.PI / 180);
  const C = ([x, y]) => [960 + (x - lo) * q, 500 - (y - la) * q / cz];
  const L = (n) => C(Array.isArray(n) ? n : NOI[n] || [lo, la]);
  const MAU = { dich: ['#8c2f26', '#c2564a'], ta: ['#b8860f', '#e8bc4a'] };
  (a.mui || []).forEach((m, i) => {
    const t0 = tg(m.at, 0.6 + i * 0.5), k = clamp((t - t0) / 0.9, 0, 1); if (k <= 0) return;
    const A = L(m.tu), B = L(m.den), [c1, c2] = MAU[m.mau] || MAU.ta;
    const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, dx = B[0] - A[0], dy = B[1] - A[1];
    const nx = -dy, ny = dx, nl = Math.hypot(nx, ny) || 1, cg = (m.cong ?? 0.18);
    const Q = [mx + nx / nl * nl * cg * 0.5, my + ny / nl * nl * cg * 0.5];          // diem uon
    const P = (u) => [(1 - u) ** 2 * A[0] + 2 * (1 - u) * u * Q[0] + u ** 2 * B[0],
      (1 - u) ** 2 * A[1] + 2 * (1 - u) * u * Q[1] + u ** 2 * B[1]];
    const pts = []; for (let u = 0; u <= k + 1e-6; u += 0.04) pts.push(P(Math.min(u, k)));
    if (pts.length < 2) return;
    net(g, pts, 20, c1, 0.95); net(g, pts, 11, c2, 0.95);                            // than mui ten
    const E = P(k), D = P(Math.max(0, k - 0.06)), an = Math.atan2(E[1] - D[1], E[0] - D[0]);
    g.save(); g.translate(E[0], E[1]); g.rotate(an);                                  // dau mui ten
    kh(g, poly([44, 0], [-20, -32], [-8, 0], [-20, 32]), c1, (q2) => { kh(q2, poly([30, 0], [-12, -19], [-4, 0], [-12, 19]), c2, null, 0); }, 3.4, INK); g.restore();
    if (m.nhan && k > 0.85) { const s = bat((t - t0 - 0.8) / 0.4); const lc = m.lechNhan || [0, 0]; g.save(); g.translate(E[0] + lc[0], E[1] - 54 + lc[1]); g.scale(s, s);
      const wd = rongChu(g, m.nhan, 34) + 36; kh(g, R(-wd / 2, -26, wd, 46, 8), '#f3e6c6', null, 3, INK); chu(g, m.nhan, 0, 6, { co: 34, mau: c1 }); g.restore(); }
  });
  (a.x || []).forEach((o, i) => {                                                     // dau X: canh quan bi danh tan
    const t0 = tg(o.at, 2 + i * 0.5), k = bat((t - t0) / 0.35); if (k <= 0) return;
    const [x, y] = L(o.noi); g.save(); g.translate(x, y); g.scale(k, k);
    net(g, [[-34, -34], [34, 34]], 13, '#8c2f26', 1); net(g, [[34, -34], [-34, 34]], 13, '#8c2f26', 1);
    net(g, [[-34, -34], [34, 34]], 6, '#e06a5a', 1); net(g, [[34, -34], [-34, 34]], 6, '#e06a5a', 1); g.restore();
  });
});
