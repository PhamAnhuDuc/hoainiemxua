// canh-monphai.js — mon phai va noi tu luyen: dai dien chua nui, san luyen vo, dinh luan kiem,
// cung tren dinh nui, hang song, dan phong. Nguon: references/tu-lieu-vohiep.md
import { TAU, INK, curve, ell, R, poly, kh, net, mix, toi, sang, lerp, clamp, rng, lg, rg } from './but.js';
import { vat } from './vat.js'; import { themCanh, M } from './may.js';
import { GO, go, cot, tuongVua, tuongGach, tuongDa, tuongDat, vachGo, xa, reu, coBui, sanGach, sanGo, sanDat, sanDaLat, sanCo, duongMon, vung } from './chatlieu.js';
import { hop, mai, bacThem, khungNhin } from './nha.js';
import { cay, bui, hangCay, luyTre } from './cay.js'; import { chuHan } from './do.js'; import { nguoiXa } from './do5.js';
import { d, dd, cv, v, vd, khoi, goc4, tranGo, cotTru, mangnhen, CU, MOI, DEM, NGAY, ho, gonHo } from './dung.js';
import { dien } from './canh-donga.js'; import { bienMay, luongSang } from './dienanh.js';
import './do2.js'; import './do3.js'; import './do4.js'; import './do6.js'; import './vohiep.js';

const dem = (den) => den.map((a) => ({ khi: ['dem'], ...a })), toiRoi = () => M.gio === 'dem' && !M.cu;
const DA = '#9a948a', SON = '#a5322a', VANG = '#d9a63a';
// vach go son do kieu dien chua: chan tuong da, than go, xa ngang
const vachDien = (ve, c = '#8a3028') => (g, w, h) => { tuongVua(g, w, h, '#e0d6c0', { va: M.cu ? 1 : 0, seed: w }); kh(g, R(-w / 2, -h * 0.18, w, h * 0.18), DA, (g) => tuongDa(g, w, h * 0.18, DA, { seed: 3 }), 3.6);
  go(g, -w / 2, -h, w, 34, c, 3, 3.6); go(g, -w / 2, -h * 0.74, w, 20, c, 4, 3.2); ve?.(g, w, h); };
// nhu da tren tran hang
const nhuDa = (g, w, n, seed, c = '#8f8a80', xuong = 1) => { const r = rng(seed); for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 0.2 + r() * 0.6) * w / n, L = (26 + r() * 74) * xuong, b = 7 + r() * 11;
  kh(g, curve([[x - b, 0, 1], [x - b * 0.35, L * 0.4], [x, L, 1], [x + b * 0.45, L * 0.4], [x + b, 0, 1]]), mix(c, r() < 0.5 ? '#6a645c' : '#a8a298', r() * 0.5), (g) => { g.fillStyle = '#ffffff22'; g.fillRect(x - b, 0, b * 0.7, L); }, 2.6); } };
// vach hang: da lo thien, khoi tron chong len nhau, khong phai gach
const vachHang = (g, w, h, c = '#8a847a', seed = 3) => { const r = rng(seed); kh(g, R(-w / 2, -h, w, h), c, (g) => {
  for (let i = 0; i < 46; i++) { const x = -w / 2 + r() * w, y = -r() * h, R2 = 40 + r() * 120; g.fillStyle = mix(c, r() < 0.5 ? '#6f6960' : '#a8a298', r() * 0.55); g.beginPath(); g.ellipse(x, y, R2, R2 * (0.45 + r() * 0.4), r(), 0, TAU); g.fill(); }
  for (let i = 0; i < 14; i++) { const x = -w / 2 + r() * w, y = -r() * h; net(g, [[x, y], [x + (r() - 0.5) * 120, y + 40 + r() * 90]], 2.4, '#5f5952', 0.5); }
  g.fillStyle = lg(g, 0, -h, 0, 0, [0, '#00000044'], [0.5, '#00000000'], [1, '#2a202044']); g.fillRect(-w / 2, -h, w, h); }, 4); };

