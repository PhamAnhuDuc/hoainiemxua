// canh-taydu.js — 8 boi canh Tay Du Ky, moi canh nhieu goc may.
// Nguon: references/tu-lieu-taydu.md
import { TAU, INK, curve, ell, R, poly, kh, net, mix, toi, sang, lerp, clamp, rng, lg, rg } from './but.js';
import { vat } from './vat.js'; import { themCanh, M } from './may.js';
import { GO, go, cot, tuongVua, tuongGach, tuongDa, tuongDat, vachGo, vachLa, xa, reu, coBui, sanGach, sanGo, sanDat, sanDaLat, sanCo, duongMon, vung, matNuoc, songNuoc } from './chatlieu.js';
import { hop, mai, bacThem } from './nha.js';
import { cay, bui, hangCay, tan } from './cay.js'; import { chuHan } from './do.js'; import { nguoiXa } from './do5.js';
import { d, dd, cv, v, vd, khoi, goc4, tranGo, mangnhen, CU, MOI, DEM, NGAY } from './dung.js';
import { bienMay, luongSang } from './dienanh.js';
import { luaTamMuoi, yeuKhi, haoQuang } from './vocong.js';
import { troi, lacMem } from './chuyendong.js';
import './do2.js'; import './do3.js'; import './do4.js'; import './do6.js'; import './taydu.js';

const dem = (den) => den.map((a) => ({ khi: ['dem'], ...a })), VANG = '#d9a63a', SON = '#a5322a';
// khoi da tron xep chong (nui da, vach hang)
const daTron = (g, w, h, seed = 3, c = '#8f8a80', n = 46) => { const r = rng(seed); kh(g, R(-w / 2, -h, w, h), c, (g) => {
  for (let i = 0; i < n; i++) { const x = -w / 2 + r() * w, y = -r() * h, R2 = w * (0.05 + r() * 0.12); g.fillStyle = mix(c, r() < 0.5 ? toi(c, 0.26) : sang(c, 0.2), r() * 0.6); g.beginPath(); g.ellipse(x, y, R2, R2 * (0.45 + r() * 0.4), r(), 0, TAU); g.fill(); }
  g.fillStyle = lg(g, 0, -h, 0, 0, [0, '#00000033'], [0.55, '#00000000'], [1, '#2a202033']); g.fillRect(-w / 2, -h, w, h); }, 4); };
// man thac nuoc do xuong
const thac = (g, t, w, h, o = {}) => { kh(g, R(-w / 2, -h, w, h), o.mau || '#cfe4ea', (g) => { g.fillStyle = lg(g, -w / 2, 0, w / 2, 0, [0, '#9fc4cc'], [0.3, '#eef6f8'], [0.7, '#eef6f8'], [1, '#9fc4cc']); g.fillRect(-w / 2, -h, w, h);
  const r = rng(o.seed || 5); for (let i = 0; i < 46; i++) { const x = -w / 2 + r() * w, y = -((r() * h + t * 420) % h); net(g, [[x, y], [x + 3, y + 70 + r() * 70]], 3 + r() * 3, '#ffffff', 0.4 + r() * 0.3); } }, 4);
  g.save(); g.globalAlpha = 0.6; g.fillStyle = '#ffffff'; for (let i = 0; i < 9; i++) g.fill(ell(-w / 2 + (i + 0.5) * w / 9, -6 - (i % 3) * 14, w * 0.09, 14)); g.restore(); };

// ================= 1. THUY LIEM DONG =================
themCanh('thuyliem', { nhan: 'Thuỷ Liêm động sau thác', nhom: 'taydu', gio: 'sang', hat: 169, xaSan: 1200, gan: 400,
  phong: { w: 1700, d: 1100, h: 560, san: sanDaLat('#7a7468', { o: 140 }), tran: (q) => { q.fillStyle = '#3f3831'; q.fillRect(-430, -430, 2800, 2400); },
    tuong: goc4(
      (g, w, h) => { daTron(g, w, h, 4, '#6f6a60', 30); g.save(); g.translate(0, 0); thac(g, M.t || 0, w * 0.82, h * 1.04, { seed: 7 }); g.restore();
        g.save(); g.globalAlpha = 0.5; g.fillStyle = '#ffffff'; for (let i = 0; i < 13; i++) g.fill(ell(-w * 0.4 + i * w * 0.066, -10 - (i % 4) * 20, w * 0.05, 20)); g.restore(); },
      (g, w, h) => { daTron(g, w, h, 6, '#857f76'); },
      (g, w, h) => { daTron(g, w, h, 8, '#7a746a', 34); },
      (g, w, h) => { daTron(g, w, h, 9, '#8a847a'); }) },
  trenSan(q, { p }) { const r = rng(13); for (let i = 0; i < 60; i++) { const [x, y, s] = p((r() - 0.5) * 1500, r() * 1000); q.globalAlpha = 0.5; q.fillStyle = '#6f6a60'; q.fill(ell(x, y, 22 * s, 7 * s)); } q.globalAlpha = 1; },
  vat: (m) => [
    v(0, 820, (g) => { kh(g, R(-170, -60, 340, 60, 6), '#9a948a', (g) => daTron(g, 340, 60, 11, '#9a948a', 18), 4);
      kh(g, curve([[-150, -62, 1], [-160, -210], [-120, -300], [0, -330, 1], [120, -300], [160, -210], [150, -62, 1]]), '#a39c8e', (g) => { daTron(g, 300, 270, 13, '#a39c8e', 26); chuHan(g, '花果山', 0, -210, '#5f5a50', 46); chuHan(g, '水簾洞', 0, -150, '#5f5a50', 46); }, 4.4); }, { ten: 'ngaida', bong: 150 }),
    ...[[-520, 700, 3], [540, 760, 5], [-380, 420, 7]].map(([x, z, sd]) => d('dahoc', x, z, { s: 1.2, seed: sd, bong: 100 })),
    d('biada', 620, 520, { s: 1, chu: '猴', bong: 80 }),
    v(-620, 980, (g) => { for (let i = 0; i < 4; i++) { g.save(); g.translate((i % 2) * 54 - 26, -i * 40); vat(g, 'daotien', 0, 0, { s: 0.9 }); g.restore(); } }, { ten: 'daobay', bong: 70 }),
    v(560, 1000, (g) => { kh(g, curve([[-70, 0, 1], [-78, -54], [-46, -84], [0, -92, 1], [46, -84], [78, -54], [70, 0, 1]]), '#8a6a4a', (g) => { for (let i = 0; i < 7; i++) { g.save(); g.translate(-46 + i * 16, -66 + (i % 3) * 10); vat(g, 'daotien', 0, 0, { s: 0.62 }); g.restore(); } }, 3.6); }, { ten: 'rodao', bong: 80 }),
    cv('khi', -300, 620, { bong: 44, s: 1.1 }), cv('khi', 340, 820, { bong: 44, s: 0.9, le: 1.3 }), cv('khi', -120, 980, { bong: 40, s: 0.8, le: 2.4 }),
    v(760, 620, (g) => bui(g, { w: 200, h: 130, seed: 5 }), { ten: 'bui', bong: 60 })],
  den: [{ x: 0, y: 420, z: 1080, r: 1400, rong: 200, loai: 'cua', tia: [260, 220, 1200] }, ...dem([{ x: -300, y: 180, z: 700, r: 520, loai: 'lua' }])],
  nenSang: { sang: '#bcd4d8', trua: '#c8dcde', chieu: '#b4c0c4', dem: '#3a5068' },
  dienanh: { suong: 0.6, bui: 0.884, no: 0.186 },
  goc: { toan: { x: 0, y: 215, z: -620, f: 1080, hor: 600 }, trung: { x: -130, y: 195, z: -120, f: 1200, hor: 590 }, can: { x: 300, y: 165, z: 380, f: 1340, hor: 570 },
    ngai: { x: 0, y: 230, z: 80, f: 1120, hor: 560 }, thac: { x: 0, y: 200, z: 300, f: 1100, hor: 580, huong: 3.14 } },
  dung: { ngai: [0, 760], giua: [0, 300], trai: [-330, 420], phai: [330, 420] } });

