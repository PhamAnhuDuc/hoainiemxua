// canh-vohiep.js — giang ho: khach diem, tuu lau Giang Nam, rung truc, cong son mon, cau day qua vuc.
// Phong cach co trang Trung Quoc: go nau do, da xam lam, vai trang - lam, nhan do son. Nguon: references/tu-lieu-vohiep.md
import { TAU, INK, curve, ell, R, poly, kh, net, mix, toi, sang, lerp, clamp, rng, lg, rg } from './but.js';
import { vat } from './vat.js'; import { themCanh, M } from './may.js';
import { GO, go, cot, tuongVua, tuongGach, tuongDa, tuongDat, vachGo, phen, xa, reu, coBui, sanGach, sanGo, sanDat, sanDaLat, sanCo, duongMon, vung, traiSan } from './chatlieu.js';
import { hop, mai, bacThem, khungNhin, ngoaiVuon } from './nha.js';
import { cay, bui, hangCay, luyTre, tan } from './cay.js'; import { chuHan } from './do.js'; import { nguoiXa } from './do5.js';
import { d, dd, cv, v, vd, khoi, goc4, tranGo, cotTru, mangnhen, CU, MOI, DEM, NGAY, ho, gonHo } from './dung.js';
import { cuaGiay } from './canh-donga.js'; import { bienMay, luongSang } from './dienanh.js';
import './do2.js'; import './do3.js'; import './do4.js'; import './do6.js'; import './vohiep.js';

const dem = (den) => den.map((a) => ({ khi: ['dem'], ...a })), toiRoi = () => M.gio === 'dem' && !M.cu;
const tr = (x, z, k, o = {}) => v(x, z, (g) => cay(g, k, o), { bong: 90 * (o.b || 1), lay: o.lay ?? 1, ten: o.ten || k });
// ban vuong bat tien + ghe dau quanh ban: dung trong canh (K tu ve())
export const banVuong = (g, K, o = {}) => { const w = o.w || 230, h = o.h || 96, dd2 = o.d || 210, c = o.mau || '#7a4a30';
  hop(g, K, w, h, dd2, { mau: c, tren: o.tren || sang(c, 0.26), truoc: (g, ww, hh) => { for (const s of [-1, 1]) go(g, s * ww / 2 - (s > 0 ? 17 : 0), -hh, 17, hh, toi(c, 0.16), s + 3, 2.8); go(g, -ww / 2, -hh, ww, 14, toi(c, 0.1), 5, 2.8); } });
  const a = K.q(0, h, 0); g.save(); g.translate(a[0], a[1]); o.tren2?.(g); g.restore(); };
// vach go khach diem: van doc + xa ngang tren duoi
const vachGH = (ve, c = '#6b4a38') => (g, w, h) => { vachGo(g, w, h, c, { b: 48 }); go(g, -w / 2, -h, w, 28, toi(c, 0.26), 3, 3.4); go(g, -w / 2, -h * 0.58, w, 15, toi(c, 0.22), 4, 3); go(g, -w / 2, -44, w, 44, toi(c, 0.3), 5, 3.4); ve?.(g, w, h); };
// cua so chan song go (kieu TQ: o vuong + hoa van hoi van)
export const songCua = (g, x, y, w, h, o = {}) => { const c = o.khung || '#5f3a28', s = toiRoi() || o.sang;
  kh(g, R(x - w / 2, y - h, w, h), s ? '#ffd98a' : o.trong || '#2f2422', (g) => { if (s) { g.fillStyle = rg(g, x, y - h * 0.4, h, [0, '#fff4cc'], [1, '#f0a85000']); g.fillRect(x - w, y - h, w * 2, h); } o.ngoai?.(g); }, 0);
  const n = o.n || 5, k = o.k || 4; for (let i = 1; i < n; i++) net(g, [[x - w / 2 + i * w / n, y - h], [x - w / 2 + i * w / n, y]], o.day || 7, c);
  for (let i = 1; i < k; i++) net(g, [[x - w / 2, y - h + i * h / k], [x + w / 2, y - h + i * h / k]], o.day || 7, c);
  if (o.hoi !== 0) for (let i = 0; i < n; i++) { const X = x - w / 2 + (i + 0.5) * w / n; net(g, [[X - 11, y - h + 16], [X + 11, y - h + 16], [X + 11, y - h + 34], [X - 11, y - h + 34]], 4, c); }
  g.strokeStyle = INK; g.lineWidth = 11; g.strokeRect(x - w / 2, y - h, w, h); g.strokeStyle = c; g.lineWidth = 6.4; g.strokeRect(x - w / 2, y - h, w, h); };

