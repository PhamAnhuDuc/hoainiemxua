// dam.js — dam dong 8–60 nguoi: vai ngau nhien, lech pha, xa thi nho + it chi tiet (ve san vao o nho, tranh ve lai moi khung).
// dam(g, { n, x0, x1, y0, y1, s0, s1, seed, vai: [...], the: [...] | ten, bc, t, huong, di }) — y0 = hang xa nhat, y1 = hang gan nhat.
import { rng, lerp, TAU, clamp, mix } from './but.js';
import { nguoi, chuanVai, QUANG } from './nguoi.js';
import { layThe } from './the.js';
import { VAI, vai } from './vai.js';
const NHO = new Map(), MAUAO = ['#7a5a40', '#8a5a3e', '#5d6b52', '#4f5f73', '#6b4a52', '#94714a', '#59483f', '#7d6a4c'];
export function bienThe(ten, r) { // doi mat, da, mau ao cho dan thuong khac nhau
  const v = VAI[ten] || VAI.cungnu, p = (a) => a[Math.floor(r() * a.length)], dan = v.nhom === 'danthuong' || v.nhom === 'thanphan', bo = {};
  if (dan) for (const b in v.bo) { const B = v.bo[b], q = p(MAUAO); bo[b] = B.ao && !['tran', 'yem', 'sari'].includes(B.ao.k) && b !== 'le' && b !== 'tang' ? { ...B, ao: { ...B.ao, mau: mix(B.ao.mau || '#7a5a40', q, 0.75) }, tt: r() < 0.25 ? 'cu' : r() < 0.2 ? 'va' : B.tt } : B; }
  const tr = (v.tuoi ?? 30) < 14; return vai(ten, { ...(dan ? { bo } : {}), mat: p(['tron', 'xoan', 'vuong', 'dai', 'bau']), kmat: p(['to', 'hat', 'xech', 'cup']), mui: p(['tron', 'nhon', 'be', 'nho']), da: typeof v.da === 'string' ? v.da : clamp((v.da ?? 2) + Math.floor(r() * 3) - 1, 0, 5), tuoi: tr ? v.tuoi : (v.tuoi ?? 30) + Math.floor(r() * 14 - 6), dang: v.dang || p(['vua', 'vua', 'gay', 'dam', 'thap', 'cao']) });
}
export function xepDam(o) {
  const r = rng((o.seed || 1) * 7919), n = o.n || 12, ds = [], hang = Math.max(1, Math.round(Math.sqrt(n / (o.det || 3.2)))), moi = Math.ceil(n / hang);
  for (let h = 0, i = 0; h < hang; h++) for (let j = 0; j < moi && i < n; j++, i++) { const k = hang === 1 ? 1 : h / (hang - 1), q = Array.isArray(o.vai) ? o.vai[Math.floor(r() * o.vai.length)] : o.vai || 'cungnu', th = Array.isArray(o.the) ? o.the[Math.floor(r() * o.the.length)] : o.the || 'dung'; ds.push({ i, k, x: lerp(o.x0, o.x1, (j + 0.5 + (h % 2 ? 0.25 : -0.25) + (r() - 0.5) * (o.loan ?? 0.45)) / moi), y: lerp(o.y0, o.y1, k) + (r() - 0.5) * 8, s: lerp(o.s0 ?? 0.45, o.s1 ?? 0.8, k), v: chuanVai(bienThe(q, r)), the: th, pha: r() * 9, xoay: (r() - 0.5) * 1.1, lat: o.huong || (r() < 0.5 ? 1 : -1), bo: o.bo }); }
  return ds.sort((a, b) => a.y - b.y);
}
const F = 10;   // nguoi xa: 10 hinh / giay la du
export function dam(g, o) {
  const id = 'd' + (o.seed || 1) + '|' + (o.n || 12) + '|' + [].concat(o.vai || '').join() + '|' + [].concat(o.the || '').join(); let ds = NHO.get(id); if (!ds) { ds = xepDam(o); if (NHO.size > 200) NHO.clear(); NHO.set(id, ds); }
  const t = o.t || 0; for (const d of ds) {
    const tt = t + d.pha, xa = d.s < 0.5 && o.nhanh !== 0, m = { bc: Array.isArray(o.bc) ? o.bc[d.i % o.bc.length] : o.bc || 'thuong', xoay: o.nhin == null ? d.xoay : clamp((o.nhin - d.x) / 420, -0.95, 0.95) * d.lat, noi: o.noi && (d.i * 7 + Math.floor(t * 1.4)) % 5 === 0 ? [0.5 + 0.5 * Math.sin(t * 17 + d.i), 1] : null };
    const ve = (g, tt) => nguoi(g, d.v, { ...layThe(d.the, tt, { pha: o.di ? tt * 4.4 : undefined }), lat: d.lat }, { ...m, bo: d.bo }, tt), x = d.x + (o.di ? QUANG * d.v.kb * d.s * (tt * 4.4) / Math.PI * d.lat - (o.lui || 0) : 0);
    g.save(); g.translate(x, d.y);
    if (o.bong !== 0) { g.save(); g.globalAlpha *= 0.26; g.fillStyle = '#2a1430'; g.beginPath(); g.ellipse(6 * d.s, 0, 52 * d.s * d.v.kb, 11 * d.s, 0, 0, TAU); g.fill(); g.restore(); }
    if (xa) { // ve vao o nho theo chu ky 3 giay, dung lai cho moi khung
      const M = g.getTransform(), sc = Math.max(0.2, Math.hypot(M.a, M.b)) * d.s, W = Math.ceil(190 * sc) * 2, H = Math.ceil(400 * sc), fr = Math.floor((tt % 3) * F), key = id + d.i + '|' + fr + '|' + Math.round(sc * 200) + JSON.stringify(m); let c = NHO.get(key);
      if (!c) { c = new OffscreenCanvas(W, H); const q = c.getContext('2d'); q.scale(sc, sc); q.translate(W / 2 / sc, 370); ve(q, fr / F); if (NHO.size > 3000) NHO.clear(); NHO.set(id, ds); NHO.set(key, c); }
      g.drawImage(c, -W / 2 / sc * d.s, -370 * d.s, W / sc * d.s, H / sc * d.s);
    } else { g.scale(d.s, d.s); ve(g, tt); }
    g.restore();
  }
}
