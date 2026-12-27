// chuyendong.js — lop chuyen dong: easing, noi hai tu the, dao dong tu nhien, rung may, vet mo.
// Dung de hoat anh het khung khung: moi doan chuyen deu co vao - ra cham, co do tre, co quan tinh.
import { TAU, INK, curve, ell, R, poly, kh, net, mix, toi, sang, lerp, clamp, rng } from './but.js';
import { themThe, THE, layThe } from './the.js';

// ================= 1. EASING =================
// moi ham nhan k trong [0,1], tra ve [0,1] (tru nay / danhoi co the vuot nhe)
export const E = {
  thang: (k) => k,
  vao: (k) => k * k * k,                                   // bat dau cham
  ra: (k) => 1 - (1 - k) ** 3,                             // ket thuc cham
  vaora: (k) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2),
  muot: (k) => k * k * (3 - 2 * k),                        // smoothstep
  muot2: (k) => k * k * k * (k * (k * 6 - 15) + 10),       // smootherstep, rat em
  nay: (k, q = 1.7) => 1 + (q + 1) * (k - 1) ** 3 + q * (k - 1) ** 2,   // vot qua roi ve
  danhoi: (k, q = 0.35) => (k === 0 || k === 1 ? k : 2 ** (-10 * k) * Math.sin((k * 10 - 0.75) * TAU / 3 / q) + 1),
  bat: (k) => { const n = 7.5625, d = 2.75; if (k < 1 / d) return n * k * k; if (k < 2 / d) return n * (k -= 1.5 / d) * k + 0.75; if (k < 2.5 / d) return n * (k -= 2.25 / d) * k + 0.9375; return n * (k -= 2.625 / d) * k + 0.984375; },
  giat: (k) => 1 - (1 - k) ** 6,                           // bung rat nhanh roi dung
};
// chon ham easing theo ten hoac truyen thang ham
export const dam = (f) => (typeof f === 'function' ? f : E[f] || E.vaora);

// ================= 2. NHIP & DAO DONG =================
// nhip(t, chuky, pha) -> k trong [0,1] chay vong
export const nhip = (t, ck = 1, pha = 0) => ((t / ck + pha) % 1 + 1) % 1;
// nhip di ve (0 -> 1 -> 0) muot
export const nhipDiVe = (t, ck = 1, pha = 0) => { const k = nhip(t, ck, pha); return k < 0.5 ? E.muot(k * 2) : E.muot(2 - k * 2); };
// troi: dao dong sin nhieu tang, khong lap ro
export const troi = (t, bien = 1, toc = 1, pha = 0) => (Math.sin(t * toc + pha) * 0.68 + Math.sin(t * toc * 1.73 + pha * 2.1) * 0.22 + Math.sin(t * toc * 0.41 + pha * 0.7) * 0.1) * bien;
// nhip tho: nguc len xuong, dung cho khom / vai
export const nhipTho = (t, bien = 1, toc = 0.55) => (Math.sin(t * TAU * toc) * 0.5 + 0.5) * bien;
// lac mem: toc, vat ao, tua vai — moi doan tre mot chut so voi doan truoc
export const lacMem = (t, i = 0, bien = 1, toc = 1.4, tre = 0.26) => troi(t - i * tre, bien, toc, i * 0.9);
// qua da: gia tri duoi theo gia tri tren nhung tre lai (quan tinh)
export const quanTinh = (t, f, tre = 0.12) => f(t - tre);
// rung nhanh tat dan (va cham, giat minh)
export const rungTat = (t, t0 = 0, bien = 10, toc = 26, tat = 7) => { const d = t - t0; return d < 0 ? 0 : Math.sin(d * toc) * bien * Math.exp(-d * tat); };

