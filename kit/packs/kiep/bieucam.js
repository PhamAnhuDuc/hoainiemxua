// bieucam.js — 18 bieu cam la VEC-TO SO nen tron muot duoc voi nhau; nhep mieng 6 hinh cong them len bieu cam.
// may: -1 gian .. 1 lo | nhuong: nhuong may | mo: mo mat | nheo: mi duoi day len | le: uot mat | khoc: nuoc mat chay (0..1 cuong do)
// cong: -1 meu .. 1 cuoi | ha: ha mieng | rong: be rong mieng | rang: nghien rang | mep: lech mep | ma: ma hong | tai: tai xanh | mohoi | nghieng | nhinY
import { tron, clamp, lerp } from './but.js';
const GOC = { may: 0, nhuong: 0, mo: 1, nheo: 0, le: 0, khoc: 0, cong: 0.12, ha: 0, rong: 1, rang: 0, mep: 0, ma: 1, tai: 0, mohoi: 0, nghieng: 0, nhinY: 0, run: 0 };
const b = (o) => ({ ...GOC, ...o });
export const BIEUCAM = {
  thuong: b({}),
  vui: b({ may: 0.15, nhuong: 0.5, mo: 0.94, nheo: 0.45, cong: 1, ha: 0.5, rong: 1.4, ma: 1.4 }),
  cuoiguong: b({ may: 0.65, nhuong: 0.1, mo: 0.86, nheo: 0.1, cong: 0.62, rong: 1.1, mep: 0.5, nhinY: 0.25 }),
  buon: b({ may: 0.8, mo: 0.72, cong: -0.7, rong: 0.9, nhinY: 0.6, nghieng: 0.05, le: 0.25 }),
  khocnen: b({ may: 0.95, mo: 0.66, nheo: 0.5, le: 1, khoc: 0.55, cong: -0.85, rong: 0.8, rang: 0.35, ma: 1.3, run: 0.6, nhinY: 0.3 }),
  khocoa: b({ may: 1, nhuong: 0.2, mo: 0.05, nheo: 0.8, le: 1, khoc: 1, cong: -0.75, ha: 1.25, rong: 1.5, ma: 1.6, run: 1, nghieng: -0.04 }),
  gian: b({ may: -1, mo: 0.8, nheo: 0.35, cong: -0.6, rong: 1.05, rang: 0.5, ma: 1.25 }),
  so: b({ may: 0.95, nhuong: 0.8, mo: 1.14, cong: -0.4, ha: 0.24, rong: 0.85, ma: 0.4, tai: 0.35, mohoi: 0.8, run: 0.8 }),
  soc: b({ may: 0.35, nhuong: 1.3, mo: 1.28, cong: -0.05, ha: 0.95, rong: 0.85, ma: 0.35, tai: 0.3 }),
  nguong: b({ may: 0.5, nhuong: 0.2, mo: 0.74, cong: 0.42, rong: 0.72, ma: 2.1, nhinY: 0.75, nghieng: 0.09 }),
  met: b({ may: 0.45, mo: 0.48, cong: -0.22, ha: 0.08, rong: 0.85, ma: 0.7, nhinY: 0.45, nghieng: 0.06, mohoi: 0.3 }),
  om: b({ may: 0.7, mo: 0.36, cong: -0.35, ha: 0.12, rong: 0.8, ma: 0.7, tai: 0.85, mohoi: 1, nhinY: 0.3, nghieng: 0.05 }),
  nghingo: b({ may: -0.45, nhuong: 0.15, mo: 0.6, nheo: 0.4, cong: -0.2, rong: 0.8, mep: -0.8, nghieng: -0.05 }),
  lanhlung: b({ may: -0.25, mo: 0.62, cong: -0.06, rong: 0.85, ma: 0.35 }),
  thuong_yeu: b({ may: 0.45, nhuong: 0.25, mo: 0.8, nheo: 0.35, cong: 0.6, rong: 0.95, ma: 1.4, le: 0.3, nghieng: 0.06, nhinY: 0.2 }),
  canrang: b({ may: -0.35, mo: 0.42, nheo: 0.7, cong: -0.35, rong: 1.15, rang: 1, ma: 1.2, mohoi: 0.9, run: 0.7 }),
  binhthan: b({ may: 0.3, nhuong: 0.15, mo: 0.42, nheo: 0.3, cong: 0.42, rong: 0.9, ma: 0.8 }),
  quyet: b({ may: -0.55, mo: 0.9, nheo: 0.15, cong: -0.12, rong: 0.95, ma: 1 }),
};
// 6 hinh mieng: m (ngam), a, e, i, o, u → [ha, rong]
export const MIENG = { m: [0, 0.9], a: [0.85, 1.05], e: [0.5, 1.15], i: [0.26, 1.25], o: [0.68, 0.7], u: [0.34, 0.5] };
const nguyenAm = { a: 'a', ă: 'a', â: 'a', e: 'e', ê: 'e', i: 'i', y: 'i', o: 'o', ô: 'o', ơ: 'e', u: 'u', ư: 'i' };
// chu → hinh mieng: lay nguyen am chinh cua am tiet
export function hinhMieng(tu) { const s = tu.normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '').normalize('NFC').toLowerCase(); const v = [...s].filter((c) => nguyenAm[c]).map((c) => nguyenAm[c]); return v.length ? (v.length > 1 && 'ui'.includes(v[0]) ? v[1] : v[0]) : 'm'; }
// noi tu dong khi khong co loi: chuoi hinh mieng gia theo t
export function noiGia(t, seed = 0) { const i = Math.floor(t * 7.5 + seed * 3), k = t * 7.5 + seed * 3 - i, ds = 'amoeiamuemiaoum', q = (j) => MIENG[ds[(j * 7 + (j >> 2)) % ds.length]]; return tron(q(i), q(i + 1), clamp(k * 1.6)); }
// tron bieu cam: ten | {tu, den, k} | doi tuong so
export function layBC(x) { if (!x) return BIEUCAM.thuong; if (typeof x === 'string') return BIEUCAM[x] || BIEUCAM.thuong; if (x.tu) { const A = layBC(x.tu), B = layBC(x.den), o = {}; for (const i in GOC) o[i] = lerp(A[i], B[i], x.k); return { ...o, ...(x.them || {}) }; } return { ...GOC, ...(x.goc ? layBC(x.goc) : {}), ...x }; }
