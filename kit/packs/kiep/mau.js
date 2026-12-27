// mau.js — MAU CANH cua pack kiep: shots.json chi khai bao, khong viet code tung canh.
//   canh   (nguoi trong boi canh) · canmat (can mat) · cantay (can ban tay lam viec) · canvat (can vat xuyen phim) · dohoa (sach, truc, gia pha, ban do, vach dem, that / dung them, kiep, cau hoi, thu)
// Moc thoi gian `at`, `het`: so giay trong canh hoac cum chu trong loi doc.
import { E, registerTemplate, phraseTime, talkAmount } from '/engine/core.js';
import { INK, TAU, NET, GHI, clamp, lerp, em, rng, lg, rg, mix } from './but.js';
import { chieu, quang, hatGiay, vaiVe, toiVien, nhip } from './anhsang.js';
import { veCanh, CANH, GIO, cho } from './may.js';
import { mua as veMua } from './troi.js';
import { nguoi, QUANG } from './nguoi.js';
import { layThe, tronThe, THE } from './the.js';
import { veDoi } from './doi.js';
import { conVat, buocVat } from './convat.js';
import { vat, VAT } from './vat.js';
import { can, CAN } from './can.js';
import { canhVat, VATGAN } from './vatgan.js';
import { bienThe } from './dam.js';
import { DOHOA } from './dohoa.js';
import { HOPCHU, nhan, thoai, bangNam, oDem, dau as conDau, chu, rongChu, xuongDong } from './chu.js';
import { SOI, xoaSoi, loi, layVai } from './soi.js';

const W = 1920, H = 1080;
const mocGio = (info) => (at, md) => { if (at == null) return md; if (typeof at === 'number') return at; const p = phraseTime(at, info.start - 0.12); if (p == null || p > info.start + info.dur + 0.05) { if (E.words.length) loi(`${info.shot.id}: khong thay cum "${at}" trong canh`); return md; } return Math.max(0, p - info.start); };
// ---- may quay: 'day' | 'lui' | 'trai' | 'phai' | 'len' | 'yen' | { zoom: [a, b], dx: [a, b], py: [a, b], at, het }
const MAY = { yen: { zoom: [1, 1.025] }, day: { zoom: [1, 1.09] }, lui: { zoom: [1.1, 1] }, trai: { zoom: [1.05, 1.05], dx: [46, -46] }, phai: { zoom: [1.05, 1.05], dx: [-46, 46] }, len: { zoom: [1.06, 1.02], py: [-40, 24] } };
export const DSMAY = Object.keys(MAY);
function may(a, t, dur, tg) { const m = typeof a === 'string' ? MAY[a] || (loi('khong co kieu may ' + a), MAY.yen) : a || MAY.yen, t0 = tg(m.at, 0), t1 = tg(m.het, Math.max(dur, 3.5)), k0 = clamp((t - t0) / Math.max(0.2, t1 - t0)), k = m.at == null ? k0 * 0.55 + em(k0) * 0.45 : em(k0), L = (v, d) => v ? lerp(v[0], v[1], k) : d; return { zoom: L(m.zoom, 1), dx: L(m.dx, 0), px: 0, py: L(m.py, 0) }; }

