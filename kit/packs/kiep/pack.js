// pack.js — bo phong cach "kiep": "Neu ban sinh ra la..." hoat hinh 2D chibi vien nau, tieng Viet, 16:9. Thuan code, CPU.
// Nguoi: nguoi(g, vai, layThe('ten', t), { bc, xoay, goc }, t). Di chuyen: x = x0 + diToi(vai, tyLe, pha) va layThe('diben', t, { pha }).
import { STYLES, E } from '/engine/core.js';
import { phuDe, HOPCHU } from './chu.js';
import { SOI } from './soi.js'; import { GHI } from './but.js';
export * from './but.js';
export * from './anhsang.js';
export { DIENANH, buiSang, luongSang, bienMay, mepMo } from './dienanh.js';
export * from './chuyendong.js';
export * from './vocong.js';
export * from './quandoi.js';
export * from './vietsu-aulac.js';
export * from './vietsu-tran.js';
import './tuongnhantran.js';
export * from './vietsu-le.js';
export * from './cotich.js';
export { nguoi, chuanVai, boCua, diToi, theoTuoi, DANG, QUANG } from './nguoi.js';
export { VAI, vai, themVai, NHOM, DOI as DOI_NGUOI, mocTuoi, themDoiNguoi } from './vai.js';
export { THE, DS_THE, layThe, themThe, tronThe, nhipBuoc } from './the.js';
export { DOI, veDoi, themDoi } from './doi.js';
export { BIEUCAM, MIENG, hinhMieng, noiGia, layBC } from './bieucam.js';
export { VAT, vat, themVat, vanGo, que } from './vat.js';
export { MU, themMu, non } from './mu.js';
export { themToc } from './toc.js';
export { VAN, DS_VAN, themVan } from './vai_van.js';
export { PHU, themPhu } from './ao.js';
export { CAN, DS_CAN, can, tayCan, themCan } from './can.js';
export { dam, xepDam } from './dam.js';
export { emBe } from './embe.js';
export { veCanh, themCanh, CANH, DS_CANH, cho, GIO, denNguoi, xoaKho } from './may.js';
export { d, dd, cv, v, vd, khoi, CU, MOI, DEM, NGAY, goc4, muaO, tranGo, cotTru } from './dung.js';
export { conVat, VATSONG, DS_CONVAT, themConVat, buocVat } from './convat.js';
export { cay, DS_CAY, themCay } from './cay.js';
export { VATGAN, themVatGan, canVat, canhVat } from './vatgan.js';
export { themHoang } from './hoang.js';
import './do2.js'; import './do3.js'; import './do4.js'; import './do5.js'; import './do6.js'; import './do7.js';
import './canh-cung1.js'; import './canh-cung2.js'; import './canh-lang.js'; import './canh-pho.js'; import './canh-nui.js'; import './canh-loan.js'; import './canh-phap.js'; import './canh-donga.js'; import './canh-xa.js'; import './canh-deo.js';
import './vohiep.js'; import './canh-vohiep.js'; import './canh-monphai.js'; import './canh-coc.js'; import './taydu.js'; import './canh-taydu.js'; import './vocong.js'; import './chuyendong.js'; import './vietsu-aulac.js'; import './quandoi.js'; import './vietsu-tran.js'; import './vietsu-le.js'; import './cotich.js';
export { DOHOA, themDoHoa, NOI, themNoi } from './dohoa.js';
export { nhan, thoai, bangNam, oDem, phuDe, chu, xuongDong, rongChu } from './chu.js';
export { layVai, SOI } from './soi.js';
export { DSMAY, CO_DI } from './mau.js';
export { thumb } from './thumb.js';
import { napFontThumb } from './thumb.js';
import './them.js';

const css = (h) => new Promise((r) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/node_modules/@fontsource/' + h; l.onload = l.onerror = r; document.head.append(l); });
export async function init(E) {
  await Promise.all([600, 700, 800].map((w) => css(`be-vietnam-pro/${w}.css`)));
  await Promise.all([600, 700, 800].map((w) => document.fonts.load(`${w} 40px "Be Vietnam Pro"`, 'ẾạưđĐ abc')));
  await napFontThumb();
  if (!E.cfg.captionStyle) E.cfg.captionStyle = 'kiep'; if (E.cfg.bars == null) E.cfg.bars = 'none'; window.__kiep = () => ({ chu: HOPCHU.map((x) => ({ ...x })), mat: SOI.mat.slice(), vat: SOI.vat.slice(), di: SOI.di.slice(), loi: SOI.loi.slice(), tay: (GHI.tay || []).slice() });
  STYLES.kiep = { name: 'Kiep', tint: null, grade: { lift: [0, 0, 0], gain: [255, 255, 255], contrast: 1, sat: 1, vignette: 0, grain: 0 } };
  E.cfg.style = 'kiep';
}
// phu de ca cau, chia khuc theo dau cau, toi da 2 dong. story.hien: { 'cach doc': 'chu dung tren hinh' }
const nhoCau = new Map(), nz = (x) => x.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
function chiaCau(l, ws) {
  if (nhoCau.has(l.id)) return nhoCau.get(l.id); const W = l.text.split(/\s+/).filter((x) => nz(x)), tk = (W.length === ws.length ? W : ws.map((w) => w.w)).map((s, i) => ({ s, i, j: i }));
  for (const [a, b] of Object.entries(E.story.hien || {})) { const q = a.split(/\s+/).map(nz); for (let i = 0; i + q.length <= tk.length; i++) if (q.every((x, k) => nz(tk[i + k].s) === x)) { const cuoi = tk[i + q.length - 1], dc = cuoi.s.match(/[.,;:!?…"”]+$/)?.[0] || '', dd = tk[i].s.match(/^["“]+/)?.[0] || ''; tk.splice(i, q.length, { s: dd + b + dc, i: tk[i].i, j: cuoi.j }); } }
  const K = []; let c = [], n = 0; tk.forEach((x, i) => { c.push(x); n += x.s.length + 1; const het = i === tk.length - 1, con = tk.slice(i + 1).reduce((s, y) => s + y.s.length + 1, 0); if (het || (/[.!?…;:]["”]?$/.test(x.s) && n > 14) || (/[,]$/.test(x.s) && n > 34 && con > 12) || (n > 74 && con > 14)) { K.push({ s: c.map((y) => y.s).join(' '), a: c[0].i, b: c.at(-1).j }); c = []; n = 0; } }); nhoCau.set(l.id, K); return K;
}
export function captions(g, ws0, idx, t) { const l = E.lines.find((q) => t >= q.start && t <= q.end); if (!l) return; const ws = ws0.filter((w) => w.t < l.end - 0.005), K = chiaCau(l, ws), k = [...K].reverse().find((x) => t >= (ws[x.a]?.t ?? l.start) - 0.05) || K[0]; if (k) phuDe(g, k.s.replace(/\[[^\]]*\]\s*(\.\.\.)?\s*/g, '')); }