// ================= 2. NUI HOA QUA =================
themCanh('hoaquason', { nhan: 'Núi Hoa Quả', nhom: 'taydu', ngoai: 1, gio: 'sang', hat: 171, xaSan: 3600, gan: 1200, troi: { nui: [110, 70, 40], nhon: 1 },
  san: sanCo('#6f8f4a', { day: 0.5 }),
  trenSan(q, { p }) { const r = rng(17); for (let i = 0; i < 150; i++) { const [x, y, s] = p((r() - 0.5) * 3000, -150 + r() * 2000); coBui(q, x, y, s, r, '#5f8a3f'); }
    duongMon(q, p, [[-100, 2200, 120], [0, 1400, 150], [-60, 700, 170], [40, 0, 200]], '#a89a72'); },
  vat: (m) => [
    v(0, 3000, (g) => { kh(g, curve([[-1100, 0, 1], [-1020, -300, 1], [-900, -520], [-940, -760, 1], [-760, -900], [-700, -1150, 1], [-540, -1240], [-470, -1420, 1], [-300, -1360], [-200, -1600, 1], [-80, -1480], [40, -1780, 1], [150, -1520], [300, -1620, 1], [430, -1380], [560, -1430, 1], [660, -1130], [820, -980, 1], [900, -620], [1010, -380, 1], [1100, 0, 1]]), '#7f8a6a', (g) => {
      const r = rng(21); for (let i = 0; i < 170; i++) { const x = -1080 + r() * 2160, y = -r() * 1740; g.fillStyle = mix('#7f8a6a', r() < 0.5 ? '#5f6a4a' : '#9faa86', r() * 0.6); g.fill(ell(x, y, 40 + r() * 80, 15 + r() * 26, r())); }
      for (let i = 0; i < 16; i++) { const x = -900 + r() * 1800, y = -200 - r() * 1200; g.save(); g.translate(x, y); g.scale(0.6, 0.6); cay(g, r() < 0.5 ? 'thong' : 'thuong', { cao: 300, seed: i }); g.restore(); } }, 5); }, { ten: 'nui', bong: 0 }),
    v(80, 2480, (g) => { kh(g, curve([[-200, 0, 1], [-210, -200], [-150, -340], [0, -390, 1], [150, -340], [210, -200], [200, 0, 1]]), '#241e1a', (g) => { g.fillStyle = rg(g, 0, -170, 240, [0, '#6a6058'], [1, '#14100d']); g.fillRect(-210, -400, 420, 400); }, 4.4); }, { ten: 'cuadong', bong: 0 }),
    v(80, 2440, (g) => { kh(g, curve([[-170, -376, 1], [-90, -408], [90, -408], [170, -376, 1], [70, -356], [-70, -356]]), '#6f6a60', null, 3.4);
      g.save(); g.globalAlpha = 0.8; g.translate(0, 8); thac(g, M.t || 0, 240, 396, { seed: 9 }); g.restore();
      g.save(); g.globalAlpha = 0.55; g.fillStyle = '#ffffff'; for (let i = 0; i < 7; i++) g.fill(ell(-96 + i * 32, -8 - (i % 3) * 14, 28, 13)); g.restore(); }, { ten: 'thac', bong: 0 }),
    dd('cophuon', -420, 2100, { s: 2, chu: '齊', mau: VANG, le: -1, bong: 90 }), dd('cophuon', 560, 2180, { s: 2, chu: '天', mau: SON, le: 1, bong: 90 }),
    ...[[-800, 1500, 3], [820, 1600, 5], [-560, 1000, 7], [640, 1100, 9], [-320, 620, 11]].map(([x, z, sd]) => v(x, z, (g) => { cay(g, 'thuong', { cao: 400 + (sd % 3) * 60, seed: sd, la: '#4f7a3a' }); for (let i = 0; i < 5; i++) { g.save(); g.translate((i - 2) * 40, -300 - (i % 3) * 40); vat(g, 'daotien', 0, 0, { s: 0.6 }); g.restore(); } }, { ten: 'caydao' + sd, bong: 120, lay: 0.6 })),
    d('dahoc', -1000, 800, { s: 1.6, seed: 4, bong: 140 }), d('dahoc', 1050, 900, { s: 1.4, seed: 8, bong: 130 }), d('biada', 700, 560, { s: 1.2, chu: '花', chu2: '果', bong: 90 }),
    cv('khi', -420, 1200, { bong: 44, s: 1 }), cv('khi', 460, 1400, { bong: 42, s: 0.85, le: 1.7 }), cv('khi', -160, 760, { bong: 46, s: 1.15, le: 3 }),
    cv('chim', -300, 2400, { y: 1100, bay: 1, khi: NGAY }), cv('buom', 240, 620, { y: 160, bay: 1, khi: NGAY })],
  den: dem([{ x: 0, y: 900, z: 2000, r: 1500, loai: 'trang', m: 0.7 }]),
  dienanh: { suong: 0.55, no: 0.161 },
  goc: { toan: { x: 0, y: 220, z: -620, f: 1080, hor: 640 }, trung: { x: -150, y: 198, z: 200, f: 1200, hor: 630 }, can: { x: 360, y: 168, z: 700, f: 1340, hor: 600 },
    dong: { x: 80, y: 240, z: 1150, f: 1120, hor: 570 }, thap: { x: 0, y: 68, z: 460, f: 1050, hor: 880 } },
  dung: { giua: [0, 300], duong: [-40, 900], dong: [80, 2200], trai: [-400, 600], phai: [400, 600] } });

