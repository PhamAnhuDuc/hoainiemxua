// may.js — san khau 2,5D cua pack kiep: boi canh khai bao MOT lan bang toa do that (x ngang, y cao, z sau; don vi = don vi nguoi, nguoi lon cao 300),
// may quay dat o dau thi chieu lai tu do. Van la hinh 2D: mat phang + tam dung. Canvas 1920x1080.
//   themCanh('ten', { nhan, nhom, ngoai: 1, phong: { w, d, h, tuong: { sau, phai, truoc, trai }, san, tran }, vat: [{ x, z, y, ve(g, M), dong(g, t, M), lat }], den: [...], goc: { toan: { x, z, y, f, hor, huong }, ... }, dung: { ten: [x, z] } })
//   veCanh(g, 'ten', { goc, gio, tiet, mua, cu, t, dx, zoom, nguoi: [{ x, z, ve(g), chieu: 1 }] })
import { TAU, INK, clamp, lerp, rng, rg, lg, mix, NET, curve } from './but.js';
import { W, H, vaiVe, chieu, quang, nhip, toiVien, hatGiay } from './anhsang.js';
import { troi, mua as veMua, tuyet as veTuyet, suong as veSuong } from './troi.js';
import { veDienAnh } from './dienanh.js';

export const HOANG = {};   // trang thai cu / bo hoang, khai bao o hoang.js
// nguoi bo di thi do tuoi, lua, den, vat nuoi khong con
const TUOI = new Set('ro quangganh mamcom trau bo ngua cho meo ga gacon vit lon voi caynen lutram huong longcung longvang longchim dendau dengan duoc lua tanvai khoi phuon aotreo khaytra'.split(' '));
export const CANH = {}; export const DS_CANH = () => Object.keys(CANH);
export const themCanh = (ten, o) => { CANH[ten] = { ten, ...o }; };
// boi canh dang ve: moi ham ve do vat, nha, cay doc M de biet gio, mua, thoi tiet, cu hay moi
export const M = { gio: 'sang', tiet: 'quang', mua: 'ha', cu: 0, ngoai: 0, huong: 0 };

// anh sang nen theo gio: nen = mau nhan len ca khung, xa = mau khong khi cho vat o xa
export const GIO = {
  sang: { nen: '#fff0da', trong: '#d9b89c', xa: '#e9d3b8', vien: '#fff0c4', am: '#ffd08a', toi: '#3a2450', dam: '2c', den: 0.25, phia: -1 },
  trua: { nen: '#ffffff', trong: '#e6cbb0', xa: '#cfdde0', vien: '#fff8e0', am: '#fff0c8', toi: '#33304e', dam: '1c', den: 0.12, phia: -1 },
  chieu: { nen: '#ffd2a0', trong: '#c08c76', xa: '#eeb088', vien: '#ffd79a', am: '#ff9f55', toi: '#35184a', dam: '58', den: 0.6, phia: 1 },
  dem: { nen: '#6076b2', trong: '#574f7c', xa: '#31456e', vien: '#c4d8ff', am: '#8fb0f0', toi: '#141430', dam: '8c', den: 1, phia: 1 },
};
const TIET = { quang: null, mua: { nen: '#a9b7c6', k: 0.5 }, suong: { nen: '#dfe4e4', k: 0.35 }, tuyet: { nen: '#dbe6f2', k: 0.35 }, bao: { nen: '#7f8fa4', k: 0.65 } };
// bon mua (chi mien co bon mua): troi nga mau, anh sang chung, san, la rung
const KHONG4 = new Set('venrach chonoi caosu thuyenbao daoxa bennile ghat sanbengal langchai'.split(' '));
const SAC = { xuan: { troi: ['#dfe6e2', 0.4], nen: ['#e4efe2', 0.3], san: ['#7fa850', 0.16], roi: 9 }, thu: { troi: ['#f4dcae', 0.3], nen: ['#ffd392', 0.3], san: ['#b8742c', 0.2], roi: 14 }, dong: { troi: ['#aeb8c4', 0.74], nen: ['#a9b5c6', 0.6], san: ['#858b92', 0.34], roi: 4 } };
const LARUNG = { xuan: ['#f4b6c4', '#fbdde2'], thu: ['#d98a3a', '#c8602c', '#e0b04a'], dong: ['#8a6a4c', '#a88860'] };
const laDat = (q, p) => { const r = rng(41), C = LARUNG[M.mua], n = { xuan: 70, thu: 210, dong: 60 }[M.mua]; for (let i = 0; i < n; i++) { const [x, y, s] = p((r() - 0.5) * 2600, -200 + r() * r() * 2600), k = (4 + r() * 4) * (M.mua === 'xuan' ? 0.7 : 1) * (s || 1); q.save(); q.translate(x, y); q.rotate((r() - 0.5) * 1.2); q.fillStyle = C[i % C.length]; q.beginPath(); q.ellipse(0, 0, k * 1.5, k * 0.55, 0, 0, 7); q.fill(); if (k > 4) { q.strokeStyle = '#2b1a15'; q.globalAlpha = 0.5; q.lineWidth = 1; q.stroke(); } q.restore(); } };
const nenGio = (ngoai) => { const G = GIO[M.gio], a = ngoai ? G.nen : G.trong, w = TIET[M.tiet]; return w ? mix(a, ngoai ? mix(a, w.nen, 0.75) : mix(a, '#3a3f5c', 0.4), w.k) : ngoai && M.sac ? mix(a, M.gio === 'dem' ? mix(a, M.sac.nen[0], 0.2) : M.sac.nen[0], M.sac.nen[1]) : a; };

