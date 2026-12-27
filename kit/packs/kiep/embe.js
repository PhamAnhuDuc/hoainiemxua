// embe.js — em be quan ta. Goc = giua bung, dau ve phia -x.
import { INK, curve, kh, net, toi } from './but.js';
import { dau } from './dau.js';
import { trongVai } from './vai_van.js';
export function emBe(g, v = {}, t = 0, m = {}) { const c = v.ta || { mau: '#d98a6a', van: 'cham', vanC: '#f3dfc0' }, h = Math.sin(t * 2.2) * 0.8; kh(g, curve([[-24, -20], [4, -22 - h], [34, -14], [44, 0], [34, 13], [4, 19], [-24, 17], [-32, 0]]), c.mau, (g) => { trongVai(g, c, '', [-40, -26, 50, 24]); g.fillStyle = 'rgba(42,20,48,.22)'; g.fillRect(-40, 7, 100, 20); net(g, [[-20, -18], [0, -2], [-14, 16]], 2, INK, 0.5); net(g, [[6, -20], [22, -2], [14, 16]], 2, INK, 0.4); }, 3.8); g.save(); g.translate(-22, 0); g.rotate(-1.12); g.scale(0.5, 0.5); dau(g, { ten: 'be', tuoi: 0, gia: 0, da: v.da ?? 0, mat: 'bau', kmat: 'to', kmay: 'ngan', kmieng: 'nho', toc: { sau: 'khong', truoc: 'traidao' }, seed: 3 }, { bc: 'binhthan', chop: 0.05, ...m }, t); g.restore(); }
