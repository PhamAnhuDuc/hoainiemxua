// soi.js — so ghi cua khung hinh dang ve (kiem.mjs doc) + ban phan vai cua tap (story.vai).
import { E } from '/engine/core.js';
import { VAI, vai, mocTuoi } from './vai.js'; import { chuanVai } from './nguoi.js';
export const SOI = { mat: [], vat: [], di: [], loi: [] };   // khung mat, khung vat chinh, chan nguoi dang di, loi khai bao
export const xoaSoi = (HOP) => { SOI.mat.length = SOI.vat.length = SOI.di.length = 0; HOP.length = 0; };
export const loi = (s) => { if (!SOI.loi.includes(s)) { SOI.loi.push(s); console.error('KIEP ' + s); } };
// vai: 'nongdan' | ten trong story.vai | { tu: 'linhthu', tuoi, da, bo... } | { moc: 'linh', tuoi: 34, bo, ... }
const nho = new Map();
export function layVai(x) {
  const k = typeof x === 'string' ? x : JSON.stringify(x); if (nho.has(k)) return nho.get(k); const kb = E.story?.vai || {}; let v;
  if (typeof x === 'string') v = kb[x] ? layVai({ ten: x, ...kb[x] }) : VAI[x] || (loi('thieu vai "' + x + '"'), VAI.nongdan);
  else if (x.moc) { const { moc, tuoi, ...s } = x; v = mocTuoi(moc, tuoi ?? 20, s); } else if (x.goi) { const { goi, ...s } = x; const g = { ...(kb[goi] || {}) }; v = layVai({ ten: goi, ...g, ...s }); } else { const { tu, ...s } = x; if (!VAI[tu]) loi('thieu vai "' + tu + '"'); v = vai(VAI[tu] ? tu : 'nongdan', s); }
  v = chuanVai(v._ok ? v : { ...v }); nho.set(k, v); return v;
}