// ---- may quay: huong 0..3 = nhin ve tuong sau, phai, truoc, trai
export function quayPhong(P, h) { const { w, d } = P; return [(x, z) => [x, z], (x, z) => [-z + d / 2, x + w / 2], (x, z) => [-x, d - z], (x, z) => [z - d / 2, w / 2 - x]][h]; }
function mayQuay(C, G, o) {
  const h = G.huong || 0, P = C.phong, f = (G.f || 1100) * (o.zoom || 1), cx = (G.cx ?? W / 2) + (o.px || 0), hor = (G.hor ?? 470) + (o.py || 0), X = (G.x || 0) + (o.dx || 0), Y = G.y || 250, Z = G.z ?? -900, xo = P ? quayPhong(P, h) : (x, z) => [x, z];
  const tl = (z) => f / Math.max(30, z - Z);
  return { h, f, cx, hor, X, Y, Z, tl, xo, sau: P ? (h % 2 ? P.w : P.d) : 0, ch: (x, y, z) => { const s = tl(z); return [cx + (x - X) * s, hor + (Y - y) * s, s]; } };
}

// ---- kho anh da ve: tu cat sat mep de nhe bo nho
const kho = new Map(); let tong = 0; const TRAN = 260e6; let nhapC, nhapG;
export const xoaKho = () => { kho.clear(); tong = 0; };
function luu(k, w, h, f) {
  let v = kho.get(k); if (v) { kho.delete(k); kho.set(k, v); return v; }
  const c = vaiVe(w, h); f(c.getContext('2d')); v = { c, n: c.width * c.height * 4 }; kho.set(k, v); tong += v.n;
  for (const [q, u] of kho) { if (tong < TRAN || q === k) break; kho.delete(q); tong -= u.n; } return v;
}
const LE = 420;   // le quanh khung de lia may khong ho
function luuCat(k, ve) {
  let v = kho.get(k); if (v) { kho.delete(k); kho.set(k, v); return v; }
  const w = W + LE * 2, h = H + LE; if (!nhapC) { nhapC = vaiVe(w, h); nhapG = nhapC.getContext('2d', { willReadFrequently: true }); }
  const g = nhapG; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.filter = 'none'; g.clearRect(0, 0, w, h); g.setTransform(1, 0, 0, 1, LE, LE / 2); ve(g); g.setTransform(1, 0, 0, 1, 0, 0);
  const D = new Uint32Array(g.getImageData(0, 0, w, h).data.buffer); let a = w, b = h, c = -1, d = -1;
  for (let y = 0; y < h; y += 3) for (let x = 0, i = y * w; x < w; x += 3) if (D[i + x] >>> 24) { if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > d) d = y; }
  if (c < 0) v = { n: 0 }; else { a = Math.max(0, a - 4); b = Math.max(0, b - 4); c = Math.min(w, c + 5); d = Math.min(h, d + 5); const q = vaiVe(c - a, d - b); q.getContext('2d').drawImage(nhapC, a, b, c - a, d - b, 0, 0, c - a, d - b); v = { c: q, x: a - LE, y: b - LE / 2, n: q.width * q.height * 4 }; }
  kho.set(k, v); tong += v.n; for (const [q, u] of kho) { if (tong < TRAN || q === k) break; kho.delete(q); tong -= u.n; } return v;
}
// dan mot tam phang (anh c, rong cw cao ch theo don vi that) len tuong ben: cat doc thanh dai
function danTuong(g, c, m, x, z0, z1, cao, dao) {
  const n = 900, P = (z) => m.ch(x, 0, z), a = Math.max(z0, m.Z + 60); if (z1 <= a) return; const pa = P(a), pb = P(z1);
  if (Math.abs(pa[0] - pb[0]) < 0.6) return; const kz = (px) => (m.f * (x - m.X)) / (px - m.cx) + m.Z;   // cot man hinh → z
  const l = Math.max(-2, Math.min(pa[0], pb[0])), r = Math.min(W + 2, Math.max(pa[0], pb[0])); if (r <= l) return; const b = Math.max(1, (r - l) / n);
  for (let px = l; px < r; px += b) { const q = Math.min(px + b, r), z = kz(px), zz = kz(q), s = m.tl((z + zz) / 2), u = (v) => clamp((dao ? z1 - v : v - z0) / (z1 - z0)) * c.width, ua = Math.min(u(z), u(zz)), ub = Math.max(u(z), u(zz)); g.drawImage(c, ua, 0, Math.max(0.5, ub - ua), c.height, px - 0.4, m.hor + (m.Y - cao) * s, q - px + 0.8, cao * s); }
}