// ================= 3. LONG CUNG DUOI BIEN =================
themCanh('longcung', { nhan: 'Long cung dưới biển', nhom: 'taydu', gio: 'sang', hat: 173, xaSan: 2200, gan: 700,
  phong: { w: 2200, d: 1500, h: 760, san: sanDaLat('#5f8a8a', { o: 150 }), tran: (q, K) => { const { m, zb, w, y } = K; q.fillStyle = '#1f4a56'; q.fillRect(-430, -430, 2800, 2400);
      for (let i = 0; i < 9; i++) { const z = zb - (i + 0.5) * zb / 9; if (z < m.Z + 90) break; const s = m.tl(z), A = m.ch(-w / 2, y, z), B = m.ch(w / 2, y, z); q.save(); q.globalAlpha = 0.3; q.fillStyle = '#7fd0d0'; q.fillRect(A[0], A[1] - 6 * s, B[0] - A[0], 12 * s); q.restore(); } },
    tuong: goc4(
      (g, w, h) => { kh(g, R(-w / 2, -h, w, h), '#2f6a74', (g) => { g.fillStyle = lg(g, 0, -h, 0, 0, [0, '#1f4a56'], [1, '#3f8a8a']); g.fillRect(-w / 2, -h, w, h);
        for (let i = 0; i < 9; i++) { const x = -w / 2 + (i + 0.5) * w / 9; kh(g, curve([[x - 30, 0, 1], [x - 22, -h * 0.5], [x, -h * 0.8, 1], [x + 22, -h * 0.5], [x + 30, 0, 1]]), i & 1 ? '#c9707a' : '#e0908a', null, 3); } }, 4); },
      (g, w, h) => { kh(g, R(-w / 2, -h, w, h), '#2f6a74', (g) => { g.fillStyle = lg(g, 0, -h, 0, 0, [0, '#1f4a56'], [1, '#3f8a8a']); g.fillRect(-w / 2, -h, w, h); }, 4); },
      (g, w, h) => { kh(g, R(-w / 2, -h, w, h), '#2f6a74', (g) => { g.fillStyle = lg(g, 0, -h, 0, 0, [0, '#1f4a56'], [1, '#3f8a8a']); g.fillRect(-w / 2, -h, w, h); }, 4); },
      (g, w, h) => { kh(g, R(-w / 2, -h, w, h), '#2f6a74', (g) => { g.fillStyle = lg(g, 0, -h, 0, 0, [0, '#1f4a56'], [1, '#3f8a8a']); g.fillRect(-w / 2, -h, w, h); }, 4); }) },
  trenSan(q, { p }) { const r = rng(23); for (let i = 0; i < 70; i++) { const [x, y, s] = p((r() - 0.5) * 2000, r() * 1300); q.globalAlpha = 0.45; q.fillStyle = r() < 0.5 ? '#7fb0a8' : '#cfa88a'; q.fill(ell(x, y, 16 * s, 6 * s)); } q.globalAlpha = 1; },
  dong(g, t, m) { const r = rng(5); g.save(); g.globalAlpha = 0.4; g.fillStyle = '#dff4f4'; for (let i = 0; i < 40; i++) { const x = r() * 1920, y = 1080 - ((r() * 1080 + t * 90 * (0.4 + r())) % 1180), s = 3 + r() * 9; g.beginPath(); g.arc(x + Math.sin(t + i) * 12, y, s, 0, TAU); g.fill(); } g.restore(); },
  vat: (m) => [
    v(0, 1300, (g, M2, K) => { bacThem(g, K, 520, 4, 30, 26, '#7fb0b0');
      g.save(); g.translate(0, -120); kh(g, R(-200, -220, 400, 220, 8), '#c9707a', (g) => { g.fillStyle = lg(g, -200, 0, 200, 0, [0, '#a85a66'], [0.5, '#e0908a'], [1, '#a85a66']); g.fillRect(-200, -220, 400, 220);
        chuHan(g, '龍', 0, -120, '#f6e8c0', 90); }, 4.4);
      for (const s of [-1, 1]) kh(g, curve([[s * 200, -220, 1], [s * 250, -300], [s * 190, -340, 1], [s * 160, -280]]), '#e0b44a', null, 3); g.restore(); }, { ten: 'ngaivuong', bong: 200 }),
    ...[-1, 1].flatMap((s) => [0, 1].map((i) => v(s * (560 + i * 320), 1500 - i * 500, (g) => { kh(g, R(-40, -520, 80, 520, 8), '#8fc0c0', (g) => { g.fillStyle = lg(g, -40, 0, 40, 0, [0, '#5f9a9a'], [0.45, '#bfe4e4'], [1, '#5f9a9a']); g.fillRect(-40, -520, 80, 520);
      for (let k = 0; k < 7; k++) net(g, [[-40, -60 - k * 66], [40, -60 - k * 66]], 3, '#5f9a9a', 0.6); }, 4); kh(g, ell(0, -520, 54, 16), '#bfe4e4', null, 3.4); }, { ten: `cot${s}${i}`, bong: 60 }))),
    ...[[-820, 900, 3], [860, 1000, 5], [-620, 500, 7], [700, 560, 9]].map(([x, z, sd]) => v(x, z, (g) => { const r = rng(sd);
      for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.3; const P = curve([[0, 0], [Math.sin(a) * 40, -90], [Math.sin(a) * 90, -190], [Math.sin(a) * 120, -260]], false);
        g.strokeStyle = INK; g.lineWidth = 15; g.stroke(P); g.strokeStyle = i & 1 ? '#e0908a' : '#d9705a'; g.lineWidth = 10; g.stroke(P);
        for (let k = 0; k < 4; k++) { const u = (k + 1) / 5; kh(g, ell(Math.sin(a) * 120 * u, -260 * u, 7), '#f0b8a8', null, 2); } } }, { ten: 'sanho' + sd, bong: 80 })),
    d('luhuong', -300, 700, { s: 1.3, bong: 70, t: M.t || 0 }), d('luhuong', 320, 760, { s: 1.3, bong: 70, t: M.t || 0 }),
    cv('cachep', -460, 1100, { y: 320, bay: 1, s: 1.2 }), cv('cachep', 520, 900, { y: 420, bay: 1, s: 1, le: 1.8 }), cv('rua', 180, 620, { bong: 36 })],
  den: [{ x: 0, y: 620, z: 1400, r: 1400, loai: 'than', m: 0.8 }, { x: -600, y: 420, z: 900, r: 700, loai: 'than' }, { x: 600, y: 420, z: 900, r: 700, loai: 'than' }],
  nenSang: { sang: '#5f9aa8', trua: '#6fa8b4', chieu: '#4f8a98', dem: '#24506a' },
  dienanh: { suong: 0.8, bui: 0.952, no: 0.186, am: 1 },
  goc: { toan: { x: 0, y: 220, z: -760, f: 1080, hor: 580 }, trung: { x: -180, y: 200, z: -120, f: 1200, hor: 570 }, can: { x: 380, y: 168, z: 460, f: 1340, hor: 560 },
    ngai: { x: 0, y: 240, z: 520, f: 1160, hor: 540 }, thap: { x: 0, y: 70, z: 300, f: 1060, hor: 860 } },
  dung: { ngai: [0, 1180], giua: [0, 300], trai: [-420, 500], phai: [420, 500] } });

