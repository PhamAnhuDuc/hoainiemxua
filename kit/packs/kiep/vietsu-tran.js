// vietsu-tran.js — thoi Tran (1225–1400): Bach Dang, khang Nguyen Mong, hoi nghi Dien Hong, Yen Tu.
// Tu lieu: references/tu-lieu-vietsu.md
import { TAU, INK, curve, ell, R, poly, kh, net, mix, toi, sang, lerp, clamp, rng, lg, rg, em } from './but.js';
import { themVat, vat, VAT, vanGo } from './vat.js';
import { themVatGan } from './vatgan.js';
import { themCan, tayCan } from './can.js';
import { themConVat, conVat } from './convat.js';
import { themThe } from './the.js';
import { themDoi } from './doi.js';
import { BIEUCAM } from './bieucam.js';
import { themVai } from './vai.js';
import { themMu } from './mu.js';
import { themPhu, beRong } from './ao.js';
import { themDoHoa, themNoi } from './dohoa.js';
import { themCanh, M } from './may.js';
import { go, cot, tuongVua, tuongGach, vachGo, reu, coBui, sanGach, sanGo, sanDat, sanDaLat, sanCo, duongMon, matNuoc, songNuoc } from './chatlieu.js';
import { hop, mai, bacThem } from './nha.js';
import { cay, bui, hangCay, luyTre, tan, lua } from './cay.js';
import { nguoiXa } from './do5.js';
import { chuHan } from './do.js';
import { d, dd, cv, v, vd, goc4, tranGo, CU, MOI, DEM, NGAY } from './dung.js';
import { datDap, daTang } from './vietsu-aulac.js';
import { muTru, muaTen, rungGiao, tuongKhien, buiTran, coBay, bongXungTran, khoiLua, toeLua, linhTruoc, hangTruoc } from './quandoi.js';

const T = themVat, GO2 = '#6b4a30', THEP = '#c6ced4', SON = '#8a2f28', VANG = '#c9a03a', LAM = '#2f4f6a';

// ======================= 1. DO VAT =======================
T('coctran', (g, o = {}) => { const h = o.cao || 300;                  // coc go boc sat cam long song
  net(g, [[0, 0], [-6, -h]], 22, INK); net(g, [[0, 0], [-6, -h]], 16, '#5a4028'); net(g, [[-3, -h * 0.4], [-5, -h * 0.9]], 4, '#7a5a3c', 0.7);
  kh(g, curve([[-6, -h, 1], [10, -h - 34], [-20, -h - 30, 1]]), '#6a6a66', null, 2.8);
  kh(g, R(-14, -h * 0.72, 20, 14, 2), '#59595a', null, 2.2);
  for (let i = 0; i < 3; i++) { const y = -h * (0.2 + i * 0.22); g.globalAlpha = 0.5; net(g, [[-12, y], [10, y - 3]], 2.4, '#3f6a58'); g.globalAlpha = 1; } });