// ================= TRONG KHACH DIEM GIANG HO =================
themCanh('khachdiem', { nhan: 'Trong khách điếm giang hồ', nhom: 'vohiep', gio: 'dem', hat: 141,
  phong: { w: 1760, d: 1180, h: 560, san: sanGo('#8a6242', { b: 92 }), tran: tranGo('#5a3626', { b: 66, n: 8 }),
    tuong: goc4(
      // sau: quay ruou + ke vo + cau thang len gac
      vachGH((g, w, h) => {
        kh(g, R(-w / 2 + 40, -h + 54, 600, h - 54), '#4a3026', (g) => { for (let j = 0; j < 4; j++) { go(g, -w / 2 + 44, -h + 96 + j * 102, 592, 15, '#6b4a38', j + 2, 2.6); for (let i = 0; i < 6; i++) vat(g, 'voruou', -w / 2 + 110 + i * 100, -h + 96 + j * 102, { s: 0.5 + (i & 1) * 0.06, mau: j & 1 ? '#8a6a4a' : '#5f4436', seed: i + j }); } }, 3.6);
        kh(g, R(-w / 2 + 30, -164, 620, 164, 3), '#7a3a28', (g) => { vachGo(g, 620, 164, '#7a3a28', { b: 40 }); g.fillStyle = '#2a141055'; g.fillRect(-w / 2 + 30, -60, 620, 60); }, 4);
        go(g, -w / 2 + 18, -180, 644, 22, '#9a6a44', 7, 3.4);
        vat(g, 'bantinh', -w / 2 + 180, -180, { s: 0.9 }); vat(g, 'am', -w / 2 + 420, -180, { s: 0.8, mau: '#9a8a6a' });
        for (let i = 0; i < 9; i++) { const X = 140 + i * 74, Y = -58 - i * 48; kh(g, R(X, Y, 96, 20, 2), '#8a5f3e', null, 3); kh(g, R(X + 70, Y, 22, 50, 1), '#6b4a30', null, 2.6); }   // cau thang len gac
        kh(g, R(120, -520, 700, 92, 4), '#2f4a3a', (g) => chuHan(g, '悅來客棧', 470, -452, '#e9c66a', 62), 4);
        vat(g, 'tranhcuon', -70, -470, { w: 96, h: 230, ve: 'truc' });
      }),
      // phai: vach + hai cua so nhin ra pho
      vachGH((g, w, h) => { for (const x of [-w / 4, w / 4]) songCua(g, x, -170, 300, 250, { ngoai: (g) => { g.fillStyle = M.gio === 'dem' ? '#1c2a44' : '#9fb0a0'; g.fillRect(x - 160, -430, 320, 270); } }); }),
      // truoc: cua lon hai canh + rem vai
      vachGH((g, w, h) => { kh(g, R(-200, -330, 400, 330), '#2a1c1a', null, 4); for (const s of [-1, 1]) kh(g, R(s * 100 - 96, -322, 192, 322, 2), '#7a3a28', (g) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) kh(g, ell(s * 100 - 56 + i * 56, -290 + j * 76, 7), '#d0a24a', null, 1.8); }, 3.4); go(g, -214, -352, 428, 26, '#4f3326', 3, 3.4); }),
      // trai: tranh chu + gia kiem + den
      vachGH((g, w, h) => { vat(g, 'tranhcuon', -w / 4, -h + 150, { w: 120, h: 300 }); vat(g, 'tranhcuon', w / 4, -h + 150, { w: 120, h: 300, ve: 'truc' }); songCua(g, 0, -190, 250, 220, { n: 4 }); })) },
  vat: (m) => [
    v(-470, 760, (g, q, K) => banVuong(g, K, { w: 250, h: 98, d: 220 }), { ten: 'ban1', bong: 150 }),
    d('chenruou', -530, 700, { y: 98, s: 0.9, bong: 0, khi: MOI }), d('voruou', -400, 700, { y: 98, s: 0.52, bong: 0, khi: MOI }), d('bat', -470, 740, { y: 98, s: 0.8, bong: 0, khi: MOI }),
    ...[-1, 1].map((s) => d('ghedau', -470 + s * 210, 760, { s: 0.95, bong: 44 })), d('ghedau', -470, 560, { s: 0.95, bong: 44 }),
    v(330, 900, (g, q, K) => banVuong(g, K, { w: 250, h: 98, d: 220, mau: '#6f4228' }), { ten: 'ban2', bong: 150 }),
    d('khaytra', 330, 850, { y: 98, s: 0.85, bong: 0, khi: MOI }), d('ghedau', 330, 1100, { s: 0.95, bong: 44 }), d('ghedau', 540, 900, { s: 0.95, bong: 44 }),
    v(-120, 400, (g, q, K) => banVuong(g, K, { w: 230, h: 96, d: 200, mau: '#80502f' }), { ten: 'ban3', bong: 140 }),
    d('voruou', -120, 370, { y: 96, s: 0.56, bong: 0 }), d('ghedau', -120, 250, { s: 0.92, bong: 42 }), d('ghedau', -300, 400, { s: 0.92, bong: 42 }),
    d('giakiem', 650, 520, { s: 1.05, bong: 90 }), d('voruou', 700, 1080, { s: 1, bong: 70 }), d('voruou', 790, 980, { s: 0.86, seed: 3, bong: 60 }),
    d('chum', -700, 1060, { s: 1, mau: '#5a4436', bong: 70 }), d('baohanhly', -660, 420, { s: 1, bong: 60, khi: MOI }),
    d('choi', 760, 700, { s: 0.95, bong: 30 }), d('bienhieu', 0, 1150, { s: 1, chu: '酒', y: 330, bong: 0, khi: MOI }),
    dd('longcung', -430, 560, { y: 470, treo: 1, s: 0.95, khi: MOI }), dd('longcung', 370, 760, { y: 470, treo: 1, s: 0.95, le: 2, khi: MOI }),
    dd('dendau', -770, 240, { y: 300, s: 0.9, bong: 0, khi: MOI }),
    cv('meo', 560, 320, { bong: 24, s: 0.9, khi: MOI, mau: '#d9c9a0' }),
    ...(m.cu ? [vd(-760, 900, (g) => mangnhen(g, -40, -420, 1.9), {}), cv('chuot', 180, 300)] : [])],
  den: [{ x: -430, y: 300, z: 540, r: 760, loai: 'long' }, { x: 370, y: 300, z: 740, r: 700, loai: 'long' }, { x: -770, y: 230, z: 230, r: 420, loai: 'dau' },
    { x: 0, y: 300, z: 1160, r: 820, rong: 150, loai: 'cua', khi: ['sang', 'trua', 'chieu'], tia: [220, 170, 420] }],
  goc: { toan: { x: 0, y: 215, z: -680, f: 1280, hor: 600 }, trung: { x: -150, y: 190, z: -120, f: 1340, hor: 600 }, can: { x: -420, y: 165, z: 380, f: 1420, hor: 570, bo: ['ban3'] },
    quay: { x: 0, y: 200, z: -300, f: 1200, hor: 580, huong: 0 }, ben: { x: 120, y: 190, z: -240, f: 1260, hor: 590, huong: 1 } },
  dung: { giua: [0, 300], ban: [-470, 560], quay: [-300, 980], cua: [0, 1000], trai: [-420, 420], phai: [420, 420] } });