// ================= 4. LINH TIEU DIEN TREN TROI =================
themCanh('thiendinh', { nhan: 'Linh Tiêu điện trên trời', nhom: 'taydu', ngoai: 1, gio: 'sang', hat: 175, xaSan: 2800, gan: 900, troi: { nui: 0, lom: 1 },
  san: sanDaLat('#e4e8ee', { o: 170 }),
  trenSan(q, { p }) { const r = rng(29); q.globalAlpha = 0.35; for (let i = 0; i < 40; i++) { const [x, y, s] = p((r() - 0.5) * 2600, r() * 1800); q.fillStyle = '#ffffff'; q.fill(ell(x, y, 90 * s, 20 * s)); } q.globalAlpha = 1;
    duongMon(q, p, [[0, 2200, 300], [0, 1200, 320], [0, 0, 340]], '#f0e2b0'); },
  dong(g, t, m) { bienMay(g, t, m.hor - 30, { n: 5, cach: 36, h: 120, a: 0.5, seed: 31 }); bienMay(g, t * 1.4, m.hor + 150, { n: 2, cach: 54, h: 130, a: 0.26, seed: 37 }); },
  vat: (m) => [
    v(0, 2250, (g, M2, K) => { bacThem(g, K, 2000, 8, 36, 34, '#eef0f4');
      g.save(); g.translate(0, -288); kh(g, R(-980, -560, 1960, 560), '#c23a2c', (g) => { g.fillStyle = lg(g, 0, -560, 0, 0, [0, '#d9574a'], [1, '#a5322a']); g.fillRect(-980, -560, 1960, 560);
        for (let i = 0; i < 11; i++) { const x = -920 + i * 176; kh(g, R(x, -520, 64, 520, 3), '#8a2a22', (g) => { g.fillStyle = '#e0c070'; for (let k = 0; k < 3; k++) g.fill(ell(x + 32, -460 + k * 150, 9, 11)); }, 3); }
        kh(g, R(-300, -540, 600, 170, 8), '#2f3a2c', (g) => { g.strokeStyle = '#e0c070'; g.lineWidth = 5; g.strokeRect(-282, -524, 564, 138); chuHan(g, '靈霄寶殿', 0, -452, '#f0cf6a', 108); }, 4.4);
        kh(g, R(-170, -370, 340, 370, 6), '#e0c070', (g) => { for (let i = 0; i < 6; i++) net(g, [[-150 + i * 60, -350], [-150 + i * 60, -16]], 5, '#b8872a', 0.8); }, 4); }, 4.6);
      g.translate(0, -560); mai(g, 2240, 320, { loai: 'ong', dinh: 0.76, cong: 1, dao: 1, mau: '#d9a63a' });
      g.translate(0, -310); mai(g, 1680, 240, { loai: 'ong', dinh: 0.78, cong: 1, dao: 1, mau: '#d9a63a' }); g.restore(); }, { ten: 'dien', bong: 0 }),
    ...[-1, 1].flatMap((s) => [0, 1, 2].map((i) => v(s * (420 + i * 300), 2300 - i * 560, (g) => { kh(g, R(-34, -480, 68, 480, 6), '#c9a03a', (g) => { g.fillStyle = lg(g, -34, 0, 34, 0, [0, '#8a6a2a'], [0.45, '#f0d98a'], [1, '#8a6a2a']); g.fillRect(-34, -480, 68, 480);
      for (let k = 0; k < 5; k++) { const y = -60 - k * 92; g.strokeStyle = '#8a6a2a'; g.lineWidth = 3; g.beginPath(); g.moveTo(-34, y); g.bezierCurveTo(-10, y - 20, 10, y + 20, 34, y); g.stroke(); } }, 4);
      kh(g, ell(0, -480, 44, 14), '#f0d98a', null, 3); }, { ten: `cotrong${s}${i}`, bong: 60 }))),
    ...[-1, 1].map((s) => dd('cophuon', s * 900, 1700, { s: 2.2, chu: s < 0 ? '天' : '庭', mau: s < 0 ? '#2f3a5a' : SON, le: s, bong: 90 })),
    v(0, 1500, (g) => { vat(g, 'luhuong', 0, 0, { s: 2.2, t: M.t || 0 }); }, { ten: 'luto', bong: 110 }),
    ...[-1, 1].flatMap((s) => [0, 1].map((i) => v(s * (520 + i * 220), 1200 - i * 300, (g) => nguoiXa(g, 1.1, { mau: '#9aa0a8', dau: '#2b2532' }), { ten: `thienbinh${s}${i}`, bong: 40 }))),
    cv('hac', -700, 1900, { bong: 50, khi: MOI }), cv('hac', 760, 2000, { bong: 50, le: 1.6, khi: MOI })],
  den: [{ x: 0, y: 500, z: 2500, r: 1600, loai: 'than', m: 0.9 }, { x: 0, y: 200, z: 1500, r: 700, loai: 'lua' }],
  nenSang: { sang: '#e8e4ec', trua: '#eeeaf0', chieu: '#e4d0c8', dem: '#5f6a9a' },
  dienanh: { suong: 0.75, no: 0.236, mau: 0.858 },
  goc: { toan: { x: 0, y: 230, z: -800, f: 1080, hor: 600 }, trung: { x: -200, y: 205, z: -100, f: 1200, hor: 590 }, can: { x: 420, y: 170, z: 560, f: 1340, hor: 570 },
    dien: { x: 0, y: 250, z: 760, f: 1120, hor: 530 }, thap: { x: 0, y: 70, z: 500, f: 1050, hor: 870 } },
  dung: { giua: [0, 400], trieu: [0, 1600], trai: [-420, 700], phai: [420, 700] } });

