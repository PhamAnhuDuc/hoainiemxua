// them.js — CHO VE THEM cua pack kiep (GIU NGUYEN khi cap nhat plugin). Kich ban can thu chua co thi ve vao day, khong thay bang thu gan giong.
//   themVai('ten', { kmieng: 'mong', mui: 'khoam', kmay: 'xech', kmat: 'loi', mat: 'vuong', nhom, nhan, nu, tuoi, da, mat, kmat, kmay, rau, toc: { sau, truoc }, tuthe, bo: { thuong: { ao, duoi, that, phu, chan, dau: { mu } } } })
//   themMu('ten', { sau(g, v, gn, X, L) {}, truoc(g, v, gn, X, L) {} })   gn = 'tr' | 'ng' | 'lg'; tam mat (0,0), cam +45, dinh dau -66
//   themToc('sau' | 'truoc', 'ten', (g, v, gn) => {})      themVan('ten', (g, x, y, r) => {})      themPhu('ten', (g, v, bo, c, o) => {})
//   themVat('ten', (g, o) => {})   themThe('ten', (t, o) => ({ rig: 'F' | 'S' | 'N', ... }))   themDoi('ten', ...)   themCan('ten', (g, o) => {})
//   themCanh('ten', { nhan, nhom, ngoai, gio, phong, san, vat: (m) => [...], den, goc: { toan, trung, can } })   (mau: chep 1 canh trong canh-lang.js; it nhat 3 goc, 15 mon do)
//   themHoang('ten', { bo: [...], thung: [x, z, r], them: () => [...] })   ban "nhieu nam sau"     themVatGan('ten', 'Nhan', 'gom' | 'go' | 'kimloai' | 'giay' | 'vai' | 'tre', (g, o) => {})
//   themCay('ten', (g, o) => {})   themConVat('ten', (g, o) => {})
// Phong cach: vien nau INK '#2b1a15' day 4.2 (ham kh), net phu 2 (ham net). Tra nguon truoc khi ve, ghi vao references/tu-lieu-hinh.md.
import { INK, curve, ell, R, poly, kh, net, toi, sang } from './but.js';
import { themVai, themDoiNguoi, VAI } from './vai.js';
import { themMu } from './mu.js';
import { themToc } from './toc.js';
import { themVan } from './vai_van.js';
import { themPhu } from './ao.js';
import { themVat, vat } from './vat.js';
import { themThe } from './the.js';
import { themDoi } from './doi.js';
import { themCan } from './can.js';
import { themCanh } from './may.js';
import { themDoHoa } from './dohoa.js';
import { em as _em2, rng as _rng2 } from './but.js';
import { layThe as _lt2 } from './the.js';
import { matBan as _mb2 } from './vatgan.js';
import { chu as _chu2, bat as _bat2 } from './chu.js';
import { nguoi as _ng2 } from './nguoi.js'; import { layVai as _lv2 } from './soi.js';
import { themHoang } from './hoang.js';
import { themVatGan } from './vatgan.js';
import { themCay } from './cay.js';
import { themConVat } from './convat.js';
import { d, dd, cv, v, vd } from './dung.js';

// ===== Tap 1 "Nguoi di thi den nam 82 tuoi" (Gia Nhu Toi La) =====
import './canh-lang.js';
import { CANH } from './may.js';
import { chieuCoi } from './chatlieu.js';
import { VATGAN } from './vatgan.js';
import { ell as _e, rng, toi as _t, sang as _s, lg } from './but.js';
// nam com goi la chuoi, mo ra mot nua
const namCom = (g, x = 0, y = 0, s = 1) => { g.save(); g.translate(x, y); g.scale(s, s);
  kh(g, curve([[-330, 40, 1], [-210, 150], [0, 196], [220, 150], [340, 30, 1], [190, 20], [0, 60], [-190, 26]]), '#5f8a48', (g) => { for (let i = -7; i < 8; i++) net(g, [[i * 42, 10], [i * 36, 110], [i * 20, 200]], 3, _t('#5f8a48', 0.28), 0.7); }, 6.5);
  kh(g, curve([[-196, 60], [-176, -60], [-70, -150], [70, -150], [176, -60], [196, 60], [90, 124], [-90, 124]]), '#f4ecd8', (g) => { const r = rng(8); for (let i = 0; i < 150; i++) { const X = (r() - 0.5) * 380, Y = -150 + r() * 270, a = r() * 3; g.save(); g.translate(X, Y); g.rotate(a); kh(g, _e(0, 0, 13, 6), r() < 0.5 ? '#fffaf0' : '#ebdfc4', null, 1.4); g.restore(); } g.fillStyle = lg(g, -190, 0, 190, 0, [0, '#ffffff33'], [0.5, '#ffffff00'], [1, '#6a4a3055']); g.fillRect(-200, -160, 400, 300); }, 6.5);
  kh(g, curve([[-330, 40, 1], [-250, 10], [-150, 70], [-20, 150], [0, 196], [-190, 160]]), '#7aa65a', (g) => { for (let i = 0; i < 6; i++) net(g, [[-310 + i * 40, 40 + i * 4], [-190 + i * 32, 130 + i * 8]], 3, _t('#7aa65a', 0.25), 0.7); }, 6);
  g.restore(); };
themVatGan('namcom', 'Nắm cơm gói lá', 'vai', (g) => namCom(g));
// ong tay ao dai: vai o ben trai, cua tay rong ben phai. o.trong = 'com' | 'banh'
themVatGan('tayao', 'Ống tay áo', 'vai', (g, o) => { const c = o.mau || '#3d4b63', cu = o.tt && o.tt !== 'moi';
  kh(g, _e(352, 40, 74, 186), '#1d1a22', null, 6.5);
  if (o.trong === 'com') namCom(g, 352, 70, 0.4);
  if (o.trong === 'banh') for (const [x, y, a, m] of [[338, 96, -0.2, '#6f9a52'], [374, 40, 0.25, '#7fae5e']]) { g.save(); g.translate(x, y); g.rotate(a); kh(g, R(-62, -40, 124, 80, 8), m, (g) => { for (let i = -2; i < 3; i++) net(g, [[-62, i * 18], [62, i * 18 + 4]], 2.4, _t(m, 0.25)); }, 5); net(g, [[-62, 0], [62, 0]], 6, '#d9c48a'); net(g, [[0, -40], [0, 40]], 6, '#d9c48a'); g.restore(); }
  kh(g, curve([[-480, -150, 1], [-200, -140], [100, -150], [352, -148, 1], [308, -60], [300, 60], [318, 170], [352, 228, 1], [120, 190], [-180, 130], [-480, 120, 1]]), c, (g) => { const r = rng(4); for (let i = 0; i < 150; i++) { const x = -480 + r() * 830, y = -160 + r() * 390; net(g, [[x, y], [x + 30 + r() * 30, y + 3]], 1.8, r() < 0.5 ? _t(c, 0.24) : _s(c, 0.14), 0.6); }
    for (const [a, b, e] of [[-430, -90, 60], [-240, -70, 90], [20, -60, 130]]) net(g, [[a, b], [a + 90, b + 50], [a + 150, e]], 6, _t(c, 0.35));
    if (cu) for (const [x, y, w, h, m, a] of [[-120, 30, 130, 104, '#7a6a4e', 0.08], [130, -40, 104, 88, '#5f6f86', -0.1], ...(o.tt === 'vo' ? [] : [[-310, 10, 92, 80, '#6b4f3e', 0.12]])]) { g.save(); g.translate(x, y); g.rotate(a); kh(g, R(-w / 2, -h / 2, w, h, 6), m, null, 4.5); for (let i = 0; i < 9; i++) { const u = (i + 0.5) / 9; for (const s of [-1, 1]) { net(g, [[-w / 2 + u * w, s * h / 2 - 10], [-w / 2 + u * w + 5, s * h / 2 + 10]], 3.8, '#efe2c4'); net(g, [[s * w / 2 - 10, -h / 2 + u * h], [s * w / 2 + 10, -h / 2 + u * h + 5]], 3.8, '#efe2c4'); } } g.restore(); } }, 6.5);
  net(g, [[326, -146], [282, -58], [274, 60], [292, 166], [324, 220]], 4, _s(c, 0.4)); });
Object.assign(VATGAN.namcom, { vo: 'rieng' }); Object.assign(VATGAN.tayao, { vo: 'rach', lo: [[-10, 100, 40], [-330, -60, 34]] });
// tiec mung tan khoa: nha cong vach go chieu trai, mam com, tra, den long. Phong lay tu lop thay do; cach bay mam la phong doan.
const _L = CANH.lopdo;
themCanh('tieccu', { ..._L, nhan: 'Tiệc mừng tân khoa', nhom: 'pho', gio: 'chieu',
  trenSan(q, { p }) { chieuCoi(q, p, -380, 420, 520, 420, '#c9553f'); chieuCoi(q, p, 380, 420, 520, 420, '#c9553f'); chieuCoi(q, p, 0, 660, 460, 180, '#d9b96c'); },
  vat: () => [d('sap', 0, 690, { w: 420, h: 50, d: 130, mau: '#6b4a34' }), dd('bathuong', 0, 680, { y: 52, s: 0.8 }), d('khaytra', -130, 680, { y: 52, s: 0.8 }), d('binhgom', 150, 690, { y: 52, s: 0.7 }), d('mamcom', -380, 400, { s: 1.15, bong: 0 }), d('mamcom', 380, 400, { s: 1.15, bong: 0 }), d('mamcom', -380, 590, { s: 0.95, bong: 0 }), d('mamcom', 380, 590, { s: 0.95, bong: 0 }), d('khaytra', -170, 470, { s: 0.8, bong: 0 }), d('khaytra', 170, 470, { s: 0.8, bong: 0 }), d('trong', -590, 650, { s: 0.9 }), d('chum', 620, 640, { s: 0.85, mau: '#6e4630' }), d('chum', 640, 480, { s: 0.7, mau: '#7a5238' }), d('ro', 540, 660, { s: 0.8 }), d('dep', -40, 250, { s: 0.9 }), d('dep', 60, 262, { s: 0.8 })],
  den: [..._L.den.slice(0, 2)],
  goc: { toan: { ..._L.goc.toan }, trung: { x: -300, y: 170, z: -140, f: 1400, hor: 570 }, can: { x: 330, y: 160, z: 60, f: 1450, hor: 550 } },
  dung: { giua: [0, 300], trai: [-380, 330], phai: [380, 330] } });

// ===== Tap 2 "Em gai cua Trung Trac" (Gia Nhu Toi La): bo Lac Viet + Han, dau Cong nguyen =====
// Can cu: trong Ngoc Lu (sao 14 tia, chim, nha san mai cong, thuyen, nguoi doi long chim); kiem ngan Nui Nua (nu mac ao tay dai, vay dai cham dat, hoa van ky ha). Mau vai, kieu toc, thanh dat, trai Han: phong doan.
import { TAU as _T, lerp as _l, clamp as _c, mix as _m, rg as _rg } from './but.js';
import { nhaSan as _nhaSan } from './do4.js';
import { tre as _tre } from './do2.js';
import { sanDat as _sd, sanCo as _sc, sanDaLat as _sdl, sanGo as _sg, duongMon as _dm, go as _go, matNuoc as _mn } from './chatlieu.js';
import { nui as _nui, damMua as _mua } from './canh-lang.js';
import { mai as _mai } from './nha.js';
import { cay as _cay, bui as _bui, hangCay as _hc, luyTre as _lt } from './cay.js';
import { khoi as _khoi, goc4 as _g4, tranGo as _tg } from './dung.js';
import { M as _M } from './may.js';
import { conVat as _cvat } from './convat.js';
const DONG = '#a87a3e', DONGX = '#6f8a74';
const sao = (g, x, y, r1, r2, n, c) => { const P = []; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, r = i & 1 ? r2 : r1; P.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } kh(g, poly(...P), c, null, 3); };
const chimLac = (g, x, y, s, a, c) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.fillStyle = c; g.strokeStyle = c; g.fill(curve([[-30, 4], [-10, -8], [14, -6], [34, -12], [70, -16, 1], [36, -4], [16, 4], [-6, 8]])); g.fill(poly([-6, -4], [-26, -34], [10, -6])); g.fill(poly([-24, 2], [-58, -8], [-56, 10])); net(g, [[16, -8], [2, -22], [-14, -24]], 4, c); g.restore(); };
// mat trong dong nhin tu tren: r = 300
const matTrong = (g, c, cu) => { const d1 = _t(c, 0.42), l = _s(c, 0.4); kh(g, _e(0, 0, 306, 306), _t(c, 0.2), null, 7); kh(g, _e(0, 0, 290, 290), c, (g) => { g.fillStyle = _rg(g, -90, -110, 430, [0, '#fff2c877'], [0.5, '#fff2c800'], [1, '#2a141877']); g.fillRect(-300, -300, 600, 600); const vong = (r, w = 3) => { g.strokeStyle = d1; g.lineWidth = w; g.stroke(_e(0, 0, r, r)); g.strokeStyle = l; g.globalAlpha = 0.5; g.lineWidth = 1.6; g.stroke(_e(0, 0, r - 4, r - 4)); g.globalAlpha = 1; };
    for (const r of [274, 246, 176, 152, 90]) vong(r); for (let i = 0; i < 72; i++) { const a = i * _T / 72; net(g, [[Math.cos(a) * 250, Math.sin(a) * 250], [Math.cos(a + 0.05) * 270, Math.sin(a + 0.05) * 270]], 3, d1); } for (let i = 0; i < 40; i++) { const a = i * _T / 40; g.strokeStyle = d1; g.lineWidth = 2.6; g.stroke(_e(Math.cos(a) * 164, Math.sin(a) * 164, 8, 8)); }
    for (let i = 0; i < 12; i++) { const a = i * _T / 12; chimLac(g, Math.cos(a) * 211, Math.sin(a) * 211, 0.68, a + Math.PI / 2, d1); }
    for (let i = 0; i < 6; i++) { g.save(); g.rotate(i * _T / 6); g.translate(0, -120); if (i % 2) { net(g, [[-26, 18], [-26, -4]], 4, d1); net(g, [[26, 18], [26, -4]], 4, d1); g.fillStyle = d1; g.fill(curve([[-42, -20, 1], [-20, -8], [20, -8], [42, -20, 1], [28, 4], [-28, 4]])); net(g, [[-30, 18], [30, 18]], 3, d1); } else for (const x of [-26, 0, 26]) { net(g, [[x, 18], [x, -2]], 6, d1); net(g, [[x, -4], [x - 4, -20]], 5, d1); net(g, [[x, 4], [x + 11, -4]], 3, d1); } g.restore(); }
    sao(g, 0, 0, 82, 26, 14, l); kh(g, _e(0, 0, 25, 25), _s(c, 0.55), null, 3);
    if (cu) { const r = rng(6); g.fillStyle = DONGX; for (let i = 0; i < 26; i++) { const a = r() * _T, q = 90 + r() * 190; g.globalAlpha = 0.3; g.fill(_e(Math.cos(a) * q, Math.sin(a) * q, 14 + r() * 30, 8 + r() * 16, r() * 3)); } g.globalAlpha = 1; } }, 5); };
themVatGan('trongdong', 'Mặt trống đồng', 'kimloai', (g, o) => matTrong(g, o.mau || DONG, o.tt && o.tt !== 'moi'));
Object.assign(VATGAN.trongdong, { vo: 'rieng' });
// trong dong dat tren gia go: goc (0,0) = mat dat
// gui may deo lung (thieu tu tap 02, bo sung)
themVat('gui', (g, o = {}) => { const w = o.w || 86, h = o.h || 110, c = o.mau || '#a88a58';
  kh(g, curve([[-w / 2, 0, 1], [-w * 0.6, -h * 0.6], [-w * 0.54, -h, 1], [w * 0.54, -h, 1], [w * 0.6, -h * 0.6], [w / 2, 0, 1]]), c, (g) => {
    for (let i = 1; i < 6; i++) net(g, [[-w * 0.6, -h * i / 6], [w * 0.6, -h * i / 6]], 2.6, toi(c, 0.3), 0.7);
    for (let i = -3; i <= 3; i++) net(g, [[i * w * 0.16, 0], [i * w * 0.19, -h]], 2.4, toi(c, 0.22), 0.6); }, 3.6);
  kh(g, ell(0, -h, w * 0.56, w * 0.13), sang(c, 0.18), null, 3);
  for (const q of [-1, 1]) net(g, [[q * w * 0.34, -h + 6], [q * w * 0.46, -h * 0.5], [q * w * 0.3, -6]], 5, '#6a5a38');
  if (o.day !== 0) for (let i = 0; i < 3; i++) { g.save(); g.translate((i - 1) * w * 0.22, -h - 10); kh(g, ell(0, 0, 13, 10), i & 1 ? '#7a9a4c' : '#c08a4a', null, 2.2); g.restore(); } });
themVat('trongdong', (g, o) => { const c = o.mau || DONG, k = _t(c, 0.4); if (o.gia !== 0) { for (const s of [-1, 1]) _go(g, s * 88 - 8, -44, 16, 44, '#6b4a34', s + 3, 3.4); _go(g, -112, -52, 224, 14, '#7a5438', 5, 3.4); g.translate(0, -50); }
  kh(g, curve([[-104, -168, 1], [-112, -140], [-104, -112], [-76, -92], [-70, -50], [-92, -4, 1], [92, -4, 1], [70, -50], [76, -92], [104, -112], [112, -140], [104, -168, 1]]), c, (g) => { g.fillStyle = lg(g, -110, 0, 110, 0, [0, '#fff0c044'], [0.35, '#fff0c033'], [0.6, '#00000000'], [1, '#2a141877']); g.fillRect(-120, -180, 240, 190); for (const y of [-156, -112, -92, -46, -30, -14]) net(g, [[-116, y], [0, y + 9], [116, y]], 2.6, k, 0.8); for (let i = -4; i < 5; i++) { net(g, [[i * 17, -84], [i * 17 + 1, -50]], 2.4, k, 0.7); net(g, [[i * 20 - 9, -20], [i * 20, -30], [i * 20 + 9, -20]], 2.4, k, 0.7); } for (const x of [-52, 40]) { net(g, [[x - 34, -138], [x - 14, -124], [x + 14, -124], [x + 36, -142]], 5, k); for (const q of [-12, 2, 16]) net(g, [[x + q, -126], [x + q, -142]], 3.6, k); } if (_M.cu) { g.globalAlpha = 0.35; g.fillStyle = DONGX; g.fill(_e(-40, -60, 50, 26)); g.globalAlpha = 1; } }, 4.4);
  for (const s of [-1, 1]) { g.strokeStyle = INK; g.lineWidth = 11; g.stroke(curve([[s * 98, -116], [s * 120, -100], [s * 92, -78]], false)); g.strokeStyle = c; g.lineWidth = 6; g.stroke(curve([[s * 98, -116], [s * 120, -100], [s * 92, -78]], false)); }
  kh(g, _e(0, -168, 106, 25), _s(c, 0.16), (g) => { g.strokeStyle = k; g.lineWidth = 2.4; for (const r of [0.84, 0.6, 0.36]) g.stroke(_e(0, -168, 106 * r, 25 * r)); g.save(); g.translate(0, -168); g.scale(1, 0.24); sao(g, 0, 0, 34, 12, 12, _s(c, 0.5)); g.restore(); }, 4); });
// dui trong. o.quan = 1: can quan vai moi
themVatGan('duitrong', 'Dùi trống', 'go', (g, o) => { g.save(); g.rotate(-0.32); const cu = o.tt && o.tt !== 'moi', c = cu ? '#7a5236' : '#a9763f'; kh(g, curve([[-430, -17, 1], [-428, 17, 1], [180, 26, 1], [180, -26, 1]]), c, (g) => { const r = rng(5); for (let i = 0; i < 26; i++) { const x = -430 + r() * 600, y = -20 + r() * 40; net(g, [[x, y], [x + 60 + r() * 60, y + 1]], 2, _t(c, 0.35), 0.6); } g.fillStyle = '#ffffff2a'; g.fillRect(-440, -18, 640, 9); }, 6);
  if (o.quan) { kh(g, curve([[-400, -24, 1], [-170, -27, 1], [-170, 29, 1], [-400, 25, 1]]), '#3f6f7a', (g) => { for (let i = 0; i < 9; i++) net(g, [[-396 + i * 27, 28], [-372 + i * 27, -30]], 4.6, '#234450', 0.8); }, 5); kh(g, curve([[-172, 20], [-140, 60], [-150, 104, 1], [-172, 96, 1], [-186, 40]]), '#3f6f7a', null, 4.4); }
  kh(g, cu ? curve([[166, -58], [250, -78], [330, -44], [348, 4], [318, 40, 1], [250, 52, 1], [172, 60]]) : curve([[166, -62], [250, -82], [336, -60], [368, 0], [336, 62], [250, 84], [166, 62]]), '#d8c39a', (g) => { for (let i = 0; i < 7; i++) net(g, [[170 + i * 30, -86], [190 + i * 28, 0], [170 + i * 30, 88]], 3.4, '#a08455', 0.8); if (cu) { net(g, [[320, 38], [250, 50], [180, 58]], 9, '#7a5a3a'); for (let i = 0; i < 6; i++) net(g, [[200 + i * 22, 54 - i * 3], [196 + i * 24, 78 - i * 3]], 3, '#a08455'); } g.fillStyle = lg(g, 0, -80, 0, 80, [0, '#ffffff33'], [0.5, '#ffffff00'], [1, '#3a201844']); g.fillRect(150, -90, 230, 180); }, 6); kh(g, R(152, -36, 26, 72, 6), '#7a4a34', null, 4.4); g.restore(); });
Object.assign(VATGAN.duitrong, { vo: 'gay' });
// day that nut. o.n = so nut ve (toi da ~22 nut thay duoc), o.sang = 1: lam ro nut o dau day
themVatGan('daynut', 'Dây thắt nút', 'vai', (g, o) => { const n = Math.min(24, o.n ?? 18), P = []; const at = (u) => { const h = Math.floor(_c(u, 0, 0.9999) * 3), v = _c(u, 0, 0.9999) * 3 - h, x = _l(-400, 400, h & 1 ? 1 - v : v); return [x, -150 + h * 150 + Math.sin(v * Math.PI) * 26 * (h & 1 ? -1 : 1) + (v > 0.94 ? (v - 0.94) / 0.06 * 75 : v < 0.06 && h ? -(0.06 - v) / 0.06 * 75 : 0)]; };
  for (let i = 0; i <= 150; i++) P.push(at(i / 150)); g.lineJoin = g.lineCap = 'round'; net(g, P, 25, INK); net(g, P, 16, '#b08d58'); for (let i = 2; i < P.length; i += 1) { const [x, y] = P[i]; net(g, [[x - 5, y + 6], [x + 5, y - 6]], 2, '#7a5a34', 0.7); }
  for (let i = 0; i < n; i++) { const u = i ? 0.12 + (i - 1) * 0.85 / Math.max(1, 22) : 0.025, [x, y] = at(u), c = i ? '#c49d62' : o.sang ? '#e2b24c' : '#8f6a3e', s = i ? 1 : 1.35; if (!i && o.sang) { g.save(); g.fillStyle = _rg(g, x, y, 120, [0, '#ffe9a8cc'], [1, '#ffe9a800']); g.fillRect(x - 130, y - 130, 260, 260); g.restore(); } g.save(); g.translate(x, y); g.scale(s, s); g.rotate((i * 7 % 5 - 2) * 0.12); kh(g, curve([[-22, -4], [-12, -22], [12, -20], [23, 2], [12, 21], [-12, 20]]), c, (g) => { net(g, [[-18, -12], [0, 0], [16, 14]], 4, _t(c, 0.4)); net(g, [[-14, 12], [0, 2], [16, -10]], 4, _t(c, 0.4)); }, 4.6); g.restore(); } });
Object.assign(VATGAN.daynut, { vo: 'rieng' });
// bau nuoc bang vo bau kho
themVatGan('baunuoc', 'Bầu nước', 'tre', (g, o) => { const c = '#b98a48'; kh(g, curve([[-26, -262, 1], [26, -262, 1], [30, -200], [74, -140], [60, -70], [150, 20], [166, 140], [90, 232], [-90, 232], [-166, 140], [-150, 20], [-60, -70], [-74, -140], [-30, -200]]), c, (g) => { g.fillStyle = _rg(g, -60, 40, 330, [0, '#fff0c066'], [0.5, '#fff0c000'], [1, '#3a1c1877']); g.fillRect(-200, -280, 400, 540); const r = rng(3); for (let i = 0; i < 40; i++) { g.globalAlpha = 0.25; g.fillStyle = _t(c, 0.4); g.fill(_e(-160 + r() * 320, -140 + r() * 360, 4 + r() * 12, 3 + r() * 6)); } g.globalAlpha = 1; }, 6.5); kh(g, R(-20, -300, 40, 46, 8), '#7a5236', null, 5); g.lineCap = 'round'; for (const [w, k] of [[17, INK], [9, '#8a5a34']]) { g.strokeStyle = k; g.lineWidth = w; g.stroke(curve([[-64, -84], [0, -66], [64, -84]], false)); g.stroke(curve([[60, -84], [190, -150], [210, -30], [260, 60]], false)); } });
// bat banh troi: bat gom tho. o.n = so banh con lai
themVatGan('banhtroi', 'Bát bánh trôi', 'gom', (g, o) => { const c = '#9a6a48'; kh(g, _e(0, 0, 270, 262), c, (g) => { g.fillStyle = _rg(g, -80, -80, 380, [0, '#fff0c033'], [1, '#2a141866']); g.fillRect(-300, -300, 600, 600); g.strokeStyle = _t(c, 0.35); g.lineWidth = 5; g.stroke(_e(0, 0, 244, 236)); }, 7); kh(g, _e(0, 4, 222, 214), '#d9c79e', (g) => { g.fillStyle = '#6a4a3033'; g.fillRect(-240, -240, 480, 90); }, 4.6); const V = [[0, 0], [-96, -30], [96, -30], [-54, 78], [54, 78], [-52, -110], [52, -110], [-130, 62], [130, 62]]; for (let i = 0; i < Math.min(V.length, o.n ?? 9); i++) { const [x, y] = V[i]; g.save(); g.fillStyle = '#5a3a2a44'; g.fill(_e(x + 7, y + 12, 50, 46)); kh(g, _e(x, y, 48, 45), '#fbf6ea', (g) => { g.fillStyle = _rg(g, x - 14, y - 14, 70, [0, '#ffffff'], [1, '#d8c8b0']); g.fillRect(x - 60, y - 60, 120, 120); g.globalAlpha = 0.5; g.fillStyle = '#b5703a'; g.fill(_e(x + 4, y + 6, 14, 12)); g.globalAlpha = 1; for (const [a, b] of [[-14, -16], [6, -24], [18, -6]]) net(g, [[x + a, y + b], [x + a + 6, y + b + 2]], 3, '#c9a56a'); }, 4.4); g.restore(); } });
// ngua dong
const nguaDong = (g, c = DONG) => { const k = _t(c, 0.42), chan = (x, d, xa) => kh(g, curve(d.map(([a, b, q]) => [x + a, b, q])), xa ? _t(c, 0.25) : c, null, 4); chan(-66, [[-14, -110, 1], [-20, -60], [-8, -30], [-14, -2, 1], [12, -2, 1], [10, -34], [12, -110, 1]], 1); chan(62, [[-12, -110, 1], [-8, -50], [-12, -2, 1], [14, -2, 1], [10, -50], [16, -110, 1]], 1);
  kh(g, curve([[-110, -170], [-150, -160], [-160, -100], [-146, -50, 1], [-130, -90], [-104, -130]]), k, null, 4); kh(g, curve([[-108, -120], [-116, -170], [-80, -196], [0, -186], [54, -200], [84, -250], [104, -296, 1], [116, -318, 1], [126, -296], [168, -262], [178, -240], [160, -228], [128, -238], [122, -190], [104, -130], [60, -104], [-60, -100]]), c, (g) => { g.fillStyle = lg(g, 0, -300, 0, -90, [0, '#fff0c055'], [0.45, '#fff0c000'], [1, '#2a141866']); g.fillRect(-170, -330, 360, 250); net(g, [[-70, -176], [-86, -140], [-70, -108]], 2.6, k); net(g, [[72, -190], [92, -150], [84, -116]], 2.6, k); g.fillStyle = INK; g.fill(_e(136, -270, 5)); net(g, [[160, -238], [172, -240]], 3, INK); net(g, [[106, -240], [120, -232], [140, -240]], 3, k); }, 4.6);
  kh(g, curve([[104, -300, 1], [80, -280], [58, -232], [38, -196, 1], [60, -200], [84, -244], [108, -288]]), k, null, 3.4); chan(-84, [[-18, -124, 1], [-22, -70], [-4, -36], [-12, -2, 1], [18, -2, 1], [14, -38], [20, -124, 1]]); chan(84, [[-16, -124, 1], [-10, -54], [-14, -2, 1], [16, -2, 1], [12, -54], [18, -130, 1]]); };
themVat('nguadong', (g, o) => { if (o.be !== 0) { kh(g, R(-190, -70, 380, 70, 4), '#a59d8e', (g) => { g.strokeStyle = '#7f786c'; g.lineWidth = 4; g.strokeRect(-174, -54, 348, 40); }, 4.4); kh(g, R(-206, -86, 412, 20, 3), '#bdb5a5', null, 4); g.translate(0, -84); } nguaDong(g, o.mau); });
themVatGan('nguadong', 'Ngựa đồng', 'kimloai', (g, o) => { g.save(); g.translate(-10, 262); g.scale(1.75, 1.75); nguaDong(g, o.mau); g.restore(); }); Object.assign(VATGAN.nguadong, { dung: 262, vo: 'rieng' });

// ---- mu ----
themMu('longchim', { sau(g, v, gn, X, L) { const n = 9; for (let i = 0; i < n; i++) { const a = -1.0 + i * 2.0 / (n - 1), h = 118 - Math.abs(i - 4) * 7, c = i % 2 ? '#e9dcc0' : '#8a6a44'; g.save(); g.translate(Math.sin(a) * 34, -42); g.rotate(a * 0.72 + L * 0.004); kh(g, curve([[-7, 0, 1], [-11, -h * 0.55], [0, -h, 1], [11, -h * 0.55], [7, 0, 1]]), c, (g) => { net(g, [[0, 0], [0, -h + 8]], 2.4, INK, 0.6); g.fillStyle = i % 2 ? '#8a6a44' : '#2f3a3a'; g.globalAlpha = 0.8; g.fill(_e(0, -h * 0.72, 8, 12)); g.globalAlpha = 1; }, 3); g.restore(); } }, truoc(g, v, gn) { MU2(g, v, gn, v.muC || '#a87a3e'); } });
const MU2 = (g, v, gn, c) => { const P = gn === 'ng' ? [[-55, -22], [-10, -44], [46, -42], [50, -56], [-6, -62], [-54, -42]] : [[-54, -26], [0, -46], [54, -26], [54, -42], [0, -62], [-54, -42]]; kh(g, curve(P), c, (g) => { for (let i = -5; i < 6; i++) { g.strokeStyle = _t(c, 0.45); g.lineWidth = 2; g.stroke(_e(i * 10, -49 + Math.abs(i) * 1.8, 3.4, 3.4)); } }, 3.8); };
themMu('vongdong', { truoc(g, v, gn) { MU2(g, v, gn, v.muC || '#a87a3e'); } });
themMu('quanhan', { sau(g, v, gn, X, L) {}, truoc(g, v, gn, X) { const c = v.muC || '#26222a', x = gn === 'ng' ? 2 : X * 0.3; kh(g, curve(gn === 'ng' ? [[-54, -16], [-50, -42], [44, -44], [48, -34], [10, -40], [-30, -28]] : [[-54, -24], [-52, -42], [0, -56], [52, -42], [54, -24], [0, -40]]), _s(c, 0.08), null, 4); kh(g, curve([[x - 30, -46, 1], [x - 34, -84], [x - 26, -112, 1], [x + 26, -112, 1], [x + 34, -84], [x + 30, -46, 1]]), c, (g) => { for (const q of [-14, 0, 14]) net(g, [[x + q, -50], [x + q, -110]], 3, _s(c, 0.4)); }, 4.2); if (gn !== 'lg') { net(g, [[-46, -22], [-42, 16], [-10 + X, 47]], 2.6, c); if (gn !== 'ng') net(g, [[46, -22], [42, 16], [10 + X, 47]], 2.6, c); } } });
themMu('mutruhan', { truoc(g, v, gn, X, L) { const c = v.muC || '#5a5f66'; kh(g, curve(gn === 'ng' ? [[-58, 30, 1], [-60, -20], [-46, -60], [-8, -78], [34, -68], [50, -40], [46, -32, 1], [14, -30, 1], [4, 4], [0, 34, 1]] : [[-58, 30, 1], [-61, -20], [-46, -58], [0, -78], [46, -58], [61, -20], [58, 30, 1], [44, 34, 1], [44, -26, 1], [0, -36], [-44, -26, 1], [-44, 34, 1]]), c, (g) => { for (let j = 0; j < 8; j++) for (let i = -6; i < 7; i++) { g.strokeStyle = _t(c, 0.4); g.lineWidth = 1.7; g.strokeRect(i * 10 - 5 + (j & 1) * 5, -76 + j * 14, 10, 13); } g.fillStyle = '#ffffff22'; g.fill(_e(-18, -56, 18, 9, -0.4)); }, 4.4); kh(g, _e(0, -80, 8, 8), '#8f2f2a', null, 3); if (v.tuong) kh(g, curve([[-4, -84, 1], [-20 + L * 0.3, -118], [6, -134], [26 + L * 0.3, -112], [4, -84, 1]]), '#b5382e', null, 3.4); } });
// giap vay sat
themPhu('giapla', (g, v, bo, c, o) => { const m = o.mau || '#5a5f66', b = v.vaiR || 0, ds = c.the === 'ngoi' ? 78 : 104; kh(g, curve([[-18, -2, 1], [-38 - b, 6], [-40 - b, 56], [-45, ds, 1], [45, ds, 1], [40 + b, 56], [38 + b, 6], [18, -2, 1], [0, 8]]), m, (g) => { for (let j = 0, y = -4; y < ds; y += 13, j++) { for (let x = -56 + (j & 1) * 6; x < 58; x += 12) { kh(g, R(x - 5.4, y, 11, 14, 2), _m(m, '#c9ccd0', (j * 3 + x) % 4 ? 0.06 : 0.2), null, 1.6); g.fillStyle = '#8f2f2a'; g.fillRect(x - 1, y + 3, 2.4, 4); } } g.save(); g.globalAlpha *= 0.4; g.fillStyle = '#1a1020'; g.fillRect(c.xoay >= 0 ? -70 : 22, -10, 48, 140); g.restore(); }, 3.8); });
themPhu('hatchuoi', (g, v, bo, c, o) => { if (c.lung) return; for (let i = -5; i <= 5; i++) kh(g, _e(i * 5.4, 25 - Math.abs(i) ** 1.6 * 1.7, 4.4, 4.4), i % 3 ? o.mau || '#5f9a8a' : '#d9a640', null, 2); });
themVan('kyha', (g, x, y, r) => { g.beginPath(); g.moveTo(x - 9, y + 5); g.lineTo(x, y - 5); g.lineTo(x + 9, y + 5); g.moveTo(x - 4, y + 5); g.lineTo(x, y); g.lineTo(x + 4, y + 5); g.stroke(); if (r % 2) { g.beginPath(); g.arc(x, y - 1, 2, 0, 7); g.fill(); } });
// ---- vai ----
const CD = { k: 'dat' }, aoLac = (mau, vanC, o = {}) => ({ ao: { k: 'doi', tay: 'chen', mau, van: 'kyha', vanC, ve: _t(mau, 0.35), lot: '#efe2c4', dai: 78, gau: _t(mau, 0.35), no: 0.92, ...o }, that: { mau: o.dai2 || '#8a5a34', rong: 10, dai: 34 } });
const dau2 = (sau, mu, muC) => ({ mu, muC, toc: { sau, truoc: 'regiua' } });
themVai('nuquylac', { kmieng: 'day', mui: 'tron', nhom: 'thanphan', nhan: 'Nữ quý tộc Lạc Việt', nu: 1, tuoi: 26, da: 3, mat: 'dien', kmat: 'to', kmay: 'thang', rangden: 1, moi: '#a8483c', hoatai: 'vang', toc: { sau: 'tet', truoc: 'regiua' }, tuthe: 'dung', bo: {
  cham: { ...aoLac('#3f6f7a', '#8fc0c0'), duoi: { k: 'vay', mau: '#2f4650', van: 'kyha', vanC: '#7fa8a8', gau: '#c9a45a', dai: 6 }, phu: ['hatchuoi'], chan: CD, dau: dau2('tet', 'vongdong', '#8a9a86') },
  nghe: { ...aoLac('#c08a34', '#f0d08a'), duoi: { k: 'vay', mau: '#5f4230', van: 'kyha', vanC: '#c99a5a', gau: '#d9b25a', dai: 6 }, phu: [{ k: 'hatchuoi', mau: '#c9b48a' }], chan: CD, dau: dau2('buito', 'vongdong', '#c99a44') },
  vuong: { ...aoLac('#d09a34', '#fae0a0', { dai: 92 }), duoi: { k: 'vay', mau: '#4a3428', van: 'kyha', vanC: '#e0b860', gau: '#e0b860', dai: 4 }, phu: [{ k: 'hatchuoi', mau: '#e9dcc0' }], chan: CD, dau: dau2('buito', 'longchim', '#d9a640') },
  nho: { ao: { k: 'doi', tay: 'cut', mau: '#7fa08a', van: 'kyha', vanC: '#c0d8c0', ve: '#4f7058', lot: '#efe2c4', dai: 70, no: 0.92 }, that: { mau: '#8a5a34', rong: 8, dai: 22 }, duoi: { k: 'vay', mau: '#4f6450', van: 'kyha', vanC: '#9ab49a', dai: 34 }, chan: CD, dau: dau2('tet', 'khong') },
  nhochi: { ao: { k: 'doi', tay: 'cut', mau: '#c9a050', van: 'kyha', vanC: '#f0dca0', ve: '#8a6a34', lot: '#efe2c4', dai: 70, no: 0.92 }, that: { mau: '#6a4a34', rong: 8, dai: 22 }, duoi: { k: 'vay', mau: '#6a4f38', van: 'kyha', vanC: '#c0a070', dai: 34 }, chan: CD, dau: dau2('buito', 'khong') } } });
themVai('linhlac', { kmieng: 'day', mui: 'khoam', nhom: 'thanphan', nhan: 'Chiến binh Lạc Việt', tuoi: 27, da: 4, mat: 'tronco', kmat: 'sau', kmay: 'ram', rangden: 1, toc: { sau: 'buigay', truoc: 'chainguoc' }, tuthe: 'camgiaolac', bo: {
  thuong: { ao: { k: 'tran' }, duoi: { k: 'kho', mau: '#7a5238', gau: '#d9b25a' }, phu: ['hatchuoi'], chan: CD, dau: { mu: 'longchim' } },
  vai: { ao: { k: 'doi', tay: 'cut', mau: '#8a6a48', van: 'kyha', vanC: '#c0a070', ve: '#5a4230', dai: 74 }, that: { mau: '#3f5a56', rong: 9, dai: 28 }, duoi: { k: 'kho', mau: '#4f3a2c', gau: '#b98f5a' }, chan: CD, dau: { mu: 'vongdong', muC: '#7a5a3a' } } } });
themVai('danlac', { kmieng: 'day', mui: 'hech', nhom: 'danthuong', nhan: 'Dân Lạc Việt', nu: 1, tuoi: 32, da: 3, mat: 'det', kmat: 'dai', kmay: 'thua', rangden: 1, moi: '#a8483c', toc: { sau: 'duoiga', truoc: 'regiua' }, tuthe: 'dung', bo: {
  thuong: { ao: { k: 'doi', tay: 'xan', mau: '#8f7a58', van: 'tho_', vanC: '#b8a07a', ve: '#5f4f38', lot: '#e6dcc6', dai: 70 }, that: { mau: '#4f6a5a', rong: 8, dai: 24 }, duoi: { k: 'vay', mau: '#4a3a30', van: 'kyha', vanC: '#8a7050', dai: 40 }, chan: CD },
  nam: { ao: { k: 'tran' }, duoi: { k: 'kho', mau: '#6a4a34', gau: '#a58a5a' }, chan: CD, dau: { nu: 0, toc: { sau: 'buigay', truoc: 'chainguoc' } } } } });
themVai('linhhan', { kmieng: 'day', mui: 'khoam', nhom: 'nuockhac', nhan: 'Lính nhà Hán', nuoc: 'Trung Quốc, Đông Hán', tuoi: 28, da: 2, mat: 'tronco', kmat: 'hat', kmay: 'xech', toc: { sau: 'gon', truoc: 'chainguoc' }, tuthe: 'camgiao', bo: {
  thuong: { ao: { k: 'giao', tay: 'chen', mau: '#6a3f3a', ve: '#d9ccb0', dai: 120 }, phu: ['giapla'], duoi: { k: 'quan', mau: '#4a4048' }, chan: { k: 'ung', mau: '#2b2532' }, dau: { mu: 'mutruhan' } },
  tuong: { ao: { k: 'giao', tay: 'thuong', mau: '#4a3040', van: 'hoivan', vanC: '#a5806a', ve: '#d9ccb0', dai: 130 }, phu: [{ k: 'giapla', mau: '#4f4a46' }], duoi: { k: 'quan', mau: '#3a343c' }, chan: { k: 'ung', mau: '#1f1b24' }, dau: { mu: 'mutruhan', tuong: 1, muC: '#4f4a46', rau: 'dai', tocC: '#b5afa8' } } } });
themVai('quanhando', { kmieng: 'vua', mui: 'tet', nhom: 'nuockhac', nhan: 'Quan nhà Hán', nuoc: 'Trung Quốc, Đông Hán', tuoi: 48, da: 1, mat: 'nhon', kmat: 'to', kmay: 'thang', rau: 'bachom', toc: { sau: 'gon', truoc: 'chainguoc' }, tuthe: 'chapbung', bo: {
  thuong: { ao: { k: 'giao', tay: 'thung', mau: '#2f2a36', van: 'hoivan', vanC: '#5a5068', ve: '#c9a45a', dai: 142, thung: 40 }, phu: [{ k: 'daidai', mau: '#7a5a34' }], duoi: { k: 'vay', mau: '#4a3a34', dai: 6 }, chan: { k: 'hai', mau: '#26222a' }, dau: { mu: 'quanhan' } },
  nau: { ao: { k: 'giao', tay: 'thung', mau: '#7a5a48', van: 'hoivan', vanC: '#a58a70', ve: '#e0d2b0', dai: 142, thung: 36 }, phu: [{ k: 'daidai', mau: '#3a2f2c' }], duoi: { k: 'vay', mau: '#5a4a40', dai: 6 }, chan: { k: 'hai', mau: '#26222a' }, dau: { mu: 'quanhan' } } } });

// ---- nha san mai cong hinh thuyen nhu tren mat trong ----
const nhaThuyen = (g, w = 760, o = {}) => { const s = o.san || 180; g.save(); g.beginPath(); g.rect(-w, -s - 162, w * 2, s + 260); g.clip(); _nhaSan(g, { w, san: s, seed: o.seed || 3, thang: o.thang, gam: o.gam }); g.restore(); const y = -s - 158, H = o.h || 250, c = _M.gio === 'dem' ? '#7a6440' : '#a98850';
  kh(g, curve([[-w * 0.6, y + 34, 1], [-w * 0.72, y - H * 0.98, 1], [-w * 0.3, y - H * 0.7], [0, y - H * 0.6], [w * 0.3, y - H * 0.7], [w * 0.72, y - H * 0.98, 1], [w * 0.6, y + 34, 1], [0, y + 48]]), c, (g) => { const r = rng(4); for (let j = 0; j < 8; j++) for (let i = 0; i < w / 9; i++) { const u = -0.72 + i * 1.44 / (w / 9) + r() * 0.01, x = u * w, yy = y - H + j * H / 6.4 + r() * 14; net(g, [[x, yy], [x * 0.985, yy + H / 6 + r() * 14]], 2 + r() * 3, r() < 0.5 ? _t(c, 0.28) : _s(c, 0.22), 0.6); } for (let j = 1; j < 6; j++) net(g, [[-w * 0.7, y - H + j * H / 5], [0, y - H * 0.6 + j * H / 7], [w * 0.7, y - H + j * H / 5]], 3, _t(c, 0.45), 0.6); }, 4.4);
  g.lineCap = 'round'; for (const [q, k] of [[24, INK], [15, '#6b4a30']]) { g.strokeStyle = k; g.lineWidth = q; g.stroke(curve([[-w * 0.74, y - H * 1.02], [-w * 0.3, y - H * 0.72], [0, y - H * 0.62], [w * 0.3, y - H * 0.72], [w * 0.74, y - H * 1.02]], false)); } for (const q of [-1, 1]) { g.save(); g.translate(q * w * 0.75, y - H * 1.03); g.scale(q, 1); chimLac(g, 0, -12, 0.9, -0.3, INK); g.restore(); } };
const _tr = (x, z, k, o = {}) => v(x, z, (g) => _cay(g, k, o), { bong: 90 * (o.b || 1), lay: o.lay ?? 1, ten: o.ten || k });
const _dem = (den) => den.map((a) => ({ khi: ['dem'], ...a }));
themCanh('langlac', { nhan: 'Làng Lạc Việt nhà sàn mái cong', nhom: 'nui', ngoai: 1, gio: 'sang', hat: 171, xaSan: 6000, gan: 1700, troi: {},
  san: _sd('#a98a62', { day: 0.6 }), trenSan(q, { p, m }) { _dm(q, p, [[500, 3000, 200], [200, 1700, 220], [60, 900, 240], [0, 200, 280], [0, -300, 320]], '#c4a272'); _mua(q, m, 6); },
  vat: (m) => [v(0, 5600, (g) => _nui(g, 12000, 2100, '#7f98a8', 14)), v(1600, 4700, (g) => _nui(g, 5200, 1500, '#8aa294', 18)), v(0, 3500, (g) => _hc(g, 7000, { h: 420, seed: 16 })), v(1250, 2300, (g) => nhaThuyen(g, 620, { seed: 8 }), { ten: 'nhaxa' }), v(-1500, 2200, (g) => nhaThuyen(g, 560, { seed: 6 }), { ten: 'nhaxa' }), v(-420, 1150, (g) => nhaThuyen(g, 820, { seed: 3, gam: (g) => { vat(g, 'cuidong', -300, -8, { n: 5, s: 0.8 }); vat(g, 'chum', 90, 0, { s: 0.6 }); } }), { ten: 'nha', bong: 420 }), _khoi(-420, 1150, 660, { cao: 330, rong: 110, a: 0.3 }), d('trongdong', 330, 760, { s: 1, bong: 110 }), d('cotthoc', 760, 1300, { s: 1.1, bong: 120 }), d('coigia', 620, 640, { s: 0.9, bong: 110 }), d('nia', -560, 520, { s: 1.05, dung: 'thoc' }), d('hangrao', -1150, 820, { w: 520, h: 130, bong: 0 }), d('ro', -700, 640, { s: 0.9 }), d('chum', 480, 960, { s: 0.7 }), cv('trau', 1050, 900, { an: 1, bong: 110 }), cv('ga', -260, 560, { an: 1, bong: 20 }), cv('ga', -170, 610, { an: 1, bong: 20, le: 2 }), cv('cho', 200, 860, { bong: 40, s: 0.85 }), _tr(-1000, 1500, 'chuoi', { cao: 460 }), _tr(980, 1700, 'cau', { cao: 820 }), v(-1700, 1300, (g) => _lt(g, 900, { cao: 760 }), { lay: 0.6 })],
  den: _dem([{ x: -300, y: 260, z: 1100, r: 700, loai: 'lua' }, { x: 330, y: 260, z: 700, r: 460, loai: 'lua' }]),
  goc: { toan: { x: 0, y: 225, z: -460, f: 1100, hor: 660 }, trung: { x: 180, y: 190, z: 0, f: 1250, hor: 650 }, can: { x: -300, y: 170, z: 200, f: 1350, hor: 630, bo: ['nia'] }, thap: { x: 200, y: 90, z: 60, f: 1050, hor: 820 } },
  dung: { giua: [0, 300], trai: [-300, 380], phai: [260, 420], trong: [330, 620] } });
// ---- tren san nha (trong nha, dem lua) ----
const vachPhen = (ve) => (g, w, h) => { g.fillStyle = '#8a6a42'; g.fillRect(-w / 2, -h, w, h); for (let y = 0; y < h; y += 22) for (let x = 0; x < w; x += 44) { g.fillStyle = ((x / 44 | 0) + (y / 22 | 0)) & 1 ? '#a88552' : '#7a5c38'; g.fillRect(-w / 2 + x, -h + y, 42, 20); } for (let x = -w / 2; x <= w / 2; x += w / 5) _go(g, x - 13, -h, 26, h, '#5f4430', x, 3.4); for (const y of [-h, -h * 0.5, -22]) _go(g, -w / 2, y, w, 20, '#6b4c34', y, 3); ve?.(g, w, h); };
const cuaDem = (g, x, y, w, h) => { kh(g, R(x, y, w, h), { sang: '#cfe0d0', trua: '#d0e6ea', chieu: '#f0b080', dem: '#22335a' }[_M.gio] || '#22335a', (g) => { if (_M.gio === 'dem') { kh(g, _e(x + w * 0.7, y + 46, 20), '#f4ecd0', null, 0); g.fillStyle = '#fff'; for (let i = 0; i < 9; i++) g.fillRect(x + (i * 53) % w, y + (i * 37) % (h * 0.6), 3, 3); } g.fillStyle = _M.gio === 'dem' ? '#16243c' : '#6f8f6a'; g.fill(curve([[x - 10, y + h + 10, 1], [x - 10, y + h * 0.7], [x + w * 0.3, y + h * 0.55], [x + w * 0.6, y + h * 0.7], [x + w + 10, y + h * 0.58], [x + w + 10, y + h + 10, 1]])); }, 4); for (const q of [0, 1]) _go(g, x + q * w - 9, y - 6, 18, h + 12, '#5a3f2c', q + 2, 3); };
themCanh('trennhasan', { nhan: 'Trên sàn nhà Lạc Việt', nhom: 'nui', gio: 'dem', hat: 173,
  phong: { w: 1500, d: 800, h: 500, tuong: _g4(vachPhen((g, w, h) => { cuaDem(g, -150, -360, 300, 270); vat(g, 'nia', -430, -250, { dung0: 1, s: 0.9 }); vat(g, 'ro', 420, -250, { s: 0.8 }); for (const x of [560, 610]) vat(g, 'daytoi', x, -380, { s: 0.8 }); }), vachPhen(), vachPhen((g) => cuaDem(g, -110, -360, 220, 360)), vachPhen((g) => cuaDem(g, -110, -360, 220, 360))), san: _sg('#8f6a42', { b: 46 }), tran: _tg('#5a4230', { b: 70 }) },
  trenSan(q, { p }) { chieuCoi(q, p, -300, 360, 420, 300, '#c9ac68'); chieuCoi(q, p, 300, 360, 420, 300, '#bf9f5c'); },
  vat: () => [d('trongdong', 0, 600, { s: 1.05, gia: 0, bong: 120 }), dd('bepba', -470, 560, { s: 1, lua: 1, noi: 1 }), d('chum', -640, 640, { s: 0.9 }), d('chum', 640, 640, { s: 1, mau: '#6e4630' }), d('chum', 560, 700, { s: 0.7 }), d('ro', 460, 620, { s: 0.9 }), d('gui', 330, 700, { s: 1 }), d('ghedau', -330, 480, { s: 0.75 }), d('cuidong', -640, 460, { n: 4, s: 0.8 }), d('nia', 620, 420, { s: 0.8, dung: 'thoc' }), d('binhgom', -200, 690, { s: 0.9 }), d('binhgom', 190, 690, { s: 0.75 }), _khoi(-470, 560, 150, { cao: 240, rong: 70, a: 0.26 }), d('rom', 660, 300, { w: 130 }), d('coi', -560, 330, { s: 0.7 })],
  den: [{ x: -470, y: 60, z: 540, r: 1000, loai: 'lua', m: 1.15 }, { x: 0, y: 250, z: 780, r: 560, rong: 90, loai: 'trang', khi: ['dem'], tia: [60, 120, 420] }, { x: 420, y: 150, z: 500, r: 560, loai: 'dau', m: 0.6 }],
  goc: { toan: { x: 0, y: 195, z: -600, f: 1400, hor: 600 }, trung: { x: -120, y: 170, z: -160, f: 1400, hor: 580 }, can: { x: 100, y: 150, z: 60, f: 1500, hor: 560 } },
  dung: { giua: [0, 300], trai: [-280, 340], phai: [280, 340], trong: [0, 480] } });
// ---- bai song: noi tu quan, xung vua ----
const thuyenChim = (g, w = 560, o = {}) => { const c = '#6b4a30'; g.save(); if (o.s) g.scale(o.s, o.s); kh(g, curve([[-w * 0.62, -120, 1], [-w * 0.5, -40], [-w * 0.3, -6], [w * 0.3, -6], [w * 0.5, -40], [w * 0.64, -130, 1], [w * 0.52, -76], [w * 0.4, -50], [-w * 0.4, -50], [-w * 0.52, -70]]), c, (g) => { for (let i = 0; i < 5; i++) net(g, [[-w * 0.5, -44 + i * 9], [0, -34 + i * 9], [w * 0.5, -44 + i * 9]], 2.4, _t(c, 0.35), 0.7); for (let i = -6; i < 7; i++) net(g, [[i * w * 0.06 - 8, -22], [i * w * 0.06, -32], [i * w * 0.06 + 8, -22]], 3, '#d9b25a', 0.8); }, 4.4); chimLac(g, w * 0.64, -134, 0.9, -0.25, INK); g.save(); g.translate(-w * 0.62, -122); g.scale(-1, 1); chimLac(g, 0, 0, 0.7, -0.35, INK); g.restore(); g.restore(); };
const cotLong = (x, z, h = 430) => v(x, z, (g) => { _tre(g, 0, 0, 0, -h, 13); for (let i = 0; i < 7; i++) { const a = -1.1 + i * 0.36, L = 92 - Math.abs(i - 3) * 8; g.save(); g.translate(0, -h); g.rotate(a); kh(g, curve([[-6, 0, 1], [-12, -L * 0.5], [0, -L, 1], [12, -L * 0.5], [6, 0, 1]]), i & 1 ? '#e9dcc0' : '#8a6a44', (g) => net(g, [[0, 0], [0, -L]], 2, INK, 0.6), 3); g.restore(); } kh(g, R(-14, -h - 6, 28, 26, 4), DONG, null, 3); }, { ten: 'cotlong', bong: 26, lay: 0.2 });
const bosong = (q, p, z0, z1) => { const a = [], b = []; for (let x = -4200; x <= 4200; x += 300) { a.push(p(x, z1 + Math.sin(x / 700) * 60)); b.push(p(x, z0 + Math.sin(x / 520) * 70)); } const F = curve([...a, ...b.reverse()].map((c) => [c[0], c[1]])), Y = a.concat(b).map((c) => c[1]), y0 = Math.min(...Y), y1 = Math.max(...Y), G = { sang: ['#cfe0dc', '#7fa8a8'], trua: ['#c6e4ea', '#6fa0ac'], chieu: ['#f3c090', '#a8766a'], dem: ['#4a6290', '#24365e'] }[_M.gio]; q.strokeStyle = INK; q.lineWidth = 6; q.stroke(F); q.fillStyle = lg(q, 0, y0, 0, y1, [0, G[0]], [1, G[1]]); q.fill(F); q.save(); q.clip(F); const r = rng(7); for (let i = 0; i < 150; i++) { const [x, y, s] = p((r() - 0.5) * 7000, _l(z0, z1, r())); net(q, [[x, y], [x + (60 + r() * 130) * s, y + 1]], 2.4, '#fff8e4', 0.45); } q.restore(); };
themCanh('baisong', { nhan: 'Bãi sông tụ nghĩa', nhom: 'nui', ngoai: 1, gio: 'sang', hat: 175, xaSan: 7000, gan: 1700, troi: {},
  san: _sd('#c0a070', { day: 0.45 }), trenSan(q, { p, m }) { bosong(q, p, 1700, 3400); _mua(q, m, 5); },
  vat: () => [v(0, 6200, (g) => _nui(g, 13000, 1900, '#8aa2b0', 24)), v(-1800, 5400, (g) => _nui(g, 6000, 1400, '#86a094', 27)), v(0, 3700, (g) => _hc(g, 9000, { h: 300, seed: 21 })), v(-900, 2500, (g) => thuyenChim(g, 760), { bong: 0, ten: 'thuyen' }), v(1000, 2200, (g) => thuyenChim(g, 700), { bong: 0, ten: 'thuyen' }), v(150, 3000, (g) => thuyenChim(g, 620), { bong: 0, ten: 'thuyen' }), v(0, 1300, (g, q, K) => { for (let i = 0; i < 9; i++) _go(g, -330 + i * 82 - 9, -96, 18, 96, '#6b4c34', i, 3.4); _go(g, -372, -122, 744, 30, '#8a6440', 4, 4); for (let i = 0; i < 4; i++) _go(g, -70, -100 + i * 26, 140, 14, '#7a5638', i, 3); }, { ten: 'dai', bong: 360 }), d('trongdong', -520, 1120, { s: 1.05, bong: 120 }), d('trongdong', 560, 1180, { s: 0.9, bong: 110 }), cotLong(-400, 1420), cotLong(400, 1420), cotLong(-900, 1300, 380), cotLong(920, 1340, 380), _tr(-1500, 1450, 'da', { cao: 900, seed: 5, b: 2, lay: 0.4 }), v(1650, 1500, (g) => _lt(g, 800, { cao: 700 }), { lay: 0.6 }), d('dahoc', -1000, 700, { n: 4, s: 0.9, bong: 90 }), d('dahoc', 980, 620, { n: 3, seed: 6, bong: 80 }), d('ro', 760, 560, { s: 0.9 }), d('chum', -760, 760, { s: 0.8 }), cv('co', 520, 2000, { bong: 0 }), cv('chim', 300, 4200, { y: 1500, bay: 1, s: 1.6 })],
  den: _dem([{ x: -400, y: 330, z: 1350, r: 700, loai: 'lua' }, { x: 400, y: 330, z: 1350, r: 700, loai: 'lua' }]),
  goc: { toan: { x: 0, y: 245, z: -480, f: 1100, hor: 620 }, trung: { x: -340, y: 190, z: 300, f: 1250, hor: 640 }, can: { x: 260, y: 170, z: 240, f: 1300, hor: 620 }, thap: { x: 0, y: 80, z: 120, f: 1050, hor: 830 } },
  dung: { giua: [0, 320], dai: [0, 1290], trong: [-520, 980], trai: [-340, 460], phai: [340, 460] } });
// ---- thanh dat ----
themCanh('thanhdat', { nhan: 'Thành đất cổng gỗ', nhom: 'nui', ngoai: 1, gio: 'sang', hat: 177, xaSan: 6000, gan: 1700, troi: {},
  san: _sc('#8f9f58'), trenSan(q, { p, m }) { _dm(q, p, [[0, 2050, 300], [40, 1300, 260], [-20, 700, 280], [0, 100, 320], [0, -300, 340]], '#b8966a'); _mua(q, m, 6); },
  vat: () => [v(0, 5600, (g) => _nui(g, 12000, 1900, '#8199a8', 34)), v(-1500, 4600, (g) => _nui(g, 6000, 1300, '#8aa294', 38)), v(0, 2150, (g) => { const c = '#a87f56', W = 5600; for (const s of [-1, 1]) kh(g, curve([[s * 230, 10, 1], [s * 250, -300, 1], [s * 900, -330], [s * 1700, -300], [s * W / 2, -320, 1], [s * (W / 2 + 200), 10, 1]]), c, (g) => { const r = rng(9 + s); for (let j = 0; j < 9; j++) net(g, [[s * 220, -30 - j * 34], [s * 1300, -24 - j * 34], [s * W / 2, -30 - j * 34]], 3, _t(c, 0.3), 0.5); for (let i = 0; i < 160; i++) { g.globalAlpha = 0.35; g.fillStyle = r() < 0.5 ? _t(c, 0.35) : _s(c, 0.25); g.fill(_e(s * (240 + r() * 2500), -r() * 310, 10 + r() * 40, 5 + r() * 12)); } g.globalAlpha = 1; for (let i = 0; i < 26; i++) { g.save(); g.translate(s * (300 + i * 100), 0); _bui(g, { w: 120, h: 40, seed: i }); g.restore(); } }, 5); for (let i = 0; i < 27; i++) for (const s of [-1, 1]) { const x = s * (270 + i * 96); kh(g, poly([x - 13, -290], [x - 13, -396], [x, -420], [x + 13, -396], [x + 13, -290]), '#7a5a3c', (g) => net(g, [[x - 4, -300], [x - 3, -390]], 2.4, '#4a3424'), 3.4); }
    kh(g, R(-190, -330, 380, 330), '#2a1c1a', null, 4); for (const s of [-1, 1]) { g.save(); g.translate(s * 190, 0); g.transform(0.42, 0, 0, 1, 0, 0); for (let i = 0; i < 6; i++) _go(g, s > 0 ? -186 + i * 31 : i * 31, -310, 31, 316, '#8a6040', i, 4); g.restore(); _go(g, s * 214 - 26, -450, 52, 456, '#6b4a34', s + 8, 5); } _go(g, -270, -372, 540, 44, '#7a5438', 6, 5); g.save(); g.translate(0, -446); _mai(g, 620, 170, { loai: 'tranh', dinh: 0.5 }); g.restore(); }, { ten: 'thanh', bong: 0 }), ...[-1, 1].map((s) => v(s * 760, 2230, (g) => { for (const x of [-90, 90]) _tre(g, x, 0, x * 0.8, -640, 16); _tre(g, -90, -330, 90, -560, 9); _go(g, -120, -650, 240, 22, '#7a5a3c', 3); g.save(); g.translate(0, -780); for (const x of [-90, 90]) _tre(g, x, 130, x, 0, 10); _mai(g, 330, 120, { loai: 'tranh', dinh: 0.3 }); g.restore(); }, { ten: 'choicanh', bong: 0 })), cotLong(-330, 1900, 400), cotLong(330, 1900, 400), _tr(-1300, 1500, 'da', { cao: 760, seed: 3, b: 1.6, lay: 0.4 }), _tr(1400, 1600, 'chuoi', { cao: 440 }), d('dahoc', -720, 700, { n: 4, reu: 1, bong: 90 }), d('dahoc', 820, 560, { n: 3, seed: 6, bong: 80 }), d('duongxi', -900, 480, { s: 0.8 }), d('duongxi', 1000, 900, { s: 0.9, seed: 4 }), cv('chim', 500, 4000, { y: 1500, bay: 1, s: 1.6 })],
  den: _dem([{ x: -330, y: 300, z: 1880, r: 620, loai: 'lua' }, { x: 330, y: 300, z: 1880, r: 620, loai: 'lua' }]),
  goc: { toan: { x: 0, y: 225, z: -460, f: 1150, hor: 640 }, trung: { x: 150, y: 200, z: 420, f: 1250, hor: 640 }, can: { x: -260, y: 180, z: 200, f: 1300, hor: 630 }, thap: { x: 0, y: 80, z: 400, f: 1050, hor: 850 } },
  dung: { giua: [0, 320], cong: [0, 1850], trai: [-320, 420], phai: [320, 420] } });
// ---- dien nha Han, ngua dong giua san ----
const dienHan = (g, w = 1900) => { kh(g, R(-w / 2 - 120, -140, w + 240, 140), '#b8ab94', (g) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 30; i++) { g.strokeStyle = '#8f8472'; g.lineWidth = 2; g.strokeRect(-w / 2 - 120 + i * 76 + (j & 1) * 38, -140 + j * 35, 76, 35); } }, 4.4); for (const s of [-1, 1]) for (let i = 0; i < 6; i++) kh(g, R(s * 330 - 130 - i * 5, -140 + i * 24, 260 + i * 10, 26, 1), '#cfc4ae', null, 3); g.save(); g.translate(0, -140); kh(g, R(-w / 2, -330, w, 330), '#e0d2b4', null, 4); const n = 9, b = w / n; for (let i = 0; i < n; i++) { const x = -w / 2 + i * b; kh(g, R(x + 26, -270, b - 52, 270), i === 4 ? '#2a1c1c' : '#5a3a30', (g) => { if (i !== 4) for (let k = 1; k < 6; k++) { net(g, [[x + 26 + k * (b - 52) / 6, -270], [x + 26 + k * (b - 52) / 6, 0]], 3, '#2f1f1c'); net(g, [[x + 26, -k * 45], [x + b - 26, -k * 45]], 3, '#2f1f1c'); } }, 3.6); } for (let i = 0; i <= n; i++) _go(g, -w / 2 + i * b - 19, -330, 38, 330, '#8f3a2c', i, 4); _go(g, -w / 2 - 40, -366, w + 80, 44, '#7a3428', 5, 4); for (let i = 0; i <= n * 2; i++) kh(g, poly([-w / 2 + i * b / 2 - 30, -404], [-w / 2 + i * b / 2 + 30, -404], [-w / 2 + i * b / 2 + 14, -366], [-w / 2 + i * b / 2 - 14, -366]), '#a5583a', null, 3);
  const y = -400, c = '#5f6468'; kh(g, curve([[-w * 0.6, y + 10, 1], [-w * 0.4, y - 300, 1], [w * 0.4, y - 300, 1], [w * 0.6, y + 10, 1]]), c, (g) => { for (let i = -44; i <= 44; i++) net(g, [[i * w * 0.0092, y - 300], [i * w * 0.0137, y + 10]], 5, i & 1 ? _t(c, 0.35) : _s(c, 0.16), 0.8); }, 5); kh(g, R(-w * 0.41, y - 326, w * 0.82, 32, 4), '#4a4e52', null, 4); for (const s of [-1, 1]) kh(g, curve([[s * w * 0.41, y - 296, 1], [s * w * 0.425, y - 350], [s * w * 0.395, y - 372, 1], [s * w * 0.375, y - 326, 1]]), '#4a4e52', null, 3.6); for (let i = 0; i < 40; i++) kh(g, _e(-w * 0.585 + i * w * 0.03, y + 12, 13), '#74797c', null, 2.4); g.restore(); };
const thapQue = (x, z) => v(x, z, (g) => { kh(g, poly([-110, 0], [-84, -520], [84, -520], [110, 0]), '#b8a284', (g) => { for (let j = 0; j < 17; j++) net(g, [[-120, -j * 32], [120, -j * 32]], 2.4, '#8f7c62', 0.7); }, 4.4); _go(g, -104, -548, 208, 30, '#7a3428', 4, 4); g.translate(0, -546); kh(g, curve([[-170, 6, 1], [-90, -92, 1], [90, -92, 1], [170, 6, 1]]), '#5f6468', (g) => { for (let i = -9; i < 10; i++) net(g, [[i * 10, -92], [i * 18, 6]], 4, '#43474a', 0.8); }, 4.4); kh(g, R(-96, -110, 192, 22, 3), '#4a4e52', null, 3.6); }, { ten: 'thapque', bong: 130 });
themCanh('dienhan', { nhan: 'Sân điện nhà Hán có ngựa đồng', nhom: 'nuockhac', ngoai: 1, gio: 'chieu', hat: 179, xaSan: 5200, gan: 1700, troi: { nui: 0 },
  san: _sdl('#b0a48e'), trenSan(q, { p, m }) { kh(q, poly(p(-150, 2500), p(150, 2500), p(150, -300), p(-150, -300)), '#c9bda6', (g) => { for (let z = -300; z < 2500; z += 160) net(g, [p(-150, z), p(150, z)], 2.4, '#8f8472', 0.7); }, 3.4); _mua(q, m, 5); },
  vat: () => [v(0, 4600, (g) => { for (const x of [-2300, 2300]) { g.save(); g.translate(x, 0); g.scale(0.7, 0.7); dienHan(g, 1700); g.restore(); } }, { ten: 'dienxa' }), v(0, 2900, (g) => dienHan(g), { ten: 'dien', bong: 1200 }), thapQue(-1330, 2200), thapQue(1330, 2200), d('nguadong', 0, 1050, { s: 1.12, bong: 210 }), ...[-1, 1].flatMap((s) => [d('dinhdong', s * 560, 1900, { s: 1.15, bong: 90, khoi: 1 }), d('chumdong', s * 760, 1300, { s: 1.05, bong: 90 }), _tr(s * 1050, 1750, 'tung', { cao: 620, seed: s + 14 }), _tr(s * 1500, 1300, 'tung', { cao: 560, seed: s + 17 }), d('dahoc', s * 1150, 760, { n: 2, seed: s + 5, bong: 70 })]), cv('chim', 300, 3600, { y: 1500, bay: 1, s: 1.6 })],
  den: _dem([{ x: 0, y: 420, z: 2800, r: 1300, loai: 'lua' }, { x: -560, y: 200, z: 1880, r: 600, loai: 'lua' }, { x: 560, y: 200, z: 1880, r: 600, loai: 'lua' }]),
  goc: { toan: { x: 0, y: 225, z: -480, f: 1150, hor: 650 }, trung: { x: -130, y: 200, z: 120, f: 1250, hor: 640 }, can: { x: 150, y: 210, z: 380, f: 1300, hor: 600 }, thap: { x: 0, y: 80, z: 250, f: 1050, hor: 860 } },
  dung: { giua: [0, 400], trai: [-360, 620], phai: [360, 620] } });
// ---- cho tru an trong rung: mai la, trong dong, bep than ----
const _RG = CANH.runggia, boR = ['ngoitho', 'dayleo'];
themCanh('trurung', { ..._RG, nhan: 'Chỗ trú trong rừng', gio: 'dem',
  vat: (m) => [..._RG.vat(m).filter((x) => !boR.includes(x.ten) && !['caydo', 'ho', 'khi', 'buom'].includes(x.ten)), v(-40, 880, (g) => { for (const [x, h] of [[-330, 300], [330, 300], [-180, 330], [180, 330]]) _tre(g, x, 0, x, -h, 13); g.save(); g.translate(0, -290); _mai(g, 860, 170, { loai: 'tranh', dinh: 0.45 }); g.restore(); }, { ten: 'mai', bong: 380 }), d('trongdong', -40, 800, { s: 0.95, bong: 110, gia: 0 }), d('ro', 210, 820, { s: 0.8 }), d('chum', -260, 840, { s: 0.6 }), dd('bepba', 330, 620, { s: 0.7, lua: 1 })],
  den: [..._RG.den, { x: 330, y: 60, z: 580, r: 900, loai: 'lua', m: 1.1, khi: ['dem', 'chieu', 'sang'] }],
  goc: { toan: { x: 0, y: 200, z: -420, f: 1150, hor: 670 }, trung: { x: -40, y: 175, z: 0, f: 1300, hor: 640 }, can: { x: 190, y: 160, z: 100, f: 1350, hor: 620, bo: ['duongxi'] }, thap: { x: -160, y: 80, z: 60, f: 1100, hor: 840, bo: ['duongxi'] } },
  dung: { giua: [0, 320], trai: [-260, 380], phai: [220, 380] } });
// ---- go dat ven dam lay (Lang Bac) ----
themCanh('godam', { nhan: 'Gò đất ven đầm lầy', nhom: 'nui', ngoai: 1, gio: 'sang', tiet: 'suong', hat: 181, xaSan: 6500, gan: 1700, troi: {},
  san: _sc('#8a9658'), trenSan(q, { p, m }) { bosong(q, p, 1900, 3300); _dm(q, p, [[-500, 1800, 260], [-200, 1000, 280], [0, 300, 320], [0, -300, 340]], '#9a805a'); _mua(q, m, 7); },
  vat: () => [v(0, 6000, (g) => _nui(g, 13000, 1600, '#8c9fa8', 44)), v(1700, 5200, (g) => _nui(g, 6000, 1200, '#8aa096', 47)), v(0, 3500, (g) => _hc(g, 9000, { h: 260, seed: 41 })), ...[-1300, -900, 900, 1350].map((x, i) => v(x, 1750 + i * 40, (g) => { const r = rng(i + 3); for (let k = 0; k < 40; k++) { const a = (r() - 0.5) * 420, h = 110 + r() * 120; net(g, [[a, 0], [a + 8, -h * 0.6], [a + 22 + r() * 20, -h]], 5, k & 1 ? '#7f8a4a' : '#a5a05a'); } }, { ten: 'lau', lay: 0.6 })), v(-1500, 1300, (g) => _cay(g, 'da', { cao: 700, seed: 5 }), { lay: 0.4, bong: 160 }), cotLong(-620, 1250, 380), cotLong(700, 1350, 380), d('trongdong', -420, 980, { s: 1, bong: 110 }), d('dahoc', 860, 700, { n: 4, reu: 1, bong: 90 }), d('dahoc', -900, 600, { n: 3, seed: 6, bong: 80 }), d('duongxi', 1020, 520, { s: 0.9 }), d('duongxi', -1050, 820, { s: 0.8, seed: 3 }), ...[[-520, 1500], [520, 1600], [240, 1450]].map(([x, z], i) => v(x, z, (g) => _bui(g, { w: 200, h: 80, seed: i + 60 }), { lay: 0.3 })), cv('co', 300, 2300, { bong: 0 }), cv('chim', -500, 4200, { y: 1300, bay: 1, s: 1.6 })],
  den: _dem([{ x: -420, y: 260, z: 900, r: 620, loai: 'lua' }]),
  goc: { toan: { x: 0, y: 240, z: -480, f: 1100, hor: 620 }, trung: { x: -240, y: 190, z: 180, f: 1250, hor: 640 }, can: { x: 260, y: 170, z: 200, f: 1300, hor: 620 }, thap: { x: -100, y: 80, z: 120, f: 1050, hor: 840 } },
  dung: { giua: [0, 320], trong: [-420, 830], trai: [-340, 420], phai: [340, 420] } });
// ---- nguoi cuoi voi. o.cuoi = ten vai, o.bo, o.tuoi, o.tran = 1: voi khong phu vai, o.di = 1: dang buoc ----
import { nguoi as _nguoi } from './nguoi.js';
import { vai as _vai } from './vai.js';
import { layThe as _layThe } from './the.js';
themVat('cuoivoi', (g, o) => { const t = o.t || 0, K = 1.45; g.save(); g.scale(K, K); _cvat(g, 'voi', 0, 0, { t, di: o.di, s: 1 }); g.restore();
  if (!o.tran) kh(g, curve([[-130, -462, 1], [-20, -494], [92, -470, 1], [104, -290, 1], [-140, -286, 1]]), '#7a5a3a', (g) => { g.strokeStyle = '#d9b25a'; g.lineWidth = 7; net(g, [[-128, -310], [94, -314]], 7, '#d9b25a'); for (let i = 0; i < 6; i++) net(g, [[-112 + i * 34, -330], [-96 + i * 34, -362], [-80 + i * 34, -330]], 5, '#d9b25a'); }, 4);
  if (o.cuoi) { g.save(); g.translate(-14, -484); g.scale(1, 1); _nguoi(g, _vai(o.cuoi, { tuoi: o.tuoi, boMac: o.bo, dau: o.dau }), _layThe(o.the || 'ngoiben', t), { bc: o.bc }, t); g.restore(); } });
themVat('duitrong', (g, o) => { _go(g, -6, -96, 12, 110, o.quan ? '#7a5236' : '#a9763f', 4, 2.8); if (o.quan) kh(g, R(-8, -30, 16, 40, 3), '#3f6f7a', (g) => { for (let i = 0; i < 4; i++) net(g, [[-8, -20 + i * 9], [8, -28 + i * 9]], 2, '#234450'); }, 2.6); kh(g, _e(0, -106, 16, 20), '#d8c39a', (g) => { for (const y of [-114, -106, -98]) net(g, [[-16, y], [16, y + 3]], 1.8, '#a08455'); }, 3); });
// danh trong: tay phai vung dui, nhip ~1.1 lan/giay. o.quan: can quan vai
themThe('danhtrong', (t, o = {}) => { const p = (t * 1.1) % 1, k = p < 0.55 ? Math.sin(p / 0.55 * Math.PI / 2) : Math.cos((p - 0.55) / 0.45 * Math.PI / 2); return _layThe('camvat', t, { vat: 'duitrong', x: 58 + k * 6, y: 62 - k * 74, r: 1.15 - k * 1.25, dy: 0, tayT: [-46, 72], quan: o.quan, ...o }); });
// guom ngan dong co chuoi, giao mui dong: khong tua do, khong vo son
themVat('guomlac', (g, o) => { kh(g, curve([[-9, -34, 1], [-15, -90], [-8, -170], [0, -196, 1], [8, -170], [15, -90], [9, -34, 1]]), '#c9b06a', (g) => { net(g, [[0, -40], [0, -186]], 3.4, '#8a7038'); g.fillStyle = '#fff6cc66'; g.fillRect(-11, -170, 6, 130); }, 3.2); kh(g, curve([[-24, -26, 1], [-20, -40], [0, -34], [20, -40], [24, -26, 1], [0, -22]]), '#a87a3e', null, 3); kh(g, curve([[-6, -26, 1], [-9, 0], [-7, 22, 1], [7, 22, 1], [9, 0], [6, -26, 1]]), '#a87a3e', (g) => { for (let i = 0; i < 4; i++) net(g, [[-9, -16 + i * 10], [9, -18 + i * 10]], 2.4, '#6f5026'); }, 3); kh(g, _e(0, 26, 12, 7), '#c9964a', null, 2.8); });
themVat('giaolac', (g, o) => { _go(g, -5, -330, 10, 330, '#7a5638', 3, 2.8); kh(g, curve([[-7, -322, 1], [-15, -360], [0, -408, 1], [15, -360], [7, -322, 1]]), '#c9b06a', (g) => net(g, [[0, -326], [0, -400]], 3, '#8a7038'), 3); for (const y of [-318, -308, -298]) net(g, [[-7, y], [7, y - 2]], 3, '#4a3424'); });
themThe('gioguom', (t, o = {}) => _layThe('camvat', t, { vat: 'guomlac', x: 74, y: -22, r: 0.2 + Math.sin(t * 1.6) * 0.03, tayT: [-46, 72], ...o }));
themThe('camguomlac', (t, o = {}) => _layThe('camvat', t, { vat: 'guomlac', x: 48, y: 56, r: 0.35, ...o }));
themThe('camgiaolac', (t, o = {}) => _layThe('camvat', t, { vat: 'giaolac', x: 52, y: 40, dy: 132, dx: 2, ...o }));
import { VAT as _VAT } from './vat.js'; _VAT.cuoivoi.hop = [-440, -900, 440, 90];   // do vat cao hon nguoi: khai khung de khong bi cat
themVat('ladap', (g, o) => { for (const [a, c] of [[-0.7, '#5f8a4a'], [0.5, '#7fa05a'], [0, '#4f7a42']]) { g.save(); g.rotate(a); kh(g, curve([[-34, 0, 1], [-10, -15], [20, -11], [36, 0, 1], [20, 11], [-10, 14]]), c, (g) => { net(g, [[-30, 0], [32, 0]], 2, '#2f5030'); for (const x of [-14, 2, 16]) { net(g, [[x, 0], [x + 8, -8]], 1.4, '#2f5030'); net(g, [[x, 0], [x + 8, 8]], 1.4, '#2f5030'); } }, 2.4); g.restore(); } });

// ===== Tap 4 "Toi la Vi Tieu Bao" (Loc Dinh Ky): bo NHA THANH 1668-1689 + Nga La Tu =====
// Can cu: toc duoi sam va lenh "the phat dich phuc" nha Thanh; mu trieu (trieu quan) co chop va tua do, mua he hinh non, mua dong vanh lot long;
//   ao bo tu quan lai, hoang ma quai (ao khoac mau vang vua ban); kieu nha Giang Nam (Duong Chau) va Tu Cam Thanh do nha Minh xay, nha Thanh dung lai;
//   trang phuc quy toc Nga the ky 17: kaftan dai, mu long. Chi tiet mau sac, bo cuc phong canh: phong doan, dung cho truyen.
import { chuHan as _chuHan } from './do.js';
import { BIEUCAM as _BC } from './bieucam.js';
import { mauToc as _mauToc } from './toc.js';
import { hop as _hop, mai as _mai2, bacThem as _bt } from './nha.js';
import { cot as _cot, tuongGach as _tg2, vachGo as _vg, sanGach as _sgach, sanGo as _sgo2, sanDaLat as _sdl2, xa as _xa, reu as _reu, traiSan as _ts } from './chatlieu.js';
import { songCua as _songCua, banVuong as _banVuong } from './canh-vohiep.js';
import { DEM as DEM4, NGAY as NGAY4 } from './dung.js';

const TH_LAM = '#2f4a6a', TH_DO = '#a5322a', TH_VANG = '#d9a63a', TH_GO = '#6b4a38', THEP2 = '#cfd8dc';

// ---------- 1. TOC: duoi sam nha Thanh (tran cao, toc sau tet thanh bim dai) ----------
// Nguon: lenh cat toc cua nha Thanh (the phat dich phuc) 1645 — dan ong cao nua truoc dau, phan sau tet mot bim.
// Phong doan: do day bim, cach rue toc truoc tai.
const _bim = (g, v, x0, y0, L, huong = 1) => { const c = _mauToc(v), s = sang(c, 0.3);
  for (let i = 0; i < 9; i++) { const k = i / 8, x = x0 + huong * k * 10, y = y0 + k * L;
    kh(g, ell(x + (i % 2 ? 3.4 : -3.4), y, 10.5 - i * 0.55, 8 - i * 0.3), c, (g) => net(g, [[x - 7, y - 2], [x + 6, y + 2]], 1.3, s, 0.6), 3); }
  const xe = x0 + huong * L * 0.1, ye = y0 + L;
  kh(g, curve([[xe - 6, ye + 2], [xe, ye - 3], [xe + 6, ye + 2], [xe + 8, ye + 17, 1], [xe, ye + 12], [xe - 8, ye + 17, 1]]), v.noTet || '#3a2a24', null, 2.6); };
// mang toc om nua sau dau (phia truoc da cao)
const _napSau = (g, v, gn) => { const c = _mauToc(v);
  if (gn === 'tr') kh(g, curve([[-50, -14, 1], [-48, -40], [-26, -52], [0, -54], [26, -52], [48, -40], [50, -14, 1], [44, 12], [26, 22], [-26, 22], [-44, 12]]), toi(c, 0.22), null, 4.4);
  else if (gn === 'ng') kh(g, curve([[6, -48, 1], [-20, -56], [-44, -42], [-54, -8], [-48, 18], [-28, 28], [-6, 20], [-2, -10]]), c, (g) => { for (let i = 0; i < 6; i++) net(g, [[-4 - i * 5, -40], [-26 - i * 4, -4], [-30 - i * 3, 22]], 1.3, sang(c, 0.3), 0.5); }, 4);
  else { // nhin truoc: nua truoc dau da cao, chi con vanh toc om sau tai va gay
    for (const s2 of [-1, 1]) kh(g, curve([[s2 * 30, -46], [s2 * 42, -36], [s2 * 45, -14, 1], [s2 * 38, -2], [s2 * 29, -6], [s2 * 28, -30]]), toi(c, 0.1), null, 3.4);
    kh(g, curve([[-26, 14], [0, 22], [26, 14], [24, 30], [-24, 30]]), toi(c, 0.16), null, 3.6); } };
themToc('sau', 'duoisam', (g, v, gn, y = 0, L = 1) => { const D = 108 + (v.bimDai || 0);
  _napSau(g, v, gn);
  if (gn === 'tr') { const x = -y * 46 - 40; _bim(g, v, x, 18, D * 0.52, Math.sign(x) || -1); }
  else if (gn === 'ng') _bim(g, v, -66, 12, D * 0.34, -1);
  // nhin truoc: duoi sam khuat hoan toan sau lung
  });
// dau cao troc (nha su Thieu Lam, lat ma): chi con bong dau, khong co toc
themToc('sau', 'troc', (g, v, gn) => { if (gn !== 'lg') return; const d = layDaNguoi(v);
  kh(g, curve([[-49, -16, 1], [-46, -42], [-24, -58], [0, -62], [24, -58], [46, -42], [49, -16, 1], [42, 16], [0, 26], [-42, 16]]), d, (g) => { g.fillStyle = '#ffffff33'; g.fill(ell(-16, -36, 15, 11, 0.4)); }, 4.2); });
const layDaNguoi = (v) => (typeof v.da === 'string' ? v.da : ['#f6ddc0', '#e9c79e', '#d7a877'][v.da | 0] || '#e9c79e');

// ---------- 2. MU nha Thanh + Nga ----------
// mu trieu mua he: hinh non, bo vien, chom tua do rua xuong, chop ngoc tren dinh, long cong ru sau
themMu('trieuthanh', { truoc(g, v, gn) { const w = gn === 'tr' ? 64 : 58, c = v.muC || '#c9a862';
  kh(g, curve([[-w, -40, 1], [-w * 0.52, -78], [0, -96, 1], [w * 0.52, -78], [w, -40, 1], [w * 0.66, -34], [0, -42, 1], [-w * 0.66, -34]]), c, (g) => { for (let i = 0; i < 13; i++) net(g, [[-w + i * w / 6.5, -38], [-w * 0.62 + i * w * 0.1, -84]], 2, toi(c, 0.35), 0.7); }, 4);
  g.save(); g.globalAlpha = 0.95; for (let i = 0; i < 19; i++) { const u = (i / 18 - 0.5) * 2, x = u * w * 0.88, yq = -42 - (1 - Math.abs(u)) * 30; net(g, [[u * 7, -94], [x * 0.55, (yq - 94) / 2], [x, yq]], 3, i % 2 ? '#c23a2c' : '#8f2a22'); } g.restore();
  kh(g, ell(0, -102, 9, 11), '#e24a3a', null, 2.6); net(g, [[0, -96], [0, -112]], 4, TH_VANG);
  if (v.longCong && (gn === 'tr' || gn === 'ng')) { net(g, [[4, -88], [30, -74], [52, -44], [58, -12]], 4.4, '#2f6a5a'); kh(g, ell(59, -6, 7, 10, 0.25), '#2f8a6a', (g) => kh(g, ell(59, -6, 3.4, 4.6), '#d9c44a', null, 1.4), 2.4); } }, cheToc: 0 });
// mu mua dong / thuong phuc: chop tron, vanh lot long thu lat len, num do tren dinh
themMu('dongthanh', { truoc(g, v, gn) { const c = v.muC || '#3a2b24';
  kh(g, curve([[-46, -60, 1], [-44, -90], [0, -102, 1], [44, -90], [46, -60, 1], [0, -52, 1]]), c, (g) => { for (let i = -4; i <= 4; i++) net(g, [[i * 9, -56], [i * 11, -96]], 2, toi(c, 0.3), 0.6); }, 3.8);
  kh(g, curve([[-56, -46, 1], [-58, -68], [-30, -74], [0, -72, 1], [30, -74], [58, -68], [56, -46, 1], [0, -38, 1]]), v.vanhC || '#6a4a30', (g) => { const r = rng(5); for (let i = 0; i < 80; i++) { const x = -56 + r() * 112, yq = -72 + r() * 30; net(g, [[x, yq], [x + 3, yq + 7]], 2, r() < 0.5 ? '#8a6a46' : '#4a3422', 0.7); } }, 3.6);
  kh(g, ell(0, -106, 8, 8), '#c23a2c', null, 2.4); } , cheToc: 0 });
// mu thi ve / linh bat ky: chop sat nhon co ngon, vanh sat, day cam
themMu('muthive', { truoc(g, v, gn) { const c = v.muC || '#6f7680';
  kh(g, curve([[-50, -48, 1], [-46, -76], [0, -96, 1], [46, -76], [50, -48, 1], [0, -40, 1]]), c, (g) => { for (let i = -3; i <= 3; i++) net(g, [[i * 13, -46], [i * 15, -88]], 2.2, toi(c, 0.3), 0.7); g.fillStyle = '#ffffff44'; g.fill(ell(-18, -70, 10, 20, 0.3)); }, 3.8);
  net(g, [[0, -96], [0, -124]], 5, THEP2); kh(g, ell(0, -128, 6, 7), '#c23a2c', null, 2.2);
  for (let i = 0; i < 5; i++) net(g, [[0, -122], [(i - 2) * 11, -104]], 3, '#c23a2c', 0.9);
  kh(g, R(-54, -46, 108, 13, 3), toi(c, 0.25), null, 3); net(g, [[-44, -34], [-40, 6]], 3.4, '#4a3a2c'); net(g, [[44, -34], [40, 6]], 3.4, '#4a3a2c'); }, cheToc: 0 });
// mu thai giam: mu vai tron mem, co dai nho sau gay
themMu('muthaigiam', { truoc(g, v) { const c = v.muC || '#2b3340';
  kh(g, curve([[-44, -52, 1], [-42, -84], [0, -96, 1], [42, -84], [44, -52, 1], [0, -46, 1]]), c, (g) => { net(g, [[-36, -62], [36, -62]], 3, toi(c, 0.3), 0.8); }, 3.8);
  kh(g, R(-48, -54, 96, 12, 3), toi(c, 0.2), null, 3); kh(g, ell(0, -100, 7, 6), '#8a7a4a', null, 2.2); }, cheToc: 0 });
// mu long Nga (shapka): chop nhung do, vanh long day
themMu('munga', { truoc(g, v) { const c = v.muC || '#7a2a34';
  kh(g, curve([[-42, -64, 1], [-40, -96], [0, -108, 1], [40, -96], [42, -64, 1], [0, -58, 1]]), c, (g) => { g.fillStyle = '#ffffff22'; g.fill(ell(-14, -86, 11, 18, 0.3)); }, 3.8);
  kh(g, curve([[-56, -40, 1], [-60, -72], [0, -82, 1], [60, -72], [56, -40, 1], [0, -32, 1]]), '#6a5a48', (g) => { const r = rng(7); for (let i = 0; i < 110; i++) { const x = -58 + r() * 116, yq = -80 + r() * 46; net(g, [[x, yq], [x + 2 + r() * 4, yq + 8]], 2.2, r() < 0.5 ? '#8a7a62' : '#4a3f32', 0.8); } }, 3.6); }, cheToc: 1 });
// mu lat ma Tay Tang: mu vang hinh mao ga
themMu('mulatma', { truoc(g, v) { const c = v.muC || '#d9a63a';
  kh(g, curve([[-40, -46, 1], [-34, -92], [0, -112, 1], [34, -92], [40, -46, 1], [0, -40, 1]]), c, (g) => { for (let i = -5; i <= 5; i++) net(g, [[i * 7, -44], [i * 10, -100]], 4, toi(c, 0.28), 0.8); }, 3.8);
  kh(g, curve([[-44, -42, 1], [0, -36, 1], [44, -42, 1], [40, -26, 1], [-40, -26, 1]]), toi(c, 0.18), null, 3); }, cheToc: 1 });

// ---------- 3. VAT moi ----------
// bao y: ao giap det kim tuyen, mem, anh vay ca. Goc (0,0) = gau ao
const _veBaoY = (g, k = 1) => { const c = '#b89a52'; g.save(); g.scale(k, k);
  kh(g, curve([[-86, 0, 1], [-96, -60], [-74, -110], [-34, -128], [0, -124, 1], [34, -128], [74, -110], [96, -60], [86, 0, 1], [0, 14, 1]]), c, (g) => {
    for (let j = 0; j < 9; j++) for (let i = -6; i <= 6; i++) { const x = i * 15 + (j % 2 ? 7 : 0), yq = -124 + j * 15; kh(g, ell(x, yq, 7.5, 6), j % 2 ? sang(c, 0.18) : toi(c, 0.1), null, 1.4); }
    g.fillStyle = lg(g, -96, 0, 96, 0, [0, '#ffffff55'], [0.45, '#ffffff00'], [1, '#2a202855']); g.fillRect(-100, -130, 200, 146); }, 4.2);
  net(g, [[0, -124], [0, 10]], 3.4, toi(c, 0.4));
  for (const s of [-1, 1]) net(g, [[s * 58, -112], [s * 86, -96], [s * 92, -70]], 5, toi(c, 0.3)); g.restore(); };
themVat('baoy', (g) => _veBaoY(g, 1));
// chuy thu: dao gam ngan, luoi thep hinh la, ho thu nho, chuoi quan day
themVatGan('chuythu', 'Chủy thủ (dao găm ngắn)', 'kimloai', (g, o = {}) => { const cu = o.tt && o.tt !== 'moi', thep = cu ? '#8d939b' : '#c3cad3';
  kh(g, curve([[0, -300, 1], [44, -150], [40, 10], [0, 44, 1], [-40, 10], [-44, -150]]), thep, (g) => {
    net(g, [[0, -286], [0, 30]], 3, toi(thep, 0.34), 0.85);
    kh(g, curve([[0, -292, 1], [26, -150], [24, 6], [0, 30, 1]]), sang(thep, 0.5), null, 0);
    if (cu) { const r = rng(5); for (let i = 0; i < 9; i++) net(g, [[-30 + r() * 60, -250 + r() * 240], [-24 + r() * 60, -236 + r() * 240]], 2, '#6d6358', 0.5); } }, 4);
  kh(g, R(-74, 44, 148, 30, 6), cu ? '#6b5a46' : '#8a7152', null, 4);
  kh(g, R(-34, 74, 68, 170, 8), '#2f2a28', (g) => { for (let i = 0; i < 7; i++) net(g, [[-32, 86 + i * 23], [32, 96 + i * 23]], 4.2, '#4a423c', 0.9); }, 4);
  kh(g, ell(0, 254, 26, 16), cu ? '#8a7152' : '#b2904f', null, 4); });
themVatGan('baoy', 'Bảo y dệt kim tuyến', 'vai', (g) => { g.save(); g.translate(0, 130); _veBaoY(g, 2.1); g.restore(); });
// cuon kinh Tu Thap Nhi Chuong: sach chi khau bia vang, co the mo ra thay lop da lot
themVatGan('kinhchuong', 'Cuốn Tứ Thập Nhị Chương Kinh', 'giay', (g, o = {}) => { const c = o.mau || '#d9c44a', cu = o.tt && o.tt !== 'moi';
  kh(g, R(-150, -210, 300, 420, 6), c, (g) => { kh(g, R(-120, -180, 240, 360, 3), toi(c, 0.16), null, 3);
    kh(g, R(-74, -168, 148, 120, 3), '#f4ecd8', (g) => _chuHan(g, '經', 0, -108, '#3a2a22', 86), 3);
    _chuHan(g, '四十二章', 0, 30, toi(c, 0.5), 62);
    if (cu) { const r = rng(9); for (let i = 0; i < 26; i++) { const x = -140 + r() * 280, yq = -200 + r() * 400; g.globalAlpha = 0.25; g.fillStyle = '#6a5a3a'; g.fill(ell(x, yq, 8 + r() * 18, 5 + r() * 10)); } g.globalAlpha = 1; } }, 5);
  for (let i = 0; i < 5; i++) kh(g, ell(-128, -150 + i * 76, 5, 5), '#7a6a3a', null, 2);
  if (o.boc) { kh(g, curve([[150, -204, 1], [206, -170], [214, 170], [150, 204, 1]]), '#c9a07a', (g) => { for (let i = 0; i < 7; i++) net(g, [[158, -170 + i * 56], [206, -160 + i * 56]], 2.4, '#a87a56', 0.7); }, 4); } });
// xuc xac trong bat su: o.n = so nut hien
themVatGan('xucxac', 'Xúc xắc trong bát sứ', 'gom', (g, o = {}) => {
  kh(g, curve([[-210, -40, 1], [-196, 70], [-120, 136], [0, 150, 1], [120, 136], [196, 70], [210, -40, 1], [0, -70, 1]]), '#f1ece0', (g) => { g.strokeStyle = '#4a6a8a'; g.lineWidth = 5; g.stroke(ell(0, -36, 186, 46)); g.fillStyle = '#00000018'; g.fill(ell(0, -30, 176, 42)); }, 5);
  const N = o.n || 3;
  for (let k = 0; k < (o.so || 2); k++) { const X = (k - 0.5) * 110, Y = -10 + k * 14; g.save(); g.translate(X, Y); g.rotate(k ? 0.2 : -0.14);
    kh(g, R(-42, -42, 84, 84, 10), '#f9f4e6', (g) => { const P = { 1: [[0, 0]], 2: [[-16, -16], [16, 16]], 3: [[-18, -18], [0, 0], [18, 18]], 4: [[-17, -17], [17, -17], [-17, 17], [17, 17]], 5: [[-18, -18], [18, -18], [0, 0], [-18, 18], [18, 18]], 6: [[-18, -20], [18, -20], [-18, 0], [18, 0], [-18, 20], [18, 20]] }[k ? N : (o.n2 || 6)] || [[0, 0]];
      for (const [a, b] of P) kh(g, ell(a, b, 8.5), a === 0 && b === 0 ? '#c23a2c' : '#2b1a15', null, 1.6); }, 4.4); g.restore(); } });
// ban do kho bau ghep tu tam da lot trong tam cuon kinh
themVatGan('bandoda', 'Bản đồ ghép từ da lót', 'giay', (g, o = {}) => { const r = rng(4);
  kh(g, R(-250, -180, 500, 360, 4), '#e6d6b0', (g) => {
    for (let i = 1; i < 4; i++) net(g, [[-250 + i * 125, -180], [-250 + i * 125, 180]], 3.4, '#b09a6a', 0.9);
    net(g, [[-250, -60], [250, -60]], 3.4, '#b09a6a', 0.9); net(g, [[-250, 60], [250, 60]], 3.4, '#b09a6a', 0.9);
    for (let i = 0; i < 9; i++) { const P = []; for (let j = 0; j < 7; j++) P.push([-230 + j * 76 + (r() - 0.5) * 30, -160 + i * 40 + (r() - 0.5) * 22]); net(g, P, 2.4, '#8a7a52', 0.7); }
    for (let i = 0; i < 24; i++) { const x = -230 + r() * 460, yq = -160 + r() * 320; net(g, [[x - 14, yq + 10], [x, yq - 14], [x + 14, yq + 10]], 2.6, '#6a5a3a', 0.8); }
    net(g, [[-180, 120], [-60, 40], [40, 70], [150, -40], [196, -120]], 4.4, '#a5322a', 0.95);
    kh(g, ell(196, -120, 15, 15), '#a5322a', (g) => net(g, [[186, -130], [206, -110]], 3.4, '#f4ecd8'), 2.6);
    _chuHan(g, '鹿鼎山', 150, -156, '#7a2a24', 34);
    g.fillStyle = '#8a6a3a22'; g.fillRect(-250, -180, 500, 360); }, 5); });

// ---------- 4. VAI nha Thanh + Nga ----------
// Nguon: ao bo tu (bo phuc) quan lai nha Thanh, ao ma quai ngan phu ngoai, hoang ma quai la ao mau vang vua ban;
//   long bao vua Thanh mau vang minh hoang theu rong; ao thai giam mau lam tham; linh bat ky ao giap dinh tan.
//   Mau vai cu the, hoa van, kieu giay: phong doan.
const N4 = 'nuockhac';
const that4 = (mau, rong = 8, dai = 70) => ({ mau, rong, dai });
const GIAY4 = { k: 'giay', mau: '#2b2532' }, UNG4 = { k: 'ung', mau: '#2b2532' }, QT4 = { k: 'quan', mau: '#e6dfcc' };
const TOCT = { sau: 'duoisam', truoc: 'khong' };

// Vua Thanh thieu nien (Khang Hy): long bao vang, thuong phuc lam
themVai('vuathanh', { kmieng: 'mong', mui: 'cao', nhom: N4, nhan: 'Vua nhà Thanh', nuoc: 'Trung Quốc, nhà Thanh', tuoi: 15, da: 0, mat: 'xoan', kmat: 'dai', kmay: 'thang', toc: TOCT, tuthe: 'dung', bo: {
  thuong: { ao: { k: 'vien', tay: 'thung', mau: '#e0b23a', ve: '#b8872a', lot: '#f6efe0', dai: 146, thung: 42, van: 'may', vanC: '#f0d98a' }, that: that4('#8a6a2a', 9), duoi: QT4, chan: UNG4, dau: { mu: 'trieuthanh', muC: '#c9a862' } },
  dan: { ao: { k: 'giao', tay: 'thuong', mau: '#4a6a8a', ve: '#33516b', lot: '#f1ece0', dai: 120 }, that: that4('#2b3340', 7), duoi: { k: 'quan', mau: '#dfe4ea' }, chan: GIAY4, dau: { mu: 'khong' } },
  long: { ao: { k: 'vien', tay: 'thung', mau: '#d9a63a', ve: '#a5322a', lot: '#f6efe0', dai: 152, thung: 46, van: 'may', vanC: '#f6e8c0' }, that: that4('#7a2a24', 10), duoi: QT4, chan: UNG4, dau: { mu: 'dongthanh', muC: '#2b2532', vanhC: '#7a5a38' } } } });
// Thai giam trong cung: ao lam tham, mu vai tron
themVai('thaigiamthanh', { kmieng: 'mong', mui: 'be', nhom: N4, nhan: 'Thái giám nhà Thanh', nuoc: 'Trung Quốc, nhà Thanh', tuoi: 15, da: 0, mat: 'xoan', kmat: 'motmi', kmay: 'thang', toc: TOCT, tuthe: 'chapbung', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#2f4a6a', ve: '#20344c', lot: '#eae4d4', dai: 126 }, that: that4('#2b2532', 7), duoi: { k: 'quan', mau: '#cfd4dc' }, chan: GIAY4, dau: { mu: 'muthaigiam', muC: '#2b3340' } },
  cap: { ao: { k: 'vien', tay: 'thung', mau: '#3a5a7a', ve: '#c9a862', lot: '#f1ece0', dai: 132, thung: 36, van: 'may', vanC: '#7fa0c0' }, that: that4('#6a4a2c', 8), duoi: QT4, chan: UNG4, dau: { mu: 'muthaigiam', muC: '#20344c' } },
  lao: { ao: { k: 'giao', tay: 'thuong', mau: '#4a4a52', ve: '#33333a', lot: '#e6dfcc', dai: 130 }, that: that4('#3a3340', 7), duoi: { k: 'quan', mau: '#bfc4cc' }, chan: GIAY4, dau: { mu: 'muthaigiam', muC: '#33333a' } } } });
// Quan nha Thanh: ao bo tu, mu trieu co long cong; hoang ma quai; mang bao tuoc cong
themVai('quanthanh', { kmieng: 'rong', mui: 'khoam', nhom: N4, nhan: 'Quan nhà Thanh', nuoc: 'Trung Quốc, nhà Thanh', tuoi: 42, da: 1, mat: 'vuong', kmat: 'to', kmay: 'ram', rau: 'ria', toc: TOCT, tuthe: 'chapsau', bo: {
  thuong: { ao: { k: 'vien', tay: 'thung', mau: '#2b3340', ve: '#c9a862', lot: '#efe6d2', dai: 140, thung: 40 }, that: that4('#6a4a2c', 9), duoi: QT4, chan: UNG4, dau: { mu: 'trieuthanh', muC: '#b89a62' } },
  vang: { ao: { k: 'vien', tay: 'thung', mau: '#e0c24a', ve: '#a5322a', lot: '#f6efe0', dai: 128, thung: 36, van: 'may', vanC: '#f6e8c0' }, that: that4('#7a2a24', 9), duoi: QT4, chan: UNG4, dau: { mu: 'trieuthanh', muC: '#c9a862', longCong: 1 } },
  cong: { ao: { k: 'vien', tay: 'thung', mau: '#6b3a58', ve: '#d9a63a', lot: '#f6efe0', dai: 150, thung: 46, van: 'may', vanC: '#a87aa0' }, that: that4('#2b2532', 10), duoi: QT4, chan: UNG4, dau: { mu: 'dongthanh', muC: '#2b2532', vanhC: '#6a4a30' } } } });
// Thi ve bat ky: giap vai dinh tan, mu chop
themVai('thivethanh', { kmieng: 'mong', mui: 'tet', nhom: N4, nhan: 'Thị vệ Bát Kỳ', nuoc: 'Trung Quốc, nhà Thanh', tuoi: 30, da: 1, mat: 'banh', kmat: 'to', kmay: 'cum', toc: TOCT, tuthe: 'chapsau', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#6f7680', ve: '#4a5058', lot: '#e6dfcc', dai: 118 }, that: that4('#4a3a2c', 9), duoi: { k: 'quan', mau: '#8a8f98' }, chan: UNG4, dau: { mu: 'muthive', muC: '#6f7680' } },
  giap: { ao: { k: 'giao', tay: 'thuong', mau: '#7a3a2c', ve: '#c9a862', lot: '#e6dfcc', dai: 122 }, that: that4('#3a2a22', 10), duoi: { k: 'quan', mau: '#6a5f52' }, chan: UNG4, dau: { mu: 'muthive', muC: '#8a8f98' }, phu: [{ k: 'giapla', mau: '#8a8f98' }] } } });
// Ky nu Giang Nam: ao lua dao, tram hoa
themVai('kynu', { kmieng: 'mong', mui: 'nhon', nhom: N4, nhan: 'Kỹ nữ Giang Nam', nuoc: 'Trung Quốc, Dương Châu', nu: 1, tuoi: 26, da: '#f9dfc6', mat: 'xoan', kmat: 'dai', kmay: 'laLieu', moi: '#c0392f', tram: 'vang', toc: { sau: 'buidinh', truoc: 'regiua' }, tuthe: 'dung', bo: {
  thuong: { ao: { k: 'giao', tay: 'thung', mau: '#e4a0b0', ve: '#c47a90', lot: '#f6efe0', dai: 96, thung: 38, van: 'hoa', vanC: '#f6d8e0' }, that: that4('#c47a90', 6, 62), duoi: { k: 'vay', mau: '#f1e4e8', dai: 6, xep: 11, no: 1.1, gau: '#c47a90' }, chan: { k: 'giay', mau: '#c47a90' }, dau: { mu: 'khong', tram: 'vang' } },
  mo: { ao: { k: 'giao', tay: 'thung', mau: '#9a6a9a', ve: '#7a4a7a', lot: '#f6efe0', dai: 94, thung: 36 }, that: that4('#7a4a7a', 6, 60), duoi: { k: 'vay', mau: '#e9dce6', dai: 6, xep: 10, no: 1.06 }, chan: { k: 'giay', mau: '#7a4a7a' }, dau: { mu: 'khong', tram: 'ngoc' } } } });
// Lat ma Tay Tang
themVai('latma', { kmieng: 'rong', mui: 'be', nhom: N4, nhan: 'Lạt ma Tây Tạng', nuoc: 'Tây Tạng', tuoi: 44, da: 2, mat: 'gocao', kmat: 'sup', kmay: 'ram', toc: { sau: 'troc', truoc: 'khong' }, tuthe: 'chapbung', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#8a2f24', ve: '#6a211a', lot: '#d9a63a', dai: 136 }, that: that4('#d9a63a', 8), duoi: { k: 'quan', mau: '#8a2f24' }, chan: UNG4, dau: { mu: 'mulatma', muC: '#d9a63a' } },
  tran: { ao: { k: 'giao', tay: 'thuong', mau: '#a5322a', ve: '#7a2a24', lot: '#e0b23a', dai: 134 }, that: that4('#c9a862', 8), duoi: { k: 'quan', mau: '#8a2f24' }, chan: GIAY4, dau: { mu: 'khong' } } } });
// Quy toc Nga the ky 17: kaftan dai theu, mu long, rau ram
themVai('quynga', { kmieng: 'day', mui: 'khoam', nhom: N4, nhan: 'Quý tộc Nga', nuoc: 'Nga La Tư', tuoi: 46, da: '#f6ddc0', mat: 'vuong', kmat: 'to', kmay: 'ram', rau: 'bachom', tocC: '#6a4a32', toc: { sau: 'gon', truoc: 'chainguoc' }, tuthe: 'chapsau', bo: {
  thuong: { ao: { k: 'vien', tay: 'thung', mau: '#6a2a3a', ve: '#d9a63a', lot: '#efe6d2', dai: 150, thung: 40 }, that: that4('#c9a862', 9), duoi: QT4, chan: UNG4, dau: { mu: 'munga', muC: '#7a2a34' } },
  le: { ao: { k: 'vien', tay: 'thung', mau: '#2f4a6a', ve: '#d9a63a', lot: '#f6efe0', dai: 152, thung: 44, van: 'may', vanC: '#6f8aa8' }, that: that4('#d9a63a', 10), duoi: QT4, chan: UNG4, dau: { mu: 'munga', muC: '#2b3340' } } } });
// Nu quy toc Nga (cong chua nhiep chinh)
themVai('nunga', { kmieng: 'mong', mui: 'cao', nhom: N4, nhan: 'Nữ quý tộc Nga', nuoc: 'Nga La Tư', nu: 1, tuoi: 29, da: '#f9e4ce', mat: 'xoan', kmat: 'loi', kmay: 'caocong', moi: '#c0392f', tocC: '#8a5a32', toc: { sau: 'tet', truoc: 'regiua' }, tuthe: 'dung', bo: {
  thuong: { ao: { k: 'vien', tay: 'thung', mau: '#7a2a4a', ve: '#d9a63a', lot: '#f6efe0', dai: 150, thung: 46 }, that: that4('#d9a63a', 8, 66), duoi: { k: 'vay', mau: '#e9dce6', dai: 6, xep: 12, no: 1.16 }, chan: { k: 'giay', mau: '#6a2a3a' }, dau: { mu: 'munga', muC: '#7a2a4a' } } } });
// Linh Nga (streltsy): ao do dai, mu vanh long, cam riu
themVai('linhnga', { kmieng: 'mong', mui: 'be', nhom: N4, nhan: 'Lính Nga', nuoc: 'Nga La Tư', tuoi: 32, da: '#f6ddc0', mat: 'banh', kmat: 'to', kmay: 'thang', rau: 'ria', tocC: '#7a5a3a', toc: { sau: 'gon', truoc: 'chainguoc' }, tuthe: 'camgiao', bo: {
  thuong: { ao: { k: 'vien', tay: 'thuong', mau: '#a5322a', ve: '#d9c44a', lot: '#efe6d2', dai: 132 }, that: that4('#2b2532', 8), duoi: { k: 'quan', mau: '#3a5a7a' }, chan: UNG4, dau: { mu: 'munga', muC: '#2f4a3a' } } } });

// ---------- 5. BOI CANH moi ----------
// Nguon: kien truc Giang Nam (go nau do, song cua chu van, den long giay, lan can gac lung);
//   phong doc sach trong cung (ke sach, binh phong, lu huong, sap go); mat that hoi kin (huong an, bai vi, gia binh khi, duoc tuong);
//   dien Kremlin the ky 17 (vom tron, cot son, lo suoi gach men, tranh thanh vien vang). Bo cuc cu the: dung cho truyen.
const _dem4 = (den) => den.map((a) => ({ khi: ['dem'], ...a }));
const _vachGach = (ve, c = '#8d8275') => (g, w, h) => { _tg2(g, w, h, c, { b: 92 }); _reu(g, rng(29), w, h * 0.5, -10, '#5f7a45'); g.globalAlpha = 1; ve?.(g, w, h); };
const _vachTQ = (ve, c = '#6b4a38') => (g, w, h) => { _vg(g, w, h, c, { b: 46 }); _go(g, -w / 2, -h, w, 26, toi(c, 0.26), 3, 3.4); _go(g, -w / 2, -h * 0.56, w, 14, toi(c, 0.22), 4, 3); _go(g, -w / 2, -42, w, 42, toi(c, 0.3), 5, 3.4); ve?.(g, w, h); };

// ===== LE XUAN VIEN: sanh ky vien Duong Chau, den long do, gac lung =====
themCanh('kyvien', { nhan: 'Sảnh kỹ viện Dương Châu', nhom: 'vohiep', gio: 'dem', hat: 151,
  phong: { w: 1820, d: 1220, h: 600, san: _sgo2('#8a6242', { b: 92 }), tran: _tg('#5a3626', { b: 66, n: 8 }),
    tuong: _g4(
      // sau: cau thang len gac + lan can gac lung + rem lua
      _vachTQ((g, w, h) => {
        kh(g, R(-w / 2 + 40, -h + 60, w - 80, 150, 3), '#4a2a2a', (g) => { for (let i = 0; i < 16; i++) net(g, [[-w / 2 + 70 + i * 52, -h + 66], [-w / 2 + 70 + i * 52, -h + 196]], 7, '#8a5a3a'); }, 3.6);
        _go(g, -w / 2 + 30, -h + 44, w - 60, 24, '#7a4a30', 6, 3.4);
        for (let i = 0; i < 10; i++) { const X = 110 + i * 70, Y = -46 - i * 46; kh(g, R(X, Y, 92, 19, 2), '#8a5f3e', null, 3); kh(g, R(X + 66, Y, 22, 48, 1), '#6b4a30', null, 2.6); }
        for (const x of [-520, -300]) { g.save(); g.globalAlpha = 0.82; kh(g, curve([[x - 66, -h + 200, 1], [x - 54, -h + 330], [x - 62, -40, 1], [x + 62, -40, 1], [x + 54, -h + 330], [x + 66, -h + 200, 1]]), '#c96a8a', (g) => { for (let i = -2; i < 3; i++) net(g, [[x + i * 26, -h + 210], [x + i * 30, -50]], 3, '#a84a6a', 0.6); }, 3); g.restore(); }
        kh(g, R(-170, -520, 340, 86, 3), '#7a2a34', (g) => _chuHan(g, '麗春院', 0, -474, '#f0d98a', 58), 4);
      }, '#7a4a38'),
      // phai: song cua nhin ra song + tranh cuon
      _vachTQ((g, w, h) => { for (const x of [-w / 4, w / 4]) _songCua(g, x, -180, 290, 240, { ngoai: (g) => { g.fillStyle = '#1c2a44'; g.fillRect(x - 155, -430, 310, 260); } }); vat(g, 'tranhcuon', 0, -470, { w: 96, h: 220 }); }, '#7a4a38'),
      // truoc: cua lon treo rem hat
      _vachTQ((g, w, h) => { kh(g, R(-220, -340, 440, 340), '#2a1c1a', null, 4); for (const s of [-1, 1]) kh(g, R(s * 110 - 104, -332, 208, 332, 2), '#8a3a34', (g) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) kh(g, ell(s * 110 - 62 + i * 60, -298 + j * 78, 7), '#d0a24a', null, 1.8); }, 3.4); _go(g, -236, -364, 472, 26, '#5a3326', 3, 3.4); }, '#7a4a38'),
      // trai: binh phong lon + gia dan
      _vachTQ((g, w, h) => { kh(g, R(-w / 4 - 170, -400, 340, 400, 3), '#3a2a2a', (g) => { for (let i = 0; i < 3; i++) { kh(g, R(-w / 4 - 160 + i * 112, -392, 100, 384, 2), '#e9dcc4', (g) => { net(g, [[-w / 4 - 150 + i * 112, -120], [-w / 4 - 120 + i * 112, -250], [-w / 4 - 80 + i * 112, -330]], 3.4, '#6a7a5a', 0.8); }, 3); } }, 3.6);
        _songCua(g, w / 4, -200, 230, 210, { n: 4 }); }, '#7a4a38')) },
  vat: (m) => [
    v(-470, 720, (g, q, K) => _banVuong(g, K, { w: 250, h: 96, d: 220, mau: '#7a4a30' }), { ten: 'ban1', bong: 150 }),
    d('chenruou', -540, 668, { y: 96, s: 0.9, bong: 0 }), d('chenruou', -410, 676, { y: 96, s: 0.9, bong: 0 }), d('voruou', -470, 700, { y: 96, s: 0.56, bong: 0 }),
    ...[-1, 1].map((s) => d('ghedau', -470 + s * 205, 720, { s: 0.95, bong: 44 })), d('ghedau', -470, 530, { s: 0.95, bong: 44 }),
    v(360, 900, (g, q, K) => _banVuong(g, K, { w: 240, h: 96, d: 210, mau: '#6f4228' }), { ten: 'ban2', bong: 150 }),
    d('khaytra', 360, 856, { y: 96, s: 0.85, bong: 0 }), d('ghedau', 360, 1090, { s: 0.95, bong: 44 }), d('ghedau', 560, 900, { s: 0.95, bong: 44 }),
    d('dantranh', -720, 440, { s: 1, bong: 80 }), d('dannguyet', 700, 470, { s: 0.95, bong: 60 }),
    d('chum', -740, 1040, { s: 1, mau: '#6a4436', bong: 70 }), d('voruou', 740, 1060, { s: 1, bong: 70 }), d('voruou', 800, 960, { s: 0.86, seed: 3, bong: 60 }),
    d('binhgom', -620, 700, { s: 0.9, bong: 50 }), d('quatgiay', 250, 620, { s: 0.9, bong: 30 }),
    d('guongdat', -200, 300, { s: 0.9, bong: 40 }), d('donsu', 620, 700, { s: 1, bong: 60 }),
    dd('longcung', -430, 520, { y: 480, treo: 1, s: 1 }), dd('longcung', 390, 740, { y: 480, treo: 1, s: 1, le: 2 }), dd('longcung', -40, 980, { y: 470, treo: 1, s: 0.9, le: 1 }),
    dd('dendau', -800, 260, { y: 300, s: 0.9, bong: 0 }), d('bienhieu', 0, 1160, { s: 1, chu: '春', y: 320, bong: 0 })],
  den: [{ x: -430, y: 440, z: 520, r: 640, loai: 'long', m: 1 }, { x: 390, y: 440, z: 740, r: 600, loai: 'long', m: 0.92 }, { x: -40, y: 430, z: 980, r: 520, loai: 'long', m: 0.8 }, { x: -800, y: 280, z: 260, r: 380, loai: 'dau', m: 0.6 }],
  nenSang: { sang: '#d4c0a4', trua: '#dcc8aa', chieu: '#c9a07a', dem: '#4a3040' },
  goc: { toan: { x: 0, y: 220, z: -560, f: 1200, hor: 600 }, trung: { x: -140, y: 195, z: -40, f: 1320, hor: 600 }, can: { x: -350, y: 170, z: 250, f: 1430, hor: 570, bo: ['ban2'] },
    gac: { x: 60, y: 330, z: -260, f: 1180, hor: 440 }, ben: { x: 220, y: 190, z: -180, f: 1280, hor: 590, huong: 3 } },
  dung: { giua: [0, 330], ban: [-350, 430], cua: [0, 980], trai: [-430, 470], phai: [420, 1010] } });

// ===== THUONG THU PHONG: phong doc sach cua vua trong Tu Cam Thanh =====
themCanh('thuphong', { nhan: 'Thượng Thư Phòng', nhom: 'cung', gio: 'sang', hat: 153,
  phong: { w: 1700, d: 1150, h: 580, san: _sgach('#9a8a74', { b: 120 }), tran: _tg('#6a3a2a', { b: 70, n: 7 }),
    tuong: _g4(
      // sau: ke sach lon + hoanh phi + sap go
      _vachTQ((g, w, h) => {
        for (const s of [-1, 1]) { const X = s * 420; kh(g, R(X - 230, -h + 80, 460, h - 130, 3), '#4a3026', (g) => { for (let j = 0; j < 5; j++) { _go(g, X - 224, -h + 120 + j * 76, 448, 13, '#7a4a30', j + 2, 2.6); for (let i = 0; i < 7; i++) vat(g, 'sach', X - 196 + i * 62, -h + 120 + j * 76, { s: 0.5 + (i % 3) * 0.05, mau: ['#8a6a4a', '#5f4436', '#7a2a24'][(i + j) % 3] }); } }, 3.6); }
        kh(g, R(-220, -500, 440, 96, 3), '#3a2a22', (g) => _chuHan(g, '勤政', 0, -452, '#d9a63a', 64), 4);
      }, '#7a5038'),
      _vachTQ((g, w, h) => { for (const x of [-w / 4, w / 4]) _songCua(g, x, -200, 300, 250, { ngoai: (g) => { g.fillStyle = '#b8c8a8'; g.fillRect(x - 160, -450, 320, 260); } }); }, '#7a5038'),
      _vachTQ((g, w, h) => { kh(g, R(-240, -350, 480, 350), '#2a1c1a', null, 4); for (const s of [-1, 1]) kh(g, R(s * 120 - 112, -342, 224, 342, 2), '#8a3a2c', (g) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) kh(g, ell(s * 120 - 68 + i * 64, -306 + j * 80, 7), '#d0a24a', null, 1.8); }, 3.4); }, '#7a5038'),
      _vachTQ((g, w, h) => { vat(g, 'tranhcuon', -w / 4, -h + 170, { w: 124, h: 310 }); vat(g, 'tranhcuon', w / 4, -h + 170, { w: 124, h: 310, ve: 'truc' }); _songCua(g, 0, -200, 240, 220, { n: 4 }); }, '#7a5038')) },
  vat: (m) => [
    v(0, 480, (g, q, K) => _hop(g, K, 420, 112, 230, { mau: '#6b3a28', tren: '#8a5238' }), { ten: 'ban', bong: 190 }),
    d('nghienbut', -120, 440, { y: 112, s: 0.9, bong: 0 }), d('chongsach', 110, 440, { y: 112, s: 0.9, bong: 0 }), d('cuonso', 0, 430, { y: 112, s: 0.85, bong: 0 }),
    d('ngai', 0, 250, { s: 1.05, bong: 110 }), d('ghedau', -330, 520, { s: 1, bong: 46 }), d('ghedau', 330, 520, { s: 1, bong: 46 }),
    d('binhphong', -560, 300, { s: 1.1, bong: 120 }), d('luhuong', 560, 330, { s: 1, bong: 70 }),
    d('donsu', -660, 760, { s: 1.05, bong: 70 }), d('donsu', 660, 760, { s: 1.05, bong: 70 }),
    d('chausu', -640, 980, { s: 1, bong: 60 }), d('tuongquan', 640, 980, { s: 0.9, bong: 60 }),
    d('chongsach', -420, 880, { s: 0.95, bong: 50 }), d('trap', 430, 860, { s: 0.95, bong: 50 }),
    d('khaytra', 210, 700, { s: 0.9, bong: 40 }), d('quatgiay', -210, 700, { s: 0.85, bong: 30 }),
    dd('dendau', -720, 330, { y: 320, s: 0.9, bong: 0, khi: DEM4 }), dd('dendau', 720, 330, { y: 320, s: 0.9, bong: 0, khi: DEM4, le: 1 })],
  den: [{ x: -420, y: 330, z: 1080, r: 1150, rong: 300, loai: 'cua', khi: ['sang', 'trua', 'chieu'], tia: [150, 400, 420] },
    { x: 420, y: 330, z: 1080, r: 1150, rong: 300, loai: 'cua', khi: ['sang', 'trua', 'chieu'], tia: [150, 400, 420] },
    ..._dem4([{ x: -720, y: 300, z: 330, r: 420, loai: 'dau', m: 0.8 }, { x: 720, y: 300, z: 330, r: 420, loai: 'dau', m: 0.8 }])],
  nenSang: { sang: '#e2d8c0', trua: '#e8dec6', chieu: '#d6b492', dem: '#3f4a66' },
  goc: { toan: { x: 0, y: 230, z: -600, f: 1220, hor: 600 }, trung: { x: -150, y: 200, z: -60, f: 1330, hor: 600 }, can: { x: 300, y: 175, z: 230, f: 1440, hor: 570 },
    ban: { x: 0, y: 200, z: 20, f: 1360, hor: 580 }, cua: { x: -120, y: 210, z: 420, f: 1260, hor: 590, huong: 2 } },
  dung: { giua: [0, 700], ngai: [0, 250], ban: [0, 700], trai: [-380, 620], phai: [380, 620], cua: [0, 1020] } });

// ===== THANH MOC DUONG: mat that hoi kin, huong an, bai vi, gia binh khi =====
themCanh('huongduong', { nhan: 'Mật thất Thanh Mộc Đường', nhom: 'vohiep', gio: 'dem', hat: 157,
  phong: { w: 1580, d: 1080, h: 540, san: _sdl2('#7a7066', { dz: 78 }), tran: _tg('#4a3226', { b: 60, n: 6 }),
    tuong: _g4(
      // sau: huong an cao, bai vi, chu Han lon, hai la co
      _vachTQ((g, w, h) => {
        kh(g, R(-300, -h + 80, 600, 300, 3), '#2f2422', (g) => { _chuHan(g, '天地會', 0, -h + 200, '#c9a862', 104); }, 4);
        for (let i = 0; i < 7; i++) { const X = -228 + i * 76; kh(g, R(X - 26, -138, 52, 96, 3), '#3a2a22', (g) => _chuHan(g, '位', X, -84, '#d9c44a', 30), 3); }
        _go(g, -330, -156, 660, 22, '#6b3a28', 5, 3.4);
        for (const s of [-1, 1]) { g.save(); g.translate(s * 520, 0); kh(g, curve([[-56, -h + 110, 1], [46, -h + 130], [40, -120, 1], [-50, -140, 1]]), '#7a2a24', (g) => _chuHan(g, s < 0 ? '反清' : '復明', -6, -h * 0.55, '#f0d98a', 60), 3.6); g.restore(); }
      }, '#5f4232'),
      _vachTQ((g, w, h) => { vat(g, 'giakiem', -w / 4, -40, { w: 200, h: 270 }); vat(g, 'giakiem', w / 4, -40, { w: 200, h: 270 }); }, '#5f4232'),
      _vachTQ((g, w, h) => { kh(g, R(-170, -320, 340, 320), '#1c1410', null, 4); for (const s of [-1, 1]) kh(g, R(s * 85 - 80, -312, 160, 312, 2), '#5a3326', null, 3.4); }, '#5f4232'),
      _vachTQ((g, w, h) => { for (let i = 0; i < 4; i++) vat(g, 'giao', -w / 2 + 180 + i * 130, -30, { s: 1.1 }); }, '#5f4232')) },
  vat: (m) => [
    v(0, 420, (g, q, K) => _hop(g, K, 480, 126, 200, { mau: '#5a3326', tren: '#7a4530' }), { ten: 'huongan', bong: 200 }),
    d('luhuong', 0, 390, { y: 126, s: 1.1, bong: 0 }), d('caynen', -170, 380, { y: 126, s: 1, bong: 0 }), d('caynen', 170, 380, { y: 126, s: 1, bong: 0 }),
    d('bathuong', -80, 420, { y: 126, s: 0.8, bong: 0 }), d('chenruou', 80, 420, { y: 126, s: 0.9, bong: 0 }),
    d('ghedau', -420, 700, { s: 1, bong: 46 }), d('ghedau', 420, 700, { s: 1, bong: 46 }), d('ghedau', -240, 880, { s: 1, bong: 46 }), d('ghedau', 240, 880, { s: 1, bong: 46 }),
    v(-430, 980, (g, q, K) => _banVuong(g, K, { w: 230, h: 94, d: 200, mau: '#5f3a28' }), { ten: 'ban1', bong: 140 }),
    d('voruou', -430, 940, { y: 94, s: 0.56, bong: 0 }), d('bantinh', 430, 960, { s: 0.95, bong: 50 }),
    d('giakiem', -640, 540, { s: 1, bong: 80 }), d('mocnhan', 640, 560, { s: 1, bong: 70 }),
    d('chum', -660, 900, { s: 0.95, mau: '#5a4436', bong: 60 }), d('trap', 620, 880, { s: 1, bong: 50 }),
    dd('duoc', -600, 300, { y: 330, s: 1, bong: 0 }), dd('duoc', 600, 300, { y: 330, s: 1, bong: 0, le: 1 }), dd('duoc', 0, 1000, { y: 330, s: 0.95, bong: 0, le: 2 })],
  den: [{ x: -600, y: 330, z: 300, r: 620, loai: 'lua', m: 1 }, { x: 600, y: 330, z: 300, r: 620, loai: 'lua', m: 1 }, { x: 0, y: 330, z: 1000, r: 520, loai: 'lua', m: 0.8 }, { x: 0, y: 150, z: 390, r: 340, loai: 'nen', m: 0.7 }],
  nenSang: { sang: '#9a8f80', trua: '#a09588', chieu: '#8a7262', dem: '#3a2e34' },
  goc: { toan: { x: 0, y: 215, z: -540, f: 1200, hor: 590 }, trung: { x: -130, y: 190, z: -30, f: 1320, hor: 590 }, can: { x: 280, y: 170, z: 240, f: 1430, hor: 560 },
    an: { x: 0, y: 190, z: 40, f: 1340, hor: 580 }, ben: { x: 240, y: 185, z: -150, f: 1280, hor: 585, huong: 3 } },
  dung: { giua: [0, 700], an: [0, 620], trai: [-400, 640], phai: [400, 640], cua: [0, 960] } });

// ===== DAO THAN LONG: dai te tren dao giua bien, cot ran, co den, be da cao =====
themCanh('daothan', { nhan: 'Đài tế trên đảo Thần Long', nhom: 'vohiep', ngoai: 1, gio: 'chieu', hat: 159, xaSan: 4600, gan: 1200, xaMu: 3000, troi: { nui: [120, 70, 46], nhon: 1 },
  san: _sdl2('#8a8276', { dz: 92 }),
  trenSan(q, { p, m }) { const r = rng(12);
    const P = poly(p(-620, 2200), p(620, 2200), p(620, -200), p(-620, -200));
    kh(q, P, '#9a9286', (g) => { for (let z = -200; z < 2200; z += 150) net(g, [p(-620, z), p(620, z)], 3 * Math.min(1.3, p(0, z)[2]), '#746c60', 0.8); for (let x = -620; x <= 620; x += 155) net(g, [p(x, -200), p(x, 2200)], 2.6, '#746c60', 0.7); }, 3.4);
    for (let i = 0; i < 90; i++) { const [x, y, s] = p((r() - 0.5) * 3600, r() * 2200); q.globalAlpha = 0.5; q.fillStyle = r() < 0.5 ? '#5f7a4a' : '#7a8a56'; q.beginPath(); q.ellipse(x, y, (7 + r() * 14) * s, (3 + r() * 5) * s, 0, 0, Math.PI * 2); q.fill(); } q.globalAlpha = 1; },
  vat: (m) => [
    // bien phia sau
    v(0, 4200, (g) => { g.fillStyle = _M.gio === 'dem' ? '#16233c' : '#4f7a94'; g.fillRect(-4600, -1300, 9200, 1320); for (let i = 0; i < 46; i++) { const yq = -1260 + i * 28; net(g, [[-4600, yq], [4600, yq - 6]], 3, i % 2 ? '#6f9ab0' : '#3f6a84', 0.5); } }, { ten: 'bienxa' }),
    v(0, 3400, (g) => { for (let i = 0; i < 26; i++) { const yq = -300 + i * 12; net(g, [[-3200 + (i % 3) * 180, yq], [3200, yq - 4]], 4, i % 2 ? '#8fb6c8' : '#4f7a94', 0.6); } }, { ten: 'bien2' }),
    // be da te cao 3 bac
    v(0, 1500, (g) => { for (let i = 0; i < 8; i++) kh(g, R(-500 - i * 26, -34 - i * 40, 1000 + i * 52, 42, 2), sang('#9a9286', i * 0.016), (g) => { for (let k = 0; k < 10; k++) net(g, [[-490 - i * 26 + k * (100 + i * 5), -30 - i * 40], [-490 - i * 26 + k * (100 + i * 5), -4 - i * 40]], 2.2, '#746c60', 0.6); }, 3); }, { ten: 'beda', bong: 0 }),
    // hai cot ran quan
    ...[-1, 1].map((s) => v(s * 620, 1250, (g) => { _cot(g, 0, 760, 56, '#6a4a38');
      for (let i = 0; i < 9; i++) { const yq = -70 - i * 78, w = 46 + Math.sin(i * 1.1) * 14; kh(g, ell(Math.sin(i * 1.3) * 22, yq, w, 26, Math.sin(i) * 0.3), i % 2 ? '#4f7a4a' : '#3f6a3e', (g) => { for (let k = -2; k < 3; k++) kh(g, ell(Math.sin(i * 1.3) * 22 + k * 16, yq, 7, 6), i % 2 ? '#7fae5e' : '#5f8a4a', null, 1.2); }, 3); }
      kh(g, curve([[-34, -782, 1], [-26, -826], [16, -838], [44, -816, 1], [38, -780], [0, -768, 1]]), '#5f8a4a', (g) => { kh(g, ell(20, -812, 6, 5), '#d9c44a', null, 1.6); net(g, [[40, -800], [62, -790], [48, -782]], 3, '#c23a2c'); }, 3.4); }, { ten: 'cotran', bong: 90 })),
    // co phuon hai ben
    ...[-1, 1].map((s) => vd(s * 980, 1700, (g, t) => vat(g, 'cophuon', 0, 0, { t, h: 560, w: 86, chu: '神', mau: '#7a2a34' }), { ten: 'cophuon', bong: 50 })),
    d('luhuong', 0, 1180, { y: 320, s: 1.5, bong: 0 }), d('bathuong', -240, 1200, { y: 320, s: 1, bong: 0 }), d('bathuong', 240, 1200, { y: 320, s: 1, bong: 0 }),
    d('biada', -1180, 1900, { s: 1.4, chu: '神', bong: 110 }), d('biada', 1180, 1900, { s: 1.4, chu: '龍', bong: 110 }),
    d('dahoc', -1500, 1200, { s: 1.7, bong: 140 }), d('dahoc', 1520, 1300, { s: 1.5, seed: 4, bong: 130 }), d('dahoc', -900, 600, { s: 1.1, seed: 7, bong: 90 }),
    v(-1700, 2600, (g) => { for (let i = 0; i < 3; i++) _cay(g, 'dua', { cao: 760 + i * 90, seed: i + 5 }); }, { ten: 'duaxa', bong: 60 }),
    v(1750, 2500, (g) => { for (let i = 0; i < 3; i++) _cay(g, 'dua', { cao: 720 + i * 80, seed: i + 9 }); }, { ten: 'duaxa2', bong: 60 }),
    d('thuyenbuom', -2100, 3300, { s: 1.4, bong: 0 }), d('chum', 760, 2100, { s: 1, mau: '#6a5440', bong: 60 }),
    cv('chim', -600, 2400, { y: 1100, bay: 1 }), cv('chim', 700, 2200, { y: 1250, bay: 1, le: 2 })],
  den: [{ x: 0, y: 900, z: 3400, r: 1700, loai: 'cua', khi: ['sang', 'trua', 'chieu'], tia: [400, 500, 2600] },
    { x: 0, y: 330, z: 1180, r: 520, loai: 'lua', khi: ['dem', 'chieu'] },
    { x: -200, y: 1100, z: 2200, r: 1500, loai: 'trang', khi: ['dem'], m: 0.8 }],
  nenSang: { sang: '#cfd8dc', trua: '#d8dfe2', chieu: '#e0a878', dem: '#44587e' },
  dienanh: { suong: 0.7, no: 0.3 },
  goc: { toan: { x: 0, y: 230, z: -520, f: 1120, hor: 660 }, trung: { x: -200, y: 200, z: 300, f: 1260, hor: 650 }, can: { x: 280, y: 175, z: 760, f: 1400, hor: 620 },
    thap: { x: 0, y: 80, z: 500, f: 1080, hor: 860 }, dai: { x: 0, y: 420, z: 420, f: 1200, hor: 520 } },
  dung: { giua: [0, 900], dai: [0, 1320], trai: [-520, 1000], phai: [520, 1000], duoi: [0, 2100] } });

// ===== CUNG NGA LA TU: sanh dien vom, cot son, lo suoi gach men =====
themCanh('cungnga', { nhan: 'Sảnh điện Nga La Tư', nhom: 'nuockhac', gio: 'chieu', hat: 163,
  phong: { w: 1760, d: 1180, h: 660, san: _sdl2('#8a7f72', { dz: 86 }), tran: _tg('#4a3a4a', { b: 72, n: 6 }),
    tuong: _g4(
      // sau: ba vom cuon + tranh thanh vien vang + ngai
      (g, w, h) => { _tg2(g, w, h, '#c4b49a', { b: 92 });
        for (const x of [-520, 0, 520]) { kh(g, curve([[x - 160, 0, 1], [x - 160, -h + 300], [x - 112, -h + 400], [x, -h + 430, 1], [x + 112, -h + 400], [x + 160, -h + 300], [x + 160, 0, 1]]), '#6a3a4a', (g) => {
          kh(g, curve([[x - 130, 0, 1], [x - 130, -h + 300], [x - 92, -h + 380], [x, -h + 404, 1], [x + 92, -h + 380], [x + 130, -h + 300], [x + 130, 0, 1]]), '#8a4a5a', (g) => { for (let i = 0; i < 9; i++) net(g, [[x - 128, -i * 44], [x + 128, -i * 44]], 2.4, '#6a3a4a', 0.6); }, 3); }, 4); }
        for (const [x, yq] of [[-800, -420], [800, -420]]) { kh(g, R(x - 90, yq - 130, 180, 260, 4), '#c9a03a', (g) => { kh(g, R(x - 72, yq - 112, 144, 224, 2), '#6a4a3a', (g) => { kh(g, ell(x, yq - 40, 42, 50), '#e9d4b4', null, 2.6); kh(g, ell(x, yq - 40, 56, 60), null, null, 0); net(g, [[x - 40, yq + 20], [x + 40, yq + 20]], 4, '#c9a03a'); }, 3); }, 3.6); }
        _go(g, -w / 2, -h + 60, w, 34, '#8a6a4a', 4, 3.4); },
      // phai: lo suoi gach men + cua so hep
      (g, w, h) => { _tg2(g, w, h, '#c4b49a', { b: 92 });
        kh(g, R(-200, -420, 400, 420, 6), '#e4ded0', (g) => { for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) kh(g, R(-192 + i * 64, -412 + j * 58, 60, 54, 3), (i + j) % 2 ? '#dfe8f0' : '#eef2f6', (g) => { net(g, [[-180 + i * 64, -392 + j * 58], [-150 + i * 64, -370 + j * 58]], 2.4, '#7a9ac0', 0.6); }, 2); kh(g, R(-96, -160, 192, 160, 4), '#2a1c18', (g) => { g.fillStyle = '#ff9a3a66'; g.fillRect(-90, -80, 180, 80); }, 3); }, 4);
        for (const x of [-560, 560]) kh(g, R(x - 56, -520, 112, 300, 40), '#2f3a52', (g) => { g.fillStyle = '#9fb6cc'; g.fillRect(x - 48, -512, 96, 284); net(g, [[x, -512], [x, -228]], 5, '#6a5a44'); }, 4); },
      // truoc: cua doi lon bit sat
      (g, w, h) => { _tg2(g, w, h, '#c4b49a', { b: 92 }); kh(g, R(-240, -420, 480, 420, 8), '#4a3326', (g) => { for (const s of [-1, 1]) kh(g, R(s * 120 - 112, -410, 224, 410, 4), '#6a4a34', (g) => { for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) kh(g, ell(s * 120 - 70 + i * 70, -368 + j * 92, 8), '#9a8a5a', null, 2); }, 3.4); }, 4.2); },
      // trai: ke nen + tranh treo
      (g, w, h) => { _tg2(g, w, h, '#c4b49a', { b: 92 }); for (const x of [-w / 4, w / 4]) kh(g, R(x - 110, -480, 220, 300, 4), '#c9a03a', (g) => kh(g, R(x - 92, -462, 184, 264, 2), '#5a4a3a', (g) => { kh(g, ell(x, -380, 38, 46), '#e9d4b4', null, 2.4); }, 3), 3.6); }) },
  vat: (m) => [
    d('ghetua', 0, 400, { s: 1.9, bong: 130 }), d('tanvai', 0, 260, { s: 1.2, bong: 0 }),
    v(-420, 820, (g, q, K) => _hop(g, K, 320, 110, 200, { mau: '#5a3a2a', tren: '#7a5238' }), { ten: 'ban1', bong: 160 }),
    d('khaytra', -420, 790, { y: 110, s: 0.9, bong: 0 }), d('binhgom', -520, 790, { y: 110, s: 0.7, bong: 0 }),
    d('ghetua', -420, 1030, { s: 1.05, bong: 54 }), d('ghetua', -640, 820, { s: 1.05, bong: 54 }),
    d('ghetua', 460, 860, { s: 1.05, bong: 54 }), d('ghetua', 680, 1000, { s: 1, bong: 54 }),
    d('thamtreo', -760, 420, { s: 1.15, bong: 0 }), d('thamtreo', 760, 420, { s: 1.15, bong: 0 }),
    d('caynen', -240, 620, { s: 1.15, bong: 40 }), d('caynen', 240, 620, { s: 1.15, bong: 40 }),
    d('caynen', -700, 1120, { s: 1.35, bong: 50 }), d('caynen', 700, 1120, { s: 1.35, bong: 50 }),
    d('ruongson', 620, 620, { s: 1, bong: 70 }), d('ghetua', -660, 640, { s: 1, bong: 50 }),
    dd('giachum', -300, 300, { y: 540, treo: 1, s: 1.05 }), dd('giachum', 300, 300, { y: 540, treo: 1, s: 1.05, le: 2 })],
  den: [{ x: -560, y: 380, z: 1000, r: 820, rong: 120, loai: 'cua', tia: [220, 420, 900], khi: ['sang', 'trua', 'chieu'] },
    { x: 560, y: 380, z: 1000, r: 820, rong: 120, loai: 'cua', tia: [220, 420, 900], khi: ['sang', 'trua', 'chieu'] },
    { x: 700, y: 120, z: 700, r: 640, loai: 'lua', m: 0.95 }, { x: -240, y: 240, z: 620, r: 420, loai: 'nen', m: 0.8 }, { x: 240, y: 240, z: 620, r: 420, loai: 'nen', m: 0.8 }],
  nenSang: { sang: '#ded4c0', trua: '#e4dac6', chieu: '#d2a684', dem: '#3d4664' },
  goc: { toan: { x: 0, y: 240, z: -620, f: 1200, hor: 620 }, trung: { x: -170, y: 210, z: -40, f: 1320, hor: 620 }, can: { x: 300, y: 180, z: 280, f: 1430, hor: 590 },
    ngai: { x: 0, y: 230, z: -100, f: 1400, hor: 600 }, ben: { x: 240, y: 200, z: -200, f: 1280, hor: 610, huong: 3 } },
  dung: { giua: [0, 780], ngai: [0, 400], trai: [-420, 740], phai: [420, 740], cua: [0, 1060] } });

// ===== NGU THIEN PHONG: bep cua vua nha Thanh =====
themCanh('nguthien', { nhan: 'Ngự Thiện Phòng', nhom: 'cung', gio: 'sang', hat: 167,
  phong: { w: 1680, d: 1120, h: 520, san: _sgach('#9a8e78', { b: 110 }), tran: _tg('#5a3a2a', { b: 64, n: 7 }),
    tuong: _g4(
      // sau: ba bep lo xay gach + ong khoi + gia chao
      (g, w, h) => { _tg2(g, w, h, '#b8a890', { b: 86 });
        for (const x of [-480, 0, 480]) { kh(g, R(x - 200, -300, 400, 300, 4), '#8a6a52', (g) => { for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) kh(g, R(x - 192 + i * 64, -292 + j * 58, 60, 54, 2), (i + j) % 2 ? '#9a7a60' : '#7f6148', null, 1.8);
          kh(g, ell(x, -300, 96, 26), '#3a2a22', null, 3); kh(g, R(x - 56, -120, 112, 100, 4), '#2a1c18', (g) => { g.fillStyle = '#ff8a3a88'; g.fillRect(x - 50, -60, 100, 40); }, 3); }, 4);
          kh(g, R(x - 30, -h + 60, 60, 220, 3), '#6a5444', null, 3.4); }
        _go(g, -w / 2, -h + 110, w, 22, '#7a5a3a', 4, 3.2);
        for (let i = 0; i < 9; i++) vat(g, 'noi', -w / 2 + 140 + i * 160, -h + 110, { s: 0.52, mau: i % 2 ? '#6a6f76' : '#8a5a3a' }); },
      (g, w, h) => { _tg2(g, w, h, '#b8a890', { b: 86 }); for (const x of [-w / 4, w / 4]) _songCua(g, x, -190, 280, 230, { ngoai: (g) => { g.fillStyle = '#b8c8a8'; g.fillRect(x - 150, -430, 300, 250); } }); },
      (g, w, h) => { _tg2(g, w, h, '#b8a890', { b: 86 }); kh(g, R(-220, -330, 440, 330), '#2a1c1a', null, 4); for (const s of [-1, 1]) kh(g, R(s * 110 - 104, -322, 208, 322, 2), '#7a5238', null, 3.4); },
      (g, w, h) => { _tg2(g, w, h, '#b8a890', { b: 86 });
        for (let j = 0; j < 4; j++) { _go(g, -w / 2 + 60, -h + 140 + j * 92, w - 120, 15, '#7a5a3a', j + 2, 2.8); for (let i = 0; i < 8; i++) vat(g, 'bat', -w / 2 + 110 + i * 150, -h + 140 + j * 92, { s: 0.62, mau: (i + j) % 2 ? '#eef2f6' : '#dfe8f0' }); } }) },
  vat: (m) => [
    v(0, 560, (g, q, K) => _hop(g, K, 560, 104, 280, { mau: '#7a5a3a', tren: '#9a7a52' }), { ten: 'banthai', bong: 220 }),
    d('thot', -160, 520, { y: 104, s: 1, bong: 0 }), d('daocau', 60, 520, { y: 104, s: 0.85, bong: 0 }), d('ro', 220, 540, { y: 104, s: 0.8, bong: 0 }),
    d('chum', -700, 900, { s: 1.1, mau: '#6a4a36', bong: 70 }), d('chum', -620, 1080, { s: 0.95, mau: '#7a5238', bong: 60 }),
    d('thunggo', 700, 900, { s: 1.05, bong: 60 }), d('gausong', 640, 1080, { s: 0.95, bong: 50 }),
    d('baogao', -560, 700, { s: 1.05, bong: 60 }), d('baogao', -440, 760, { s: 0.95, seed: 4, bong: 55 }),
    d('ro', 560, 700, { s: 1, bong: 50 }), d('nia', 460, 760, { s: 0.95, bong: 45 }),
    d('bepkieng', -300, 980, { s: 1.05, bong: 60 }), d('noi', -300, 980, { y: 70, s: 0.9, bong: 0 }),
    d('ghedau', 280, 820, { s: 0.95, bong: 44 }), d('ghedau', -120, 880, { s: 0.95, bong: 44 }),
    dd('khoi', -480, 300, { y: 330, s: 1, bong: 0 }), dd('khoi', 480, 300, { y: 330, s: 1, bong: 0, le: 2 }),
    d('daytoi', 0, 220, { y: 400, s: 1, bong: 0 }), d('muoitreo', -260, 220, { y: 400, s: 1, bong: 0 })],
  den: [{ x: -480, y: 110, z: 300, r: 560, loai: 'lua', m: 1 }, { x: 0, y: 110, z: 300, r: 560, loai: 'lua', m: 1 }, { x: 480, y: 110, z: 300, r: 560, loai: 'lua', m: 1 },
    { x: -420, y: 320, z: 1050, r: 1000, rong: 280, loai: 'cua', khi: ['sang', 'trua', 'chieu'], tia: [140, 380, 400] },
    { x: 420, y: 320, z: 1050, r: 1000, rong: 280, loai: 'cua', khi: ['sang', 'trua', 'chieu'], tia: [140, 380, 400] }],
  nenSang: { sang: '#ded0b4', trua: '#e4d8bc', chieu: '#cfa886', dem: '#3f4258' },
  goc: { toan: { x: 0, y: 220, z: -580, f: 1200, hor: 590 }, trung: { x: -140, y: 195, z: -20, f: 1320, hor: 590 }, can: { x: 280, y: 170, z: 240, f: 1430, hor: 560 },
    bep: { x: 0, y: 190, z: -180, f: 1300, hor: 570 }, cua: { x: -100, y: 200, z: 400, f: 1260, hor: 580, huong: 2 } },
  dung: { giua: [0, 760], bep: [0, 420], trai: [-400, 700], phai: [400, 700], cua: [0, 1000] } });

// Thieu nien nha Thanh lon len qua nhieu tuoi: tu ao thai giam -> hoang ma quai -> ao tuoc cong -> ca sa.
// Mot vai dung chung cho ca tap, doi bang boMac. Nguon ve bo do: nhu tren; dang nguoi, net mat: dung cho truyen.
themVai('thieunienthanh', { kmieng: 'rong', mui: 'hech', nhom: N4, nhan: 'Thiếu niên nhà Thanh', nuoc: 'Trung Quốc, nhà Thanh', tuoi: 13, da: 1, mat: 'vuongco', kmat: 'to', kmay: 'thang', toc: TOCT, tuthe: 'dung', bo: {
  rach: { ao: { k: 'giao', tay: 'thuong', mau: '#8a7a5a', ve: '#6a5a40', lot: '#e6dfcc', dai: 104 }, that: that4('#5a4436', 6), duoi: { k: 'quan', mau: '#cfc4ac' }, chan: { k: 'dat' }, dau: { mu: 'khong' } },
  thaigiam: { ao: { k: 'giao', tay: 'thuong', mau: '#2f4a6a', ve: '#20344c', lot: '#eae4d4', dai: 110 }, that: that4('#2b2532', 6), duoi: { k: 'quan', mau: '#cfd4dc' }, chan: GIAY4, dau: { mu: 'muthaigiam', muC: '#2b3340' } },
  thive: { ao: { k: 'vien', tay: 'thung', mau: '#e0c24a', ve: '#a5322a', lot: '#f6efe0', dai: 120, thung: 34, van: 'may', vanC: '#f6e8c0' }, that: that4('#7a2a24', 8), duoi: QT4, chan: UNG4, dau: { mu: 'trieuthanh', muC: '#c9a862', longCong: 1 } },
  cong: { ao: { k: 'vien', tay: 'thung', mau: '#2d3f63', ve: '#d9a63a', lot: '#f6efe0', dai: 140, thung: 42, van: 'may', vanC: '#6f88b4' }, that: that4('#1f2a42', 9), duoi: QT4, chan: UNG4, dau: { mu: 'trieuthanh', muC: '#2b2532', longCong: 1 } },
  tang: { ao: { k: 'vien', tay: 'thung', mau: '#8a6a3a', ve: '#c9a862', lot: '#d9c44a', dai: 132, thung: 44 }, that: that4('#c9a862', 7), duoi: { k: 'quan', mau: '#a98a52' }, chan: GIAY4, dau: { mu: 'khong', toc: { sau: 'troc', truoc: 'khong' } } },
  den: { ao: { k: 'giao', tay: 'thuong', mau: '#2a2630', ve: '#17141c', lot: '#3a3340', dai: 110 }, that: that4('#17141c', 7), duoi: { k: 'quan', mau: '#2f2b36' }, chan: { k: 'giay', mau: '#17141c' }, dau: { mu: 'khanbit', muC: '#2a2630' } } } });
// Phi tan / thai hau nha Thanh: ao dai rong tay theu, toc bui cao cai tram, khong doi mu trieu
themVai('phithanh', { kmieng: 'mong', mui: 'nhon', nhom: N4, nhan: 'Phi tần nhà Thanh', nuoc: 'Trung Quốc, nhà Thanh', nu: 1, tuoi: 34, da: '#f9dfc6', mat: 'dailoi', kmat: 'dai', kmay: 'caocong', moi: '#c0392f', tram: 'ngoc', toc: { sau: 'buito', truoc: 'regiua' }, tuthe: 'dung', bo: {
  thuong: { ao: { k: 'vien', tay: 'thung', mau: '#5f7a9a', ve: '#d9a63a', lot: '#f6efe0', dai: 150, thung: 48, van: 'may', vanC: '#9fc4d8' }, that: that4('#d9a63a', 7, 66), duoi: { k: 'vay', mau: '#e9e4d6', dai: 6, xep: 12, no: 1.14 }, chan: { k: 'giay', mau: '#4a4038' }, dau: { mu: 'khong', tram: 'ngoc' } },
  do: { ao: { k: 'vien', tay: 'thung', mau: '#8a2f44', ve: '#d9a63a', lot: '#f6efe0', dai: 148, thung: 46, van: 'hoa', vanC: '#c97a90' }, that: that4('#d9a63a', 7, 66), duoi: { k: 'vay', mau: '#f1e4e8', dai: 6, xep: 12, no: 1.12 }, chan: { k: 'giay', mau: '#7a2a34' }, dau: { mu: 'khong', tram: 'vang' } },
  tham: { ao: { k: 'vien', tay: 'thung', mau: '#3a3a4a', ve: '#8a7a5a', lot: '#e6dfcc', dai: 150, thung: 46 }, that: that4('#6a5a3a', 7, 66), duoi: { k: 'vay', mau: '#cfc8c2', dai: 6, xep: 11, no: 1.1 }, chan: { k: 'giay', mau: '#2b2532' }, dau: { mu: 'khong', tram: 'bac' } } } });

// ================= Cong Tam Quan nui Ngu Dai Son (Phat giao Han truyen) =================
// Khac han cong 'sonmon' (Vo Dang, Dao giao): tam quan 3 cua vom, bien 'Ngu Dai Son',
// doi su tu da, dinh huong dong, thap da, kinh trang, hai tam bia, tung gia, bac them len chua.
themCanh('ngudaison', {
  nhan: 'Cổng Ngũ Đài Sơn', nhom: 'vohiep', ngoai: 1, gio: 'sang', hat: 171,
  xaSan: 5200, gan: 1500, troi: { nui: [150, 100, 52], nhon: 1, lom: 1 },
  san: _sdl2('#a8a194', { dz: 94 }),
  trenSan(q, { p, m }) {
    const r = rng(21);
    const P = poly(p(-300, 2400), p(300, 2400), p(300, -300), p(-300, -300));
    kh(q, P, '#bdb6a6', (g) => {
      for (let z = -300; z < 2400; z += 130) net(g, [p(-300, z), p(300, z)], 3, '#8d8678', 0.75);
      net(g, [p(0, -300), p(0, 2400)], 2.4, '#8d8678', 0.5);
    }, 3.2);
    for (let i = 0; i < 70; i++) { const [x, y, s] = p((r() - 0.5) * 3400, r() * 2300); q.globalAlpha = 0.46; q.fillStyle = r() < 0.5 ? '#6f8a52' : '#86965c'; q.beginPath(); q.ellipse(x, y, (6 + r() * 13) * s, (3 + r() * 5) * s, 0, 0, _T); q.fill(); }
    q.globalAlpha = 1;
    if (_M.tiet === 'tuyet') { q.globalAlpha = 0.58; q.fillStyle = '#f1f4f8'; for (let i = 0; i < 150; i++) { const [x, y, s] = p((r() - 0.5) * 3400, -200 + r() * 2600); q.beginPath(); q.ellipse(x, y, 36 * s, 11 * s, 0, 0, _T); q.fill(); } q.globalAlpha = 1; }
  },
  vat: (m) => [
    // day nui xa
    v(0, 5200, (g) => { for (let k = 0; k < 3; k++) { const h = 1500 - k * 300, w = 11000 - k * 1800; g.fillStyle = ['#8d9fa6', '#9aa9ab', '#a8b3b0'][k];
      const P = [[-w / 2, 0, 1]]; for (let i = 0; i <= 16; i++) P.push([-w / 2 + (i * w) / 16, -Math.abs(Math.sin(i * 0.78 + k * 2.1)) * h - 120]); P.push([w / 2, 0, 1]); g.fill(curve(P)); } }, { ten: 'nuixa' }),
    // mai chua tren cao, sau cong
    v(120, 3600, (g) => { g.save(); g.translate(0, -140); _mai2(g, 1500, 300, { loai: 'ong', cong: 1, dinh: 0.8, mau: '#c0a34a' }); g.restore();
      kh(g, R(-700, -140, 1400, 150), '#9a2f26', (g) => { for (let i = 0; i < 7; i++) _cot(g, -620 + i * 206, 150, 40, '#7a2a24'); }, 3.6); }, { ten: 'chuaxa', bong: 240 }),
    // hang tung sau cong
    v(0, 3100, (g) => { for (const x of [-2100, -1500, 1550, 2150]) { g.save(); g.translate(x, 0); _cay(g, 'tung', { cao: 980, seed: (x / 100) | 0 }); g.restore(); } }, { ten: 'tungsau', lay: 0.55 }),
    // bac them da len chua
    v(0, 2500, (g) => { for (let i = 0; i < 9; i++) kh(g, R(-440 - i * 24, -30 - i * 36, 880 + i * 48, 38, 2), sang('#aba494', i * 0.017), (g) => { for (let k = 0; k < 9; k++) net(g, [[-430 - i * 24 + k * (96 + i * 5), -26 - i * 36], [-430 - i * 24 + k * (96 + i * 5), 6 - i * 36]], 2, '#817a6c', 0.55); }, 3); }, { ten: 'bacthem', bong: 180 }),
    // CONG TAM QUAN: 3 cua vom, bien 'Ngu Dai Son'
    v(0, 2050, (g) => {
      kh(g, R(-860, -70, 1720, 78, 2), '#9a9488', null, 3.6);                                   // be
      kh(g, R(-860, -800, 1720, 740, 4), '#d8d0bd', (g) => {                                     // than tuong
        for (let i = 0; i < 9; i++) net(g, [[-860, -790 + i * 82], [860, -790 + i * 82]], 2.2, '#b9b1a0', 0.6);
        for (const [x, w, h] of [[0, 190, 440], [-520, 140, 350], [520, 140, 350]]) {            // 3 cua vom
          kh(g, curve([[x - w, -60, 1], [x - w, -60 - h + w], [x - w * 0.72, -60 - h - w * 0.34], [x, -62 - h - w * 0.5, 1], [x + w * 0.72, -60 - h - w * 0.34], [x + w, -60 - h + w], [x + w, -60, 1]]), '#3b3129', (g) => {
            g.fillStyle = _rg(g, x, -60 - h * 0.4, w * 2.1, [0, '#6a5c4c'], [1, '#2a221c']); g.fillRect(x - w, -60 - h - w, w * 2, h + w);
          }, 3.4);
          kh(g, curve([[x - w - 20, -58, 1], [x - w - 20, -58 - h + w], [x - w * 0.72, -58 - h - w * 0.42], [x, -60 - h - w * 0.6, 1], [x + w * 0.72, -58 - h - w * 0.42], [x + w + 20, -58 - h + w], [x + w + 20, -58, 1]]), null, null, 3.4);
        }
      }, 4);
      kh(g, R(-250, -960, 500, 124, 3), '#2f4a3a', (g) => {                                      // bien chu
        g.strokeStyle = '#d9a63a'; g.lineWidth = 5; g.strokeRect(-234, -944, 468, 92);
        _chuHan(g, _M.bien || '五臺山', 0, -872, '#e9c66a', 80);
      }, 3.8);
      g.save(); g.translate(0, -986); _mai2(g, 1180, 230, { loai: 'ong', cong: 1, dinh: 0.76, mau: '#c0a34a' }); g.restore();
      for (const x of [-620, 620]) { g.save(); g.translate(x, -806); _mai2(g, 460, 120, { loai: 'ong', cong: 1, dinh: 0.84, mau: '#c0a34a' }); g.restore(); }
    }, { ten: 'tamquan', bong: 700, hop: [-900, -1140, 900, 20] }),
    // doi su tu da truoc cong
    ...[-1, 1].map((s) => d('sutuda', s * 980, 1880, { s: 1.35, lat: s, bong: 104, ten: 'suogu' + (s < 0 ? 'T' : 'P') })),
    // hai tam bia da
    ...[-1, 1].map((s) => d('biada', s * 1320, 1640, { s: 1.2, chu: s < 0 ? '佛' : '法', seed: s + 5, bong: 88, ten: 'bia' + (s < 0 ? 'T' : 'P') })),
    // dinh huong dong giua san
    v(-760, 1560, (g) => { g.scale(0.72, 0.72);
      kh(g, R(-150, -46, 300, 56, 3), '#6a5f4a', null, 3.4);
      kh(g, R(-120, -210, 240, 170, 6), '#7d6f52', (g) => { for (let i = 0; i < 5; i++) net(g, [[-110, -196 + i * 34], [110, -196 + i * 34]], 2.4, '#5d5238', 0.6); kh(g, _e(0, -126, 56, 44), '#9a8a62', null, 2.6); }, 3.8);
      for (const x of [-150, 150]) kh(g, curve([[x, -190, 1], [x + (x < 0 ? -44 : 44), -150], [x + (x < 0 ? -30 : 30), -96], [x, -86, 1]]), '#7d6f52', null, 3.2);
      kh(g, R(-134, -252, 268, 48, 3), '#8d7d5c', null, 3.4);
      g.save(); g.translate(0, -252); _mai2(g, 330, 92, { loai: 'ong', cong: 1, dinh: 0.8, mau: '#b08f3a' }); g.restore();
      for (const [x, h] of [[-44, 92], [0, 118], [44, 84]]) { net(g, [[x, -268], [x + 3, -268 - h]], 5, '#d8cfb8'); kh(g, _e(x + 2, -270 - h, 7, 9), '#e9623a', null, 1.6); }
    }, { ten: 'dinhhuong', bong: 160 }),
    // thap da nho ben trai
    v(-1480, 1900, (g) => { kh(g, R(-120, -54, 240, 62, 3), '#9a9488', null, 3.4);
      for (let i = 0; i < 6; i++) { const w = 170 - i * 22, yq = -54 - i * 112; kh(g, R(-w / 2, yq - 96, w, 96, 2), sang('#b2aa98', i * 0.012), (g) => { net(g, [[-w / 2 + 10, yq - 48], [w / 2 - 10, yq - 48]], 2.4, '#8a8274', 0.7); }, 3.2);
        kh(g, R(-w / 2 - 20, yq - 118, w + 40, 26, 2), '#a39b88', null, 3); }
      net(g, [[0, -730], [0, -812]], 7, '#9a9488'); kh(g, _e(0, -826, 20, 20), '#c0a34a', null, 2.6); }, { ten: 'thapda', bong: 150 }),
    // kinh trang (banh xe kinh luan) ben phai
    v(1440, 1880, (g) => { kh(g, R(-96, -48, 192, 56, 3), '#7a6a4e', null, 3.4);
      kh(g, R(-74, -392, 148, 348, 10), '#b5382e', (g) => { for (let i = 0; i < 5; i++) kh(g, R(-62, -376 + i * 68, 124, 50, 4), i % 2 ? '#d9a63a' : '#e9c66a', null, 2.4); }, 3.8);
      kh(g, R(-96, -440, 192, 54, 4), '#8d6a3a', null, 3.4);
      g.save(); g.translate(0, -440); _mai2(g, 260, 74, { loai: 'ong', cong: 1, dinh: 0.8, mau: '#b08f3a' }); g.restore(); }, { ten: 'kinhtrang', bong: 130 }),
    // tung gia hai ben truoc
    ...[-1, 1].map((s) => v(s * 2250, 1050, (g) => _cay(g, 'tung', { cao: 880, seed: s + 11 }), { ten: 'tungtruoc' + (s < 0 ? 'T' : 'P'), bong: 150, lay: 0.6 })),
    // bui co da truoc may
    ...[-1, 1].map((s) => v(s * 1250, 700, (g) => { for (let i = 0; i < 3; i++) { g.save(); g.translate((i - 1) * 170, 0); vat(g, 'dahoc', 0, 0, { s: 1.25 + i * 0.18, seed: i + s + 2 }); g.restore(); } }, { ten: 'dabo' + (s < 0 ? 'T' : 'P'), bong: 90 })),
  ],
  goc: { toan: { x: 0, y: 220, z: -520, f: 1120, hor: 680 }, trung: { x: -120, y: 195, z: 280, f: 1240, hor: 650 },
    can: { x: 300, y: 165, z: 740, f: 1360, hor: 620 }, thap: { x: 0, y: 64, z: 560, f: 1050, hor: 900 } },
  dung: { giua: [0, 300], bac: [0, 1750], cong: [0, 2500], trai: [-330, 420], phai: [330, 420] } });

// ================= Nha lao trong vuong phu nha Thanh =================
// Khac 'nhanguc' (Tran Phu / Kham Duong trieu Nguyen): tuong gach xam kieu Hoa Bac,
// song go doc rat day, phan go, gong go kieu Thanh, lo than, ban linh canh co dao liem.
themCanh('laothanh', {
  nhan: 'Nhà lao vương phủ nhà Thanh', nhom: 'vohiep', ngoai: 0, gio: 'dem', hat: 173,
  phong: { w: 1640, d: 1080, h: 560, san: _sgach(['#7a6f60', '#6f6557', '#86796a'], { a: 108 }), tran: _tg('#3a2c22', { b: 64, n: 6 }),
    tuong: _g4(
      // sau: tuong gach xam, song go doc, mot o cua nho co chan song
      _vachGach((g, w, h) => { for (let i = 0; i < 15; i++) kh(g, R(-w / 2 + 40 + i * ((w - 80) / 15), -h + 70, 26, h - 150, 2), '#5d4733', null, 2.8);
        kh(g, R(-150, -h + 120, 300, 180, 3), '#2a2420', (g) => { for (const x of [-96, -32, 32, 96]) kh(g, R(x - 11, -h + 132, 22, 156, 2), '#6a5340', null, 2.4); }, 3.4); }),
      _vachGach((g, w, h) => { kh(g, R(-w / 4 - 70, -h + 150, 140, 190, 3), '#2a2420', (g) => { for (const x of [-40, 0, 40]) kh(g, R(x - 10, -h + 162, 20, 166, 2), '#6a5340', null, 2.2); }, 3.2); }),
      _vachGach(), _vachGach()) },
  san: _sgach(['#7a6f60', '#6f6557', '#86796a'], { a: 108 }),
  trenSan(q, { p, m }) {
    const r = rng(33);
    for (let i = 0; i < 70; i++) { const [x, y, s] = p((r() - 0.5) * 1500, 120 + r() * 900);
      q.globalAlpha = 0.5; q.strokeStyle = r() < 0.5 ? '#b5a472' : '#9a8a5c'; q.lineWidth = 2.4 * s;
      q.beginPath(); q.moveTo(x, y); q.lineTo(x + (r() - 0.5) * 46 * s, y - r() * 10 * s); q.stroke(); }
    q.globalAlpha = 1;
  },
  vat: (m) => [
    // vach song go doc chia buong giam (sau)
    v(0, 1500, (g) => {
      kh(g, R(-820, -560, 1640, 70, 2), '#4a3728', null, 3.8);
      for (let i = 0; i < 19; i++) { const x = -790 + i * 88;
        kh(g, R(x - 17, -500, 34, 500, 2), '#5d4733', (g) => { net(g, [[x - 9, -486], [x - 7, -20]], 2.2, '#7a5f44', 0.7); }, 3); }
      kh(g, R(-820, -118, 1640, 46, 2), '#4a3728', null, 3.4);
      kh(g, R(-170, -510, 340, 510, 2), '#3a2c22', (g) => { for (const x of [-150, 150]) kh(g, R(x - 15, -500, 30, 500, 2), '#6a5340', null, 2.8);
        kh(g, R(-64, -300, 128, 36, 3), '#7a6a4e', (g) => { kh(g, _e(0, -282, 13, 15), '#3a2c22', null, 2); }, 3); }, 3.6);
    }, { ten: 'songgo', bong: 300 }),
    // phan go nam trong buong
    v(-470, 1180, (g) => { for (const x of [-180, 180]) _go(g, x - 22, -120, 44, 124, '#5d4733', 3, 3);
      _go(g, -232, -164, 464, 48, '#6f5740', 5, 3.6);
      kh(g, R(-200, -196, 400, 36, 4), '#b5a472', (g) => { for (let i = 0; i < 9; i++) net(g, [[-186 + i * 46, -192], [-180 + i * 46, -164]], 2.2, '#8d7c52', 0.7); }, 3); }, { ten: 'phango', bong: 110 }),
    // o rom goc buong
    v(430, 1160, (g) => { const r = rng(9); for (let i = 0; i < 46; i++) { const x = (r() - 0.5) * 320, y = -r() * 54;
      net(g, [[x, y], [x + (r() - 0.5) * 70, y - r() * 16]], 3, r() < 0.5 ? '#c0ac6a' : '#a3904e', 0.85); } }, { ten: 'orom' }),
    // gong go treo tren vach
    v(700, 1440, (g) => { net(g, [[0, -560], [0, -412]], 4, '#6a5a44');
      kh(g, R(-128, -412, 256, 32, 3), '#7a6245', null, 3.2); kh(g, R(-128, -380, 256, 28, 3), '#6f5740', null, 3.2);
      kh(g, _e(0, -396, 34, 26), '#3a2c22', null, 2.6);
      kh(g, R(-18, -352, 36, 44, 2), '#8a6f4a', null, 2.6); }, { ten: 'gong', bong: 60 }),
    // xieng sat treo
    v(-760, 1430, (g) => { net(g, [[0, -540], [6, -430]], 3.4, '#6a6a70');
      for (let i = 0; i < 7; i++) kh(g, _e(6 + Math.sin(i) * 5, -418 + i * 27, 13, 17), '#8a8a92', null, 3.4);
      kh(g, _e(10, -222, 30, 22), '#8a8a92', null, 4.4); }, { ten: 'xieng' }),
    // lo than canh cua
    v(-330, 820, (g) => { kh(g, R(-74, -92, 148, 92, 6), '#4f4a44', (g) => { for (let i = 0; i < 4; i++) net(g, [[-60, -78 + i * 22], [60, -78 + i * 22]], 2.4, '#6a645c', 0.7); }, 3.4);
      for (let i = 0; i < 7; i++) kh(g, _e(-44 + i * 15, -96, 12, 9), i % 2 ? '#c4502c' : '#e08a3a', null, 1.8);
      kh(g, R(-84, -104, 168, 16, 3), '#6a645c', null, 3); }, { ten: 'lothan', bong: 70 }),
    // ban linh canh + dao liem + chen
    v(420, 760, (g) => { _go(g, -190, -116, 380, 24, '#6f5740', 4, 3.4);
      for (const x of [-160, 160]) _go(g, x - 14, -92, 28, 92, '#5d4733', 3, 3);
      kh(g, _e(-70, -124, 34, 15), '#e6ddc6', null, 2.4);
      g.save(); g.translate(60, -124); g.rotate(-0.12);
      kh(g, curve([[-104, 0, 1], [-70, -16], [10, -24], [92, -12, 1], [100, 2], [10, -6], [-100, 10, 1]]), '#c6ccd4', null, 2.8);
      kh(g, R(-146, -8, 52, 18, 3), '#5d4733', null, 2.4); kh(g, _e(-96, 0, 9, 16), '#b08f3a', null, 2); g.restore(); }, { ten: 'banlinh', bong: 90 }),
    // den long treo giua phong
    v(0, 980, (g) => { net(g, [[0, -560], [0, -448]], 3.4, '#4a3728');
      kh(g, _e(0, -382, 62, 72), '#c4502c', (g) => { for (const x of [-30, 0, 30]) net(g, [[x, -444], [x, -320]], 2.6, '#8d2f22', 0.8);
        kh(g, _e(0, -382, 24, 34), '#f0d070', null, 0); }, 3.2);
      kh(g, R(-34, -456, 68, 18, 2), '#4a3728', null, 2.6); kh(g, R(-34, -318, 68, 16, 2), '#4a3728', null, 2.6);
      net(g, [[0, -302], [0, -258]], 3, '#c4502c'); }, { ten: 'denlong' }),
    // thung nuoc + gao
    v(-640, 900, (g) => { kh(g, R(-56, -92, 112, 92, 6), '#6f5740', (g) => { for (let i = 0; i < 3; i++) net(g, [[-50, -74 + i * 28], [50, -74 + i * 28]], 3, '#4a3728', 0.8); }, 3.4);
      kh(g, _e(0, -92, 56, 15), '#3f5a68', null, 2.6);
      kh(g, R(16, -126, 20, 44, 2), '#8a6f4a', null, 2.4); }, { ten: 'thungnuoc', bong: 60 }),
    // gia giao dung sat tuong
    v(780, 1000, (g) => { kh(g, R(-70, -40, 140, 40, 3), '#5d4733', null, 3.2);
      for (let i = 0; i < 3; i++) { const x = -44 + i * 44; net(g, [[x, -44], [x + 8, -470]], 7, '#6f5740');
        kh(g, curve([[x + 8, -470, 1], [x + 2, -520], [x + 10, -556], [x + 18, -520, 1]]), '#b5bcc4', null, 2.4); } }, { ten: 'giagiao', bong: 70 }),
    // cua go ra vao ben trai
    v(-820, 1180, (g) => { kh(g, R(-20, -470, 40, 470, 2), '#3a2c22', (g) => { for (let i = 0; i < 6; i++) _go(g, -16, -456 + i * 76, 32, 66, '#5d4733', 2, 2.4); }, 3.4);
      kh(g, _e(-4, -250, 11, 13), '#8a8a92', null, 2.2); }, { ten: 'cuago', bong: 80 }),
    // vet nuoc tren nen
    v(180, 700, (g) => { kh(g, _e(0, 0, 130, 32), '#2f3a40', null, 0); kh(g, _e(-30, -4, 60, 14), '#4a5a62', null, 0); }, { ten: 'vetnuoc' }),
    // chieu rach cuon goc
    v(620, 1060, (g) => { kh(g, curve([[-120, 0, 1], [-96, -22], [70, -30], [120, -10, 1], [92, 12], [-80, 18]]), '#a3904e', (g) => {
      for (let i = 0; i < 7; i++) net(g, [[-110 + i * 34, -24], [-104 + i * 34, 14]], 2.2, '#8a7640', 0.7); }, 2.8); }, { ten: 'chieurach' }),
    // bat sanh com
    v(-120, 880, (g) => { kh(g, curve([[-40, -22, 1], [-34, 4], [0, 12, 1], [34, 4], [40, -22, 1], [0, -30, 1]]), '#d8cfbc', null, 2.6);
      kh(g, _e(0, -22, 30, 9), '#efe6d0', null, 1.8); }, { ten: 'batcom' }),
  ],
  goc: { toan: { x: 0, y: 150, z: -300, f: 1080, hor: 760 }, trung: { x: -60, y: 140, z: 180, f: 1200, hor: 640 },
    can: { x: 180, y: 120, z: 520, f: 1340, hor: 520 }, song: { x: 0, y: 150, z: 760, f: 1260, hor: 560 },
    ben: { x: -330, y: 140, z: 420, f: 1220, hor: 600 } },
  dung: { giua: [0, 300], trong: [-120, 980], ngoai: [0, 520], trai: [-360, 520], phai: [360, 520] },
});

// ===== Tap 5 "Loc Dinh Ky" =====
// Ni co Phat giao Han truyen: dau cao, ao hai cua mau tro / nau dat, khong trang suc.
// Nguon: y phuc ni chung Phat giao Bac truyen noi chung (ao trang ba / hai y mau tro, nau).
// Phong doan: mau vai cu the, do dai, kieu that lung.
themVai('nico', { kmieng: 'mong', mui: 'nhon', nhom: N4, nhan: 'Ni cô', nuoc: 'Trung Quốc', nu: 1, tuoi: 42, da: 1,
  mat: 'tronco', kmat: 'sup', kmay: 'thang', moi: '#9a6a62', toc: { sau: 'troc', truoc: 'khong' }, tuthe: 'chapbung', bo: {
  thuong: { ao: { k: 'giao', tay: 'thung', mau: '#8e8a82', ve: '#6e6a62', lot: '#e8e2d4', dai: 128, thung: 42 },
    that: that4('#6e6a62', 7, 66), duoi: { k: 'quan', mau: '#7e7a72' }, chan: GIAY4, dau: { mu: 'khong' } },
  hanh: { ao: { k: 'giao', tay: 'thuong', mau: '#7a6a52', ve: '#5a4a38', lot: '#e4dcc8', dai: 126 },
    that: that4('#5a4a38', 7, 64), duoi: { k: 'quan', mau: '#6a5a46' }, chan: GIAY4, dau: { mu: 'khong' } } } });


// ===== Tap 5: ban do Trung Hoa (nha Thanh) =====
// Duong bo ve tay, don gian hoa, tu danh sach kinh do - vi do. Nguon: duong bo CHND Trung Hoa,
// bien gioi thoi Khang Hy ve xap xi theo bien gioi ngay nay (phong doan, chi de ke chuyen).
const BO_TQ = [[124.3, 40.0], [123.6, 39.8], [121.6, 38.9], [121.9, 39.6], [121.0, 40.8], [119.5, 40.0], [117.7, 38.9], [118.9, 37.9], [118.9, 37.3], [120.0, 37.5], [122.6, 37.4], [120.3, 36.1], [119.2, 34.8], [120.3, 33.3], [121.0, 32.0], [121.5, 31.3], [121.9, 30.9], [121.6, 29.9], [121.0, 28.7], [120.7, 28.0], [119.6, 26.0], [118.1, 24.5], [116.7, 23.4], [114.2, 22.3], [113.5, 21.9], [111.0, 21.5], [109.8, 21.4], [108.5, 21.6]];
const BIEN_TQ = [[108.0, 22.5], [106.7, 22.0], [105.3, 23.3], [103.9, 22.5], [101.8, 21.2], [99.2, 22.1], [97.5, 23.9], [98.1, 25.3], [97.5, 28.3], [96.1, 29.4], [94.7, 29.3], [92.1, 27.8], [89.1, 27.3], [88.1, 27.9], [85.8, 28.2], [83.0, 29.2], [81.2, 30.1], [79.0, 31.4], [78.8, 33.5], [76.0, 35.5], [74.9, 37.0], [73.5, 38.6], [74.9, 40.4], [76.9, 41.0], [80.2, 42.2], [82.6, 45.2], [83.0, 47.2], [85.5, 48.0], [87.8, 48.8], [90.0, 47.9], [94.0, 44.8], [96.4, 42.8], [100.0, 42.6], [103.5, 42.0], [106.8, 42.3], [110.5, 43.3], [112.5, 44.8], [115.5, 45.4], [117.5, 46.6], [119.7, 46.7], [118.5, 48.0], [117.8, 49.5], [120.7, 52.3], [124.0, 53.3], [126.5, 52.8], [130.6, 48.9], [134.3, 48.4], [134.0, 45.0], [131.3, 43.4], [130.6, 42.9], [128.0, 42.0], [126.0, 41.6]];
const HAINAN = [[109.0, 19.9], [110.0, 20.1], [111.0, 19.6], [110.3, 18.4], [109.1, 18.5], [108.6, 19.3]];
const DAILOAN = [[121.0, 25.3], [122.0, 24.9], [121.0, 22.6], [120.1, 23.0], [120.7, 24.6]];
export const NOI_TQ = { 'Bắc Kinh': [116.4, 39.9], 'Dương Châu': [119.4, 32.4], 'Vân Nam': [102.7, 25.0],
  'Ngũ Đài Sơn': [113.6, 39.0], 'Lộc Đỉnh Sơn': [128.2, 50.2], 'Nhã Khắc Tát': [123.6, 53.4],
  'Đảo Thần Long': [122.6, 38.3], 'Thiếu Lâm Tự': [113.0, 34.5], 'Đài Loan': [120.9, 23.7],
  'Đảo Thông Cật': [119.6, 23.6], 'Thịnh Kinh': [123.4, 41.8], 'Tây Tạng': [91.1, 29.6],
  'Mông Cổ': [106.9, 47.9], 'Nga La Tư': [113.0, 55.5], 'Trường Giang': [114.3, 30.6] };
const nuiTQ = (g, C, q, x, y, s) => { const [X, Y] = C([x, y]), k = Math.min(1.25, s * q / 80);
  if (X < -60 || X > 1980 || Y < -60 || Y > 1140) return;
  kh(g, curve([[X - 46 * k, Y + 20 * k, 1], [X - 16 * k, Y - 26 * k], [X, Y - 40 * k], [X + 18 * k, Y - 22 * k], [X + 48 * k, Y + 20 * k, 1]]), '#a9a36c',
    (g) => { g.fillStyle = '#5f6b46aa'; g.fill(poly([X, Y - 44 * k], [X + 50 * k, Y + 22 * k], [X + 6 * k, Y + 22 * k])); }, Math.max(2.4, 3 * k)); };
const khoTQ = new Map();
themDoHoa('bandotq', (g, t, a, tg) => {
  const [lo, la] = a.tam || [112, 36], w = a.rong || 62, q = 1920 / w, cz = Math.cos(la * Math.PI / 180);
  const C = ([x, y]) => [960 + (x - lo) * q, 500 - (y - la) * q / cz];
  const L = (n) => C(Array.isArray(n) ? n : NOI_TQ[n] || (console.error('ban do TQ thieu noi ' + n), [lo, la]));
  const k0 = 1 + 0.05 * _em2(t / 8); g.translate(960, 520); g.scale(k0, k0); g.translate(-960, -520);
  const key = 'bdtq' + [lo, la, w];
  if (!khoTQ.has(key)) { const cv = { width: 1920, height: 1080 }; void cv;
    const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; const h = c.getContext('2d');
    h.drawImage(_mb2('giay'), 0, 0);
    h.save(); h.fillStyle = '#7fa8a066'; h.fillRect(0, 0, 1920, 1080); const r = _rng2(3);
    for (let i = 0; i < 260; i++) { const x = r() * 1920, y = r() * 1080; net(h, [[x, y], [x + 16, y - 7], [x + 32, y], [x + 48, y - 6]], 2.2, '#4f7f80', 0.45); } h.restore();
    const LUC = new Path2D(); LUC.addPath(curve([...BO_TQ.map(C), ...BIEN_TQ.map(C)]));
    h.save(); h.lineWidth = 26; h.strokeStyle = '#4f7f8055'; h.stroke(LUC); h.restore();
    kh(h, LUC, '#dcc792', (h) => { h.lineWidth = 30; h.strokeStyle = '#c98a3a33'; h.stroke(LUC); }, 6);
    for (const D of [HAINAN, DAILOAN]) kh(h, curve(D.map(C)), '#dcc792', null, 4);
    const N = [[91, 31], [88, 32.5], [94, 30.5], [97, 29], [100, 30.5], [103, 32], [85, 35], [89, 36], [93, 35.5], [78, 36], [81, 41], [86, 43], [103, 37], [107, 34], [110, 31], [113.6, 39.0], [117, 41], [121, 44], [126, 45], [129, 48], [113, 24], [117, 26], [108, 25], [104, 27]];
    N.sort((u, v) => v[1] - u[1]).forEach(([x, y], i) => nuiTQ(h, C, q, x, y, 1 + (i % 3) * 0.12));
    const [X, Y] = [1740, 170]; h.save(); h.translate(X, Y);
    for (let i = 0; i < 8; i++) { h.save(); h.rotate(i * _T / 8); kh(h, poly([0, i % 2 ? -52 : -84], [11, -14], [-11, -14]), i % 2 ? '#d9b868' : '#a8352c', null, 3); h.restore(); }
    kh(h, ell(0, 0, 15), '#f0e2bc', null, 4); _chu2(h, 'B', 0, -94, { co: 32 }); h.restore();
    khoTQ.set(key, c); if (khoTQ.size > 6) khoTQ.delete(khoTQ.keys().next().value); }
  g.drawImage(khoTQ.get(key), 0, 0);
  const T = a.tuyen || {}, D = (a.duong || []).map(L); let dau_;
  if (D.length > 1) { const c = [0]; for (let i = 1; i < D.length; i++) c.push(c[i - 1] + Math.hypot(D[i][0] - D[i - 1][0], D[i][1] - D[i - 1][1]));
    const t0 = tg(T.at, 0.8), t1 = tg(T.het, t0 + 2.6), s = _em2((t - t0) / Math.max(0.3, t1 - t0)) * c.at(-1), Q = [D[0]];
    for (let i = 1; i < D.length; i++) { if (c[i] <= s) Q.push(D[i]); else { const u = (s - c[i - 1]) / (c[i] - c[i - 1]); if (u > 0) Q.push([_l(D[i - 1][0], D[i][0], u), _l(D[i - 1][1], D[i][1], u)]); break; } }
    if (Q.length > 1) { const P = curve(Q, false); g.save(); g.lineCap = 'round'; g.lineWidth = 15; g.strokeStyle = '#fff4d2'; g.stroke(P); g.setLineDash([26, 17]); g.lineWidth = 9; g.strokeStyle = '#b3322a'; g.stroke(P); g.restore(); } dau_ = Q.at(-1); }
  (a.noi || []).forEach((n, i) => { const o = typeof n === 'string' ? { ten: n } : n, [x, y] = L(o.x || o.ten);
    const t1 = tg(o.at, 0.3 + i * 0.35); if (t < t1) return; const k = _bat2((t - t1) / 0.4), [dx, dy] = o.lech || [34, -30];
    g.save(); g.translate(x, y); g.scale(k, k); kh(g, ell(0, 0, o.to ? 19 : 12), o.to ? '#b3322a' : '#f0e2bc', null, 5);
    _chu2(g, o.s || o.ten, dx, dy, { co: o.to ? 50 : 38, can: dx < 0 ? 'right' : 'left', vien: 10, mauVien: '#f3e4bb' }); g.restore(); });
  if (dau_ && T.vai) { g.save(); g.translate(dau_[0], dau_[1] + 6); g.scale(0.5, 0.5);
    const chay = t > tg(T.at, 0.8) && t < tg(T.het, tg(T.at, 0.8) + 2.6);
    _ng2(g, _lv2(T.vai), _lt2(chay ? 'chay' : 'dung', t), { xoay: 0.6, bc: 'thuong' }, t); g.restore(); }
  g.save(); g.globalCompositeOperation = 'multiply';
  g.fillStyle = _rg(g, 500, 100, 2050, [0, '#ffffff'], [0.4, '#ffe6bd'], [1, '#9f8f8f']); g.fillRect(-60, -60, 2040, 1200); g.restore();
  void _c;
});

// ===== Tap 5: hai nguoi vat nhau, dung cach xa hon (dau vat tre con, dau to nen khong duoc chong khit) =====
themDoi('vatnhaur', (t, o, q) => { const r = Math.sin(t * 1.9) * 0.5; q.dat(-104, 1, 104, -1);
  return { A: { p: { rig: 'S', nga: 0.42 + r * 0.1, hy: -78, cP: [-40, -10], cT: [24, -10], bP: -0.42, bT: 0.3, tP: q.sA([46, -104]), tT: q.sA([40, -84]), banP: 'nam', banT: 'nam', khom: 0.2 }, m: { xoay: 0.55, bc: 'canrang' } },
    B: { p: { rig: 'S', nga: 0.42 - r * 0.1, hy: -78, cP: [40, -10], cT: [-24, -10], bP: 0.42, bT: -0.3, tP: q.sB([-46, -104]), tT: q.sB([-40, -84]), banP: 'nam', banT: 'nam', khom: 0.2 }, m: { xoay: -0.55, bc: 'canrang' } } }; });

// ===== Tap 6 "Tieu Ngao Giang Ho": bo giang ho khong trieu dai (Kim Dung) =====
// Can cu: tieu cuc (nghe ap tai hang) co xe tieu, co tieu, gia binh khi — theo mo ta trong tieu thuyet
//   va tranh minh hoa co trang; le "kim bon tay thu" (rua tay gac kiem) dung chau dong lon giua sanh;
//   co cam 7 day co 13 nut huy, ong tieu doc — nhac cu Trung Hoa co. Bo cuc cu the: dung cho truyen.

// --- hoa van hoa nho tren ao (cho vai ao hong) ---
themVan('hoanho', (g, x, y, r) => { for (let i = 0; i < 5; i++) { const a = i / 5 * _T + r; kh(g, _e(x + Math.cos(a) * 7, y + Math.sin(a) * 7, 4.6, 3.4), '#f6d8e0', null, 1.1); } kh(g, _e(x, y, 2.6), '#e0b44a', null, 1); });

// --- MU: khan dao si (hon nguyen can) — khan vai mem phu kin bui toc, vanh truoc noi, ngoc giua tran,
//     hai dai vai buong sau gay. Chuong mon mot mon phai giang ho khong doi phoc dau hay duong can:
//     do la mu quan trieu dinh. Can cu: chan dung dao nhan va tranh ve dao si doi Minh; bo cuc cu the la dung cho truyen.
const _dayK = (gn) => (gn === 'ng' ? [[-54, -14], [-50, -40], [40, -44], [47, -30], [20, -32], [-20, -22]] : [[-55, -22], [-53, -42], [0, -52], [53, -42], [55, -22], [0, -36]]);
themMu('khandaosi', { catToc: -38,
  // Hai dai vai buong sau gay: goc chinh dien thi khuat sau dau, chi thay o goc nghieng va goc lung.
  sau(g, v, gn, X, L) { const c = v.muC || '#39434d';
    const D = gn === 'ng' ? [[-58, -26, -1]] : gn === 'lg' ? [[-15, -26, -1], [15, -26, 1]] : [];
    for (const [x, y, s] of D) {
      kh(g, curve([[x - 6, y], [x + 6, y], [x + 8 + s * 5 + L * 0.4, y + 38], [x + 4 + s * 9 + L * 0.6, y + 70, 1], [x - 4 + s * 8 + L * 0.5, y + 66], [x - 7 + s * 3 + L * 0.3, y + 34]]), c,
        (g) => net(g, [[x, y + 6], [x + 3 + s * 6 + L * 0.4, y + 66]], 1.8, INK, 0.4), 3.2); } },
  truoc(g, v, gn, X) { const c = v.muC || '#39434d', hl = sang(c, 0.42), D = _dayK(gn), ng = gn === 'ng';
    // chop khan: bau vai mem cao hon dinh dau, hoi nga ve sau
    const chop = ng
      ? [[-42, -48], [-48, -80], [-34, -102], [-4, -110], [24, -102], [34, -78], [32, -50]]
      : [[-42, -48], [-46, -80], [-28, -103], [0, -110], [28, -103], [46, -80], [42, -48]];
    kh(g, curve([...chop, ...(ng ? [[0, -40]] : [[0, -42]])]), c, (g) => {
      g.save(); g.globalAlpha *= 0.5; g.fillStyle = toi(c, 0.36);
      g.beginPath(); g.moveTo(-50, -44); g.quadraticCurveTo(0, -92, 50, -44); g.lineTo(50, -58); g.quadraticCurveTo(0, -84, -50, -58); g.fill(); g.restore();
      for (let i = -1; i <= 1; i++) net(g, [[i * 15 + X * 0.3, -102 + Math.abs(i) * 9], [i * 19 + X * 0.4, -54]], 1.9, hl, 0.5);
      g.save(); g.globalAlpha *= 0.55; g.strokeStyle = hl; g.lineWidth = 3.4; g.lineCap = 'round';
      g.stroke(curve([[-28, -94], [-4, -104], [20, -98]], false)); g.restore(); }, 4.4);
    // vanh khan quan tran, thap hon chop mot bac
    kh(g, curve([...D.slice(0, 2), ...(ng ? [[-44, -56], [-10, -68], [26, -64], [44, -52]] : [[-48, -58], [-20, -70], [0, -72], [20, -70], [48, -58]]), ...D.slice(3)]), toi(c, 0.16), (g) => {
      const E = ng ? [[-50, -30], [-16, -44], [22, -46]] : [[-52, -34], [0, -52], [52, -34]];
      net(g, E, 2.2, hl, 0.5); }, 4.2);
    // ngoc giua tran
    if (gn !== 'lg') { const x = ng ? 6 : X * 0.4;
      kh(g, ell(x, -50, 7.6, 6.8), v.ngoc || '#7fae9a', (g) => { g.fillStyle = '#eaf3ea'; g.fill(ell(x - 2.2, -52, 2.6, 2)); }, 2.4); } } });
// Chuong mon la nguoi dung dau mon phai giang ho, khong phai quan trieu dinh: bo le doi khan dao si thay duong can.
VAI.chuongmon.bo.le.dau = { mu: 'khandaosi', muC: '#2f3a44' };

// --- VAI: giao chu ao hong (mat danh phan, long may tia nho, bui toc cao) ---
themVai('magiaochu', { kmieng: 'mong', mui: 'nhon', nhom: 'vohiep', nhan: 'Giáo chủ áo hồng', nuoc: 'Trung Quốc, giang hồ', tuoi: 46, da: 0,
  mat: 'thonmem', kmat: 'xech', kmay: 'thua', moi: '#c0304a', tocC: '#1f1a20', toc: { sau: 'buidinh', truoc: 'chainguoc' }, tuthe: 'theuhoa', bo: {
  thuong: { ao: { k: 'vien', tay: 'thung', mau: '#d98aa0', ve: '#b05a74', lot: '#f6e4ea', dai: 140, thung: 48, van: 'hoanho', vanC: '#f6d8e0' },
    that: that4('#b05a74', 9, 72), duoi: { k: 'quan', mau: '#c97a92' }, chan: GIAY4, dau: { mu: 'khong' } },
  le: { ao: { k: 'vien', tay: 'thung', mau: '#e09ab0', ve: '#a5322a', lot: '#f6e4ea', dai: 146, thung: 54, van: 'hoanho', vanC: '#ffe6ee' },
    that: that4('#a5322a', 10, 76), duoi: { k: 'quan', mau: '#d98aa0' }, chan: GIAY4, dau: { mu: 'khong' } } } });

// --- VAT: co cam (dan nam ngang, 7 day, 13 nut huy), ong tieu, xe tieu ---
themVat('dancam', (g, o = {}) => { const L = o.dai || 300, c = o.mau || '#5a3a2c';
  kh(g, curve([[-L / 2, -16, 1], [-L / 2 + 30, -30], [0, -34], [L / 2 - 26, -28], [L / 2, -14, 1], [L / 2 - 20, 2], [0, 6], [-L / 2 + 20, 0]]), c, (g) => {
    g.fillStyle = lg(g, 0, -34, 0, 6, [0, _s(c, 0.3)], [1, _t(c, 0.25)]); g.fillRect(-L / 2, -34, L, 40);
    for (let i = 0; i < 7; i++) net(g, [[-L / 2 + 14, -26 + i * 2.6], [0, -29 + i * 2.6], [L / 2 - 12, -24 + i * 2.6]], 1.1, '#f3e4c0', 0.9);
    for (let i = 0; i < 13; i++) kh(g, _e(-L / 2 + 26 + i * (L - 52) / 12, -33, 3.4), '#f6efe0', null, 0.9);
    for (const x of [-L * 0.22, L * 0.22]) kh(g, _e(x, -4, 9, 4), '#2a1c18', null, 1.6); }, 3.4);
  for (const s of [-1, 1]) kh(g, R(s * (L / 2 - 34) - 8, 4, 16, 14, 2), _t(c, 0.4), null, 2.4); });
themVat('ongtieu', (g, o = {}) => { const h = o.dai || 190;
  kh(g, R(-9, -h, 18, h, 6), '#c9a86a', (g) => { for (let i = 0; i < 5; i++) net(g, [[-9, -h + 24 + i * (h - 40) / 5], [9, -h + 24 + i * (h - 40) / 5]], 2.4, '#8a6a3a', 0.8);
    for (let i = 0; i < 5; i++) kh(g, _e(0, -h + 46 + i * (h - 70) / 5, 3.6), '#4a3522', null, 1); net(g, [[-3, -h + 6], [-3, -6]], 2.4, '#efdca8', 0.7); }, 3.2);
  net(g, [[-9, -h + 12], [9, -h + 12]], 3, '#6a4a2a'); net(g, [[-10, -8], [10, -8]], 3.4, '#6a4a2a');
  if (o.tua !== 0) { net(g, [[7, -h + 30], [18, -h + 64], [14, -h + 96]], 3, '#a5322a'); for (let i = 0; i < 4; i++) net(g, [[14, -h + 96], [10 + i * 5, -h + 126]], 2.2, '#a5322a', 0.9); } });
themVat('xetieu', (g, o = {}) => { const w = o.w || 300;
  kh(g, R(-w / 2, -120, w, 74, 4), '#6b4a30', (g) => { for (let i = 0; i < 5; i++) net(g, [[-w / 2 + 6, -112 + i * 16], [w / 2 - 6, -112 + i * 16]], 2.2, '#8a6240', 0.7);
    kh(g, R(-56, -104, 112, 46, 3), '#7a2a24', (g) => _chuHan(g, '鏢', 0, -68, '#e9c66a', 34), 2.8); }, 3.6);
  _go(g, -w / 2 + 10, -146, w - 20, 26, '#5f3a28', 3, 3.2);
  for (const s of [-1, 1]) { kh(g, _e(s * w * 0.3, -40, 42, 42), '#4a3526', (g) => { for (let i = 0; i < 8; i++) net(g, [[s * w * 0.3, -40], [s * w * 0.3 + Math.cos(i / 8 * _T) * 36, -40 + Math.sin(i / 8 * _T) * 36]], 3, '#7a5a3a'); kh(g, _e(s * w * 0.3, -40, 9), '#2a1c18', null, 2); }, 3.6); }
  net(g, [[-w / 2 - 70, -150], [-w / 2 + 10, -132]], 9, '#6b4a30'); net(g, [[w / 2 - 10, -132], [w / 2 + 70, -150]], 9, '#6b4a30'); });

// --- TU THE: ngoi theu hoa, thoi tieu, gay co cam, nhung tay vao chau nuoc ---
themThe('theuhoa', (t) => { const q = Math.sin(t * 1.6);
  return { rig: 'F', the: 'ngoi', khom: 0.1, dauY: 2, tayP: [26 + q * 5, 26 - q * 6], banP: 'nhon', coP: -0.5, latP: 1, tayT: [-28, 44], banT: 'nam', coT: 0.3,
    mat: { nham: 0 }, vatTruoc: (g) => { kh(g, R(-46, 18, 92, 10, 3), '#efe6d2', null, 2.4); net(g, [[-40, 18], [40, 18]], 2.2, '#c9a86a'); } }; });
themThe('thoitieu', (t) => { const q = Math.sin(t * 0.9);
  return { rig: 'F', the: 'dung', khom: 0.02, dauY: -2, tayP: [20, -4 + q * 3], banP: 'nhon', coP: -1.1, latP: 1, tayT: [-18, 30 + q * 3], banT: 'nhon', coT: 0.8,
    vatTruoc: (g) => vat(g, 'ongtieu', 6, 58, { dai: 150, s: 0.95 }) }; });
themThe('gaycam', (t) => { const q = Math.sin(t * 2.1);
  return { rig: 'F', the: 'ngoi', dauY: 2, tayP: [-6 + q * 4, 54], banP: 'nhon', coP: -0.6, latP: -1, tayT: [30 - q * 4, 50], banT: 'nhon', coT: 0.5,
    vatTruoc: (g) => vat(g, 'dancam', 6, 40, { dai: 220, s: 0.9 }) }; });
themThe('ruatay', (t) => { const k = 0.5 + 0.5 * Math.sin(t * 0.7);
  return { rig: 'F', the: 'dung', khom: 0.16 + k * 0.05, dauY: 4, tayP: [22, 60 + k * 8], banP: 'up', coP: -0.2, tayT: [-22, 60 + k * 8], banT: 'up', coT: 0.2 }; });

// --- THE DOI: hai nguoi ngoi tua lung vao nhau ---
themDoi('tualung', (t, o, q) => { const r = Math.sin(t * 0.6) * 0.04; q.dat(-62, 1, 62, -1);
  return { A: { p: { rig: 'F', the: 'ngoi', nga: -0.1 - r, khom: 0.06, tayP: [-8, 54], banP: 'nhon', coP: -0.5, latP: -1, tayT: [30, 48], banT: 'nhon', coT: 0.4,
      vatTruoc: (g) => vat(g, 'dancam', 10, 40, { dai: 210, s: 0.86 }) }, m: { xoay: -0.5, bc: 'binhtan' } },
    B: { p: { rig: 'F', the: 'ngoi', nga: 0.1 + r, khom: 0.04, tayP: [20, -2], banP: 'nhon', coP: -1.1, latP: 1, tayT: [-16, 28], banT: 'nhon', coT: 0.8,
      vatTruoc: (g) => vat(g, 'ongtieu', 4, 54, { dai: 140, s: 0.9 }) }, m: { xoay: 0.5, bc: 'binhtan' } } }; });

// --- CAN VAT: cuon nhac pho, ao ca sa co chu kim chi, kim theu ---
themVatGan('nhacpho', 'Cuộn nhạc phổ chép tay', 'giay', (g, o = {}) => { const cu = o.tt && o.tt !== 'moi';
  kh(g, R(-330, -190, 660, 380, 4), cu ? '#ddcfa6' : '#f1e4bd', (g) => { const r = rng(21);
    for (let i = 0; i < 220; i++) { const x = -330 + r() * 660, y = -190 + r() * 380; net(g, [[x, y], [x + 14, y + 2]], 1.4, r() < 0.5 ? '#cbb98c' : '#e6d6ab', 0.5); }
    for (let i = 0; i < 9; i++) net(g, [[-290 + i * 72, -170], [-290 + i * 72, 170]], 1.8, '#b8a071', 0.6);
    for (let i = 0; i < 9; i++) { const X = -290 + i * 72; for (let j = 0; j < 7; j++) if ((i * 7 + j) % 3) _chuHan(g, '工尺上四合六五'[(i * 3 + j) % 7], X, -132 + j * 48, '#2f2620', 30); }
    _chuHan(g, '笑傲江湖', 250, -148, '#7a2a24', 40, 1);
    if (cu) { g.fillStyle = '#8a6a4a22'; g.fillRect(-330, -190, 660, 380); for (const [x, y] of [[-250, 150], [190, -160]]) kh(g, _e(x, y, 34, 20), '#c0a878', null, 2); } }, 5);
  for (const s of [-1, 1]) kh(g, R(s * 330 - 14, -200, 28, 400, 8), '#6b4a30', (g) => net(g, [[s * 330, -190], [s * 330, 190]], 3, '#8a6240', 0.8), 4); });
themVatGan('aocasa', 'Áo cà sa có chữ thêu bằng kim chỉ', 'vai', (g, o = {}) => { const c = o.mau || '#7a5a3a';
  kh(g, curve([[-320, -160, 1], [-120, -186], [120, -186], [320, -158, 1], [296, 0], [310, 176, 1], [110, 196], [-110, 196], [-306, 172, 1], [-294, 0]]), c, (g) => {
    const r = rng(17); g.fillStyle = lg(g, -320, 0, 320, 0, [0, _s(c, 0.16)], [0.5, _t(c, 0.1)], [1, _t(c, 0.3)]); g.fillRect(-320, -190, 640, 390);
    for (let i = 0; i < 6; i++) net(g, [[-300 + i * 112, -180], [-292 + i * 112, 190]], 5, _t(c, 0.3), 0.8);
    for (let i = 0; i < 4; i++) net(g, [[-310, -120 + i * 92], [310, -126 + i * 92]], 5, _t(c, 0.3), 0.8);
    if (o.chu !== 0) for (let i = 0; i < 26; i++) { const x = -270 + (i % 7) * 86 + (r() - 0.5) * 12, y = -130 + Math.floor(i / 7) * 86 + (r() - 0.5) * 10;
      _chuHan(g, '劍法辟邪自宮欲練此功必先'[i % 12], x, y, '#efe2bc', 26); }
    for (let i = 0; i < 90; i++) { const x = -310 + r() * 620, y = -180 + r() * 370; net(g, [[x, y], [x + 8, y + 4]], 1.2, '#efe2bc', 0.35); } }, 6);
  kh(g, curve([[-120, -186, 1], [-40, -150], [0, -140, 1], [40, -150], [120, -186, 1], [60, -196], [-60, -196]]), _t(c, 0.4), null, 4.5); });
themVatGan('kimtheu', 'Cây kim thêu và bông hoa thêu dở', 'kimloai', (g, o = {}) => {
  kh(g, R(-300, -120, 600, 250, 6), '#f6e4ea', (g) => { const r = rng(11);
    for (let i = 0; i < 160; i++) { const x = -300 + r() * 600, y = -120 + r() * 250; net(g, [[x, y], [x + 12, y]], 1.3, r() < 0.5 ? '#e6cdd6' : '#fff2f6', 0.5); }
    for (let i = 0; i < 6; i++) { const a = i / 6 * _T; kh(g, _e(-40 + Math.cos(a) * 46, 20 + Math.sin(a) * 46, 30, 21, a), i % 2 ? '#e8a8b2' : '#d98aa0', (g) => { net(g, [[-40, 20], [-40 + Math.cos(a) * 60, 20 + Math.sin(a) * 60]], 2, '#c06a80', 0.7); }, 2.6); }
    kh(g, _e(-40, 20, 17), '#e0b44a', (g) => { for (let i = 0; i < 7; i++) kh(g, _e(-46 + i * 4, 16 + (i % 2) * 7, 3), '#b8832a', null, 0.9); }, 2.4);
    for (let i = 0; i < 5; i++) net(g, [[150 + i * 7, -70 + i * 6], [196 + i * 9, 60 + i * 5]], 2.2, '#c06a80', 0.6); }, 5);
  g.save(); g.translate(170, -40); g.rotate(0.78);
  net(g, [[0, -120], [0, 120]], 7, INK); net(g, [[0, -120], [0, 120]], 4, '#dfe6ea'); kh(g, _e(0, -116, 5, 9), '#aeb8be', null, 2);
  net(g, [[0, -112], [26, -150], [60, -132]], 2.4, '#a5322a', 0.9); g.restore(); });

import { dien as _dien } from './canh-donga.js';
import { tuongDa as _tda, coBui as _cb, vung as _vung, sanDaLat as _sdl3 } from './chatlieu.js';
import { bienMay as _bm, luongSang as _ls, DIENANH } from './dienanh.js';
import { nguoiXa as _nx } from './do5.js';
import { MOI as _MOI, CU as _CU } from './dung.js';
import { khungNhin as _kn } from './nha.js';

const _DA6 = '#9a948a', _SON6 = '#a5322a', _VANG6 = '#d9a63a';
// vach sat: tam thep ghep, dinh tan quanh mep, ri loang
const _vachSat = (ve) => (g, w, h) => { kh(g, R(-w / 2, -h, w, h), '#5a5a62', (g) => { const r = rng(19);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { const x = -w / 2 + i * w / 5, y = -h + j * h / 4;
    kh(g, R(x + 4, y + 4, w / 5 - 8, h / 4 - 8, 2), _m('#5a5a62', r() < 0.5 ? '#4a4a52' : '#6f6f78', r() * 0.6), null, 2.4);
    for (let k2 = 0; k2 < 6; k2++) kh(g, _e(x + 14 + k2 * (w / 5 - 28) / 5, y + 12, 4), '#8a8a92', null, 1.2); }
  for (let i = 0; i < 24; i++) { const x = -w / 2 + r() * w, y = -r() * h; g.fillStyle = '#7a4a2a44'; g.beginPath(); g.ellipse(x, y, 20 + r() * 50, 14 + r() * 30, r(), 0, _T); g.fill(); }
  g.fillStyle = lg(g, 0, -h, 0, 0, [0, '#00000055'], [0.5, '#00000022'], [1, '#00000066']); g.fillRect(-w / 2, -h, w, h); }, 4); ve?.(g, w, h); };

// ================= SAN TIEU CUC (nha ap tai hang) =================
themCanh('tieucuc', { nhan: 'Sân tiêu cục', nhom: 'vohiep', ngoai: 1, gio: 'sang', hat: 181, xaSan: 4000, gan: 1300, troi: { nui: 0 },
  san: _sdl3('#a8a196', { dz: 92 }),
  trenSan(q, { p, m }) { const r = rng(13); for (let i = 0; i < 40; i++) { const [x, y, s] = p((r() - 0.5) * 2600, 900 + r() * 1400); _cb(q, x, y, s, r, '#7a8f4c'); }
    if (m.tiet === 'mua') _vung(q, m, rng(6), 5); },
  vat: (m) => [
    v(0, 3500, (g) => { kh(g, R(-2400, -400, 4800, 400), _DA6, (g) => _tda(g, 4800, 400, _DA6, { seed: 6 }), 4); g.translate(0, -394); _mai2(g, 4900, 92, { loai: 'amduong', dinh: 0.97, mau: '#6a6b6e' }); }, { ten: 'tuongvay' }),
    v(0, 3460, (g) => { g.save(); g.translate(0, -500); _dien(g, { w: 1400, gian: 5, nen: 60, mh: 270, mai: { loai: 'ong', mau: '#7a3a28' }, bac: 0 }); g.restore(); }, { ten: 'nhachinh' }),
    v(0, 3380, (g) => { kh(g, R(-300, -980, 600, 112, 3), '#2f2422', (g) => { g.strokeStyle = _VANG6; g.lineWidth = 4; g.strokeRect(-288, -968, 576, 88); _chuHan(g, '福威鏢局', 0, -912, '#e9c66a', 72); }, 4); }, { ten: 'bien' }),
    v(-620, 1500, (g, q, K) => { vat(g, 'xetieu', 0, 0, { w: 320 }); }, { ten: 'xe1', bong: 150 }),
    v(700, 2100, (g) => { vat(g, 'xetieu', 0, 0, { w: 280, s: 0.9 }); }, { ten: 'xe2', bong: 140 }),
    d('ruong', -1050, 1900, { w: 220, h: 120, d: 90, mau: '#6b4a30', bong: 120 }),
    d('ruong', -1180, 2200, { w: 200, h: 110, d: 84, mau: '#5f3a28', bong: 110 }),
    d('baogao', 980, 1500, { s: 1.1, bong: 90 }), d('baogao', 1120, 1760, { s: 0.95, bong: 86 }),
    ...[-1, 1].map((s) => dd('cophuon', s * 480, 2600, { s: 1.45, chu: s < 0 ? '林' : '鏢', mau: s < 0 ? '#2f5a7a' : _SON6, le: s, bong: 60 })),
    v(-900, 1150, (g) => { kh(g, R(-120, -40, 240, 40, 3), '#6b4a30', null, 3.4); for (let i = 0; i < 5; i++) kh(g, R(-96 + i * 48 - 7, -290, 14, 254, 3), '#7a5a3a', null, 2.6);
      for (let i = 0; i < 5; i++) { g.save(); g.translate(-96 + i * 48, -290); g.rotate(0.05 * (i - 2)); if (i % 2) vat(g, 'giao', 0, 0, { s: 0.9 }); else vat(g, 'dao', 0, 0, { dai: 220, s: 0.9 }); g.restore(); } }, { ten: 'giabinhkhi', bong: 150 }),
    d('giakiem', 880, 1050, { s: 1.15, bong: 100 }), d('biada', -1400, 1250, { s: 1.3, chu: '威', chu2: '鎮', bong: 110 }),
    d('chum', 1250, 900, { s: 1.05, mau: '#5a4436', bong: 76 }), d('thanhgieng', -1320, 2500, { s: 1.05, bong: 110 }),
    cv('ngua', 1420, 2500, { bong: 120, khi: _MOI }), cv('ngua', 1640, 2760, { bong: 110, s: 0.95, khi: _MOI }),
    dd('longcung', -430, 2500, { y: 470, treo: 1, s: 0.85, khi: _MOI }), dd('longcung', 430, 2500, { y: 470, treo: 1, s: 0.85, le: 2, khi: _MOI }),
    v(0, 2500, (g) => { for (let i = 0; i < 6; i++) kh(g, R(-280 - i * 12, -20 - i * 22, 560 + i * 24, 23, 1), _s('#b0a99c', i * 0.02), null, 3); }, { ten: 'bacsan' }),
    ...[-1, 1].map((s) => v(s * 1750, 3000, (g) => _cay(g, 'tung', { cao: 780, seed: s + 7 }), { ten: 'tungxa', bong: 140, lay: 0.6 })),
    cv('chim', 260, 2300, { y: 980, bay: 1, khi: NGAY4 }),
    ...(m.cu ? [v(-300, 1500, (g) => _bui(g, { w: 240, h: 140 })), d('gachvun', 420, 1300, { w: 260, h: 70 })] : [])],
  den: _dem4([{ x: -430, y: 230, z: 2490, r: 680, loai: 'long' }, { x: 430, y: 230, z: 2490, r: 680, loai: 'long' }]),
  dienanh: { bui: 0.9, no: 0.13 },
  goc: { toan: { x: 0, y: 215, z: -600, f: 1120, hor: 630 }, trung: { x: -140, y: 190, z: 200, f: 1250, hor: 620 }, can: { x: -600, y: 165, z: 800, f: 1360, hor: 600 },
    thap: { x: 0, y: 70, z: 520, f: 1050, hor: 870 }, cong: { x: 0, y: 250, z: 1500, f: 1150, hor: 560 } },
  dung: { giua: [0, 560], san: [0, 1000], xe: [-620, 1700], cong: [0, 2200], trai: [-430, 760], phai: [430, 760] } });

// ================= SANH LE RUA TAY GAC KIEM =================
themCanh('sanhle', { nhan: 'Sảnh lễ rửa tay gác kiếm', nhom: 'vohiep', gio: 'chieu', hat: 183,
  phong: { w: 1900, d: 1300, h: 660, san: _sgach(['#a8a096', '#9a9288', '#b2aa9e'], { a: 126 }), tran: _tg('#5a3626', { b: 72, n: 8 }),
    tuong: _g4(
      _vachTQ((g, w, h) => { kh(g, R(-330, -h + 70, 660, 120, 3), '#2f2422', (g) => { g.strokeStyle = _VANG6; g.lineWidth = 4; g.strokeRect(-316, -h + 84, 632, 92); _chuHan(g, '金盆洗手', 0, -h + 152, '#e9c66a', 74); }, 4);
        for (const s of [-1, 1]) kh(g, curve([[s * 560 - 54, -h + 210, 1], [s * 560 + 46, -h + 230], [s * 560 + 40, -110, 1], [s * 560 - 50, -130, 1]]), '#7a2a24', (g) => _chuHan(g, s < 0 ? '義薄雲天' : '退隱林泉', s * 560 - 6, -h * 0.52, '#f0d98a', 54, 1), 3.6);
        kh(g, R(-120, -250, 240, 150, 3), '#6a4a30', (g) => vat(g, 'tranhcuon', 0, -104, { w: 150, h: 300, ve: 'truc' }), 0); }, '#7a4a38'),
      _vachTQ((g, w, h) => { for (const x of [-w / 4, w / 4]) _songCua(g, x, -200, 300, 250, { ngoai: (g) => { g.fillStyle = '#c9a868'; g.fillRect(x - 160, -450, 320, 260); } }); }, '#7a4a38'),
      _vachTQ((g, w, h) => { kh(g, R(-300, -460, 600, 460), '#2a1c1a', null, 4); for (const s of [-1, 1]) kh(g, R(s * 150 - 140, -452, 280, 452, 2), '#8a3028', (g) => { for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) kh(g, _e(s * 150 - 100 + i * 66, -408 + j * 92, 8), _VANG6, null, 2); }, 3.6); _go(g, -320, -488, 640, 30, '#5f2a22', 3, 3.6); }, '#7a4a38'),
      _vachTQ((g, w, h) => { for (const s of [-1, 1]) vat(g, 'tranhcuon', s * w / 4, -h + 200, { w: 136, h: 350, ve: s < 0 ? 'truc' : null }); _songCua(g, 0, -210, 250, 230, { n: 4 }); }, '#7a4a38')) },
  vat: (m) => [
    v(0, 1060, (g, q, K) => { _hop(g, K, 480, 110, 240, { mau: '#7a3a28', tren: '#9a5a38', truoc: (g, w, h) => { _go(g, -w / 2, -h, w, 16, '#5f2a22', 5, 2.8); kh(g, R(-110, -h + 22, 220, h - 40, 3), '#8a4430', (g) => _chuHan(g, '洗', 0, -h / 2 + 12, '#e9c66a', 44), 2.6); } }); }, { ten: 'banle', bong: 190 }),
    d('chaurua', 0, 1010, { y: 110, s: 1.5, bong: 0 }),
    d('luhuong', -200, 1030, { y: 110, s: 0.95, bong: 0 }), d('caynen', 200, 1030, { y: 110, s: 1, bong: 0 }),
    v(-540, 780, (g, q, K) => _banVuong(g, K, { w: 240, h: 96, d: 210, mau: '#7a4a30' }), { ten: 'ban1', bong: 150 }),
    v(560, 860, (g, q, K) => _banVuong(g, K, { w: 240, h: 96, d: 210, mau: '#6f4228' }), { ten: 'ban2', bong: 150 }),
    d('mamcom', -540, 760, { y: 96, s: 0.9, bong: 0 }), d('mamcom', 560, 840, { y: 96, s: 0.9, bong: 0 }),
    d('voruou', -760, 640, { s: 0.95, bong: 70 }), d('voruou', 790, 700, { s: 0.9, bong: 66 }),
    d('chenruou', -500, 740, { y: 96, s: 0.9, bong: 0 }), d('chenruou', 600, 820, { y: 96, s: 0.9, bong: 0 }),
    ...[-1, 1].flatMap((s) => [d('ghedau', s * 400, 640, { s: 0.95, bong: 50 }), d('ghedau', s * 700, 900, { s: 0.95, bong: 50 })]),
    v(-800, 1180, (g) => { kh(g, R(-50, -300, 100, 300, 4), '#6b4a30', null, 3.6); _go(g, -80, -300, 160, 20, '#8a5f3e', 3, 3); g.translate(0, -320); vat(g, 'dancam', 0, 0, { dai: 290 }); }, { ten: 'ancam', bong: 130 }),
    d('giakiem', 820, 1180, { s: 1.15, bong: 110 }),
    d('binhphong', -880, 420, { w: 250, h: 280, mau: '#6b2f24', bong: 60 }),
    dd('longcung', -420, 700, { y: 600, treo: 1, s: 1, khi: _MOI }), dd('longcung', 420, 700, { y: 600, treo: 1, s: 1, le: 2, khi: _MOI }),
    dd('longcung', 0, 420, { y: 620, treo: 1, s: 1.1, khi: _MOI }),
    d('donsu', 860, 480, { s: 0.9, bong: 40 }),
    v(0, 1250, (g) => _nx(g, 7, { mau: '#6f6a5c', dau: 0 }), { khi: _MOI, bong: 60, ten: 'khachxa' }),
    ...(m.cu ? [cv('chuot', 240, 430)] : [])],
  den: [{ x: -200, y: 250, z: 1010, r: 540, loai: 'nen' }, { x: 0, y: 430, z: 420, r: 900, loai: 'long' }, { x: -420, y: 400, z: 700, r: 760, loai: 'long' },
    { x: 420, y: 400, z: 700, r: 760, loai: 'long' }, { x: 0, y: 340, z: 1280, r: 1000, rong: 230, loai: 'cua', khi: ['sang', 'trua', 'chieu'], tia: [210, 250, 460] }],
  dienanh: { bui: 0.95, no: 0.13 },
  goc: { toan: { x: 0, y: 225, z: -720, f: 1240, hor: 620 }, trung: { x: -130, y: 200, z: -150, f: 1320, hor: 610 }, can: { x: 260, y: 170, z: 440, f: 1420, hor: 580 },
    ban: { x: 0, y: 290, z: 300, f: 1160, hor: 500 }, cua: { x: 90, y: 200, z: -250, f: 1240, hor: 600, huong: 1 } },
  dung: { giua: [0, 560], ban: [0, 820], trai: [-430, 620], phai: [430, 620], cua: [0, 1180], khach: [-180, 900] } });

// ================= VACH DA SAM HOI: mom da hep chia ra giua vach nui, cua hang =================
// da tu nhien: khoi tron chong len nhau, khong phai gach xay
const _daTN = (g, w, h, c = '#8a847a', seed = 3) => { const r = rng(seed); kh(g, R(-w / 2, -h, w, h), c, (g) => {
  for (let i = 0; i < 60; i++) { const x = -w / 2 + r() * w, y = -r() * h, R2 = 50 + r() * 170; g.fillStyle = _m(c, r() < 0.5 ? '#6f6960' : '#aaa49a', r() * 0.6); g.beginPath(); g.ellipse(x, y, R2, R2 * (0.4 + r() * 0.45), r(), 0, _T); g.fill(); }
  for (let i = 0; i < 20; i++) { const x = -w / 2 + r() * w, y = -r() * h; net(g, [[x, y], [x + (r() - 0.5) * 150, y + 60 + r() * 140]], 3, '#5f5952', 0.5); }
  for (let i = 0; i < 12; i++) { const x = -w / 2 + r() * w, y = -r() * h * 0.8; g.globalAlpha = 0.35; g.fillStyle = '#6f8a4a'; g.beginPath(); g.ellipse(x, y, 40 + r() * 60, 16 + r() * 22, 0, 0, _T); g.fill(); g.globalAlpha = 1; }
  g.fillStyle = lg(g, 0, -h, 0, 0, [0, '#ffffff22'], [0.55, '#00000000'], [1, '#2a202055']); g.fillRect(-w / 2, -h, w, h); }, 4.4); };
themCanh('vachda', { nhan: 'Mỏm đá trên vách núi', nhom: 'vohiep', ngoai: 1, gio: 'sang', hat: 185, xaSan: 3400, gan: 1100, troi: { nui: [190, 150, 86], nhon: 1, tuyetNui: 1 },
  san: (q, K) => { const { m, zb } = K, p = (x, z) => m.ch(x, 0, Math.max(z, m.Z + 45));
    const yb = m.ch(0, 0, zb)[1], dem = _M.gio === 'dem', chieu = _M.gio === 'chieu';
    // 1. Vuc sau: khong co san, chi co troi mo va bien may o duoi chan mom da
    q.fillStyle = lg(q, 0, yb - 1700, 0, yb + 1400, [0, dem ? '#243454' : chieu ? '#e2ac8c' : '#cdd8de'],
      [0.34, dem ? '#1b2742' : chieu ? '#b4806c' : '#a9b7c0'], [0.72, dem ? '#121c31' : chieu ? '#7a5850' : '#79868f'], [1, dem ? '#080d18' : '#424c55']);
    q.fillRect(-3200, yb - 2600, 6400, 4200);
    { const r2 = rng(61); for (let i = 0; i < 26; i++) { const yy = yb - 180 + r2() * 1200, w = 320 + r2() * 760;
        q.fillStyle = dem ? 'rgba(150,170,205,0.10)' : 'rgba(255,255,255,0.17)'; q.fill(_e(-2400 + r2() * 4800, yy, w, 36 + r2() * 46)); } }
    // 2. Mom da hep chia ra giua vuc: gan thi hep, xa thi lan vao chan vach
    const r = rng(25), zN = 620, zX = 3100;
    const P = poly(p(-470, zN), p(470, zN), p(1240, zX), p(-1240, zX));
    kh(q, P, dem ? '#565350' : '#8d8273', (g) => {
      for (let i = 0; i < 150; i++) { const [x, y, k] = p(-1200 + r() * 2400, zN + r() * (zX - zN));
        g.fillStyle = _m(dem ? '#565350' : '#8d8273', r() < 0.5 ? '#6d6659' : '#a99f8c', r() * 0.85); g.fill(_e(x, y, (16 + r() * 30) * k, (7 + r() * 9) * k)); }
      for (let i = 0; i < 9; i++) { const a = -430 + i * 108, b = -1150 + i * 290; net(g, [p(a, zN + 40), p(b, zX - 60)], 3.2, dem ? '#4a4742' : '#7b756b', 0.6); }
      for (let i = 0; i < 13; i++) { const [x, y, k] = p(-1050 + r() * 2100, zN + 420 + r() * 2000); _cb(g, x, y, k * 0.85, r, dem ? '#3f5230' : '#6f8a46'); }
    }, 5);
    // 3. Mep da vo o canh gan: vien dam + vai khoi da tut xuong vuc
    { const [xa, ya] = p(-470, zN), [xb, yb2] = p(470, zN);
      q.strokeStyle = dem ? '#2a2724' : '#5d574e'; q.lineWidth = 11; q.lineJoin = 'round';
      const q2 = new Path2D(); q2.moveTo(xa, ya);
      for (let i = 1; i <= 8; i++) { const t = i / 8, [xx, yy] = p(-470 + t * 940, zN + (i % 2 ? 48 : -34)); q2.lineTo(xx, yy); }
      q.stroke(q2);
      for (const [dx, dz, ss] of [[-660, 540, 0.8], [700, 500, 0.66], [-170, 470, 0.5]]) { const [xx, yy, kk] = p(dx, dz);
        kh(q, _e(xx, yy + 20 * kk, 96 * kk * ss, 42 * kk * ss), dem ? '#4e4b46' : '#8d867c', null, 4); } } },
  vat: (m) => [
    v(-2500, 2600, (g) => _daTN(g, 2600, 3000, '#78726a', 8), { ten: 'vachtrai' }),
    v(-700, 3250, (g) => { _daTN(g, 2500, 2500, '#847e74', 3);
      kh(g, curve([[-260, 0, 1], [-250, -280], [-150, -450], [0, -492, 1], [150, -450], [250, -280], [260, 0, 1]]), '#241c1a', (g) => { g.fillStyle = _rg(g, 0, -160, 320, [0, '#3a2e28'], [1, '#12100e']); g.fillRect(-270, -500, 540, 510); }, 5);
      for (let i = 0; i < 7; i++) net(g, [[-230 + i * 76, -500 - (i % 2) * 22], [-224 + i * 76, -452]], 3, '#6f675e', 0.6); }, { ten: 'cuahang', bong: 0 }),
    v(880, 1900, (g) => _cay(g, 'thong', { cao: 560, seed: 11 }), { ten: 'thongveo', bong: 110, lay: 0.9 }),
    v(-860, 2050, (g) => { const r = rng(31); for (let i = 0; i < 7; i++) { const x = -60 + i * 20; net(g, [[x, 0], [x + (r() - 0.5) * 50, -130 - r() * 170], [x + (r() - 0.5) * 90, -280 - r() * 190]], 3.4, '#5f7a45', 0.9);
      for (let j = 0; j < 5; j++) kh(g, _e(x + (r() - 0.5) * 70, -90 - j * 54, 11, 7, r()), '#6f8a4a', null, 1.6); } }, { ten: 'dayleo', bong: 0 }),
    d('dahoc', 960, 2150, { s: 1.5, seed: 4, bong: 120 }), d('dahoc', -1000, 1900, { s: 1.2, seed: 9, bong: 100 }), d('dahoc', 380, 2450, { s: 1.3, seed: 15, bong: 110 }),
    d('voruou', 430, 1680, { s: 0.95, bong: 70 }), d('chum', -520, 1640, { s: 0.85, mau: '#5a4436', bong: 66 }),
    v(-300, 1600, (g) => { const r = rng(7); for (let i = 0; i < 16; i++) net(g, [[-70 + r() * 140, -10 - r() * 30], [-40 + r() * 120, -40 - r() * 46]], 7, r() < 0.5 ? '#6b4a30' : '#7a5a3a', 0.95); }, { ten: 'bocui', bong: 40 }),
    d('chieurach', 700, 1560, { w: 200, h: 92, bong: 0 }), d('batsu', 790, 1540, { y: 10, s: 0.8, bong: 0 }),
    d('biada', -780, 2300, { s: 1.15, chu: '思', chu2: '過', bong: 100 }),
    dd('longcung', 200, 2250, { y: 420, treo: 1, s: 0.8, khi: _MOI }),
    cv('ung', -620, 1500, { y: 1500, bay: 1, khi: NGAY4, s: 1.1 }), cv('chim', 980, 1700, { y: 1180, bay: 1, khi: NGAY4 }),
    ...(m.cu ? [v(-640, 1740, (g) => _bui(g, { w: 220, h: 130 }))] : [])],
  den: _dem4([{ x: 330, y: 160, z: 1000, r: 520, loai: 'dau' }, { x: 0, y: 820, z: 2200, r: 1400, loai: 'trang', m: 0.8 }]),
  dienanh: { suong: 0.78, no: 0.16 },
  dong(g, t, m) { _bm(g, t, m.hor + 20, { n: 5, cach: 30, h: 104, a: 0.56, seed: 9 }); _bm(g, t * 1.3, m.hor + 132, { n: 3, cach: 44, h: 118, a: 0.36, seed: 17 }); _bm(g, t * 0.7, m.hor + 330, { n: 3, cach: 58, h: 150, a: 0.22, seed: 23 }); },
  sauSang(g, t, m) { if (_M.gio !== 'dem') _ls(g, { n: 3, x: -1200, y: -120, dai: 1200, ng: 0.46, w: 150, a: 0.2, seed: 8 }); },
  goc: { toan: { x: 0, y: 250, z: -820, f: 1100, hor: 470 }, trung: { x: -180, y: 215, z: -200, f: 1240, hor: 500 }, can: { x: -480, y: 180, z: 520, f: 1360, hor: 540 },
    thap: { x: 0, y: 72, z: 400, f: 1060, hor: 830 }, hang: { x: -80, y: 245, z: 1550, f: 1180, hor: 500 } },
  dung: { giua: [0, 760], mom: [330, 560], hang: [-80, 1900], trai: [-480, 950], phai: [480, 950] } });

// ================= HAM SAT DUOI DAY HO =================
themCanh('hamsat', { nhan: 'Hầm sắt dưới đáy hồ', nhom: 'vohiep', ngoai: 0, gio: 'dem', hat: 187,
  phong: { w: 1180, d: 900, h: 500, san: _sgach(['#52525a', '#484850', '#5d5d66'], { a: 96 }), tran: _tg('#3a3a42', { b: 58, n: 6 }),
    tuong: _g4(
      _vachSat((g, w, h) => { for (let i = 0; i < 40; i++) { const r = rng(41 + i); net(g, [[-w / 2 + 60 + (i % 10) * (w - 120) / 10, -h + 90 + Math.floor(i / 10) * 70], [-w / 2 + 78 + (i % 10) * (w - 120) / 10, -h + 126 + Math.floor(i / 10) * 70]], 2.6, '#9a9aa2', 0.75); } }),
      _vachSat((g, w, h) => { net(g, [[-w / 4, -h + 70], [-w / 4 + 10, -60]], 3.4, '#8a8a92'); for (let i = 0; i < 8; i++) kh(g, _e(-w / 4 + 6 + Math.sin(i) * 5, -h + 92 + i * 30, 13, 17), '#8a8a92', null, 3.2); }),
      _vachSat(), _vachSat()) },
  vat: (m) => [
    v(-280, 700, (g, q, K) => { for (const x of [-170, 170]) _go(g, x - 20, -110, 40, 114, '#5a5a62', 3, 3);
      kh(g, R(-216, -152, 432, 46, 3), '#6f6f78', (g) => { const r = rng(27);
        for (let i = 0; i < 30; i++) { const x = -200 + r() * 400, y = -148 + r() * 38; _chuHan(g, '吸星大法經脈逆行'[i % 8], x, y, '#9a9aa2', 17); }
        for (let i = 0; i < 9; i++) kh(g, _e(-196 + i * 48, -112, 4), '#8a8a92', null, 1.2); }, 3.4); }, { ten: 'giuongsat', bong: 110 }),
    v(-560, 1020, (g) => { net(g, [[0, -500], [8, -300]], 3.6, '#6f6f78'); for (let i = 0; i < 8; i++) kh(g, _e(8 + Math.sin(i) * 5, -288 + i * 30, 14, 18), '#8a8a92', null, 3.4);
      kh(g, _e(14, -60, 32, 24), '#8a8a92', null, 4.4); }, { ten: 'xieng' }),
    v(140, 1180, (g) => { kh(g, R(-90, -500, 180, 54, 3), '#2a2a30', (g) => { g.fillStyle = _rg(g, 0, -474, 160, [0, '#cfd8dcaa'], [1, '#cfd8dc00']); g.fillRect(-120, -520, 240, 160); }, 3.6);
      for (const x of [-56, 0, 56]) kh(g, R(x - 9, -496, 18, 48, 2), '#7a7a82', null, 2.4); }, { ten: 'lotha', bong: 0 }),
    d('batsu', 60, 620, { s: 0.95, bong: 20 }), d('chum', 470, 1050, { s: 0.75, mau: '#4a4a52', bong: 56 }),
    v(-460, 1080, (g) => { const r = rng(37); for (let i = 0; i < 14; i++) { const x = (r() - 0.5) * 220, y = -r() * 20; g.globalAlpha = 0.5; g.fillStyle = '#4f7a6a'; g.fill(_e(x, y, 28 + r() * 36, 9 + r() * 10)); } g.globalAlpha = 1; }, { ten: 'vungnuoc', bong: 0 }),
    v(520, 640, (g) => { const r = rng(43); for (let i = 0; i < 11; i++) { const x = (r() - 0.5) * 140; net(g, [[x, 0], [x + (r() - 0.5) * 30, -40 - r() * 70]], 3, '#4f6a52', 0.8); } }, { ten: 'reusan', bong: 0 }),
    v(-520, 640, (g) => { net(g, [[-20, -8], [26, -30]], 5, '#8a8a92'); kh(g, poly([26, -30], [52, -44], [46, -22]), '#9a9aa2', null, 2.4); }, { ten: 'manhsat', bong: 14 }),
    d('caynen', 230, 1120, { s: 0.8, le: 2, bong: 30 }),
    v(-120, 1200, (g) => { kh(g, R(-150, -470, 300, 40, 2), '#4a4a52', null, 3.2); for (let i = 0; i < 24; i++) net(g, [[-140 + i * 12, -430], [-136 + i * 12, -360]], 3, '#b5a472', 0.8); }, { ten: 'vachdem', bong: 0 }),
    ],
  den: [{ x: 140, y: 470, z: 1170, r: 900, loai: 'trang', m: 0.55 }, { x: 230, y: 120, z: 1110, r: 360, loai: 'nen' }],
  dienanh: { bui: 0.8, no: 0.06, mau: 0.5 },
  goc: { toan: { x: 0, y: 210, z: -560, f: 1200, hor: 600 }, trung: { x: -140, y: 190, z: -120, f: 1300, hor: 590 }, can: { x: 220, y: 160, z: 340, f: 1420, hor: 570 },
    giuong: { x: -280, y: 180, z: 180, f: 1260, hor: 560 }, lo: { x: 140, y: 300, z: 600, f: 1120, hor: 440 } },
  dung: { giua: [0, 560], giuong: [-280, 620], goc: [420, 700], trai: [-380, 700], phai: [380, 760] } });

// ================= NGO TRUC: duong nho hai ben truc, nha co manh truc =================
themCanh('ngotruc', { nhan: 'Ngõ trúc ven thành', nhom: 'vohiep', ngoai: 1, gio: 'chieu', hat: 189, xaSan: 3400, gan: 900, troi: { nui: 0 },
  san: _sd('#b9946a', { co: 0.6, seed: 9 }),
  trenSan(q, { p, m }) { _dm(q, p, [[-60, 2600, 320], [0, 1500, 340], [-40, 700, 360], [20, -200, 380]], '#c4a074');
    const r = rng(29); for (let i = 0; i < 50; i++) { const [x, y, s] = p((r() - 0.5) * 2200, 200 + r() * 1800); _cb(q, x, y, s, r, '#6f8a46'); }
    if (m.tiet === 'mua') _vung(q, m, rng(8), 6); },
  vat: (m) => [
    ...[-1, 1].flatMap((s) => [0, 1, 2, 3].map((i) => v(s * (760 + i * 90), 900 + i * 620, (g) => _lt(g, 520 + i * 70, { cao: 700 + i * 90, seed: s * 7 + i }), { ten: 'truc' + s + i, bong: 90, lay: 1 }))),
    v(-620, 1450, (g) => { kh(g, R(-420, -340, 840, 340), '#d8cfba', (g) => { _tda(g, 840, 340, '#d8cfba', { seed: 12 }); g.fillStyle = '#00000018'; g.fillRect(-420, -80, 840, 80); }, 4);
      g.translate(0, -334); _mai2(g, 900, 84, { loai: 'amduong', dinh: 0.95, mau: '#6a6b6e' }); }, { ten: 'tuongvoi' }),
    v(-180, 1420, (g) => { for (const x of [-150, 150]) _cot(g, x, 330, 34, '#5f3a28'); _go(g, -186, -340, 372, 32, '#5f3a28', 4, 3.6);
      g.save(); g.translate(0, -356); _mai2(g, 420, 80, { loai: 'amduong', cong: 1, dinh: 0.82, mau: '#6a6b6e' }); g.restore();
      kh(g, R(-96, -330, 192, 56, 2), '#2f4a6a', (g) => _chuHan(g, '竹巷', 0, -292, '#e9c66a', 40), 3.4); }, { ten: 'congnho', bong: 120 }),
    v(-180, 1900, (g, q, K) => { const r = rng(33);
      kh(g, R(-230, -330, 460, 330, 2), '#7a6a4e', (g) => { for (let i = 0; i < 46; i++) net(g, [[-220 + i * 9.6, -326], [-220 + i * 9.6, -6]], 4.6, i % 2 ? '#8a7a56' : '#9a8a64', 0.9);
        for (let j = 0; j < 7; j++) net(g, [[-230, -300 + j * 44], [230, -300 + j * 44]], 3, '#6a5a3e', 0.8);
        g.fillStyle = '#1c1a18aa'; g.fillRect(-230, -330, 460, 330); void r; }, 4);
      _go(g, -246, -356, 492, 26, '#5f3a28', 3, 3.2); }, { ten: 'manhtruc', bong: 0 }),
    v(-180, 2050, (g) => { g.globalAlpha = 0.42; g.save(); g.translate(0, -120); g.scale(0.9, 0.9); vat(g, 'dancam', 0, 0, { dai: 260, mau: '#2f2620' }); g.restore(); g.globalAlpha = 1; }, { ten: 'bongcam', bong: 0 }),
    d('chum', 160, 1200, { s: 0.95, mau: '#5a4436', bong: 70 }), d('chausu', 320, 980, { s: 0.9, bong: 56 }),
    v(330, 940, (g) => { vat(g, 'chausu', 0, 0, {}); g.translate(0, -54); _cay(g, 'tre', { cao: 190, n: 5, seed: 4 }); }, { ten: 'chaulan', bong: 54 }),
    d('thanhgieng', 820, 1750, { s: 1, bong: 100 }),
    v(-420, 1150, (g) => { for (let i = 0; i < 5; i++) kh(g, R(-170 - i * 10, -18 - i * 20, 340 + i * 20, 21, 1), _s('#b0a99c', i * 0.02), null, 3); }, { ten: 'bacda', bong: 40 }),
    _tr(760, 2600, 'lieu', { cao: 760 }), _tr(-920, 2900, 'lieu', { cao: 700, lay: 1 }),
    dd('longcung', -300, 1420, { y: 300, treo: 1, s: 0.75, khi: _MOI }),
    cv('chim', 420, 1800, { y: 760, bay: 1, khi: NGAY4 }), cv('buom', -260, 1000, { y: 230, bay: 1, khi: NGAY4 }),
    ...(m.cu ? [v(260, 1300, (g) => _bui(g, { w: 240, h: 150 })), d('gachvun', -400, 1250, { w: 220, h: 60 })] : [])],
  den: _dem4([{ x: -300, y: 150, z: 1410, r: 520, loai: 'long' }, { x: -180, y: 180, z: 1880, r: 560, loai: 'dau' }]),
  dienanh: { suong: 0.55, bui: 0.9, no: 0.12 },
  sauSang(g, t, m) { if (_M.gio !== 'dem') _ls(g, { n: 4, x: 900, y: -140, dai: 1100, ng: -0.4, w: 130, a: 0.22, seed: 11 }); },
  goc: { toan: { x: 0, y: 220, z: -620, f: 1120, hor: 600 }, trung: { x: -140, y: 195, z: 60, f: 1240, hor: 610 }, can: { x: -420, y: 165, z: 700, f: 1380, hor: 590 },
    thap: { x: 0, y: 70, z: 460, f: 1060, hor: 840 }, hien: { x: -180, y: 215, z: 1180, f: 1200, hor: 540 } },
  dung: { giua: [0, 700], ngo: [0, 1100], manh: [-180, 1600], trai: [-420, 900], phai: [420, 900] } });

// Tap 6: them noi vao ban do Trung Hoa
Object.assign(NOI_TQ, { 'Phúc Châu': [119.3, 26.1], 'Phúc Kiến': [118.0, 26.0], 'Hành Sơn': [112.7, 27.3], 'Hoa Sơn': [110.1, 34.5],
  'Lạc Dương': [112.4, 34.7], 'Hàng Châu': [120.2, 30.3], 'Tung Sơn': [113.0, 34.5], 'Hằng Sơn': [113.7, 39.7],
  'Thái Sơn': [117.1, 36.3], 'Tứ Xuyên': [104.1, 30.7], 'Hắc Mộc Nhai': [114.5, 37.5], 'Hồ Nam': [112.0, 27.6] });

// Thu chu Han co trien do (thutrien cua pack ghi nien hieu Gia Long cua Viet Nam, khong dung cho truyen Trung Hoa)
themVatGan('thuhan', 'Thư chữ Hán có triện đỏ', 'giay', (g, o = {}) => {
  const c = o.mau || '#eadbb4', cot = o.cot || ['日月神教', '限一月內', '歸順本座', '否則盡滅'];
  kh(g, poly([-300, -230], [296, -240], [304, 226], [-296, 236]), c, (g) => {
    const r = rng(5);
    for (let i = 0; i < 150; i++) { const x = -300 + r() * 600, y = -240 + r() * 476; net(g, [[x, y], [x + 20, y + (r() - 0.5) * 10]], 1.6, r() < 0.5 ? '#c4ad7c' : '#fff6dc', 0.55); }
    for (let i = 0; i < cot.length; i++) { const x = 206 - i * 128;
      for (let j = 0; j < cot[i].length; j++) _chuHan(g, cot[i][j], x, -156 + j * 104, i ? '#3a2a22' : '#5a2a22', 86, 1); }
    kh(g, R(-258, 96, 118, 118, 6), '#b43228', (g) => { g.strokeStyle = '#f0d8c0'; g.lineWidth = 7; g.strokeRect(-240, 114, 82, 82);
      for (let i = 0; i < 4; i++) _chuHan(g, '令'[0], -220 + (i % 2) * 42, 140 + ((i / 2) | 0) * 42, '#f6e4d4', 38, 1); }, 5);
  }, 10);
  for (const y of [-120, 10, 140]) net(g, [[-298, y], [300, y + 4]], 2.2, '#c9b485', 0.5);
});

// Bi kip co the doi ten sach (bikip trong pack gan cung chu '九陰真經', khong dung lai duoc)
themVatGan('kiempho', 'Bí kíp võ công, tên sách đổi được', 'giay', (g, o = {}) => {
  const cu = o.tt && o.tt !== 'moi', chu = o.chu || '辟邪劍譜', bia = o.bia || '#8a3a2c';
  kh(g, R(-260, -354, 520, 708, 10), cu ? '#c4ab76' : '#d9c28a', (g) => {
    kh(g, R(-229, -322, 458, 645, 6), cu ? '#dccfa4' : '#efe2b8', (g) => {
      const r = rng(31);
      for (let i = 0; i < 180; i++) { const x = -229 + r() * 458, y = -322 + r() * 645; net(g, [[x, y], [x + 12, y + 2]], 1.3, r() < 0.5 ? '#cdbb90' : '#e8dab2', 0.5); }
    }, 8);
    for (let i = 0; i < chu.length; i++) _chuHan(g, chu[i], 0, -170 + i * 112, '#5a3a2a', 104, 1);
    for (let i = 0; i < 6; i++) kh(g, _e(-234, -286 + i * 114, 10), '#8a6a3a', null, 5);
    if (cu) { g.fillStyle = '#8a6a4a22'; g.fillRect(-260, -354, 520, 708); kh(g, _e(176, 250, 46, 30), '#c0a878', null, 3); }
  }, 12);
  kh(g, R(-276, -354, 36, 708, 6), bia, null, 9);
});

// ===== Phong cach: bo lop mo cua "chat dien anh" =====
// Suong theo chieu sau ve mot dai trang vat ngang khung o duong chan troi: no lam nhoe bia da,
// mai nha va ca hang nguoi dung phia sau. No sang (bloom) thi lam ca khung mem nhu bi lam mo.
// Chu kenh bo han hai lop nay. Giu mau phim va bui sang vi chung khong gay mo.
DIENANH.suong = 0; DIENANH.no = 0;

// ===== Tap 6: dan nhan vat Tieu Ngao Giang Ho, dung rieng de khan gia nhan ra (Luat vang 4) =====
// Nguon va net dac thu cua tung nguoi ghi o references/tu-lieu-hinh.md, muc "Dan nhan vat Tieu Ngao Giang Ho".
// Moi vai mot to hop khuon mat rieng (mat/kmat/kmay khong trung nhau), mot mau ao rieng,
// va phan lon co mot vat luon mang theo — de o co nho tren dien thoai van phan biet duoc.

// Ho lo ruou deo ben hong, buoc day qua that lung (Lenh Ho Xung).
themPhu('holoben', (g, v, bo, c, o) => { if (c.lung) return; const x = 34 + (v.vaiR || 0) * 0.3, y = 58, m = o.mau || '#b9833c';
  net(g, [[x - 14, y - 18], [x - 2, y - 6]], 4, INK); net(g, [[x - 14, y - 18], [x - 2, y - 6]], 2, '#6a4a2a');
  kh(g, curve([[x, y - 8, 1], [x + 9, y - 2], [x + 8, y + 8], [x + 14, y + 17], [x + 12, y + 30], [x, y + 36, 1], [x - 12, y + 30], [x - 14, y + 17], [x - 8, y + 8], [x - 9, y - 2]]), m, (g) => {
    g.save(); g.globalAlpha *= 0.5; g.fillStyle = sang(m, 0.5); g.fill(ell(x - 4, y + 18, 4, 7)); g.restore();
    net(g, [[x - 9, y + 7], [x + 9, y + 7]], 2.4, toi(m, 0.3), 0.8); }, 3.2);
  kh(g, R(x - 5, y - 14, 10, 7, 2), '#6a4a2a', null, 2.4); });

// 1. Lenh Ho Xung — ao vai trang nga bac mau, ho lo ruou ben hong, mat dai vuong may kiem moi mong (nguyen tac).
themVai('xung', { kmieng: 'mong', mui: 'cao', nhom: N4, nhan: 'Lệnh Hồ Xung', nuoc: 'Trung Quốc, giang hồ', tuoi: 23, da: 1,
  mat: 'vuongmem', kmat: 'dai', kmay: 'kiem', tocC: '#2a2024', toc: { sau: 'buidinh', truoc: 'chainguoc' }, tuthe: 'uongho', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#e8e2d0', ve: '#bdb29a', lot: '#f8f4e8', dai: 118 },
    that: that4('#8a7a5a', 8), duoi: { k: 'quan', mau: '#d8d0bc' }, chan: GIAY4, phu: [{ k: 'holoben' }], dau: { mu: 'khong' } },
  rach: { ao: { k: 'giao', tay: 'thuong', mau: '#b5ad9a', ve: '#8e8673', lot: '#e4dece', dai: 114 },
    that: that4('#6a5a44', 7), duoi: { k: 'quan', mau: '#b0a894' }, chan: { k: 'dat' }, phu: [{ k: 'holoben' }], dau: { mu: 'khong' } },
  le: { ao: { k: 'vien', tay: 'thung', mau: '#f1ece0', ve: '#9ab0a8', lot: '#f8f4e8', dai: 138, thung: 46 },
    that: that4('#7a8a84', 9), duoi: QT4, chan: UNG4, phu: [{ k: 'holoben' }], dau: { mu: 'khong' } } } });

// 2. Nhac Bat Quan — "Quan tu kiem": thu sinh thanh sam rong, quat xep, rau nam chom (ngu lieu truong tu).
themVai('quan', { kmieng: 'nho', mui: 'nho', nhom: N4, nhan: 'Nhạc Bất Quần', nuoc: 'Trung Quốc, giang hồ', tuoi: 50, da: 0,
  mat: 'dai', kmat: 'sup', kmay: 'thang', rau: 'bachom', tocC: '#352b32', toc: { sau: 'traidao', truoc: 'chainguoc' },
  tuthe: ['camvat', { vat: 'quatgiay', x: 44, y: 30, r: -0.2 }], bo: {
  thuong: { ao: { k: 'giao', tay: 'thung', mau: '#4e6f62', ve: '#33504a', lot: '#f1ece0', dai: 142, thung: 50 },
    that: that4('#2f4a44', 8), duoi: QT4, chan: GIAY4, dau: { mu: 'khandaosi', muC: '#5f8578' } },
  le: { ao: { k: 'vien', tay: 'thung', mau: '#f3eee2', ve: '#4e6f62', lot: '#f8f4e8', dai: 148, thung: 54, van: 'may', vanC: '#cfd8d2' },
    that: that4('#4e6f62', 9), duoi: QT4, chan: UNG4, dau: { mu: 'khandaosi', muC: '#4e6f62' } } } });

// 3. Lam Binh Chi — cong tu nha giau: cam y luc dau, ao xam de tu Hoa Son, cuoi cung chau ngoc va mat mu.
themVai('chi', { kmieng: 'chumchim', mui: 'be', nhom: N4, nhan: 'Lâm Bình Chi', nuoc: 'Trung Quốc, giang hồ', tuoi: 19, da: 0,
  mat: 'nhon', kmat: 'to', kmay: 'caocong', tocC: '#241c22', toc: { sau: 'buidinh', truoc: 'regiua' }, tuthe: 'thukiem', bo: {
  cam: { ao: { k: 'giao', tay: 'thung', mau: '#3f6a9a', ve: '#27486f', lot: '#f6efe0', dai: 120, thung: 38, van: 'may', vanC: '#8fc0e0' },
    that: that4('#d9b04a', 8), duoi: { k: 'quan', mau: '#e9dcc0' }, chan: GIAY4, dau: { mu: 'khong' } },
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#9aa0a8', ve: '#6f7680', lot: '#f1ece0', dai: 116 },
    that: that4('#4a4038', 7), duoi: { k: 'quan', mau: '#e6dfcc' }, chan: GIAY4, dau: { mu: 'khong' } },
  thu: { ao: { k: 'giao', tay: 'thung', mau: '#f6f2e8', ve: '#c9b06a', lot: '#f8f4e8', dai: 120, thung: 40, van: 'may', vanC: '#e0cf9a' },
    that: that4('#c9b06a', 8), duoi: { k: 'quan', mau: '#efe8d8' }, chan: GIAY4, dau: { mu: 'khong' } } } });

// 4. Luu Chinh Phong — nguyen tac ta "thap beo, trong nhu mot ong phu ho"; me am luat, thoi ong tieu.
themVai('luu', { kmieng: 'day', mui: 'nho', nhom: N4, nhan: 'Lưu Chính Phong', nuoc: 'Trung Quốc, giang hồ', tuoi: 52, da: 1,
  mat: 'tron', kmat: 'ti', kmay: 'ngan', rau: 'camchi', tocC: '#463c42', dang: 'dam', toc: { sau: 'traidao', truoc: 'chainguoc' },
  tuthe: 'thoitieu', bo: {
  thuong: { ao: { k: 'giao', tay: 'thung', mau: '#a8703e', ve: '#7c4e2a', lot: '#f1ece0', dai: 130, thung: 46 },
    that: that4('#5a3a28', 9), duoi: QT4, chan: GIAY4, dau: { mu: 'dongpha', muC: '#5a3a28' } },
  le: { ao: { k: 'vien', tay: 'thung', mau: '#8f3f36', ve: '#f6efe0', lot: '#f6efe0', dai: 136, thung: 52, van: 'may', vanC: '#d9a06a' },
    that: that4('#d9b04a', 10), duoi: QT4, chan: UNG4, dau: { mu: 'dongpha', muC: '#5a2a24' } } } });

// 5. Nham Nga Hanh — nguyen tac ta "nguoi rat cao, mat trang bech den dang so, may mat thanh tu".
themVai('hanh', { kmieng: 'mong', mui: 'khoam', nhom: N4, nhan: 'Nhậm Ngã Hành', nuoc: 'Trung Quốc, Nhật Nguyệt Thần Giáo', tuoi: 60,
  da: '#ece1d6', mat: 'gocao', kmat: 'sau', kmay: 'ram', rau: 'camchi', tocC: '#241e26', toc: { sau: 'buidinh', truoc: 'chainguoc' },
  tuthe: 'khoanhtay', bo: {
  thuong: { ao: { k: 'giao', tay: 'thung', mau: '#262230', ve: '#15121c', lot: '#4a2430', dai: 134, thung: 46 },
    that: that4('#a5322a', 9), duoi: { k: 'quan', mau: '#2e2a38' }, chan: UNG4, dau: { mu: 'khong' } },
  le: { ao: { k: 'vien', tay: 'thung', mau: '#1b1824', ve: '#d9b04a', lot: '#4a2430', dai: 146, thung: 54, van: 'may', vanC: '#8a3a46' },
    that: that4('#a5322a', 11, 76), duoi: { k: 'quan', mau: '#262230' }, chan: UNG4, dau: { mu: 'khong' } } } });

// 6. Nham Doanh Doanh — nguyen tac: "ao xanh luc nhat, tram vang vong ngoc", da trang; danh dan cam sau rem truc.
themVai('doanh', { kmieng: 'nho', mui: 'nhon', nhom: N4, nhan: 'Nhậm Doanh Doanh', nuoc: 'Trung Quốc, Nhật Nguyệt Thần Giáo', nu: 1,
  tuoi: 22, da: '#fbe9d8', mat: 'xoan', kmat: 'hat', kmay: 'laLieu', moi: '#b03a44', tocC: '#1f1a20',
  toc: { sau: 'buidinh', truoc: 'regiua' }, tuthe: 'gaycam', bo: {
  thuong: { ao: { k: 'giao', tay: 'thung', mau: '#aecfa6', ve: '#7ba87a', lot: '#f4f8f0', dai: 98, thung: 38 },
    that: that4('#7ba87a', 6, 64), duoi: { k: 'vay', mau: '#eaf2e4', dai: 6, xep: 11, no: 1.1, gau: '#7ba87a' },
    chan: { k: 'giay', mau: '#cfd8c8' }, dau: { mu: 'khong', tram: 'vang' } },
  le: { ao: { k: 'giao', tay: 'thung', mau: '#6f9a74', ve: '#4a7452', lot: '#f4f8f0', dai: 100, thung: 40, van: 'may', vanC: '#aecfa6' },
    that: that4('#d9b04a', 6, 64), duoi: { k: 'vay', mau: '#dfeada', dai: 6, xep: 11, no: 1.08 },
    chan: { k: 'giay', mau: '#4a4038' }, dau: { mu: 'khong', tram: 'vang' } } } });

// 7. Dien Ba Quang — "Van ly doc hanh", dam tac, khinh cong cao, binh khi la don dao.
themVai('dien', { kmieng: 'rong', mui: 'hech', nhom: N4, nhan: 'Điền Bá Quang', nuoc: 'Trung Quốc, giang hồ', tuoi: 35, da: 3,
  mat: 'tamgiac', kmat: 'ti', kmay: 'xech', rau: 'ria', tocC: '#2a2228', toc: { sau: 'buidinh', truoc: 'chainguoc' },
  tuthe: ['camvat', { vat: 'daodon', x: 48, y: 26, r: -0.3 }], bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#b8914e', ve: '#8a6632', lot: '#2a2228', dai: 110 },
    that: that4('#2a2228', 9), duoi: { k: 'quan', mau: '#6f5a3a' }, chan: GIAY4, dau: { mu: 'khanbuoc', muC: '#a5322a' } },
  dem: { ao: { k: 'giao', tay: 'thuong', mau: '#4a4030', ve: '#2e2820', lot: '#1f1a18', dai: 110 },
    that: that4('#17141c', 9), duoi: { k: 'quan', mau: '#3a3328' }, chan: GIAY4, dau: { mu: 'khanbit', muC: '#2a2630' } } } });

// 8. Nhac Linh San — con gai Nhac Bat Quan, nu de tu Hoa Son: ao xanh phan, dai hong, hai bui toc buoc day do.
// Khong co mo ta ngoai hinh trong nguyen tac; bo nay la dung cho truyen.
themVai('san', { kmieng: 'chumchim', mui: 'be', nhom: N4, nhan: 'Nhạc Linh San', nuoc: 'Trung Quốc, giang hồ', nu: 1, tuoi: 18,
  da: '#fae2cc', mat: 'trebau', kmat: 'to', kmay: 'cum', moi: '#c25a4e', tocC: '#2a2228', toc: { sau: 'haibui', truoc: 'regiua' },
  tuthe: 'thukiem', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#cfe0ea', ve: '#8fb0c4', lot: '#f6efe0', dai: 94 },
    that: that4('#e08a9a', 6, 60), duoi: { k: 'vay', mau: '#eef3f6', dai: 6, xep: 9, no: 1.06 },
    chan: { k: 'giay', mau: '#8a7a68' }, dau: { mu: 'khong', tram: 'hoa' } },
  cuoi: { ao: { k: 'giao', tay: 'thung', mau: '#e4a8b4', ve: '#c07486', lot: '#f8f4e8', dai: 96, thung: 36 },
    that: that4('#c07486', 6, 60), duoi: { k: 'vay', mau: '#f6e6ea', dai: 6, xep: 10, no: 1.08 },
    chan: { k: 'giay', mau: '#a06a70' }, dau: { mu: 'khong', tram: 'hoa' } } } });

// 9. Huong Van Thien — Quang minh ta su, biet hieu "Thien vuong lao tu", tinh hao sang, vai rong.
// Nguyen tac khong ta ngoai hinh; bo den vien bac va rau quai ham la dung cho truyen.
themVai('huong', { kmieng: 'rong', mui: 'tet', nhom: N4, nhan: 'Hướng Vấn Thiên', nuoc: 'Trung Quốc, Nhật Nguyệt Thần Giáo', tuoi: 44,
  da: 2, mat: 'vuongco', kmat: 'loi', kmay: 'cum', rau: 'vuongria', tocC: '#1f1a20', dang: 'dam',
  toc: { sau: 'buidinh', truoc: 'chainguoc' }, tuthe: 'chapsau', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#2e2a38', ve: '#17141c', lot: '#8a8694', dai: 122, van: 'may', vanC: '#6f6a80' },
    that: that4('#8a8694', 9), duoi: { k: 'quan', mau: '#3a3444' }, chan: UNG4, dau: { mu: 'khanbuoc', muC: '#17141c' } },
  le: { ao: { k: 'vien', tay: 'thung', mau: '#1f1c28', ve: '#b8b2c4', lot: '#4a2430', dai: 140, thung: 48, van: 'may', vanC: '#6f6a80' },
    that: that4('#a5322a', 10), duoi: { k: 'quan', mau: '#2e2a38' }, chan: UNG4, dau: { mu: 'khanbuoc', muC: '#17141c' } } } });

// 10. Nghi Lam — ni co phai Hang Son: ao tham rong, thanh tu khong son phan (Nghe Khuong binh), trang hat.
themVai('nghi', { kmieng: 'mong', mui: 'nhon', nhom: N4, nhan: 'Nghi Lâm', nuoc: 'Trung Quốc, Hằng Sơn', nu: 1, tuoi: 17,
  da: '#fbe9d8', mat: 'tronco', kmat: 'trontho', kmay: 'thua', moi: '#c08078', toc: { sau: 'troc', truoc: 'khong' },
  tuthe: 'niemchu', bo: {
  thuong: { ao: { k: 'giao', tay: 'thung', mau: '#b9b4a8', ve: '#938e82', lot: '#eee9dc', dai: 126, thung: 46 },
    that: that4('#938e82', 7, 66), duoi: { k: 'quan', mau: '#a8a398' }, chan: GIAY4, phu: [{ k: 'chuoiso' }], dau: { mu: 'khong' } },
  le: { ao: { k: 'vien', tay: 'thung', mau: '#e8e2d4', ve: '#b9b4a8', lot: '#f6f2e8', dai: 130, thung: 50 },
    that: that4('#c4a86a', 7, 66), duoi: { k: 'quan', mau: '#d8d2c4' }, chan: GIAY4, phu: [{ k: 'chuoiso' }], dau: { mu: 'khong' } } } });

// 11. Ta Lanh Thien — chuong mon Tung Son, Han Bang Chan Khi: ao den anh thep, lanh. Cuoi truyen bi dam mu hai mat.
themVai('ta', { kmieng: 'nho', mui: 'khoam', nhom: N4, nhan: 'Tả Lãnh Thiền', nuoc: 'Trung Quốc, Tung Sơn', tuoi: 54, da: 1,
  mat: 'moc', kmat: 'motmi', kmay: 'kiem', rau: 'dai', tocC: '#2a2630', toc: { sau: 'traidao', truoc: 'chainguoc' },
  tuthe: 'khoanhtay', bo: {
  thuong: { ao: { k: 'giao', tay: 'thung', mau: '#39404c', ve: '#232832', lot: '#cfd8dc', dai: 136, thung: 46 },
    that: that4('#17141c', 9), duoi: { k: 'quan', mau: '#2e343e' }, chan: UNG4, dau: { mu: 'khandaosi', muC: '#232832' } },
  le: { ao: { k: 'vien', tay: 'thung', mau: '#232832', ve: '#8fa8b0', lot: '#cfd8dc', dai: 146, thung: 52, van: 'may', vanC: '#4e5a6a' },
    that: that4('#8fa8b0', 10), duoi: { k: 'quan', mau: '#39404c' }, chan: UNG4, dau: { mu: 'khandaosi', muC: '#17141c' } } } });

// 12. Khuc Duong — truong lao Nhat Nguyet Than Giao, me am luat, luon om cay co cam bay day.
themVai('khuc', { kmieng: 'chumchim', mui: 'cao', nhom: N4, nhan: 'Khúc Dương', nuoc: 'Trung Quốc, Nhật Nguyệt Thần Giáo', tuoi: 66,
  da: 1, mat: 'det', kmat: 'cup', kmay: 'thua', rau: 'bachomdai', tocC: '#cfc8c2', dang: 'gay',
  toc: { sau: 'traidao', truoc: 'chainguoc' }, tuthe: 'gaycam', bo: {
  thuong: { ao: { k: 'giao', tay: 'thung', mau: '#3c5570', ve: '#263c54', lot: '#eee9dc', dai: 134, thung: 46 },
    that: that4('#8a3a36', 8), duoi: QT4, chan: GIAY4, dau: { mu: 'dongpha', muC: '#263c54' } },
  le: { ao: { k: 'vien', tay: 'thung', mau: '#263c54', ve: '#d9b04a', lot: '#eee9dc', dai: 140, thung: 50, van: 'may', vanC: '#5a7a98' },
    that: that4('#a5322a', 9), duoi: QT4, chan: UNG4, dau: { mu: 'dongpha', muC: '#1c2c40' } } } });

// 13. Lam Chan Nam — tong tieu dau Phuc Oai Tieu Cuc: ao tieu su nau, khan chit, deo dao di ap tai.
themVai('lam', { kmieng: 'rong', mui: 'tet', nhom: N4, nhan: 'Lâm Chấn Nam', nuoc: 'Trung Quốc, Phúc Châu', tuoi: 45, da: 2,
  mat: 'vuong', kmat: 'dai', kmay: 'ram', rau: 'dai', tocC: '#2e2620', toc: { sau: 'buidinh', truoc: 'chainguoc' },
  tuthe: ['camvat', { vat: 'daodon', x: 46, y: 30, r: -0.15 }], bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#8a6a44', ve: '#5f462c', lot: '#efe6d2', dai: 118 },
    that: that4('#4a3a2c', 9), duoi: { k: 'quan', mau: '#c4b492' }, chan: GIAY4, phu: [{ k: 'khanvat', mau: '#a5322a' }], dau: { mu: 'khanbuoc', muC: '#5f462c' } },
  rach: { ao: { k: 'giao', tay: 'thuong', mau: '#7a6248', ve: '#53402c', lot: '#ded5bf', dai: 116 },
    that: that4('#43362a', 8), duoi: { k: 'quan', mau: '#ad9f82' }, chan: { k: 'dat' }, dau: { mu: 'khong' } } } });

// 14. Phi Ban — cao thu phai Tung Son, nguoi cam Ngu Nhac Lenh Ky di ep nguoi khac.
// Nguyen tac khong ta ngoai hinh; vam vo va ao den Tung Son la dung cho truyen.
themVai('phi', { kmieng: 'day', mui: 'be', nhom: N4, nhan: 'Phí Bân', nuoc: 'Trung Quốc, Tung Sơn', tuoi: 42, da: 3,
  mat: 'hamban', kmat: 'loi', kmay: 'xech', rau: 'de', tocC: '#241e22', dang: 'dam',
  toc: { sau: 'buidinh', truoc: 'chainguoc' }, tuthe: ['camvat', { vat: 'colenh', x: 50, y: 10, r: -0.1 }], bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#7c828c', ve: '#555b66', lot: '#e8eef0', dai: 120 },
    that: that4('#17141c', 10), duoi: { k: 'quan', mau: '#6a7078' }, chan: UNG4, dau: { mu: 'khanbuoc', muC: '#2e323a' } },
  le: { ao: { k: 'vien', tay: 'thung', mau: '#2e323a', ve: '#8fa8b0', lot: '#cfd8dc', dai: 134, thung: 44 },
    that: that4('#8fa8b0', 10), duoi: { k: 'quan', mau: '#4a4e58' }, chan: UNG4, dau: { mu: 'khandaosi', muC: '#2e323a' } } } });

// 15. Phong Thanh Duong — nguyen tac: lan dau lo dien bit vai xanh chi ho doi mat, nguoi gay cao, ao bao xanh;
//     bo che mat ra la lao rau trang ao xanh, "mat nhu giay vang".
themVai('phong', { kmieng: 'mong', mui: 'khoam', nhom: N4, nhan: 'Phong Thanh Dương', nuoc: 'Trung Quốc, Hoa Sơn', tuoi: 80,
  da: '#e9cf9e', mat: 'tranvat', kmat: 'sup', kmay: 'laLieu', rau: 'bachomdai', tocC: '#d6d0ca', dang: 'gay',
  toc: { sau: 'roi', truoc: 'chainguoc' }, tuthe: 'chonggay', bo: {
  thuong: { ao: { k: 'giao', tay: 'thung', mau: '#5a7088', ve: '#3c5066', lot: '#e4e0d0', dai: 140, thung: 48 },
    that: that4('#3c5066', 7), duoi: QT4, chan: { k: 'dep' }, dau: { mu: 'khong' } },
  bit: { ao: { k: 'giao', tay: 'thung', mau: '#4e6478', ve: '#32465a', lot: '#dcd8c8', dai: 140, thung: 48 },
    that: that4('#32465a', 7), duoi: QT4, chan: { k: 'dep' }, dau: { mu: 'khanbit', muC: '#32465a' } } } });

// ===== Tap 8 "Gia Nhu Toi La Kieu Phong" (Thien Long Bat Bo, Kim Dung) =====
// Can cu ghi o references/tu-lieu-hinh.md, muc "Dan nhan vat Thien Long Bat Bo".
//  - Ngoai hinh Kieu Phong theo nguyen tac: "than tai khoi vi, nong mi dai nhan, cao ti khoat khau,
//    mot khuon mat chu quoc vuong" (zh.wikipedia muc 萧峰, dan nguyen van).
//  - Hinh dau soi xanh tren nguc: nguyen van truyen "tu luong tam tue thoi... bien thay tu ky nguc
//    khau thich trac zhe ge thanh lang chi thu" (bai 吴钩 tren rujiazg, dan nguyen van).
//    Tuc xam dau soi cua nguoi Khiet Dan la Kim Dung dung ra, su Khiet Dan khong chep.
//  - Toc nguoi Khiet Dan (kontou / khon pho): cao giua dinh, de hai mang toc hai ben thai duong,
//    theo mo ta ve tuc toc cua nguoi Khiet Dan. Mau ao, dang ao: dung cho truyen.
//  - Giap linh Bac Tong: giap vay sat phu ao do, mu tru chom nhon co tua do. Dung lai vay giap
//    da ve o tap 2, doi mu rieng cho dung thoi Tong.

// --- hinh dau soi xanh tren nguc, he ra o vat ao (dau nhan dien suot doi cua Kieu Phong) ---
themPhu('soinguc', (g, v, bo, c, o) => { if (c.lung) return; const x = -5, y = 28, s = (o.s || 1) * 1.15, m = o.mau || '#9aa1a8';
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= o.mo || 0.95;
  // dau soi nhin thang: hai tai nhon, mom chu V, mat xech — dau hieu nguoi Khiet Dan
  kh(g, poly([-15, -10], [-21, -26], [-6, -18]), _t(m, 0.18), null, 2.2);
  kh(g, poly([15, -10], [21, -26], [6, -18]), _t(m, 0.18), null, 2.2);
  kh(g, curve([[-16, -8], [-12, -18], [0, -21], [12, -18], [16, -8], [11, 6], [0, 16], [-11, 6]]), m, (g) => {
    kh(g, poly([-10, -4], [-3, -2], [-9, 2]), '#2a2420', null, 0); kh(g, poly([10, -4], [3, -2], [9, 2]), '#2a2420', null, 0);
    kh(g, curve([[-5, 4], [0, 2], [5, 4], [0, 11]]), _s(m, 0.3), null, 1.6);
    kh(g, _e(0, 7, 2.6, 2), '#2a2420', null, 0);
    net(g, [[-9, 10], [-2, 9]], 1.3, _t(m, 0.3), 0.8); net(g, [[9, 10], [2, 9]], 1.3, _t(m, 0.3), 0.8); }, 2.4);
  g.restore(); });

// --- chin cai tui vai khau chong nhau sau lung nguoi an may (cap bac trong Cai Bang) ---
themPhu('tui9', (g, v, bo, c, o) => { const n = Math.max(1, Math.min(9, o.n == null ? 9 : o.n)), m = o.mau || '#8a7a5a';
  if (!c.lung && c.xoay != null && Math.abs(c.xoay) < 0.25) return;      // nhin thang thi tui khuat sau lung
  const X = c.lung ? 0 : (c.xoay >= 0 ? -1 : 1) * 34;
  for (let i = 0; i < n; i++) { const r = i % 3, h = (i / 3) | 0, x = X + (r - 1) * 17, y = 16 + h * 19;
    kh(g, R(x - 8, y - 8, 16, 17, 3), _m(m, i & 1 ? '#5f5340' : '#a59474', 0.2), (g) => {
      net(g, [[x - 8, y - 3], [x + 8, y - 3]], 1.5, toi(m, 0.35), 0.7); }, 2); } });

// --- mu tru linh Bac Tong: chom nhon, vanh rong, tua do tren dinh ---
themMu('mutrutong', { truoc(g, v, gn, X, L) { const c = v.muC || '#5f646b', ng = gn === 'ng';
  kh(g, curve(ng
    ? [[-56, 24, 1], [-58, -14], [-40, -56], [-2, -80], [30, -62], [44, -26], [40, 22, 1], [10, 26, 1], [-20, 28, 1]]
    : [[-56, 24, 1], [-59, -14], [-42, -56], [0, -82], [42, -56], [59, -14], [56, 24, 1], [30, 28, 1], [0, 18], [-30, 28, 1]]), c, (g) => {
    for (let j = 0; j < 6; j++) net(g, [[-50 + j * 4, 20 - j * 2], [-30 + j * 10, -62]], 2, toi(c, 0.38), 0.6);
    g.fillStyle = '#ffffff26'; g.fill(_e(-20, -50, 16, 8, -0.4)); }, 4.4);
  // vanh mu dap ra hai ben
  kh(g, curve(ng ? [[-62, -8], [-20, -20], [36, -14], [46, -2], [-20, -2]] : [[-66, -6], [0, -24], [66, -6], [40, 4], [0, -8], [-40, 4]]), toi(c, 0.18), null, 3.8);
  kh(g, _e(0, -84, 7, 7), '#8f2f2a', null, 2.6);
  for (let i = -2; i <= 2; i++) net(g, [[0, -86], [i * 9 + L * 0.3, -108 - Math.abs(i) * 3]], 3.4, i & 1 ? '#c23a2c' : '#8f2a22'); } });

// --- toc nguoi Khiet Dan: cao giua dinh, de hai mang toc hai ben ---
themToc('truoc', 'kontou', (g, v, gn) => { const c = v.tocC || '#2b2228', d = (typeof v.da === 'string' ? v.da : ['#f6ddc0', '#e9c79e', '#d7a877'][v.da | 0] || '#e9c79e');
  // dinh dau cao troc: mang da sang hon vien toc
  kh(g, curve(gn === 'ng' ? [[-46, -36], [-30, -58], [2, -66], [30, -56], [40, -38], [0, -44]] : [[-48, -36], [-26, -60], [0, -66], [26, -60], [48, -36], [0, -46]]), d, (g) => { g.fillStyle = '#ffffff22'; g.fill(_e(-14, -50, 14, 8, -0.3)); }, 3.4);
  // hai mang toc ru xuong hai ben thai duong
  const B = gn === 'ng' ? [[-46, 1]] : [[-48, -1], [48, 1]];
  for (const [x, s] of B) kh(g, curve([[x, -38], [x + s * 10, -22], [x + s * 6, 6], [x + s * 14, 34], [x + s * 2, 30], [x - s * 6, 2], [x - s * 4, -24]]), c,
    (g) => net(g, [[x + s * 2, -32], [x + s * 6, 0], [x + s * 6, 26]], 1.8, _s(c, 0.35), 0.6), 3.2); });

// --- 1. Kieu Phong (Tieu Phong): nguoi cao lon nhat truyen, ao vai tho mau nau dat, that lung to ban,
//     hinh dau soi he ra o vat ao. Khong deo tui vai: bang chu khong deo tui. ---
const _K8 = { k: 'dat' }, _G8 = { k: 'giay', mau: '#4a3a30' }, _U8 = { k: 'ung', mau: '#4a3a2c' };
const _aoK = (mau, ve, dai = 116, o = {}) => ({ k: 'giao', tay: 'thuong', mau, ve, lot: '#ddd2b8', dai, ...o });
themVai('kieu', { kmieng: 'rong', mui: 'cao', nhom: N4, nhan: 'Kiều Phong', nuoc: 'Trung Quốc, Bắc Tống – Liêu', tuoi: 30, da: 2,
  mat: 'vuongco', kmat: 'to', kmay: 'ram', rau: 'quaino', dang: 'dam', tocC: '#241c1a', toc: { sau: 'buidinh', truoc: 'chainguoc' }, tuthe: 'uongho', bo: {
  thuong: { ao: _aoK('#8a6a46', '#64482e'), that: that4('#53402c', 10), duoi: { k: 'quan', mau: '#b3a482' }, chan: _G8, phu: [{ k: 'soinguc' }, { k: 'tui9' }], dau: { mu: 'khong' } },
  rach: { ao: _aoK('#73593c', '#4f3a26', 112, { va: 1 }), that: that4('#43331f', 9), duoi: { k: 'quan', mau: '#9c8e6e' }, chan: _K8, phu: [{ k: 'soinguc' }, { k: 'tui9', n: 9, mau: '#7f7050' }], dau: { mu: 'khong' } },
  ret: { ao: _aoK('#6d5a44', '#473a2a', 120), that: that4('#43331f', 10), duoi: { k: 'quan', mau: '#a2937a' }, chan: _U8, phu: [{ k: 'soinguc' }, { k: 'tui9' }, { k: 'khanvat', mau: '#8a7a5a' }], dau: { mu: 'khong' } },
  lieu: { ao: { k: 'giao', tay: 'thuong', mau: '#9a6a3a', ve: '#6a4420', lot: '#e4d6b4', dai: 112, va: 0 }, that: that4('#5a3a1e', 12), duoi: { k: 'quan', mau: '#7a6a4e' }, chan: _U8, phu: [{ k: 'soinguc' }], dau: { mu: 'khong', toc: { sau: 'buidinh', truoc: 'kontou' } } } } });
// Mot doi Kieu Phong: 6 moc tuoi, giu nguyen dang mat chu quoc va hinh dau soi.
themDoiNguoi('kieu', { nhan: 'Kiều Phong',
  dd: { mat: 'vuongco', kmat: 'to', kmay: 'ram', mui: 'cao', kmieng: 'rong', da: 2, tocC: '#241c1a' },
  moc: [[1, 'betrai', 'thuong'], [6, 'betrai', 'thuong'], [13, 'detu', 'thuong'], [18, 'kieu', 'thuong'], [28, 'kieu', 'thuong'], [31, 'kieu', 'rach']] });

// --- 2. Uong Kiem Thong: bang chu doi truoc, nguoi gay chac, rau thua, luon chong gay danh cho ---
themVai('uong', { kmieng: 'nho', mui: 'khoam', nhom: N4, nhan: 'Uông Kiếm Thông', nuoc: 'Trung Quốc, Bắc Tống', tuoi: 58, da: 2,
  mat: 'vuong', kmat: 'cup', kmay: 'thua', rau: 'de', dang: 'gay', tocC: '#6f6a64', toc: { sau: 'buidinh', truoc: 'chainguoc' }, tuthe: 'chonggaycai', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#6a5a44', ve: '#453a2a', lot: '#cdc2a6', dai: 118, va: 1 }, that: that4('#43331f', 8), duoi: { k: 'quan', mau: '#9c9076' }, chan: { k: 'dep' }, phu: [{ k: 'tui9', n: 9 }], dau: { mu: 'khong' } },
  le: { ao: { k: 'vien', tay: 'thung', mau: '#5f6a52', ve: '#efe6d2', dai: 138, thung: 42 }, that: that4('#3a4232', 9), duoi: QT4, chan: _G8, phu: [{ k: 'tui9', n: 9 }], dau: { mu: 'khong' } } } });

// --- 3. Tieu Vien Son: ong gia toc bac dai, ao den, mat cung dang chu quoc nhu con ---
themVai('vienson', { kmieng: 'rong', mui: 'cao', nhom: N4, nhan: 'Tiêu Viễn Sơn', nuoc: 'Trung Quốc, Liêu', tuoi: 62, da: 2,
  mat: 'vuongco', kmat: 'sup', kmay: 'ram', rau: 'bachom', dang: 'dam', tocC: '#cfc9c2', toc: { sau: 'roi', truoc: 'chainguoc' }, tuthe: 'chapsau', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#2c2a2e', ve: '#17161a', lot: '#6a6560', dai: 124 }, that: that4('#17141c', 10), duoi: { k: 'quan', mau: '#3a3740' }, chan: _U8, phu: [{ k: 'soinguc', mo: 0.5 }], dau: { mu: 'khong' } },
  nhasu: { ao: { k: 'vien', tay: 'thung', mau: '#6a5a4a', ve: '#efe6d2', dai: 140, thung: 44 }, that: that4('#4a3a2c', 8), duoi: QT4, chan: { k: 'dep' }, dau: { mu: 'khong', toc: { sau: 'troc', truoc: 'khong' } } } } });

// --- 4. A Chau: co gai tre nho nguoi, ao xanh nhat, khan buoc toc; co bo cai trang nam ---
themVai('achau', { kmieng: 'nho', mui: 'nho', nhom: N4, nhan: 'A Châu', nuoc: 'Trung Quốc, Bắc Tống', nu: 1, tuoi: 19, da: 0,
  mat: 'tron', kmat: 'to', kmay: 'thang', moi: '#bf5a52', tocC: '#2a2228', toc: { sau: 'buigay', truoc: 'regiua' }, tuthe: 'chapbung', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#8fb6c4', ve: '#5f8a9a', lot: '#f2ece0', dai: 104, no: 0.95 }, that: that4('#6a8a92', 6), duoi: { k: 'vay', mau: '#7aa2b0', dai: 6 }, chan: { k: 'giay', mau: '#8a8070' }, dau: { mu: 'khanvan', muC: '#cfe0e4' } },
  nam: { ao: { k: 'giao', tay: 'thuong', mau: '#7a7462', ve: '#55503f', lot: '#e4dece', dai: 108 }, that: that4('#4a4436', 7), duoi: { k: 'quan', mau: '#8a846e' }, chan: _G8, dau: { mu: 'khong', toc: { sau: 'buidinh', truoc: 'chainguoc' } } },
  ret: { ao: { k: 'giao', tay: 'thuong', mau: '#6f8a96', ve: '#4a6670', lot: '#e8e2d2', dai: 108 }, that: that4('#55707a', 6), duoi: { k: 'vay', mau: '#64808a', dai: 6 }, chan: { k: 'giay', mau: '#6a6052' }, phu: [{ k: 'khanvat', mau: '#b7cdd2' }], dau: { mu: 'khanvan', muC: '#b7cdd2' } } } });

// --- 5. Khang Man (Ma phu nhan): thieu phu ao tang trang, mat dep lanh ---
themVai('khangman', { kmieng: 'mong', mui: 'nhon', nhom: N4, nhan: 'Khang Mẫn', nuoc: 'Trung Quốc, Bắc Tống', nu: 1, tuoi: 26, da: 0,
  mat: 'xoan', kmat: 'sup', kmay: 'caocong', moi: '#b5443e', tocC: '#1f1a20', toc: { sau: 'buito', truoc: 'regiua' }, tuthe: 'chapbung', bo: {
  tang: { ao: { k: 'giao', tay: 'thung', mau: '#efe8da', ve: '#cfc6b2', lot: '#ffffff', dai: 132, thung: 36 }, that: that4('#d6cdb8', 8), duoi: { k: 'vay', mau: '#e6dfcc', dai: 6 }, chan: { k: 'giay', mau: '#e0d8c4' }, dau: { mu: 'khanvan', muC: '#f4efe2' } },
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#9a6a7a', ve: '#6f4452', lot: '#f2ece0', dai: 112 }, that: that4('#6f4452', 7), duoi: { k: 'vay', mau: '#8a5f6e', dai: 6 }, chan: { k: 'giay', mau: '#7a5260' }, dau: { mu: 'khong' } } } });

// --- 6. Gia Luat Hong Co, vua Lieu: nguoi vam vo, ao gam do vien long, mu da deo long chim ung ---
themVai('hongco', { kmieng: 'day', mui: 'tet', nhom: N4, nhan: 'Gia Luật Hồng Cơ', nuoc: 'Liêu (Khiết Đan)', tuoi: 44, da: 2,
  mat: 'hamban', kmat: 'to', kmay: 'cum', rau: 'quaino', dang: 'dam', tocC: '#2b2228', toc: { sau: 'buidinh', truoc: 'kontou' }, tuthe: 'chapsau', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#9a2f28', ve: '#d9b04a', lot: '#e8d2a4', dai: 122, van: 'may', vanC: '#d9b04a' }, that: that4('#5a2a1e', 12), duoi: { k: 'quan', mau: '#6a4a32' }, chan: _U8, dau: { mu: 'khong' } },
  san: { ao: { k: 'giao', tay: 'thuong', mau: '#7a5a34', ve: '#4f3a1e', lot: '#ddc9a4', dai: 116 }, that: that4('#4f3a1e', 11), duoi: { k: 'quan', mau: '#5f4a32' }, chan: _U8, dau: { mu: 'khong' } } } });

// --- 7. Nguoi Khiet Dan: ao da cuu, toc kontou, ung giay da; bo linh thi them giap ---
themVai('khietdan', { kmieng: 'rong', mui: 'tet', nhom: N4, nhan: 'Người Khiết Đan', nuoc: 'Liêu (Khiết Đan)', tuoi: 34, da: 3,
  mat: 'gocao', kmat: 'to', kmay: 'cum', rau: 'ria', tocC: '#2b2228', toc: { sau: 'gon', truoc: 'kontou' }, tuthe: 'dung', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#a08a62', ve: '#6f5a3a', lot: '#ded0ae', dai: 110 }, that: that4('#5f4a2e', 10), duoi: { k: 'quan', mau: '#7a6a4e' }, chan: _U8, dau: { mu: 'khong' } },
  linh: { ao: { k: 'giao', tay: 'thuong', mau: '#6a5a44', ve: '#453a2a', lot: '#cdc2a6', dai: 104 }, that: that4('#43331f', 10), duoi: { k: 'quan', mau: '#6a5f4a' }, chan: _U8, phu: [{ k: 'giapla', mau: '#6a6258' }], dau: { mu: 'mutrutong', muC: '#6a6258' } } } });

// --- 8. Linh Bac Tong: giap vay sat phu ao do, mu tru chom nhon ---
themVai('linhtong', { kmieng: 'rong', mui: 'be', nhom: N4, nhan: 'Lính Bắc Tống', nuoc: 'Trung Quốc, Bắc Tống', tuoi: 30, da: 2,
  mat: 'banh', kmat: 'to', kmay: 'ram', tocC: '#2b2228', toc: { sau: 'buidinh', truoc: 'chainguoc' }, tuthe: 'camgiao', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#9a3a2e', ve: '#6a2318', lot: '#e0cdb0', dai: 102 }, that: that4('#4a2a1e', 9), duoi: { k: 'quan', mau: '#6a5a4a' }, chan: _U8, phu: [{ k: 'giapla', mau: '#5f646b' }], dau: { mu: 'mutrutong', muC: '#5f646b' } },
  tuong: { ao: { k: 'giao', tay: 'thuong', mau: '#8a2a22', ve: '#d9b04a', lot: '#e0cdb0', dai: 108 }, that: that4('#4a2a1e', 11), duoi: { k: 'quan', mau: '#5f5244' }, chan: _U8, phu: [{ k: 'giapla', mau: '#6f757e' }], dau: { mu: 'mutrutong', muC: '#6f757e' } } } });

// --- 9. Dua tre xom nui: ao vai nau va, chan dat ---
themVai('trecon', { kmieng: 'rong', mui: 'hech', nhom: N4, nhan: 'Đứa trẻ xóm núi', nuoc: 'Trung Quốc, Bắc Tống', tuoi: 8, da: 3,
  mat: 'tron', kmat: 'hat', kmay: 'ngan', tocC: '#2b2228', toc: { sau: 'khong', truoc: 'traidao' }, tuthe: 'dung', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#8a7558', ve: '#5f4e38', lot: '#ddd2b8', dai: 88, va: 1 }, that: that4('#5f4e38', 6), duoi: { k: 'quan', mau: '#9c9076' }, chan: _K8, dau: { mu: 'khong' } } } });

// --- CAN VAT tap 8 ---
// Bat ruou lon bang sanh men nau xam: moi (long men con bong) - cu (sut mot mieng, ran chan chim) - vo (vo doi).
themVatGan('batsanh', 'Bát rượu sành', 'gom', (g, o) => { const m = o.mau || '#8a7f6e', tt = o.tt || 'moi', ruou = o.ruou == null ? (tt === 'moi' ? 1 : 0) : o.ruou;
  const than = (dx = 0, r = 0) => { g.save(); g.translate(dx, 0); g.rotate(r);
    kh(g, curve([[-210, -120, 1], [-196, -40], [-150, 48], [-70, 96], [0, 104, 1], [70, 96], [150, 48], [196, -40], [210, -120, 1], [120, -96], [0, -88], [-120, -96]]), m, (g) => {
      g.fillStyle = lg(g, -210, 0, 210, 0, [0, '#00000038'], [0.42, '#ffffff22'], [1, '#00000045']); g.fillRect(-212, -122, 424, 230);
      for (let i = 0; i < 5; i++) net(g, [[-180 + i * 14, -60 + i * 10], [-120 + i * 20, 54 - i * 6]], 3, _t(m, 0.26), 0.55);
      if (tt !== 'moi') { const r2 = rng(11); for (let i = 0; i < 16; i++) { const x = (r2() - 0.5) * 330, y = -70 + r2() * 150; net(g, [[x, y], [x + 24 - r2() * 48, y + 26]], 1.9, _t(m, 0.42), 0.6); } }
      kh(g, _e(-96, -58, 44, 16, -0.35), '#ffffff2e', null, 0); }, 6.5);
    // vanh mieng bat
    kh(g, _e(0, -118, 210, 34), _s(m, 0.2), (g) => { kh(g, _e(0, -116, 186, 26), ruou ? '#5a3a24' : _t(m, 0.3), (g) => { if (ruou) { g.fillStyle = '#ffffff22'; g.fill(_e(-54, -122, 58, 10, -0.1)); } }, 4); }, 6);
    if (tt !== 'moi') { kh(g, poly([84, -132], [124, -108], [152, -126], [120, -146]), '#e6dcc4', null, 5); net(g, [[84, -132], [120, -146]], 4, INK); }
    g.restore(); };
  if (tt === 'vo') { g.save(); g.translate(0, 34); g.scale(1, 0.92);
    g.save(); g.translate(-120, 10); g.rotate(-0.5); g.scale(0.62, 0.62); than(0, 0); g.restore();
    g.save(); g.translate(130, 22); g.rotate(0.72); g.scale(0.52, 0.52); than(0, 0); g.restore();
    for (const [x, y, a, s] of [[-10, 60, 0.3, 0.3], [40, 74, -0.6, 0.22], [-70, 82, 1.1, 0.18]]) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); kh(g, poly([-120, -60], [90, -90], [140, 40], [-80, 70]), m, null, 10); g.restore(); }
    g.restore(); } else than();
});
// Gay danh cho: gay truc xanh bong, dot deu, dau boc dong. Nguyen tac goi la Da Cau Bong, vat tran bang cua Cai Bang.
const _gayCai = (g, L = 700, m = '#7f9a4a') => { kh(g, R(-26, -L / 2, 52, L, 18), m, (g) => {
    for (let y = -L / 2 + 70; y < L / 2; y += 96) { net(g, [[-26, y], [26, y]], 7, _t(m, 0.42)); kh(g, _e(0, y, 29, 9), _t(m, 0.2), null, 3); }
    g.fillStyle = lg(g, -26, 0, 26, 0, [0, '#00000040'], [0.35, '#ffffff33'], [1, '#00000040']); g.fillRect(-28, -L / 2, 56, L); }, 6);
  kh(g, R(-32, -L / 2 - 26, 64, 40, 8), '#a8803a', (g) => { net(g, [[-32, -L / 2 - 8], [32, -L / 2 - 8]], 4, '#6a4a1e'); }, 5.5); };
themVatGan('gaycai', 'Gậy đánh chó', 'tre', (g, o) => { g.save(); g.rotate(o.nghieng == null ? -0.26 : o.nghieng); _gayCai(g, 760, o.mau || '#7f9a4a'); g.restore(); });
themVat('gaycai', (g, o) => { const s = (o.s || 1) * 0.3; g.save(); g.scale(s, s); g.translate(0, -340); g.rotate(o.nghieng == null ? 0.08 : o.nghieng); _gayCai(g, 700, o.mau || '#7f9a4a'); g.restore(); });
// Hinh xam dau soi xanh tren da nguc (can). moi: net dam ro; cu: net nhoe; vo: da co seo cheo qua.
themVatGan('hinhsoi', 'Hình xăm đầu sói', 'vai', (g, o) => { const tt = o.tt || 'moi', da = o.da || '#e3c49e', m = tt === 'moi' ? '#39627f' : '#55738a';
  kh(g, R(-300, -200, 600, 400, 24), da, (g) => { const r = rng(5); for (let i = 0; i < 120; i++) { const x = (r() - 0.5) * 580, y = (r() - 0.5) * 380; net(g, [[x, y], [x + 16, y + 3]], 1.6, _t(da, 0.1), 0.5); }
    g.fillStyle = lg(g, -300, 0, 300, 0, [0, '#00000030'], [0.45, '#ffffff22'], [1, '#00000030']); g.fillRect(-300, -200, 600, 400); }, 0);
  g.save(); g.scale(7.6, 7.6); g.globalAlpha *= tt === 'moi' ? 1 : 0.76;
  kh(g, curve([[-16, 6], [-13, -6], [-4, -13], [7, -12], [15, -5], [17, 4], [9, 11], [-4, 13]]), m, (g) => {
    net(g, [[-13, -2], [-2, -4], [8, -1]], 1.6, _t(m, 0.4), 0.8); kh(g, _e(6, -2, 1.9, 1.5), '#f2efe6', null, 0.9); }, 2.2);
  kh(g, poly([-4, -12], [-9, -22], [2, -15]), m, null, 1.9); kh(g, poly([6, -12], [9, -23], [14, -11]), m, null, 1.9);
  net(g, [[-16, 7], [-23, 11]], 2.4, m, 0.8); g.restore();
  if (tt === 'vo') { net(g, [[-250, 150], [-40, -40], [190, -150]], 16, _t(da, 0.3)); net(g, [[-250, 150], [-40, -40], [190, -150]], 8, _s(da, 0.25)); } });
// Chin cai tui vai khau chong len nhau sau lung nguoi an may (can).
themVatGan('tuivai', 'Chín túi vải', 'vai', (g, o) => { const m = o.mau || '#8a7a5a', n = o.n == null ? 9 : o.n, cu = (o.tt || 'cu') !== 'moi';
  for (let i = 0; i < n; i++) { const r = i % 3, h = (i / 3) | 0, x = (r - 1) * 190, y = -130 + h * 150;
    g.save(); g.translate(x, y); g.rotate((i % 2 ? 1 : -1) * 0.05);
    kh(g, R(-88, -66, 176, 140, 14), _m(m, i & 1 ? '#5f5340' : '#a59474', 0.22), (g) => {
      for (let j = 0; j < 5; j++) net(g, [[-88, -40 + j * 34], [88, -44 + j * 34]], 2.4, _t(m, 0.3), 0.6);
      for (let j = -3; j < 4; j++) { net(g, [[j * 24, -70], [j * 24 + 6, -58]], 3.4, '#e4dcc4'); net(g, [[j * 24, 70], [j * 24 + 6, 58]], 3.4, '#e4dcc4'); }
      if (cu && i % 3 === 1) { kh(g, R(-30, -10, 54, 44, 5), '#6b4f3e', null, 4); for (let j = 0; j < 5; j++) net(g, [[-30 + j * 13, -14], [-26 + j * 13, 40]], 2.6, '#efe2c4'); } }, 5.5);
    g.restore(); } });
// So bang Cai Bang: tap giay buoc day gai, chu Han viet doc, co dau tay.
themVatGan('sobang', 'Sổ bang', 'giay', (g, o) => { const tt = o.tt || 'cu', m = tt === 'moi' ? '#efe4c8' : '#dfd2b0';
  kh(g, R(-280, -200, 560, 400, 8), m, (g) => {
    for (let i = 0; i < 9; i++) net(g, [[-250 + i * 60, -170], [-250 + i * 60, 170]], 2, '#b9ab8a', 0.5);
    if (!o.trong) for (let c = 0; c < 8; c++) for (let r = 0; r < 9; r++) { const x = 232 - c * 60, y = -150 + r * 38; if ((c * 7 + r) % 5 === 3) continue;
      net(g, [[x - 13, y], [x + 13, y]], 4.2, '#2b2420', 0.9); net(g, [[x, y - 11], [x, y + 11]], 4.2, '#2b2420', 0.9); }
    if (o.dau) { g.save(); g.globalAlpha *= 0.8; kh(g, R(120, 60, 112, 112, 6), '#00000000', null, 0); g.strokeStyle = '#a5322a'; g.lineWidth = 9; g.strokeRect(124, 64, 104, 104);
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { net(g, [[146 + i * 44, 86 + j * 44], [170 + i * 44, 86 + j * 44]], 7, '#a5322a'); net(g, [[158 + i * 44, 74 + j * 44], [158 + i * 44, 98 + j * 44]], 7, '#a5322a'); } g.restore(); } }, 6.5);
  net(g, [[-280, -200], [-280, 200]], 10, '#8a7a5a');
  for (let i = -2; i <= 2; i++) { net(g, [[-292, i * 70 - 14], [-268, i * 70 - 14]], 5, '#6a5a3a'); } });
// Vach da khac chu Khiet Dan: net khac sau bang tay, reu bam, vai cho bi cao di.
themVatGan('vachkhac', 'Vách đá khắc chữ', 'kimloai', (g, o) => { const d = '#7d756a';
  kh(g, R(-320, -210, 640, 420, 10), d, (g) => { const r = rng(9);
    for (let i = 0; i < 220; i++) { const x = (r() - 0.5) * 620, y = (r() - 0.5) * 400; net(g, [[x, y], [x + 10 + r() * 22, y + 4]], 2, r() < 0.5 ? _t(d, 0.2) : _s(d, 0.14), 0.5); }
    for (const [x, y, s] of [[-250, 150, 1], [190, -160, 0.8], [240, 140, 0.6]]) { g.save(); g.translate(x, y); g.scale(s, s); kh(g, curve([[-60, 10], [-30, -24], [10, -16], [46, -30], [66, 4], [20, 24], [-20, 20]]), '#5f7a4a', null, 0); g.restore(); }
    g.fillStyle = lg(g, 0, -210, 0, 210, [0, '#ffffff22'], [1, '#00000038']); g.fillRect(-320, -210, 640, 420); }, 6.5);
  // chu Khiet Dan: net khac doc, khoi vuong
  for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) { const x = 180 - c * 170, y = -120 + r * 120; if (c === 2 && r === 2) continue;
    g.save(); g.translate(x, y);
    const N = [[[-40, -40], [40, -40]], [[0, -40], [0, 40]], [[-34, 0], [34, 0]], [[-30, 40], [-6, 10]], [[30, 40], [8, 12]]].slice(0, 3 + ((c + r) % 3));
    for (const p of N) { net(g, p, 11, _t(d, 0.5), 0.9); net(g, p.map(([a, b]) => [a - 3, b - 3]), 5, _s(d, 0.3), 0.7); }
    g.restore(); }
  if (o.tt === 'vo') { g.save(); g.globalAlpha *= 0.9; for (const [x, y] of [[-170, -120], [10, 0]]) { kh(g, _e(x, y, 90, 70, 0.3), _s(d, 0.22), null, 0); } g.restore(); } });
// Dau ban tay in tren nguc ao nguoi chet, vai rach theo hinh ban tay.
themVatGan('dauchuong', 'Dấu bàn tay trên ngực áo', 'vai', (g, o) => { const m = o.mau || '#6a5f52';
  kh(g, R(-300, -210, 600, 420, 12), m, (g) => { const r = rng(6); for (let i = 0; i < 160; i++) { const x = (r() - 0.5) * 580, y = (r() - 0.5) * 400; net(g, [[x, y], [x + 22, y + 4]], 1.8, _t(m, 0.22), 0.5); }
    for (const [a, b, e] of [[-260, -140, -40], [-180, 120, 180]]) net(g, [[a, b], [a + 120, b + 40], [a + 220, e]], 7, _t(m, 0.3)); }, 6.5);
  // vet lom hinh ban tay: vai bi hut vao, vien rach
  g.save(); g.translate(10, 10);
  kh(g, curve([[-120, 60], [-150, -20], [-110, -70], [-40, -92], [40, -86], [104, -40], [116, 30], [60, 96], [-40, 104]]), _t(m, 0.42), (g) => {
    for (const [x, y, a] of [[-86, -70, -0.5], [-30, -104, -0.16], [30, -102, 0.12], [86, -70, 0.5], [-130, 10, -1.1]]) { g.save(); g.translate(x, y); g.rotate(a); kh(g, _e(0, 0, 26, 56), _t(m, 0.55), null, 4); g.restore(); }
    g.fillStyle = '#00000055'; g.fill(_e(0, 0, 90, 70)); }, 6);
  for (const [x, y, a] of [[-150, -20, 2.2], [104, -40, 0.6], [60, 96, 1.6]]) { g.save(); g.translate(x, y); g.rotate(a); for (let i = 0; i < 5; i++) net(g, [[0, i * 9 - 18], [34 + i * 6, i * 11 - 22]], 3.4, _s(m, 0.2), 0.7); g.restore(); }
  g.restore(); });
// Hinh xam bon chu Han tren lung nguoi (tuc xam minh doi Tong co that: Ho Dien Tan xam "xich tam sat tac").
themVatGan('xamchu', 'Xăm bốn chữ trên lưng', 'vai', (g, o) => { const da = o.da || '#dfbf98';
  kh(g, R(-300, -210, 600, 420, 18), da, (g) => { const r = rng(7); for (let i = 0; i < 120; i++) { const x = (r() - 0.5) * 580, y = (r() - 0.5) * 400; net(g, [[x, y], [x + 18, y + 3]], 1.6, _t(da, 0.1), 0.45); }
    net(g, [[0, -200], [0, 200]], 16, _t(da, 0.16), 0.5);
    g.fillStyle = lg(g, -300, 0, 300, 0, [0, '#00000030'], [0.45, '#ffffff22'], [1, '#00000030']); g.fillRect(-300, -210, 600, 420); }, 0);
  const CH = [[[-44, -44], [44, -44]], [[0, -44], [0, 44]], [[-40, 8], [40, 8]], [[-36, 44], [-8, 12]], [[36, 44], [10, 14]], [[-44, -10], [44, -10]]];
  for (let i = 0; i < 4; i++) { const x = 190 - i * 128; g.save(); g.translate(x, 0); g.scale(0.92, 0.92);
    for (const p of CH.slice(0, 3 + (i % 4))) net(g, p, 9, '#2f4a5a', 0.95); g.restore(); } });
// Moc nhan tap vo bang go, nut doc than, dam go bat ra.
themVatGan('mocnhanvo', 'Mộc nhân nứt', 'go', (g, o) => { const m = o.mau || '#8a6a44';
  kh(g, R(-120, -220, 240, 440, 20), m, (g) => { for (let i = -3; i < 4; i++) net(g, [[i * 30, -220], [i * 30 + 8, 220]], 3, _t(m, 0.26), 0.6);
    g.fillStyle = lg(g, -120, 0, 120, 0, [0, '#00000038'], [0.4, '#ffffff22'], [1, '#00000040']); g.fillRect(-120, -220, 240, 440); }, 6.5);
  for (const [y, s] of [[-90, 1], [-30, -1]]) { g.save(); g.translate(0, y); kh(g, R(s > 0 ? 100 : -260, -22, 160, 44, 12), _t(m, 0.12), null, 5.5); g.restore(); }
  // vet nut doc than + dam go
  net(g, [[-6, -200], [16, -40], [-10, 90], [8, 206]], 11, '#3a2a1c', 0.95);
  net(g, [[-6, -200], [16, -40], [-10, 90], [8, 206]], 5, _s(m, 0.3), 0.7);
  for (const [x, y, a, s] of [[-150, -140, 0.4, 1], [160, 40, -0.8, 0.8], [-180, 120, 1.2, 0.6], [120, -190, 2.1, 0.7]]) {
    g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); kh(g, poly([-40, -12], [36, -20], [52, 10], [-30, 16]), _s(m, 0.18), null, 4.5); g.restore(); } });
// Con soi xam: long dung, tai nhon, duoi buong.
themConVat('soi', (g, o) => { const m = o.mau || '#8a8a84', s = (o.s || 1) * 0.92; g.save(); g.scale(s, s); g.translate(0, -120);
  kh(g, curve([[-150, -40], [-120, -80], [-40, -92], [60, -86], [130, -60], [150, -20], [120, 20], [40, 30], [-60, 26], [-130, 10]]), m, (g) => {
    for (let i = -4; i < 5; i++) net(g, [[i * 30, -84], [i * 30 + 10, 20]], 3, _t(m, 0.22), 0.6);
    g.fillStyle = lg(g, 0, -92, 0, 30, [0, '#ffffff2a'], [1, '#00000038']); g.fillRect(-152, -92, 304, 124); }, 6);
  // chan
  for (const [x, d] of [[-104, 0], [-72, 6], [86, 0], [118, 6]]) { kh(g, R(x - 13, 16 + d, 26, 104 - d, 8), _t(m, 0.1), null, 5); kh(g, _e(x, 118 + d, 20, 11), _t(m, 0.3), null, 4.5); }
  // duoi buong
  kh(g, curve([[-146, -26], [-192, 10], [-206, 70], [-176, 96], [-164, 50], [-134, 6]]), _t(m, 0.08), null, 5.5);
  // dau nghieng ve phia truoc
  g.save(); g.translate(142, -58); g.rotate(0.12);
  kh(g, curve([[-34, 34], [-28, -10], [6, -34], [54, -28], [84, -4], [92, 22], [48, 40], [0, 44]]), m, (g) => {
    kh(g, _e(52, 2, 7, 6), '#f2d64a', (g) => kh(g, _e(52, 2, 2.6, 5), '#1a1410', null, 0), 2.6);
    net(g, [[62, 24], [88, 20]], 3, _t(m, 0.4), 0.8); kh(g, _e(88, 16, 8, 6), '#2b2420', null, 2.4); }, 5.5);
  kh(g, poly([-18, -28], [-30, -74], [16, -40]), m, null, 4.5); kh(g, poly([24, -34], [36, -78], [58, -30]), m, null, 4.5);
  g.restore(); g.restore(); });

// ===================================================================================
// ===== Tap 7 "Gia Nhu Toi La Lenh Ho Xung" (Tieu Ngao Giang Ho, giong che) =====
// Nguon tao hinh To Thien Thu: nguyen tac hoi 14 "Luan boi", ban chep
// m.gulongbbs.com/jinyong/xajh/16386_3.html — "chi thay lao nam muoi tuoi, da mat vang
// bung, mot cai mui do san vi ruou, hai mat do dan, lo tho may soi rau, vat ao mot
// mang bong nhay, hai tay chia ra, muoi mong tay day bun den. Nguoi gay det ma lai
// uon mot cai bung to." Lan dau lo dien: "thu sinh lac phach ao quan rach ruoi, tay
// phai phe phay mot cay quat rach".
import { DANG as _DANG7 } from './nguoi.js';

// --- dang nguoi: gay det ma bung phuong (nguyen tac) — kho chi co 'gay' hoac 'bau', khong co ca hai
Object.assign(_DANG7, { gaybung: { vaiR: -6, vaiTay: -2, gay: 1, bungR: 27 } });

// --- phu kien: chuoi chen nho xau day deo cheo vai (cach lam "cai ao khong bao gio het chen" thay duoc ngay)
themPhu('chuoichen', (g, v, bo, c, o) => {
  if (c.lung) return;
  const b = (v.vaiR || 0) * 0.3, m = o.mau || '#6a5238';
  net(g, [[-36 - b, 2], [30 + b, 46]], 7, INK); net(g, [[-36 - b, 2], [30 + b, 46]], 4.4, m);   // day deo cheo nguc
  for (const [x, y, r, mc] of [[-25, 16, 13, '#e9e2cf'], [-2, 31, 12, '#b9833c'], [19, 45, 12.5, '#9fb0a4']]) {
    kh(g, curve([[x - r, y - r * 0.55, 1], [x - r * 0.8, y + r * 0.7], [x, y + r], [x + r * 0.8, y + r * 0.7], [x + r, y - r * 0.55, 1]]), mc, null, 2.8);
    net(g, [[x - r, y - r * 0.55], [x + r, y - r * 0.55]], 2.4, toi(mc, 0.3), 0.85);
    net(g, [[x - r * 0.5, y - r * 0.15], [x + r * 0.5, y + r * 0.2]], 2.2, toi(mc, 0.28), 0.7);
  }
  g.save(); g.translate(34 + b * 0.5, 64); g.rotate(0.46);                                      // quat giay rach giat that lung
  kh(g, curve([[-4, 0, 1], [-21, -32], [-14, -39, 1], [14, -39, 1], [21, -32], [4, 0, 1]]), '#e4d7ae', (g) => {
    for (let i = -3; i <= 3; i++) net(g, [[i * 1.6, -3], [i * 5.6, -35]], 1.7, '#a8915f', 0.78); }, 3.6);
  net(g, [[-14, -39], [-7, -31], [0, -39], [8, -30], [14, -38]], 2.8, '#8a7444', 0.9);          // mep tren rach xo
  net(g, [[-4, 0], [4, 0]], 6.5, '#6a5330'); g.restore();
});


// --- vat xuyen phim: cuon so no ruou. tt: moi | cu | vo
themVat('sono', (g, o) => {
  const tt = o.tt || 'cu', day = tt === 'moi' ? 5 : 17, W = 40, H = 54;
  if (tt === 'vo') {                                                            // trang bi xe, nam roi canh
    g.save(); g.translate(-44, 36); g.rotate(-0.36);
    kh(g, R(-17, -23, 34, 46, 1), '#efe3c2', (g) => { for (let i = -3; i < 4; i++) net(g, [[-14, i * 9], [14, i * 9 + 0.6]], 1.2, '#b9a173', 0.55); }, 2.4);
    net(g, [[17, -23], [12, -11], [17, 1], [12, 13], [17, 23]], 2.2, '#c2ab7c');
    g.restore();
  }
  for (let i = 0; i < day; i += 4) kh(g, R(-W + 3 + i * 0.4, -H + 3, W * 2 - 6, H * 2 - 6, 1), i % 8 ? '#eadfbe' : '#ded0a8', null, 1.8);
  kh(g, R(-W, -H, W * 2, H * 2, 3), tt === 'moi' ? '#9a7246' : '#87602f', (g) => {
    const r = rng(7);
    for (let i = 0; i < 120; i++) { const x = -W + r() * W * 2, y = -H + r() * H * 2; net(g, [[x, y], [x + 7 + r() * 9, y + 1]], 1.3, r() < 0.5 ? toi('#87602f', 0.24) : sang('#87602f', 0.18), 0.55); }
    kh(g, R(-20, -H + 11, 40, 30, 2), '#e7dab4', (g) => { for (const y of [-H + 18, -H + 26, -H + 34]) net(g, [[-15, y], [15, y + 0.6]], 2.4, '#5a4026', 0.8); }, 2.4);   // nhan dan tren bia
    if (tt !== 'moi') { g.globalAlpha *= 0.62; g.fillStyle = '#efe6d2'; g.fill(ell(W - 9, H - 8, 12, 9)); g.fill(ell(-W + 8, -H + 7, 9, 7)); g.globalAlpha /= 0.62; }      // goc son trang
  }, 4);
  net(g, [[-W, -H], [-W, H]], 5.5, '#5a3f28');                                   // gay khau chi
  for (let i = 0; i < (tt === 'moi' ? 3 : 6); i++) net(g, [[-W - 3, -H + 11 + i * 17], [-W + 6, -H + 11 + i * 17]], 2.2, tt === 'vo' ? '#9a8260' : '#3f2c1c', tt === 'vo' ? 0.5 : 0.95);
  if (tt !== 'moi') {
    net(g, [[W, -H + 8], [W + 7, -H + 26], [W, -H + 44], [W + 7, -H + 66], [W, H]], 2.6, '#b9a173', 0.85);     // mep quan
    net(g, [[-W + 6, H - 14], [W - 2, H - 16]], 7, '#6a5a3a', 0.9);                                            // dai vai buoc ngang
  }
});

// --- can cuon so: trang so mo tren mat ban. o: { dong, so }
themVatGan('sono', 'Cuốn sổ nợ rượu', 'giay', (g, o) => {
  const tt = o.tt || 'cu', dong = Math.max(1, Math.min(9, o.dong || 9)), so = o.so || '';
  g.save(); g.translate(0, 70); g.rotate(-0.025);
  for (let i = 0; i < 3; i++) kh(g, R(-626 + i * 5, -346 + i * 6, 1252, 692, 7), i ? '#ded0a8' : '#c9b990', null, 3);   // chong giay ben duoi
  kh(g, R(-620, -340, 1240, 680, 8), '#f1e7cc', (g) => {
    const r = rng(11);
    for (let i = 0; i < 700; i++) { const x = -620 + r() * 1240, y = -340 + r() * 680; net(g, [[x, y], [x + 9 + r() * 12, y + 1]], 1.3, r() < 0.5 ? '#dacb9f' : '#fcf6e3', 0.4); }
    g.fillStyle = lg(g, 0, -340, 0, 340, [0, '#8a6a4026'], [0.34, '#00000000'], [1, '#6a4a2826']); g.fillRect(-620, -340, 1240, 680);
    net(g, [[0, -330], [2, 330]], 5, '#a08a5e', 0.55);                                                                  // nep gap giua
    for (const x of [-250, 170, 410]) net(g, [[x, -300], [x + 4, 300]], 2.8, '#b9a173', 0.7);                           // cot ke
    net(g, [[-590, -256], [590, -252]], 2.8, '#b9a173', 0.7);
    _chu2(g, '酒', -530, -282, { co: 46, mau: '#6a2018', a: 0.8 }); _chu2(g, '數', 290, -282, { co: 46, mau: '#6a2018', a: 0.8 });
    for (let i = 0; i < dong; i++) {                                                                                     // ngay | mon | so luong
      const y = -200 + i * 54, a = 0.56 + (i % 3) * 0.14;
      net(g, [[-580, y], [-470, y + 1]], 5, '#4a3524', a);
      for (let k = 0; k < 3 + (i % 3); k++) net(g, [[-430 + k * 34, y - 1], [-404 + k * 34, y + 2]], 4.6, '#4a3524', a * 0.92);
      for (let k = 0; k < 2 + (i % 2); k++) net(g, [[42 + k * 40, y], [72 + k * 40, y + 1]], 4.6, '#4a3524', a * 0.86);
      _chu2(g, ['三', '五', '十', '八', '六', '九', '四', '七', '二'][i % 9], 492, y + 13, { co: 40, mau: '#4a3524', a });
      if (i >= dong - 3 && i % 2) net(g, [[-580, y + 9], [72, y + 12]], 2.4, '#6a4a30', 0.3);                            // muc chong len muc
    }
    if (so) { net(g, [[-250, 214], [560, 218]], 4, '#6a2018', 0.85); _chu2(g, so, 350, 292, { co: 82, dam: 900, mau: '#6a2018' }); }
    if (tt === 'vo') { g.save(); g.globalAlpha *= 0.92; g.fillStyle = '#d9c9a2';                                         // nua trang bi xe mat
      g.beginPath(); g.moveTo(150, -340); g.lineTo(196, -180); g.lineTo(140, -16); g.lineTo(206, 150); g.lineTo(162, 340); g.lineTo(620, 340); g.lineTo(620, -340); g.closePath(); g.fill(); g.restore();
      net(g, [[150, -340], [196, -180], [140, -16], [206, 150], [162, 340]], 5.5, '#8a6a40'); }
  }, 5);
  g.restore();
});

// --- can bo tam chen cua To Thien Thu (nguyen tac hoi 14 goi ten du tam loai ruou - tam loai chen). o: { n }
themVatGan('chenbo', 'Bộ tám chén', 'go', (g, o) => {
  const n = Math.max(1, Math.min(8, o.n || 8));
  // mot dang chen duy nhat, doi ti le + mau + chat lieu: chac tay va nhin ra ngay la MOT BO
  const chen = (x, y, rt, rd, h, m, k) => {
    kh(g, curve([[x - rt, y - h, 1], [x - rd - 4, y - h * 0.44], [x - rd, y, 1], [x + rd, y, 1], [x + rd + 4, y - h * 0.44], [x + rt, y - h, 1]]), m, (g) => {
      g.save(); g.globalAlpha *= 0.4; g.fillStyle = sang(m, 0.6); g.fillRect(x - rt * 0.72, y - h * 0.9, rt * 0.3, h * 0.78); g.restore();   // vet sang doc than chen
      if (k === 'trong') { g.save(); g.globalAlpha *= 0.3; g.fillStyle = '#ffffff'; g.fillRect(x - rt, y - h, rt * 2, h); g.restore(); }    // ngoc, da quang, phi thuy: trong
      if (k === 'go') for (let t = 0; t < 4; t++) net(g, [[x - rt * 0.8, y - h * 0.78 + t * h * 0.2], [x + rt * 0.8, y - h * 0.74 + t * h * 0.2]], 3, toi(m, 0.3), 0.55);
      if (k === 'ran') { g.save(); g.globalAlpha *= 0.5; for (const [a, b, c2, d2] of [[-0.5, -0.7, -0.14, -0.35], [-0.14, -0.35, -0.42, -0.1], [0.2, -0.76, 0.46, -0.4], [0.46, -0.4, 0.12, -0.14]])
        net(g, [[x + a * rt, y + b * h], [x + c2 * rt, y + d2 * h]], 2.4, '#8a8276'); g.restore(); }                                        // su Bac Tong: men ran
      if (k === 'van') for (let t = 0; t < 3; t++) { g.save(); g.globalAlpha *= 0.55;
        net(g, [[x - rt * 0.76, y - h * 0.72 + t * h * 0.24], [x - rt * 0.16, y - h * 0.64 + t * h * 0.24], [x + rt * 0.4, y - h * 0.78 + t * h * 0.24], [x + rt * 0.78, y - h * 0.66 + t * h * 0.24]], 3.4, toi(m, 0.42)); g.restore(); }
    }, 5);
    kh(g, ell(x, y - h, rt, rt * 0.3), toi(m, 0.1), (g) => { g.save(); g.globalAlpha *= 0.5; g.fillStyle = '#4a2f1c'; g.fill(ell(x, y - h + 3, rt * 0.78, rt * 0.2)); g.restore(); }, 4.4);  // mieng chen
    kh(g, ell(x, y, rd + 7, 11), toi(m, 0.28), null, 3.8);                                                                                  // de chen
  };
  // 1 ngoc  2 sung te  3 da quang  4 tuoc dong  5 dau go lon  6 chen deo  7 su Bac Tong  8 phi thuy
  const BO = [[92, 50, 190, '#e9e4d2', 'trong'], [85, 39, 225, '#8a5a34', 'van'], [89, 46, 181, '#7fb9c4', 'trong'],
              [92, 45, 196, '#6f7a52', ''], [114, 76, 162, '#9a7a4e', 'go'], [87, 50, 175, '#a98a5a', 'van'],
              [85, 45, 169, '#f1ece0', 'ran'], [81, 47, 160, '#3f8a6a', 'trong']];
  for (let i = 0; i < n; i++) {
    const hang = i < 4 ? Math.min(n, 4) : n - 4, x = -(hang - 1) * 318 / 2 + (i % 4) * 318, Y = i < 4 ? -22 : 376;
    // khung can vat chi rong chung ±640: xep rong hon la hai chen ngoai cung bi mep khung cat mat
    const [rt, rd, h, m, k] = BO[i];
    chen(x, Y, rt, rd, h, m, k);
    if (i === 1) { net(g, [[x - rt * 0.8, Y - h * 1.02], [x - rt * 0.2, Y - h * 1.16]], 7, '#a06a3e');                 // sung te: mieng vat cheo
      net(g, [[x + rt * 0.2, Y - h * 1.16], [x + rt * 0.8, Y - h * 1.02]], 7, '#a06a3e'); }
    if (i === 3) for (const a of [-27, 27]) { net(g, [[x + a, Y - h], [x + a, Y - h - 42]], 9.5, '#5a6442');            // tuoc dong: hai cot tren mieng
      kh(g, ell(x + a, Y - h - 49, 16, 10), '#8a9468', null, 4.3); }
    if (i === 4) kh(g, R(x - rt - 10, Y - h - 17, (rt + 10) * 2, 18, 3), '#b08f5e', null, 4.2);                        // dau go: vanh go day tren mieng
  }
});


// --- do deo: thanh kiem trong bao giat ben hong trai. Lam do deo chu khong lam tu the,
// de tu the nao cung thay la nguoi nay thuc su biet kiem. o: { mau (bao), nut (day tua) }
themPhu('kiemben', (g, v, bo, c, o) => {
  if (c.lung) return;
  const x = -41 - (v.vaiR || 0) * 0.3, y = 44, m = o.mau || '#4a5a52', L = 104;
  g.save(); g.translate(x, y); g.rotate(-0.21);   // dai va dung hon: tu the dung thi ong tay che mat khuc giua
  kh(g, R(-7, -10, 14, L, 6), m, (g) => {                                      // bao kiem
    for (const t of [0.26, 0.56, 0.84]) net(g, [[-7, -10 + L * t], [7, -10 + L * t]], 3.2, toi(m, 0.34), 0.85);
    g.save(); g.globalAlpha *= 0.45; g.fillStyle = sang(m, 0.5); g.fillRect(-4.5, -8, 2.6, L - 5); g.restore();
  }, 3);
  kh(g, R(-11, -15, 22, 7, 2), '#b9963c', null, 2.6);                          // dot chan kiem
  kh(g, R(-3.6, -31, 7.2, 17, 2), '#6a5a44', (g) => { net(g, [[-3.6, -25], [3.6, -25]], 2, '#4a3c2c', 0.8);
    net(g, [[-3.6, -20], [3.6, -20]], 2, '#4a3c2c', 0.8); }, 2.6);             // chuoi kiem quan day
  kh(g, ell(0, -33, 5, 4), '#b9963c', null, 2.4);                              // dau chuoi
  net(g, [[2, -18], [8, -8], [5, 2]], 2.2, o.nut || '#c4705e', 0.9);           // day tua buong xuong
  g.restore();
});

// --- VAI: To Thien Thu (bam nguyen tac hoi 14) ---
themVai('to', { kmieng: 'day', mui: 'tet', nhom: N4, nhan: 'Tổ Thiên Thu', nuoc: 'Trung Quốc, Nhật Nguyệt Thần Giáo',
  tuoi: 50, da: '#c6a665', mat: 'phinhruou', kmat: 'cup', kmay: 'thua', rau: 'thua', rauC: '#6a5a4a',
  dau: ['muiruou'], dang: 'gaybung', tocC: '#4e433c', toc: { sau: 'buito', truoc: 'relech' },
  tuthe: ['camvat', { vat: 'quatgiay', x: 54, y: 16, r: -0.42, s: 1.75 }], bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#8f8264', ve: '#6a5f46', lot: '#d9cfae', dai: 104 },
    that: that4('#5f4f32', 9), duoi: { k: 'quan', mau: '#9a8f72' }, chan: { k: 'dat' },
    phu: [{ k: 'chuoichen' }], dau: { mu: 'khong' } },
  dem: { ao: { k: 'giao', tay: 'thuong', mau: '#5f5844', ve: '#43402f', lot: '#b0a888', dai: 104 },
    that: that4('#43381f', 9), duoi: { k: 'quan', mau: '#6a6450' }, chan: { k: 'dat' },
    phu: [{ k: 'chuoichen' }], dau: { mu: 'khong' } } } });

// --- VAI: chu quan ruou duoi chan Hoa Son (kenh dung, nguyen tac khong co) ---
themVai('chuquan', { kmieng: 'mong', mui: 'nho', nhom: N4, nhan: 'Chủ quán rượu', nuoc: 'Trung Quốc, giang hồ',
  tuoi: 58, da: 3, mat: 'giaban', kmat: 'sup', kmay: 'ngan', rau: 'camchi', rauC: '#cfc8bf',
  dang: 'cong', tocC: '#b9b2a8', toc: { sau: 'buigay', truoc: 'troc' },
  tuthe: ['camvat', { vat: 'sono', x: 44, y: 30, r: -0.18, s: 1.5, vatO: { tt: 'cu' } }], bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#8e887a', ve: '#6a6558', lot: '#e4dece', dai: 92 },
    that: that4('#5f5a4e', 7), duoi: { k: 'quan', mau: '#a8a294' }, chan: { k: 'giay', mau: '#4a4238' },
    phu: [{ k: 'tapde', mau: '#d6ccb0' }], dau: { mu: 'khong' } } } });

// --- BOI CANH tap 8: Bac Tong - Lieu, the ky XI ---
// Nha go son do, mai ngoi ong, cua vong nguyet: kien truc trang vien Trung Hoa noi chung.
// Bo cuc cu the cua tung noi la dung cho truyen (nguyen tac khong ta chi tiet).
const _GO8 = '#6b4a30', _SON8 = '#8a3028', _VANG8 = '#d9a63a';
// cua vong nguyet tren vach
const _vongNguyet = (g, x, y, r, trong = '#6a7a6a') => { g.save(); g.beginPath(); g.arc(x, y, r, 0, _T); g.fillStyle = trong; g.fill();
  g.save(); g.clip(); g.fillStyle = _t(trong, 0.3); g.fillRect(x - r, y + r * 0.3, r * 2, r); g.restore();
  g.lineWidth = 16; g.strokeStyle = '#a8a096'; g.stroke(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); g.restore(); };
// ban dai bay bat lon (nhieu cai mot day)
const _banDai = (g, K, w = 520, mau = '#7a4a30') => { _banVuong(g, K, { w, h: 96, d: 190, mau }); };
// vach dat tron rom: nha ngheo Hoa Bac
const _vachDat = (ve, c = '#a08c6a') => (g, w, h) => { kh(g, R(-w / 2, -h, w, h), c, (g) => { const r = rng(23);
  for (let i = 0; i < 160; i++) { const x = -w / 2 + r() * w, y = -r() * h; g.globalAlpha = 0.5; net(g, [[x, y], [x + 10 + r() * 22, y + (r() - 0.5) * 8]], 2, r() < 0.5 ? '#c2ab84' : '#86734f', 0.5); }
  g.globalAlpha = 1; for (let i = 0; i < 7; i++) { const x = -w / 2 + r() * w, y = -r() * h * 0.8; net(g, [[x, y], [x + (r() - 0.5) * 50, y + 40 + r() * 70]], 3, '#6f5e40', 0.6); }
  g.fillStyle = lg(g, 0, -h, 0, 0, [0, '#00000000'], [1, '#2a1c1033']); g.fillRect(-w / 2, -h, w, h);
  _go(g, -w / 2, -h + 8, w, 22, '#6f5a3c', 3, 3.2); ve?.(g, w, h); }, 4.2); };

themCanh('sanhtuhien', { nhan: 'Sảnh lớn Tụ Hiền Trang', nhom: 'vohiep', gio: 'chieu', hat: 186,
  phong: { w: 2100, d: 1500, h: 700, san: _sgach(['#a8a096', '#9a9288', '#b2aa9e'], { a: 130 }), tran: _tg('#53301f', { b: 76, n: 9 }),
    tuong: _g4(
      _vachTQ((g, w, h) => { kh(g, R(-300, -h + 66, 600, 118, 3), '#2f2422', (g) => { g.strokeStyle = _VANG8; g.lineWidth = 4; g.strokeRect(-286, -h + 80, 572, 90); _chuHan(g, '聚賢莊', 0, -h + 146, '#e9c66a', 76); }, 4);
        for (const s of [-1, 1]) kh(g, curve([[s * 540 - 52, -h + 200, 1], [s * 540 + 44, -h + 220], [s * 540 + 38, -120, 1], [s * 540 - 48, -140, 1]]), '#7a2a24', (g) => _chuHan(g, s < 0 ? '四海之內' : '皆為兄弟', s * 540 - 6, -h * 0.5, '#f0d98a', 52, 1), 3.6);
        _vongNguyet(g, 0, -250, 170); }, '#7a4a38'),
      _vachTQ((g, w, h) => { for (const x of [-w / 4, w / 4]) _songCua(g, x, -210, 300, 250, { ngoai: (g) => { g.fillStyle = '#c9a868'; g.fillRect(x - 160, -460, 320, 270); } }); }, '#7a4a38'),
      _vachTQ((g, w, h) => { kh(g, R(-340, -470, 680, 470), '#2a1c1a', null, 4); for (const s of [-1, 1]) kh(g, R(s * 170 - 150, -462, 300, 462, 2), _SON8, (g) => { for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) kh(g, _e(s * 170 - 108 + i * 70, -418 + j * 94, 8), _VANG8, null, 2); }, 3.6); _go(g, -360, -498, 720, 32, '#5f2a22', 3, 3.6); }, '#7a4a38'),
      _vachTQ((g, w, h) => { for (const s of [-1, 1]) vat(g, 'tranhcuon', s * w / 4, -h + 210, { w: 140, h: 360, ve: s < 0 ? 'truc' : null }); _songCua(g, 0, -220, 260, 240, { n: 4 }); }, '#7a4a38')) },
  vat: (m) => [
    // hai cot go son do giua sanh
    ...[-1, 1].map((s) => v(s * 560, 760, (g) => { _cot(g, 0, 700, 86, _SON8, { vong: [120, 420] }); }, { ten: 'cot' + s, bong: 120 })),
    v(0, 1020, (g, q, K) => _banDai(g, K, 620, '#7a4a30'), { ten: 'bandai', bong: 230 }),
    v(-640, 1150, (g, q, K) => _banDai(g, K, 420, '#6f4228'), { ten: 'bantrai', bong: 180 }),
    v(650, 1180, (g, q, K) => _banDai(g, K, 420, '#6f4228'), { ten: 'banphai', bong: 180 }),
    ...[-200, 0, 200].map((x, i) => d('bathuong', x, 1000, { y: 96, s: 0.95, bong: 0, ten: 'bat' + i })),
    d('voruou', -820, 900, { s: 1, bong: 72 }), d('voruou', 840, 960, { s: 0.95, bong: 68 }), d('voruou', 120, 1320, { s: 0.9, bong: 66 }),
    d('chenruou', -560, 1130, { y: 96, s: 0.9, bong: 0 }), d('chenruou', 600, 1160, { y: 96, s: 0.9, bong: 0 }),
    d('mamcom', -640, 1120, { y: 96, s: 0.95, bong: 0 }), d('mamcom', 650, 1150, { y: 96, s: 0.95, bong: 0 }),
    ...[-1, 1].flatMap((s) => [d('ghedau', s * 380, 700, { s: 0.95, bong: 50 }), d('ghedau', s * 760, 1000, { s: 0.95, bong: 50 }), d('ghedau', s * 300, 1330, { s: 0.9, bong: 48 })]),
    d('giakiem', -900, 480, { s: 1.1, bong: 100 }), d('giagiao', 900, 500, { s: 1.05, bong: 100 }),
    d('binhphong', -960, 360, { w: 260, h: 300, mau: '#6b2f24', bong: 60 }),
    d('luhuong', 0, 620, { s: 1, bong: 48 }), d('donsu', 880, 1340, { s: 0.95, bong: 44 }),
    dd('longcung', -420, 640, { y: 620, treo: 1, s: 1, khi: _MOI }), dd('longcung', 420, 640, { y: 620, treo: 1, s: 1, le: 2, khi: _MOI }),
    dd('longcung', 0, 380, { y: 640, treo: 1, s: 1.1, khi: _MOI }),
    v(0, 1420, (g) => _nx(g, 9, { mau: '#6f6a5c', dau: 0 }), { khi: _MOI, bong: 60, ten: 'quanhung1' }),
    v(-520, 1460, (g) => _nx(g, 6, { mau: '#6a6252', dau: 0 }), { khi: _MOI, bong: 60, ten: 'quanhung2' }),
    v(560, 1470, (g) => _nx(g, 6, { mau: '#746c5c', dau: 0 }), { khi: _MOI, bong: 60, ten: 'quanhung3' })],
  den: [{ x: 0, y: 420, z: 400, r: 900, loai: 'long' }, { x: -420, y: 400, z: 640, r: 780, loai: 'long' }, { x: 420, y: 400, z: 640, r: 780, loai: 'long' },
    { x: 0, y: 300, z: 1500, r: 1000, rong: 250, loai: 'cua', khi: ['sang', 'trua', 'chieu'], tia: [210, 250, 460] }],
  dienanh: { bui: 0.95, no: 0.13 },
  goc: { toan: { x: 0, y: 235, z: -860, f: 1200, hor: 630 }, trung: { x: -140, y: 205, z: -180, f: 1320, hor: 610 }, can: { x: 280, y: 170, z: 520, f: 1430, hor: 580 },
    ban: { x: 0, y: 300, z: 560, f: 1160, hor: 500 }, cua: { x: 100, y: 205, z: -300, f: 1240, hor: 600, huong: 1 },
    san: { x: -420, y: 330, z: 300, f: 1120, hor: 520 }, cot: { x: 560, y: 190, z: 180, f: 1380, hor: 600 } },
  dung: { giua: [0, 620], ban: [0, 860], trai: [-480, 700], phai: [480, 700], cua: [0, 1340], san: [-200, 1100], cot: [520, 640] } });

themCanh('nhacaibang', { nhan: 'Nhà ở của bang chủ Cái Bang', nhom: 'vohiep', gio: 'chieu', hat: 182,
  phong: { w: 1200, d: 980, h: 520, san: _sgo2('#7a5f44', { n: 7 }), tran: _tg('#5a4030', { b: 56, n: 6 }),
    tuong: _g4(
      _vachTQ((g, w, h) => { // ban do song nui treo vach + gia binh khi
        kh(g, R(-170, -h + 120, 340, 210, 3), '#e2d6b4', (g) => { const r = rng(13);
          for (let i = 0; i < 7; i++) { const x = -150 + i * 46; net(g, [[x, -h + 300], [x + 14, -h + 250 - r() * 40], [x + 32, -h + 300]], 2.4, '#7a6a4a', 0.7); }
          net(g, [[-160, -h + 212], [-60, -h + 232], [40, -h + 206], [160, -h + 226]], 3, '#4f6a8a', 0.6);
          for (const [x, y] of [[-96, -h + 196], [26, -h + 252], [118, -h + 182]]) kh(g, _e(x, y, 7), '#a5322a', null, 2.2);
          _chuHan(g, '丐幫', 0, -h + 158, '#6a5a3a', 26); }, 4);
        _go(g, -178, -h + 112, 356, 14, '#5f4432', 3, 3);
        for (const s of [-1, 1]) net(g, [[s * 330, -h + 150], [s * 310, -90]], 9, '#5f4432', 0.7); }, '#6b4a38'),
      _vachTQ((g, w, h) => { _songCua(g, 0, -170, 240, 200, { n: 3 }); }, '#6b4a38'),
      _vachTQ(null, '#6b4a38'),
      _vachTQ((g, w, h) => { kh(g, R(-150, -400, 300, 400), '#2a1c1a', null, 4); }, '#6b4a38')) },
  vat: (m) => [
    v(-330, 640, (g, q, K) => _hop(g, K, 480, 90, 300, { mau: '#6b4a30', tren: '#8a6440' }), { ten: 'phan', bong: 200 }),
    d('goivuong', -452, 586, { y: 90, s: 0.72, bong: 0 }), d('chieurach', -300, 648, { y: 92, s: 0.52, bong: 0 }),
    v(-250, 666, (g) => { kh(g, curve([[-120, -14], [-60, -30], [40, -24], [116, -10], [110, 12], [-110, 16]]), '#7a5a46', (g) => { for (let i = -3; i < 4; i++) net(g, [[i * 34, -26], [i * 34 - 6, 12]], 2.4, '#5f4234', 0.6); }, 4); }, { ten: 'chan', bong: 0 }),
    d('trap', -520, 760, { s: 0.95, bong: 60 }), d('trap', 480, 700, { s: 0.8, bong: 56 }),
    d('dendau', 320, 560, { s: 0.9, bong: 40 }), d('chum', 470, 420, { s: 0.85, mau: '#6e4630', bong: 50 }),
    d('gaydanhcho', 540, 480, { s: 0.95, nghieng: 0.22, bong: 40 }),
    d('chongsach', 300, 760, { s: 0.9, bong: 44 }), d('cuonso', 180, 800, { y: 0, s: 0.85, bong: 30 }),
    d('choi', -560, 420, { s: 0.9, bong: 36 }), d('aotreo', 150, 300, { s: 0.95, bong: 0, mau: '#7a6a4e' }),
    d('ro', 420, 860, { s: 0.85, bong: 42 }), d('gui', -520, 900, { s: 0.8, bong: 44 }),
    d('bat', 160, 690, { s: 0.85, bong: 30 }), d('ghedau', 60, 620, { s: 0.9, bong: 48 }),
    d('voruou', -120, 860, { s: 0.85, bong: 56 }),
    ...(m.cu ? [cv('chuot', 300, 480)] : [])],
  den: [{ x: 320, y: 250, z: 560, r: 420, loai: 'nen' }, { x: 0, y: 260, z: 980, r: 760, rong: 220, loai: 'cua', khi: ['sang', 'trua', 'chieu'], tia: [190, 230, 420] }],
  goc: { toan: { x: 0, y: 215, z: -560, f: 1200, hor: 600 }, trung: { x: -110, y: 195, z: -60, f: 1320, hor: 590 }, can: { x: 200, y: 165, z: 420, f: 1440, hor: 570 },
    giuong: { x: -330, y: 230, z: 240, f: 1180, hor: 520 }, trap: { x: -430, y: 150, z: 460, f: 1460, hor: 560 }, cua: { x: 80, y: 200, z: -200, f: 1260, hor: 600, huong: 1 } },
  dung: { giua: [0, 520], giuong: [-330, 480], trap: [-500, 620], cua: [0, 860], trai: [-380, 560], phai: [360, 560] } });

themCanh('nhatieuphu', { nhan: 'Nhà tiều phu chân núi Thiếu Thất', nhom: 'vohiep', gio: 'sang', hat: 178,
  phong: { w: 1150, d: 950, h: 470, san: _sd('#7a6a52', { day: 0.4 }), tran: _tg('#4f4234', { b: 46, n: 5, tranh: 1 }),
    tuong: _g4(
      _vachDat((g, w, h) => { for (const [x, y] of [[-300, -h + 160], [280, -h + 180]]) kh(g, R(x - 64, y, 128, 84, 4), '#6a5a40', (g) => net(g, [[x, y], [x, y + 84]], 3, '#4f4230', 0.7), 4);
        for (let i = -2; i <= 2; i++) net(g, [[i * 220, -h + 20], [i * 220 + 6, -20]], 16, '#7a6248', 0.5); }),
      _vachDat((g, w, h) => { _songCua(g, 0, -150, 200, 170, { n: 2 }); }),
      _vachDat(),
      _vachDat((g, w, h) => { kh(g, R(-130, -350, 260, 350), '#2a1c1a', null, 4); })) },
  vat: (m) => [
    v(360, 520, (g) => { const r = rng(5); for (let j = 4; j >= 0; j--) for (let i = 0; i < 4 - (j & 1); i++) { const x = -96 + i * 56 + (j & 1) * 28, y = -j * 40;
      kh(g, R(x - 26, y - 38, 52, 38, 6), _m('#6f5236', '#8a6a44', r() * 0.6), null, 3.6);
      kh(g, _e(x + 26, y - 19, 11, 19), '#b59a6a', (g) => { g.strokeStyle = '#8a7048'; g.lineWidth = 1.6; for (let k2 = 1; k2 < 4; k2++) { g.beginPath(); g.ellipse(x + 26, y - 19, 11 - k2 * 3, 19 - k2 * 5, 0, 0, _T); g.stroke(); } }, 3.2); } }, { ten: 'dongcui', bong: 150 }),
    d('coigia', -420, 760, { s: 1, bong: 90 }), d('khungcui', -330, 420, { s: 0.95, bong: 110 }),
    d('bepba', 330, 760, { s: 1, bong: 70 }), d('noidong', 330, 740, { y: 60, s: 0.8, bong: 0 }),
    d('ganhcui', -150, 860, { s: 0.9, bong: 60 }), d('ro', 480, 860, { s: 0.85, bong: 44 }),
    d('gui', -520, 880, { s: 0.85, bong: 46 }), d('chum', 500, 560, { s: 0.8, mau: '#7a5238', bong: 48 }),
    d('sap', -180, 640, { w: 360, h: 70, d: 240, mau: '#6b4a34', bong: 150 }), d('chieurach', -180, 640, { y: 72, s: 0.95, bong: 0 }),
    d('bat', -60, 680, { s: 0.8, bong: 26 }), d('dendau', 120, 560, { s: 0.85, bong: 36 }),
    d('riu', 520, 420, { s: 0.9, bong: 36 }), d('thunggo', 180, 840, { s: 0.85, bong: 44 }),
    d('aotreo', -40, 280, { s: 0.9, bong: 0, mau: '#8a7558' }),
    cv('ga', 420, 900, { s: 0.8, khi: NGAY4 }), ],
  den: [{ x: 330, y: 230, z: 740, r: 420, loai: 'lua' }, { x: 0, y: 240, z: 950, r: 760, rong: 200, loai: 'cua', khi: ['sang', 'trua', 'chieu'], tia: [180, 220, 400] }],
  goc: { toan: { x: 0, y: 205, z: -540, f: 1200, hor: 590 }, trung: { x: -100, y: 190, z: -40, f: 1320, hor: 585 }, can: { x: 190, y: 160, z: 400, f: 1440, hor: 565 },
    cua: { x: 70, y: 195, z: -180, f: 1260, hor: 595, huong: 1 } },
  dung: { giua: [0, 500], trai: [-350, 540], phai: [340, 540], cua: [0, 840], bep: [330, 660] } });

themCanh('gackinh', { nhan: 'Gác chứa kinh Thiếu Lâm', nhom: 'vohiep', gio: 'sang', hat: 184,
  phong: { w: 1500, d: 1250, h: 640, san: _sgach(['#9a9288', '#8d8578', '#a39b90'], { a: 120 }), tran: _tg('#4f3626', { b: 64, n: 8 }),
    tuong: _g4(
      _vachTQ((g, w, h) => { kh(g, R(-230, -h + 80, 460, 104, 3), '#2f2422', (g) => { g.strokeStyle = _VANG8; g.lineWidth = 4; g.strokeRect(-218, -h + 92, 436, 80); _chuHan(g, '藏經閣', 0, -h + 154, '#e9c66a', 66); }, 4); }, '#6b4a38'),
      _vachTQ((g, w, h) => { for (const x of [-w / 4, w / 4]) _songCua(g, x, -230, 280, 260, { ngoai: (g) => { g.fillStyle = '#d6bf8a'; g.fillRect(x - 150, -480, 300, 260); } }); }, '#6b4a38'),
      _vachTQ(null, '#6b4a38'),
      _vachTQ((g, w, h) => { kh(g, R(-170, -430, 340, 430), '#2a1c1a', null, 4); }, '#6b4a38')) },
  vat: (m) => [
    // ba day gia go chat kinh sach
    ...[[-520, 520], [520, 560], [-480, 980]].map(([x, z], i) => v(x, z, (g, q, K) => { kh(g, R(-170, -560, 340, 560, 4), '#6b4a30', (g) => {
      for (let j = 0; j < 5; j++) { _go(g, -168, -112 * j - 22, 336, 16, '#a07a4c', 3, 2.8);
        for (let k2 = 0; k2 < 6; k2++) { const bx = -150 + k2 * 52, by = -112 * j - 36; kh(g, R(bx, by - 64, 44, 64, 3), _m('#e2cfa2', '#c2a46e', ((j + k2 + i) % 4) * 0.34), (g) => { net(g, [[bx + 7, by - 58], [bx + 7, by - 8]], 2.4, '#8a7046', 0.8); kh(g, R(bx + 13, by - 52, 20, 22, 2), '#a5322a', null, 1.8); }, 2.8); } }
      net(g, [[-170, -560], [-170, 0]], 10, '#5f4228', 0.7); net(g, [[170, -560], [170, 0]], 10, '#5f4228', 0.7); }, 5); }, { ten: 'gia' + i, bong: 170 })),
    d('kinhthu', 180, 820, { s: 1, bong: 40 }), d('chongsach', 280, 900, { s: 0.95, bong: 44 }),
    v(0, 1000, (g, q, K) => _banVuong(g, K, { w: 300, h: 92, d: 200, mau: '#7a5238' }), { ten: 'banviet', bong: 180 }),
    d('nghienbut', 0, 980, { y: 92, s: 0.85, bong: 0 }), d('caynen', 110, 980, { y: 92, s: 0.85, bong: 0 }),
    d('choi', 620, 760, { s: 0.95, bong: 40 }), d('luhuong', -140, 640, { s: 0.9, bong: 44 }),
    d('tuongphat', 0, 480, { s: 1.05, bong: 90 }), d('donsu', 600, 1080, { s: 0.9, bong: 44 }),
    d('thunggo', -620, 1150, { s: 0.85, bong: 46 }), d('ghedau', 150, 700, { s: 0.9, bong: 48 }),
    d('dengan', -300, 560, { s: 0.9, bong: 0 }), d('thangsan', 680, 420, { s: 0.95, bong: 60 }),
    ],
  den: [{ x: 0, y: 300, z: 1250, r: 900, rong: 230, loai: 'cua', khi: ['sang', 'trua', 'chieu'], tia: [200, 240, 440] },
    { x: -380, y: 380, z: 300, r: 620, loai: 'cua', khi: ['sang', 'trua'], rong: 180, tia: [180, 220, 400] }, { x: 0, y: 250, z: 980, r: 380, loai: 'nen' }],
  dienanh: { bui: 1.25, no: 0.16 },
  goc: { toan: { x: 0, y: 230, z: -700, f: 1200, hor: 620 }, trung: { x: -120, y: 200, z: -120, f: 1320, hor: 605 }, can: { x: 220, y: 168, z: 460, f: 1440, hor: 575 },
    gia: { x: -520, y: 220, z: 160, f: 1200, hor: 560 } },
  dung: { giua: [0, 700], trai: [-420, 760], phai: [420, 760], cua: [0, 1120], gia: [-300, 600] } });

themCanh('nhatranh', { nhan: 'Túp nhà tranh ngoài quan ải', nhom: 'vohiep', gio: 'chieu', hat: 176,
  phong: { w: 1000, d: 850, h: 430, san: _sd('#8a7a60', { day: 0.35 }), tran: _tg('#5a4e3a', { b: 42, n: 4, tranh: 1 }),
    tuong: _g4(
      (g, w, h) => { _tda(g, w, h, '#9a9184'); kh(g, R(-180, -h + 120, 360, 150, 4), '#6a5a40', null, 4); },
      (g, w, h) => { _tda(g, w, h, '#9a9184'); _songCua(g, 0, -140, 180, 150, { n: 2 }); },
      (g, w, h) => _tda(g, w, h, '#9a9184'),
      (g, w, h) => { _tda(g, w, h, '#9a9184'); kh(g, R(-120, -320, 240, 320), '#2a1c1a', null, 4); }) },
  vat: (m) => [
    v(-250, 560, (g, q, K) => _banVuong(g, K, { w: 300, h: 84, d: 180, mau: '#7a5a3a' }), { ten: 'banan', bong: 160 }),
    d('bathuong', -250, 540, { y: 84, s: 0.95, bong: 0, ten: 'batsut' }),
    d('bepba', 300, 640, { s: 0.95, bong: 70 }), d('noidong', 300, 620, { y: 58, s: 0.8, bong: 0 }),
    d('sap', -200, 760, { w: 320, h: 64, d: 220, mau: '#6b4a34', bong: 150 }), d('rom', -200, 760, { y: 66, s: 1, bong: 0 }),
    d('cayrom', 430, 760, { s: 0.95, bong: 60 }), d('cuoc', 450, 420, { s: 0.9, bong: 36 }),
    d('gui', -420, 700, { s: 0.85, bong: 44 }), d('ro', 420, 540, { s: 0.8, bong: 40 }),
    d('chum', -430, 440, { s: 0.8, mau: '#6e4630', bong: 46 }), d('dendau', -120, 540, { s: 0.85, bong: 34 }),
    d('aotreo', 60, 260, { s: 0.9, bong: 0, mau: '#8fa0a8' }), d('ghedau', -60, 620, { s: 0.85, bong: 46 }),
    d('thunggo', 160, 720, { s: 0.8, bong: 42 }), cv('cuu', 400, 820, { s: 0.85, khi: NGAY4 })],
  den: [{ x: 300, y: 215, z: 620, r: 400, loai: 'lua' }, { x: 0, y: 225, z: 850, r: 700, rong: 190, loai: 'cua', khi: ['sang', 'trua', 'chieu'], tia: [170, 210, 380] }],
  goc: { toan: { x: 0, y: 200, z: -480, f: 1200, hor: 585 }, trung: { x: -90, y: 185, z: -20, f: 1320, hor: 580 }, can: { x: 180, y: 158, z: 380, f: 1440, hor: 560 },
    bep: { x: 300, y: 175, z: 300, f: 1380, hor: 570 } },
  dung: { giua: [0, 480], ban: [-250, 420], bep: [300, 520], cua: [0, 760], trai: [-300, 520], phai: [300, 560] } });

themCanh('nguclieu', { nhan: 'Nhà ngục nước Liêu', nhom: 'vohiep', gio: 'dem', hat: 180,
  phong: { w: 1250, d: 1000, h: 520, san: _sgach(['#8a857c', '#948f86', '#7d7870'], { a: 150 }), tran: _tg('#3f382e', { b: 52, n: 6 }),
    tuong: _g4(
      (g, w, h) => { _tda(g, w, h, '#857f76'); for (const s of [-1, 1]) kh(g, R(s * 380 - 26, -h + 130, 52, 52, 4), '#2a2420', (g) => { for (let i = -1; i < 2; i++) net(g, [[s * 380 + i * 18, -h + 130], [s * 380 + i * 18, -h + 182]], 5, '#5a5048'); }, 3.4);
        for (let i = -3; i <= 3; i++) kh(g, R(i * 96 - 19, -430, 38, 430, 4), '#5a4430', (g) => net(g, [[i * 96, -420], [i * 96 + 4, -24]], 3.2, '#35251a', 0.6), 4.2);
        _go(g, -w / 2, -444, w, 28, '#5a4430', 3, 3.4); _go(g, -w / 2, -170, w, 20, '#5a4430', 3, 3.2); },
      (g, w, h) => { _tda(g, w, h, '#857f76'); for (const x of [-w / 4, w / 4]) kh(g, R(x - 40, -380, 80, 80, 4), '#2a2420', (g) => { for (let i = -1; i < 2; i++) net(g, [[x + i * 26, -380], [x + i * 26, -300]], 5, '#5a5048'); }, 3.4); },
      (g, w, h) => _tda(g, w, h, '#857f76'),
      (g, w, h) => { _tda(g, w, h, '#857f76'); kh(g, R(-110, -330, 220, 330), '#1a1410', null, 4);
        kh(g, R(-60, -380, 120, 70, 4), '#4f3a26', (g) => net(g, [[-60, -345], [60, -345]], 4, '#2f2016'), 3.6); }) },
  vat: (m) => [
    d('rom', -330, 700, { s: 1.1, bong: 120 }), d('chieurach', -330, 700, { y: 10, s: 1, bong: 0 }),
    v(380, 640, (g, q, K) => { kh(g, R(-120, -70, 240, 70, 6), '#5f564c', null, 5); }, { ten: 'bucda', bong: 130 }),
    d('xich', -140, 560, { s: 1, bong: 0 }), d('gong', 420, 500, { s: 0.95, bong: 50 }),
    d('bat', -200, 780, { s: 0.85, bong: 30 }), d('lunuoc', 520, 760, { s: 0.85, bong: 46 }),
    d('dendau', 180, 460, { s: 0.85, bong: 0 }), d('duoc', -560, 380, { s: 0.95, bong: 0, khi: DEM4 }),
    d('thunggo', 540, 900, { s: 0.8, bong: 44 }), d('dahoc', -600, 860, { s: 0.9, bong: 70 }),
    d('cotda', 600, 300, { s: 0.95, bong: 60 }), d('ro', -480, 900, { s: 0.75, bong: 40 }),
    d('choi', 580, 560, { s: 0.85, bong: 36 }), d('cuonvai', -420, 820, { s: 0.8, bong: 34 }),
    ...(m.cu ? [cv('chuot', 240, 620)] : [])],
  den: [{ x: -560, y: 250, z: 380, r: 520, loai: 'lua' }, { x: 180, y: 230, z: 460, r: 340, loai: 'nen' },
    { x: 0, y: 330, z: -40, r: 620, rong: 200, loai: 'trang', m: 0.7 }],
  dienanh: { bui: 1.1, no: 0.1 },
  goc: { toan: { x: 0, y: 215, z: -560, f: 1200, hor: 600 }, trung: { x: -110, y: 195, z: -60, f: 1320, hor: 590 }, can: { x: 200, y: 165, z: 420, f: 1440, hor: 570 } },
  dung: { giua: [0, 560], rom: [-330, 600], trai: [-350, 620], phai: [350, 620], cua: [0, 880] } });

themCanh('leulieu', { nhan: 'Lều lớn của vua Liêu', nhom: 'vohiep', gio: 'chieu', hat: 183,
  phong: { w: 1500, d: 1250, h: 600, san: _sg('#7a6a4e', { n: 6 }), tran: _tg('#5f4a32', { b: 60, n: 10, tron: 1 }),
    tuong: _g4(
      (g, w, h) => { kh(g, R(-w / 2, -h, w, h), '#d9cdb0', (g) => { const r = rng(17);
        for (let i = 0; i < 90; i++) { const x = -w / 2 + r() * w, y = -r() * h; net(g, [[x, y], [x + 40 + r() * 50, y + 4]], 2.4, '#bdb094', 0.5); }
        for (let i = -6; i <= 6; i++) net(g, [[i * 110, -h], [i * 100, 0]], 8, '#a89a7c', 0.6);
        _go(g, -w / 2, -h * 0.62, w, 20, '#7a5a3a', 3, 3.2); }, 4.4);
        // co phuon hai ben
        for (const s of [-1, 1]) { net(g, [[s * 520, -h + 40], [s * 520, -120]], 10, '#5f4a2e'); kh(g, R(s * 520 - 8, -h + 60, 110 * s > 0 ? 110 : -110, 230, 3), '#9a2f28', (g) => _chuHan(g, '遼', s * 520 + s * 52, -h + 170, _VANG8, 54), 3.4); } },
      (g, w, h) => { kh(g, R(-w / 2, -h, w, h), '#d9cdb0', (g) => { for (let i = -6; i <= 6; i++) net(g, [[i * 110, -h], [i * 100, 0]], 8, '#a89a7c', 0.6); }, 4.4); vat(g, 'thamtreo', 0, -h * 0.55, { w: 420, h: 300 }); },
      (g, w, h) => kh(g, R(-w / 2, -h, w, h), '#d9cdb0', (g) => { for (let i = -6; i <= 6; i++) net(g, [[i * 110, -h], [i * 100, 0]], 8, '#a89a7c', 0.6); }, 4.4),
      (g, w, h) => { kh(g, R(-w / 2, -h, w, h), '#d9cdb0', null, 4.4); kh(g, R(-200, -460, 400, 460), '#2a2018', (g) => { g.fillStyle = '#c9a868'; g.fillRect(-180, -440, 360, 420); }, 4); }) },
  vat: (m) => [
    v(0, 900, (g, q, K) => { kh(g, _e(0, 0, 210, 74), '#5f564c', (g) => { kh(g, _e(0, -6, 150, 50), '#2a2018', null, 4); }, 5.5);
      for (let i = 0; i < 9; i++) { const x = (i - 4) * 22; kh(g, R(x - 9, -14 - (i % 3) * 5, 18, 16 + (i % 3) * 5, 4), '#4a3a2c', null, 2.6); }
      g.save(); g.globalAlpha = 0.92; for (let i = 0; i < 6; i++) { const x = (i - 2.5) * 26; kh(g, curve([[x - 11, -14], [x - 4, -40 - (i % 3) * 14], [x + 6, -26], [x + 11, -12]]), i % 2 ? '#e0742a' : '#f0a93a', null, 0); } g.restore(); }, { ten: 'lolua', bong: 160 }),
    v(0, 1080, (g) => { const r = rng(7); kh(g, poly([-620, -150], [620, -150], [760, 110], [-760, 110]), '#7f3b2c', (g) => {
      kh(g, poly([-540, -126], [540, -126], [660, 86], [-660, 86]), '#9a5038', null, 3);
      for (let i = -5; i <= 5; i++) kh(g, poly([i * 104 - 22, -96], [i * 104 + 22, -96], [i * 112 + 27, 56], [i * 112 - 27, 56]), i % 2 ? '#a8763a' : '#8a4a33', null, 2);
      for (let i = 0; i < 30; i++) { const x = (r() - 0.5) * 1100, y = -120 + r() * 200; kh(g, _e(x, y, 9, 5), '#f0e2c0', null, 1.8); } }, 4); }, { ten: 'thamsan', bong: 0, lay: 0.1 }),
    d('yenngua', 560, 820, { s: 0.95, bong: 60 }),
    d('cung', 620, 560, { s: 0.95, bong: 44 }), d('bauten', 660, 640, { s: 0.9, bong: 40 }),
    v(-480, 760, (g, q, K) => _banVuong(g, K, { w: 280, h: 62, d: 190, mau: '#6b4a30' }), { ten: 'banthap', bong: 150 }),
    d('ambinhruou', -480, 740, { y: 62, s: 0.85, bong: 0 }), d('chenruou', -400, 740, { y: 62, s: 0.85, bong: 0 }),
    d('tuiairag', 420, 1020, { s: 0.9, bong: 50 }), d('dammoc', -640, 520, { s: 0.9, bong: 50 }),
    d('giuongda', 0, 540, { s: 1, bong: 0 }), d('dendau', 300, 620, { s: 0.85, bong: 36 }),
    d('chum', -620, 980, { s: 0.85, mau: '#6e4630', bong: 48 }), d('ro', 520, 1140, { s: 0.8, bong: 42 }),
    d('donsu', -300, 1180, { s: 0.9, bong: 44 }), d('thunggo', 220, 1120, { s: 0.8, bong: 42 })],
  den: [{ x: 0, y: 240, z: 900, r: 820, loai: 'lua' }, { x: 0, y: 300, z: 1250, r: 820, rong: 240, loai: 'cua', khi: ['sang', 'trua', 'chieu'], tia: [200, 240, 430] }],
  goc: { toan: { x: 0, y: 230, z: -700, f: 1200, hor: 620 }, trung: { x: -120, y: 200, z: -120, f: 1320, hor: 605 }, can: { x: 220, y: 168, z: 460, f: 1440, hor: 575 },
    cua: { x: 90, y: 205, z: -260, f: 1260, hor: 605, huong: 1 } },
  dung: { giua: [0, 640], lua: [0, 760], trai: [-420, 720], phai: [420, 720], cua: [0, 1120] } });

// --- BOI CANH NGOAI TROI tap 8 ---
themCanh('rungmo', { nhan: 'Rừng mơ ngoài quan ải', nhom: 'vohiep', ngoai: 1, gio: 'sang', hat: 150, xaSan: 3600, gan: 950, xaMu: 2700, troi: { nui: [150, 100, 54], nhon: 1 },
  san: _sd('#7a6e52', { day: 0.45, co: 1 }),
  trenSan(q, { p, m }) { _dm(q, p, [[-180, 2300, 120], [-40, 1500, 150], [-120, 820, 170], [20, 220, 200], [120, -280, 240]], '#a08c66');
    const r = rng(31); for (let i = 0; i < 240; i++) { const [x, y, s] = p((r() - 0.5) * 3200, -200 + r() * 1900); q.globalAlpha = 0.8;
      q.fillStyle = ['#e8c6d2', '#f2dfe6', '#d8aebe', '#c9b48a'][i % 4]; q.save(); q.translate(x, y); q.rotate(r() * 3); q.fill(_e(0, 0, 9 * s, 4 * s)); q.restore(); } q.globalAlpha = 1;
    for (let i = 0; i < 22; i++) { const [x, y, s] = p((r() - 0.5) * 2600, r() * 1500); _cb(q, x, y, s, r, '#7a8a4a'); } },
  vat: (m) => [
    v(0, 3300, (g) => { for (let i = 0; i < 26; i++) { g.save(); g.translate(-3800 + i * 300, 0); _cay(g, 'dao', { cao: 1300, seed: i }); g.restore(); } }, { ten: 'rungxa', lay: 0.25 }),
    ...[[-1050, 1850, 3], [980, 1950, 5], [-420, 1500, 7], [560, 1420, 9], [-1250, 1150, 11], [1180, 1080, 13]].map(([x, z, sd]) =>
      _tr(x, z, 'dao', { cao: 880 + (sd % 3) * 110, seed: sd, b: 1.1 })),
    _tr(-700, 760, 'dao', { cao: 720, seed: 17, b: 1.2 }), _tr(760, 700, 'dao', { cao: 680, seed: 19, b: 1.2 }),
    v(330, 520, (g) => { g.save(); g.rotate(1.3); _cay(g, 'dao', { cao: 620, seed: 23 }); g.restore(); }, { ten: 'caynga', bong: 150 }),
    d('dahoc', -560, 1200, { s: 1.4, bong: 130 }), d('dahoc', 620, 1450, { s: 1.1, seed: 4, bong: 110 }), d('dahoc', 160, 880, { s: 0.85, seed: 7, bong: 86 }),
    d('biada', -820, 1650, { s: 1.1, chu: '雁', bong: 90 }), d('modat', 420, 1750, { s: 1, bong: 90 }),
    d('cocmoc', 540, 1150, { s: 0.9, bong: 40 }),
    v(-380, 1320, (g) => _bui(g, { w: 280, h: 160, seed: 4 }), { lay: 0.3 }), v(640, 1700, (g) => _bui(g, { w: 320, h: 180, seed: 8 }), { lay: 0.3 }),
    d('cuichat', 820, 1250, { s: 0.9, bong: 60 }), d('hangrao', -1150, 820, { w: 420, h: 150, bong: 0 }),
    _cvat && cv('chim', -300, 1600, { y: 940, bay: 1, khi: NGAY4 }), cv('buom', 240, 640, { y: 140, bay: 1, khi: NGAY4 }), cv('domdom', -200, 760, { y: 200, bay: 1, khi: DEM4 })],
  dienanh: { bui: 1.1, no: 0.15 },
  goc: { toan: { x: 0, y: 260, z: -900, f: 1080, hor: 600 }, trung: { x: -130, y: 215, z: -200, f: 1280, hor: 585 }, can: { x: 240, y: 170, z: 420, f: 1440, hor: 565 } },
  dung: { giua: [0, 820], trai: [-480, 900], phai: [480, 900], xa: [0, 1500], duong: [40, 620] } });

themCanh('deonui', { nhan: 'Đường đèo vách núi', nhom: 'vohiep', ngoai: 1, gio: 'chieu', hat: 158, xaSan: 4200, gan: 1000, xaMu: 3000, troi: { nui: [200, 140, 80], nhon: 1, tuyetNui: 1 },
  san: _sd('#8a8276', { day: 0.5 }),
  trenSan(q, { p, m }) { _dm(q, p, [[-420, 2600, 150], [-120, 1700, 190], [80, 900, 230], [-60, 180, 280], [-260, -420, 330]], '#b6a284');
    const r = rng(37); for (let i = 0; i < 90; i++) { const [x, y, s] = p((r() - 0.5) * 3000, -300 + r() * 2200); q.globalAlpha = 0.6;
      q.fillStyle = r() < 0.5 ? '#9a9286' : '#6f6a60'; q.fill(_e(x, y, (7 + r() * 13) * s, (3 + r() * 5) * s)); } q.globalAlpha = 1;
    for (let i = 0; i < 16; i++) { const [x, y, s] = p((r() - 0.5) * 2400, r() * 1600); _cb(q, x, y, s * 0.8, r, '#6f8a46'); } },
  vat: (m) => [
    v(-1500, 2400, (g) => { const r = rng(9); kh(g, poly([-1400, 0], [-1100, -2200], [-500, -2600], [200, -2100], [500, 0]), '#7d766a', (g) => {
      for (let i = 0; i < 120; i++) { const x = -1350 + r() * 1800, y = -2500 * r(); g.fillStyle = _m('#7d766a', r() < 0.5 ? '#5f5a50' : '#9a9286', r() * 0.9);
        g.fill(poly([x, y], [x + 60 + r() * 120, y - 20 - r() * 60], [x + 90 + r() * 140, y + 50 + r() * 70], [x + 20, y + 40 + r() * 50])); }
      for (let i = 0; i < 9; i++) net(g, [[-1300 + i * 170, -2400 + i * 60], [-1150 + i * 180, -200 + i * 20]], 6, '#5a554c', 0.5);
      for (let i = 0; i < 7; i++) { const x = -1200 + r() * 1500, y = -2200 * r(); _cb(g, x, y, 0.9, r, '#6f8a46'); } }, 5.5); }, { ten: 'vachtrai', bong: 0, lay: 0.6 }),
    v(1550, 2300, (g) => { const r = rng(11); kh(g, poly([-500, 0], [-200, -2000], [500, -2500], [1200, -1900], [1400, 0]), '#8a8276', (g) => {
      for (let i = 0; i < 120; i++) { const x = -450 + r() * 1800, y = -2400 * r(); g.fillStyle = _m('#8a8276', r() < 0.5 ? '#6a645a' : '#a9a194', r() * 0.9);
        g.fill(poly([x, y], [x + 60 + r() * 120, y - 20 - r() * 60], [x + 90 + r() * 140, y + 50 + r() * 70], [x + 20, y + 40 + r() * 50])); }
      for (let i = 0; i < 9; i++) net(g, [[-400 + i * 180, -2300 + i * 50], [-250 + i * 190, -200 + i * 20]], 6, '#655f55', 0.5);
      for (let i = 0; i < 7; i++) { const x = -300 + r() * 1500, y = -2100 * r(); _cb(g, x, y, 0.9, r, '#6f8a46'); } }, 5.5); }, { ten: 'vachphai', bong: 0, lay: 0.6 }),
    d('dahoc', -820, 1450, { s: 1.6, bong: 150 }), d('dahoc', 880, 1250, { s: 1.3, seed: 4, bong: 130 }), d('dahoc', -420, 820, { s: 1, seed: 7, bong: 95 }),
    d('cotda', 760, 1750, { s: 1.1, bong: 80 }), d('biada', -680, 1850, { s: 1.05, chu: '關', bong: 86 }),
    _tr(-1180, 1650, 'thong', { cao: 900, seed: 3 }), _tr(1240, 1500, 'thong', { cao: 820, seed: 5 }), _tr(-1320, 1050, 'thong', { cao: 700, seed: 7 }),
    v(-540, 1150, (g) => _bui(g, { w: 300, h: 170, seed: 6 }), { lay: 0.3 }), v(620, 1550, (g) => _bui(g, { w: 260, h: 150, seed: 9 }), { lay: 0.3 }),
    d('duongxi', 480, 980, { s: 1, bong: 60 }), d('cocmoc', 320, 1680, { s: 0.9, bong: 44 }), d('ganhcui', -150, 760, { s: 0.85, bong: 56 }),
    cv('chim', 200, 2100, { y: 1100, bay: 1, khi: NGAY4 })],
  dienanh: { bui: 1.2, no: 0.17 },
  goc: { toan: { x: 0, y: 300, z: -1000, f: 1020, hor: 610 }, trung: { x: -140, y: 225, z: -260, f: 1260, hor: 590 }, can: { x: 250, y: 172, z: 400, f: 1440, hor: 568 },
    duong: { x: -60, y: 400, z: 320, f: 1100, hor: 520 } },
  dung: { giua: [0, 840], trai: [-520, 920], phai: [520, 920], duong: [-60, 620], xa: [0, 1600] } });

themCanh('doihoi', { nhan: 'Đồi họp anh hùng', nhom: 'vohiep', ngoai: 1, gio: 'chieu', hat: 170, xaSan: 4000, gan: 1050, xaMu: 2900, troi: { nui: [120, 80, 46] },
  san: _sc('#8a9a58', { day: 0.5 }),
  trenSan(q, { p, m }) { _dm(q, p, [[-260, 2400, 160], [-60, 1600, 200], [60, 900, 240], [-40, 240, 290]], '#b09a70');
    const r = rng(41); for (let i = 0; i < 40; i++) { const [x, y, s] = p((r() - 0.5) * 3000, r() * 1900); _cb(q, x, y, s, r, r() < 0.5 ? '#7f9a4a' : '#9aa85a'); } },
  vat: (m) => [
    v(0, 3400, (g) => { for (const [x, w, h, c] of [[-1500, 2600, 760, '#7f8a66'], [900, 2400, 640, '#8a9470'], [-200, 2000, 520, '#94a078']]) { g.save(); g.translate(x, 0); _nui(g, w, h, c, 7); g.restore(); } }, { ten: 'doixa', lay: 0.2 }),
    ...[[-1250, 2100, 3], [1150, 2000, 5], [-780, 1600, 7], [820, 1500, 9]].map(([x, z, sd]) => _tr(x, z, 'thong', { cao: 820, seed: sd })),
    _tr(-420, 1050, 'tung', { cao: 620, seed: 13 }), _tr(520, 980, 'tung', { cao: 580, seed: 15 }),
    d('dahoc', -640, 1250, { s: 1.3, bong: 120 }), d('dahoc', 700, 1380, { s: 1.1, seed: 4, bong: 110 }),
    d('leucho', -980, 1150, { s: 1.1, bong: 120 }), d('leucho', 1020, 1220, { s: 1, seed: 3, bong: 110 }),
    d('cophuon', -300, 900, { s: 1.1, chu: '丐', bong: 50 }), d('cophuon', 340, 940, { s: 1.05, chu: '義', bong: 50 }),
    d('trongtran', 560, 780, { s: 0.95, bong: 70 }), d('voruou', -180, 760, { s: 0.9, bong: 60 }),
    d('giagiao', -520, 700, { s: 1, bong: 90 }), d('chong', 240, 820, { w: 300, h: 60, bong: 110 }),
    v(-620, 1700, (g) => _nx(g, 10, { mau: '#6f6a5c', dau: 0 }), { bong: 60, ten: 'dam1' }),
    v(640, 1760, (g) => _nx(g, 10, { mau: '#746c5c', dau: 0 }), { bong: 60, ten: 'dam2' }),
    v(0, 1980, (g) => _nx(g, 14, { mau: '#6a6252', dau: 0 }), { bong: 60, ten: 'dam3' }),
    cv('chim', -200, 2200, { y: 1000, bay: 1, khi: NGAY4 })],
  dienanh: { bui: 1, no: 0.16 },
  goc: { toan: { x: 0, y: 320, z: -1100, f: 1020, hor: 620 }, trung: { x: -130, y: 230, z: -240, f: 1260, hor: 592 }, can: { x: 240, y: 172, z: 420, f: 1440, hor: 568 } },
  dung: { giua: [0, 860], trai: [-500, 940], phai: [500, 940], dam: [0, 1500], buc: [240, 760] } });

themCanh('phocho', { nhan: 'Phố chợ thị trấn Bắc Tống', nhom: 'vohiep', ngoai: 1, gio: 'sang', hat: 176, xaSan: 3400, gan: 900, xaMu: 2500, troi: { nui: [26, 18, 0.08], lom: 0.3 },
  san: _sgach(['#a09888', '#948c7e', '#aaa294'], { a: 140 }),
  trenSan(q, { p, m }) { const r = rng(43); for (let i = 0; i < 120; i++) { const [x, y, s] = p((r() - 0.5) * 2600, -200 + r() * 1800);
      q.globalAlpha = 0.5; q.fillStyle = r() < 0.5 ? '#8a8274' : '#b2a898'; q.fill(_e(x, y, (9 + r() * 15) * s, (4 + r() * 5) * s)); } q.globalAlpha = 1; },
  vat: (m) => [
    // hai day nha pho hai ben
    ...[-1, 1].flatMap((s) => [1700, 1150, 700].map((z, i) => v(s * (1050 + i * 90), z, (g) => {
      kh(g, R(-360, -520, 720, 520), '#9a8a70', (g) => { _tg2(g, 720, 520, '#9a8a70', { b: 80 });
        kh(g, R(-150, -330, 300, 330), '#5f4430', (g) => { for (let k2 = 0; k2 < 5; k2++) net(g, [[-140 + k2 * 70, -325], [-140 + k2 * 70, -10]], 7, '#3f2c1e', 0.7); }, 3.6);
        kh(g, R(-330, -470, 170, 90, 3), '#7a2f26', (g) => _chuHan(g, ['酒', '茶', '米'][i], -245, -404, '#e9c66a', 54), 3.4); }, 4.4);
      g.translate(0, -520); _mai2(g, 800, 90, { loai: 'ong', mau: '#6b5a48' }); }, { ten: 'nha' + s + i, bong: 320 }))),
    d('bienhieu', -620, 820, { s: 1, chu: '肉', bong: 0 }), d('bienhieu', 660, 880, { s: 1, chu: '布', bong: 0 }),
    d('leucho', -420, 1020, { s: 1.15, bong: 130 }), d('leucho', 480, 1080, { s: 1.1, seed: 3, bong: 120 }),
    d('banthap', -300, 880, { s: 0.95, bong: 60 }), d('thungton', 560, 960, { s: 0.85, bong: 50 }),
    d('ganhcanh', -180, 820, { s: 0.95, bong: 70 }), d('quangganh', 240, 860, { s: 0.95, bong: 70 }),
    d('kienhang', -560, 660, { s: 0.9, bong: 60 }), d('ro', 420, 700, { s: 0.85, bong: 46 }),
    d('gui', -300, 640, { s: 0.85, bong: 46 }), d('chum', 600, 1150, { s: 0.9, mau: '#6e4630', bong: 56 }),
    d('xecutkit', 760, 1320, { s: 0.95, bong: 90 }), d('coruou', -760, 1240, { s: 1, bong: 60 }),
    d('nia', 120, 620, { dung: 'gao', s: 1.2, bong: 36 }), d('dontre', -680, 980, { s: 0.9, bong: 50 }),
    v(0, 1900, (g) => _nx(g, 12, { mau: '#6f6a5c', dau: 0 }), { bong: 60, ten: 'damcho' }),
    v(-520, 1500, (g) => _nx(g, 7, { mau: '#746c5c', dau: 0 }), { bong: 60, ten: 'damcho2' }),
    cv('cho', 520, 980, { nam: 1, bong: 44, s: 0.85 }), cv('ga', -360, 760, { an: 1, bong: 22 })],
  dienanh: { bui: 1.05, no: 0.14 },
  goc: { toan: { x: 0, y: 300, z: -900, f: 1060, hor: 612 }, trung: { x: -120, y: 220, z: -180, f: 1280, hor: 590 }, can: { x: 230, y: 170, z: 430, f: 1440, hor: 566 },
    quan: { x: -520, y: 215, z: 520, f: 1300, hor: 580 } },
  dung: { giua: [0, 820], trai: [-480, 880], phai: [480, 880], quan: [-420, 760], dam: [0, 1400] } });

themCanh('thaonguyen', { nhan: 'Thảo nguyên nước Liêu', nhom: 'vohiep', ngoai: 1, gio: 'sang', hat: 148, xaSan: 5200, gan: 1100, xaMu: 3600, troi: { nui: [70, 44, 24], lom: 0.5 },
  san: _sc('#9aa858', { day: 0.55 }),
  trenSan(q, { p, m }) { const r = rng(47); for (let i = 0; i < 300; i++) { const [x, y, s] = p((r() - 0.5) * 4200, -300 + r() * 2600);
      q.globalAlpha = 0.75; q.strokeStyle = ['#8fa553', '#c9c070', '#6f8a44', '#a8a04a'][i % 4]; q.lineWidth = 2.4 * s;
      q.beginPath(); q.moveTo(x, y); q.lineTo(x + (r() - 0.5) * 16 * s, y - (14 + r() * 20) * s); q.stroke(); } q.globalAlpha = 1;
    for (let i = 0; i < 24; i++) { const [x, y, s] = p((r() - 0.5) * 3400, r() * 2000); _cb(q, x, y, s, r, '#8a9a4a'); } },
  vat: (m) => [
    v(0, 4600, (g) => { for (const [x, w, h, c] of [[-1900, 3000, 420, '#8a9478'], [1500, 2600, 360, '#949c80']]) { g.save(); g.translate(x, 0); _nui(g, w, h, c, 5); g.restore(); } }, { ten: 'doixa', lay: 0.15 }),
    d('ger', -1150, 2000, { s: 1.3, bong: 200 }), d('ger', 1080, 1850, { s: 1.15, seed: 3, bong: 180 }), d('ger', -380, 2450, { s: 1, seed: 5, bong: 160 }),
    d('hangrao', 900, 1250, { w: 460, h: 150, bong: 0 }), d('xegomongol', -820, 1180, { s: 1, bong: 110 }),
    d('danmorin', 520, 860, { s: 0.9, bong: 50 }), d('tuiairag', -260, 800, { s: 0.9, bong: 50 }),
    d('yenngua', 300, 920, { s: 0.9, bong: 56 }), d('dahoc', -600, 1350, { s: 1.1, bong: 100 }),
    d('cayrom', 760, 1550, { s: 1, bong: 90 }), d('cophuon', -140, 1050, { s: 1.05, chu: '遼', bong: 50 }),
    _khoi(-1150, 2000, 420, { cao: 360, rong: 90, a: 0.26 }),
    cv('ngua', -480, 1500, { s: 1.1, bong: 70 }), cv('ngua', 560, 1680, { s: 1, le: 2, bong: 70 }),
    cv('cuu', -220, 1180, { s: 0.9, bong: 50 }), cv('cuu', 180, 1280, { s: 0.85, le: 1, bong: 48 }),
    cv('chim', 0, 2600, { y: 1200, bay: 1, khi: NGAY4 })],
  dienanh: { bui: 0.9, no: 0.18 },
  goc: { toan: { x: 0, y: 340, z: -1200, f: 980, hor: 640 }, trung: { x: -140, y: 235, z: -300, f: 1250, hor: 600 }, can: { x: 250, y: 172, z: 420, f: 1440, hor: 570 },
    thap: { x: 0, y: 95, z: 180, f: 1320, hor: 660 } },
  dung: { giua: [0, 900], trai: [-520, 980], phai: [520, 980], leu: [-1150, 1800], xa: [0, 1800] } });

themCanh('hodem', { nhan: 'Mặt hồ ban đêm', nhom: 'vohiep', ngoai: 1, gio: 'dem', hat: 140, xaSan: 4600, gan: 1000, xaMu: 3200, troi: { nui: [110, 70, 40], nhon: 1 },
  san: _sd('#6a6250', { day: 0.4, co: 1 }),
  trenSan(q, { p, m }) { const r = rng(53); // mep nuoc o xa
    const yb = p(0, 1500)[1]; q.fillStyle = _M.gio === 'dem' ? '#2b3a58' : '#5f8fa0'; q.fillRect(-2600, yb - 1400, 5200, 1400 + 10);
    q.save(); q.globalAlpha = 0.5; for (let i = 0; i < 40; i++) { const yy = yb - r() * 1200; q.fillStyle = _M.gio === 'dem' ? '#8fa6d8' : '#cfe2ea';
      q.fillRect(-1200 + r() * 2400, yy, 60 + r() * 220, 3); } q.restore();
    _dm(q, p, [[-260, 1480, 140], [-60, 1000, 180], [60, 400, 220], [-40, -200, 270]], '#9a8a6a');
    for (let i = 0; i < 18; i++) { const [x, y, s] = p((r() - 0.5) * 2200, r() * 1100); _cb(q, x, y, s, r, '#5f7a40'); } },
  vat: (m) => [
    v(0, 3600, (g) => { for (const [x, w, h, c] of [[-1400, 2600, 700, '#3c4458'], [1200, 2400, 600, '#454d60']]) { g.save(); g.translate(x, 0); _nui(g, w, h, c, 9); g.restore(); } }, { ten: 'nuixa', lay: 0.2 }),
    _tr(-980, 1250, 'lieu', { cao: 820, seed: 3 }), _tr(1020, 1180, 'lieu', { cao: 760, seed: 5 }), _tr(-520, 900, 'lieu', { cao: 640, seed: 7 }),
    d('thuyennan', 420, 1420, { s: 1.1, bong: 110 }), d('cauao', -300, 1380, { s: 1.05, bong: 0 }),
    d('dahoc', -700, 1050, { s: 1.2, bong: 110 }), d('dahoc', 760, 1120, { s: 1, seed: 4, bong: 95 }),
    d('duoc', -420, 700, { s: 1, bong: 0 }), d('dengan', 480, 760, { s: 0.95, bong: 0 }),
    d('cocmoc', 300, 980, { s: 0.9, bong: 44 }),
    v(-620, 1150, (g) => _bui(g, { w: 300, h: 170, seed: 6 }), { lay: 0.3 }), v(660, 1320, (g) => _bui(g, { w: 260, h: 150, seed: 9 }), { lay: 0.3 }),
    d('lucuisan', 180, 1180, { s: 0.9, bong: 56 }), d('hangrao', -1100, 820, { w: 400, h: 140, bong: 0 }),
    cv('domdom', 0, 820, { y: 150, w: 1600, n: 18, khi: DEM4 }), cv('chim', 200, 1900, { y: 900, bay: 1, khi: NGAY4 })],
  den: [{ x: -420, y: 230, z: 700, r: 460, loai: 'lua' }, { x: 480, y: 220, z: 760, r: 320, loai: 'nen' }],
  dienanh: { bui: 1.3, no: 0.12 },
  goc: { toan: { x: 0, y: 300, z: -1000, f: 1040, hor: 615 }, trung: { x: -130, y: 222, z: -220, f: 1270, hor: 592 }, can: { x: 240, y: 170, z: 430, f: 1440, hor: 566 } },
  dung: { giua: [0, 840], trai: [-500, 900], phai: [500, 900], bo: [0, 1250], xa: [0, 1450] } });

// --- VAI: Ninh Trung Tac (vo Nhac Bat Quan, phai Hoa Son).
// Nguon chi cho biet "pho cu my mao" va ngoai hieu "Hoa Son Ngoc Nu"; khong mot chu nao ve
// mat, toc hay ao quan. Toan bo hinh thuc duoi day la dung, co y dat canh Nhac Bat Quan:
// chong ao luc tham co ve lua va cay quat; vo ao vai moc, khong trang suc, kiem giat ben hong.
themVai('tac', { kmieng: 'vua', mui: 'nho', nhom: N4, nhan: 'Ninh Trung Tắc', nuoc: 'Trung Quốc, giang hồ',
  nu: 1, tuoi: 45, da: '#f2ddc6', mat: 'bauhien', kmat: 'dai', kmay: 'thang', moi: '#b4635c',
  tocC: '#33292f', toc: { sau: 'buito', truoc: 'regiua' }, tuthe: 'thukiem', bo: {
  thuong: { ao: { k: 'giao', tay: 'thuong', mau: '#eae4d4', ve: '#8fb0a2', lot: '#f8f4e8', dai: 98 },
    that: that4('#6f8f80', 7, 64), duoi: { k: 'vay', mau: '#dfe6e0', dai: 6, xep: 8 },
    chan: { k: 'giay', mau: '#7a7266' }, phu: [{ k: 'kiemben' }], dau: { mu: 'khong', tram: 'go' } },
  luyen: { ao: { k: 'giao', tay: 'thuong', mau: '#cfd6cc', ve: '#6f8f80', lot: '#eef1ea', dai: 92 },
    that: that4('#53685e', 8, 60), duoi: { k: 'quan', mau: '#bcc4bb' },
    chan: { k: 'giay', mau: '#5f5a50' }, phu: [{ k: 'kiemben' }], dau: { mu: 'khong' } },
  le: { ao: { k: 'vien', tay: 'thung', mau: '#f3eee2', ve: '#6f8f80', lot: '#f8f4e8', dai: 104, thung: 40, van: 'may', vanC: '#cfd8d2' },
    that: that4('#6f8f80', 8, 64), duoi: { k: 'vay', mau: '#eef3ee', dai: 7, xep: 10 },
    chan: { k: 'giay', mau: '#6a6358' }, dau: { mu: 'khong', tram: 'hoa' } } } });