T('thuyenchientran', (g, o = {}) => { const L = o.dai || 460, t = o.t || 0, q = Math.sin(t * 0.9) * 3;   // thuyen chien mui cong, mai cheo
  g.save(); g.translate(0, q); g.rotate(Math.sin(t * 0.7) * 0.012);
  kh(g, curve([[-L / 2, -30, 1], [-L * 0.56, -92], [-L * 0.42, -60], [-L * 0.2, -44], [0, -40, 1], [L * 0.2, -44], [L * 0.42, -62], [L * 0.56, -100], [L / 2, -26, 1], [L * 0.36, 34], [-L * 0.36, 34]]), '#6a4a2e', (g) => {
    vanGo(g, -L / 2, -40, L, 72, '#6a4a2e', 4, 2.6); net(g, [[-L * 0.46, -18], [L * 0.46, -18]], 6, '#4a3220', 0.8); net(g, [[-L * 0.44, 8], [L * 0.44, 8]], 5, SON, 0.75); }, 4);
  kh(g, curve([[-L * 0.56, -92, 1], [-L * 0.62, -124], [-L * 0.48, -118, 1]]), SON, null, 2.6);
  for (let i = 0; i < 7; i++) { const x = -L * 0.34 + i * L * 0.113, a = 0.7 + Math.sin(t * 2.6 + i * 0.5) * 0.3; g.save(); g.translate(x, -6); g.rotate(a); net(g, [[0, 0], [0, 76]], 6, GO2); kh(g, ell(0, 84, 8, 17), GO2, null, 2.2); g.restore(); }
  if (!o.khongBuom) { net(g, [[0, -40], [0, -300]], 11, GO2);
    kh(g, curve([[6, -288, 1], [92 + Math.sin(t * 1.3) * 10, -258], [96, -120], [6, -96, 1]]), '#d8cdb0', (g) => { for (let i = 0; i < 5; i++) net(g, [[8, -272 + i * 36], [86, -248 + i * 32]], 3, '#b8ad92', 0.7); }, 3.2);
    kh(g, R(-30, -330, 60, 34, 3), o.coMau || SON, (g) => { g.fillStyle = o.coChuMau || VANG; g.font = '700 26px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.co === 0 ? '' : (o.co || '陳'), 0, -313); }, 2.6); }
  g.restore(); });
T('gayvanthuong', (g, o = {}) => { const L = o.dai || 320; net(g, [[0, 0], [0, -L]], 7, GO2);   // van thuong (giao dai nha Tran)
  kh(g, curve([[0, -L - 70, 1], [12, -L - 26], [10, -L + 4, 1], [-10, -L + 4, 1], [-12, -L - 26]]), THEP, (g) => net(g, [[0, -L - 62], [0, -L]], 2.4, '#8d969c', 0.85), 3.2);
  kh(g, curve([[-10, -L + 4, 1], [-26, -L + 22], [-8, -L + 20, 1]]), THEP, null, 2.4);
  kh(g, R(-9, -L + 6, 18, 12, 2), VANG, null, 2); for (let i = 0; i < 5; i++) net(g, [[-6 + Math.sin(i) * 7, -L + 18], [-10 + Math.sin(i * 2) * 12, -L + 52]], 2.6, SON); });
T('khiendamay', (g, o = {}) => { const w = o.w || 130, h = o.h || 132;    // khien da may hinh chu nhat vat goc
  kh(g, curve([[-w / 2, -h, 1], [w / 2, -h, 1], [w / 2, h * 0.46, 1], [0, h * 0.62], [-w / 2, h * 0.46, 1]]), o.mau || '#7a4a2a', (g) => {
    net(g, [[-w / 2, -h * 0.5], [w / 2, -h * 0.5]], 5, VANG, 0.8); net(g, [[-w / 2, h * 0.08], [w / 2, h * 0.08]], 5, VANG, 0.8);
    kh(g, ell(0, -h * 0.2, w * 0.2, w * 0.2), VANG, (g) => kh(g, ell(0, -h * 0.2, w * 0.08), '#7a4a2a', null, 1.4), 2.4); }, 3.4); });
T('batsat', (g, o = {}) => { const r0 = o.r || 44; kh(g, ell(0, 0, r0, r0 * 0.46), '#8d969c', (g) => kh(g, ell(0, -2, r0 * 0.7, r0 * 0.3), '#6f7880', null, 2), 3); });
T('hichtuongsi', (g, o = {}) => { const w = o.w || 150, h = o.h || 200;  // cuon hich
  kh(g, R(-w / 2, -h, w, h, 3), '#e6dcbc', (g) => { for (let i = 0; i < 6; i++) net(g, [[-w / 2 + 16 + i * (w - 34) / 5, -h + 18], [-w / 2 + 16 + i * (w - 34) / 5, -16]], 2.4, '#5a4030', 0.5); }, 3.2);
  kh(g, R(-w / 2 - 8, -h - 12, w + 16, 14, 4), SON, null, 2.6); kh(g, R(-w / 2 - 8, -4, w + 16, 14, 4), SON, null, 2.6); });
T('tambaidienhong', (g, o = {}) => { const h = o.cao || 150;              // the bai hoi nghi
  kh(g, curve([[-40, 0, 1], [-40, -h * 0.82], [0, -h, 1], [40, -h * 0.82], [40, 0, 1]]), '#8a6a3a', (g) => { vanGo(g, -38, -h, 76, h, '#8a6a3a', 5, 2.2); g.fillStyle = SON; g.font = '700 30px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('戰', 0, -h * 0.46); }, 3.4); });
T('chamchuhai', (g, o = {}) => { const s = o.s2 || 1;                    // chu "Sat That" cham tren canh tay
  g.save(); g.scale(s, s); g.globalAlpha = 0.85; g.fillStyle = '#2f4a5a'; g.font = '700 22px serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('殺', 0, -12); g.fillText('韃', 0, 14); g.restore(); });
T('ducngua', (g, o = {}) => { kh(g, R(-56, -40, 112, 40, 5), GO2, (g) => vanGo(g, -54, -38, 108, 36, GO2, 4, 2), 3); for (let i = 0; i < 3; i++) kh(g, ell(-30 + i * 30, -46, 12, 8), '#9a8a6a', null, 2); });
T('loimoc', (g, o = {}) => { const w = o.w || 220; kh(g, R(-w / 2, -28, w, 28, 3), '#7a6a4e', null, 3); for (let i = 0; i < Math.round(w / 40); i++) net(g, [[-w / 2 + 20 + i * 40, -28], [-w / 2 + 20 + i * 40, -78]], 8, '#6b5a3c'); });

// ======================= 2. CON VAT =======================
themConVat('nguatran', (g, o = {}) => { conVat(g, 'ngua', 0, 0, { ...o, s: 1, lat: 0 });
  kh(g, curve([[-58, -258, 1], [2, -266], [44, -254, 1], [42, -192, 1], [-6, -182], [-60, -190, 1]]), SON, (g) => { net(g, [[-62, -202], [48, -202]], 6, VANG, 0.8); net(g, [[-62, -254], [48, -254]], 5, VANG, 0.7); }, 3.2);
  kh(g, curve([[-28, -264, 1], [-20, -290], [2, -296, 1], [24, -290], [32, -264, 1], [16, -256], [-14, -256]]), '#6b4528', null, 3);
  net(g, [[44, -258], [88, -240], [106, -226]], 4, '#4a3524'); kh(g, ell(98, -230, 6), VANG, null, 1.8);
  kh(g, curve([[96, -236, 1], [118, -228], [124, -214, 1], [104, -216]]), '#4a3524', null, 2.2); });

// ======================= 3. MU, PHU =======================
themMu('mudauhotran', { truoc(g, v) { const c = v.muC || '#2a2a30';     // mu dau ho (mu vai cua quan Tran)
  kh(g, curve([[-44, -46, 1], [-46, -82], [0, -100, 1], [46, -82], [44, -46, 1]]), c, (g) => { net(g, [[-44, -62], [44, -62]], 3.4, sang(c, 0.18), 0.7); }, 3.4);
  kh(g, R(-48, -50, 96, 13, 4), toi(c, 0.2), null, 2.8);
  for (const s of [-1, 1]) kh(g, curve([[s * 42, -70, 1], [s * 76, -64], [s * 94, -52, 1], [s * 74, -44], [s * 44, -50, 1]]), c, (g) => net(g, [[s * 48, -56], [s * 86, -52]], 2.4, sang(c, 0.22), 0.7), 2.8); } });
themMu('mutrutran', { truoc(g, v) { const c = v.muC || '#8d969c';        // mu tru chop nhon co giap co
  kh(g, curve([[-42, -46, 1], [-40, -82], [0, -108, 1], [40, -82], [42, -46, 1]]), c, (g) => { for (let i = 0; i < 3; i++) net(g, [[-38 + i * 2, -58 - i * 16], [38 - i * 2, -58 - i * 16]], 2.6, toi(c, 0.3), 0.6); }, 3.4);
  net(g, [[0, -108], [0, -132]], 5, VANG); kh(g, curve([[0, -134, 1], [8, -156], [0, -176, 1], [-8, -156]]), SON, null, 2.2);
  kh(g, R(-46, -50, 92, 12, 3), VANG, null, 2.6);
  for (const s of [-1, 1]) kh(g, curve([[s * 40, -48, 1], [s * 56, -42], [s * 58, -4, 1], [s * 44, 4], [s * 36, -18, 1]]), toi(c, 0.1), (g) => { for (let i = 0; i < 3; i++) net(g, [[s * 38, -34 + i * 13], [s * 56, -30 + i * 13]], 2.2, toi(c, 0.32), 0.7); }, 2.4); } });
themMu('khanxeptran', { truoc(g, v) { const c = v.muC || '#2f3a4a';
  kh(g, curve([[-44, -44, 1], [-46, -76], [0, -92, 1], [46, -76], [44, -44, 1]]), c, (g) => { for (let i = 0; i < 3; i++) net(g, [[-44, -52 - i * 13], [44, -56 - i * 13]], 3.4, sang(c, 0.16), 0.7); }, 3.4); } });
themPhu('giaplamel', (g, v, bo, c, o) => { if (c.lung) return; const w = beRong(v, 24) + 8, mau = o.mau || '#6a4a2a';   // giap la (lamellar) cua quan Tran
  kh(g, curve([[-w, -6, 1], [0, -14], [w, -6, 1], [w - 2, 86, 1], [0, 96], [-w + 2, 86, 1]]), mau, (g) => {
    for (let r = 0; r < 4; r++) for (let i = -3; i < 4; i++) { const x = i * (w / 3.4) + (r % 2 ? w / 6.8 : 0), y = 6 + r * 23;
      kh(g, R(x - w / 7.6, y, w / 3.8, 21, 3), r % 2 ? sang(mau, 0.1) : mau, null, 1.8); } }, 3.2);
  kh(g, curve([[-w - 3, 2, 1], [w + 3, 2, 1], [w + 2, 16, 1], [-w - 2, 16, 1]]), VANG, null, 2.4); });

// ======================= 4. TU THE =======================
themThe('camvanthuong', () => ({ rig: 'S', nga: 0.06, hy: -92, cP: [-24, -8], cT: [20, -8], bP: -0.16, bT: 0.2, tP: [58, -112], tT: [16, -84], banP: 'nam', banT: 'nam',
  vat: (g) => { g.save(); g.translate(62, -104); g.rotate(0.18); vat(g, 'gayvanthuong', 0, 0, { dai: 280 }); g.restore(); } }));
themThe('damcoc', (t) => { const k = (Math.sin(t * 2.2) + 1) / 2; return { rig: 'S', nga: 0.4, hy: -76 + k * 8, cP: [-34, -8], cT: [28, -8], bP: -0.3, bT: 0.34, tP: [46, -120 + k * 38], tT: [16, -108 + k * 34], banP: 'nam', banT: 'nam', khom: 0.3,
  vat: (g) => { g.save(); g.translate(44, -116 + k * 38); g.rotate(1.5); net(g, [[0, 0], [0, 110]], 9, GO2); kh(g, R(-22, 104, 44, 34, 4), '#5a5a58', null, 2.6); g.restore(); } }; });
themThe('cheokhien', (t) => ({ rig: 'S', nga: 0.2, hy: -88, cP: [-30, -10], cT: [26, -10], bP: -0.3, bT: 0.2, tP: [52, -90], tT: [-34, -110], banP: 'nam', banT: 'nam', bc: 'quyet',
  vat: (g) => { g.save(); g.translate(-34, -118); g.rotate(-0.12); vat(g, 'khiendamay', 0, 0, {}); g.restore(); g.save(); g.translate(56, -86); g.rotate(-0.95); vat(g, 'guomlac', 0, 0, { dai: 190 }); g.restore(); } }));
themThe('cheothuyen', (t) => { const k = Math.sin(t * 2.6); return { rig: 'S', nga: 0.26 + k * 0.08, hy: -84, cP: [-32, -10], cT: [26, -10], bP: -0.3 + k * 0.2, bT: 0.3 + k * 0.2, tP: [40 + k * 20, -118], tT: [6 + k * 18, -96], banP: 'nam', banT: 'nam', khom: 0.18,
  vat: (g) => { g.save(); g.translate(26 + k * 18, -112); g.rotate(0.9 + k * 0.16); net(g, [[0, -120], [0, 220]], 9, GO2); kh(g, curve([[-16, 220, 1], [16, 226], [12, 286, 1], [-12, 280]]), GO2, (g) => net(g, [[0, 226], [0, 280]], 2.4, '#4a3524', 0.7), 2.6); g.restore(); } }; });
themThe('hohich', () => ({ rig: 'F', the: 'dung', khom: 0.04, tayP: [48, -78], banP: 'nam', coP: -1.1, tayT: [-40, 10], banT: 'nam', coT: 0.3, dauY: -0.2, bc: 'quyet',
  vatTren: (g) => { g.save(); g.translate(48, -84); g.rotate(0.3); vat(g, 'hichtuongsi', 0, 0, { w: 110, h: 150 }); g.restore(); } }));
themThe('dongthanh', () => ({ rig: 'F', the: 'dung', khom: 0.02, tayP: [40, -96], banP: 'nam', coP: -1.3, tayT: [-40, -96], banT: 'nam', coT: 1.3, dauY: -0.26, bc: 'quyet' }));
themThe('quygoi', () => ({ rig: 'S', nga: 0.1, hy: -46, cP: [-22, -8], cT: [18, -8], bP: -0.2, bT: 0.24, tP: [26, -56], tT: [-6, -52], banP: 'chap', banT: 'chap', quy: 1, khom: 0.22, dau: 0.38 }));
themThe('vietchu', () => ({ rig: 'S', nga: 0.3, hy: -62, cP: [-26, -8], cT: [22, -8], bP: -0.26, bT: 0.3, tP: [36, -68], tT: [6, -60], banP: 'but', banT: 'nam', quy: 0.6, khom: 0.3, dau: 0.4 }));

// ======================= 5. THE DOI =======================
themDoi('hoinghi', (t, o, q) => { q.dat(-70, 1, 70, -1);                 // vua hoi, bo lao dap
  return { A: { p: { rig: 'S', nga: 0.08, hy: -94, cP: [-24, -10], cT: [20, -10], bP: -0.18, bT: 0.3, tP: q.sA([42, -124]), tT: q.sA([10, -88]), banP: 'chi', banT: 'nam' }, m: { xoay: 0.42, bc: 'quyet' } },
    B: { p: { rig: 'S', nga: 0.1, hy: -70, cP: [22, -8], cT: [-18, -8], bP: 0.2, bT: -0.24, tP: q.sB([-30, -82]), tT: q.sB([-8, -74]), banP: 'chap', banT: 'chap', quy: 0.5, khom: 0.2 }, m: { xoay: -0.42, bc: 'canrang' } } }; });
themDoi('chandanh', (t, o, q) => { const k = Math.sin(t * 4.2); q.dat(-82, 1, 82, -1);   // hai ben chan giao
  return { A: { p: { rig: 'S', nga: 0.34, hy: -86, cP: [-32, -10], cT: [26, -10], bP: -0.34, bT: 0.3, tP: q.sA([48 + k * 10, -124]), tT: q.sA([18, -102]), banP: 'nam', banT: 'nam' }, m: { xoay: 0.5, bc: 'canrang', vat: 'giaotran' } },
    B: { p: { rig: 'S', nga: 0.34, hy: -86, cP: [32, -10], cT: [-26, -10], bP: 0.34, bT: -0.3, tP: q.sB([-48 - k * 10, -124]), tT: q.sB([-18, -102]), banP: 'nam', banT: 'nam' }, m: { xoay: -0.5, bc: 'canrang' } },
    giua: ((g) => { g.save(); g.translate(0, -126); g.rotate(1.57); vat(g, 'gayvanthuong', 0, -40, { dai: 150 }); g.rotate(-3.14); vat(g, 'gayvanthuong', 0, -40, { dai: 150 }); g.restore();
      g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.5 + Math.abs(k) * 0.4; g.fillStyle = rg(g, 0, -126, 70, [0, '#fff6d0'], [0.5, '#ffb84a99'], [1, '#ffb84a00']); g.fillRect(-90, -200, 180, 160); g.restore(); }) }; });
themDoi('batsong', (t, o, q) => { q.dat(-62, 1, 62, -1);                // bat song tuong giac
  return { A: { p: { rig: 'S', nga: 0.2, hy: -90, cP: [-28, -10], cT: [24, -10], bP: -0.3, bT: 0.26, tP: q.sA([40, -106]), tT: q.sA([14, -96]), banP: 'siet', banT: 'nam' }, m: { xoay: 0.46, bc: 'quyet' } },
    B: { p: { rig: 'S', nga: 0.12, hy: -64, cP: [24, -8], cT: [-20, -8], bP: 0.22, bT: -0.26, tP: q.sB([-26, -72]), tT: q.sB([-8, -66]), banP: 'nam', banT: 'nam', quy: 0.9, khom: 0.3, dau: 0.4 }, m: { xoay: -0.46, bc: 'so' } } }; });

// ======================= 6. BIEU CAM, CAN =======================
BIEUCAM.cam_phan = { ...BIEUCAM.gian, may: -0.95, nheo: 0.6, mo: 0.8, rang: 0.6, cong: -0.5, rong: 1 };
BIEUCAM.khangkhai = { ...BIEUCAM.quyet, may: 0.5, mo: 1, cong: 0.2, ha: 0.7, rong: 1.3, nhinY: -0.22 };
BIEUCAM.trangnghiem = { ...BIEUCAM.binhthan, may: -0.2, nheo: 0.2, mo: 0.84, cong: -0.15 };
const AO4 = { mau: '#4a5a6a', van: null, gau: '#e4dcc6' };
themCan('camvanthuong', (g, o) => { const r = Math.sin(o.t * 0.8) * 2.4;
  g.save(); g.translate(50, r); g.rotate(0.2); g.scale(1.5, 1.5); vat(g, 'gayvanthuong', 0, 140, { dai: 400 }); g.restore();
  tayCan(g, 'nam', { x: -120, y: 160 + r, goc: -0.1, s: 1.18, da: o.da, gia: o.gia, ao: { ...AO4, ...o.ao } }); });
themCan('damcocsong', (g, o) => { const k = (Math.sin(o.t * 1.8) + 1) / 2;
  g.save(); g.translate(40, 60 - k * 34); g.scale(1.6, 1.6); vat(g, 'coctran', 0, 0, { cao: 220 }); g.restore();
  g.save(); g.globalAlpha = 0.5; g.fillStyle = '#9ab4c0'; for (let i = 0; i < 6; i++) g.fill(ell(-40 + i * 50, 250 + Math.sin(o.t * 3 + i) * 10, 40, 9)); g.restore();
  tayCan(g, 'siet', { x: -170, y: 150, goc: -0.2, s: 1.16, da: o.da, gia: o.gia, ao: { ...AO4, mau: '#6b5a44', ...o.ao } });
  tayCan(g, 'siet', { x: 196, y: 180, goc: Math.PI + 0.2, lat: -1, s: 1.16, da: o.da, gia: o.gia, ao: { ...AO4, mau: '#6b5a44', ...o.ao } }); });
themCan('chamsatthat', (g, o) => { g.save(); g.translate(30, 40); g.scale(3.4, 3.4); vat(g, 'chamchuhai', 0, 0, {}); g.restore();
  tayCan(g, 'ngua', { x: -150, y: 170, goc: -0.26, s: 1.3, da: o.da, gia: o.gia, ao: { ...AO4, mau: '#7a6a50', ...o.ao } }); });
themVatGan('hichtuongsi', 'Hịch tướng sĩ', 'giay', (g, o, cu) => { g.save(); g.scale(2.4, 2.4); vat(g, 'hichtuongsi', 0, 110, { w: 190, h: 240 });
  if (cu) { g.globalAlpha = 0.4; net(g, [[-70, -40], [40, 60]], 4, '#8a6a4a'); g.globalAlpha = 1; } g.restore(); });
themVatGan('coctran', 'Cọc gỗ Bạch Đằng', 'go', (g, o, cu) => {
  for (const [X, R, S2] of [[-300, -0.26, 2.3], [120, 0.17, 3.1], [430, 0.34, 2.4]]) {   // ba coc nghieng, cai giua lon nhat
    g.save(); g.translate(X, 300); g.rotate(R); g.scale(S2, S2); vat(g, 'coctran', 0, 0, { cao: 300 }); g.restore(); } });
themVatGan('tambaidienhong', 'Thẻ bài Diên Hồng', 'go', (g, o, cu) => { g.save(); g.translate(0, 200); g.rotate(-0.08); g.scale(3.4, 3.4); vat(g, 'tambaidienhong', 0, 0, { cao: 190 }); g.restore(); });
themVatGan('gayvanthuong', 'Vân thương', 'go', (g, o, cu) => { g.save(); g.translate(-130, 330); g.rotate(0.52); g.scale(2.05, 2.05); vat(g, 'gayvanthuong', 0, 0, { dai: 330 }); g.restore(); });

// ======================= 7. VAI =======================
themVai('vuatran', { nhom: 'vietco', nhan: 'Vua Trần', nuoc: 'Đại Việt, TK XIII', tuoi: 38, da: 2, mat: 'vuong', kmat: 'dai', kmay: 'kiem', mui: 'cao', kmieng: 'vua', rau: 'bachom', tuthe: 'dung',
  toc: { sau: 'buigay', truoc: 'chainguoc' },
  bo: { le: { ao: { k: 'giao', tay: 'thung', mau: '#c9a03a', lot: '#f2e6c6', van: 'may', vanC: '#8a6a2a' }, duoi: { k: 'quan', mau: '#8a6a2a' }, chan: { k: 'hai', mau: '#3a2c22' }, phu: [{ k: 'daidai', mau: '#6a2a2a' }], dau: { mu: 'mudauhotran', muC: '#2a2a30' } },
    tran: { ao: { k: 'giao', tay: 'hep', mau: '#8a2f28', lot: '#e4dcc6' }, duoi: { k: 'quan', mau: '#4a2a26' }, chan: { k: 'ung', mau: '#3a2c22' }, phu: [{ k: 'giaplamel', mau: '#7a5a34' }, { k: 'choang', mau: '#8a2f28' }], dau: { mu: 'mutrutran' } },
    thuong: { ao: { k: 'giao', tay: 'thung', mau: '#4a5a6a', lot: '#e4dcc6' }, duoi: { k: 'quan', mau: '#3a4452' }, chan: { k: 'hai', mau: '#3a2c22' }, phu: [{ k: 'daidai', mau: '#6b4a30' }], dau: { mu: 'khanxeptran' } } } });
themVai('tuongtran', { nhom: 'vietco', nhan: 'Tướng nhà Trần', nuoc: 'Đại Việt', tuoi: 48, da: 3, mat: 'hamban', kmat: 'sau', kmay: 'ram', mui: 'khoam', kmieng: 'rong', rau: 'bachom', dang: 'dam', tuthe: 'camvanthuong',
  toc: { sau: 'buigay', truoc: 'chainguoc' },
  bo: { tran: { ao: { k: 'giao', tay: 'hep', mau: '#4a4a52', lot: '#d8cfba' }, duoi: { k: 'quan', mau: '#2f3038' }, chan: { k: 'ung', mau: '#3a2c22' }, phu: [{ k: 'giaplamel', mau: '#6a4a2a' }, { k: 'choang', mau: '#8a2f28' }], dau: { mu: 'mutrutran' } },
    le: { ao: { k: 'giao', tay: 'thung', mau: '#2f4f6a', lot: '#e4dcc6', van: 'may', vanC: '#8fb0cc' }, duoi: { k: 'quan', mau: '#28384a' }, chan: { k: 'hai', mau: '#3a2c22' }, phu: [{ k: 'daidai', mau: '#6a2a2a' }], dau: { mu: 'mudauhotran' } },
    thuong: { ao: { k: 'giao', tay: 'hep', mau: '#5a6a56', lot: '#e4dcc6' }, duoi: { k: 'quan', mau: '#3f4a3e' }, chan: { k: 'hai', mau: '#4a3524' }, phu: [{ k: 'that', mau: '#6b4a30' }] } } });
themVai('linhtran', { nhom: 'vietco', nhan: 'Quân sĩ nhà Trần', nuoc: 'Đại Việt', tuoi: 25, da: 3, mat: 'tranvat', kmat: 'hat', kmay: 'thang', mui: 'tet', kmieng: 'nho', tuthe: 'cheokhien',
  toc: { sau: 'buigay', truoc: 'gon' },
  bo: { tran: { ao: { k: 'giao', tay: 'hep', mau: '#4f6a5a', lot: '#d8cfba' }, duoi: { k: 'quan', mau: '#3a4a40' }, chan: { k: 'dat' }, phu: [{ k: 'giaplamel', mau: '#7a5a3a' }], dau: { mu: 'mutrutran', muC: '#8a9298' } },
    thuong: { ao: { k: 'giao', tay: 'hep', mau: '#6b5a44', lot: '#e4dcc6' }, duoi: { k: 'quan', mau: '#4a4034' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#5a4030' }] } } });
themVai('bolaodienhong', { nhom: 'vietco', nhan: 'Bô lão Diên Hồng', nuoc: 'Đại Việt', tuoi: 72, da: 2, mat: 'dailoi', kmat: 'sup', kmay: 'thua', mui: 'khoam', kmieng: 'mong', rau: 'bachomdai', taiDai: 1, gia: 0.9, tuthe: 'dung',
  toc: { sau: 'buigay', truoc: 'regiua' },
  bo: { le: { ao: { k: 'giao', tay: 'thung', mau: '#6b5a44', lot: '#efe8d4' }, duoi: { k: 'quan', mau: '#4a4034' }, chan: { k: 'hai', mau: '#4a3524' }, phu: [{ k: 'daidai', mau: '#4a3a2a' }], dau: { mu: 'khanxeptran', muC: '#3a3a44' } },
    thuong: { ao: { k: 'giao', tay: 'thung', mau: '#8a7a60', lot: '#efe8d4' }, duoi: { k: 'quan', mau: '#5a4e3c' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#5a4030' }] } } });
themVai('thuyquantran', { nhom: 'vietco', nhan: 'Thuỷ quân Bạch Đằng', nuoc: 'Đại Việt', tuoi: 28, da: 4, mat: 'gocao', kmat: 'xech', kmay: 'cum', mui: 'be', kmieng: 'day', tuthe: 'cheothuyen',
  toc: { sau: 'buigay', truoc: 'buidinh' }, dau: ['chamchuhai'],
  bo: { tran: { ao: { k: 'tran' }, duoi: { k: 'quan', mau: '#3f4a52' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#6b4a30' }] },
    thuong: { ao: { k: 'giao', tay: 'hep', mau: '#4f6a7a', lot: '#dcd6bc' }, duoi: { k: 'quan', mau: '#3a4652' }, chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#5a4030' }] } } });
themVai('linhnguyen', { nhom: 'nuockhac', nhan: 'Quân Nguyên Mông', nuoc: 'Nguyên Mông', tuoi: 30, da: 3, mat: 'banh', kmat: 'ti', kmay: 'cum', mui: 'tet', kmieng: 'rong', rau: 'ria', tuthe: 'ghimgiao',
  toc: { sau: 'tet', truoc: 'relech' },
  bo: { tran: { ao: { k: 'giao', tay: 'hep', mau: '#6a5a3a', lot: '#cfc6aa' }, duoi: { k: 'quan', mau: '#4a4030' }, chan: { k: 'ung', mau: '#3a2c22' }, phu: [{ k: 'giaplamel', mau: '#5a4a34' }], dau: { mu: 'mutru', muC: '#8a8278' } },
    thuong: { ao: { k: 'giao', tay: 'hep', mau: '#7a6a4a', lot: '#dcd6bc' }, duoi: { k: 'quan', mau: '#4a4034' }, chan: { k: 'ung', mau: '#3a2c22' }, phu: [{ k: 'that', mau: '#5a4030' }] } } });
themVai('tuongnguyen', { nhom: 'nuockhac', nhan: 'Tướng Nguyên Mông', nuoc: 'Nguyên Mông', tuoi: 44, da: 3, mat: 'vuongco', kmat: 'loi', kmay: 'ram', mui: 'hech', kmieng: 'rong', rau: 'quaiham', dang: 'dam', tuthe: 'dung',
  toc: { sau: 'tet', truoc: 'relech' },
  bo: { tran: { ao: { k: 'giao', tay: 'hep', mau: '#4a3a2a', lot: '#cfc6aa' }, duoi: { k: 'quan', mau: '#3a2f22' }, chan: { k: 'ung', mau: '#2f241c' }, phu: [{ k: 'giaplamel', mau: '#8a7a4a' }, { k: 'choang', mau: '#4a3a2a' }], dau: { mu: 'mutru', muC: '#9a9288' } },
    thuong: { ao: { k: 'giao', tay: 'hep', mau: '#5a4a34', lot: '#dcd6bc' }, duoi: { k: 'quan', mau: '#3f3628' }, chan: { k: 'ung', mau: '#3a2c22' }, phu: [{ k: 'that', mau: '#5a4030' }] } } });
themVai('thiendugia', { nhom: 'vietco', nhan: 'Thiền sư Yên Tử', nuoc: 'Đại Việt', tuoi: 60, da: 2, mat: 'tronco', kmat: 'motmi', kmay: 'caocong', mui: 'nho', kmieng: 'mong', taiDai: 1, tuthe: 'dung',
  toc: { sau: 'troc', truoc: 'troc' },
  bo: { thuong: { ao: { k: 'giao', tay: 'thung', mau: '#7a5a3a', lot: '#e8dcc0' }, duoi: { k: 'quan', mau: '#5a4430' }, chan: { k: 'dat' }, phu: [{ k: 'casa', mau: '#8a6a3a' }] },
    le: { ao: { k: 'giao', tay: 'thung', mau: '#8a6a3a', lot: '#f2e6c6' }, duoi: { k: 'quan', mau: '#6a5030' }, chan: { k: 'dat' }, phu: [{ k: 'casa', mau: '#b5322c' }, { k: 'tranghat' }] } } });

// ======================= 8. DO HOA =======================
themDoHoa('bandobachdang', (g, t, a, tg) => { const k = clamp(t / 3);
  g.fillStyle = '#e4dcc0'; g.fillRect(0, 0, 1000, 700);
  g.save(); g.strokeStyle = '#4a6a7a'; g.lineWidth = 9; g.globalAlpha = 0.9;
  g.beginPath(); g.moveTo(80, 540); g.bezierCurveTo(300, 500, 420, 380, 700, 330); g.bezierCurveTo(840, 306, 900, 250, 950, 200); g.stroke();
  g.lineWidth = 60; g.globalAlpha = 0.28; g.stroke(); g.restore();
  const n = Math.round(clamp(k * 1.6) * 22);
  for (let i = 0; i < n; i++) { const u = i / 22, x = 220 + u * 520, y = 500 - u * 180 + (i % 3) * 22;
    g.save(); g.translate(x, y); g.scale(0.44, 0.44); vat(g, 'coctran', 0, 0, { cao: 230 }); g.restore(); }
  if (k > 0.72) { g.save(); g.globalAlpha = clamp((k - 0.72) * 4); g.fillStyle = '#8a2f28'; g.font = '700 32px serif'; g.textAlign = 'center';
    g.fillText('BẠCH ĐẰNG — 1288', 500, 640); g.restore(); } });
themDoHoa('hichchu', (g, t, a, tg) => { const k = clamp(t / 2.6);
  g.fillStyle = '#efe6cc'; g.fillRect(0, 0, 1000, 700);
  g.save(); g.translate(500, 350); g.scale(2.2, 2.2); g.globalAlpha = clamp(k * 2); vat(g, 'hichtuongsi', 0, 150, { w: 230, h: 300 }); g.restore();
  if (k > 0.55) { g.save(); g.globalAlpha = clamp((k - 0.55) * 3); g.fillStyle = '#5a4030'; g.font = '600 28px serif'; g.textAlign = 'center';
    g.fillText('Hịch tướng sĩ — Trần Quốc Tuấn, 1284', 500, 644); g.restore(); } });

// ======================= 9. CO HIEU & DOI HINH THOI TRAN =======================
// co soai chu Tran: vuong, vien rang cua, tua ngu sac
T('cosoaitran', (g, o = {}) => { const h = o.cao || 340, w = o.w || 150, t = o.t || 0, c = o.mau || SON;
  net(g, [[0, 0], [0, -h]], 8, GO2); kh(g, curve([[0, -h - 40, 1], [9, -h - 14], [7, -h + 2, 1], [-7, -h + 2, 1], [-9, -h - 14]]), THEP, null, 2.4);
  const y0 = -h + 14, hc = o.caoCo || 150, P = [];
  for (let i = 0; i <= 6; i++) { const u = i / 6; P.push([6 + u * w, y0 + Math.sin(t * 2.2 + u * 3.4) * 10 * u]); }
  for (let i = 0; i <= 5; i++) { const u = 1 - i / 5; P.push([6 + u * w + (i % 2 ? -9 : 0), y0 + hc + Math.sin(t * 2.2 + u * 3.4 + 0.8) * 10 * u]); }
  kh(g, curve(P), c, (g) => { net(g, [[12, y0 + 12], [w - 8, y0 + 18]], 5, VANG, 0.85); net(g, [[12, y0 + hc - 12], [w - 14, y0 + hc - 8]], 5, VANG, 0.8);
    g.fillStyle = VANG; g.font = `700 ${Math.round(hc * 0.44)}px serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.chu || '陳', 6 + w * 0.5, y0 + hc * 0.5); }, 3.2);
  for (let i = 0; i < 6; i++) { const x = 10 + i * (w - 16) / 5; net(g, [[x, y0 + hc], [x + Math.sin(t * 2.4 + i) * 4, y0 + hc + 22]], 3, ['#c9a03a', '#2f6a8a', '#efe6cc', '#4a7a4a', '#8a2f28'][i % 5]); } });
// co lenh ngu sac nho (cam tay)
T('colenh', (g, o = {}) => { const h = o.cao || 170, t = o.t || 0; net(g, [[0, 0], [0, -h]], 5, GO2);
  const c = o.mau || '#2f6a8a'; kh(g, curve([[3, -h + 6, 1], [58, -h + 14 + Math.sin(t * 3) * 6], [58, -h + 58], [3, -h + 62, 1]]), c, (g) => net(g, [[8, -h + 34], [52, -h + 34]], 4, '#efe6cc', 0.8), 2.6); });
// hang giao: doi hinh co to chuc, nguoi deu nhau, giao nghieng cung goc
T('hanggiao', (g, o = {}) => { const n = o.n || 9, w = o.w || 760, c = o.mau || '#4f6a5a', r = rng(o.seed || 3), lop = o.lop || 1;
  for (let i = 0; i < n; i++) { const x = -w / 2 + i * (w / (n - 1)), s = (o.s || 1) * (0.96 + (i % 3) * 0.03), y = (i % 2) * 5;
    g.save(); g.translate(x, y); g.scale(s, s);
    g.save(); g.translate(16, -150); g.rotate(-0.38); net(g, [[0, 0], [0, 190]], 6, GO2); kh(g, curve([[0, -52, 1], [9, -18], [7, 2, 1], [-7, 2, 1], [-9, -18]]), THEP, null, 2.4); g.restore();
    nguoiXa(g, 1, { mau: c, dau: 0 }); muTru(g, -252, '#8a9298');
    kh(g, curve([[-28, -216, 1], [28, -216, 1], [26, -150, 1], [0, -142], [-26, -150, 1]]), toi(c, 0.16), (g) => { for (let j = -1; j < 2; j++) net(g, [[j * 15, -212], [j * 15, -150]], 3.4, toi(c, 0.34), 0.7); net(g, [[-26, -206], [26, -206]], 3.4, VANG, 0.7); }, 2.2); g.restore(); }
  if (lop > 1) { g.save(); g.globalAlpha = 0.55; g.translate(26, -34); g.scale(0.86, 0.86); vat(g, 'hanggiao', 0, 0, { ...o, lop: lop - 1, n: n - 1, w: w * 0.92, seed: (o.seed || 3) + 5 }); g.restore(); } });
// hang khien: tuong khien lien nhau
T('hangkhientran', (g, o = {}) => { const n = o.n || 8, w = o.w || 700, c = o.mau || '#4f6a5a';
  for (let i = 0; i < n; i++) { const x = -w / 2 + i * (w / (n - 1)); g.save(); g.translate(x, 0); nguoiXa(g, 0.96, { mau: c, dau: 0 }); muTru(g, -244, '#8a9298'); g.restore(); }
  for (let i = 0; i < n; i++) { const x = -w / 2 + i * (w / (n - 1)); g.save(); g.translate(x, -120); vat(g, 'khiendamay', 0, 0, { w: w / (n - 1) + 14, h: 130, mau: i % 2 ? '#7a4a2a' : '#6a4228' }); g.restore(); } });
// doi cung: hang quy ban va hang dung ban
T('doicung', (g, o = {}) => { const n = o.n || 7, w = o.w || 640, c = o.mau || '#5a6a4a', k = o.keo ?? 0.8;
  for (let i = 0; i < n; i++) { const x = -w / 2 + i * (w / (n - 1)); g.save(); g.translate(x, 0); nguoiXa(g, 0.95, { mau: c, dau: 0 }); muTru(g, -242, '#8a9298');
    g.save(); g.translate(22, -176); g.rotate(-0.5); vat(g, 'cung', 0, 0, { keo: k }); g.restore(); g.restore(); } });
// doi thuyen Bach Dang: nhieu thuyen so le, troi theo song
T('doithuyen', (g, o = {}) => { const n = o.n || 4, t = o.t || 0, w = o.w || 1200;
  for (let i = 0; i < n; i++) { const x = -w / 2 + i * (w / (n - 1)), s = 0.7 + (i % 2) * 0.16;
    g.save(); g.translate(x, Math.sin(t * 0.8 + i) * 5); g.scale(s, s); vat(g, 'thuyenchientran', 0, 0, { dai: 400, t: t + i * 0.7, khongBuom: i % 2 }); g.restore(); } });

// ======================= 10. HIEU UNG TRAN SONG =======================
export function khoiThuyen(g, t, o = {}) { const n = o.n || 7, r = rng(o.seed || 4), A = o.a ?? 1;   // cot khoi den tu thuyen chay
  g.save(); for (let i = 0; i < n; i++) { const k = ((t * 0.3 + i / n) % 1), y = -k * (o.cao || 420), x = Math.sin(k * 5 + i) * 60 * k, R0 = 30 + k * 90;
    g.globalAlpha = A * (1 - k) * 0.5; g.fillStyle = mix('#3a3730', '#8a8278', k * 0.6); g.beginPath(); g.ellipse(x, y, R0, R0 * 0.78, 0, 0, TAU); g.fill(); } g.restore(); }
export function luaThuyen(g, t, o = {}) { const A = o.a ?? 1, H = o.cao || 170;                      // ngon lua liem tren man thuyen
  g.save(); for (let i = 0; i < (o.n || 6); i++) { const ph = t * 3.4 + i * 1.3, k = (ph % 1), x = (i - 2.5) * (o.w || 56);
    const h = H * (0.55 + 0.45 * Math.sin(ph)); g.globalAlpha = A * 0.9;
    kh(g, curve([[x - 22, 0, 1], [x - 12, -h * 0.5], [x + 3, -h, 1], [x + 14, -h * 0.46], [x + 22, 0, 1]]), '#e8661e', (g) => {
      kh(g, curve([[x - 11, 0, 1], [x - 4, -h * 0.42], [x + 3, -h * 0.72, 1], [x + 9, -h * 0.4]]), '#ffd45a', null, 0); }, 2.4, '#a8340f'); }
  g.globalCompositeOperation = 'screen'; g.globalAlpha = A * 0.42; g.fillStyle = rg(g, 0, -H * 0.4, H * 1.5, [0, '#ffd08a'], [0.5, '#e8661e66'], [1, '#e8661e00']); g.fillRect(-H * 1.6, -H * 1.8, H * 3.2, H * 2.4); g.restore(); }
export function songDanh(g, t, o = {}) { const w = o.w || 900, A = o.a ?? 1;                         // song va vao man thuyen
  g.save(); g.globalAlpha = A * 0.8; for (let i = 0; i < 4; i++) { const k = ((t * 1.1 + i / 4) % 1), y = -k * 80, R0 = 40 + k * 120;
    g.fillStyle = '#e8f0f2'; g.globalAlpha = A * (1 - k) * 0.7; g.beginPath(); g.ellipse((i - 1.5) * w * 0.2, y, R0, R0 * 0.4, 0, 0, TAU); g.fill(); } g.restore(); }
export function tenRoiNuoc(g, t, o = {}) { const n = o.n || 10, r = rng(o.seed || 7);                 // ten cam xuong nuoc, toe nuoc
  for (let i = 0; i < n; i++) { const x = (r() - 0.5) * (o.w || 700), k = ((t * 0.9 + r()) % 1);
    g.save(); g.translate(x, -k * 300 + 300); g.rotate(1.1); vat(g, 'muitendong', 0, 0, { dai: 90 }); g.restore();
    if (k > 0.9) { g.globalAlpha = (1 - k) * 8; g.fillStyle = '#dff0f4'; g.fill(ell(x, 300, 24, 7)); g.globalAlpha = 1; } } }
themVat('tranSong', (g, o = {}) => { const t = o.t || 0, l = o.loai || 'khoi';
  if (l === 'khoi') khoiThuyen(g, t, o); else if (l === 'lua') luaThuyen(g, t, o); else if (l === 'song') songDanh(g, t, o); else tenRoiNuoc(g, t, o); });

// ======================= 11. TU THE PHAN UNG TRAN =======================
themThe('phonglao', (t) => { const k = (Math.sin(t * 2.4) + 1) / 2; return { rig: 'S', nga: 0.34, hy: -88, cP: [-34, -10], cT: [28, -10], bP: -0.4 + k * 0.6, bT: 0.3, tP: [26 + k * 46, -150 + k * 34], tT: [-24, -96], banP: 'nam', banT: 'nam', bc: 'canrang',
  vat: (g) => { g.save(); g.translate(26 + k * 46, -150 + k * 34); g.rotate(-0.5 + k * 0.9); vat(g, 'gayvanthuong', 0, 0, { dai: 250 }); g.restore(); } }; });
themThe('trungtennga', (t) => ({ rig: 'S', nga: -0.5, hy: -62, cP: [-30, -4], cT: [24, -4], bP: 0.5, bT: -0.4, tP: [-20, -66], tT: [34, -48], banP: 'mo', banT: 'mo', quy: 0.7, dau: -0.5, bc: 'so',
  vat: (g) => { g.save(); g.translate(6, -84); g.rotate(-0.4); vat(g, 'muitendong', 0, 0, { dai: 110 }); g.restore(); } }));
themThe('nhayxuongnuoc', (t) => ({ rig: 'S', nga: 0.7, hy: -140 + Math.sin(t * 2) * 10, cP: [-30, -52], cT: [24, -52], bP: -0.8, bT: -0.7, tP: [46, -180], tT: [16, -170], banP: 'mo', banT: 'mo', bay: 1, dau: -0.3, bc: 'so' }));
themThe('giuongkhien', () => ({ rig: 'S', nga: 0.12, hy: -90, cP: [-30, -10], cT: [26, -10], bP: -0.4, bT: 0.18, tP: [18, -140], tT: [-34, -126], banP: 'nam', banT: 'nam', khom: 0.14, bc: 'quyet',
  vat: (g) => { g.save(); g.translate(-38, -132); g.rotate(-0.06); vat(g, 'khiendamay', 0, 0, { w: 104, h: 142 }); g.restore(); } }));
themThe('vacco', (t) => ({ rig: 'S', nga: 0.18, hy: -90, cP: [-26, -10], cT: [22, -10], bP: -0.24, bT: 0.3, tP: [34, -142], tT: [12, -96], banP: 'nam', banT: 'nam', bc: 'khangkhai',
  vat: (g) => { g.save(); g.translate(36, -70); g.rotate(0.22); vat(g, 'cosoaitran', 0, 0, { cao: 330, w: 140, caoCo: 130, t }); g.restore(); } }));
themThe('phatlenh', (t) => ({ rig: 'S', nga: 0.08, hy: -94, cP: [-24, -10], cT: [20, -10], bP: -0.2, bT: 0.9, tP: [34, -108], tT: [-18, -176], banP: 'nam', banT: 'nam', bc: 'khangkhai',
  vat: (g) => { g.save(); g.translate(-22, -186); g.rotate(-0.3); vat(g, 'colenh', 0, 0, { cao: 180, t, mau: '#c9a03a' }); g.restore(); } }));

// ======================= 12. BOI CANH =======================
const demT = (den) => den.map((a) => ({ khi: ['dem'], ...a }));
// mat song co dong chay, song bac dau
const matSong = (g, t, w, h, o = {}) => { const c1 = o.c1 || '#4a6f84', c2 = o.c2 || '#6e95a8';
  g.fillStyle = c1; g.fillRect(-w / 2, -h, w, h);
  for (let i = 0; i < 9; i++) { const y = -h + i * (h / 9) + 10; g.globalAlpha = 0.6 - i * 0.045; g.fillStyle = i % 2 ? c2 : sang(c2, 0.12);
    g.beginPath(); g.moveTo(-w / 2, y); for (let x = -w / 2; x <= w / 2; x += 46) g.lineTo(x, y - Math.sin(x / 130 + t * (1 + i * 0.2)) * (10 + i * 3)); g.lineTo(w / 2, y + 26); g.lineTo(-w / 2, y + 26); g.fill(); }
  g.globalAlpha = 1; g.fillStyle = '#eef6f8';
  for (let i = 0; i < 70; i++) { const r = rng(i + 3), x = (r() - 0.5) * w, y = -h * (r() ** 1.6), k = ((t * 0.7 + r()) % 1);
    g.globalAlpha = 0.72 * (1 - k); g.fill(ell(x + k * 50, y, 30 + k * 40, 6 + k * 3)); }
  g.globalAlpha = 0.5; for (let i = 0; i < 18; i++) { const r = rng(i + 40), x = (r() - 0.5) * w, y = -h * (r() ** 1.4);
    net(g, [[x - 70, y], [x + 70, y - 4]], 4, '#f4fafb', 0.6); } g.globalAlpha = 1; };

// ================= TOAN CANH BACH DANG =================
themCanh('bachdang', { nhan: 'Toàn cảnh trận Bạch Đằng', nhom: 'vietco', ngoai: 1, gio: 'sang', hat: 164, xaSan: 820, gan: 1000, troi: { nui: [54, 36, -0.3], lom: 0.4 },
  san: sanDat('#9a8a68', { day: 0.4, co: 1 }),
  trenSan(q, { p }) { const r = rng(9); for (let i = 0; i < 40; i++) { const [x, y, s] = p((r() - 0.5) * 1800, r() * 700); coBui(q, x, y, s * 0.8, r, '#7a9a4c'); } },
  dong: (g, t, m, M2) => { },
  vat: (m) => [
    // mat song trai rong tu z 900 den xa
    v(0, 2400, (g) => { matSong(g, M.t || 0, 9000, 2100, { c1: '#44687e', c2: '#6f98ac' }); }, { ten: 'song' }),
    // doi thuyen dich chay o xa
    v(-980, 1500, (g) => { const t = M.t || 0; g.save(); g.scale(0.95, 0.95); vat(g, 'thuyenchientran', 0, 0, { dai: 420, t, khongBuom: 1 });
      g.save(); g.translate(0, -60); luaThuyen(g, t, { cao: 180, n: 5, w: 60 }); g.restore(); g.save(); g.translate(0, -180); khoiThuyen(g, t, { cao: 440, n: 7, seed: 3 }); g.restore(); g.restore(); }, { ten: 'thuyenchay', bong: 0 }),
    v(1040, 1620, (g) => { const t = M.t || 0; g.save(); g.scale(0.9, 0.9); g.rotate(0.1); vat(g, 'thuyenchientran', 0, 0, { dai: 400, t: t + 1.4, khongBuom: 1 });
      g.save(); g.translate(20, -40); luaThuyen(g, t + 0.8, { cao: 140, n: 4, w: 54 }); g.restore(); g.save(); g.translate(10, -150); khoiThuyen(g, t + 0.6, { cao: 380, n: 6, seed: 8 }); g.restore(); g.restore(); }, { ten: 'thuyenchay2' }),
    // doi thuyen ta o trung canh
    v(-200, 1280, (g) => vat(g, 'doithuyen', 0, 0, { n: 3, w: 1700, t: M.t || 0 }), { ten: 'doithuyen' }),
    v(360, 1020, (g) => { const t = M.t || 0; vat(g, 'thuyenchientran', 0, 0, { dai: 560, t }); g.save(); g.translate(0, 20); songDanh(g, t, { w: 560 }); g.restore(); }, { ten: 'thuyenchinh' }),
    // hang coc nho len khi trieu rut
    ...Array.from({ length: 13 }, (_, i) => v(-980 + i * 165, 880 + (i % 3) * 70, (g) => { const t = M.t || 0, k = clamp(Math.sin(t * 0.35 + 0.4) * 0.5 + 0.5);
      g.save(); g.translate(0, (1 - k) * 90); vat(g, 'coctran', 0, 0, { cao: 180 + (i % 4) * 28 }); g.restore();
      g.globalAlpha = 0.6; g.fillStyle = '#dde9ec'; g.fill(ell(0, 0, 44, 11)); g.globalAlpha = 1; }, { ten: 'coc' + i })),
    // ten bay tren song
    v(0, 1150, (g) => tenRoiNuoc(g, M.t || 0, { n: 14, w: 1800, seed: 5 }), { ten: 'muaten' }),
    // bo song gan: doi hinh quan ta
    v(-760, 620, (g) => vat(g, 'hanggiao', 0, 0, { n: 6, w: 540, lop: 2, mau: '#4f6a5a', seed: 3 }), { ten: 'doigiao' }),
    v(820, 660, (g) => vat(g, 'doicung', 0, 0, { n: 5, w: 460, mau: '#5a6a4a', keo: 0.85 }), { ten: 'doicung' }),
    v(-400, 500, (g) => { vat(g, 'cosoaitran', 0, 0, { cao: 420, w: 170, caoCo: 170, t: M.t || 0, chu: '陳' }); }, { ten: 'cosoai', bong: 60 }),
    ...[-1, 1].map((s) => v(s * 1080, 560, (g) => vat(g, 'cotamgiac', 0, 0, { cao: 300, w: 110, mau: s > 0 ? '#2f6a8a' : '#c9a03a', t: M.t || 0 }), { ten: 'conho' + s })),
    ...[[-1300, 1400, 2], [1320, 1500, 5]].map(([x, z, sd]) => v(x, z, (g) => { kh(g, curve([[-260, 0, 1], [-200, -150], [-80, -248], [20, -270, 1], [160, -190], [260, 0, 1]]), '#7f8a7a', (g) => daTang(g, 520, 270, '#7f8a7a', sd), 4);
      for (let i = 0; i < 3; i++) { g.save(); g.translate((i - 1) * 110, -200); cay(g, 'tre', { cao: 200, seed: i + sd }); g.restore(); } }, { ten: 'nui' + sd, bong: 140 })),
    ...[[-1100, 900], [1150, 980]].map(([x, z], i) => v(x, z, (g) => luyTre(g, { cao: 520, seed: i + 2 }), { ten: 'tre' + i, bong: 110, lay: 0.9 })),
    cv('co', 1000, 1700, { bong: 40, khi: NGAY })],
  den: demT([{ x: -900, y: 240, z: 2200, r: 1200, loai: 'lua', m: 0.8 }, { x: 0, y: 900, z: 1200, r: 1700, loai: 'trang', m: 0.6 }]),
  dienanh: { suong: 0.42, bui: 0.5, no: 0.16, mau: 0.5 },
  goc: { toan: { x: 0, y: 230, z: -760, f: 1060, hor: 600 }, trung: { x: -60, y: 195, z: 180, f: 1200, hor: 592 }, can: { x: 260, y: 170, z: 450, f: 1340, hor: 580 },
    song: { x: 0, y: 300, z: -180, f: 1060, hor: 500 }, thap: { x: 0, y: 58, z: 300, f: 1030, hor: 870 }, coc: { x: -300, y: 170, z: 620, f: 1240, hor: 584 } },
  dung: { giua: [0, 420], bo: [-200, 620], co: [-60, 420], giao: [-460, 640], cung: [520, 700] } });

// ================= DIEN DIEN HONG =================
themCanh('dienhong', { nhan: 'Điện Diên Hồng', nhom: 'vietco', ngoai: 0, gio: 'sang', hat: 163, xaSan: 1500, gan: 700,
  phong: { w: 1800, d: 1500, h: 760,
    san: sanGach(['#9a8470', '#8c7764', '#a89480'], { a: 104 }),
    tran: tranGo('#4a2e22', { b: 62 }),
    tuong: goc4(
      // tuong sau: vach go son nau, cua vom giua, hoanh phi "Dien Hong"
      (g, w, h) => { kh(g, R(-w / 2, -h, w, h), '#8a6a44', (q) => vachGo(q, w, h, '#8a6a44', { seed: 3 }), 4);
        kh(g, curve([[-200, 0, 1], [-200, -360], [0, -430, 1], [200, -360], [200, 0, 1]]), '#5a3a26',
          (q) => { vanGo(q, -198, -428, 396, 426, '#6a4630', 9, 2.6); for (const s of [-1, 1]) for (let k = 0; k < 6; k++) kh(q, ell(s * 100, -70 - k * 56, 14, 14), '#8a5a3a', null, 1.8); }, 4);
        kh(g, R(-300, -h + 44, 600, 148, 5), SON, (q) => { q.strokeStyle = VANG; q.lineWidth = 4; q.stroke(R(-284, -h + 58, 568, 120));
          for (const u of [-1, 1]) kh(q, ell(u * 258, -h + 118, 16, 16), VANG, null, 2); }, 4);
        g.fillStyle = VANG; g.font = '700 92px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('延洪', 0, -h + 118); },
      // tuong phai: vach go + gia binh khi
      (g, w, h) => { kh(g, R(-w / 2, -h, w, h), '#8a6a44', (q) => vachGo(q, w, h, '#8a6a44', { seed: 6 }), 4);
        kh(g, R(-200, -h + 150, 400, h - 230, 3), '#6b4a30', (q) => { for (let k = 0; k < 5; k++) net(q, [[-196 + k * 98, -h + 158], [-196 + k * 98, -40]], 9, '#9a6a44'); }, 3.4); },
      null,
      // tuong trai: vach go + cua so chan song
      (g, w, h) => { kh(g, R(-w / 2, -h, w, h), '#8a6a44', (q) => vachGo(q, w, h, '#8a6a44', { seed: 9 }), 4);
        kh(g, R(-230, -h + 180, 460, 300, 3), '#2a1c1a', (q) => { q.fillStyle = rg(q, 0, -h + 330, 300, [0, '#dfe8ff'], [1, '#dfe8ff00']); q.fillRect(-240, -h + 170, 480, 320); }, 3.6);
        for (let k = 1; k < 6; k++) net(g, [[-230 + k * 77, -h + 180], [-230 + k * 77, -h + 480]], 7, '#6b4a38'); }) },
  vat: (m) => [
    ...[-1, 1].map((s) => v(s * 700, 1200, (g) => { kh(g, R(-52, -70, 104, 70, 4), '#9a9080', null, 3.2);                       // chan da
      kh(g, R(-42, -620, 84, 556, 3), SON, (q) => { vanGo(q, -40, -618, 80, 552, SON, 4, 2.2);
        for (let k = 0; k < 3; k++) kh(q, R(-44, -560 + k * 190, 88, 16, 2), VANG, null, 2); }, 3.6);  // dai dong
      kh(g, curve([[-70, -620, 1], [-52, -666], [0, -678, 1], [52, -666], [70, -620, 1]]), '#6a3a28', null, 3.2);                 // dau cot
      kh(g, R(-80, -700, 160, 34, 4), '#6a3a28', null, 3); }, { ten: 'cot' + s, bong: 150 })),
    v(0, 1150, (g, q, K) => { bacThem(g, K, 620, 3, 30, 56, '#a09884'); }, { ten: 'bacthem' }),
    v(0, 960, (g) => { g.scale(1.3, 1.3); kh(g, R(-170, -110, 340, 110, 6), '#6a3a2a', (q) => vanGo(q, -168, -108, 336, 106, '#6a3a2a', 7, 2.4), 3.8);
      kh(g, curve([[-150, -110, 1], [-140, -220], [0, -256, 1], [140, -220], [150, -110, 1]]), SON, (q) => { kh(q, ell(0, -176, 44, 44), VANG, (w) => kh(w, ell(0, -176, 18), SON, null, 2), 3); }, 3.6); }, { ten: 'ngai', bong: 140 }),
    ...[-1, 1].map((s) => v(s * 440, 880, (g) => vat(g, 'cosoaitran', 0, 0, { cao: 400, w: 130, caoCo: 140, t: M.t || 0, chu: s > 0 ? '戰' : '陳', mau: s > 0 ? SON : '#2f4f6a' }), { ten: 'co' + s })),
    ...[[-250, 620], [250, 620], [-250, 420], [250, 420]].map(([x, z], i) => v(x, z, (g) => { kh(g, R(-110, -34, 220, 34, 4), '#6b4a30', null, 3); }, { ten: 'chieu' + i })),
    v(-430, 540, (g) => vat(g, 'tambaidienhong', 0, 0, { cao: 150 }), { ten: 'thebai', bong: 60 }),
    ...[-1, 1].map((s) => v(s * 620, 700, (g) => { net(g, [[0, 0], [0, -210]], 11, GO2); kh(g, ell(0, -230, 26, 30), '#e8c868', null, 2.6);
      g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.4; g.fillStyle = rg(g, 0, -230, 160, [0, '#ffe9a8'], [1, '#ffe9a800']); g.fillRect(-170, -400, 340, 340); g.restore(); }, { ten: 'den' + s }))],
  den: [{ x: 0, y: 420, z: 1100, r: 1200, loai: 'dau', m: 0.8 }, { x: -620, y: 300, z: 700, r: 520, loai: 'lua', m: 0.6 }, { x: 620, y: 300, z: 700, r: 520, loai: 'lua', m: 0.6 }],
  nenSang: 0.9, dienanh: { suong: 0.22, no: 0.12 },
  goc: { toan: { x: 0, y: 215, z: -420, f: 1060, hor: 598 }, trung: { x: -30, y: 196, z: -200, f: 1090, hor: 590 }, can: { x: 150, y: 172, z: 460, f: 1300, hor: 578 },
    ngai: { x: 0, y: 206, z: 180, f: 1120, hor: 586 }, thap: { x: 0, y: 62, z: 300, f: 1030, hor: 850 } },
  dung: { giua: [0, 560], ngai: [0, 900], chieu: [-250, 560], be: [250, 560] } });

// ================= DOANH TRAI QUAN TRAN =================
themCanh('doanhtran', { nhan: 'Doanh trại quân Trần', nhom: 'vietco', ngoai: 1, gio: 'chieu', hat: 163, xaSan: 2600, gan: 900, troi: { nui: [48, 32, 0.2], lom: 0.5 },
  san: sanDat('#a3906c', { day: 0.5 }),
  trenSan(q, { p }) { duongMon(q, p, [[-40, 1900, 150], [20, 1100, 180], [-20, 400, 210]], '#bda986');
    const r = rng(12); for (let i = 0; i < 44; i++) { const [x, y, s] = p((r() - 0.5) * 2200, r() * 1500); coBui(q, x, y, s * 0.7, r, '#7a9a4c'); } },
  vat: (m) => [
    v(0, 2400, (g) => { for (let i = 0; i < 6; i++) { g.save(); g.translate(-1400 + i * 560, 0); vat(g, 'raonhon', 0, 0, { w: 560 }); g.restore(); } }, { ten: 'rao' }),
    ...[[-760, 1800, 3], [780, 1900, 6], [-1000, 1300, 9]].map(([x, z, sd]) => v(x, z, (g) => { const w = 420, h = 180;
      kh(g, R(-w / 2, -h, w, h), '#b4a582', (g) => { const r = rng(sd); for (let i = 0; i < 20; i++) { const X = (r() - 0.5) * w, Y = -r() * h; g.globalAlpha = 0.3; g.fillStyle = '#9a8c6c'; g.fill(ell(X, Y, 20, 8)); } g.globalAlpha = 1; }, 3.6);
      g.translate(0, -h); mai(g, 480, 140, { loai: 'tranh', dinh: 0.66, cong: 0.2 }); }, { ten: 'leu' + sd, bong: 260 })),
    v(0, 1700, (g) => vat(g, 'cosoaitran', 0, 0, { cao: 520, w: 190, caoCo: 190, t: M.t || 0, chu: '陳' }), { ten: 'cosoai', bong: 80 }),
    ...[-1, 1].map((s) => v(s * 420, 1500, (g) => vat(g, 'cotamgiac', 0, 0, { cao: 330, w: 120, mau: s > 0 ? '#2f6a8a' : '#4a7a4a', t: M.t || 0 }), { ten: 'conho' + s })),
    v(-520, 1050, (g) => vat(g, 'hanggiao', 0, 0, { n: 6, w: 520, lop: 2, mau: '#4f6a5a', seed: 7 }), { ten: 'doigiao' }),
    v(560, 1120, (g) => vat(g, 'hangkhientran', 0, 0, { n: 6, w: 480, mau: '#4f6a5a' }), { ten: 'doikhien' }),
    v(0, 820, (g) => { vat(g, 'trongtran', 0, 0, { s: 1 }); }, { ten: 'trong', bong: 110 }),
    v(-300, 620, (g) => { for (let i = 0; i < 6; i++) { g.save(); g.translate(i * 18 - 44, 0); g.rotate(-0.26 + i * 0.1); vat(g, 'gayvanthuong', 0, 0, { dai: 280 }); g.restore(); } }, { ten: 'giagiao', bong: 60 }),
    v(420, 640, (g) => { kh(g, R(-60, -44, 120, 44, 4), GO2, null, 3); for (let i = 0; i < 3; i++) { g.save(); g.translate(-34 + i * 34, -44); vat(g, 'khiendamay', 0, 0, { w: 58, h: 78 }); g.restore(); } }, { ten: 'giakhien', bong: 50 }),
    v(-860, 700, (g) => { vat(g, 'ducngua', 0, 0, {}); }, { ten: 'duc', bong: 40 }),
    cv('nguatran', -860, 900, { bong: 70, khi: NGAY }),
    ...[[-1300, 1600], [1320, 1700]].map(([x, z], i) => v(x, z, (g) => luyTre(g, { cao: 500, seed: i + 5 }), { ten: 'tre' + i, bong: 110, lay: 0.9 }))],
  den: demT([{ x: 0, y: 220, z: 900, r: 820, loai: 'lua', m: 0.85 }, { x: -600, y: 760, z: 1500, r: 1300, loai: 'trang', m: 0.55 }]),
  dienanh: { suong: 0.34, bui: 0.42, no: 0.14 },
  goc: { toan: { x: 0, y: 222, z: -560, f: 1070, hor: 602 }, trung: { x: -50, y: 192, z: 280, f: 1210, hor: 592 }, can: { x: 240, y: 170, z: 560, f: 1340, hor: 582 },
    co: { x: 0, y: 210, z: 900, f: 1180, hor: 572 }, thap: { x: 0, y: 60, z: 400, f: 1040, hor: 860 } },
  dung: { giua: [0, 480], trong: [0, 700], giao: [-520, 900], khien: [560, 960] } });

// ================= BO SONG CAM COC =================
themCanh('bocamcoc', { nhan: 'Bờ sông cắm cọc', nhom: 'vietco', ngoai: 1, gio: 'dem', hat: 162, xaSan: 1000, gan: 820, troi: { nui: [40, 26, -0.2] },
  san: sanDat('#6f6450', { day: 0.6 }),
  trenSan(q, { p }) { const r = rng(6); for (let i = 0; i < 50; i++) { const [x, y, s] = p((r() - 0.5) * 1600, r() * 800); q.globalAlpha = 0.36; q.fillStyle = '#544c3c'; q.fill(ell(x, y, 26 * s, 8 * s)); } q.globalAlpha = 1; },
  vat: (m) => [
    v(0, 2400, (g) => matSong(g, M.t || 0, 8000, 1700, { c1: '#2b3f52', c2: '#3f5b70' }), { ten: 'song' }),
    ...Array.from({ length: 14 }, (_, i) => v(-860 + i * 132, 1080 + (i % 4) * 90, (g) => { vat(g, 'coctran', 0, 0, { cao: 250 + (i % 5) * 30 });
      g.globalAlpha = 0.5; g.fillStyle = '#9fb6c0'; g.fill(ell(0, 0, 40, 10)); g.globalAlpha = 1; }, { ten: 'coc' + i })),
    v(-300, 820, (g) => { const t = M.t || 0; g.save(); g.scale(0.9, 0.9); vat(g, 'thuyenchientran', 0, 0, { dai: 380, t, khongBuom: 1 }); g.restore(); }, { ten: 'thuyenbe' }),
    v(520, 760, (g) => { for (let i = 0; i < 4; i++) { g.save(); g.translate(i * 22 - 34, -i * 6); g.rotate(-0.3 + i * 0.16); vat(g, 'coctran', 0, 0, { cao: 230 }); g.restore(); } }, { ten: 'bococ', bong: 70 }),
    v(-760, 620, (g) => { vat(g, 'loimoc', 0, 0, { w: 240 }); }, { ten: 'loi', bong: 50 }),
    ...[-1, 1].map((s) => v(s * 900, 900, (g) => { net(g, [[0, 0], [0, -230]], 11, GO2); kh(g, ell(0, -250, 24, 28), '#e8c868', null, 2.6);
      g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.5; g.fillStyle = rg(g, 0, -250, 200, [0, '#ffe9a8'], [1, '#ffe9a800']); g.fillRect(-220, -460, 440, 420); g.restore(); }, { ten: 'duoc' + s })),
    ...[[-1200, 1300], [1240, 1400]].map(([x, z], i) => v(x, z, (g) => luyTre(g, { cao: 480, seed: i + 8 }), { ten: 'tre' + i, bong: 100, lay: 0.9 }))],
  den: [{ x: -900, y: 230, z: 860, r: 560, loai: 'lua', m: 0.9 }, { x: 900, y: 230, z: 860, r: 560, loai: 'lua', m: 0.9 }, { x: 0, y: 1000, z: 1600, r: 1800, loai: 'trang', m: 0.45 }],
  nenSang: 0.5, dienanh: { suong: 0.46, no: 0.2, mau: 0.54 },
  goc: { toan: { x: 0, y: 220, z: -520, f: 1070, hor: 604 }, trung: { x: -40, y: 190, z: 240, f: 1210, hor: 594 }, can: { x: 220, y: 168, z: 520, f: 1340, hor: 582 },
    coc: { x: -200, y: 140, z: 800, f: 1320, hor: 606 }, thap: { x: 0, y: 56, z: 360, f: 1030, hor: 876 } },
  dung: { giua: [0, 440], bo: [-200, 620], coc: [-300, 900] } });

// ================= AM YEN TU =================
themCanh('yentu', { nhan: 'Am mây Yên Tử', nhom: 'vietco', ngoai: 1, gio: 'sang', hat: 162, xaSan: 1500, gan: 760, troi: { nui: [78, 52, 0.1], lom: 1 },
  san: sanDaLat('#9a9a90', { o: 140 }),
  trenSan(q, { p }) { const r = rng(15); for (let i = 0; i < 24; i++) { const [x, y, s] = p((r() - 0.5) * 1400, r() * 900); q.save(); q.translate(x, y); q.scale(s, s); reu(q, r, 90, 20); q.restore(); } },
  dong: (g, t, m, M2) => { g.save(); g.globalAlpha = 0.5; g.fillStyle = '#eef2f4'; for (let i = 0; i < 6; i++) { const y = 420 + i * 30, k = ((t * 0.05 + i / 6) % 1); g.beginPath(); g.ellipse(-900 + k * 2600, y, 420, 34, 0, 0, TAU); g.fill(); } g.restore(); },
  vat: (m) => [
    v(0, 1400, (g) => { kh(g, R(-320, -260, 640, 260), '#b4a582', (g) => { const r = rng(2); for (let i = 0; i < 24; i++) { const X = (r() - 0.5) * 640, Y = -r() * 260; g.globalAlpha = 0.28; g.fillStyle = '#9a8c6c'; g.fill(ell(X, Y, 24, 9)); } g.globalAlpha = 1; }, 3.8);
      for (const s2 of [-1, 1]) { net(g, [[s2 * 250, 0], [s2 * 250, -260]], 26, '#6a4a30'); vanGo(g, s2 * 250 - 13, -260, 26, 260, '#6a4a30', 4, 2); }
      kh(g, curve([[-96, 0, 1], [-96, -176], [0, -218, 1], [96, -176], [96, 0, 1]]), '#5a3a26', (g) => { vanGo(g, -94, -216, 188, 214, '#6a4630', 6, 2.4); for (const s2 of [-1, 1]) for (let i = 0; i < 4; i++) kh(g, ell(s2 * 48, -30 - i * 42, 6), '#9a7a3e', null, 1.5); }, 3.6);
      kh(g, R(-150, -300, 300, 42, 4), '#8a6a44', (g) => { g.fillStyle = '#5a4030'; g.font = '700 28px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('安子', 0, -278); }, 2.8);
      g.translate(0, -260); mai(g, 790, 180, { loai: 'ong', dinh: 0.58, cong: 0.62 }); }, { ten: 'am', bong: 320 }),
    v(0, 1230, (g, q, K) => bacThem(g, K, 340, 3, 26, 48, '#a8a090'), { ten: 'them' }),
    ...[-1, 1].map((s) => v(s * 620, 1150, (g) => { kh(g, curve([[-150, 0, 1], [-120, -180], [-40, -300], [20, -330, 1], [120, -220], [160, 0, 1]]), '#8a8a80', (g) => daTang(g, 320, 330, '#8a8a80', s + 2), 4);
      g.save(); g.translate(0, -300); cay(g, 'thong', { cao: 280, seed: s + 4 }); g.restore(); }, { ten: 'da' + s, bong: 160 })),
    v(-280, 820, (g) => { net(g, [[0, 0], [0, -180]], 13, GO2); kh(g, ell(0, -196, 30, 34), '#9a7a3e', (g) => kh(g, ell(0, -196, 12), '#6a5230', null, 1.8), 2.8); }, { ten: 'khanhda', bong: 50 }),
    v(300, 760, (g) => { kh(g, R(-60, -26, 120, 26, 4), '#6b4a30', null, 3); d('luhuong', 0, 0, { s: 0.8 }); }, { ten: 'ban', bong: 50 }),
    d('luhuong', 300, 700, { s: 0.9, bong: 40 }),
    ...[[-900, 1200], [920, 1280]].map(([x, z], i) => v(x, z, (g) => cay(g, 'thong', { cao: 520, seed: i + 7 }), { ten: 'thong' + i, bong: 120, lay: 0.6 })),
    cv('hac', -600, 1100, { bong: 44, khi: MOI })],
  den: demT([{ x: 300, y: 200, z: 740, r: 520, loai: 'dau' }, { x: -200, y: 900, z: 1200, r: 1500, loai: 'trang', m: 0.55 }]),
  dienanh: { suong: 0.48, no: 0.14 },
  goc: { toan: { x: 0, y: 218, z: -360, f: 1080, hor: 604 }, trung: { x: -40, y: 190, z: 320, f: 1220, hor: 592 }, can: { x: 200, y: 168, z: 620, f: 1350, hor: 580 },
    am: { x: 0, y: 200, z: 840, f: 1200, hor: 574 }, thap: { x: 0, y: 58, z: 420, f: 1040, hor: 858 } },
  dung: { giua: [0, 520], am: [0, 1100], ban: [300, 620] } });

// ======================= 14. DIA DANH THOI TRAN CHO BAN DO =======================
themNoi({
  'Vạn Kiếp':      [106.37, 21.12],   // Chi Linh, Hai Duong — can cu nha Tran
  'Bạch Đằng':     [106.80, 20.92],   // cua song Bach Dang, Quang Yen
  'Vân Đồn':       [107.42, 20.97],   // thuong cang Quang Ninh
  'Hàm Tử':        [106.02, 20.80],   // Khoai Chau, Hung Yen
  'Chương Dương':  [105.90, 20.75],   // Thuong Tin
  'Tây Kết':       [105.98, 20.72],   // Khoai Chau
  'Đông Bộ Đầu':   [105.86, 21.04],   // ben song Hong, Thang Long
  'Chi Lăng':      [106.62, 21.60],   // ai Chi Lang, Lang Son
  'Thiên Trường':  [106.18, 20.42],   // hanh cung nha Tran, Nam Dinh
  'Yên Tử':        [106.72, 21.15],
  'Chiêm Thành':   [109.05, 13.80],   // Vijaya, Binh Dinh
  'Nghệ An cũ':    [105.68, 18.67],
});

// ================= SAN DIEN THANG LONG THOI TRAN =================
// Dac diem thoi Tran: mai ngoi ong doc, dau dao vuot nhe (khong cong voi nhu Minh - Thanh),
// cot go son then nau do, lan can da cham song nuoc, bac them doi rong da.
themCanh('cungtran', { nhan: 'Sân điện Thăng Long', nhom: 'vietco', ngoai: 1, gio: 'sang', hat: 163, xaSan: 2000, gan: 800,
  troi: { nui: [34, 24, 0.14], lom: 0.4 },
  san: sanDaLat('#9e978a', { o: 160 }),
  trenSan(q, { p }) { const r = rng(7); for (let i = 0; i < 20; i++) { const [x, y, s] = p((r() - 0.5) * 1700, r() * 1100); q.save(); q.translate(x, y); q.scale(s, s); reu(q, r, 84, 18); q.restore(); } },
  vat: (m) => [
    // dien chinh: vach go, 9 cot son then, cua vom giua, mai ngoi ong
    v(0, 1780, (g) => { kh(g, R(-960, -440, 1920, 440), '#8d7048', (q) => vachGo(q, 1920, 440, '#8d7048', { seed: 4 }), 4);
      for (let i = -4; i < 5; i++) { net(g, [[i * 212, 0], [i * 212, -440]], 36, '#5d2f24'); vanGo(g, i * 212 - 18, -440, 36, 440, '#5d2f24', i + 6, 2.2); }
      kh(g, curve([[-180, 0, 1], [-180, -312], [0, -374, 1], [180, -312], [180, 0, 1]]), '#4d3122',
        (q) => { vanGo(q, -178, -372, 356, 370, '#5e3c2a', 9, 2.6); for (const u of [-1, 1]) for (let k = 0; k < 5; k++) kh(q, ell(u * 92, -52 - k * 54, 9), VANG, null, 1.8); }, 4);
      kh(g, R(-220, -470, 440, 92, 4), SON, (q) => { q.strokeStyle = VANG; q.lineWidth = 3; q.stroke(R(-206, -458, 412, 68)); }, 3.6);
      g.fillStyle = VANG; g.font = '700 54px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('天安', 0, -424);
      g.translate(0, -470); mai(g, 2120, 232, { loai: 'ong', dinh: 0.58, cong: 0.34 }); }, { ten: 'dien', bong: 500 }),
    // hanh lang thap hai ben
    ...[-1, 1].map((s) => v(s * 1180, 1620, (g) => { kh(g, R(-320, -250, 640, 250), '#8d7048', (q) => vachGo(q, 640, 250, '#8d7048', { seed: s + 8 }), 3.6);
      for (let i = -1; i < 2; i++) net(g, [[i * 240, 0], [i * 240, -250]], 24, '#5d2f24');
      g.translate(0, -250); mai(g, 720, 130, { loai: 'ong', dinh: 0.5, cong: 0.26 }); }, { ten: 'hanhlang' + s, bong: 220 })),
    v(0, 1520, (g, q, K) => bacThem(g, K, 600, 4, 28, 54, '#a8a195'), { ten: 'them' }),
    // lan can da: than cham song nuoc, tru dau bup sen
    ...[-1, 1].map((s) => v(s * 390, 1480, (g) => { const DA = '#a39c90', DA2 = '#8b8478';
      kh(g, R(-46, -132, 92, 132, 3), DA, (q) => daTang(q, 92, 132, DA, s + 3), 3.4);                       // than tru
      for (let k = 0; k < 3; k++) { const y = -36 - k * 32;                                                   // song nuoc cham noi
        net(g, [[-36, y], [-18, y - 11], [0, y], [18, y - 11], [36, y]], 5, DA2, 0.9); }
      kh(g, R(-54, -148, 108, 20, 3), DA, null, 3);                                                           // go tru
      kh(g, curve([[-26, -148, 1], [-30, -178], [-14, -204], [0, -214, 1], [14, -204], [30, -178], [26, -148, 1]]), '#ada698',
        (q) => { for (const u of [-1, 1]) net(q, [[u * 13, -158], [u * 7, -196]], 3.4, DA2, 0.8); }, 3);      // bup sen
      kh(g, ell(0, -216, 7, 9), '#b8b1a2', null, 2.2); }, { ten: 'lancan' + s, bong: 80 })),
    // doi nghe da chau: ngoi xom, dau ngang, bom long, duoi cuon
    ...[-1, 1].map((s) => v(s * 620, 1280, (g) => { const DA = '#9a948a', NET = '#6f6a62';
      g.save(); if (s < 0) g.scale(-1, 1);
      kh(g, R(-74, -24, 148, 24, 4), '#a8a195', null, 3.2);                                                   // be da
      kh(g, curve([[-62, -24, 1], [-66, -78], [-40, -116], [4, -126, 1], [44, -112], [58, -72], [56, -24, 1]]), DA,
        (q) => daTang(q, 130, 104, DA, s + 5), 3.6);                                                          // than ngoi xom
      kh(g, curve([[-62, -24, 1], [-72, -56], [-58, -84], [-40, -86, 1], [-34, -56], [-36, -24, 1]]), DA, null, 3);  // chan truoc
      net(g, [[-58, -26], [-70, -24]], 7, NET); net(g, [[-48, -26], [-60, -24]], 7, NET);                     // vuot
      kh(g, curve([[26, -108, 1], [16, -150], [34, -182], [66, -186, 1], [92, -166], [94, -132], [74, -108, 1]]), DA,
        (q) => { kh(q, ell(78, -150, 9, 7), '#5f5a52', null, 1.8);                                            // mat
          net(q, [[86, -132], [96, -128]], 4, NET); net(q, [[60, -118], [84, -116]], 4.4, NET); }, 3.4);      // mom
      for (let k = 0; k < 5; k++) { const a2 = -1.9 + k * 0.42;                                               // bom long gay
        kh(g, ell(30 + Math.cos(a2) * 30, -146 + Math.sin(a2) * 36, 13, 11), '#8e887c', null, 2.4); }
      kh(g, ell(92, -178, 8, 10), DA, null, 2.2); kh(g, ell(56, -188, 9, 11), DA, null, 2.2);                 // tai - sung
      kh(g, curve([[-62, -62, 1], [-92, -72], [-104, -98], [-88, -118, 1], [-70, -108], [-74, -88], [-62, -80, 1]]), DA, null, 3);  // duoi cuon
      g.restore(); }, { ten: 'nghe' + s, bong: 90 })),
    // co soai chu Tran
    ...[-1, 1].map((s) => v(s * 880, 1120, (g) => vat(g, 'cosoaitran', 0, 0, { cao: 460, w: 160, caoCo: 160, t: M.t || 0, chu: s > 0 ? '陳' : '安', mau: s > 0 ? SON : '#2f4f6a' }), { ten: 'co' + s })),
    v(0, 940, (g) => { kh(g, R(-140, -52, 280, 52, 5), '#6a3a2a', (q) => vanGo(q, -138, -50, 276, 48, '#6a3a2a', 5, 2.2), 3.4); d('luhuong', 0, -52, { s: 1.15 }); }, { ten: 'huongan', bong: 90 }),
    ...[[-1360, 1560, 0], [1400, 1680, 1]].map(([x, z, i]) => v(x, z, (g) => cay(g, 'da', { cao: 540, seed: i + 7 }), { ten: 'cay' + i, bong: 130, lay: 0.7 }))],
  den: demT([{ x: 0, y: 250, z: 900, r: 760, loai: 'dau' }, { x: -240, y: 940, z: 1500, r: 1600, loai: 'trang', m: 0.6 }]),
  dienanh: { suong: 0.24, no: 0.12 },
  goc: { toan: { x: 0, y: 222, z: -500, f: 1060, hor: 600 }, trung: { x: -40, y: 196, z: 220, f: 1190, hor: 590 }, can: { x: 210, y: 174, z: 560, f: 1330, hor: 580 },
    dien: { x: 0, y: 224, z: 980, f: 1150, hor: 566 }, them: { x: 0, y: 190, z: 760, f: 1240, hor: 584 }, thap: { x: 0, y: 60, z: 420, f: 1040, hor: 854 } },
  dung: { giua: [0, 540], them: [0, 1340], huongan: [0, 800], trai: [-320, 640], phai: [320, 640] } });

// ======================= 13. BON BOI CANH THOI TRAN =======================
// Thay bon boi canh cu mang dang thoi Nguyen (congthanh = Ngo Mon Hue, kecho, thuongcang, langvua).
// Dac trung Ly–Tran giu o day: mai ngoi mui hai thap va it cong, la de tren bo noc, chan tang sen,
// go moc khong son do thiep vang, tuong thanh dat dam boc gach moc, gom hoa nau.

// -- la de: hoa van mai dac trung Ly–Tran, hinh la bo de, trong long cuon van hoac phuong --
const laDe = (g, h = 90, c = '#8d8378', lech = 0) => {
  const w = h * 0.78;
  const P = curve([[0, -h, 1], [w * 0.46, -h * 0.66], [w * 0.5, -h * 0.26], [w * 0.2, 0, 1], [-w * 0.2, 0, 1], [-w * 0.5, -h * 0.26], [-w * 0.46, -h * 0.66]]);
  g.save(); if (lech) g.rotate(lech);
  kh(g, P, c, (q) => {
    net(q, [[0, -4], [0, -h * 0.84]], 2.6, toi(c, 0.5), 0.8);                       // gan giua
    for (const s of [-1, 1]) for (let i = 1; i <= 3; i++) {                          // van cuon hai ben
      const y = -h * (0.18 + i * 0.2);
      net(q, [[0, y], [s * w * 0.18, y - h * 0.05], [s * w * 0.3, y - h * 0.16]], 2, toi(c, 0.4), 0.62);
    }
  }, 3, INK);
  g.restore();
};

// -- chan tang sen: de cot da cham canh sen, dao duoc nhieu o Hoang thanh Thang Long --
const chanSen = (g, r = 34, c = '#9b958a') => {
  kh(g, R(-r, -16, r * 2, 16, 3), c, null, 2.6, INK);
  kh(g, ell(0, -16, r * 0.92, 13), c, (q) => {
    for (let i = -3; i <= 3; i++) { const x = i * r * 0.27; q.fillStyle = toi(c, 0.16); q.fill(curve([[x - r * 0.14, -16], [x, -26], [x + r * 0.14, -16]])); q.strokeStyle = toi(c, 0.45); q.lineWidth = 1.4; q.stroke(); }
  }, 2.6, INK);
};

// -- cot go moc dung tren chan tang sen --
const cotTran = (g, x, nen, h, w = 26, c = '#5c4330') => {
  g.save(); g.translate(x, nen); chanSen(g, w * 1.5); go(g, -w / 2, -h, w, h, c, x, 3.2); g.restore();
};

// -- tuong thanh: loi dat dam, mat ngoai boc gach moc xam, khong to mau --
const thanhTran = (g, w, h, cua = []) => {
  kh(g, R(-w / 2, -h, w, h), '#9c8f78', (q) => {
    datDap(q, w, h, '#9c8f78', 5);
    q.save(); q.beginPath(); q.rect(-w / 2, -h, w, h * 0.52); q.clip();              // phan tren boc gach
    tuongGach(q, w, h, '#8d8073', { bw: 46, bh: 16, reu: 1 }); q.restore();
    net(q, [[-w / 2, -h * 0.52], [w / 2, -h * 0.52]], 2.4, '#6e6355', 0.5);
  }, 3.6, INK);
  kh(g, R(-w / 2 - 10, -h - 20, w + 20, 22, 2), '#8d8073', null, 3, INK);            // mu tuong
  for (let x = -w / 2 + 30; x < w / 2; x += 108) kh(g, R(x, -h - 54, 56, 36, 2), '#8d8073', null, 2.6, INK);  // lo chau mai
  for (const [x, cw, ch] of cua) {                                                    // cua vom gach
    const P = curve([[x - cw / 2, 0, 1], [x - cw / 2, -ch + cw * 0.5], [x - cw * 0.36, -ch + cw * 0.12], [x, -ch], [x + cw * 0.36, -ch + cw * 0.12], [x + cw / 2, -ch + cw * 0.5], [x + cw / 2, 0, 1]]);
    kh(g, P, '#2a2119', (q) => { q.fillStyle = rg(q, x, -ch * 0.3, cw, [0, '#453526'], [1, '#1d1712']); q.fill(P); }, 4, INK);
    g.save(); g.lineWidth = 7; g.strokeStyle = '#7d7164'; g.stroke(P); g.restore();
  }
};

// -- vong lau tren cong: go moc, mai ngoi mui hai thap, la de hai dau noc --
const vongLau = (g, w, h = 150, cm = '#6e6459') => {
  g.save();
  kh(g, R(-w / 2, -h, w, h), '#7d6a4e', (q) => vachGo(q, w, h, '#7d6a4e', { seed: 6 }), 3.4, INK);
  for (let i = 0; i <= 4; i++) { const x = -w / 2 + i * w / 4; net(g, [[x, 0], [x, -h]], 3, '#4e3b28', 0.85); }
  for (let i = 0; i < 4; i++) { const x = -w / 2 + (i + 0.5) * w / 4; kh(g, R(x - 26, -h + 26, 52, h - 58, 2), '#2b2219', null, 2.6, INK); for (const q of [-13, 0, 13]) net(g, [[x + q, -h + 28], [x + q, -32]], 2.2, '#6b6052', 0.8); }
  g.translate(0, -h); mai(g, w + 96, 76, { loai: 'hai', mau: cm, dinh: 0.76, cong: 0.16, dao: 0.34 });
  g.save(); g.translate(0, -74); for (const s of [-1, 1]) { g.save(); g.translate(s * (w + 96) * 0.355, 10); laDe(g, 40, '#7f7569', s * 0.26); g.restore(); }
  g.translate(0, 6); laDe(g, 30, '#837969'); g.restore();   // la de nho giua bo noc
  g.restore();
};

// -------- 13.1 CONG THANH THANG LONG (cua Dai Hung, La Thanh thoi Tran) --------
themCanh('congthanhtran', { nhan: 'Cổng thành Thăng Long', nhom: 'vietco', ngoai: 1, gio: 'chieu', hat: 163, xaSan: 4200, gan: 1500,
  troi: { nui: [40, 26, 0.1], lom: 0.5 },
  san: sanDat('#8e8065', { day: 0.6 }),
  trenSan(q, { p, m }) {
    duongMon(q, p, [[0, 2300, 430], [0, 1300, 450], [0, 300, 470]], '#a2957c');
    const r = rng(11);
    for (let i = 0; i < 26; i++) { const [x, y, s] = p((r() - 0.5) * 2600, 300 + r() * 1900); q.save(); q.translate(x, y); q.scale(s, s); coBui(q, 0, 0, 0.8 + r() * 0.5, r, '#7d8a5a'); q.restore(); }
  },
  vat: (m) => [
    v(0, 3600, (g) => hangCay(g, 7000, { h: 330, seed: 5 })),
    v(0, 2500, (g) => luyTre(g, { cao: 520, seed: 3 })),
    // than thanh: dat dam boc gach, mot cua vom giua
    v(0, 2150, (g) => { thanhTran(g, 2100, 620, [[0, 300, 470]]); }, { ten: 'thanh' }),
    // vong lau tren cong + bien chu Han "Dai Hung"
    v(0, 2180, (g) => { vongLau(g, 680, 190); g.save(); g.translate(0, -190); kh(g, R(-104, -34, 208, 48, 3), '#6b5a3f', null, 3, INK); chuHan(g, '大興', 0, -2, '#d7c49a', 32); g.restore(); }, { y: 644 }),
    // hai goc thanh: chong lau thap
    ...[-1, 1].flatMap((s) => [
      v(s * 1240, 2150, (g) => { thanhTran(g, 500, 560, []); }, { ten: 'goc' }),
      v(s * 1240, 2180, (g) => vongLau(g, 330, 130, '#6a6055'), { y: 584 }),
      dd('coduoi', s * 800, 2010, { mau: '#8f3a2c', h: 440, bong: 18, le: s * 0.02 }),
      // gia giao va linh gac duoi chan thanh
      v(s * 540, 1620, (g) => { for (const q of [-78, 78]) go(g, q - 9, -170, 18, 170, '#6b5438', q, 3); go(g, -86, -170, 172, 15, '#7a6142', -170, 3);
        for (let i = 0; i < 5; i++) { const x = -64 + i * 32; net(g, [[x, -164], [x + 6, 0]], 5, '#5f4a33', 0.95); net(g, [[x + 4, -196], [x + 6, -162]], 4, '#9aa3ab', 0.95); kh(g, curve([[x + 5, -216], [x + 12, -186], [x + 5, -176], [x - 2, -186]]), '#b7bec6', null, 2, INK); } }, { bong: 40, ten: 'giagiao' }),
      v(s * 1120, 1920, (g) => { g.save(); g.scale(s, 1); nguoiXa(g, 0.84, { mau: '#55614e', dau: 0 });
        net(g, [[26, -46], [30, -300]], 7, '#6b5438', 1); kh(g, curve([[29, -340], [37, -302], [29, -288], [21, -302]]), '#b7bec6', null, 2.2, INK);   // ngon giao
        g.translate(0, -186); muTru(g, 0.86); g.restore(); }, { bong: 44, ten: 'gac' }),
    ]),
    // cot co thap truoc cong
    v(-540, 1760, (g) => { cotTran(g, 0, 0, 430, 20); g.save(); g.translate(0, -430); vat(g, 'cosoaitran', 0, 0, { cao: 240 }); g.restore(); }, { bong: 34, ten: 'cot' }),
    // quan cho nuoc ven duong: chieu, vai, chum
    v(560, 1100, (g) => { for (const q of [-70, 70]) go(g, q - 8, -150, 16, 150, '#6b5438', q, 2.8); g.translate(0, -150); mai(g, 230, 56, { loai: 'tranh', mau: '#9c8657', cong: 0.1 }); g.translate(0, 150); vat(g, 'chum', -40, 0, { s: 0.8 }); vat(g, 'chum', 36, 0, { s: 0.62 }); }, { bong: 54, ten: 'quan' }),
    cv('trau', -820, 1050, { s: 0.92, bong: 60, khi: NGAY }),
    cv('cho', 700, 860, { s: 0.7, bong: 34, khi: NGAY }),
  ],
  den: [{ x: 0, y: 470, z: 2150, r: 760, loai: 'lua', khi: ['dem'] },
    { x: -1180, y: 420, z: 2150, r: 460, loai: 'lua', khi: ['dem'] },
    { x: 1180, y: 420, z: 2150, r: 460, loai: 'lua', khi: ['dem'] }],
  dienanh: { suong: 0.3, bui: 0.34, no: 0.1 },
  goc: { toan: { x: 0, y: 200, z: -320, f: 1120, hor: 690 },
    trung: { x: -200, y: 180, z: 620, f: 1180, hor: 700, bo: ['quan'] },
    can: { x: 120, y: 250, z: 1480, f: 1300, hor: 560, bo: ['giagiao', 'quan'] },
    thap: { x: 420, y: 70, z: 500, f: 1120, hor: 820, bo: ['cho'] },
    cong: { x: 0, y: 190, z: 1420, f: 1260, hor: 676 } },
  dung: { giua: [0, 600], cong: [0, 1850], trai: [-360, 900], phai: [360, 900] } });

// -------- 13.2 KE CHO THANG LONG (phuong pho thoi Tran, ven song To Lich) --------
// Nha thap mai tranh va mai ngoi mui hai, mat tien mo bang liep tre, khong co bien son thep vang
// kieu pho Hoa. Hang chu luc: gom hoa nau Thien Truong, chieu coi, lua, ca kho, trau cau, muoi.

const gomHoaNau = (g, x, y, s = 1) => {        // chum gom men nau hoa van khac chim thoi Tran
  g.save(); g.translate(x, y); g.scale(s, s);
  const P = curve([[-30, 0, 1], [-38, -26], [-30, -56], [-16, -72, 1], [16, -72, 1], [30, -56], [38, -26], [30, 0, 1]]);
  kh(g, P, '#c9a877', (q) => {
    q.save(); q.clip(P);
    q.fillStyle = '#7a4a24'; q.fillRect(-40, -52, 80, 11); q.fillRect(-40, -24, 80, 8);
    for (let i = -1; i <= 1; i++) { q.fillStyle = '#7a4a24'; q.fill(ell(i * 19, -38, 7, 9)); net(q, [[i * 19 - 11, -34], [i * 19, -44], [i * 19 + 11, -34]], 2.4, '#7a4a24', 0.9); }
    q.restore();
  }, 3, INK);
  kh(g, ell(0, -72, 19, 6), '#b08d5e', null, 2.4, INK);
  g.restore();
};

const sapHang = (g, w, h, ve, cm = '#9c8657') => {   // sap go co mai tranh dua ra, liep tre hai ben
  for (const q of [-w / 2 + 12, w / 2 - 26]) go(g, q, -h, 16, h, '#6b5438', q, 3);
  g.save(); g.translate(0, -h); mai(g, w + 70, 54, { loai: 'tranh', mau: cm, cong: 0.08 }); g.restore();
  go(g, -w / 2, -96, w, 15, '#7a6142', -96, 3.2);                                   // mat sap
  for (const q of [-w / 2 + 20, w / 2 - 34]) go(g, q, -82, 13, 82, '#6b5438', q, 2.6);
  if (ve) { g.save(); g.translate(0, -96); ve(g); g.restore(); }
};

const nhaPhuong = (g, w, h, mt = 'tranh', cm) => {    // nha phuong: khung go, vach dat, mat tien mo
  kh(g, R(-w / 2, -h, w, h), '#b0a186', (q) => { tuongVua(q, w, h, '#b0a186', { seed: 4 }); }, 3.4, INK);
  for (let i = 0; i <= 3; i++) { const x = -w / 2 + i * w / 3; go(g, x - 8, -h, 16, h, '#5f4a33', x, 3); }
  kh(g, R(-w / 2 + 26, -h + 24, w * 0.42, h - 40, 2), '#2e251b', (q) => {            // cua hang mo
    for (let k = 0; k < 4; k++) net(q, [[-w / 2 + 36 + k * (w * 0.42 - 20) / 4, -h + 26], [-w / 2 + 36 + k * (w * 0.42 - 20) / 4, -16]], 2.2, '#6a5f4e', 0.7);
  }, 2.8, INK);
  kh(g, R(w * 0.06, -h + 38, w * 0.26, h * 0.38, 2), '#5a4a33', null, 2.6, INK);     // cua so chan song
  for (let k = 0; k < 4; k++) net(g, [[w * 0.09 + k * w * 0.064, -h + 40], [w * 0.09 + k * w * 0.064, -h + 38 + h * 0.38]], 2.4, '#8a7c62', 0.8);
  g.save(); g.translate(0, -h); mai(g, w + 86, mt === 'tranh' ? 74 : 62, { loai: mt, mau: cm || (mt === 'tranh' ? '#9c8657' : '#6e6459'), cong: 0.12, dao: mt === 'hai' ? 0.26 : 0 });
  if (mt === 'hai') { g.translate(0, -62); for (const s of [-1, 1]) { g.save(); g.translate(s * (w + 86) * 0.34, 8); laDe(g, 30, '#7f7569', s * 0.24); g.restore(); } }
  g.restore();
};

themCanh('kechotran', { nhan: 'Kẻ Chợ Thăng Long', nhom: 'vietco', ngoai: 1, gio: 'sang', hat: 163, xaSan: 3000, gan: 900,
  troi: { nui: [26, 18, 0.08], lom: 0.3 },
  san: sanDat('#8f8266', { day: 0.7 }),
  trenSan(q, { p, m }) {
    duongMon(q, p, [[0, 2200, 500], [-40, 1200, 520], [-60, 200, 540]], '#a79a80');
    const r = rng(17);
    for (let i = 0; i < 18; i++) { const [x, y, s] = p((r() - 0.5) * 2200, 300 + r() * 1700); q.save(); q.translate(x, y); q.scale(s, s); coBui(q, 0, 0, 0.6 + r() * 0.4, r, '#7f8c5c'); q.restore(); }
  },
  vat: (m) => [
    // cuoi pho: cong phuong, khong de hang cay chan ngang
    v(0, 3100, (g) => { thanhTran(g, 980, 300, [[0, 230, 240]]); }, { ten: 'congphuong' }),
    v(0, 3120, (g) => vongLau(g, 360, 120, '#6a6055'), { y: 324 }),
    v(-1500, 3000, (g) => hangCay(g, 1900, { h: 300, seed: 9 })),
    v(1500, 3000, (g) => hangCay(g, 1900, { h: 300, seed: 12 })),
    // hai day nha phuong lui dan, long duong hep
    ...[-1, 1].flatMap((s) => [
      v(s * 700, 2560, (g) => { g.save(); g.scale(s, 1); nhaPhuong(g, 540, 310, 'tranh', '#a08a5c'); g.restore(); }, { ten: 'nha' }),
      v(s * 720, 2020, (g) => { g.save(); g.scale(s, 1); nhaPhuong(g, 560, 330, 'hai'); g.restore(); }, { ten: 'nha' }),
      v(s * 750, 1500, (g) => { g.save(); g.scale(s, 1); nhaPhuong(g, 580, 300, 'tranh'); g.restore(); }, { ten: 'nha' }),
      v(s * 800, 1000, (g) => { g.save(); g.scale(s, 1); nhaPhuong(g, 600, 320, 'hai', '#6a6055'); g.restore(); }, { ten: 'nha' }),
      dd('coduoi', s * 540, 2320, { mau: '#8f6a38', h: 270, bong: 12, le: s * 0.02 }),
      dd('coduoi', s * 560, 1760, { mau: '#7a5a46', h: 250, bong: 12, le: -s * 0.02 }),
    ]),
    // sap hang hai ben long duong
    v(-430, 2180, (g) => sapHang(g, 300, 200, (q) => { gomHoaNau(q, -74, 0, 0.7); gomHoaNau(q, -8, 0, 0.84); gomHoaNau(q, 58, 0, 0.64); }), { bong: 62, ten: 'gom2' }),
    v(430, 1960, (g) => sapHang(g, 310, 205, (q) => {
      for (let i = 0; i < 3; i++) { const x = -86 + i * 44; kh(q, R(x - 16, -50, 32, 50, 3), ['#d8c88e', '#c9b477', '#e0d2a0'][i], (w) => { for (let k = 0; k < 4; k++) net(w, [[x - 14, -44 + k * 11], [x + 14, -44 + k * 11]], 1.6, '#9c8a56', 0.7); }, 2.4, INK); }
      for (let i = 0; i < 3; i++) { const x = 42 + i * 32; kh(q, R(x - 13, -42, 26, 42, 4), ['#8f3a4a', '#2f5a6a', '#6a4a7a'][i], null, 2.4, INK); }
    }, '#a89166'), { bong: 64, ten: 'chieu2' }),
    v(-470, 1400, (g) => sapHang(g, 330, 210, (q) => { gomHoaNau(q, -96, 0, 0.82); gomHoaNau(q, -20, 0, 1); gomHoaNau(q, 62, 0, 0.74); vat(q, 'batsat', 116, -4, { s: 0.9 }); }), { bong: 72, ten: 'gom' }),
    v(480, 1200, (g) => sapHang(g, 340, 215, (q) => {
      for (let i = 0; i < 4; i++) { const x = -118 + i * 42; net(q, [[x, -8], [x, -74]], 6, '#6b5438', 1); for (let k = 0; k < 3; k++) kh(q, curve([[x - 4, -70 + k * 20], [x + 16, -78 + k * 20], [x + 22, -64 + k * 20], [x + 2, -56 + k * 20]]), '#a8894e', null, 2, INK); }   // ca kho treo
    }, '#9c8657'), { bong: 74, ten: 'ca' }),
    // gong ganh, thung muoi, rau giua long duong
    v(-150, 880, (g) => { for (const q of [-66, 66]) { kh(g, R(q - 40, -46, 80, 46, 7), '#9c8355', (w) => { for (let k = 0; k < 4; k++) net(w, [[q - 38, -42 + k * 12], [q + 38, -42 + k * 12]], 2, '#7d6743', 0.7); }, 2.8, INK);
        kh(g, ell(q, -46, 42, 12), '#d6cdb6', null, 2.6, INK); for (const u of [-1, 1]) net(g, [[q + u * 30, -48], [q + u * 8, -96]], 3, '#8a7a56', 0.9); }
      net(g, [[-108, -96], [0, -104], [108, -96]], 9, '#7a6142', 1); }, { bong: 48, ten: 'ganh' }),
    v(250, 700, (g) => { for (let i = 0; i < 11; i++) { const a2 = i * 0.571, x = Math.cos(a2) * 30, y = -34 + Math.sin(a2) * 9;
        kh(g, curve([[x, y + 10], [x - 13, y - 6], [x - 3, y - 22], [x + 9, y - 8]]), ['#5f7a3c', '#6f8a46', '#4f6a33'][i % 3], null, 2, INK); }   // rau cai nho khoi ro
      kh(g, R(-40, -30, 80, 30, 6), '#9c8355', (q) => { for (let k = 0; k < 4; k++) net(q, [[-38, -26 + k * 8], [38, -26 + k * 8]], 2, '#7d6743', 0.7); }, 2.8, INK);
      kh(g, ell(0, -30, 42, 11), '#ad9466', null, 2.6, INK); }, { bong: 40, ten: 'rau' }),
    v(-760, 760, (g) => { vat(g, 'chum', 0, 0, { s: 0.9 }); vat(g, 'chum', 54, 0, { s: 0.66 }); }, { bong: 44, ten: 'chum' }),
    cv('cho', -300, 640, { s: 0.68, bong: 30, khi: NGAY }),
    cv('ga', 380, 560, { s: 0.6, bong: 22, khi: NGAY }),
    cv('lon', 820, 1420, { s: 0.72, bong: 34, khi: NGAY }),
    cv('trau', -900, 1700, { s: 0.85, bong: 50, khi: NGAY }),
  ],
  den: [{ x: -580, y: 230, z: 1320, r: 420, loai: 'lua', khi: ['dem'] },
    { x: 600, y: 230, z: 1240, r: 420, loai: 'lua', khi: ['dem'] },
    { x: 0, y: 300, z: 2200, r: 620, loai: 'lua', khi: ['dem'] }],
  dienanh: { suong: 0.26, bui: 0.42, no: 0.1 },
  goc: { toan: { x: 0, y: 205, z: -260, f: 1100, hor: 650 },
    trung: { x: -120, y: 185, z: 560, f: 1180, hor: 660 },
    can: { x: 200, y: 165, z: 1050, f: 1300, hor: 670 },
    thap: { x: 300, y: 72, z: 420, f: 1120, hor: 830 },
    sap: { x: -170, y: 168, z: 1010, f: 1320, hor: 646 } },
  dung: { giua: [0, 700], pho: [0, 1500], trai: [-330, 1000], phai: [330, 1000] } });

// -------- 13.3 THUONG CANG VAN DON (trang Van Don, vinh Bai Tu Long) --------
// Van Don lap nam 1149, den thoi Tran la cang ngoai thuong lon nhat Dai Viet.
// Dac trung: dao da voi dung thang giua vinh, ben da, kho hang san go tren coc, thuyen manh
// buom cot bang nan, hang xuat la gom Thien Truong dong trong kien lot rom.

const daoDaVoi = (g, w, h, seed = 3, c = '#5e6f68') => {   // nui da voi vach dung, chan bi song khoet
  const r = rng(seed), b = w / 2;
  const P = [[-b, 0, 1], [-b * 0.9, -h * 0.34, 1], [-b * (0.64 + r() * 0.12), -h * (0.8 + r() * 0.1), 1],
    [-b * 0.34, -h * (0.95 + r() * 0.05), 1], [-b * 0.05, -h * 0.9, 1], [b * 0.16, -h, 1],
    [b * (0.46 + r() * 0.12), -h * (0.84 + r() * 0.1), 1], [b * 0.82, -h * 0.38, 1], [b, 0, 1]];
  kh(g, curve(P), c, (q) => {
    q.save(); q.clip(curve(P));
    q.fillStyle = toi(c, 0.26); q.fillRect(-b, -h * 0.07, w, h * 0.07);                 // ngan khoet chan dao
    for (let i = 0; i < 16; i++) { const x = -b + r() * w, y = -r() * h * 0.9;          // ranh doc tren vach
      net(q, [[x, y], [x + (r() - 0.5) * 16, y + h * (0.16 + r() * 0.3)]], 2.2 + r() * 2, toi(c, 0.3), 0.45); }
    q.fillStyle = sang(c, 0.2); q.beginPath();                                           // mang sang ben trai
    q.moveTo(-b, 0); q.lineTo(-b * 0.5, -h * 0.85); q.lineTo(-b * 0.2, -h * 0.86); q.lineTo(-b * 0.55, 0); q.fill();
    for (let i = 0; i < 9; i++) { const x = -b + r() * w, y = -h * (0.22 + r() * 0.66); // bui cay bam vach
      q.fillStyle = ['#4a6440', '#3f5838', '#55704a'][i % 3]; q.fill(ell(x, y, 13 + r() * 13, 8 + r() * 6)); }
    q.restore();
  }, 3.4, INK);
};


const khoCoc = (g, w, h) => {                 // kho hang san go tren coc, mai tranh
  for (const q of [-w / 2 + 16, -w / 6, w / 6, w / 2 - 28]) net(g, [[q, 0], [q, -92]], 11, '#5f4a33', 1);
  go(g, -w / 2, -106, w, 16, '#7a6142', -106, 3.2);
  kh(g, R(-w / 2 + 8, -h - 106, w - 16, h, 2), '#a08a62', (q) => vachGo(q, w - 16, h, '#a08a62', { seed: 7 }), 3.2, INK);
  kh(g, R(-w * 0.16, -h - 90, w * 0.32, h - 24, 2), '#2e251b', null, 2.8, INK);
  g.save(); g.translate(0, -h - 106); mai(g, w + 72, 70, { loai: 'tranh', mau: '#9c8657', cong: 0.1 }); g.restore();
};

const thuyenManh = (g, dai = 420, c = '#7a5f42', buom = '#c3b188') => {  // thuyen buon buom nan
  kh(g, curve([[-dai / 2, -34, 1], [-dai * 0.42, 10], [0, 26], [dai * 0.42, 10], [dai / 2, -38, 1], [dai * 0.4, -46], [-dai * 0.4, -44]]), c,
    (q) => { for (let i = 0; i < 6; i++) net(q, [[-dai * 0.44, -30 + i * 10], [dai * 0.44, -32 + i * 10]], 2, toi(c, 0.4), 0.55); }, 3.4, INK);
  net(g, [[0, -40], [0, -dai * 0.62]], 9, '#5f4a33', 1);                               // cot buom
  kh(g, curve([[6, -dai * 0.6, 1], [dai * 0.3, -dai * 0.52], [dai * 0.3, -dai * 0.08], [6, -dai * 0.12, 1]]), buom,
    (q) => { for (let i = 1; i < 7; i++) net(q, [[8, -dai * 0.6 + i * dai * 0.072], [dai * 0.3, -dai * 0.52 + i * dai * 0.064]], 2.2, toi(buom, 0.26), 0.7); }, 3, INK);
  kh(g, R(-dai * 0.34, -82, dai * 0.2, 44, 3), '#8a6f4e', null, 2.8, INK);             // khoang lai
  g.save(); g.translate(-dai * 0.24, -82); mai(g, dai * 0.26, 24, { loai: 'tranh', mau: '#a08a5c' }); g.restore();
};

themCanh('bencangtran', { nhan: 'Thương cảng Vân Đồn', nhom: 'vietco', ngoai: 1, gio: 'sang', hat: 163, xaSan: 5200, gan: 1000,
  troi: { nui: [30, 20, 0.07], lom: 0.3 },
  san: sanDat('#9a8f74', { day: 0.5 }),
  trenSan(q, { p }) {
    const t = M.t || 0, Z0 = 1950, Z1 = 5200, W = 7000;                                 // mep nuoc o z 1950
    const A = p(-W, Z0), B = p(W, Z0), C = p(W, Z1), D = p(-W, Z1);
    q.save(); q.beginPath(); q.moveTo(A[0], A[1]); q.lineTo(B[0], B[1]); q.lineTo(C[0], C[1]); q.lineTo(D[0], D[1]); q.closePath();
    q.fillStyle = lg(q, A[0], D[1], A[0], A[1], [0, '#5b7f8c'], [0.55, '#6b8f9c'], [1, '#89aab3']); q.fill();
    q.clip();
    for (let i = 0; i < 16; i++) {                                                       // van song chay ngang
      const z = Z0 + (Z1 - Z0) * (i / 16) ** 1.5, [, y0] = p(0, z), lw = Math.max(1.4, 7 - i * 0.4);
      q.beginPath(); for (let x = -W; x <= W; x += 320) { const [sx, sy] = p(x, z); if (x === -W) q.moveTo(sx, sy); else q.lineTo(sx, sy + Math.sin(x / 520 + t * (0.7 + i * 0.1)) * (9 - i * 0.4)); }
      q.strokeStyle = i % 2 ? '#9fbcc4' : '#4e7383'; q.globalAlpha = 0.5 - i * 0.022; q.lineWidth = lw; q.stroke();
    }
    q.globalAlpha = 1; q.restore();
    const r = rng(23); q.save();
    for (let i = 0; i < 22; i++) { const [x, y, s] = p((r() - 0.5) * 2400, 300 + r() * 1500); q.save(); q.translate(x, y); q.scale(s, s); reu(q, r, 70, 15); q.restore(); }
    const [lx, ly] = p(-W, Z0), [rx, ry] = p(W, Z0);                                     // vet nuoc uot tren bo
    q.strokeStyle = '#7f8e85'; q.globalAlpha = 0.5; q.lineWidth = 9; q.beginPath(); q.moveTo(lx, ly + 6); q.lineTo(rx, ry + 6); q.stroke();
    q.restore();
  },
  vat: (m) => [
    // mat vinh trai rong, dao da voi noi phia xa
    v(0, 3600, (g) => { matSong(g, M.t || 0, 11000, 880, { c1: '#5b7f8c', c2: '#86a8b2' }); }, { ten: 'vinh' }),
    // dao da voi dung ngay mep nuoc, ve sau khi co mat vinh de khong bi che
    v(-2100, 3480, (g) => daoDaVoi(g, 980, 470, 3)),
    v(300, 3520, (g) => daoDaVoi(g, 1060, 540, 6, '#64756d')),
    v(2250, 3440, (g) => daoDaVoi(g, 820, 390, 9, '#6b7c74')),
    v(-980, 3380, (g) => daoDaVoi(g, 540, 280, 12, '#72837b')),
    v(1420, 3400, (g) => daoDaVoi(g, 460, 230, 15, '#78887f')),
    v(-120, 3300, (g) => daoDaVoi(g, 360, 170, 18, '#7e8d84')),
    // doan thuyen buon neo ngoai vinh
    v(-1150, 3180, (g) => { g.save(); g.scale(0.9, 0.9); thuyenManh(g, 420); g.restore(); }, { ten: 'thuyenxa', bong: 0 }),
    v(950, 3080, (g) => { g.save(); g.scale(0.84, 0.84); thuyenManh(g, 380, '#6f5a42', '#b7a67e'); g.restore(); }, { ten: 'thuyenxa', bong: 0 }),
    v(-260, 3260, (g) => { g.save(); g.scale(0.72, 0.72); thuyenManh(g, 350, '#75604a', '#cabb95'); g.restore(); }, { bong: 0 }),
    // cau tau go tren coc dam ra vinh
    v(0, 2500, (g) => { for (let i = -6; i <= 6; i++) net(g, [[i * 110, 40], [i * 110, -96]], 13, '#5f4a33', 1);
      go(g, -720, -112, 1440, 20, '#7a6142', -112, 3.4); for (let i = -13; i <= 13; i++) net(g, [[i * 54, -112], [i * 54, -92]], 3, '#6b5438', 0.8); }, { ten: 'cautau' }),
    // thuyen cap ben
    v(-430, 2340, (g) => { g.save(); g.scale(1.05, 1.05); thuyenManh(g, 460); g.restore(); }, { ten: 'thuyenben', bong: 0 }),
    v(560, 2300, (g) => { g.save(); g.scale(0.98, 0.98); thuyenManh(g, 420, '#6f5a42', '#b7a67e'); g.restore(); }, { bong: 0 }),
    // kho hang tren coc hai ben ben da
    v(-1150, 1900, (g) => khoCoc(g, 620, 280), { bong: 90, ten: 'kho' }),
    v(1180, 1800, (g) => khoCoc(g, 580, 260), { bong: 88, ten: 'kho' }),
    // kien hang gom lot rom xep tren ben
    v(-520, 1350, (g) => { for (const [x, z2, s2] of [[-90, 0, 1], [10, 0, 0.9], [96, 0, 0.82], [-40, -1, 0.74]]) { g.save(); g.translate(x, z2 * 20); g.scale(s2, s2); vat(g, 'kienhang', 0, 0, { s: 1 }); g.restore(); } }, { bong: 56, ten: 'kien' }),
    v(430, 1180, (g) => { gomHoaNau(g, -70, 0, 1.05); gomHoaNau(g, 8, 0, 0.88); gomHoaNau(g, 76, 0, 1.15); vat(g, 'ro', 140, 0, { s: 0.9 }); }, { bong: 50, ten: 'gomcang' }),
    v(-120, 980, (g) => { vat(g, 'neogo', 0, 0, { s: 1.15 }); }, { bong: 44, ten: 'neo' }),
    v(860, 1500, (g) => { vat(g, 'chum', 0, 0, { s: 1 }); vat(g, 'chum', 64, 0, { s: 0.78 }); vat(g, 'thunggo', -66, 0, { s: 0.92 }); }, { bong: 48, ten: 'chumcang' }),
    // can cau tre keo hang len kho
    v(-880, 1620, (g) => { net(g, [[0, 0], [20, -300]], 12, '#8a7a48', 1); net(g, [[18, -286], [190, -236]], 9, '#8a7a48', 1); net(g, [[186, -238], [188, -140]], 3.4, '#6b5438', 0.95);
      kh(g, R(166, -140, 46, 42, 4), '#9c8355', null, 2.8, INK); net(g, [[0, -10], [-70, -150]], 6, '#8a7a48', 0.9); }, { bong: 40, ten: 'caucau' }),
    dd('coduoi', -1420, 2050, { mau: '#8f3a2c', h: 420, bong: 16 }),
    dd('coduoi', 1450, 1980, { mau: '#8f6a38', h: 400, bong: 16, le: 0.02 }),
    cv('chim', -600, 3000, { s: 0.6, bay: 1, khi: NGAY }),
  ],
  den: [{ x: -1150, y: 400, z: 1900, r: 520, loai: 'lua', khi: ['dem'] },
    { x: 1180, y: 380, z: 1800, r: 500, loai: 'lua', khi: ['dem'] },
    { x: 0, y: 160, z: 2500, r: 620, loai: 'dau', khi: ['dem'] }],
  dienanh: { suong: 0.3, bui: 0.24, no: 0.14, mau: 0.4 },
  goc: { toan: { x: 0, y: 235, z: -420, f: 1080, hor: 612 },
    trung: { x: -140, y: 200, z: 700, f: 1180, hor: 620 },
    can: { x: 260, y: 172, z: 1200, f: 1320, hor: 640 },
    thap: { x: 380, y: 66, z: 560, f: 1120, hor: 806 },
    ben: { x: 0, y: 215, z: 1500, f: 1200, hor: 596 },
    bien: { x: -120, y: 250, z: 2150, f: 1060, hor: 500 } },
  dung: { giua: [0, 900], cautau: [0, 2200], trai: [-520, 1200], phai: [520, 1200] } });

// -------- 13.4 LANG TRAN O AN SINH (Dong Trieu) --------
// Khu lang mo nha Tran: go dat dap, tuong da thap bao quanh, duong than dao co tuong thu da
// (trau da, cho da, ngua da - tuong An Sinh con lai den nay), bia dat tren be sen, thong va dai.
// Khong dung bi dinh, binh phong gom mau hay cong tam quan son do kieu Nguyen.

const thuDa = (g, loai = 'trau', s = 1, c = '#8e9490') => {     // tuong thu da nam phuc, nhin ngang
  g.save(); g.scale(s, s);
  const be = (w) => { kh(g, R(-w / 2, -14, w, 18, 2), toi(c, 0.12), null, 3, INK); kh(g, R(-w / 2 - 7, -20, w + 14, 10, 2), c, null, 2.6, INK); };
  const chan = (xs, h) => { for (const x of xs) kh(g, R(x - 13, -h, 26, h - 18, 3), toi(c, 0.08), null, 2.4, INK); };
  if (loai === 'trau') {                                                   // trau da nam phuc, sung cong hinh luoi liem
    be(250);
    chan([-62, -20, 40, 82], 52);
    kh(g, curve([[-96, -20, 1], [-104, -74], [-74, -112], [-10, -124], [62, -118], [96, -88], [100, -22, 1]]), c,
      (q) => { net(q, [[-40, -26], [-36, -104]], 2.4, toi(c, 0.26), 0.5); net(q, [[30, -26], [34, -108]], 2.4, toi(c, 0.26), 0.5); }, 3.2, INK);
    kh(g, curve([[74, -104, 1], [124, -118], [150, -148], [138, -176], [96, -172], [66, -140]]), c,
      (q) => { kh(q, ell(136, -164, 7, 5), toi(c, 0.46), null, 0); kh(q, ell(146, -150, 6, 7), toi(c, 0.5), null, 0); }, 3, INK);   // dau cui
    for (const u of [-1, 1]) kh(g, curve([[100, -168], [112 + u * 10, -200], [142, -206, 1], [128, -178]]), toi(c, 0.08), null, 2.6, INK);   // doi sung
    net(g, [[-96, -78], [-134, -40], [-124, -24]], 7, toi(c, 0.08), 0.95);                                      // duoi
  } else if (loai === 'cho') {                                             // cho da ngoi, tai dung
    be(170);
    chan([-40, 34], 44);
    kh(g, curve([[-56, -18, 1], [-66, -78], [-44, -126], [6, -142], [52, -126], [60, -18, 1]]), c, null, 3.2, INK);
    kh(g, curve([[14, -128, 1], [62, -152], [78, -188], [50, -206], [10, -192], [-2, -154]]), c,
      (q) => { kh(q, ell(66, -186, 6, 5), toi(c, 0.46), null, 0); kh(q, ell(74, -174, 5, 6), toi(c, 0.5), null, 0); }, 3, INK);
    for (const u of [0, 1]) kh(g, curve([[16 + u * 28, -194], [10 + u * 30, -228], [44 + u * 24, -206, 1]]), toi(c, 0.08), null, 2.4, INK);  // tai vech
    net(g, [[-58, -70], [-96, -112], [-82, -126]], 7, toi(c, 0.08), 0.95);
  } else {                                                                 // ngua da dung, bom go
    be(230);
    chan([-66, -28, 36, 78], 96);
    kh(g, curve([[-92, -84, 1], [-100, -150], [-62, -184], [16, -192], [84, -182], [104, -148], [98, -84, 1]]), c, null, 3.2, INK);
    kh(g, curve([[78, -170, 1], [124, -200], [146, -244], [128, -268], [92, -252], [64, -200]]), c,
      (q) => { kh(q, ell(130, -248, 6, 5), toi(c, 0.46), null, 0); kh(q, ell(140, -234, 5, 7), toi(c, 0.5), null, 0); }, 3, INK);
    kh(g, curve([[56, -192], [84, -246], [118, -264], [104, -230], [78, -186]]), toi(c, 0.1), null, 2.6, INK);   // bom
    net(g, [[-92, -146], [-132, -108], [-126, -72]], 8, toi(c, 0.08), 0.95);
  }
  g.restore();
};

// (bia da ve truc tiep trong canh, xem muc 'bia')

themCanh('langtran', { nhan: 'Lăng Trần ở An Sinh', nhom: 'vietco', ngoai: 1, gio: 'chieu', hat: 163, xaSan: 3600, gan: 900,
  troi: { nui: [48, 32, 0.14], lom: 0.6 },
  san: sanDat('#8c8464', { day: 0.6 }),
  trenSan(q, { p }) {
    duongMon(q, p, [[0, 2600, 300], [0, 1400, 320], [0, 200, 340]], '#a79c82');
    const r = rng(29);
    for (let i = 0; i < 26; i++) { const [x, y, s] = p((r() - 0.5) * 2600, 200 + r() * 2000); q.save(); q.translate(x, y); q.scale(s, s); coBui(q, 0, 0, 0.7 + r() * 0.6, r, '#6f7f4c'); q.restore(); }
  },
  vat: (m) => [
    v(0, 3300, (g) => hangCay(g, 6000, { h: 420, seed: 21 })),
    // go lang: dap dat tron, co phu, thong moc quanh
    v(0, 2650, (g) => { const r = rng(31);
      kh(g, curve([[-760, 0, 1], [-660, -150], [-400, -270], [0, -310], [400, -270], [660, -150], [760, 0, 1]]), '#7d8757',
        (q) => { for (let i = 0; i < 40; i++) { const x = (r() - 0.5) * 1400, y = -r() * 280 * (1 - Math.abs(x) / 900); q.fillStyle = ['#6e7a4c', '#879363', '#5f6b42'][i % 3]; q.fill(ell(x, y, 26 + r() * 22, 12 + r() * 8)); } }, 3.6, INK);
    }, { ten: 'go' }),
    v(-620, 2780, (g) => cay(g, 'thong', { cao: 620, seed: 4 }), { bong: 70 }),
    v(680, 2820, (g) => cay(g, 'thong', { cao: 580, seed: 7 }), { bong: 68 }),
    // tuong da thap bao quanh go, cua giua
    v(0, 2280, (g) => { for (const u of [-1, 1]) { g.save(); g.translate(u * 480, 0);
        kh(g, R(-320, -150, 640, 150), '#9a948a', (q) => { for (let i = 0; i < 4; i++) net(q, [[-320, -34 - i * 34], [320, -34 - i * 34]], 2.2, '#7e786e', 0.6); for (let i = -3; i <= 3; i++) net(q, [[i * 92, -150], [i * 92, 0]], 2, '#7e786e', 0.45); }, 3.2, INK);
        kh(g, R(-330, -168, 660, 20, 2), '#a69f93', null, 2.8, INK); g.restore(); }
      for (const u of [-1, 1]) { g.save(); g.translate(u * 170, 0); kh(g, R(-26, -210, 52, 210, 3), '#a69f93', null, 3, INK); g.translate(0, -210); laDe(g, 56, '#9a948a'); g.restore(); } }, { ten: 'tuonglang' }),
    // duong than dao: hai hang tuong thu da
    ...[[1980, 'trau', 1], [1980, 'trau', -1], [1620, 'ngua', 1], [1620, 'ngua', -1], [1280, 'cho', 1], [1280, 'cho', -1]]
      .map(([z, lo, u]) => v(u * 440, z, (g) => { g.save(); g.scale(-u, 1); thuDa(g, lo, lo === 'cho' ? 0.5 : 0.58); g.restore(); }, { bong: 34, ten: 'thuda' })),
    // bia da tren be sen o dau duong than dao
    v(0, 1880, (g) => { chanSen(g, 60, '#948d82');
      kh(g, R(-66, -250, 132, 234, 5), '#948d82', (q) => { chuHan(q, '陳', 0, -186, '#6e685e', 40); for (let i = 0; i < 5; i++) net(q, [[-44, -150 + i * 26], [44, -150 + i * 26]], 2.4, '#7e786e', 0.55); }, 3.4, INK);
      g.save(); g.translate(0, -250); kh(g, curve([[-74, 0, 1], [-50, -30], [0, -44], [50, -30], [74, 0, 1]]), '#9d968a', null, 3, INK); laDe(g, 44, '#8e8176'); g.restore(); }, { bong: 60, ten: 'bia' }),
    // lu huong da va bac them truoc bia
    v(0, 1560, (g) => { kh(g, R(-96, -74, 192, 64, 6), '#9a948a', (q) => { for (let i = -2; i <= 2; i++) net(q, [[i * 36, -70], [i * 36, -14]], 2.2, '#7e786e', 0.5); }, 3.2, INK);
      kh(g, ell(0, -74, 86, 18), '#a8a195', null, 2.8, INK);
      for (const x of [-30, 0, 30]) { net(g, [[x, -80], [x + 3, -150]], 3.4, '#8a7f6a', 0.95); kh(g, ell(x + 3, -154, 5, 7), '#c47a3a', null, 0); } }, { bong: 48, ten: 'luhuong' }),
    v(0, 1240, (g, q, K) => bacThem(g, K, 560, 4, 26, 150, '#a09a8e'), { ten: 'them' }),
    cv('chim', -400, 2400, { s: 0.55, bay: 1, khi: NGAY }),
  ],
  den: [{ x: 0, y: 200, z: 1560, r: 420, loai: 'lua', khi: ['dem'] },
    { x: -480, y: 240, z: 2280, r: 380, loai: 'lua', khi: ['dem'] },
    { x: 480, y: 240, z: 2280, r: 380, loai: 'lua', khi: ['dem'] }],
  dienanh: { suong: 0.3, bui: 0.26, no: 0.12, mau: 0.3 },
  goc: { toan: { x: 0, y: 215, z: -200, f: 1100, hor: 640 },
    trung: { x: -90, y: 190, z: 640, f: 1180, hor: 640 },
    can: { x: 160, y: 170, z: 1150, f: 1320, hor: 650 },
    thap: { x: 260, y: 68, z: 560, f: 1120, hor: 826 },
    bia: { x: 0, y: 200, z: 1420, f: 1260, hor: 616 } },
  dung: { giua: [0, 700], thandao: [0, 1400], trai: [-330, 900], phai: [330, 900] } });

// -------- 14. THUY CHIEN SONG HONG 1285 (Ham Tu – Chuong Duong) --------
// Khong co bai coc: coc go la tran dia Bach Dang 1288. Day la danh up can cu thuy quan Nguyen
// tren song Hong: thuyen Tran lao vao dot thuyen dich, khoi lua, quan do bo duoi theo.

const thuyenDich = (g, dai = 440, chay = 0) => {        // thuyen Nguyen, thua thi nghieng va chay
  g.save(); if (chay) g.rotate(0.13);
  vat(g, 'thuyenchientran', 0, 0, { dai, khongBuom: chay ? 1 : 0, mau: '#5d4a3c', co: '元', coMau: '#2f4157' });
  if (chay) { g.save(); g.translate(0, -70); luaThuyen(g, M.t || 0, { n: 5, w: dai / 9, cao: dai * 0.42 }); g.restore();
    g.save(); g.translate(20, -120); khoiThuyen(g, M.t || 0, { n: 6, cao: dai * 1.1, seed: 9 }); g.restore(); }
  g.restore();
};

const thuyenTran = (g, dai = 460, lat = 1) => {          // thuyen Tran co linh cam giao, co chu Tran
  g.save(); g.scale(lat, 1);
  vat(g, 'thuyenchientran', 0, 0, { dai, t: M.t || 0 });
  for (let i = 0; i < 4; i++) { const x = -dai * 0.26 + i * dai * 0.17;      // linh dung tren khoang thuyen
    g.save(); g.translate(x, -58); g.scale(0.52, 0.52); nguoiXa(g, 1, { mau: i % 2 ? '#4f5f73' : '#5d6b52', dau: 0 }); muTru(g, -242, '#8a9298');
    g.save(); g.translate(16, -150); g.rotate(-0.72); kh(g, R(-4, -150, 8, 210, 2), '#6b4a30', null, 2.2, INK);
    kh(g, curve([[0, -164, 1], [9, -190], [0, -216, 1], [-9, -190]]), '#c6ced4', null, 2, INK); g.restore(); g.restore(); }
  g.save(); g.translate(dai * 0.3, -210); kh(g, R(-3, 0, 6, 150, 1), '#7a5f42', null, 2, INK);   // co chu Tran
  kh(g, R(3, 4, 74, 56, 3), '#9e3326', (q) => chuHan(q, '陳', 40, 32, '#e5c056', 34), 2.6, INK); g.restore();
  g.restore();
};

themCanh('tranthuy', { nhan: 'Thuỷ chiến sông Hồng', nhom: 'vietco', ngoai: 1, gio: 'sang', tiet: 'quang', hat: 163, xaSan: 5000, gan: 1000,
  troi: { nui: [40, 26, 0.1], lom: 0.5 },
  san: sanDat('#8a7f62', { day: 0.5 }),
  trenSan(q, { p }) {
    const t = M.t || 0, Z0 = 520, Z1 = 6000, W = 9000;                       // song phu kin nen, khong con bai cat truoc may
    const A = p(-W, Z0), B = p(W, Z0), C = p(W, Z1), D = p(-W, Z1);
    q.save(); q.beginPath(); q.moveTo(A[0], A[1]); q.lineTo(B[0], B[1]); q.lineTo(C[0], C[1]); q.lineTo(D[0], D[1]); q.closePath();
    q.fillStyle = lg(q, A[0], D[1], A[0], A[1], [0, '#4a6f84'], [0.5, '#5a8094'], [1, '#7ea4b4']); q.fill(); q.clip();
    for (let i = 0; i < 18; i++) { const z = Z0 + (Z1 - Z0) * (i / 18) ** 1.4;
      q.beginPath(); for (let x = -W; x <= W; x += 300) { const [sx, sy] = p(x, z); if (x === -W) q.moveTo(sx, sy); else q.lineTo(sx, sy + Math.sin(x / 460 + t * (0.9 + i * 0.08)) * (11 - i * 0.4)); }
      q.strokeStyle = i % 2 ? '#a3c2cc' : '#3f6274'; q.globalAlpha = 0.5 - i * 0.02; q.lineWidth = Math.max(1.4, 8 - i * 0.4); q.stroke(); }
    q.globalAlpha = 0.3; q.fillStyle = '#d9c9a8';                             // vet dau loang va manh go troi
    const r2 = rng(41); for (let i = 0; i < 16; i++) { const [x, y, s] = p((r2() - 0.5) * 4200, Z0 + r2() * 2600); q.save(); q.translate(x, y); q.scale(s, s); q.fill(ell(0, 0, 26 + r2() * 30, 7)); q.restore(); }
    q.globalAlpha = 1; q.restore();
  },
  vat: (m) => [
    v(0, 5600, (g) => hangCay(g, 9000, { h: 210, seed: 14, la: '#5e7046' })),               // bo xa, that xa
    v(-900, 5300, (g) => { for (let i = 0; i < 26; i++) { const x = (i - 13) * 70; net(g, [[x, 0], [x + (i % 3 - 1) * 10, -90 - (i % 4) * 26]], 3, '#6f7f52', 0.9); } }, { ten: 'lau' }),
    // doi thuyen Nguyen dang chay, nghieng, khoi den
    v(-1150, 3100, (g) => thuyenDich(g, 420, 1), { ten: 'dich1', bong: 0 }),
    v(420, 3350, (g) => thuyenDich(g, 460, 1), { ten: 'dich2', bong: 0 }),
    v(1680, 3000, (g) => thuyenDich(g, 380, 1), { ten: 'dich3', bong: 0 }),
    v(-180, 3700, (g) => thuyenDich(g, 320, 0), { ten: 'dich4', bong: 0 }),
    // mua ten bay sang phia dich
    v(300, 2900, (g) => muaTen(g, { t: M.t || 0, n: 30, w: 2400, huong: 1, seed: 6 }), { ten: 'ten' }),
    // thuyen Tran lao toi, gan may hon
    v(-760, 2150, (g) => thuyenTran(g, 520, 1), { ten: 'tran1', bong: 0 }),
    v(900, 2320, (g) => thuyenTran(g, 470, 1), { ten: 'tran2', bong: 0 }),
    v(120, 1820, (g) => thuyenTran(g, 580, 1), { ten: 'tran3', bong: 0 }),
    // bo gan: quan do bo, giao dung thanh rung, trong tran
    v(-1500, 1460, (g) => { g.save(); g.scale(0.9, 0.9); for (let i = 0; i < 7; i++) { g.save(); g.translate((i - 3) * 112, 0);   // quan Tran tren man thuyen gan, giao chia ra
        nguoiXa(g, 1, { mau: i % 2 ? '#4f5f73' : '#5d6b52', dau: 0 }); muTru(g, -242, '#8a9298');
        g.save(); g.translate(20, -170); g.rotate(-0.78); net(g, [[0, 0], [0, -250]], 5, '#6b4a30', 1);
        kh(g, curve([[0, -256, 1], [10, -286], [0, -318, 1], [-10, -286]]), '#c6ced4', null, 2.2, INK); g.restore(); g.restore(); } g.restore(); }, { ten: 'quangan', bong: 0 }),
    v(1560, 1540, (g) => tuongKhien(g, { n: 6, w: 700, mau: '#7a4430', t: M.t || 0 }), { ten: 'khien' }),
    cv('chim', 600, 3600, { s: 0.5, bay: 1 }),
  ],
  den: [{ x: -1150, y: 120, z: 3100, r: 620, loai: 'lua' }, { x: 420, y: 120, z: 3350, r: 660, loai: 'lua' }, { x: 1680, y: 120, z: 3000, r: 560, loai: 'lua' }],
  dienanh: { suong: 0.3, bui: 0.4, no: 0.2, mau: 0.42 },
  dong: (g, t, m) => {},
  goc: { toan: { x: 0, y: 230, z: 200, f: 1060, hor: 600 },
    trung: { x: -120, y: 200, z: 900, f: 1160, hor: 606 },
    can: { x: 180, y: 190, z: 900, f: 1340, hor: 590 },
    thap: { x: 0, y: 70, z: 760, f: 1120, hor: 790 },
    bo: { x: -300, y: 180, z: 560, f: 1200, hor: 640 } },
  dung: { giua: [0, 1000], bo: [-200, 900], trai: [-760, 980], phai: [780, 1000] } });

// -------- 15. PHO LUC LUONG: DAI QUAN TREN BO & HAM DOI --------
// Dung cho cac cau noi ve quy mo doi phuong: phai thay dong, thay deu, thay de doa.

const hangLinh = (g, n, w, s, mau, mu) => {              // mot hang linh ngang, deu nhau, co mu tru
  for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 0.5) * (w / n);
    g.save(); g.translate(x, 0); g.scale(s, s); nguoiXa(g, 1, { mau, dau: 0 }); if (mu) muTru(g, -242, mu); g.restore(); }
};
const giaoDung = (g, n, w, s, c = '#3f4a36') => {        // rung giao dung thang, so le chut cho that
  const r = rng(n * 13);
  for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 0.5) * (w / n) + (r() - 0.5) * 14, h = (300 + r() * 50) * s;
    net(g, [[x, 0], [x + (r() - 0.5) * 8, -h]], 3.2 * s, c, 0.95);
    kh(g, curve([[x, -h, 1], [x + 7 * s, -h - 20 * s], [x, -h - 42 * s, 1], [x - 7 * s, -h - 20 * s]]), '#aab3ba', null, 1.8 * s, INK); }
};
const coTran = (g, cao = 230, s = 1) => { g.save(); g.scale(s, s);
  net(g, [[0, 0], [0, -cao]], 5, '#6b4a30', 1);
  kh(g, curve([[4, -cao, 1], [96, -cao + 10], [92, -cao + 74], [4, -cao + 64, 1]]), '#9e3326', (q) => chuHan(q, '元', 50, -cao + 48, '#e5c056', 38), 3, INK); g.restore(); };

themCanh('daiquan', { nhan: 'Đại quân kéo sang', nhom: 'vietco', ngoai: 1, gio: 'chieu', tiet: 'quang', hat: 163, xaSan: 6000, gan: 760,
  troi: { nui: [64, 44, 0.16], lom: 0.7 },
  san: sanDat('#9a8a66', { day: 0.7 }),
  trenSan(q, { p }) { const r = rng(37);
    for (let i = 0; i < 30; i++) { const [x, y, s] = p((r() - 0.5) * 5200, 500 + r() * 3200); q.save(); q.translate(x, y); q.scale(s, s); q.globalAlpha = 0.3; q.fillStyle = '#857754'; q.fill(ell(0, 0, 40 + r() * 50, 11)); q.restore(); } },
  vat: (m) => [
    v(0, 5200, (g) => hangCay(g, 8000, { h: 230, seed: 9, la: '#6b6f4a' })),
    // sau lung: hang hang noi duoi den chan troi, cang xa cang mo
    ...[[4700, 54, 0.9], [4300, 48, 0.95], [3900, 44, 1], [3500, 40, 1.05], [3100, 36, 1.1],
        [2750, 32, 1.15], [2400, 28, 1.2], [2080, 25, 1.25], [1800, 22, 1.3], [1560, 20, 1.35]]
      .map(([z, n, s], i) => v(0, z, (g) => { giaoDung(g, Math.round(n * 1.2), 5600, s * 1.2, i < 4 ? '#535b46' : '#39412f');
        hangLinh(g, n, 5400, s, i % 2 ? '#5a5346' : '#4a4338', i < 5 ? '#99a1a7' : '#7f878d'); }, { ten: 'hang' + i, bong: 0 })),
    // co hieu nhap nho giua cac hang
    ...[[-1700, 3900, 0.6], [-500, 3400, 0.72], [900, 3700, 0.64], [2000, 3200, 0.78], [-2500, 3300, 0.68]]
      .map(([x, z, s], i) => v(x, z, (g) => coTran(g, 240, s), { ten: 'co' + i, bong: 0 })),
    // ky binh di truoc, lon hon han
    ...[[-1500, 2050, 0.95], [-260, 1850, 1.08], [1250, 2000, 1], [2300, 2250, 0.86]]
      .map(([x, z, s], i) => v(x, z, (g) => { g.save(); g.scale(s, s); conVat(g, 'ngua', { s: 1.15, mau: i % 2 ? '#4a3a2e' : '#6b5440' });
        g.translate(10, -150); g.scale(0.62, 0.62); nguoiXa(g, 1, { mau: '#5a4a3a', dau: 0 }); muTru(g, -242, '#8a9298');
        g.save(); g.translate(26, -164); g.rotate(-0.42); net(g, [[0, 0], [0, -230]], 5, '#6b4a30', 1); g.restore(); g.restore(); }, { ten: 'ky' + i, bong: 44 })),
    // bui mu cuon len duoi chan doan quan
    v(0, 2500, (g) => buiTran(g, { t: M.t || 0, n: 26, w: 5600, cao: 520 }), { ten: 'bui' }),
    v(0, 1680, (g) => buiTran(g, { t: M.t || 0, n: 16, w: 5000, cao: 380, seed: 31 }), { ten: 'bui3' }),
    v(-2600, 1700, (g) => buiTran(g, { t: M.t || 0, n: 10, w: 1600, seed: 21 }), { ten: 'bui2' }),
    // hang dau sat may: giao va mu chay het be ngang khung
    v(0, 1620, (g) => { giaoDung(g, 26, 5200, 1.15, '#39412f'); hangTruoc(g, 19, 4900, 0.98, { ben: 'nguyen', the: 'giao', the2: 'cung', seed: 7, t: M.t || 0 }); }, { ten: 'hanggan', bong: 0 }),
    v(0, 1280, (g) => hangTruoc(g, 15, 4700, 1.22, { ben: 'nguyen', the: 'giao', the2: 'dao', seed: 21, t: (M.t || 0) + 0.7 }), { ten: 'hangdau', bong: 0 }),
    v(0, 980, (g) => hangTruoc(g, 12, 4500, 1.5, { ben: 'nguyen', the: 'dao', the2: 'giao', seed: 41, t: (M.t || 0) + 1.4 }), { ten: 'hangsat', bong: 0 }),
    v(0, 700, (g) => hangTruoc(g, 9, 4300, 1.95, { ben: 'nguyen', the: 'giao', the2: 'dao', seed: 63, t: (M.t || 0) + 2.1 }), { ten: 'hangsat2', bong: 0 }),
  ],
  den: [],
  dienanh: { suong: 0.34, bui: 0.5, no: 0.1, mau: 0.42 },
  goc: { toan: { x: 0, y: 240, z: -700, f: 1040, hor: 640 },
    trung: { x: -100, y: 210, z: -60, f: 1140, hor: 630 },
    can: { x: 150, y: 185, z: 620, f: 1280, hor: 616 },
    thap: { x: 0, y: 58, z: -520, f: 1060, hor: 824 } },
  dung: { giua: [0, 1000], trai: [-900, 1100], phai: [900, 1100] } });

themCanh('hamdoi', { nhan: 'Hạm đội ngoài khơi', nhom: 'vietco', ngoai: 1, gio: 'chieu', tiet: 'quang', hat: 163, xaSan: 6000, gan: 900,
  troi: { nui: [26, 16, 0.06], lom: 0.4 },
  san: sanDat('#6d7f88', { day: 0.3 }),
  trenSan(q, { p }) {
    const t = M.t || 0, Z0 = 900, Z1 = 6000, W = 8000;
    const A = p(-W, Z0), B = p(W, Z0), C = p(W, Z1), D = p(-W, Z1);
    q.save(); q.beginPath(); q.moveTo(A[0], A[1]); q.lineTo(B[0], B[1]); q.lineTo(C[0], C[1]); q.lineTo(D[0], D[1]); q.closePath();
    q.fillStyle = lg(q, A[0], D[1], A[0], A[1], [0, '#3f5f72'], [0.5, '#4e7184'], [1, '#7799a8']); q.fill(); q.clip();
    for (let i = 0; i < 20; i++) { const z = Z0 + (Z1 - Z0) * (i / 20) ** 1.4;
      q.beginPath(); for (let x = -W; x <= W; x += 300) { const [sx, sy] = p(x, z); if (x === -W) q.moveTo(sx, sy); else q.lineTo(sx, sy + Math.sin(x / 420 + t * (0.8 + i * 0.07)) * (12 - i * 0.4)); }
      q.strokeStyle = i % 2 ? '#9db9c4' : '#375668'; q.globalAlpha = 0.46 - i * 0.018; q.lineWidth = Math.max(1.3, 8 - i * 0.38); q.stroke(); }
    q.globalAlpha = 1; q.restore(); },
  vat: (m) => [
    // bon lop thuyen so le, cang gan cang to -> cam giac hang tram chiec
    ...[[5200, 11, 0.5], [4500, 9, 0.62], [3800, 8, 0.76], [3100, 7, 0.9], [2500, 6, 1.05], [2000, 5, 1.2]].flatMap(([z, n, s], L) =>
      Array.from({ length: n }, (_, i) => v((i - (n - 1) / 2) * (2600 / n) * (1 + (i % 3) * 0.12) + (L % 2 ? 340 : -300), z,
        (g) => { g.save(); g.scale(s, s); g.translate(0, Math.sin((M.t || 0) * 0.7 + i + L) * 6);
          vat(g, 'thuyenchientran', 0, 0, { dai: 460, t: (M.t || 0) + i * 0.6, co: '元', coMau: '#2f4157' });
          g.translate(130, -250); net(g, [[0, 0], [0, -120]], 4, '#6b4a30', 1);
          kh(g, R(3, -118, 58, 44, 3), '#2f4157', null, 2.4, INK); g.restore(); }, { ten: `t${L}_${i}`, bong: 0 }))),
    // hai chiec sat may, thay ro linh tren boong
    v(-1350, 1340, (g) => { vat(g, 'thuyenchientran', 0, 0, { dai: 1150, t: M.t || 0, co: '元', coMau: '#2f4157' });
      for (let i = 0; i < 9; i++) { g.save(); g.translate(-300 + i * 76, -116); g.scale(0.74, 0.74); nguoiXa(g, 1, { mau: i % 2 ? '#4a4338' : '#5a5346', dau: 0 }); muTru(g, -242, '#8a9298');
        g.save(); g.translate(18, -160); g.rotate(-0.6); net(g, [[0, 0], [0, -210]], 4.4, '#6b4a30', 1); g.restore(); g.restore(); } }, { ten: 'gan1', bong: 0 }),
    v(1550, 1520, (g) => { vat(g, 'thuyenchientran', 0, 0, { dai: 980, t: (M.t || 0) + 1.3, co: '元', coMau: '#2f4157' });
      for (let i = 0; i < 7; i++) { g.save(); g.translate(-230 + i * 76, -104); g.scale(0.66, 0.66); nguoiXa(g, 1, { mau: '#4f4a40', dau: 0 }); muTru(g, -242, '#8a9298'); g.restore(); } }, { ten: 'gan2', bong: 0 }),
    cv('chim', -600, 3800, { s: 0.5, bay: 1 }),
  ],
  den: [],
  dienanh: { suong: 0.32, bui: 0.2, no: 0.14, mau: 0.42 },
  goc: { toan: { x: 0, y: 250, z: -300, f: 1060, hor: 560 },
    trung: { x: -80, y: 220, z: 600, f: 1160, hor: 570 },
    can: { x: 120, y: 190, z: 1300, f: 1300, hor: 560 },
    thap: { x: 0, y: 62, z: 500, f: 1100, hor: 760 } },
  dung: { giua: [0, 1000], trai: [-900, 1100], phai: [900, 1100] } });

// -------- 16. HAU CAN: BEN THUYEN LUONG --------
// Cho cac cau ve luong thao, tiep te, doan thuyen luong cua Truong Van Ho.
const baoThoc = (g, w = 90, h = 64, c = '#c9b183') => {
  kh(g, curve([[-w / 2, 0, 1], [-w / 2 - 6, -h * 0.6], [-w * 0.3, -h, 1], [w * 0.3, -h, 1], [w / 2 + 6, -h * 0.6], [w / 2, 0, 1]]), c,
    (q) => { net(q, [[-w * 0.34, -h * 0.92], [w * 0.34, -h * 0.92]], 3, toi(c, 0.26), 0.8);
      net(q, [[0, -h], [0, -h - 14]], 3, toi(c, 0.3), 0.7); net(q, [[-w * 0.2, -h * 0.4], [w * 0.2, -h * 0.5]], 2.4, toi(c, 0.18), 0.5); }, 3, INK);
};
const dongBao = (g, n = 6, c = '#c9b183') => { for (let i = 0; i < n; i++) { const r2 = i % 3, h = Math.floor(i / 3);
  g.save(); g.translate((r2 - 1) * 92 + (h % 2 ? 42 : 0), -h * 58); baoThoc(g, 92, 62, i % 2 ? c : toi(c, 0.08)); g.restore(); } };
const phuGanh = (g, s = 1) => { g.save(); g.scale(s, s);                       // dan phu ganh thoc
  nguoiXa(g, 1, { mau: '#8a7656', dau: 1 });
  net(g, [[-96, -196], [96, -206]], 7, '#8a6a42', 1);                           // don ganh
  for (const x of [-92, 92]) { net(g, [[x, -200], [x, -152]], 3, '#6b5a3e', 0.9); g.save(); g.translate(x, -150); baoThoc(g, 74, 52, '#cbb488'); g.restore(); }
  g.restore(); };

themCanh('haucan', { nhan: 'Bến thuyền lương', nhom: 'vietco', ngoai: 1, gio: 'sang', tiet: 'quang', hat: 163, xaSan: 4200, gan: 820,
  troi: { nui: [40, 26, 0.1], lom: 0.5 },
  san: sanDat('#9a8a68', { day: 0.6 }),
  trenSan(q, { p }) {
    const t = M.t || 0, Z0 = 2300, Z1 = 4200, W = 6000;
    const A = p(-W, Z0), B = p(W, Z0), C = p(W, Z1), D = p(-W, Z1);
    q.save(); q.beginPath(); q.moveTo(A[0], A[1]); q.lineTo(B[0], B[1]); q.lineTo(C[0], C[1]); q.lineTo(D[0], D[1]); q.closePath();
    q.fillStyle = lg(q, A[0], D[1], A[0], A[1], [0, '#55788a'], [1, '#86a8b4']); q.fill(); q.clip();
    for (let i = 0; i < 10; i++) { const z = Z0 + (Z1 - Z0) * (i / 10);
      q.beginPath(); for (let x = -W; x <= W; x += 300) { const [sx, sy] = p(x, z); if (x === -W) q.moveTo(sx, sy); else q.lineTo(sx, sy + Math.sin(x / 480 + t * 0.8) * 8); }
      q.strokeStyle = i % 2 ? '#9fbcc4' : '#49697a'; q.globalAlpha = 0.42 - i * 0.03; q.lineWidth = 5; q.stroke(); }
    q.restore();
    duongMon(q, p, [[-200, 2200, 420], [0, 1200, 460], [160, 300, 480]], '#b3a685');
  },
  vat: (m) => [
    v(0, 4000, (g) => hangCay(g, 7000, { h: 250, seed: 11 })),
    // doan thuyen luong dau ben, khoang chat bao thoc
    ...[[-1500, 3100, 0.86], [-200, 3000, 1], [1250, 3150, 0.9], [2400, 3050, 0.78]].map(([x, z, s], i) =>
      v(x, z, (g) => { g.save(); g.scale(s, s); thuyenManh(g, 520, '#7a5f42', '#cfc0a0');
        g.save(); g.translate(-40, -58); g.scale(0.52, 0.52); dongBao(g, 6); g.restore(); g.restore(); }, { ten: 'thuyen' + i, bong: 0 })),
    // cau go tu ben len bo
    v(-200, 2500, (g, q, K) => { kh(g, R(-300, -26, 600, 22, 3), '#8a6f4e', (q2) => { for (let i = -4; i <= 4; i++) net(q2, [[i * 64, -26], [i * 64, -4]], 2.4, '#6b5438', 0.6); }, 3, INK);
      for (const x of [-250, -80, 90, 250]) net(g, [[x, -4], [x, 90]], 7, '#6b5438', 1); }, { ten: 'cau' }),
    // kho thoc tren cot, mai tranh
    v(1500, 2050, (g, q, K) => { hop(g, K, 560, 300, 420, { tuong: '#b49a6e', cot: '#7a5f42', san: 110 });
      g.save(); g.translate(0, -300); mai(g, 640, 150, { loai: 'tranh', mau: '#9c8657', cong: 0.1, dao: 0.2, seed: 4 }); g.restore(); }, { ten: 'kho', bong: 60 }),
    v(-1700, 1950, (g, q, K) => { hop(g, K, 420, 250, 340, { tuong: '#ab9166', cot: '#7a5f42', san: 96 });
      g.save(); g.translate(0, -250); mai(g, 500, 126, { loai: 'tranh', mau: '#9c8657', cong: 0.1, dao: 0.2, seed: 9 }); g.restore(); }, { ten: 'kho2', bong: 52 }),
    // dong bao thoc chat cao tren bo, co phu chieu
    v(560, 1650, (g) => { dongBao(g, 9); g.save(); g.translate(0, -174); kh(g, R(-160, -16, 320, 20, 4), '#a8946a', null, 2.6, INK); g.restore(); }, { ten: 'dong1', bong: 44 }),
    v(-900, 1500, (g) => dongBao(g, 6), { ten: 'dong2', bong: 40 }),
    // xe trau tai luong
    v(1550, 1220, (g) => { g.save(); conVat(g, 'trau', { s: 1.1 });
      g.translate(190, -40); kh(g, R(-130, -92, 260, 74, 4), '#8a6f4e', null, 3, INK);
      g.save(); g.translate(0, -92); g.scale(0.68, 0.68); dongBao(g, 3); g.restore();
      for (const x of [-86, 86]) { kh(g, ell(x, 0, 42, 42), '#6b5438', (q) => { for (let i = 0; i < 6; i++) net(q, [[x, 0], [x + Math.cos(i * TAU / 6) * 38, Math.sin(i * TAU / 6) * 38]], 3, '#8a6f4e', 0.8); }, 3, INK); }
      g.restore(); }, { ten: 'xetrau', bong: 56 }),
    // dan phu ganh thoc len bo, hai nguoi
    v(-420, 1150, (g) => phuGanh(g, 1), { ten: 'phu1', bong: 40 }),
    v(180, 980, (g) => phuGanh(g, 1.06), { ten: 'phu2', bong: 42 }),
    cv('chim', 900, 3400, { s: 0.5, bay: 1 }),
  ],
  den: [],
  dienanh: { suong: 0.28, bui: 0.26, no: 0.1, mau: 0.38 },
  goc: { toan: { x: 0, y: 220, z: -200, f: 1080, hor: 626 },
    trung: { x: -120, y: 195, z: 560, f: 1180, hor: 630 },
    can: { x: 300, y: 175, z: 1000, f: 1320, hor: 640 },
    thap: { x: 120, y: 64, z: 620, f: 1120, hor: 840 },
    ben: { x: -200, y: 205, z: 1700, f: 1200, hor: 600 } },
  dung: { giua: [0, 900], cau: [-200, 2100], bo: [300, 1200], trai: [-800, 1000], phai: [800, 1050] } });