// ================= 5. NGU HANH SON =================
themCanh('nguhanhson', { nhan: 'Ngũ Hành Sơn', nhom: 'taydu', ngoai: 1, gio: 'chieu', hat: 177, xaSan: 3600, gan: 1200, troi: { nui: [90, 56, 30] },
  san: sanDat('#9a8a6e', { day: 0.35, co: 0.4 }),
  trenSan(q, { p }) { const r = rng(41); for (let i = 0; i < 80; i++) { const [x, y, s] = p((r() - 0.5) * 2800, r() * 2000); coBui(q, x, y, s, r, '#7a8a46'); } },
  vat: (m) => [
    // nam ngon nui chum lai nhu ban tay
    ...[-2, -1, 0, 1, 2].map((i) => v(i * 330, 2300 + Math.abs(i) * 130, (g) => { const h = 1500 - Math.abs(i) * 230, w = 300 - Math.abs(i) * 24;
      kh(g, curve([[-w, 0, 1], [-w * 0.95, -h * 0.26, 1], [-w * 0.82, -h * 0.46], [-w * 0.88, -h * 0.62, 1], [-w * 0.62, -h * 0.78], [-w * 0.5, -h * 0.9, 1], [-w * 0.2, -h * 0.84], [-w * 0.06, -h, 1], [w * 0.14, -h * 0.9, 1], [w * 0.36, -h * 0.92], [w * 0.46, -h * 0.72, 1], [w * 0.7, -h * 0.6], [w * 0.8, -h * 0.4, 1], [w * 0.94, -h * 0.2], [w, 0, 1]]), '#8a8276', (g) => {
        const r = rng(i + 7); for (let k = 0; k < 90; k++) { const x = -w + r() * w * 2, y = -r() * h; g.fillStyle = mix('#8a8276', r() < 0.5 ? '#6a6258' : '#a8a096', r() * 0.6); g.fill(ell(x, y, 26 + r() * 52, 10 + r() * 18, r())); }
        g.fillStyle = lg(g, 0, -h, 0, 0, [0, '#ffffff22'], [1, '#2a201800']); g.fillRect(-w, -h, w * 2, h); }, 4.6); }, { ten: 'ngon' + i, bong: 0 })),
    v(0, 2200, (g) => { g.save(); g.translate(0, -1460); g.rotate(-0.05); vat(g, 'buachu', 0, 0, { h: 300, w: 86 }); g.restore(); }, { ten: 'bua', bong: 0 }),
    // khe da hep o chan nui giua
    v(0, 2050, (g) => { kh(g, curve([[-70, 0, 1], [-76, -130], [-40, -220], [0, -246, 1], [40, -220], [76, -130], [70, 0, 1]]), '#2a2420', (g) => { g.fillStyle = rg(g, 0, -100, 110, [0, '#584e46'], [1, '#17130f']); g.fillRect(-80, -250, 160, 250); }, 4); }, { ten: 'khe', bong: 0 }),
    ...[[-900, 1400, 3], [950, 1500, 5], [-620, 800, 7], [680, 860, 9]].map(([x, z, sd]) => d('dahoc', x, z, { s: 1.4, seed: sd, bong: 120 })),
    d('biada', 560, 560, { s: 1.2, chu: '五', chu2: '行', bong: 90 }),
    ...[[-1100, 1900], [1150, 2000]].map(([x, z], i) => v(x, z, (g) => cay(g, 'thong', { cao: 520, seed: i + 3, on: 1 }), { ten: 'thong' + i, bong: 130, lay: 0.7 })),
    cv('chim', -300, 2600, { y: 1300, bay: 1, khi: NGAY }), cv('chim', 420, 2800, { y: 1500, bay: 1, le: 1.4, khi: NGAY })],
  den: dem([{ x: 0, y: 1400, z: 2200, r: 900, loai: 'than', m: 0.6 }, { x: 0, y: 900, z: 1800, r: 1400, loai: 'trang', m: 0.7 }]),
  dienanh: { suong: 0.675, no: 0.161, mau: 0.858 },
  goc: { toan: { x: 0, y: 225, z: -760, f: 1080, hor: 640 }, trung: { x: -170, y: 200, z: 160, f: 1200, hor: 630 }, can: { x: 380, y: 168, z: 700, f: 1340, hor: 600 },
    khe: { x: 0, y: 220, z: 1050, f: 1120, hor: 560 }, thap: { x: 0, y: 70, z: 500, f: 1050, hor: 880 } },
  dung: { giua: [0, 300], khe: [0, 1900], trai: [-400, 600], phai: [400, 600] } });