// ---- nguoi di: chan khop quang duong. SAI[the] = don vi di duoc moi nua chu ky buoc
const SAI = { di: QUANG, diben: QUANG, bungmam: QUANG, ganh: QUANG, chay: 80, dicong: 30, xachnuoc: 38, dattay: QUANG, loidi: QUANG, cong: 34 }, TOC = { chay: 1.5, dicong: 0.42, ganh: 0.85, xachnuoc: 0.7, cong: 0.6, dattay: 0.62 };
export const CO_DI = Object.keys(SAI);
const diem = (ten, x, md) => x == null ? md : typeof x === 'string' ? (CANH[ten].dung?.[x] || (loi(`canh ${ten} khong co cho dung "${x}"`), md)) : x;
// trang thai theo thoi gian: gop cac moc n.khi (moi moc ghi de tu luc do)
function trangThai(n, t, tg) { let A = { ...n }, t0 = -9, truoc = A; (n.khi || []).forEach((q, i) => { const tt = tg(q.at, 0.8 + i * 1.2); if (t >= tt) { truoc = A; A = { ...A, ...q }; t0 = tt; } }); return { A, truoc, k: clamp((t - t0) / 0.38), t0 }; }
function buocDi(ten, n, t, tg, kb, the) { // tra ve { x, z, di, pha, lat, sau }
  const P0 = diem(ten, n.tu ?? n.cho, [n.x ?? 0, n.z ?? 300]), a = [n.tu == null && n.x != null ? n.x : P0[0], n.tu == null && n.z != null ? n.z : P0[1]]; if (!n.den) return { x: a[0], z: a[1], di: 0 };
  const b = diem(ten, n.den, a), L = Math.hypot(b[0] - a[0], b[1] - a[1]), sai = (SAI[the] || QUANG) * kb, v = sai * 2 * (TOC[the] || 0.75) * (n.nhanh || 1), t0 = tg(n.diTu, 0), t1 = n.diHet != null ? tg(n.diHet, t0 + L / v) : t0 + L / v, q = clamp((t - t0) / Math.max(0.1, t1 - t0)), ngang = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]) * 0.45;
  return { x: lerp(a[0], b[0], q), z: lerp(a[1], b[1], q), di: q > 0 && q < 1 ? 1 : 0, dau: q <= 0, pha: L * q * Math.PI / sai, lat: b[0] < a[0] ? -1 : 1, ngang, xa: b[1] > a[1] };
}
const miengTheo = (info, t, n) => { for (const c of dsChu(info.args)) if (c.k === 'thoai' && (c.nguoi ?? 0) === n && c.kieu !== 'nghi') { const [a, b] = c._t; const u = talkAmount(info.start + t, info.start + a, info.start + Math.min(b, a + 0.6 + String(c.s).length * 0.07)); if (u > 0) return [u, 1]; } return null; };
const RONG = { ganh: [-520, -430, 520, 90], nam: [-420, -260, 420, 90], ngu: [-420, -260, 420, 90], lay: [-420, -430, 420, 90], camgiao: [-330, -640, 330, 90], cheothuyen: [-560, -520, 560, 260], cay: [-700, -430, 700, 120], det: [-520, -430, 520, 120], leuchong: [-420, -520, 420, 90] };