// ================= DAI DIEN CHUA NUI =================
themCanh('daiden', { nhan: 'Đại điện chùa núi', nhom: 'vohiep', gio: 'sang', hat: 151,
  phong: { w: 1980, d: 1360, h: 720, san: sanGach(['#a8a096', '#9a9288', '#b2aa9e'], { a: 130 }), tran: tranGo('#5a3626', { b: 76, n: 8 }),
    tuong: goc4(
      // sau: tuong Phat lon tren toa sen, hai hoanh phi
      vachDien((g, w, h) => {
        kh(g, R(-330, -h * 0.98, 660, h * 0.98, 6), '#c9b48a', (g) => { g.fillStyle = lg(g, 0, -h, 0, 0, [0, '#e0cfa8'], [1, '#b09a72']); g.fillRect(-330, -h, 660, h); }, 4);
        g.save(); g.translate(0, -120);
        kh(g, curve([[-250, 0, 1], [-220, -56], [-120, -86], [0, -94, 1], [120, -86], [220, -56], [250, 0, 1]]), '#d9a0a8', (g) => { for (let i = -4; i <= 4; i++) kh(g, curve([[i * 54 - 34, -10, 1], [i * 54 - 20, -70], [i * 54, -96, 1], [i * 54 + 20, -70], [i * 54 + 34, -10, 1]]), i & 1 ? '#efc0c6' : '#e8a8b2', null, 2.8); }, 4);   // toa sen
        g.translate(0, -94);
        g.save(); g.globalAlpha = 0.55; g.fillStyle = rg(g, 0, -250, 200, [0, '#fff6cc'], [0.55, '#ffe08a66'], [1, '#ffe08a00']); g.fillRect(-220, -460, 440, 440); g.restore();   // hao quang
        kh(g, curve([[-200, 0, 1], [-186, -40], [-120, -62], [0, -70, 1], [120, -62], [186, -40], [200, 0, 1]]), '#e0b44a', null, 4.2);   // chan xep bang
        kh(g, curve([[-128, -58, 1], [-146, -140], [-120, -218], [-66, -258], [0, -268, 1], [66, -258], [120, -218], [146, -140], [128, -58, 1]]), VANG, (g) => { g.fillStyle = lg(g, -146, 0, 146, 0, [0, '#ffe9a8'], [0.45, '#e2b148'], [1, '#a8762a']); g.fillRect(-150, -270, 300, 230);
          kh(g, curve([[-96, -210, 1], [-30, -244], [0, -248, 1], [30, -244], [96, -210, 1], [60, -196], [0, -190, 1], [-60, -196]]), '#c9922e', null, 3);   // co ao
          for (const s2 of [-1, 1]) net(g, [[s2 * 104, -200], [s2 * 122, -130], [s2 * 86, -74]], 11, '#c9922e'); net(g, [[-70, -84], [0, -70], [70, -84]], 9, '#c9922e'); }, 4.4);   // than + tay trong long
        kh(g, ell(0, -300, 52, 58), VANG, (g) => { g.fillStyle = '#c9922e'; for (const s2 of [-1, 1]) { g.fill(ell(s2 * 20, -306, 10, 4)); net(g, [[s2 * 10, -330], [s2 * 30, -325]], 3.4, '#b8832a'); } net(g, [[-15, -278], [15, -278]], 3.4, '#b8832a'); }, 4);   // dau
        kh(g, curve([[-50, -316, 1], [-44, -348], [0, -362, 1], [44, -348], [50, -316, 1]]), '#caa040', (g) => { for (let i = 0; i < 9; i++) kh(g, ell(-40 + i * 10, -344 - (i % 2) * 7, 6, 6), '#b8872e', null, 1.4); }, 3);   // toc xoan
        kh(g, ell(0, -376, 11, 13), '#e0b44a', null, 2.6); g.restore();
        kh(g, R(-420, -h + 28, 840, 92, 3), '#2f3a2c', (g) => { g.strokeStyle = VANG; g.lineWidth = 4; g.strokeRect(-406, -h + 40, 812, 68); chuHan(g, '大雄寶殿', 0, -h + 76, '#e9c66a', 62); }, 4);
        for (const s of [-1, 1]) { kh(g, R(s * 560 - 46, -h * 0.82, 92, h * 0.6, 3), '#7a2a24', (g) => chuHan(g, s < 0 ? '慈悲為懷' : '普渡眾生', s * 560, -h * 0.52, '#e9c66a', 54, 1), 3.6); }
      }),
      vachDien((g, w, h) => { for (const x of [-w / 4, w / 4]) { kh(g, R(x - 150, -h * 0.74, 300, h * 0.44, 4), '#2a1c1a', (g) => { if (!toiRoi()) { g.fillStyle = rg(g, x, -h * 0.5, 230, [0, '#fff0c8'], [1, '#f0a85000']); g.fillRect(x - 160, -h, 320, h); } }, 3.6); for (let i = 1; i < 6; i++) net(g, [[x - 150 + i * 50, -h * 0.74], [x - 150 + i * 50, -h * 0.3]], 7, '#7a3a28'); } }),
      vachDien((g, w, h) => { kh(g, R(-280, -420, 560, 420), '#2a1c1a', null, 4); for (const s of [-1, 1]) kh(g, R(s * 140 - 132, -412, 264, 412, 2), '#8a3028', (g) => { for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) kh(g, ell(s * 140 - 92 + i * 62, -370 + j * 86, 8), VANG, null, 2); }, 3.6); go(g, -300, -446, 600, 30, '#5f2a22', 3, 3.6); }),
      vachDien((g, w, h) => { for (const s of [-1, 1]) vat(g, 'tranhcuon', s * w / 4, -h + 190, { w: 130, h: 340, ve: s < 0 ? 'truc' : null }); kh(g, R(-120, -h * 0.5, 240, h * 0.34, 3), '#6a4a30', (g) => chuHan(g, '禪', 0, -h * 0.34, '#e0d0a0', 76), 3.4); })) },
  vat: (m) => [
    v(0, 980, (g, q, K) => { hop(g, K, 520, 120, 220, { mau: '#7a3a28', tren: '#9a5a38', truoc: (g, w, h) => { for (let i = 0; i < 5; i++) kh(g, R(-w / 2 + 16 + i * (w - 32) / 5, -h + 14, (w - 46) / 5, h - 28, 2), '#8a4430', (g) => { const X = -w / 2 + 16 + i * (w - 32) / 5 + (w - 46) / 10; chuHan(g, '佛', X, -h / 2 + 10, '#e9c66a', 26); }, 2.6); } }); }, { ten: 'banle', bong: 180 }),
    d('luhuong', 0, 900, { y: 120, s: 1.5, bong: 0 }), d('caynen', -180, 900, { y: 120, s: 1.1, bong: 0 }), d('caynen', 180, 900, { y: 120, s: 1.1, le: 2, bong: 0 }),
    d('dinhdong', -560, 1120, { s: 1.5, bong: 110, khoi: m.cu ? 0 : 1 }),
    ...[0, 1, 2].flatMap((i) => [-1, 1].map((s) => d('dontron', s * 300, 420 + i * 230, { s: 1.15, mau: '#7a5a3a', bong: 46, ten: 'bodoan' }))),
    v(760, 760, (g) => { kh(g, R(-50, -300, 100, 300, 4), '#6b4a30', null, 3.6); for (const y of [-300, -160]) go(g, -80, y, 160, 20, '#8a5f3e', 3, 3); g.translate(0, -320); vat(g, 'chuong', 0, 0, { s: 1.4 }); }, { ten: 'giachuong', bong: 120 }),
    v(-760, 760, (g) => { kh(g, R(-50, -300, 100, 300, 4), '#6b4a30', null, 3.6); go(g, -80, -300, 160, 20, '#8a5f3e', 3, 3); g.translate(0, -230); g.rotate(0.1); vat(g, 'trong', 0, 0, { s: 1.5 }); }, { ten: 'giatrong', bong: 120 }),
    d('tichtruong', 620, 380, { s: 1.1, bong: 40 }), d('chongsach', -640, 420, { s: 1, bong: 60 }),
    dd('longcung', -420, 640, { y: 600, treo: 1, s: 1, khi: MOI }), dd('longcung', 420, 640, { y: 600, treo: 1, s: 1, le: 2, khi: MOI }),
    v(0, 1300, (g) => nguoiXa(g, 6, { mau: '#b8862a', dau: 0 }), { khi: MOI, bong: 60, ten: 'tangxa' }),
    ...(m.cu ? [vd(-860, 1100, (g) => mangnhen(g, -50, -520, 2.2), {}), cv('chuot', 220, 420)] : [])],
  den: [{ x: -180, y: 250, z: 880, r: 560, loai: 'nen' }, { x: 180, y: 250, z: 880, r: 560, loai: 'nen' }, { x: 0, y: 420, z: 1240, r: 900, loai: 'long', khi: ['dem'] },
    { x: 0, y: 360, z: 1340, r: 1100, rong: 240, loai: 'cua', khi: ['sang', 'trua', 'chieu'], tia: [220, 260, 480] }],
  dienanh: { bui: 0.952, no: 0.124 },
  goc: { toan: { x: 0, y: 225, z: -760, f: 1250, hor: 620 }, trung: { x: -120, y: 200, z: -180, f: 1320, hor: 610 }, can: { x: 300, y: 170, z: 420, f: 1420, hor: 580 },
    tuong: { x: 0, y: 290, z: 160, f: 1150, hor: 500 }, ben: { x: 100, y: 200, z: -260, f: 1240, hor: 600, huong: 1 } },
  dung: { giua: [0, 420], quy: [0, 700], ban: [0, 820], trai: [-400, 560], phai: [400, 560], cua: [0, 1180] } });