// ---- den (nguon sang that): { x, y, z, r, mau, loai: 'lua'|'dau'|'cua'|'trang'|'long', khi: ['dem'], m: do manh }
const MAUDEN = { lua: '#ff9a48', dau: '#ffb765', long: '#ff8a50', nen: '#ffc478', cua: '#ffe2b0', trang: '#a9c4ff', dien: '#ffe0a0', than: '#ff6a30' };
function dsDen(C, m, t, them = []) {
  let L = (typeof C.den === 'function' ? C.den(M) : C.den) || []; if (M.cu) L = [...L.filter((q) => q.loai === 'cua' || q.loai === 'trang'), ...(HOANG._den?.(C, C.ten) || [])];
  return [...L, ...them].filter((d) => !d.khi || d.khi.includes(M.gio)).map((d, i) => { const [x, z] = m.xo(d.x, d.z), [px, py, s] = m.ch(x, d.y ?? 120, z), cua = d.loai === 'cua'; return { ...d, t, px, py, s, wz: z, wx: x, pr: (d.r || 420) * s, mau: cua && M.gio === 'dem' ? MAUDEN.trang : cua && M.gio === 'chieu' ? '#ffb070' : d.mau || MAUDEN[d.loai || 'lua'], n: cua || d.loai === 'trang' || d.loai === 'dien' ? 1 : nhip(t + i * 3.7, d.loai === 'lua' ? 1 : 0.5), m: (d.m ?? 1) * (cua && M.gio === 'dem' ? 0.5 : 1) }; }).filter((d) => d.s > 0 && d.px > -d.pr && d.px < W + d.pr);
}
let LM, lm; const LMK = 4;
function phuSang(g, L, C) {
  if (!LM) { LM = vaiVe(W / LMK, H / LMK); lm = LM.getContext('2d'); } lm.setTransform(1, 0, 0, 1, 0, 0); lm.globalCompositeOperation = 'source-over'; lm.globalAlpha = 1; lm.fillStyle = C.nenSang?.[M.gio] || nenGio(C.ngoai); lm.fillRect(0, 0, W, H); lm.setTransform(1 / LMK, 0, 0, 1 / LMK, 0, 0); lm.globalCompositeOperation = 'lighter';
  const k = M.gio === 'dem' ? 1 : M.gio === 'chieu' ? 0.6 : 0.42; for (const d of L) { lm.globalAlpha = clamp(k * d.n * d.m); lm.fillStyle = rg(lm, d.px, d.py, d.pr * 1.5, [0, d.mau], [0.3, d.mau + 'b0'], [0.65, d.mau + '45'], [1, d.mau + '00']); lm.fillRect(d.px - d.pr * 1.5, d.py - d.pr * 1.5, d.pr * 3, d.pr * 3); }
  g.save(); g.globalCompositeOperation = 'multiply'; g.imageSmoothingQuality = 'high'; g.drawImage(LM, 0, 0, W, H); g.restore();
}
// luong nang qua cua: ve theo chieu sau, nguoi dung gan hon thi che luong nang
function veTia(g, d) { const [ax, bx, dy] = d.tia, r = (d.rong || 90) * d.s, k = M.gio === 'dem' ? 0.1 : M.gio === 'chieu' ? 0.42 : 0.36, x2 = d.px + ax * d.s, y2 = d.py + dy * d.s, r2 = (bx || d.rong || 90) * d.s; g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = lg(g, d.px, d.py - r * 1.1, x2, y2, [0, d.mau + '00'], [0.22, d.mau + 'cc'], [1, d.mau + '11']); for (const u of [1, 0.9, 0.8, 0.7, 0.6]) { g.globalAlpha = k * 0.3; g.beginPath(); g.moveTo(d.px - r * u, d.py - r * 1.1); g.lineTo(d.px + r * u, d.py - r * 1.1); g.lineTo(x2 + r2 * u, y2); g.lineTo(x2 - r2 * u, y2); g.closePath(); g.fill(); } const q = rng(41); g.fillStyle = '#fff2cc'; for (let i = 0; i < 26; i++) { const u = (q() + d.t * (0.012 + q() * 0.02)) % 1, e = q() * 2 - 1; g.globalAlpha = k * 2.4 * Math.sin(u * Math.PI); g.beginPath(); g.arc(lerp(d.px, x2, u) + e * lerp(r, r2, u) + Math.sin(d.t * 0.7 + i) * 9, lerp(d.py - r, y2, u) + Math.cos(d.t * 0.5 + i * 2) * 8, 1.4 + q() * 1.8, 0, TAU); g.fill(); } g.restore(); }
// anh sang rieng cho nhan vat: chon den gan nhat, khong co thi lay mat troi / trang
export function denNguoi(L, px, py, s, C) {
  const G = GIO[M.gio]; let b = null, bv = 0; for (const d of L) { const v = d.m * clamp(1.5 - Math.hypot(d.px - px, d.py - py) / (d.pr * 1.5)) * (M.gio === 'dem' || !C.ngoai ? 1 : 0.25); if (v > bv) { bv = v; b = d; } }
  const net = clamp(5 * s, 3, 22);
  if (b && bv > 0.18) { const q = Math.sign(b.px - px) || 1; return { den: [b.px, b.py], r: Math.max(b.pr * 1.7, 500), toi: G.toi, dam: G.dam, am: b.mau, vien: mix(b.mau, '#fff6dc', 0.55), net, huong: [q * clamp(4.4 * s, 4, 16), 1], a: clamp(b.n * (0.45 + bv * 0.6)) * (b.loai === 'cua' && M.gio !== 'dem' ? 0.5 : 1) }; }
  const q = G.phia * (C.phiaNang || 1); return { den: [W / 2 + q * 1500, 100], r: 3300, toi: G.toi, dam: G.dam, am: G.am, vien: G.vien, net: net * 0.8, huong: [q * clamp(3.6 * s, 3, 14), -1], a: C.ngoai ? (M.gio === 'dem' ? 0.6 : 0.9) : 0.45, kAm: M.gio === 'dem' ? 0.34 : M.gio === 'chieu' ? 0.24 : 0.13 };
}