function dsNguoi(ten, a, t, info, tg, vt) {
  const ra = []; const ghi = (i, f) => (g) => { GHI.mat = (T) => { const j = i + (GHI.b || ''); vt[j] = { x: (T.e - GHI.le) / E.PX, y: (T.f - GHI.le) / E.PX, r: 62 * Math.hypot(T.a, T.b) / E.PX }; SOI.mat.push({ i, ...vt[j] }); }; f(g); GHI.mat = null; };
  (a.nguoi || []).forEach((n0, i) => {
    if (n0.tuLuc != null && t < tg(n0.tuLuc, 0)) return; if (n0.denLuc != null && t >= tg(n0.denLuc, 1e9)) return;
    if (n0.dam) { const o = n0.dam, r = rng((o.seed || 1) * 7919), n = o.n || 10, [x0, x1] = o.x || [-600, 600], [z0, z1] = o.z || [500, 1100], hang = Math.max(1, Math.round(Math.sqrt(n / 3.4))), moi = Math.ceil(n / hang); for (let j = 0; j < n; j++) { const h = (j / moi) | 0, c = j % moi, q = [].concat(o.vai || 'nongdan'), th = [].concat(o.the || 'dung'), bc = [].concat(o.bc || 'thuong'), kv = [ten, o.seed, j, q.join()].join('|'), v = nhoDam.get(kv) || (nhoDam.set(kv, bienThe(q[Math.floor(r() * q.length)], rng((o.seed || 1) * 131 + j * 17))), nhoDam.get(kv)), x = lerp(x0, x1, (c + 0.5 + (h % 2 ? 0.25 : -0.25) + (r() - 0.5) * 0.4) / moi), z = hang === 1 ? (z0 + z1) / 2 : lerp(z0, z1, h / (hang - 1)) + (r() - 0.5) * 50, p = r() * 9, lat = o.huong || (o.nhin != null ? (x < o.nhin ? 1 : -1) : r() < 0.5 ? 1 : -1), the = th[j % th.length], xo = o.nhin != null ? 0.55 : (r() - 0.5) * 1.1, b = bc[j % bc.length], vo = o.di ? SAI[the] || QUANG : 0, kb = v.kb || 1; ra.push({ x: x + (vo ? vo * kb * 2 * (TOC[the] || 0.75) * t * lat : 0), z, ve: (g) => nguoi(g, v, { ...layThe(the, t + p, vo ? { pha: (TOC[the] || 0.75) * TAU * t + p } : {}), lat }, { bc: b, xoay: xo, noi: o.noi && (j * 7 + Math.floor(t * 1.4)) % 5 === 0 ? [0.5 + 0.5 * Math.sin(t * 17 + j), 1] : null, bo: o.bo }, t + p) }); } return; }
    if (n0.con) { const n = n0, s = n.s || 1, P = diem(ten, n.cho, [n.x ?? 0, n.z ?? 400]), v = buocVat(n.con) * s * (n.nhanh || 1), Q = n.den ? diem(ten, n.den, P) : null, L = Q ? Math.hypot(Q[0] - P[0], Q[1] - P[1]) : 0, q = Q ? clamp((t - tg(n.diTu, 0)) * v / L) : 0; ra.push({ x: Q ? lerp(P[0], Q[0], q) : P[0], z: Q ? lerp(P[1], Q[1], q) : P[1], y: n.y, bong: 150 * s, hop: [-420, -430, 420, 90], ve: (g) => conVat(g, n.con, 0, 0, { t: t * (n.nhanh || 1), di: q > 0 && q < 1 ? 1 : n.di || 0, s, lat: n.lat || (Q && Q[0] < P[0]) ? 1 : 0, ...(n.o || {}) }) }); return; }
    if (n0.vat) { const n = n0, P = diem(ten, n.cho, [n.x ?? 0, n.z ?? 400]); if (!VAT[n.vat]) return loi('thieu do vat "' + n.vat + '"'); ra.push({ x: P[0], z: P[1], y: n.y, bong: n.bong ?? 60, hop: n.hop || VAT[n.vat].hop, ve: (g) => vat(g, n.vat, 0, 0, { t, s: n.s || 1, ...(n.o || {}) }) }); return; }
    const { A: n, truoc, k, t0 } = trangThai(n0, t, tg), noi = miengTheo(info, t, i), chop = Math.abs(t - t0) < 0.09 ? 0.05 : undefined, kieu = n.doi || n.kieu || 'diben';
    if (n.doi) { const vA = layVai(n.vai), vB = n.voi ? layVai(n.voi) : null, D = buocDi(ten, n, t, tg, ((vA.kb || 1) + (vB?.kb || 1)) / 2, kieu), kk = n.k != null ? (Array.isArray(n.k) ? lerp(n.k[0], n.k[1], em((t - tg(n.kAt, 0.4)) / (n.kLau || 1.2))) : n.k) : undefined; ra.push({ x: D.x, z: D.z, y: n.y, s: n.s, bong: 150, hop: [-460, -470, 460, 90], ve: ghi(i, (g) => { if (D.lat === -1 || n.lat === -1) g.scale(-1, 1); veDoi(g, n.doi, vA, vB, t, { ...(n.den ? { pha: D.pha } : {}), ...(kk != null ? { k: kk } : {}), vat: n.vatTrao, ...(n.o || {}), mA: { ...(n.bc ? { bc: n.bc } : {}), ...(noi ? { noi } : {}), ...(n.mA || {}) }, mB: { ...(n.bcB ? { bc: n.bcB } : {}), ...(n.mB || {}) } }); }) }); return; }
    const v = layVai(n.vai), D = buocDi(ten, n, t, tg, v.kb || 1, n.kieu || 'diben'), theDi = n.kieu || (D.ngang === false ? 'di' : 'diben'); let p, goc = n.goc, xoay = n.xoay ?? 0.4, lat = n.lat;
    const tinh = (q, dt) => layThe(q.the || v.tuthe || 'dung', t, q.o || {});
    if (D.di || (n.den && D.dau && !n.the)) { p = layThe(theDi, t, { pha: D.pha }); if (theDi === 'di' && D.xa) goc = 'lg'; if (theDi !== 'di') { lat = D.lat; xoay = n.xoay ?? 0.7; } } else { p = k < 1 ? tronThe(tinh(truoc), tinh(n), k) : tinh(n); if (n.den && !D.dau && lat == null && p.rig === 'S') lat = D.lat; }
    if (D.di && p.cP) SOI.di.push({ i, x: D.x, pha: D.pha, cP: p.cP[0], cT: p.cT?.[0], lat: lat || 1, kb: v.kb || 1, id: info.shot.id }); if (lat === -1) p = { ...p, lat: -1 };
    if (n.duoc) p = camDuoc(p, t);
    const m = { bc: n.bc || 'thuong', xoay, nhin: n.nhin, goc, nghieng: n.nghieng, bo: n.bo, tt: n.tt, boMu: n.boMu, ...(noi ? { noi } : {}), ...(chop != null ? { chop } : {}) };
    ra.push({ x: D.x, z: D.z, y: n.y, s: n.s, bong: n.bong, hop: RONG[n.the], ...(n.duoc ? { den: { dx: (p.rig === 'S' ? 96 : -64) * (p.lat || 1), y: 250, r: 640, loai: 'lua' } } : {}), ve: ghi(i, (g) => nguoi(g, v, p, m, t)) });
  }); return ra;
}
// duoc: 1 → cam bo duoc chay, anh sang di theo nguoi (tay truoc khi nhin ngang, tay trai khi nhin thang)
const camDuoc = (p, t) => { if (p.rig === 'S') { const x = 96, y = -146 + (p.hy ? p.hy + 96 : 0), c = p.vat; return { ...p, tP: [x, y], gP: 1, banP: 'nam', coP: 0, vat: (g, k) => { c?.(g, k); vat(g, 'duoc', x, y + 46, { h: 118, t }); } }; } const c = p.vatSau; return { ...p, tayT: [-64, 34], banT: 'nam', coT: 0, vatSau: (g, k) => { c?.(g, k); vat(g, 'duoc', -64, 84, { h: 124, t }); } }; };
const nhoDam = new Map();