// ================= 6. LOI AM TU =================
themCanh('loiamtu', { nhan: 'Lôi Âm tự trên mây', nhom: 'taydu', ngoai: 1, gio: 'sang', hat: 179, xaSan: 2700, gan: 900, troi: { nui: 0, lom: 1 },
  san: sanDaLat('#efe6d0', { o: 160 }),
  trenSan(q, { p }) { duongMon(q, p, [[0, 2000, 280], [0, 1000, 300], [0, 0, 320]], '#f6ecd0');
    const r = rng(43); q.globalAlpha = 0.3; for (let i = 0; i < 30; i++) { const [x, y, s] = p((r() - 0.5) * 2400, r() * 1700); q.fillStyle = '#ffffff'; q.fill(ell(x, y, 80 * s, 18 * s)); } q.globalAlpha = 1; },
  dong(g, t, m) { bienMay(g, t, m.hor - 20, { n: 5, cach: 34, h: 110, a: 0.48, seed: 47, mau: '#fff6e0' }); },
  sauSang(g, t, m) { luongSang(g, { n: 5, x: 960, y: -200, dai: 1500, ng: 0.1, w: 220, a: 0.22, mau: '#ffe9a8', seed: 3 }); },
  vat: (m) => [
    v(0, 2100, (g, M2, K) => { bacThem(g, K, 1700, 7, 34, 30, '#f0e6cc');
      g.save(); g.translate(0, -272); kh(g, R(-830, -540, 1660, 540), '#d9a63a', (g) => { g.fillStyle = lg(g, 0, -540, 0, 0, [0, '#f0cf6a'], [1, '#b8872a']); g.fillRect(-830, -540, 1660, 540);
        for (let i = 0; i < 9; i++) { const x = -780 + i * 186; kh(g, R(x, -500, 58, 500, 3), '#a8762a', null, 3); }
        kh(g, R(-260, -520, 520, 150, 8), '#2f3a2c', (g) => { g.strokeStyle = '#e9c66a'; g.lineWidth = 4.4; g.strokeRect(-244, -506, 488, 122); chuHan(g, '雷音寺', 0, -444, '#f0cf6a', 100); }, 4.2);
        kh(g, R(-150, -360, 300, 360, 6), '#f0dca0', (g) => { for (let i = 0; i < 5; i++) net(g, [[-120 + i * 60, -340], [-120 + i * 60, -16]], 5, '#b8872a', 0.8); }, 4); }, 4.6);
      g.translate(0, -540); mai(g, 1900, 290, { loai: 'ong', dinh: 0.76, cong: 1, dao: 1, mau: '#e0c070' });
      g.translate(0, -280); mai(g, 1400, 220, { loai: 'ong', dinh: 0.78, cong: 1, dao: 1, mau: '#e0c070' }); g.restore(); }, { ten: 'chua', bong: 0 }),
    v(0, 1800, (g) => { for (let i = 0; i < 3; i++) { const k = 1 - i * 0.2, y = -i * 26;
      kh(g, curve([[-180 * k, y, 1], [-120 * k, y - 60 * k], [0, y - 76 * k, 1], [120 * k, y - 60 * k], [180 * k, y, 1], [0, y + 24, 1]]), i & 1 ? '#f6d8e0' : '#f9e6ec', null, 3.4); }
      kh(g, ell(0, -70, 40, 18), '#f0cf6a', null, 3); }, { ten: 'toasen', bong: 120 }),
    ...[-1, 1].flatMap((s) => [0, 1].map((i) => v(s * (460 + i * 260), 2100 - i * 420, (g) => { kh(g, R(-30, -420, 60, 420, 6), '#c9a03a', (g) => { g.fillStyle = lg(g, -30, 0, 30, 0, [0, '#8a6a2a'], [0.45, '#f0d98a'], [1, '#8a6a2a']); g.fillRect(-30, -420, 60, 420); }, 4); kh(g, ell(0, -420, 40, 13), '#f0d98a', null, 3); }, { ten: `cot${s}${i}`, bong: 54 }))),
    ...[-1, 1].map((s) => v(s * 760, 1500, (g) => { vat(g, 'luhuong', 0, 0, { s: 1.7, t: M.t || 0 }); }, { ten: 'lu' + s, bong: 90 })),
    ...[-1, 1].map((s) => v(s * 300, 1100, (g) => { vat(g, 'chuongtien', 0, 0, { h: 110 }); }, { ten: 'chuong' + s, bong: 60 })),
    cv('hac', -620, 1900, { bong: 48, khi: MOI }), cv('hac', 680, 2050, { bong: 48, le: 2, khi: MOI })],
  den: [{ x: 0, y: 560, z: 2300, r: 1700, loai: 'than', m: 0.95 }, { x: -760, y: 240, z: 1450, r: 600, loai: 'lua' }, { x: 760, y: 240, z: 1450, r: 600, loai: 'lua' }],
  nenSang: { sang: '#f2e8d4', trua: '#f6eeda', chieu: '#eed8b8', dem: '#6a6a94' },
  dienanh: { suong: 0.75, no: 0.26, mau: 0.858 },
  goc: { toan: { x: 0, y: 228, z: -760, f: 1080, hor: 600 }, trung: { x: -180, y: 202, z: -60, f: 1200, hor: 590 }, can: { x: 400, y: 170, z: 600, f: 1340, hor: 570 },
    chua: { x: 0, y: 248, z: 820, f: 1120, hor: 530 }, sen: { x: 0, y: 200, z: 1100, f: 1250, hor: 600 } },
  dung: { giua: [0, 400], sen: [0, 1800], trai: [-400, 700], phai: [400, 700] } });

