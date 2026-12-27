// but.js — but ve chung cua pack "kiep": duong cong mem, khoi co vien nau, tron mau, chat lieu.
export const INK = '#2b1a15', TAU = Math.PI * 2;
export const lerp = (a, b, k) => a + (b - a) * k;
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const em = (k) => { k = clamp(k); return k * k * (3 - 2 * k); };
export const tron = (a, b, k) => typeof a === 'number' ? lerp(a, b ?? a, k) : Array.isArray(a) ? a.map((v, i) => tron(v, b?.[i], k)) : k < 0.5 ? a : (b ?? a);
export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// duong cong mem qua cac diem; phan tu thu 3 = 1 la goc nhon. Duong kin luon quay cung chieu (de gop nhieu khoi khong bi thung).
export function curve(pts, closed = true) {
  if (closed) { let s = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; s += a[0] * b[1] - b[0] * a[1]; } if (s < 0) pts = pts.slice().reverse(); }
  const p = new Path2D(), n = pts.length, q = 1 / 6;
  const at = (i) => pts[closed ? (i + n) % n : clamp(i, 0, n - 1)];
  p.moveTo(pts[0][0], pts[0][1]);
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2);
    const c1 = b[2] ? b : [b[0] + (c[0] - a[0]) * q, b[1] + (c[1] - a[1]) * q], c2 = c[2] ? c : [c[0] - (d[0] - b[0]) * q, c[1] - (d[1] - b[1]) * q];
    p.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], c[0], c[1]);
  }
  if (closed) p.closePath();
  return p;
}
export const ell = (x, y, rx, ry = rx, r = 0) => { const p = new Path2D(); p.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), r, 0, TAU); return p; };
export const R = (x, y, w, h, r = 0) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
export const poly = (...a) => { const p = new Path2D(); a.forEach((q, i) => (i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1]))); p.closePath(); return p; };

// to 1 khoi: mau nen, phan ben trong cat theo khoi, roi vien
export const GHI = { mat: null, le: 0 };   // moc doc vi tri mat luc ve (mau.js dat ham vao)
export const NET = { k: 1 };   // he so net: can canh phong to vat thi ha xuong de net khong day qua
export function kh(g, path, fill, inside, lw = 4.2, ink = INK) {
  if (fill) { g.fillStyle = fill; g.fill(path); }
  if (inside) { g.save(); g.clip(path); inside(g); g.restore(); }
  if (lw) { g.strokeStyle = ink; g.lineWidth = lw * NET.k; g.lineJoin = g.lineCap = 'round'; g.stroke(path); }
}
// gop nhieu khoi thanh mot: chi vien o mep ngoai
export function gop(g, ds, fill, inside, lw = 4.2, ink = INK) {
  const P = new Path2D(); ds.forEach((d) => P.addPath(d));
  g.strokeStyle = ink; g.lineWidth = lw * 1.5; g.lineJoin = g.lineCap = 'round'; g.stroke(P);
  g.fillStyle = fill; g.fill(P);
  if (inside) { g.save(); g.clip(P); inside(g); g.restore(); }
}
export function net(g, pts, lw = 2, col = INK, a = 1) { g.save(); g.globalAlpha *= a; g.strokeStyle = col; g.lineWidth = lw * (lw > 5 ? 1 : NET.k); g.lineCap = g.lineJoin = 'round'; g.stroke(curve(pts, false)); g.restore(); }
export const mo = (g, a, f) => { g.save(); g.globalAlpha *= a; f(g); g.restore(); };
export const dat = (g, x, y, s, f, r = 0) => { g.save(); g.translate(x, y); if (r) g.rotate(r); Array.isArray(s) ? g.scale(s[0], s[1]) : g.scale(s, s); f(g); g.restore(); };

const hx = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), nhoMau = new Map();
export function mix(a, b, k) { const q = a + b + k; let v = nhoMau.get(q); if (v) return v; const A = hx(a), B = hx(b); v = '#' + A.map((x, i) => Math.round(clamp(lerp(x, B[i], k), 0, 255)).toString(16).padStart(2, '0')).join(''); if (nhoMau.size > 9000) nhoMau.clear(); nhoMau.set(q, v); return v; }
export const toi = (c, k = 0.28) => mix(c, '#2a1430', k), sang = (c, k = 0.3) => mix(c, '#fff1cf', k);
export const xam = (c, k) => { const [r, h, b] = hx(c), l = Math.round(0.3 * r + 0.59 * h + 0.11 * b).toString(16).padStart(2, '0'); return mix(c, '#' + l + l + l, k); };
export const lg = (g, x0, y0, x1, y1, ...st) => { const G = g.createLinearGradient(x0, y0, x1, y1); st.forEach(([k, c]) => G.addColorStop(k, c)); return G; };
export const rg = (g, x, y, r, ...st) => { const G = g.createRadialGradient(x, y, 0, x, y, r); st.forEach(([k, c]) => G.addColorStop(k, c)); return G; };

// nhip tu dong: chop mat, liec mat (khong trang thai, chi phu thuoc t va seed)
const bam = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export function chopTu(t, seed = 0) { const i = Math.floor(t / 2.6), d = i * 2.6 + 0.3 + bam(i * 3.7 + seed * 11.3) * 1.9, doi = bam(i + seed * 5.1) > 0.82 ? 0.3 : 9; for (const x of [d, d + doi]) { const k = (t - x) / 0.2; if (k > 0 && k < 1) return Math.abs(k * 2 - 1); } return 1; }
export function liecTu(t, seed = 0) { const T = 1.7, i = Math.floor(t / T), v = (j) => (bam(j * 2.3 + seed * 7.7) < 0.45 ? [0, 0] : [(bam(j + seed) - 0.5) * 0.7, (bam(j * 1.9 + seed) - 0.5) * 0.35]), k = em((t - i * T) / 0.12); return [lerp(v(i - 1)[0], v(i)[0], k), lerp(v(i - 1)[1], v(i)[1], k)]; }
// mat dat trong he toa do dang ve (nguoi() dat goc): vat ru dai qua thi un tai day
let DATM = null; export const datDat = (g) => { DATM = g.getTransform(); };
export function matDat(g) { if (!DATM) return 1e4; const m = DATM.inverse().multiply(g.getTransform()); return m.d > 0.6 ? (3 - m.f) / m.d : 1e4; }