// ---- lop chu chung: chu: [{ k: 'nhan' | 'thoai' | 'nam' | 'dem' | 'dau' | 'lon', s, nguoi, x, y, at, het, ben, mau }]
const dsChu = (a) => a.lop || (Array.isArray(a.chu) ? a.chu : []);   // canh do hoa: `chu` la chu tren giay, lop chu them ghi o `lop`
function chuanChu(info, tg) { const L = dsChu(info.args); L.forEach((c, i) => { const a = tg(c.at, 0.35 + i * 0.7), b = tg(c.het, info.dur + 1); c._t = [a, b]; }); L.forEach((c, i) => { if (c.k !== 'thoai' || c.het != null) return; const sau = L.slice(i + 1).find((d) => d.k === 'thoai' && String(d.nguoi ?? 0) === String(c.nguoi ?? 0)); if (sau) c._t[1] = Math.min(c._t[1], sau._t[0]); }); }
function benNao(info, c) { if (c.ben) return c.ben; const D = info.args.nguoi || [], ten = info.args.canh; if (D[parseInt(c.nguoi ?? 0)]?.doi) return String(c.nguoi).endsWith('b') ? 'phai' : 'trai'; if (info.shot.tpl === 'canmat') return D.length > 1 ? ((c.nguoi ?? 0) ? 'phai' : 'trai') : 'phai'; const X = (n) => { const p = diem(ten, n.cho ?? n.den ?? n.tu, [n.x ?? 0, 0]); return n.x ?? p[0]; }; const x = D[c.nguoi ?? 0] ? X(D[c.nguoi ?? 0]) : 0, khac = D.filter((n, i) => i !== (c.nguoi ?? 0) && !n.dam && !n.vat).map(X); const phai = khac.filter((u) => u > x).length, trai = khac.length - phai; return phai === trai ? (x > 40 ? 'trai' : 'phai') : phai > trai ? 'trai' : 'phai'; }
function lopChu(g, t, info, tg, vt) {
  const a = info.args, coNam = dsChu(a).some((c) => c.k === 'nam' && t < c._t[1]), coDem = dsChu(a).some((c) => c.k === 'dem');
  for (const c of dsChu(a)) { const [t0, t1] = c._t; if (t < t0 || t > t1) continue; const k = Math.min(clamp((t - t0) / 0.38), clamp((t1 - t) / 0.22)), p = vt[c.nguoi ?? 0];
    if (c.k === 'nam') bangNam(g, c.s, c.phu, clamp((t - t0) / 0.5)); else if (c.k === 'dem') { const x = c.tu != null ? lerp(c.tu, c.den, em((t - t0 - 0.3) / (c.lau || 1.2))) : c.so; oDem(g, typeof x === 'number' ? Math.round(x) : x, c.s, c.san ? 1 : clamp((t - t0) / 0.45), { nay: c.tu != null ? undefined : (t - t0) / 1 }); }
    else if (c.k === 'dau') conDau(g, c.s, c.x ?? 960, c.y ?? 400, c.r || 110, clamp((t - t0) / 0.25), { mau: c.mau }); else if (c.k === 'lon') { const ds = xuongDong(g, c.s, c.co || 92, 1500); ds.forEach((d, i) => chu(g, d, c.x ?? 960, (c.y ?? 480) - (ds.length - 1) * 54 + i * 112, { co: c.co || 92, mau: c.mau || '#fff3d8', vien: 18, a: k })); const w = Math.max(...ds.map((d) => rongChu(g, d, c.co || 92))); HOPCHU.push({ k: 'lon', x: (c.x ?? 960) - w / 2, y: (c.y ?? 480) - 100, w, h: ds.length * 112 }); }
    else if (c.k === 'nhan') { const w = rongChu(g, c.s, 40) + 64; if (c.x != null) { nhan(g, c.s, c.x, c.y, k, { mau: c.mau, duoi: c.duoi, rong: c.rong, co: c.co }); } else if (p) { const tren = p.y - p.r * 1.25 - 74 > 60, x = clamp(p.x, w / 2 + 50, W - 50 - w / 2), y = tren ? p.y - p.r * 1.25 - 74 : p.y; if (tren && !(coNam && x - w / 2 < 560 && y < 230) && !(coDem && x + w / 2 > 1500 && y < 240)) nhan(g, c.s, x, y, k, { mau: c.mau, duoi: [p.x, p.y - p.r * 1.15] }); else { const d = benNao(info, c) === 'phai' ? 1 : -1; nhan(g, c.s, clamp(p.x + d * (p.r * 1.5 + 40 + w / 2), w / 2 + 40, W - 40 - w / 2), Math.max(p.y - 10, coNam ? 270 : 90), k, { mau: c.mau, duoi: [p.x + d * p.r * 1.1, p.y] }); } } }
    else if (c.k === 'thoai') { if (!p && c.x == null) continue; const sz = c.co || 46, ds = xuongDong(g, c.s, sz, c.rong || 560), w = Math.max(...ds.map((d) => rongChu(g, d, sz))) + 78, h = ds.length * sz * 1.26 + 44, d = benNao(info, c) === 'phai' ? 1 : -1, q = p || { x: c.x, y: c.y + 200, r: 60 }; let x = c.x ?? q.x + d * (q.r * 1.35 + w / 2 + 26), y = c.y ?? q.y - q.r * 1.1 - h * 0.35; x = clamp(x, w / 2 + 40, W - 40 - w / 2); y = clamp(y, h / 2 + (coNam && x - w / 2 < 620 ? 220 : coDem && x + w / 2 > 1450 ? 225 : 50), 830 - h / 2); const hai = c.x == null && info.shot.tpl === 'canmat' && (info.args.nguoi || []).length > 1; if (hai) { x = d < 0 ? w / 2 + 60 : W - 60 - w / 2; y = h / 2 + (d > 0 && coDem ? 225 : 34); } else if (c.x == null && Math.abs(x - q.x) < w / 2 + q.r * 0.9) { const y2 = q.y - q.r * 1.35 - h / 2 - 40; if (y2 - h / 2 > (coNam && x - w / 2 < 620 ? 216 : 30)) y = y2; else x = clamp(q.x - d * (q.r * 1.35 + w / 2 + 26), w / 2 + 40, W - 40 - w / 2); } const e = Math.sign(x - q.x) || d; thoai(g, ds, x, y, Math.abs(x - q.x) < q.r ? q.x : q.x + e * q.r * 0.98, Math.abs(x - q.x) < q.r ? q.y - q.r * 1.15 : q.y + q.r * 0.3, k, { kieu: c.kieu, co: sz }); }
    else loi('khong co loai chu ' + c.k); }
}
// hoi tuong: vien sang mo + nga vang; soc: rung may ngan
const hoiTuong = (g) => { g.save(); g.globalCompositeOperation = 'soft-light'; g.globalAlpha = 0.4; g.fillStyle = '#ffd79a'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; const G = g.createRadialGradient(W / 2, H / 2, 430, W / 2, H / 2, 1180); G.addColorStop(0, '#fff0d000'); G.addColorStop(1, '#f6e2b88c'); g.fillStyle = G; g.fillRect(0, 0, W, H); g.restore(); };
const xong = (g, t, info, tg, vt) => { if (info.args.nho) hoiTuong(g); lopChu(g, t, info, tg, vt); hatGiay(g); };
const batDau = (info) => { xoaSoi(HOPCHU); GHI.tay = []; const tg = mocGio(info); chuanChu(info, tg); return tg; };
const rungMay = (g, a, t, tg) => { if (!a.rung) return; const o = typeof a.rung === 'object' ? a.rung : { at: a.rung === true ? 0 : a.rung }, u = t - tg(o.at, 0); if (u < 0 || u > 0.7) return; const m = (o.m || 14) * Math.pow(1 - u / 0.7, 2); g.translate(Math.sin(u * 61) * m, Math.cos(u * 47) * m * 0.7); };