// ================= 7. HOA DIEM SON =================
themCanh('hoadiemson', { nhan: 'Hoả Diệm Sơn', nhom: 'taydu', ngoai: 1, gio: 'chieu', hat: 181, xaSan: 3600, gan: 1200, troi: { nui: [120, 76, 44], nhon: 1, mau: '#c2502a' },
  san: sanDat('#8a4a34', { day: 0.3, co: 0 }),
  trenSan(q, { p }) { const r = rng(53); for (let i = 0; i < 90; i++) { const [x, y, s] = p((r() - 0.5) * 3000, r() * 2200); q.globalAlpha = 0.6; q.fillStyle = r() < 0.4 ? '#5f2a1c' : '#a8603a'; q.fill(ell(x, y, 34 * s, 11 * s, r())); } q.globalAlpha = 1;
    // khe nut do ruc
    for (let i = 0; i < 7; i++) { const z0 = 300 + i * 280, P = []; for (let k = 0; k <= 5; k++) { const [x, y] = p(-1200 + k * 480 + (i % 2) * 160, z0 + (k % 2) * 90); P.push([x, y]); }
      net(q, P, 13 - i, '#2a1008', 0.8); net(q, P, 6 - i * 0.4, '#ff8a3a', 0.9); } },
  dong(g, t, m) { const r = rng(11); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { const u = (t * 0.4 + i / 26) % 1, x = r() * 1920, y = 1080 - u * 900;
    g.globalAlpha = (1 - u) * 0.55; g.fillStyle = i % 3 ? '#ff9a3a' : '#ffd27a'; g.beginPath(); g.arc(x + Math.sin(t * 2 + i) * 18, y, 2 + r() * 4, 0, TAU); g.fill(); } g.restore(); },
  vat: (m) => [
    ...[-1, 0, 1].map((i) => v(i * 820, 2900 - Math.abs(i) * 200, (g) => { const h = 1300 - Math.abs(i) * 260, w = 700 - Math.abs(i) * 120;
      kh(g, curve([[-w, 0, 1], [-w * 0.86, -h * 0.3, 1], [-w * 0.66, -h * 0.5], [-w * 0.72, -h * 0.66, 1], [-w * 0.4, -h * 0.82], [-w * 0.24, -h * 0.94, 1], [-w * 0.04, -h * 0.86], [w * 0.06, -h, 1], [w * 0.26, -h * 0.84, 1], [w * 0.46, -h * 0.86], [w * 0.56, -h * 0.62, 1], [w * 0.76, -h * 0.5], [w * 0.88, -h * 0.26, 1], [w, 0, 1]]), '#7a3a26', (g) => {
        const r = rng(i + 13); for (let k = 0; k < 110; k++) { const x = -w + r() * w * 2, y = -r() * h; g.fillStyle = mix('#7a3a26', r() < 0.5 ? '#5a2618' : '#a85a3a', r() * 0.7); g.fill(ell(x, y, 30 + r() * 64, 12 + r() * 20, r())); }
        for (let k = 0; k < 9; k++) { const x = -w * 0.7 + r() * w * 1.4; net(g, [[x, -h * 0.8], [x + (r() - 0.5) * 60, -h * 0.3], [x + (r() - 0.5) * 90, 0]], 7, '#2a1008', 0.7); net(g, [[x, -h * 0.8], [x + (r() - 0.5) * 60, -h * 0.3], [x + (r() - 0.5) * 90, 0]], 3, '#ff7a28', 0.8); } }, 4.6);
      g.save(); g.translate(0, -h + 20); luaTamMuoi(g, { t: M.t || 0, w: w * 0.3, h: h * 0.5, seed: i + 5, a: 0.9 }); g.restore(); }, { ten: 'nuilua' + i, bong: 0 })),
    ...[[-700, 1400, 3], [760, 1500, 5], [-420, 800, 7]].map(([x, z, sd]) => v(x, z, (g) => { daTron(g, 220, 150, sd, '#6a3020', 20); g.save(); g.translate(0, -150); luaTamMuoi(g, { t: M.t || 0, w: 50, h: 140, seed: sd, a: 0.8 }); g.restore(); }, { ten: 'dalua' + sd, bong: 90 })),
    d('biada', 620, 560, { s: 1.2, chu: '火', chu2: '焰', bong: 90 }),
    v(-620, 620, (g) => { vat(g, 'quatbatieu', 0, 0, { h: 200 }); }, { ten: 'quat', bong: 90 })],
  den: [{ x: -820, y: 500, z: 2700, r: 1400, loai: 'lua' }, { x: 0, y: 700, z: 2900, r: 1700, loai: 'lua' }, { x: 820, y: 500, z: 2700, r: 1400, loai: 'lua' }, { x: 0, y: 150, z: 900, r: 900, loai: 'lua' }],
  nenSang: { sang: '#c08058', trua: '#c88a5e', chieu: '#b05a34', dem: '#5a2418' },
  dienanh: { suong: 0.8, bui: 1.02, no: 0.31, mau: 0.936, am: 1 },
  goc: { toan: { x: 0, y: 225, z: -800, f: 1080, hor: 620 }, trung: { x: -180, y: 200, z: 140, f: 1200, hor: 610 }, can: { x: 400, y: 168, z: 680, f: 1340, hor: 590 },
    nui: { x: 0, y: 250, z: 900, f: 1080, hor: 540 }, thap: { x: 0, y: 70, z: 480, f: 1050, hor: 880 } },
  dung: { giua: [0, 300], duong: [-40, 900], trai: [-420, 620], phai: [420, 620] } });