// ================= 3. NOI HAI TU THE =================
const laSo = (v) => typeof v === 'number' && isFinite(v);
// tron sau hai gia tri bat ky trong mo ta tu the
function tron(a, b, k) {
  if (a === undefined) return b; if (b === undefined) return a;
  if (laSo(a) && laSo(b)) return lerp(a, b, k);
  if (Array.isArray(a) && Array.isArray(b)) { const n = Math.max(a.length, b.length), r = []; for (let i = 0; i < n; i++) r.push(tron(a[i], b[i], k)); return r; }
  if (typeof a === 'function' || typeof b === 'function') { const fa = typeof a === 'function' ? a : null, fb = typeof b === 'function' ? b : null;
    return (g, ...rest) => { if (fa && k < 1) { g.save(); g.globalAlpha *= 1 - k; fa(g, ...rest); g.restore(); } if (fb && k > 0) { g.save(); g.globalAlpha *= k; fb(g, ...rest); g.restore(); } }; }
  if (a && b && typeof a === 'object' && typeof b === 'object') { const r = { ...a }; for (const q of new Set([...Object.keys(a), ...Object.keys(b)])) r[q] = tron(a[q], b[q], k); return r; }
  return k < 0.5 ? a : b;
}
export { tron as tronThe };
// noiThe: lay hai tu the (ten hoac object) va tron theo k, co easing
export function noiThe(a, b, k, t = 0, es = 'vaora') { const A = typeof a === 'string' ? layThe(a, t) : a, B = typeof b === 'string' ? layThe(b, t) : b;
  const q = clamp(dam(es)(clamp(k, 0, 1)), -0.3, 1.3); if (A.rig !== B.rig) return q < 0.5 ? A : B; return tron(A, B, q); }
// themTheNoi: dang ky mot tu the tu chay A -> B -> A theo chu ky
export function themTheNoi(ten, a, b, o = {}) { const ck = o.chuky || 3, giu = o.giu ?? 0.28, es = o.es || 'vaora';
  themThe(ten, (t) => { const k = nhip(t, ck, o.pha || 0); let u; const n = (1 - giu * 2) / 2;
    if (k < n) u = k / n; else if (k < n + giu) u = 1; else if (k < n * 2 + giu) u = 1 - (k - n - giu) / n; else u = 0;
    return noiThe(a, b, u, t, es); }); }
// chuoiThe: chay qua nhieu tu the theo thu tu, moi doan mot khoang thoi gian
export function chuoiThe(ds, t, es = 'vaora') { const T = ds.reduce((s, x) => s + (x[1] || 1), 0), u = ((t % T) + T) % T; let acc = 0;
  for (let i = 0; i < ds.length; i++) { const d = ds[i][1] || 1; if (u < acc + d) { const k = (u - acc) / d, nx = ds[(i + 1) % ds.length][0], giu = ds[i][2] ?? 0.55;
      return k < giu ? (typeof ds[i][0] === 'string' ? layThe(ds[i][0], t) : ds[i][0]) : noiThe(ds[i][0], nx, (k - giu) / (1 - giu), t, es); } acc += d; }
  return layThe(ds[0][0], t); }

// ================= 4. MAY QUAY =================
// troiMay: tra ve {x,y,f} de cong them vao goc may — may troi rat cham, khong lap ro
export function troiMay(t, o = {}) { return { x: troi(t, o.bx ?? 16, o.toc ?? 0.12, 0), y: troi(t, o.by ?? 7, (o.toc ?? 0.12) * 0.8, 2.1), f: troi(t, o.bf ?? 10, (o.toc ?? 0.12) * 0.6, 4.2) }; }
// rungKhung: rung may khi va cham — boc quanh phan ve khung hinh
export function rungKhung(g, t, o = {}) { const b = rungTat(t, o.t0 ?? 0, o.bien ?? 14, o.toc ?? 26, o.tat ?? 7);
  g.translate(b * (o.ngang ?? 1), b * 0.6 * (o.doc ?? 1)); if (o.xoay) g.rotate(b * 0.0016 * o.xoay); return b; }
