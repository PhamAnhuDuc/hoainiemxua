// nguoi.js — ve 1 nguoi: nguoi(g, vai, the, mat, t, chi). Goc = mat dat duoi chan, cao ~300 don vi (nguoi lon).
// the = ket qua ham trong the.js: { rig: 'F' (chinh dien / lung) | 'S' (nghieng) | 'N' (nam giuong), lat: 1|-1, ... }; chi = 'sau' | 'than' | 'truoc' de xen lop hai nguoi.
import { INK, TAU, curve, ell, kh, net, toi, lerp, em, datDat } from './but.js';
import { dau, chuanMat } from './dau.js';
import { tay } from './tay.js';
import { layDa } from './mat.js';
import { trongVai, mauVai } from './vai_van.js';
import { banChan, duoiTruoc, aoTruoc, coTruoc, khoacTruoc, thatTruoc, phuTruoc, PHU, PHUSAU } from './ao.js';
import { nguoiBen, khungBen } from './ben.js';
import { nguoiNam } from './nam.js';
export { khungBen };
export const QUANG = 46;   // quang duong than di duoc moi nua chu ky buoc (PI rad), don vi nguoi: x += QUANG * ty_le * pha / PI → chan tru khong truot

// tuoi → ti le than, dau, nep nhan, dang
const MOC = { 0: [0.42, 0.72, 0], 3: [0.5, 0.78, 0], 6: [0.62, 0.86, 0], 9: [0.71, 0.9, 0], 13: [0.84, 0.95, 0], 18: [0.97, 1, 0], 30: [1, 1, 0], 42: [1, 1, 0.15], 50: [1, 1, 0.45], 60: [0.98, 1, 0.8], 70: [0.95, 1, 1], 85: [0.91, 1, 1] };
export function theoTuoi(n) { const k = Object.keys(MOC).map(Number); for (let i = 1; i < k.length; i++) if (n <= k[i]) { const q = (n - k[i - 1]) / (k[i] - k[i - 1]); return MOC[k[i - 1]].map((x, j) => lerp(x, MOC[k[i]][j], q)); } return MOC[85]; }
export const DANG = { vua: {}, gay: { vaiR: -4, bungR: -5, vaiTay: -1.6, gay: 1 }, dam: { vaiR: 5, bungR: 11, vaiTay: 2 }, cao: { caoR: 1.08, vaiR: 1 }, thap: { caoR: 0.9, vaiR: 1, bungR: 3 }, cong: { congR: 13, vaiR: -2 }, bau: { bungR: 19, vaiR: 1 } };
export function chuanVai(v) { if (v._ok) return v; const [kb, kd, gia] = theoTuoi(v.tuoi ?? 30), d = DANG[v.dang] || {}; return { seed: (v.ten || 'x').length * 1.7 + (v.tuoi || 0) * 0.31, ...d, ...v, rangden: (v.tuoi ?? 30) < 14 ? 0 : v.rangden ?? (v.nhom && v.nhom !== 'nuockhac' ? 1 : 0), gia: v.gia ?? gia, kb: kb * (d.caoR || 1) * (v.cao || 1), kd: kd * (v.dauTo || 1), _ok: 1 }; }
// quang duong px da di sau `pha` rad buoc, nguoi v ve o ty le s. Cong vao x thi chan tru dung yen
export const diToi = (v, s, pha) => QUANG * s * chuanVai(v).kb * pha / Math.PI;
export const boCua = (v, ten) => { const b = v.bo; return b.ao ? b : b[ten] || b[Object.keys(b)[0]]; };

