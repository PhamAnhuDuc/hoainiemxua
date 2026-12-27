// dau.js — ghep dau: toc sau, mu sau, mat, tai, toc truoc, mu truoc. Goc ve o cam-co (0,0).
import { chopTu, liecTu, lerp, clamp, mix, ell, net, GHI } from './but.js';
import { matTruoc, matNghieng, matSau, taiNghieng } from './mat.js';
import { SAU, TRUOC } from './toc.js';
import { MU } from './mu.js';
import { layBC } from './bieucam.js';
// m: { bc: ten bieu cam | {tu, den, k} | so, goc: 'tr'|'ng'|'lg', xoay -1..1, nghieng, nhin: [x,y], noi: [ha, rong] | null, chop, lac (do lac toc / tua tre theo than) }
export function chuanMat(v, m = {}, t = 0) {
  const b = layBC(m.bc), run = b.run * Math.sin(t * 31 + (v.seed || 0)) * 0.012, [lx, ly] = liecTu(t, v.seed || 0), n = m.nhin || [lx, ly];
  return { ...b, goc: m.goc || 'tr', xoay: clamp(m.xoay || 0, -1, 1), nghieng: (m.nghieng || 0) + b.nghieng + Math.sin(t * 1.3 + (v.seed || 0)) * 0.012 + run, nhin: [n[0], n[1] + b.nhinY], chop: m.chop ?? chopTu(t, v.seed || 0), noiH: m.noi ? m.noi[0] : 0, noiR: m.noi ? m.noi[1] : 1, lac: m.lac ?? Math.sin(t * 1.7 + (v.seed || 0)) * 1.2, tLe: t };
}
export function dau(g, v, m0, t) {
  const m = m0.nhin && 'chop' in m0 && 'tLe' in m0 ? m0 : chuanMat(v, m0, t), gn = m.goc, X = gn === 'tr' ? m.xoay * 13 : 0, mu = MU[v.mu] || MU.khong, sau = SAU[v.toc?.sau] || SAU.gon, tr = TRUOC[v.toc?.truoc] || TRUOC.regiua, L = m.lac;
  const v2 = { ...v, cheTai: mu.cheTai || v.cheTai, bongTran: v.toc?.truoc === 'troc' || v.toc?.truoc === 'traidao' ? (mu.cheTran || 0) : mu.cheTran || 1 };
  const toc = (f) => { if (mu.giauToc) return; if (mu.catToc == null) return f(); g.save(); g.beginPath(); g.rect(-200, mu.catToc, 400, 500); g.clip(); f(); g.restore(); };   // mu che dinh dau thi toc khong loi ra tren mu
  g.save(); g.rotate(m.nghieng); g.translate(0, -46); if (GHI.mat && m0.phan !== 'sau') GHI.mat(g.getTransform(), X);
  if (gn !== 'lg' && m0.phan !== 'truoc') { mu.sau && mu.sau(g, v, gn, X, L, t); toc(() => sau(g, v, gn, m.xoay, L)); }
  if (m0.phan === 'sau') return g.restore();   // toc sau + khan sau ve truoc than de khong de len nguc
  if (gn === 'tr') matTruoc(g, v2, m); else if (gn === 'ng') matNghieng(g, v2, m); else { matSau(g, v2); }
  if (gn === 'lg') { toc(() => sau(g, v, gn, 0, L)); }
  if (v.kinh && gn !== 'lg') for (const s of gn === 'ng' ? [1] : [-1, 1]) { const x = gn === 'ng' ? 22 : X * 1.1 + s * 21; g.strokeStyle = '#2b1a15'; g.lineWidth = 3.2; g.stroke(ell(x, 3, gn === 'ng' ? 10 : 15, 15)); g.save(); g.globalAlpha *= 0.14; g.fillStyle = '#fff'; g.fill(ell(x, 3, 14)); g.restore(); if (s > 0) net(g, gn === 'ng' ? [[12, 1], [-10, 2]] : [[X * 1.1 - 6, 2], [X * 1.1, 0], [X * 1.1 + 6, 2]], 2.6); }
  toc(() => tr(g, v, gn, X, L, t));
  if (gn === 'ng' && !v2.cheTai) taiNghieng(g, v, L);
  mu.truoc(g, v, gn, X, L, t); if (gn === 'lg' && mu.sau) mu.sau(g, v, gn, X, L, t);
  g.restore();
}