// daMay (camera push): he so phong to nhe theo thoi gian, dung quanh phan ve
export function daMay(g, t, o = {}) { const k = dam(o.es || 'muot2')(clamp((t - (o.t0 || 0)) / (o.dai || 4), 0, 1)), s = lerp(o.tu ?? 1, o.den ?? 1.08, k);
  g.translate((o.cx ?? 960), (o.cy ?? 540)); g.scale(s, s); g.translate(-(o.cx ?? 960), -(o.cy ?? 540)); return s; }

// ================= 5. VET MO CHUYEN DONG =================
// veMo: ve lai n ban sao lech dan theo huong chuyen dong -> cam giac nhanh
export function veMo(g, ve, o = {}) { const n = o.n || 4, dx = o.dx ?? -26, dy = o.dy ?? 0, dr = o.dr ?? 0;
  for (let i = n; i >= 1; i--) { const k = i / n; g.save(); g.globalAlpha *= (o.a ?? 0.26) * (1 - k * 0.7); if (o.mo !== 0) g.filter = `blur(${(1 + k * 4).toFixed(1)}px)`;
    g.translate(dx * k, dy * k); if (dr) g.rotate(dr * k); ve(g, k); g.restore(); }
  g.save(); ve(g, 0); g.restore(); }
// vetCong: vet mo theo cung tron (dung cho vung gay, vung kiem)
export function vetCong(g, ve, o = {}) { const n = o.n || 5, cx = o.cx ?? 0, cy = o.cy ?? 0, da = o.da ?? -0.5;
  for (let i = n; i >= 1; i--) { const k = i / n; g.save(); g.globalAlpha *= (o.a ?? 0.24) * (1 - k * 0.72); if (o.mo !== 0) g.filter = `blur(${(1 + k * 3.4).toFixed(1)}px)`;
    g.translate(cx, cy); g.rotate(da * k); g.translate(-cx, -cy); ve(g, k); g.restore(); }
  g.save(); ve(g, 0); g.restore(); }

// ================= 6. TIEN ICH CHO CANH =================
// hienDan / anDan: he so mo dan cua mot vat theo moc thoi gian
export const hienDan = (t, t0 = 0, dai = 0.6, es = 'ra') => dam(es)(clamp((t - t0) / dai, 0, 1));
export const anDan = (t, t0 = 0, dai = 0.6, es = 'vao') => 1 - dam(es)(clamp((t - t0) / dai, 0, 1));
// giuDoan: 1 trong khoang [t0, t1] voi hai dau vao ra mem
export const giuDoan = (t, t0, t1, mem = 0.5) => clamp(Math.min((t - t0) / mem, (t1 - t) / mem), 0, 1);
// lacVat: xoay nhe mot vat theo gio (cho co, den long, rem)
export const lacVat = (t, i = 0, bien = 0.08, toc = 1.1) => lacMem(t, i, bien, toc);
// buocChan: nhip buoc di 0..1 dung cho tu the di, co the doi toc do muot
export const buocChan = (t, toc = 1, pha = 0) => nhip(t * toc, 1, pha);

// ================= 7. TU THE MAU DUNG LOP NAY =================
themTheNoi('rutkiemmuot', 'dung', 'xuatkiem', { chuky: 3.2, giu: 0.3, es: 'nay' });
themTheNoi('chaplaymuot', 'dung', 'lay', { chuky: 4, giu: 0.34, es: 'vaora' });
themTheNoi('vungchuongmuot', 'dung', 'phongchuong', { chuky: 2.4, giu: 0.22, es: 'giat' });
themTheNoi('nguoclenmuot', 'dung', 'nhinxa', { chuky: 5, giu: 0.4, es: 'muot2' });
themThe('thodeu', (t) => ({ rig: 'F', the: 'dung', khom: 0.02 + nhipTho(t, 0.025), tayT: [-30, 40 + nhipTho(t, 3)], tayP: [30, 40 + nhipTho(t, 3)], banT: 'buong', banP: 'buong', dauY: nhipTho(t, 1.2) - 0.6 }));