registerTemplate('canh', { draw(g, t, info) {
  const a = info.args, tg = batDau(info), c = may(a.may, t, info.dur, tg), vt = {}; if (!CANH[a.canh]) { loi(`${info.shot.id}: khong co boi canh "${a.canh}"`); return; }
  const N = dsNguoi(a.canh, a, t, info, tg, vt); if (a.theo != null) { const n = (a.nguoi || [])[a.theo], D = n && buocDi(a.canh, n, t, tg, layVai(n.vai).kb || 1, n.doi || n.kieu || 'diben'); if (D) { const P0 = diem(a.canh, n.tu ?? n.cho, [n.x ?? 0, 300]), P1 = diem(a.canh, n.den, P0); c.dx += (D.x - (P0[0] + P1[0]) / 2) * (a.kTheo ?? 0.75); } }
  g.save(); rungMay(g, a, t, tg); veCanh(g, a.canh, { goc: a.goc || 'toan', gio: a.gio, tiet: a.tiet, mua: a.mua, cu: a.cu, giau: a.giau, t: t + (a.lech || 0), ...c, nguoi: N }); g.restore(); xong(g, t, info, tg, vt);
} });

// nen mo cho can canh: boi canh that, lam nhoe
const nenMo = new Map();
export function phongNen(a, k = 13) { const c0 = a.canh || 'nhagian', q = CANH[c0] ? c0 : (loi('khong co boi canh ' + c0), 'nhagian'), key = [q, a.gocNen, a.gio, a.tiet, a.mua, a.cu, k].join('|'); if (!nenMo.has(key)) { const A = vaiVe(W, H), B = vaiVe(W, H); veCanh(A.getContext('2d'), q, { t: 0, goc: a.gocNen || (CANH[q].goc.can ? 'can' : 'trung'), gio: a.gio, tiet: a.tiet, mua: a.mua, cu: a.cu, vien: 0, giau: a.giau }); const h = B.getContext('2d'); h.filter = `blur(${k}px)`; h.drawImage(A, -70, -40, W + 140, H + 80); nenMo.set(key, B); if (nenMo.size > 10) nenMo.delete(nenMo.keys().next().value); } return nenMo.get(key); }
function anhCan(a, gioC) { const gio = a.gio || gioC || 'sang', G = GIO[gio], s = a.den === 'trai' ? -1 : 1, am = a.mauDen || (gio === 'dem' ? '#ffb765' : G.am); return { den: [W / 2 + s * 900, 330], r: 2300, toi: G.toi, dam: gio === 'dem' ? '74' : gio === 'chieu' ? '48' : '24', am, vien: mix(am, '#fff6dc', 0.5), net: 17, huong: [s * 12, 1], a: 0.92, kAm: gio === 'dem' ? 0.3 : gio === 'chieu' ? 0.22 : 0.12, s, gio }; }
function buiSang(g, t, L) { const r = rng(17); g.save(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < 26; i++) { const u = (r() + t * (0.01 + r() * 0.02)) % 1, x = r() * W + Math.sin(t * 0.5 + i) * 20, y = H * (1 - u); g.globalAlpha = 0.34 * Math.sin(u * Math.PI); g.fillStyle = L.am; g.beginPath(); g.arc(x, y, 2 + r() * 5, 0, 7); g.fill(); } quang(g, W / 2 + L.s * 900, 300, 900, L.am, (L.gio === 'dem' ? 0.34 : 0.16) * (L.gio === 'dem' ? nhip(t) : 1)); g.restore(); }