// ================= SAN LUYEN VO =================
themCanh('sanluyenvo', { nhan: 'Sân luyện võ', nhom: 'vohiep', ngoai: 1, gio: 'sang', hat: 153, xaSan: 4200, gan: 1300, troi: { nui: [120, 80, 46] },
  san: sanDaLat('#a8a196', { dz: 92 }),
  trenSan(q, { p, m }) { const r = rng(7); for (let i = 0; i < 70; i++) { const [x, y, s] = p((r() - 0.5) * 3000, r() * 1800); coBui(q, x, y, s, r, '#7a8f4c'); }
    const P = poly(p(-620, 1500), p(620, 1500), p(620, 100), p(-620, 100)); kh(q, P, '#b8b0a2', (g) => { for (let z = 100; z < 1500; z += 140) net(g, [p(-620, z), p(620, z)], 2.6, '#8f8a7e', 0.8); for (const x of [-620, -310, 0, 310, 620]) net(g, [p(x, 1500), p(x, 100)], 2.6, '#8f8a7e', 0.8); }, 3.4); if (M.tiet === 'mua') vung(q, m, rng(4), 6); },
  vat: (m) => [
    v(0, 3600, (g) => { kh(g, R(-2600, -420, 5200, 420), DA, (g) => tuongDa(g, 5200, 420, DA, { seed: 5 }), 4); g.translate(0, -414); mai(g, 5300, 96, { loai: 'amduong', dinh: 0.97, mau: '#6a6b6e' }); }, { ten: 'tuongvay' }),
    v(0, 3560, (g) => { g.save(); g.translate(0, -520); dien(g, { w: 1500, gian: 5, nen: 60, mh: 280, mai: { loai: 'ong', mau: VANG }, bac: 0 }); g.restore(); }, { ten: 'dienxa' }),
    ...[-1, 1].map((s) => v(s * 1700, 3000, (g) => cay(g, 'tung', { cao: 900, seed: s + 4 }), { ten: 'tungxa', bong: 150, lay: 0.6 })),
    ...[-1, 0, 1].map((i) => v(-700 + i * 60 - i * 0, 1400 + i * 420, (g) => vat(g, 'mocnhan', 0, 0, { h: 300 }), { ten: 'mocnhan' + i, x: -760 + i * 40, bong: 110 })),
    v(760, 1500, (g) => { kh(g, R(-120, -40, 240, 40, 3), '#6b4a30', null, 3.4); for (let i = 0; i < 5; i++) { const x = -96 + i * 48; kh(g, R(x - 7, -300, 14, 262, 3), '#7a5a3a', null, 2.6); } for (let i = 0; i < 5; i++) { g.save(); g.translate(-96 + i * 48, -300); g.rotate(0.06 * (i - 2)); if (i % 2) vat(g, 'giao', 0, 0, { s: 0.9 }); else vat(g, 'dao', 0, 0, { dai: 230, s: 0.9 }); g.restore(); } }, { ten: 'giabinhkhi', bong: 160 }),
    d('giakiem', 1120, 1200, { s: 1.2, bong: 110 }), d('biada', -1250, 1050, { s: 1.4, chu: '武', chu2: '德', bong: 110 }),
    ...[-1, 1].map((s) => dd('cophuon', s * 520, 2500, { s: 1.4, chu: s < 0 ? '武' : '義', mau: s < 0 ? SON : '#2f5a7a', le: s, bong: 60 })),
    d('chum', 1280, 700, { s: 1.1, mau: '#5a4436', bong: 76 }), d('thanhgieng', -1300, 1700, { s: 1.1, bong: 110 }),
    v(0, 2600, (g) => { for (let i = 0; i < 7; i++) kh(g, R(-300 - i * 12, -22 - i * 24, 600 + i * 24, 25, 1), sang('#b0a99c', i * 0.02), null, 3); }, { ten: 'bacsan' }),
    cv('chim', 300, 2200, { y: 1000, bay: 1, khi: NGAY }), cv('ung', -500, 2600, { y: 1400, bay: 1, khi: NGAY, s: 1.1 }),
    ...(m.cu ? [v(-260, 1300, (g) => bui(g, { w: 240, h: 140 })), v(640, 900, (g) => bui(g, { w: 200, h: 120, seed: 6 }))] : [])],
  den: dem([{ x: -520, y: 300, z: 2460, r: 700, loai: 'long' }, { x: 520, y: 300, z: 2460, r: 700, loai: 'long' }]),
  goc: { toan: { x: 0, y: 215, z: -620, f: 1120, hor: 640 }, trung: { x: -120, y: 190, z: 180, f: 1240, hor: 630 }, can: { x: -640, y: 165, z: 760, f: 1360, hor: 600, bo: ['mocnhan-1'] },
    thap: { x: 0, y: 66, z: 500, f: 1050, hor: 880 }, dien: { x: 0, y: 240, z: 1300, f: 1150, hor: 580 } },
  dung: { giua: [0, 500], san: [0, 900], mocnhan: [-560, 1400], trai: [-420, 700], phai: [420, 700] } });