// ================= TUU LAU GIANG NAM (gac hai, nhin ra song) =================
themCanh('tuulau', { nhan: 'Tửu lâu Giang Nam trên gác', nhom: 'vohiep', gio: 'chieu', hat: 143,
  phong: { w: 1680, d: 1080, h: 520, san: sanGo('#9a7048', { b: 88 }), tran: tranGo('#6b4228', { b: 60, n: 7 }),
    tuong: goc4(
      // sau: lan can go + ngoai la song, nui xa, thuyen buom
      (g, w, h) => { kh(g, R(-w / 2, -h, w, h), M.gio === 'dem' ? '#24324e' : M.gio === 'chieu' ? '#e9b887' : '#bcd0d2', (g) => {
          const y0 = -h * 0.52; g.fillStyle = M.gio === 'dem' ? '#1a2a46' : M.gio === 'chieu' ? '#d9a06a' : '#a8c0c4'; g.fillRect(-w / 2, y0, w, h);
          for (const [x, s, c] of [[-560, 1, '#8fa0a8'], [-180, 0.78, '#9aaab0'], [320, 1.2, '#8597a0'], [760, 0.84, '#9fb0b4']]) { const c2 = M.gio === 'chieu' ? mix(c, '#c08a6a', 0.5) : c; kh(g, curve([[x - 230 * s, y0 + 6, 1], [x - 90 * s, y0 - 120 * s], [x, y0 - 170 * s, 1], [x + 110 * s, y0 - 110 * s], [x + 240 * s, y0 + 6, 1]]), c2, null, 0); }
          g.fillStyle = M.gio === 'dem' ? '#2a3c60' : M.gio === 'chieu' ? '#f0b07a' : '#9fc0c8'; g.fillRect(-w / 2, y0, w, h * 0.52);
          for (let i = 0; i < 26; i++) net(g, [[-w / 2 + ((i * 97) % w), y0 + 20 + (i % 9) * 26], [-w / 2 + ((i * 97) % w) + 60, y0 + 20 + (i % 9) * 26]], 3, '#ffffff', 0.3);
          for (const [x, s] of [[-330, 0.8], [420, 1]]) { g.save(); g.translate(x, y0 + 60 * s); g.scale(s, s); vat(g, 'thuyenbuom', 0, 0, { s: 0.7 }); g.restore(); } }, 0);
        for (let i = 0; i < 11; i++) cot(g, -w / 2 + 40 + i * (w - 80) / 10, 150, 17, '#7a3a28'); go(g, -w / 2, -164, w, 20, '#7a3a28', 3, 3.4); go(g, -w / 2, -14, w, 18, '#7a3a28', 4, 3.4);
        g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(-w / 2, -h, w, h); },
      vachGH((g, w, h) => { songCua(g, -w / 4, -180, 320, 260, { ngoai: (g) => { g.fillStyle = M.gio === 'chieu' ? '#f0b888' : '#a8bcbe'; g.fillRect(-w, -440, w * 2, 300); } }); vat(g, 'tranhcuon', w / 4, -h + 140, { w: 110, h: 280 }); }, '#7a5236'),
      vachGH((g, w, h) => { kh(g, R(-230, -360, 460, 360), '#2a1c1a', null, 4); for (let i = 0; i < 9; i++) { const X = -210 + i * 50, Y = -40 - i * 36; kh(g, R(X, Y, 68, 18, 2), '#8a5f3e', null, 2.8); } go(g, -244, -384, 488, 24, '#4f3326', 3, 3.4); }, '#7a5236'),
      vachGH((g, w, h) => { vat(g, 'tranhcuon', -w / 4, -h + 150, { w: 118, h: 300, ve: 'truc' }); songCua(g, w / 5, -190, 300, 250, { n: 4 }); }, '#7a5236')) },
  vat: (m) => [
    v(-330, 620, (g, q, K) => banVuong(g, K, { w: 270, h: 100, d: 240, mau: '#8a5230' }), { ten: 'ban1', bong: 160 }),
    d('voruou', -330, 580, { y: 100, s: 0.58, bong: 0 }), d('chenruou', -420, 600, { y: 100, s: 0.9, bong: 0, khi: MOI }), d('chenruou', -240, 600, { y: 100, s: 0.9, le: 1, bong: 0, khi: MOI }), d('khaytra', -330, 680, { y: 100, s: 0.8, bong: 0, khi: MOI }),
    ...[-1, 1].map((s) => d('ghedau', -330 + s * 230, 620, { s: 1, bong: 46 })),
    v(430, 820, (g, q, K) => banVuong(g, K, { w: 250, h: 98, d: 220, mau: '#7a4a2c' }), { ten: 'ban2', bong: 150 }), d('ghedau', 430, 1030, { s: 0.95, bong: 44 }), d('ghedau', 640, 820, { s: 0.95, bong: 44 }),
    d('giakiem', -680, 880, { s: 1, bong: 86 }), d('dontron', 620, 420, { s: 1, bong: 40 }), d('chausu', -640, 380, { s: 0.9, bong: 50 }),
    v(-640, 382, (g) => cay(g, 'thong', { cao: 190, seed: 5 }), { y: 56, ten: 'bonsai', bong: 0 }),
    d('voruou', 700, 1040, { s: 0.95, bong: 66 }), d('dantranh', -520, 1020, { s: 1, bong: 70 }),
    dd('longcung', -300, 440, { y: 440, treo: 1, s: 0.9, khi: MOI }), dd('longcung', 380, 640, { y: 440, treo: 1, s: 0.9, le: 2, khi: MOI }),
    cv('chim', 0, 1500, { y: 760, bay: 1, khi: NGAY }), cv('co', -700, 1700, { y: 420, bay: 1, khi: NGAY })],
  den: [{ x: -300, y: 280, z: 420, r: 700, loai: 'long' }, { x: 380, y: 280, z: 620, r: 660, loai: 'long' },
    { x: 0, y: 330, z: 1070, r: 1250, rong: 420, loai: 'cua', khi: ['sang', 'trua', 'chieu'], tia: [160, 420, 430] }],
  goc: { toan: { x: 0, y: 210, z: -640, f: 1240, hor: 590 }, trung: { x: -130, y: 190, z: -80, f: 1320, hor: 590 }, can: { x: -330, y: 170, z: 240, f: 1420, hor: 560, bo: ['ban2'] },
    song: { x: 0, y: 220, z: 120, f: 1100, hor: 520 }, ben: { x: 100, y: 190, z: -200, f: 1260, hor: 580, huong: 3 } },
  dung: { giua: [0, 320], ban: [-330, 420], lancan: [0, 900], trai: [-420, 460], phai: [430, 1030] } });