// ================= 8. DONG YEU =================
themCanh('dongyeu', { nhan: 'Động yêu quái', nhom: 'taydu', gio: 'dem', hat: 183, xaSan: 1300, gan: 420,
  phong: { w: 1600, d: 1100, h: 540, san: sanDat('#4a4038', { day: 0.3, co: 0 }),
    tran: (q, K) => { const { m, zb, w, y } = K; q.fillStyle = '#2a2220'; q.fillRect(-430, -430, 2800, 2400);
      for (let i = 0; i < 6; i++) { const z = zb - (i + 0.5) * zb / 6; if (z < m.Z + 90) break; const s = m.tl(z), A = m.ch(-w / 2, y, z), B = m.ch(w / 2, y, z); const r = rng(i + 3);
        q.save(); q.translate(A[0], A[1]); for (let k = 0; k < 10; k++) { const x = r() * (B[0] - A[0]), L = (20 + r() * 50) * s, b = (5 + r() * 7) * s;
          kh(q, curve([[x - b, 0, 1], [x, L], [x + b, 0, 1]]), mix('#4a4038', '#6a6058', r() * 0.5), null, 2); } q.restore(); } },
    tuong: goc4(
      (g, w, h) => { daTron(g, w, h, 5, '#4f453c', 40); },
      (g, w, h) => { daTron(g, w, h, 7, '#4a4038', 40); },
      (g, w, h) => { daTron(g, w, h, 9, '#4a4038', 40); kh(g, curve([[-150, 0, 1], [-160, -230], [-100, -340], [0, -370, 1], [100, -340], [160, -230], [150, 0, 1]]), '#171310', null, 4); },
      (g, w, h) => { daTron(g, w, h, 11, '#4f453c', 40); }) },
  trenSan(q, { p }) { const r = rng(59); for (let i = 0; i < 40; i++) { const [x, y, s] = p((r() - 0.5) * 1400, r() * 1000); q.globalAlpha = 0.5; q.fillStyle = '#6a6058'; q.fill(ell(x, y, 20 * s, 7 * s)); } q.globalAlpha = 1; },
  dong(g, t, m) { g.save(); g.translate(300, 980); yeuKhi(g, { t, w: 150, h: 420, a: 0.3, seed: 7 }); g.restore(); g.save(); g.translate(1500, 1000); yeuKhi(g, { t: t + 2, w: 130, h: 360, a: 0.26, seed: 13 }); g.restore(); },
  vat: (m) => [
    v(0, 900, (g) => { kh(g, R(-180, -70, 360, 70, 6), '#5f5248', (g) => daTron(g, 360, 70, 17, '#5f5248', 16), 4);
      kh(g, curve([[-160, -72, 1], [-172, -230], [-130, -320], [0, -350, 1], [130, -320], [172, -230], [160, -72, 1]]), '#6a5a4e', (g) => { daTron(g, 320, 280, 19, '#6a5a4e', 24);
        for (const s of [-1, 1]) kh(g, curve([[s * 60, -300, 1], [s * 96, -370], [s * 40, -330, 1]]), '#7a6a5a', null, 3); }, 4.4);
      kh(g, curve([[-150, -240, 1], [-120, -150], [-70, -96], [0, -84, 1], [70, -96], [120, -150], [150, -240, 1], [96, -258], [0, -246, 1], [-96, -258]]), '#8a6a3a', (g) => { const r = rng(5); for (let i = 0; i < 46; i++) { const X = (r() - 0.5) * 290, Y = -96 - r() * 150; net(g, [[X, Y], [X + 3, Y + 11]], 2.6, '#6a4e28', 0.7); } for (let i = 0; i < 9; i++) kh(g, ell(-120 + i * 30, -176 - (i % 3) * 20, 15, 9), '#2b2016', null, 0); }, 3.6);
      for (const s of [-1, 1]) { kh(g, R(s * 150 - 26, -118, 52, 46, 6), '#6a5a4e', null, 3.4);
        kh(g, curve([[s * 150 - 20, -124, 1], [s * 150 - 22, -146], [s * 150, -156, 1], [s * 150 + 22, -146], [s * 150 + 20, -124, 1], [s * 150 + 9, -116, 1], [s * 150 - 9, -116, 1]]), '#d8cfba', (g) => { g.fillStyle = '#4a4238'; g.fill(ell(s * 150 - 8, -138, 5, 6)); g.fill(ell(s * 150 + 8, -138, 5, 6)); net(g, [[s * 150 - 6, -121], [s * 150 + 6, -121]], 2.4, '#4a4238'); }, 2.6); } }, { ten: 'ngaiyeu', bong: 160 }),
    ...[[-460, 700], [500, 760], [-300, 420]].map(([x, z], i) => v(x, z, (g) => { const r = rng(i + 3);
      for (let k = 0; k < 4; k++) { const X = (r() - 0.5) * 70, Y = -r() * 30; kh(g, curve([[X - 13, Y - 6, 1], [X - 13, Y + 5], [X - 7, Y + 14, 1], [X + 7, Y + 14, 1], [X + 13, Y + 5], [X + 13, Y - 6, 1], [X, Y - 15, 1]]), '#d8cfba', (g) => { g.fillStyle = '#3a342c'; g.fill(ell(X - 4.4, Y - 1, 3.4, 4)); g.fill(ell(X + 4.4, Y - 1, 3.4, 4)); }, 2); }
      for (let k = 0; k < 5; k++) net(g, [[-50 + k * 24, 6], [-30 + k * 24, 10]], 7, '#cfc6b0'); }, { ten: 'xuong' + i, bong: 40 })),
    ...[-1, 1].map((s) => v(s * 520, 1000, (g) => { net(g, [[0, 0], [0, -230]], 13, INK); net(g, [[0, 0], [0, -230]], 8, '#3a342c');
      kh(g, curve([[-30, -230, 1], [-34, -290], [0, -312, 1], [34, -290], [30, -230, 1]]), '#2a3a34', (g) => { g.fillStyle = rg(g, 0, -270, 40, [0, '#9ff0c0'], [1, '#2a3a3400']); g.fillRect(-40, -320, 80, 100); }, 3); }, { ten: 'dendoc' + s, bong: 50 })),
    d('chum', -620, 560, { s: 1.1, bong: 70 }), d('chum', 600, 620, { s: 1.2, bong: 80 }), d('voruou', -380, 380, { s: 1.3, bong: 50 }),
    v(420, 500, (g) => { vat(g, 'holotim', 0, 0, { s: 1.6, khoi: 1, t: M.t || 0 }); }, { ten: 'holo', bong: 60 }),
    cv('doi', -200, 760, { y: 420, bay: 1 }), cv('doi', 260, 880, { y: 460, bay: 1, le: 1.5 }), cv('chuot', 180, 420, { bong: 24 })],
  den: [{ x: -520, y: 310, z: 1000, r: 620, loai: 'than', m: 0.8 }, { x: 520, y: 310, z: 1000, r: 620, loai: 'than', m: 0.8 }, { x: 0, y: 300, z: 760, r: 760, loai: 'lua', m: 0.62 }],
  nenSang: { sang: '#4a4a52', trua: '#50505a', chieu: '#46404a', dem: '#2a2834' },
  dienanh: { suong: 0.75, bui: 0.952, no: 0.211, am: 1 },
  goc: { toan: { x: 0, y: 215, z: -660, f: 1080, hor: 580 }, trung: { x: -140, y: 195, z: -60, f: 1200, hor: 570 }, can: { x: 320, y: 165, z: 420, f: 1340, hor: 560 },
    ngai: { x: 0, y: 226, z: -110, f: 1160, hor: 548 }, thap: { x: 0, y: 70, z: 260, f: 1060, hor: 860 } },
  dung: { ngai: [0, 800], giua: [0, 260], trai: [-340, 420], phai: [340, 420] } });