// ================= DINH NUI LUAN KIEM =================
themCanh('luankiem', { nhan: 'Đỉnh núi luận kiếm', nhom: 'vohiep', ngoai: 1, gio: 'chieu', hat: 155, xaSan: 2600, gan: 900, troi: { nui: [200, 140, 80], nhon: 1, tuyetNui: 1 },
  san: (q, K) => { const { m, zb } = K, p = (x, z) => m.ch(x, 0, Math.max(z, m.Z + 45));
    const yb2 = m.ch(0, 0, zb)[1]; q.fillStyle = lg(q, 0, yb2 - 700, 0, yb2 + 800, [0, M.gio === 'dem' ? '#2a3c5e' : '#e0b894'], [0.5, M.gio === 'dem' ? '#1a2740' : '#b08a74'], [1, '#49505a']); q.fillRect(-600, yb2 - 1800, 3200, 2600);
    const P = poly(p(-980, 1900), p(980, 1900), p(760, -300), p(-760, -300)); kh(q, P, '#a39c8e', (g) => { const r = rng(5); for (let i = 0; i < 150; i++) { const [x, y, s] = p((r() - 0.5) * 1800, -250 + r() * 2100); g.fillStyle = mix('#a39c8e', r() < 0.5 ? '#7a7366' : '#c4bdac', r() * 0.65); g.fill(ell(x, y, 30 * s, 10 * s)); } for (let i = 0; i < 40; i++) { const [x, y, s] = p((r() - 0.5) * 1600, r() * 1700); coBui(g, x, y, s, r, '#8a9a4c'); } }, 4); },
  vat: (m) => [
    v(-120, 1700, (g) => { kh(g, curve([[-230, 0, 1], [-250, -300], [-210, -600], [-170, -760, 1], [160, -800, 1], [210, -520], [240, -220], [250, 0, 1]]), '#9a948a', (g) => { const r = rng(7); for (let i = 0; i < 70; i++) { const x = -230 + r() * 470, y = -r() * 790; g.fillStyle = mix('#9a948a', r() < 0.5 ? '#6f6960' : '#bdb6a8', r() * 0.7); g.fill(ell(x, y, 26 + r() * 40, 9 + r() * 16, r())); } for (let i = 0; i < 7; i++) net(g, [[-200 + r() * 420, -r() * 760], [-180 + r() * 420, -r() * 700]], 3, '#6a645c', 0.6); chuHan(g, '論', -10, -520, '#4a443a', 150); chuHan(g, '劍', -10, -330, '#4a443a', 150); }, 4.6); }, { ten: 'dakhac', bong: 320 }),
    ...[-1, 1].flatMap((s) => [v(s * 820, 1250, (g) => cay(g, 'tung', { cao: 700, seed: s + 9, on: 1 }), { ten: 'tungvach', bong: 140, lay: 0.8 }),
      d('dahoc', s * 640, 820, { s: 1.6, seed: s + 3, bong: 140 }), d('dahoc', s * 980, 560, { s: 1.3, seed: s + 12, bong: 120 })]),
    d('dahoc', 230, 420, { s: 1.1, seed: 21, bong: 100 }), d('biada', -420, 520, { s: 1, chu: '華', chu2: '山', bong: 86 }),
    v(0, 600, (g) => { kh(g, poly([-300, 0], [300, 0], [250, -40], [-250, -40]), '#b0a99c', (g) => { for (let i = 0; i < 6; i++) net(g, [[-250 + i * 100, -38], [-260 + i * 104, -2]], 3, '#8a8478', 0.7); }, 3.6); }, { ten: 'dabang' }),
    cv('ung', 700, 1900, { y: 1200, bay: 1, khi: NGAY, s: 1.3, lon: 1 }), cv('hac', -820, 1600, { y: 900, bay: 1, khi: NGAY })],
  den: [{ x: 0, y: 900, z: 1600, r: 1500, loai: 'trang', khi: ['dem'], m: 0.85 }],
  dienanh: { suong: 0.8, no: 0.186, mau: 0.858 },
  dong(g, t, m) { bienMay(g, t, m.hor - 6, { n: 5, cach: 28, h: 104, a: 0.52, seed: 11 }); bienMay(g, t * 1.5, m.hor + 130, { n: 2, cach: 50, h: 120, a: 0.28, seed: 17 }); },
  sauSang(g, t, m) { if (M.gio === 'chieu') luongSang(g, { n: 4, x: 1500, y: -60, dai: 1300, ng: -0.6, w: 170, a: 0.24, mau: '#ffd9a0', seed: 9 }); },
  goc: { toan: { x: 0, y: 235, z: -620, f: 1080, hor: 500 }, trung: { x: -160, y: 205, z: 60, f: 1200, hor: 520 }, can: { x: 330, y: 175, z: 460, f: 1340, hor: 560 },
    thap: { x: 0, y: 70, z: 320, f: 1050, hor: 840 }, may: { x: 0, y: 330, z: 300, f: 1020, hor: 360 } },
  dung: { giua: [0, 500], da: [0, 900], trai: [-420, 700], phai: [420, 700], mep: [0, 180] } });