// ================= RUNG TRUC =================
themCanh('rungtruc', { nhan: 'Rừng trúc', nhom: 'vohiep', ngoai: 1, gio: 'sang', hat: 145, xaSan: 3800, gan: 900, xaMu: 2800, troi: { nui: 0 },
  san: sanDat('#6a6a4a', { day: 0.5, co: 1 }),
  trenSan(q, { p, m }) { duongMon(q, p, [[-220, 2400, 130], [-60, 1500, 150], [-140, 800, 170], [-40, 200, 200], [60, -300, 250]], '#9a8a62');
    const r = rng(9); for (let i = 0; i < 300; i++) { const [x, y, s] = p((r() - 0.5) * 3400, -150 + r() * 1800); q.globalAlpha = 0.75; q.fillStyle = ['#8fa553', '#c9c070', '#6f8a44', '#a88a4a'][i % 4]; q.save(); q.translate(x, y); q.rotate(r() * 3); q.fill(ell(0, 0, 13 * s, 3.4 * s)); q.restore(); } q.globalAlpha = 1;
    for (let i = 0; i < 26; i++) { const [x, y, s] = p((r() - 0.5) * 2600, r() * 1500); coBui(q, x, y, s, r, '#7a9a4c'); } },
  vat: (m) => [
    v(0, 3600, (g) => { g.fillStyle = M.gio === 'dem' ? '#1a2c2a' : '#9fba84'; g.fillRect(-4200, -3600, 8400, 3620); luyTre(g, 8200, { cao: 2600, seed: 3 }); }, { ten: 'trucxa' }),
    v(0, 2600, (g) => luyTre(g, 5200, { cao: 2300, seed: 5 }), { ten: 'truc3', lay: 0.5 }),
    v(-260, 1750, (g) => luyTre(g, 3400, { cao: 2000, seed: 7 }), { ten: 'truc2', lay: 0.6 }),
    v(300, 1150, (g) => luyTre(g, 2200, { cao: 1750, seed: 11 }), { ten: 'truc1', lay: 0.7 }),
    ...[[-880, 640, 13, 2.3], [900, 780, 17, 2], [-430, 330, 19, 2.6], [520, 300, 23, 2.4]].map(([x, z, sd, k]) => v(x, z, (g) => { g.save(); g.scale(k, k); cay(g, 'tre', { cao: 900, n: 3, seed: sd }); g.restore(); }, { ten: 'trucgan', lay: 0.9, bong: 70 })),
    v(420, 520, (g) => { g.save(); g.rotate(1.38); cay(g, 'tre', { cao: 900, n: 6, seed: 23 }); g.restore(); }, { ten: 'trucnga', bong: 160 }),
    d('dahoc', -620, 1180, { s: 1.5, bong: 130 }), d('dahoc', 540, 1500, { s: 1.15, seed: 4, bong: 110 }), d('dahoc', 180, 700, { s: 0.9, seed: 7, bong: 90 }),
    d('duongxi', -400, 820, { s: 1.1, bong: 60 }), d('duongxi', 330, 980, { s: 0.95, seed: 6, bong: 60 }), d('duongxi', -760, 560, { s: 1.05, seed: 8, bong: 60 }),
    v(-300, 980, (g) => bui(g, { w: 260, h: 150, seed: 4 }), { lay: 0.3 }), v(560, 1250, (g) => bui(g, { w: 300, h: 170, seed: 8 }), { lay: 0.3 }),
    d('biada', 760, 1700, { s: 1.1, chu: '劍', bong: 90 }),
    cv('chim', -300, 1500, { y: 900, bay: 1, khi: NGAY }), cv('buom', 260, 620, { y: 150, bay: 1, khi: NGAY }), cv('domdom', -200, 700, { y: 200, bay: 1, khi: DEM })],
  den: [{ x: -200, y: 1700, z: 2100, r: 1250, rong: 110, loai: 'cua', tia: [300, 220, 1700], khi: ['sang', 'trua', 'chieu'] },
    { x: 560, y: 1800, z: 2500, r: 1050, rong: 90, loai: 'cua', tia: [280, 200, 1800], khi: ['sang', 'trua'] },
    { x: -120, y: 900, z: 1600, r: 1400, loai: 'trang', khi: ['dem'], m: 0.75 }],
  nenSang: { sang: '#cfd8b4', trua: '#d6dcbc', chieu: '#cfae8e', dem: '#4e6a92' },
  dienanh: { suong: 0.625, bui: 0.884, no: 0.149 },
  goc: { toan: { x: 0, y: 210, z: -480, f: 1060, hor: 700 }, trung: { x: 60, y: 185, z: 120, f: 1220, hor: 690 }, can: { x: -300, y: 160, z: 340, f: 1340, hor: 650, bo: ['duongxi'] },
    thap: { x: 0, y: 70, z: 260, f: 1050, hor: 880 }, duong: { x: -120, y: 220, z: 560, f: 1150, hor: 620 } },
  dung: { giua: [0, 260], duong: [-60, 700], trai: [-320, 360], phai: [320, 360], da: [-620, 1180] } });