export function nguoi(g, v0, p, m0 = {}, t = 0, chi = '') {
  const v1 = chuanVai(v0), b0 = boCua(v1, p.bo || m0.bo || v1.boMac), v = { ...v1, ...(b0.dau || {}), ...(p.boMu || m0.boMu ? { mu: 'khong' } : {}) }, bo = { ...b0, ...(p.tt || m0.tt ? { tt: p.tt || m0.tt } : {}) }, lat = p.lat || 1, m = chuanMat(v, p.nham ? { ...m0, chop: 0.04 } : m0, t), kd = v.kd / v.kb * (v.dang === 'dam' ? 1.02 : 1);
  const veDau = (g, m2) => { g.save(); g.scale(kd, kd); dau(g, v, m2, t); g.restore(); };
  g.save(); if (p.x || p.y) g.translate(p.x || 0, p.y || 0); g.scale(lat * v.kb, v.kb); datDat(g); if (p.xoayNguoi) { const [cx, cy] = p.tam || [0, -98]; g.translate(cx, cy); g.rotate(p.xoayNguoi); g.translate(-cx, -cy); }
  let ra; if (p.rig === 'S') ra = nguoiBen(g, v, bo, { ...p, cong: (p.cong || 0) + (v.congR || 0), dau: (p.dau || 0) }, m, t, veDau, chi); else if (p.rig === 'N') ra = nguoiNam(g, v, bo, p, m, t, veDau, chi); else ra = nguoiTruoc(g, v, bo, p, m, t, veDau, chi);
  g.restore(); return ra;
}
function chanTruoc(g, v, bo, p, c, HY, by) {
  const di = p.the === 'di', ph = p.buoc || 0, d = bo.duoi || {}, hd = p.huong || 1, ghe = p.the === 'ghe', da0 = layDa(v), vay = d.k === 'vay' || d.k === 'hakama', tran = vay || d.k === 'kho' || d.k === 'quandui' || d.xan;
  for (const s of [-1, 1]) {
    const a = di ? ph + (s > 0 ? Math.PI : 0) : 0, q = ((a % TAU) + TAU) % TAU, tr = q < Math.PI, fx = di ? QUANG / 2 * (tr ? 1 - 2 * q / Math.PI : -1 + 2 * em(q / Math.PI - 1)) * hd : s * (p.dang_ ?? 14), fy = di && !tr ? -Math.sin(q - Math.PI) * 13 : 0;
    const hx = s * 9, gx = ghe ? s * 26 : (hx + fx) / 2 + (di ? 5 * hd : 0), gy = ghe ? HY + 16 : -52 + by * 0.5 + fy * 0.5, xa = s > 0, X = ghe ? s * 24 : fx;
    const ong = (w0, w1, y1, m, f) => kh(g, curve([[hx - w0, HY + 10], [gx - w0 + 1, gy], [X - w1, y1, 1], [X, y1 + 3], [X + w1, y1, 1], [gx + w0 - 1, gy], [hx + w0, HY + 10]]), m, (g) => { g.fillStyle = toi(m, 0.25); g.fillRect(X - w1 - 10, HY, 16, 130); net(g, [[gx + 3, gy - 8], [X + 3, y1 - 5]], 1.8, INK, 0.45); f && f(g); });
    if (tran) ong(12, 8, fy - 8, xa ? toi(da0, 0.12) : da0); let y1 = fy - 11;
    if (d.k === 'quan' || d.k === 'quandui' || !d.k) { let m = mauVai(d.mau ? d : { mau: '#efe3cd' }, bo.tt); if (xa) m = toi(m, 0.14); if (d.k === 'quandui' || d.xan) y1 = fy - (d.xan ? 38 : 46); ong(15, d.ong || 14, y1, m, (g) => trongVai(g, d, bo.tt === 'va' ? 'cu' : bo.tt, [X - 34, HY, X + 34, y1 + 4], 5)); if (bo.tt === 'va' && !xa) kh(g, curve([[gx - 8, gy + 2, 1], [gx + 7, gy + 1, 1], [gx + 8, gy + 15, 1], [gx - 7, gy + 16, 1]]), '#a58a64', null, 1.4); }
    if (d.xacap) kh(g, curve([[X - 11, fy - 38, 1], [X + 11, fy - 38, 1], [X + 9, fy - 8, 1], [X - 9, fy - 8, 1]]), xa ? toi(d.xacap, 0.14) : d.xacap, (g) => { for (let i = 0; i < 5; i++) net(g, [[X - 13, fy - 34 + i * 7], [X + 13, fy - 31 + i * 7]], 1.8, INK, 0.5); }, 3.4);
    if (c.lung) { g.save(); g.translate(X, fy); kh(g, curve([[-9, 1], [-9, -10], [0, -14], [9, -10], [9, 1]]), bo.chan?.k && bo.chan.k !== 'dat' ? bo.chan.mau : layDa(v), null, 3.2); g.restore(); } else banChan(g, v, bo, X, fy, di ? hd : s, di ? (Math.max(0, -Math.sin(a)) * 0.35 - Math.max(0, Math.cos(a) - 0.6) * 0.3) : 0, xa);
  }
}
function nguoiTruoc(g, v, bo, p, m, t, veDau, chi) {
  const the = p.the || 'dung', di = the === 'di', ph = p.buoc || 0, tho = Math.sin(t * 1.9 + v.seed) * 1.3, by = { ngoi: 62, ghe: 38, quy: 40, dung: 0, di: -Math.abs(Math.sin(ph)) * 4 }[the] + (p.ha || 0), khom = (p.khom || 0) + v.gia * 0.05 + (v.congR ? 0.16 : 0), coChi = (x) => !chi || chi === x;
  const VY = -172 + by - tho * 0.6, HY = -98 + by, lac = p.lac ?? (di ? Math.sin(ph - 0.5) * 6 : Math.sin(t * 1.1 + v.seed) * 1.4), c = { the, lac, lung: m.goc === 'lg', xoay: m.xoay, hy: HY - VY, vy: VY };
  if (di && !('lac' in p)) m = { ...m, lac: Math.sin(ph - 1) * 3.2 };
  const TS = [-31 - (v.vaiR || 0), 10], PS = [31 + (v.vaiR || 0), 10], tT = p.tayT || [-45 + (di ? Math.cos(ph) * 9 : 0), 84], tP = p.tayP || [45 - (di ? Math.cos(ph) * 9 : 0), 84];
  const T = (sau) => p.tayT !== 'an' && tay(g, v, bo, TS, tT, 'tu', { sau, ban: p.banT || 'buong', co: p.coT, lat: p.latT, lac }), P = (sau) => p.tayP !== 'an' && tay(g, v, bo, PS, tP, 'tu', { sau, ban: p.banP || 'buong', co: p.coP, lat: p.latP ?? (p.banP ? 1 : -1), lac });
  const sauT = p.sau === 'T' || p.sau === 'TP', sauP = p.sau === 'P' || p.sau === 'TP', trongThan = (f) => { g.save(); g.translate(0, VY); g.transform(1, 0, -khom * 0.5, 1, 0, 0); f(); g.restore(); };
  if (coChi('sau')) trongThan(() => { if (m.goc !== 'lg') for (const f of bo.phu || []) { const n = f.k || f; PHUSAU[n] && PHUSAU[n](g, lac, f); } if ((bo.phu || []).some((f) => f.k === 'phuhau')) for (const s of [-1, 1]) kh(g, curve([[s * 26, 30], [s * 54, 40], [s * 74 + lac, 70], [s * 78 + lac, 118], [s * 62 + lac, 132, 1], [s * 50, 96]]), '#c98a34', (g) => { for (let i = 0; i < 4; i++) net(g, [[s * 40, 40], [s * (58 + i * 5) + lac, 126 - i * 14]], 1.8, '#fff0b8', 0.7); }, 3.2); p.vatSau && p.vatSau(g); if (sauT) T(1); if (sauP) P(1); });
  if (coChi('than')) {
    const vay = bo.duoi?.k === 'vay' || bo.duoi?.k === 'hakama';
    const dat = (g) => g.translate(khom * 14 + (p.dauX || 0), -14 + tho * 0.4 + (p.dauY || 0)), tach = m.goc !== 'lg'; if (tach) trongThan(() => { g.save(); dat(g); veDau(g, { ...m, phan: 'sau' }); g.restore(); });
    if (the === 'dung' || di || the === 'ghe') chanTruoc(g, v, bo, p, c, HY, by); 
    trongThan(() => { if (the === 'ngoi' || the === 'quy') { g.translate(0, -VY); duoiTruoc(g, v, bo, c); if (the === 'ngoi' && bo.chan?.k !== 'an') for (const s of [-1, 1]) { const da = bo.chan?.k && bo.chan.k !== 'dat' ? bo.chan.mau : layDa(v); kh(g, curve([[s * 8, 2], [s * 18, -9], [s * 36, -8], [s * 42, 1], [s * 24, 5]]), da, null, 3.4); } g.translate(0, VY); } else if (bo.duoi && (vay || bo.duoi.k === 'kho')) { g.translate(0, -VY); duoiTruoc(g, v, bo, c); g.translate(0, VY); }
      aoTruoc(g, v, bo, c); thatTruoc(g, v, bo.khoac && bo.that ? { ...bo } : bo, c); khoacTruoc(g, v, bo, c); if (bo.khoac && bo.that?.ngoai) thatTruoc(g, v, bo, c); phuTruoc(g, v, bo, c); if (!c.lung) coTruoc(g, v, bo, c); else kh(g, curve([[-12, -18, 1], [12, -18, 1], [13, 2], [-13, 2]]), toi(layDa(v), 0.2), null, 3.4);
      if (p.vat) p.vat(g, c);
      g.save(); dat(g); veDau(g, tach ? { ...m, phan: 'truoc' } : m); g.restore();
      if (p.vatTruoc) p.vatTruoc(g, c); });
  }
  if (coChi('truoc')) trongThan(() => { if (!sauT) T(0); if (!sauP) P(0); for (const f of bo.phu || []) { if (f.k === 'kataginu') PHU.kataginu(g, v, bo, c, { ...f, cap: 1 }); else if (c.lung && f.k === 'gui') PHUSAU.gui(g, c.lac, f); } if (p.vatTren) p.vatTren(g, c); });
  return { VY, HY };
}