// ================= CUNG TREN DINH NUI (giao phai) =================
themCanh('dinhgiaophai', { nhan: 'Cung trên đỉnh núi', nhom: 'vohiep', ngoai: 1, gio: 'dem', hat: 157, xaSan: 4800, gan: 1600, troi: { nui: [170, 110, 64], nhon: 1 },
  san: sanDaLat('#6f6a64', { dz: 86 }),
  trenSan(q, { p, m }) { const P = poly(p(-260, 2800), p(260, 2800), p(260, -300), p(-260, -300)); kh(q, P, '#8a3028', (g) => { for (let z = -300; z < 2800; z += 150) net(g, [p(-260, z), p(260, z)], 2.6, '#6a2420', 0.8); }, 3.4);
    const r = rng(8); for (let i = 0; i < 50; i++) { const [x, y, s] = p((r() - 0.5) * 3000, r() * 2000); coBui(q, x, y, s, r, '#5f7a44'); } },
  vat: (m) => [
    v(0, 3400, (g) => { kh(g, R(-1100, -300, 2200, 300), '#4a443e', (g) => tuongDa(g, 2200, 300, '#4a443e', { seed: 9 }), 4);
      g.translate(0, -300); dien(g, { w: 1600, gian: 7, h: 320, nen: 70, hai: 1, mh: 330, mai: { loai: 'ong', mau: '#2f3a44' }, mauCot: '#6a1f1a', mauCua: '#2a1a18', dau: ['#6a1f1a', '#2a1a18', VANG], bac: 0, mo: 1 }); }, { ten: 'dien', bong: 900 }),
    ...[-1, 1].flatMap((s) => [...[0, 1, 2].map((i) => vd(s * 520, 1100 + i * 620, (g, t) => { kh(g, R(-20, -260, 40, 260, 3), '#4a443e', null, 3.2); g.translate(0, -270); kh(g, ell(0, 0, 36, 24), '#3a342e', null, 3); vat(g, 'lua', 0, -6, { t: t + i * 1.7 + s, s: 1.3 }); }, { ten: 'duoc' + s + i, bong: 60 })),
      v(s * 1250, 2200, (g) => { for (let i = 0; i < 3; i++) { g.save(); g.translate((i - 1) * 220, 0); vat(g, 'dahoc', 0, 0, { s: 1.6 + i * 0.2, seed: i + s * 3 }); g.restore(); } }, { ten: 'davay' + s, bong: 180 }),
      dd('cophuon', s * 860, 1700, { s: 1.6, chu: s < 0 ? '明' : '教', mau: s < 0 ? '#c23a2c' : '#2a2630', le: s, bong: 70 })]),
    v(0, 2700, (g) => { for (let i = 0; i < 9; i++) kh(g, R(-420 - i * 18, -24 - i * 28, 840 + i * 36, 29, 1), sang('#7a746c', i * 0.02), null, 3); }, { ten: 'bacda' }),
    d('dinhdong', -340, 1250, { s: 1.5, bong: 110, khoi: m.cu ? 0 : 1 }), d('dinhdong', 340, 1250, { s: 1.5, bong: 110, khoi: m.cu ? 0 : 1 }),
    d('biada', -980, 760, { s: 1.3, chu: '光', chu2: '明', bong: 100 }),
    cv('doi', 600, 1700, { y: 1100, bay: 1, khi: DEM }), cv('ung', -700, 2400, { y: 1500, bay: 1, khi: NGAY, s: 1.2, lon: 1 })],
  den: [{ x: -520, y: 290, z: 1090, r: 620, loai: 'lua' }, { x: 520, y: 290, z: 1090, r: 620, loai: 'lua' }, { x: -520, y: 290, z: 1710, r: 560, loai: 'lua' }, { x: 520, y: 290, z: 1710, r: 560, loai: 'lua' },
    { x: -520, y: 290, z: 2330, r: 520, loai: 'lua' }, { x: 520, y: 290, z: 2330, r: 520, loai: 'lua' }, { x: 0, y: 420, z: 3300, r: 1000, loai: 'long' }],
  dienanh: { suong: 0.65, no: 0.211, mau: 0.858 },
  dong(g, t, m) { bienMay(g, t, m.hor - 20, { n: 4, cach: 34, h: 110, a: 0.42, seed: 23, mau: M.gio === 'dem' ? '#7f90b4' : '#f2f4f6' }); },
  goc: { toan: { x: 0, y: 225, z: -680, f: 1120, hor: 600 }, trung: { x: -180, y: 200, z: 200, f: 1240, hor: 600 }, can: { x: 420, y: 170, z: 760, f: 1360, hor: 580 },
    thap: { x: 0, y: 66, z: 520, f: 1050, hor: 880 }, dien: { x: 0, y: 250, z: 1700, f: 1150, hor: 560 } },
  dung: { giua: [0, 500], bac: [0, 1900], dien: [0, 3100], trai: [-420, 800], phai: [420, 800] } });

