// nam.js — nguoi NAM (nam nghieng nhin ra, ngu, om): dau o ben trai tren goi, chan duoi ra +x, dap chan hoac khong. Goc = mat giuong, giua nguoi.
import { INK, curve, ell, kh, gop, net, toi, sang, lerp } from './but.js';
import { tay } from './tay.js';
import { trongVai, mauVai } from './vai_van.js';
import { banChan } from './ao.js';
import { nang } from './ben.js';
// p: { chan: {mau, van, vanC} | null, dap: 0..1 (dap toi dau), goiDau: mau goi, co: co quap 0..1, tayT, tayP, khanTran }
export function nguoiNam(g, v, bo, p, m, t, veDau, chi) {
  const tho = Math.sin(t * 1.5 + v.seed) * 2.2, q = v.bungR || 0, co = p.co ?? 0.4, coChi = (x) => !chi || chi === x, vai = [-78, -36], hong = [4, -30], goi = [lerp(62, 48, co), lerp(-24, -40, co)], cot = [lerp(118, 84, co), -11], mA = mauVai(bo.ao, bo.tt);
  if (coChi('than')) {
    if (p.goiDau !== 0) kh(g, curve([[-172, -4], [-176, -20], [-166, -32], [-100, -32], [-90, -20], [-94, -4], [-130, 0]]), p.goiDau || '#b9695a', (g) => { trongVai(g, { mau: p.goiDau || '#b9695a', van: 'hoivan', vanC: '#e9c58a' }, '', [-180, -34, -88, 2]); g.fillStyle = 'rgba(42,20,48,.25)'; g.fillRect(-180, -10, 100, 14); }, 4);
    const cT = [hong, goi, cot]; const mD = mauVai(bo.duoi?.mau ? bo.duoi : { mau: '#efe3cd' }, bo.tt); gop(g, [nang([hong[0], hong[1] + 6], [goi[0], goi[1] + 8], 15, 13), nang([goi[0], goi[1] + 8], [cot[0] - 4, cot[1]], 13, 10)], toi(mD, 0.16), null, 2.8); gop(g, [nang(hong, goi, 17, 14), nang(goi, cot, 14, 11)], mD, (g) => trongVai(g, bo.duoi || {}, bo.tt, [-20, -70, 140, 4]), 2.8);
    g.save(); g.translate(cot[0] + 7, cot[1]); g.rotate(-1.35); banChan(g, v, { ...bo, chan: { k: 'dat' } }, 0, 6, 1); g.restore();
    kh(g, curve([[-96, -46], [-74, -58 - tho * 0.6], [-30, -56 - tho - q * 0.7], [10, -50 - q * 0.2], [34, -42], [40, -14], [10, -6], [-50, -5], [-92, -10], [-104, -28]]), mA, (g) => { trongVai(g, bo.ao, bo.tt, [-110, -70, 50, 0]); g.save(); g.globalAlpha *= 0.5; g.fillStyle = toi(mA, 0.36); g.fillRect(-110, -20, 170, 30); g.restore(); net(g, [[-40, -50], [-30, -30], [-38, -12]], 2, INK, 0.4); net(g, [[6, -48], [14, -28], [8, -10]], 2, INK, 0.4); });
    g.save(); g.translate(-92, -30); g.rotate(-1.18 + (p.nghiengDau || 0)); g.translate(0, 4); veDau(g, m); if (p.khanTran) { g.save(); g.scale(v.kd / v.kb, v.kd / v.kb); g.translate(0, -46); kh(g, curve([[-34, -34], [0, -42], [34, -34], [36, -18], [0, -23], [-36, -18]]), '#eef0ea', (g) => { net(g, [[-30, -26], [0, -32], [30, -26]], 1.8, INK, 0.35); g.fillStyle = 'rgba(90,120,150,.25)'; g.fillRect(-40, -24, 80, 10); }, 3); g.restore(); } g.restore();
  }
  if (coChi('truoc') && p.tayT && !p.tayTren) tay(g, v, bo, [-74, -34], p.tayT, p.gapT ?? 1, { kin: 1, ban: p.banT || 'buong', co: p.coT });
  if (coChi('than') && p.chan) { const d = lerp(20, -74, p.dap ?? 0.8), c = p.chan; kh(g, curve([[d, -8], [d - 5, -34], [d + 6, -60 - tho], [d + 46, -62 - tho - q * 0.6], [30, -58 - q * 0.3], [goi[0], goi[1] - 24], [goi[0] + 34, goi[1] - 6], [cot[0] + 20, -30], [cot[0] + 32, -8], [cot[0] + 24, 1], [30, 4], [d + 10, 3]]), c.mau, (g) => { trongVai(g, c, c.tt, [d - 10, -90, cot[0] + 40, 6]); g.save(); g.globalAlpha *= 0.5; g.fillStyle = toi(c.mau, 0.36); g.fillRect(d - 20, -16, 300, 30); g.restore(); net(g, [[d + 30, -58], [d + 38, -30], [d + 26, -6]], 2.2, INK, 0.42); net(g, [[goi[0] - 20, goi[1] - 12], [goi[0] - 8, -20], [goi[0] - 18, -4]], 2.2, INK, 0.42); net(g, [[goi[0] + 24, goi[1]], [goi[0] + 30, -8]], 2, INK, 0.4); g.strokeStyle = c.lot || sang(c.mau, 0.5); g.lineWidth = 13; g.stroke(curve([[d, -6], [d - 5, -34], [d + 6, -62 - tho]], false)); }); }
  if (coChi('truoc')) { if (p.tayT && p.tayTren) tay(g, v, bo, [-74, -34], p.tayT, p.gapT ?? 1, { kin: 1, ban: p.banT || 'buong', co: p.coT }); if (p.tayP) tay(g, v, bo, [-66, -28], p.tayP, p.gapP ?? 1, { kin: 1, ban: p.banP || 'buong', co: p.coP }); p.vatTren && p.vatTren(g); }
}