// ================= CONG SON MON (bac da len nui) =================
themCanh('sonmon', { nhan: 'Cổng sơn môn trên núi', nhom: 'vohiep', ngoai: 1, gio: 'sang', hat: 147, xaSan: 5200, gan: 1500, troi: { nui: [150, 100, 58], nhon: 1, lom: 1 },
  san: sanDaLat('#9a9488', { dz: 86 }),
  trenSan(q, { p, m }) { const P = poly(p(-200, 2600), p(200, 2600), p(200, -300), p(-200, -300)); kh(q, P, '#b5afa0', (g) => { for (let z = -300; z < 2600; z += 120) net(g, [p(-200, z), p(200, z)], 3 * Math.min(1.3, p(0, z)[2]), '#8a8476', 0.85); }, 3.4);
    const r = rng(6); for (let i = 0; i < 90; i++) { const [x, y, s] = p((r() - 0.5) * 3200, r() * 2000); coBui(q, x, y, s, r, '#7a8f4c'); } if (M.tiet === 'mua') vung(q, m, rng(4), 6); },
  vat: (m) => [
    v(0, 4600, (g) => { for (const x of [-1800, 1900]) { g.save(); g.translate(x, 0); for (let i = 0; i < 3; i++) cay(g, 'tung', { cao: 900 + i * 120, seed: i + 3 }); g.restore(); } }, { ten: 'tungxa' }),
    // cong son mon: 4 cot da, mai ong, bien chu
    v(0, 2150, (g) => { for (let i = 0; i < 11; i++) kh(g, R(-560 - i * 20, -26 - i * 30, 1120 + i * 40, 31, 1), sang('#aaa396', i * 0.018), null, 3);
      g.translate(0, -300); for (const x of [-520, -175, 175, 520]) { kh(g, R(x - 44, -96, 88, 96, 3), '#9a9488', (g) => { for (let i = 0; i < 3; i++) net(g, [[x - 40, -26 - i * 30], [x + 40, -26 - i * 30]], 2.4, '#7a7468', 0.7); }, 3.4); cot(g, x, 700, 62, '#8a3028'); }
      go(g, -600, -760, 1200, 56, '#7a2a24', 3, 3.8); go(g, -600, -652, 1200, 30, '#7a2a24', 6, 3.4); go(g, -270, -900, 540, 52, '#7a2a24', 4, 3.6);
      for (const x of [-350, 350]) { g.save(); g.translate(x, -704); mai(g, 400, 104, { loai: 'ong', cong: 1, dinh: 0.84, mau: '#d9a63a' }); g.restore(); }
      kh(g, R(-240, -886, 480, 112, 3), '#2f4a3a', (g) => { g.strokeStyle = '#d9a63a'; g.lineWidth = 5; g.strokeRect(-224, -870, 448, 80); chuHan(g, '武當山', 0, -800, '#e9c66a', 78); }, 3.8);
      g.translate(0, -920); mai(g, 640, 168, { loai: 'ong', cong: 1, dinh: 0.74, mau: '#d9a63a' }); }, { ten: 'cong', bong: 620 }),
    ...[-1, 1].flatMap((s) => [d('sutuda', s * 420, 2180, { s: 1.3, lat: s, bong: 96 }), d('biada', s * 700, 1700, { s: 1.2, chu: s < 0 ? '道' : '武', seed: s + 3, bong: 86 }),
      v(s * 980, 1900, (g) => cay(g, 'tung', { cao: 760, seed: s + 7 }), { ten: 'tung', bong: 130, lay: 0.6 }),
      v(s * 1150, 1200, (g) => { for (let i = 0; i < 3; i++) { g.save(); g.translate((i - 1) * 180, 0); vat(g, 'dahoc', 0, 0, { s: 1.3 + i * 0.2, seed: i + s }); g.restore(); } }, { ten: 'dabo', bong: 160 })]),
    dd('cophuon', -520, 1300, { s: 1.15, chu: '武', bong: 50 }), dd('cophuon', 540, 1400, { s: 1.15, chu: '當', mau: '#2f5a7a', le: 2, bong: 50 }),
    d('dinhdong', -300, 900, { s: 1.25, bong: 90, khoi: m.cu ? 0 : 1 }), ...[-1, 1].map((s) => v(s * 560, 700, (g) => vat(g, 'lancanda', 0, 0, { w: 620, n: 5, s: 1 }), { ten: 'lancan', bong: 0 })),
    d('dahoc', 620, 700, { s: 1.4, seed: 9, bong: 120 }), d('dahoc', -760, 560, { s: 1.2, seed: 11, bong: 110 }),
    cv('hac', 820, 1500, { bong: 50, khi: MOI, s: 1 }), cv('chim', -200, 2200, { y: 1100, bay: 1, khi: NGAY }),
    ...(m.cu ? [v(-260, 1300, (g) => bui(g, { w: 220, h: 130 })), v(500, 1700, (g) => bui(g, { w: 260, h: 150, seed: 6 }))] : [])],
  den: dem([{ x: -300, y: 230, z: 880, r: 620, loai: 'lua' }, { x: 0, y: 420, z: 2460, r: 900, loai: 'long' }]),
  dienanh: { suong: 0.65, no: 0.136 },
  goc: { toan: { x: 0, y: 220, z: -560, f: 1120, hor: 660 }, trung: { x: -150, y: 195, z: 240, f: 1240, hor: 650 }, can: { x: 330, y: 165, z: 700, f: 1360, hor: 620 },
    thap: { x: 0, y: 64, z: 520, f: 1050, hor: 900 }, cong: { x: 0, y: 240, z: 1250, f: 1150, hor: 600 } },
  dung: { giua: [0, 300], bac: [0, 1900], cong: [0, 2500], trai: [-330, 420], phai: [330, 420] } });