// ================= HANG SONG (thach dong o) =================
themCanh('hoatu', { nhan: 'Hang đá có người ở', nhom: 'vohiep', gio: 'dem', hat: 159,
  phong: { w: 1500, d: 1000, h: 520, san: sanDat('#6f6a62', { day: 0.3, co: 0 }), tran: (q, K) => { const { m, zb, w, y } = K; q.fillStyle = '#413a33'; q.fillRect(-430, -430, 2800, 2400);
      for (let i = 0; i < 6; i++) { const z = zb - (i + 0.5) * zb / 6; if (z < m.Z + 90) break; const s = m.tl(z), A = m.ch(-w / 2, y, z), B = m.ch(w / 2, y, z); q.save(); q.translate((A[0] + B[0]) / 2, A[1]); q.scale(s, s); nhuDa(q, (B[0] - A[0]) / s, 9, i + 3, '#5f5952'); q.restore(); } },
    tuong: goc4(
      (g, w, h) => { vachHang(g, w, h, '#8a847a', 4); g.save(); g.translate(0, -h); nhuDa(g, w, 11, 5, '#6f6960'); g.restore(); },
      (g, w, h) => { vachHang(g, w, h, '#857f76', 6); g.save(); g.translate(0, -h); nhuDa(g, w, 9, 8, '#6a645c'); g.restore(); },
      (g, w, h) => { vachHang(g, w, h, '#857f76', 11); kh(g, curve([[-180, 0, 1], [-200, -200], [-110, -330], [0, -360, 1], [120, -320], [200, -190], [180, 0, 1]]), M.gio === 'dem' ? '#24304c' : '#cfe0e4', (g) => { if (M.gio !== 'dem') { g.fillStyle = rg(g, 0, -200, 230, [0, '#ffffff'], [1, '#cfe0e400']); g.fillRect(-220, -380, 440, 380); } }, 4.4); },
      (g, w, h) => { vachHang(g, w, h, '#8a847a', 14); g.save(); g.translate(0, -h); nhuDa(g, w, 8, 17, '#6a645c'); g.restore(); }) },
  vat: (m) => [
    d('giuongda', -300, 700, { s: 1.25, w: 320, bong: 0 }),
    d('dontron', 260, 520, { s: 1.1, mau: '#7a746c', bong: 50, ten: 'bodoan' }), d('dontron', 440, 760, { s: 1.1, mau: '#6a645c', bong: 50, ten: 'bodoan2' }),
    d('caynen', -560, 420, { s: 1.2, bong: 36 }), d('caynen', 520, 380, { s: 1.1, le: 2, bong: 36 }), d('caynen', -120, 920, { s: 1, le: 1, bong: 36 }),
    d('luhuong', 240, 900, { s: 1.1, bong: 60 }), d('bikip', -520, 620, { s: 1.4, bong: 40 }), d('chongsach', 560, 620, { s: 0.95, bong: 60 }),
    d('dahoc', 640, 1000, { s: 1.4, seed: 5, bong: 110 }), d('dahoc', -640, 1050, { s: 1.2, seed: 9, bong: 100 }),
    d('chum', -660, 300, { s: 0.95, mau: '#5a5048', nuoc: 1, bong: 60 }),
    v(0, 1150, (g) => { const P = curve([[-260, 0], [-160, -26], [0, -34], [170, -24], [270, 0], [160, 22], [0, 30], [-170, 20]]); g.strokeStyle = INK; g.lineWidth = 9; g.stroke(P); g.fillStyle = M.gio === 'dem' ? '#2f4a6a' : '#5f8a9a'; g.fill(P); g.save(); g.clip(P); g.globalAlpha = 0.5; g.fillStyle = '#cfe8ff'; for (let i = 0; i < 5; i++) g.fill(ell(-180 + i * 90, -6 + (i % 2) * 12, 50, 6)); g.restore(); }, { ten: 'vungnuoc', bong: 0, phang: 1 }),
    dd('khoi', 240, 900, { y: 120, cao: 150, rong: 20, a: 0.3, khi: MOI }),
    cv('doi', -200, 420, { y: 420, bay: 1 }), ...(m.cu ? [vd(-660, 860, (g) => mangnhen(g, -40, -400, 1.9), {})] : [])],
  den: [{ x: -560, y: 190, z: 400, r: 520, loai: 'nen' }, { x: 520, y: 180, z: 360, r: 480, loai: 'nen' }, { x: -120, y: 170, z: 900, r: 420, loai: 'nen' },
    { x: 0, y: 300, z: 980, r: 900, rong: 180, loai: 'cua', khi: ['sang', 'trua', 'chieu'], tia: [160, 200, 400] }],
  dienanh: { am: 1, bui: 1.02, no: 0.186, suong: 0.25 },
  goc: { toan: { x: 0, y: 200, z: -600, f: 1240, hor: 600 }, trung: { x: -160, y: 180, z: -60, f: 1320, hor: 600 }, can: { x: -330, y: 160, z: 320, f: 1420, hor: 580 },
    giuong: { x: -300, y: 185, z: 120, f: 1280, hor: 590 }, cua: { x: 0, y: 200, z: 100, f: 1150, hor: 580, huong: 2 } },
  dung: { giua: [0, 350], giuong: [-300, 560], bodoan: [260, 520], cua: [0, 900], trai: [-420, 500], phai: [420, 500] } });