registerTemplate('canmat', { draw(g, t, info) {
  const a = info.args, tg = batDau(info), c = may(a.may || 'day', t, info.dur, tg), vt = {}, C = CANH[a.canh], L = anhCan(a, C?.gio), B = phongNen({ ...a, gio: a.gio || C?.gio }), z = 1 + (c.zoom - 1) * 0.5;
  g.save(); rungMay(g, a, t, tg); g.drawImage(B, W / 2 - W / 2 * z - 20 - c.dx * 0.3, H / 2 - H / 2 * z, W * z + 40, H * z + 20); if (C?.ngoai && (a.tiet === 'mua' || a.tiet === 'bao')) veMua(g, t, 300, 1); g.save(); g.globalAlpha = 0.24; g.fillStyle = L.gio === 'dem' ? '#0c0c22' : '#2a1230'; g.fillRect(0, 0, W, H); g.restore();
  const DS = a.nguoi || [a]; DS.forEach((n0, i) => { const { A: n, truoc, k, t0 } = trangThai(n0, t, tg), v = layVai(n.vai), s = (n.co || a.co || 4.3) * c.zoom / Math.pow(v.kb || 1, 0.55), kd = (v.kd || 1), X = { trai: 640, phai: 1280, giua: 960 }[n.ben || (DS.length > 1 ? (i ? 'phai' : 'trai') : 'giua')] + (n.dx || 0) - c.dx, Y = 505 + (n.dy || 0), y0 = 232 * (v.kb || 1) + (kd - (v.kb || 1)) * 30, noi = miengTheo(info, t, i), chop = Math.abs(t - t0) < 0.09 ? 0.05 : undefined;
    let p = layThe(n.the || 'dung', t, n.o || {}), y1 = y0; if (n.lat === -1) p = { ...p, lat: -1 }; if (n.ha) y1 = n.ha; const K = NET.k; NET.k = 0.56; GHI.mat = (T) => { vt[i] = { x: (T.e - GHI.le) / E.PX, y: (T.f - GHI.le) / E.PX, r: 62 * Math.hypot(T.a, T.b) / E.PX }; SOI.mat.push({ i, can: 1, ...vt[i] }); };
    const xo = n.xoay ?? (DS.length > 1 ? (i ? -0.55 : 0.55) : 0.3), xk = k < 1 && truoc.xoay != null ? lerp(truoc.xoay, xo, em(k)) : xo; chieu(g, (q) => { q.save(); q.translate(X, Y + y1 * s); q.scale(s, s); nguoi(q, v, p, { bc: n.bc || 'thuong', xoay: xk, nhin: n.nhin, goc: n.goc, nghieng: n.nghieng, bo: n.bo, tt: n.tt, boMu: n.boMu, ...(noi ? { noi } : {}), ...(chop != null ? { chop } : {}) }, t); q.restore(); }, L); GHI.mat = null; NET.k = K; });
  buiSang(g, t, L); toiVien(g, L.gio === 'dem' ? '#080818' : '#2a1230', L.gio === 'dem' ? 0.6 : 0.36); g.restore(); xong(g, t, info, tg, vt);
} });