// ================= CAU DAY QUA VUC =================
themCanh('caday', { nhan: 'Cầu dây qua vực', nhom: 'vohiep', ngoai: 1, gio: 'sang', hat: 149, xaSan: 3000, gan: 1200, troi: { nui: [170, 120, 70], nhon: 1, tuyetNui: 1 },
  san: (q, K) => { const { m, zb } = K, p = (x, z) => m.ch(x, 0, Math.max(z, m.Z + 45));
    const yb2 = m.ch(0, 0, zb)[1]; q.fillStyle = lg(q, 0, yb2 - 900, 0, yb2 + 900, [0, M.gio === 'dem' ? '#2a3c5e' : M.gio === 'chieu' ? '#d8a088' : '#c0ccd2'], [0.45, M.gio === 'dem' ? '#1a2740' : M.gio === 'chieu' ? '#9a6a5c' : '#8fa0ac'], [1, M.gio === 'dem' ? '#0e1526' : '#4a5560']); q.fillRect(-500, yb2 - 2200, 3000, 3000);   // vuc: khong co san, chi suong
    for (const s of [-1, 1]) { const P = poly(p(s * 760, 2600), p(s * 2600, 2600), p(s * 2600, -300), p(s * 760, -300)); kh(q, P, '#8f8a7e', (g) => { const r = rng(5 + s); for (let i = 0; i < 90; i++) { const [x, y, k] = p(s * (800 + r() * 1700), -200 + r() * 2600); g.fillStyle = mix('#8f8a7e', r() < 0.5 ? '#6a6458' : '#b0a99a', r() * 0.6); g.fill(ell(x, y, 26 * k, 9 * k)); } for (let i = 0; i < 40; i++) { const [x, y, k] = p(s * (820 + r() * 1500), r() * 2000); coBui(g, x, y, k, r, '#7a8f4c'); } }, 3.6); } },
  vat: (m) => [
    // cau day: hai day vin + van go, vat theo nhip
    vd(0, 1200, (g, t) => { const L = 1500, n = 17, vo = (u) => Math.sin(u * Math.PI) * 70; g.save();
      for (const s of [-1, 1]) { const P = []; for (let i = 0; i <= n; i++) { const u = i / n; P.push([-L / 2 + u * L, vo(u) - 170 + s * 0 + Math.sin(t * 0.8 + u * 3) * 4]); } net(g, P, 9, INK); net(g, P, 5.4, '#7a5a3a'); }
      const P0 = []; for (let i = 0; i <= n; i++) { const u = i / n; P0.push([-L / 2 + u * L, vo(u) + Math.sin(t * 0.8 + u * 3) * 4]); } net(g, P0, 11, INK); net(g, P0, 7, '#6b4a30');
      for (let i = 0; i <= n; i++) { const u = i / n, x = -L / 2 + u * L, y = vo(u) + Math.sin(t * 0.8 + u * 3) * 4; net(g, [[x, y - 170], [x, y]], 5, '#8a6a46'); kh(g, R(x - 36, y - 10, 72, 18, 2), i % 3 === 2 ? '#7a5a3a' : '#9a7a4a', null, 3); } g.restore(); }, { ten: 'cau', bong: 0, y: 0 }),
    ...[-1, 1].map((s) => v(s * 1050, 1200, (g) => { kh(g, poly([-260, 0], [260, 0], [230, -340], [-200, -300]), '#8f8a7e', (g) => { tuongDa(g, 520, 340, '#8f8a7e', { seed: s + 4 }); }, 4); for (let i = 0; i < 2; i++) cot(g, (i - 0.5) * 240, 320, 40, '#6b4a30'); go(g, -170, -330, 340, 26, '#6b4a30', 3, 3.4); }, { ten: 'tru', bong: 180 })),
    ...[-1, 1].flatMap((s) => [v(s * 1700, 1700, (g) => cay(g, 'tung', { cao: 820, seed: s + 9 }), { ten: 'tungvach', bong: 120, lay: 0.7 }),
      d('dahoc', s * 1450, 900, { s: 1.5, seed: s + 5, bong: 130 }), d('dahoc', s * 2000, 1400, { s: 1.3, seed: s + 12, bong: 120 })]),
    d('biada', -1500, 600, { s: 1.1, chu: '險', bong: 86 }),
    cv('hac', 900, 2200, { y: 700, bay: 1, khi: NGAY }), cv('chim', -600, 1900, { y: 900, bay: 1, khi: NGAY })],
  den: [{ x: 0, y: 900, z: 2000, r: 1500, loai: 'trang', khi: ['dem'], m: 0.8 }],
  dienanh: { suong: 0.75, no: 0.161 },
  dong(g, t, m) { bienMay(g, t, m.hor + 16, { n: 4, cach: 30, h: 96, a: 0.5, seed: 7 }); bienMay(g, t * 1.4, m.hor + 150, { n: 2, cach: 44, h: 110, a: 0.3, seed: 13 }); },
  sauSang(g, t, m) { if (M.gio !== 'dem') luongSang(g, { n: 3, x: 1360, y: -100, dai: 1250, ng: -0.5, w: 150, a: 0.2, seed: 5 }); },
  goc: { toan: { x: 0, y: 230, z: -700, f: 1100, hor: 520 }, trung: { x: -200, y: 200, z: -100, f: 1220, hor: 540 }, can: { x: -640, y: 175, z: 500, f: 1340, hor: 560 },
    thap: { x: 0, y: 80, z: 300, f: 1080, hor: 820 }, vuc: { x: 0, y: 330, z: 400, f: 1050, hor: 380 } },
  dung: { giua: [0, 1200], cau: [-200, 1200], bo: [-1050, 900], trai: [-1200, 700], phai: [1200, 700] } });