// ================= DAN PHONG (luyen dan, duoc that) =================
themCanh('danphong', { nhan: 'Đan phòng luyện thuốc', nhom: 'vohiep', gio: 'dem', hat: 161,
  phong: { w: 1480, d: 980, h: 500, san: sanGach(['#8f8a7e', '#847f73', '#9a958a'], { a: 96 }), tran: tranGo('#5f3b2b', { b: 58 }),
    tuong: goc4(
      (g, w, h) => { tuongVua(g, w, h, '#d6cab0', { va: M.cu ? 1 : 0, seed: 3 }); go(g, -w / 2, -h, w, 26, '#6b4a38', 3, 3.4);
        for (const s of [-1, 1]) { const X = s * w / 4; kh(g, R(X - 230, -h + 70, 460, h - 130, 3), '#6b4a38', (g) => { for (let j = 0; j < 4; j++) { go(g, X - 226, -h + 118 + j * 86, 452, 14, '#8a5f3e', j + 3, 2.6); for (let i = 0; i < 7; i++) vat(g, 'huthuoc', X - 190 + i * 62, -h + 118 + j * 86, { s: 0.52, mau: ['#d9d2c0', '#b8c4a8', '#c9b48a'][(i + j) % 3] }); } }, 3.6); }
        kh(g, R(-110, -h * 0.5, 220, 110, 3), '#2f4a3a', (g) => chuHan(g, '丹房', 0, -h * 0.5 + 70, '#e9c66a', 56), 3.4); },
      (g, w, h) => { tuongVua(g, w, h, '#d6cab0', { va: 0, seed: 5 }); go(g, -w / 2, -h, w, 24, '#6b4a38', 4, 3.2); kh(g, R(-w / 4 - 140, -h + 80, 280, h - 150, 3), '#6b4a38', (g) => { for (let j = 0; j < 5; j++) { go(g, -w / 4 - 136, -h + 118 + j * 62, 272, 12, '#8a5f3e', j + 5, 2.4); for (let i = 0; i < 5; i++) kh(g, R(-w / 4 - 120 + i * 52, -h + 86 + j * 62, 40, 32, 2), '#9a8a6a', null, 2.2); } }, 3.4); vat(g, 'tranhcuon', w / 4, -h + 150, { w: 110, h: 280, ve: 'truc' }); },
      (g, w, h) => { tuongVua(g, w, h, '#d6cab0', { va: 0, seed: 8 }); kh(g, R(-190, -330, 380, 330), '#2a1c1a', null, 4); for (const s of [-1, 1]) kh(g, R(s * 95 - 90, -322, 180, 322, 2), '#7a4a30', null, 3.4); go(g, -204, -352, 408, 24, '#5f3a28', 3, 3.4); },
      (g, w, h) => { tuongVua(g, w, h, '#d6cab0', { va: 0, seed: 12 }); go(g, -w / 2, -h, w, 24, '#6b4a38', 6, 3.2); kh(g, R(-w / 5 - 150, -h + 90, 300, 240, 3), '#2a1c1a', (g) => { if (!toiRoi()) { g.fillStyle = rg(g, -w / 5, -h + 200, 220, [0, '#cfe0ff'], [1, '#cfe0ff00']); g.fillRect(-w / 5 - 160, -h, 320, 400); } }, 3.6); for (let i = 1; i < 5; i++) net(g, [[-w / 5 - 150 + i * 60, -h + 90], [-w / 5 - 150 + i * 60, -h + 330]], 6, '#6b4a38'); }) },
  vat: (m) => [
    dd('danlo', 0, 760, { s: 1.5, bong: 140 }),
    v(-520, 560, (g, q, K) => { hop(g, K, 300, 96, 190, { mau: '#7a4a30', tren: '#9a6a44' }); }, { ten: 'ban', bong: 150 }),
    d('bikip', -560, 520, { y: 96, s: 0.9, bong: 0 }), d('nghienbut', -440, 530, { y: 96, s: 0.8, bong: 0, khi: MOI }), d('huthuoc', -620, 600, { y: 96, s: 0.7, bong: 0 }),
    d('cantieuly', 480, 560, { s: 1, bong: 70 }), d('daocau', 600, 760, { s: 1, bong: 60 }), d('coichay', -300, 980, { s: 1.05, bong: 70 }),
    d('tuthuoc', 620, 330, { s: 1.05, bong: 90 }), d('chum', -640, 900, { s: 1, mau: '#5a4a40', bong: 70 }),
    d('dontron', 300, 420, { s: 1, bong: 44 }), d('luhuong', -140, 380, { s: 0.9, bong: 50 }),
    dd('longcung', -360, 520, { y: 420, treo: 1, s: 0.85, khi: MOI }), dd('dendau', 420, 900, { y: 96, s: 0.9, bong: 0, khi: MOI }),
    cv('meo', 520, 300, { bong: 24, s: 0.85, khi: MOI, mau: '#d9c9a0' }),
    ...(m.cu ? [vd(-700, 860, (g) => mangnhen(g, -40, -400, 1.8), {}), cv('chuot', 160, 320)] : [])],
  den: [{ x: 0, y: 150, z: 760, r: 760, loai: 'lua', m: 1.1 }, { x: -360, y: 300, z: 500, r: 520, loai: 'long' }, { x: 420, y: 180, z: 880, r: 420, loai: 'dau' },
    { x: -300, y: 330, z: 960, r: 700, rong: 160, loai: 'cua', khi: ['sang', 'trua', 'chieu'], tia: [180, 160, 430] }],
  dienanh: { bui: 1.02, no: 0.211 },
  goc: { toan: { x: 0, y: 205, z: -600, f: 1280, hor: 600 }, trung: { x: -140, y: 185, z: -60, f: 1340, hor: 600 }, can: { x: 160, y: 165, z: 380, f: 1420, hor: 580 },
    lo: { x: 0, y: 180, z: 240, f: 1300, hor: 600 }, ke: { x: 0, y: 200, z: -200, f: 1200, hor: 580, huong: 1 } },
  dung: { giua: [0, 330], lo: [-240, 760], ban: [-520, 380], trai: [-420, 460], phai: [420, 460] } });