// K cho vat co khoi: K.q(u, v, dz) = diem cach tam (u ngang, v cao, dz sau) → toa do ve tai cho; K.le = 1 khi dang nhin ngang phong (doi cho rong va sau)
function mocHop(m, x, y, z) { const s = m.tl(z); return { m, le: m.h % 2, h: m.h, q: (u, v, dz) => { const t = m.tl(z + dz); return [((x + u - m.X) * t - (x - m.X) * s) / s, ((m.Y - y - v) * t - (m.Y - y) * s) / s]; } }; }
const khoaM = () => [M.gio, M.tiet, M.mua, M.cu].join();
export function veCanh(g, ten, o = {}) {
  const C = CANH[ten]; if (!C) throw new Error('kiep: khong co boi canh "' + ten + '"'); const t = o.t || 0, gten = o.goc || 'toan', G = C.goc[gten]; if (!G) throw new Error(`kiep: canh "${ten}" khong co goc "${gten}"`);
  Object.assign(M, { gio: o.gio || G.gio || C.gio || 'sang', tiet: o.tiet || C.tiet || 'quang', mua: o.mua || C.mua || 'ha', cu: o.cu ? 1 : 0, ngoai: C.ngoai ? 1 : 0, huong: G.huong || 0 }); M.sac = C.ngoai && !M.cu && !KHONG4.has(ten) ? SAC[M.mua] || null : null;
  const m = mayQuay(C, G, o), m0 = mayQuay(C, G, {}), key = [ten, gten, khoaM()].join('|'), P = C.phong, L = dsDen(C, m, t, (o.nguoi || []).filter((n) => n.den).map((n) => ({ ...n.den, x: n.x + n.den.dx, z: n.z + 14 }))), z0 = o.zoom || 1; g.save();
  // 1. troi + nui xa (ngoai troi)
  if (C.ngoai || C.troi) { const v = luu(key + '|troi', W * 1.1, H * 1.1, (q) => { q.scale(1.1, 1.1); troi(q, M, { hor: G.hor ?? 470, seed: C.hat || 3, ...C.troi }); }); const k = 1.06 * (1 + (z0 - 1) * 0.35), sx = -(o.dx || 0) * 0.02 - W * (k - 1) / 2; g.drawImage(v.c, sx, m.hor - m0.hor * k, W * k, H * k); C.dongXa?.(g, t, m, M); }
  // 2. vo phong: tran, san (lia may = xo lech tuyen tinh theo y), tuong sau, tuong ben
  const { w = 0, d = 0, h = 500 } = P || {}, le = m.h % 2, rw = le ? d : w, rd = le ? w : d, dx = o.dx || 0;
  const matNgang = (loai, y) => { const f = loai === 'san' ? (P?.san || C.san) : P?.tran; if (!f) return; const v = luuCat(key + '|' + loai, (q) => { q.save(); const zb = P ? rd : (C.xaSan || 9000), sb = m0.tl(zb), yb = m0.hor + (m0.Y - y) * sb; q.beginPath(); loai === 'san' ? q.rect(-LE, yb - 1, W + LE * 2, H) : q.rect(-LE, -LE, W + LE * 2, yb + LE + 1); q.clip(); const p = (x, z, yy = y) => { const [a, b] = m0.xo(x, z); return m0.ch(a, yy, Math.max(b, m0.Z + 40)); }; f(q, { m: m0, y, zb, w: rw, M, yb, p }); if (loai === 'san') { C.trenSan?.(q, { m: m0, p, M, goc: gten }); if (M.sac && M.tiet !== 'tuyet') { q.save(); q.globalCompositeOperation = 'source-atop'; q.globalAlpha = M.sac.san[1]; q.fillStyle = M.sac.san[0]; q.fillRect(-LE, -LE, W + LE * 2, H + LE * 2); q.restore(); if (!C.dongNuoc) laDat(q, p); } } q.restore(); }); if (!v.c) return; g.save(); g.translate(m.cx, m.hor); g.scale(z0, z0); g.transform(1, 0, -dx / (m0.Y - y), 1, 0, 0); g.translate(-m0.cx, -m0.hor); g.drawImage(v.c, v.x, v.y); g.restore(); };
  if (P?.tran) matNgang('tran', h); matNgang('san', 0); if (C.dongNuoc) { g.save(); if (C.bo) { const B = C.bo.map(([x, z]) => m.ch(x, 0, Math.max(z, m.Z + 45))), n = B.length - 1, X = (v) => clamp(v, -3000, 5000), D = curve([[X(B[0][0]), B[0][1], 1], ...B.slice(1, -1).map((a) => [a[0], a[1]]), [X(B[n][0]), B[n][1], 1], [X(B[n][0]), 2600, 1], [-3000, 2600, 1]]); D.rect(-3000, -3000, 8000, 5600); g.clip(D, 'evenodd'); } C.dongNuoc(g, t, m, M); g.restore(); }
  if (P) {
    const T = [P.tuong.sau, P.tuong.phai, P.tuong.truoc, P.tuong.trai], lay = (i) => T[(m.h + i) % 4], dai = [w, d, w, d][m.h], daiB = [d, w, d, w][m.h];
    const tam = (i, l, q) => { const f = lay(i); if (!f) return null; return luu(key + '|t' + i, l * q, h * q, (a) => { a.scale(q, q); a.translate(l / 2, h); f(a, l, h, M); }); };
    const [xl, yb, s] = m.ch(-rw / 2, 0, rd), sau = tam(0, dai, clamp(m0.tl(rd) * 1.1, 0.6, 2.4)); if (sau) g.drawImage(sau.c, xl, yb - h * s, rw * s, h * s);
    // tuong phai: nhin tu trong ra, dau tuong gan goc xa la ben trai cua tuong
    const ph = tam(1, daiB, 1.5), tr = tam(3, daiB, 1.5); for (let k = Math.min(0, Math.floor((m.Z + 60) / rd)); k <= 0; k++) { if (tr) danTuong(g, tr.c, m, -rw / 2, k * rd, (k + 1) * rd, h, 0); if (ph) danTuong(g, ph.c, m, rw / 2, k * rd, (k + 1) * rd, h, 1); }
    if (!P.pho) {    g.save(); g.globalCompositeOperation = 'multiply'; const [xr] = m.ch(rw / 2, 0, rd), yt = yb - h * s;   // toi goc phong
    for (const [x, q] of [[xl, -1], [xr, 1]]) { g.fillStyle = lg(g, x, 0, x + q * 150 * s, 0, [0, '#4a3448'], [1, '#ffffff']); g.fillRect(Math.min(x, x + q * 150 * s), yt, 150 * s, yb - yt); g.fillStyle = lg(g, x, 0, x - q * 90 * s, 0, [0, '#6a5064'], [1, '#ffffff']); g.fillRect(Math.min(x, x - q * 90 * s), yt, 90 * s, yb - yt); }
    const daiB2 = (y0, dy) => { const y1 = y0 + dy, e = (x) => m.cx + (x - m.cx) * (y1 - m.hor) / (y0 - m.hor || 1); g.beginPath(); g.moveTo(xl, y0); g.lineTo(xr, y0); g.lineTo(e(xr), y1); g.lineTo(e(xl), y1); g.closePath(); g.fill(); };
    g.fillStyle = lg(g, 0, yb, 0, yb + 70 * s, [0, '#5a4054'], [1, '#ffffff']); daiB2(yb, 70 * s); g.fillStyle = lg(g, 0, yt, 0, yt + 80 * s, [0, '#5a4054'], [1, '#ffffff']); g.fillRect(xl, yt, xr - xl, 80 * s); g.restore(); }
    P.dong?.(g, t, m, M);
  }
  // 3. do vat + nguoi, xa ve truoc
  const HG = M.cu ? HOANG[ten] : null; if (M.cu) HOANG._nen?.(g, t, m, C, ten); const V = [...(typeof C.vat === 'function' ? C.vat(M) : C.vat), ...(G.them || [])].filter((q) => !M.cu || !(TUOI.has(q.ten) || HG?.bo?.includes(q.ten))).concat(HG?.them?.(M) || []), ds = [];
  V.forEach((v, i) => { if (v.khi && !v.khi(M, gten)) return; if (G.bo?.includes(v.ten) || o.giau?.includes(v.ten)) return; if (M.cu && (v.ten === 'codai' || v.ten === 'xagay') && (gten === 'can' || m.xo(v.x, v.z)[1] - m.Z < 520)) return; const [x, z] = v.canh ? [v.x, v.z] : m.xo(v.x, v.z); if ((z - m.Z < 70 || (G.tu != null && z < G.tu && !G.them?.includes(v))) && !v.phang) return; ds.push({ v, i, x, z, y: v.y || 0 }); });
  (o.nguoi || []).forEach((n) => { const [x, z] = m.xo(n.x, n.z); ds.push({ n, x, z: z - 0.01, y: n.y || 0 }); });
  for (const q of L) if (q.loai !== 'cua' && q.m > 0) ds.push({ den: q, z: q.wz - 6 }); if (M.tiet === 'quang') for (const q of L) if (q.tia) ds.push({ tia: q, z: Math.max(q.wz * 0.8, 60) }); ds.sort((a, b) => b.z - a.z);
  for (const { v, n, i, x, z, y, den, tia } of ds) {
    if (tia) { veTia(g, tia); continue; }
    if (den) { const lon = den.loai === 'lua' || den.loai === 'than'; quang(g, den.px, den.py, den.pr * (lon ? 0.5 : 0.34), den.mau, (M.gio === 'dem' ? 0.62 : M.gio === 'chieu' ? 0.4 : 0.2) * den.n * den.m); continue; }
    const [px, py, s] = m.ch(x, y, z); if (s <= 0) continue; const K = mocHop(m0, x, y, z);
    if (n) { const nh = (q) => { q.save(); q.translate(px, py); q.scale(s * (n.s || 1), s * (n.s || 1)); n.ve(q); q.restore(); }; if (n.bong !== 0) { g.save(); g.globalAlpha = 0.42; g.translate(px, py + 2 * s); g.scale((n.bong || 92) * s, 15 * s); g.fillStyle = rg(g, 0, 0, 1, [0, '#12060a'], [0.6, '#12060acc'], [1, '#12060a00']); g.fillRect(-1, -1, 2, 2); g.restore(); if (C.ngoai && M.gio !== 'dem' && M.tiet === 'quang' && !(M.sac && M.mua === 'dong')) bongNang(g, px, py, s, GIO[M.gio].phia * (C.phiaNang || 1)); } const S1 = s * (n.s || 1), rg1 = n.hop || [-330, -430, 330, 90]; if (n.chieu === 0) nh(g); else chieu(g, nh, { ...denNguoi(L, px, py - 160 * s, s, C), hop: [px + rg1[0] * S1 - 30, py + rg1[1] * S1 - 30, px + rg1[2] * S1 + 30, py + rg1[3] * S1 + 30] }); continue; }
    if (v.ve) {   // hinh tinh: ve 1 lan o ti le cua goc may goc, lia may chi doi cho
      const [ax, ay, as] = m0.ch(x, y, z), q = luuCat(key + '|v' + i + (v.k || ''), (a) => { a.save(); a.translate(ax, ay); a.scale(as * (v.lat ? -1 : 1), as); if (v.mo || z - m0.Z < (G.net || 0)) a.filter = `blur(${v.mo || 5}px)`; if (v.bong !== 0 && !v.phang) { a.save(); a.globalAlpha = 0.38; a.scale(v.bong || 60, (v.bong || 60) * 0.16); a.fillStyle = rg(a, 0, 0, 1, [0, '#12060a'], [0.6, '#12060acc'], [1, '#12060a00']); a.fillRect(-1, -1, 2, 2); a.restore(); } const n0 = NET.k; NET.k = clamp(1.5 / Math.sqrt(as * 1.5), 0.62, 1.7); if (a.filter !== 'none') { const tmp = vaiVe(W + LE * 2, H + LE), tg = tmp.getContext('2d'); tg.setTransform(a.getTransform()); v.ve(tg, M, K); a.setTransform(1, 0, 0, 1, 0, 0); a.drawImage(tmp, 0, 0); } else v.ve(a, M, K); NET.k = n0; a.restore();
        const xa = C.ngoai ? clamp((z - (C.gan ?? 700)) / (C.xaMu || 5200)) * (M.tiet === 'suong' ? 1.7 : M.tiet === 'mua' ? 1.2 : 0.8) : 0; if (xa > 0.02) { a.save(); a.setTransform(1, 0, 0, 1, 0, 0); a.globalCompositeOperation = 'source-atop'; a.globalAlpha = clamp(xa, 0, 0.88); a.fillStyle = M.tiet === 'quang' ? GIO[M.gio].xa : mix(GIO[M.gio].xa, '#b8c2c8', 0.7); a.fillRect(0, 0, W + LE * 2, H + LE); a.restore(); } });
      if (q.c) { const k = s / as, l = v.lay ? v.lay * (M.tiet === 'bao' ? 4 : M.tiet === 'mua' ? 1.7 : 1) * (Math.sin(t * 0.9 + i * 1.7) * 0.7 + Math.sin(t * 2.3 + i) * 0.3) * 0.012 + (M.tiet === 'bao' ? v.lay * 0.05 : 0) : 0; if (l) { g.save(); g.transform(1, 0, v.treo ? l : -l, 1, 0, 0); g.translate(v.treo ? -py * l : py * l, 0); } g.drawImage(q.c, px + (q.x - ax) * k, py + (q.y - ay) * k, q.c.width * k, q.c.height * k); if (l) g.restore(); } }
    if (v.dong) { g.save(); g.translate(px, py); g.scale(s * (v.lat ? -1 : 1), s); v.dong(g, t, M, K); g.restore(); }
  }
  C.dong?.(g, t, m, M); if (M.sac && M.tiet === 'quang') HOANG._roi?.(g, t, { n: M.sac.roi, mau: LARUNG[M.mua][0] });
  // 4. thoi tiet (ngoai troi) + anh sang chung cho ca phong lan nguoi
  if (C.ngoai) { if (M.tiet === 'mua' || M.tiet === 'bao') veMua(g, t, m.hor, M.tiet === 'bao' ? 1.8 : 1); if (M.tiet === 'tuyet') veTuyet(g, t); if (M.tiet === 'suong') veSuong(g, t, m.hor, M.gio === 'dem' ? 0.42 : 1); }
  if (M.cu) HOANG._sau?.(g, t, m, C, ten); phuSang(g, L, C); C.sauSang?.(g, t, m, M); veDienAnh(g, t, m, M, C, L);
  if (o.vien !== 0) toiVien(g, M.gio === 'dem' ? '#080818' : M.gio === 'chieu' ? '#2a1024' : '#2a1230', M.gio === 'dem' ? 0.62 : C.ngoai ? 0.3 : 0.5);
  g.restore(); return { m, den: L };
}
function bongNang(g, x, y, s, q) { g.save(); g.globalAlpha = M.gio === 'chieu' ? 0.3 : M.gio === 'trua' ? 0.16 : 0.25; const L = M.gio === 'trua' ? 90 : 230; g.fillStyle = '#3a2038'; g.beginPath(); g.moveTo(x - 34 * s, y); g.lineTo(x + 34 * s, y); g.lineTo(x + (-q * L + 40) * s, y + 40 * s); g.quadraticCurveTo(x + (-q * (L + 60)) * s, y + 52 * s, x + (-q * L - 34) * s, y + 40 * s); g.closePath(); g.fill(); g.restore(); }
// diem dat san cua canh (dung: { ten: [x, z] })
export const cho = (ten, k) => CANH[ten].dung?.[k] || [0, 300];