registerTemplate('cantay', { draw(g, t, info) {
  const a = info.args, tg = batDau(info), c = may(a.may || 'day', t, info.dur, tg), C = CANH[a.canh], L = anhCan(a, C?.gio), B = phongNen({ ...a, gio: a.gio || C?.gio }, 15); g.save(); g.drawImage(B, -20, -10, W + 40, H + 20); g.fillStyle = '#1a0c1055'; g.fillRect(0, 0, W, H); if (!CAN[a.can]) loi('thieu can tay "' + a.can + '"');
  const o = { ...(a.o || {}) }; if (a.vai) { const v = layVai(a.vai); o.da ??= v.da; o.gia ??= v.gia; const b = v.bo?.ao ? v.bo : v.bo?.[a.bo || v.boMac] || Object.values(v.bo || {})[0]; if (b?.ao && !o.ao) o.ao = { mau: b.ao.mau, van: b.ao.van, vanC: b.ao.vanC }; }
  const K = NET.k; NET.k = 0.62; chieu(g, (q) => { q.save(); q.translate(960 - c.dx, 500); q.scale(2.35 * c.zoom, 2.35 * c.zoom); can(q, a.can, { t: t * (a.nhanh || 1), ...o }); q.restore(); }, { ...L, net: 12 }); NET.k = K; SOI.vat.push({ x: 480, y: 180, w: 960, h: 660 }); buiSang(g, t, L); toiVien(g, '#1a0c18', 0.5); g.restore(); xong(g, t, info, tg, {});
} });

registerTemplate('canvat', { draw(g, t, info) {
  const a = info.args, tg = batDau(info), c = may(a.may || 'day', t, info.dur, tg), C = CANH[a.canh]; if (!VATGAN[a.vat]) { loi('thieu vat can canh "' + a.vat + '"'); return; }
  g.save(); g.translate(960 - c.dx, 560); g.scale(c.zoom, c.zoom); g.translate(-960, -560); let tt = a.tt || 'moi', cu = null, k = 1; for (const q of a.khi || []) { const q0 = tg(q.at, 1.5); if (t >= q0) { cu = tt; tt = q.tt; k = clamp((t - q0) / 0.7); } }
  const O = (tt) => ({ tt, matban: a.matban, den: a.den || ((a.gio || C?.gio) === 'dem' ? 'dau' : 'cua'), nen: a.canh, gio: a.gio, t, ...(a.o || {}) }); canhVat(g, a.vat, O(cu && k < 1 ? cu : tt)); if (cu && k < 1) { const q = (canhVat._c ||= vaiVe(W, H)), h = q.getContext('2d'); h.setTransform(1, 0, 0, 1, 0, 0); h.globalAlpha = 1; canhVat(h, a.vat, O(tt)); g.globalAlpha = em(k); g.drawImage(q, 0, 0); g.globalAlpha = 1; } g.restore();
  SOI.vat.push({ x: 960 - 380 * c.zoom, y: 260, w: 760 * c.zoom, h: 640 }); toiVien(g, '#1a0c18', 0.4); xong(g, t, info, tg, {});
} });

registerTemplate('dohoa', { draw(g, t, info) { const a = info.args, tg = batDau(info); if (!DOHOA[a.kieu]) { loi('khong co do hoa "' + a.kieu + '"'); return; } g.save(); DOHOA[a.kieu](g, t, a, tg, info); g.restore(); xong(g, t, info, tg, {}); } });
