// canh-coc.js — noi chon rieng: dao hoa dao giua bien, thung lung kin, quan ai bien tai.
// Nguon: references/tu-lieu-vohiep.md
import { TAU, INK, curve, ell, R, poly, kh, net, mix, toi, sang, lerp, clamp, rng, lg, rg } from './but.js';
import { vat } from './vat.js'; import { themCanh, M } from './may.js';
import { GO, go, cot, tuongVua, tuongGach, tuongDa, tuongDat, vachGo, vachLa, xa, reu, coBui, sanGach, sanGo, sanDat, sanDaLat, sanCo, duongMon, vung, matNuoc, songNuoc } from './chatlieu.js';
import { hop, mai } from './nha.js';
import { cay, bui, hangCay, luyTre, tan } from './cay.js'; import { chuHan } from './do.js'; import { nguoiXa } from './do5.js';
import { d, dd, cv, v, vd, khoi, goc4, tranGo, mangnhen, CU, MOI, DEM, NGAY, ho, gonHo } from './dung.js';
import { bienMay, luongSang } from './dienanh.js';
import './do2.js'; import './do3.js'; import './do4.js'; import './do6.js'; import './vohiep.js';

const dem = (den) => den.map((a) => ({ khi: ['dem'], ...a })), DA = '#9a948a', SON = '#a5322a';
// khom hoa dao: than cong, tan hoa hong
const daoHoa = (g, o = {}) => { const h = o.cao || 420, r = rng(o.seed || 3);
  net(g, [[0, 0], [-14, -h * 0.4], [6, -h * 0.68]], 30, INK); net(g, [[0, 0], [-14, -h * 0.4], [6, -h * 0.68]], 22, '#6a4a38');
  for (const [a, L] of [[-0.9, 0.5], [0.8, 0.46], [-0.3, 0.6], [0.35, 0.56]]) { const x = 6 + Math.sin(a) * h * L * 0.6, y = -h * 0.68 - Math.cos(a) * h * L * 0.5; net(g, [[6, -h * 0.68], [x * 0.7, (y - h * 0.68) / 2 + -h * 0.2], [x, y]], 11, INK); net(g, [[6, -h * 0.68], [x * 0.7, (y - h * 0.68) / 2 + -h * 0.2], [x, y]], 7, '#7a5a44'); }
  for (const [x, y, a, b, c] of [[-h * 0.3, -h * 0.82, h * 0.3, h * 0.17, '#eda8bc'], [h * 0.3, -h * 0.9, h * 0.28, h * 0.16, '#f3bccb'], [0, -h * 1.04, h * 0.33, h * 0.18, '#f6c8d4'], [-h * 0.48, -h * 0.66, h * 0.2, h * 0.12, '#e89ab0'], [h * 0.5, -h * 0.7, h * 0.21, h * 0.12, '#f0b2c4']]) tan(g, x, y, a, b, c, (o.seed || 3) + x, 2.6);
  for (let i = 0; i < (o.n || 26); i++) { const x = (r() - 0.5) * h * 1.05, y = -h * (0.6 + r() * 0.55), q = 3 + r() * 3.4; g.fillStyle = r() < 0.4 ? '#fbe4ea' : '#f9d0dc'; g.fill(ell(x, y, q, q * 0.9)); }
  for (let i = 0; i < 9; i++) { const x = (r() - 0.5) * h * 0.9, y = -h * (0.55 + r() * 0.5); g.fillStyle = '#c9748a'; g.fill(ell(x, y, 2.2)); } };

// ================= DAO HOA GIUA BIEN =================
themCanh('daohoa', { nhan: 'Đảo hoa đào giữa biển', nhom: 'vohiep', ngoai: 1, gio: 'sang', hat: 163, xaSan: 3400, gan: 1100, troi: { nui: [70, 44, 0], lom: 1 },
  san: sanDat('#b8a882', { day: 0.4, co: 1 }),
  trenSan(q, { p, m }) { duongMon(q, p, [[-180, 2000, 120], [-40, 1300, 140], [-120, 700, 160], [20, 150, 190], [80, -300, 230]], '#c9b88a');
    const r = rng(11); for (let i = 0; i < 220; i++) { const [x, y, s] = p((r() - 0.5) * 3000, -150 + r() * 1700); q.globalAlpha = 0.8; q.fillStyle = ['#f3bccb', '#e9a8bc', '#f8d8e0'][i % 3]; q.save(); q.translate(x, y); q.rotate(r() * 3); q.fill(ell(0, 0, 7 * s, 4 * s)); q.restore(); } q.globalAlpha = 1;
    for (let i = 0; i < 60; i++) { const [x, y, s] = p((r() - 0.5) * 2600, r() * 1500); coBui(q, x, y, s, r, '#7a9a4c'); } },
  vat: (m) => [
    v(0, 3300, (g) => { g.fillStyle = M.gio === 'dem' ? '#1e3350' : M.gio === 'chieu' ? '#d99a74' : '#7fa8b8'; g.fillRect(-4200, -520, 8400, 540);
      g.fillStyle = M.gio === 'dem' ? '#2a4466' : M.gio === 'chieu' ? '#e8b084' : '#9ac0cc'; for (let i = 0; i < 40; i++) { const x = -4000 + i * 210; g.fill(ell(x + (i % 3) * 40, -60 - (i % 5) * 40, 90, 8)); } }, { ten: 'bien' }),
    ...[-1, 1].map((s) => v(s * 1500, 2700, (g) => { kh(g, curve([[-420, 0, 1], [-330, -140], [-150, -240], [0, -270, 1], [170, -230], [330, -130], [420, 0, 1]]), '#8f948a', (g) => { tuongDa(g, 840, 270, '#8f948a', { seed: s + 5 }); }, 4); for (let i = 0; i < 3; i++) { g.save(); g.translate((i - 1) * 180, -200); cay(g, 'thong', { cao: 230, seed: i + s }); g.restore(); } }, { ten: 'muixa' + s, bong: 260 })),
    v(0, 2500, (g) => { kh(g, R(-330, -230, 660, 230), '#c9b48a', (g) => vachLa(g, 660, 230, '#c9b48a', { seed: 4 }), 4); g.translate(0, -226); mai(g, 760, 150, { loai: 'tranh', dinh: 0.7, cong: 0.3 }); }, { ten: 'nhatranh', bong: 320 }),
    ...[[-900, 1900, 3], [880, 2050, 5], [-620, 1300, 7], [700, 1420, 9], [-260, 900, 11], [420, 760, 13]].map(([x, z, sd]) => v(x, z, (g) => daoHoa(g, { cao: 420 + (sd % 3) * 70, seed: sd }), { ten: 'dao' + sd, bong: 120, lay: 0.6 })),
    ...[[-1150, 760, 2.2], [1180, 900, 2], [-780, 420, 2.6]].map(([x, z, k]) => v(x, z, (g) => { g.save(); g.scale(k, k); daoHoa(g, { cao: 320, seed: x | 0, n: 16 }); g.restore(); }, { ten: 'daogan', bong: 150, lay: 0.8 })),
    // me tran da: cac cot da xep theo hang lech
    ...[[-430, 1650], [-120, 1560], [230, 1680], [560, 1540], [-300, 1150], [120, 1200], [470, 1120]].map(([x, z], i) => v(x, z, (g) => { kh(g, curve([[-46, 0, 1], [-54, -80], [-40, -160], [-16, -200, 1], [20, -196], [46, -120], [50, 0, 1]]), '#a39c8e', (g) => { const r = rng(i + 3); for (let k = 0; k < 20; k++) { const X = -50 + r() * 100, Y = -r() * 200; g.fillStyle = mix('#a39c8e', r() < 0.5 ? '#7a7366' : '#c4bdac', r() * 0.6); g.fill(ell(X, Y, 14 + r() * 16, 6 + r() * 8)); } }, 3.8); }, { ten: 'cotda' + i, bong: 90 })),
    d('biada', 980, 560, { s: 1.2, chu: '桃', chu2: '花', bong: 90 }), d('dahoc', -1300, 1050, { s: 1.4, seed: 7, bong: 120 }),
    cv('hac', -820, 1500, { bong: 50, khi: MOI }), cv('buom', 300, 620, { y: 170, bay: 1, khi: NGAY }), cv('chim', -300, 1800, { y: 950, bay: 1, khi: NGAY }),
    ...(m.cu ? [v(-260, 1300, (g) => bui(g, { w: 240, h: 140 })), v(540, 900, (g) => bui(g, { w: 220, h: 130, seed: 6 }))] : [])],
  den: dem([{ x: 0, y: 260, z: 2420, r: 620, loai: 'dau' }, { x: -200, y: 900, z: 1800, r: 1300, loai: 'trang', m: 0.7 }]),
  dienanh: { suong: 0.45, no: 0.136 },
  goc: { toan: { x: 0, y: 215, z: -560, f: 1080, hor: 620 }, trung: { x: -130, y: 190, z: 180, f: 1220, hor: 610 }, can: { x: 330, y: 165, z: 620, f: 1360, hor: 580 },
    thap: { x: 0, y: 66, z: 400, f: 1050, hor: 870 }, nha: { x: 0, y: 230, z: 1300, f: 1150, hor: 580 } },
  dung: { giua: [0, 300], duong: [-60, 760], nha: [0, 2200], trai: [-330, 420], phai: [330, 420] } });

// ================= THUNG LUNG KIN =================
themCanh('tuyettinhcoc', { nhan: 'Thung lũng kín', nhom: 'vohiep', ngoai: 1, gio: 'sang', hat: 165, xaSan: 3200, gan: 900, xaMu: 2600, troi: { nui: 0 },
  san: sanCo('#6f8f4a', { day: 0.5 }),
  trenSan(q, { p, m }) { const r = rng(13); for (let i = 0; i < 120; i++) { const [x, y, s] = p((r() - 0.5) * 2600, -150 + r() * 1800); coBui(q, x, y, s, r, '#5f8a3f'); }
    duongMon(q, p, [[-120, 1900, 110], [-20, 1200, 130], [-80, 600, 150], [40, 100, 180]], '#9a8a62'); },
  dongNuoc(g, t, m) { songNuoc(g, t, m, m.hor + 40, m.hor + 150, { mau: '#4f7a7a' }); },
  vat: (m) => [
    // hai vach nui dung hai ben, khep lai o xa
    ...[-1, 1].map((s) => v(s * 1150, 2200, (g) => { kh(g, curve([[-620, 0, 1], [-600, -560, 1], [-500, -880], [-520, -1130, 1], [-380, -1340], [-300, -1560, 1], [-130, -1700], [-40, -1850, 1], [90, -1660, 1], [230, -1620], [300, -1380, 1], [430, -1180], [470, -880, 1], [560, -520], [620, 0, 1]]), '#7f8a7a', (g) => { const r = rng(s + 7); for (let i = 0; i < 160; i++) { const x = -600 + r() * 1200, y = -r() * 1780; g.fillStyle = mix('#7f8a7a', r() < 0.5 ? '#5f6a5a' : '#9faa96', r() * 0.65); g.fill(ell(x, y, 40 + r() * 70, 14 + r() * 24, r())); }
      for (let i = 0; i < 9; i++) { const x = -500 + r() * 1000, y = -200 - r() * 1300; g.save(); g.translate(x, y); g.scale(0.7, 0.7); cay(g, 'thong', { cao: 300, seed: i + s }); g.restore(); } }, 5); }, { ten: 'vach' + s, bong: 0 })),
    v(0, 2700, (g) => { kh(g, curve([[-900, 0, 1], [-820, -420, 1], [-700, -700], [-620, -920, 1], [-430, -1060], [-300, -1220, 1], [-150, -1180], [-40, -1330, 1], [120, -1200], [300, -1150, 1], [430, -980], [620, -800, 1], [740, -520], [900, 0, 1]]), '#8f9a8a', (g) => { const r = rng(21); for (let i = 0; i < 120; i++) { const x = -860 + r() * 1720, y = -r() * 1260; g.fillStyle = mix('#8f9a8a', r() < 0.5 ? '#6f7a6a' : '#aab4a2', r() * 0.6); g.fill(ell(x, y, 46 + r() * 80, 16 + r() * 26, r())); } }, 5);
      kh(g, curve([[-74, 0, 1], [-66, -400], [-54, -820], [-40, -1120, 1], [44, -1120, 1], [60, -800], [72, -380], [80, 0, 1]]), M.gio === 'dem' ? '#1c2a40' : '#dfeaee', (g) => { g.fillStyle = M.gio === 'dem' ? '#24344e' : '#eef4f6'; g.fillRect(-80, -1130, 170, 1130); for (let i = 0; i < 44; i++) net(g, [[-60 + (i % 6) * 24, -1100 + i * 25], [-50 + (i % 6) * 24, -1050 + i * 25]], 4, '#ffffff', 0.45); }, 4);
      g.save(); g.globalAlpha = 0.55; g.fillStyle = '#ffffff'; for (let i = 0; i < 9; i++) g.fill(ell((i - 4) * 36, -20 - (i % 3) * 22, 54, 18)); g.restore();   // thac nuoc + bot
    }, { ten: 'vachxa', bong: 0 }),
    v(0, 1500, (g) => { const P = curve([[-700, 0], [-400, -40], [0, -52], [420, -38], [700, 0], [420, 44], [0, 56], [-420, 40]]); g.strokeStyle = INK; g.lineWidth = 11; g.stroke(P); g.fillStyle = M.gio === 'dem' ? '#24384e' : '#5f8a8a'; g.fill(P); g.save(); g.clip(P); g.globalAlpha = 0.45; g.fillStyle = '#cfe8ea'; for (let i = 0; i < 9; i++) g.fill(ell(-560 + i * 140, -20 + (i % 3) * 22, 70, 7)); g.restore(); }, { ten: 'dam', bong: 0, phang: 1 }),
    v(0, 1180, (g) => { kh(g, curve([[-300, 0, 1], [-260, -56], [0, -78, 1], [260, -56], [300, 0, 1], [240, 26], [0, 40, 1], [-240, 26]]), '#a8a196', (g) => { for (let i = 0; i < 7; i++) net(g, [[-250 + i * 84, -40], [-240 + i * 84, 24]], 3, '#8a8478', 0.7); }, 4); }, { ten: 'cauda', bong: 0 }),
    // hoa tinh: bui hoa do co gai
    ...[[-620, 820, 3], [640, 900, 5], [-380, 560, 7], [440, 520, 9], [-760, 1200, 11]].map(([x, z, sd]) => v(x, z, (g) => { const r = rng(sd); bui(g, { w: 200, h: 120, seed: sd });
      for (let i = 0; i < 9; i++) { const X = (r() - 0.5) * 190, Y = -30 - r() * 90; net(g, [[X, 0], [X + (r() - 0.5) * 20, Y]], 3, '#5f7a3a'); kh(g, ell(X, Y, 11, 10), '#c23a3a', (g) => { g.fillStyle = '#f0e0a0'; g.fill(ell(X, Y, 4)); for (let k = 0; k < 6; k++) net(g, [[X, Y], [X + Math.cos(k) * 11, Y + Math.sin(k) * 11]], 1.4, '#8a2420'); }, 2.2); }
      for (let i = 0; i < 6; i++) { const X = (r() - 0.5) * 170; net(g, [[X, -6], [X + 4, -40]], 2.4, '#4f6a34'); } }, { ten: 'hoatinh' + sd, bong: 70, lay: 0.4 })),
    d('biada', 820, 700, { s: 1.1, chu: '絕', chu2: '情', bong: 86 }), d('dahoc', -900, 620, { s: 1.4, seed: 5, bong: 120 }), d('dahoc', 950, 1250, { s: 1.2, seed: 8, bong: 110 }),
    d('duongxi', -460, 420, { s: 1.1, bong: 60 }), d('duongxi', 380, 380, { s: 0.95, seed: 6, bong: 60 }),
    cv('buom', 200, 620, { y: 170, bay: 1, khi: NGAY }), cv('chim', -200, 1700, { y: 1000, bay: 1, khi: NGAY })],
  den: [{ x: 0, y: 1500, z: 2600, r: 1300, rong: 120, loai: 'cua', tia: [220, 200, 1500], khi: ['sang', 'trua'] }, { x: 0, y: 900, z: 1800, r: 1400, loai: 'trang', khi: ['dem'], m: 0.7 }],
  nenSang: { sang: '#cfd8c4', trua: '#d8dcc8', chieu: '#c8a890', dem: '#4e6a92' },
  dienanh: { suong: 0.725, bui: 0.816, no: 0.149 },
  goc: { toan: { x: 0, y: 220, z: -560, f: 1060, hor: 660 }, trung: { x: -140, y: 195, z: 160, f: 1200, hor: 650 }, can: { x: 330, y: 165, z: 620, f: 1340, hor: 620 },
    thap: { x: 0, y: 70, z: 380, f: 1050, hor: 880 }, dam: { x: 0, y: 240, z: 700, f: 1120, hor: 560 } },
  dung: { giua: [0, 300], cau: [0, 1180], bo: [-200, 900], trai: [-360, 460], phai: [360, 460] } });

// ================= QUAN AI BIEN TAI =================
themCanh('quanai', { nhan: 'Quan ải biên tái', nhom: 'vohiep', ngoai: 1, gio: 'chieu', hat: 167, xaSan: 5000, gan: 1500, tiet: 'tuyet', troi: { nui: [140, 96, 56], nhon: 1, tuyetNui: 1 },
  san: sanDat('#9a927e', { day: 0.3, co: 0 }),
  trenSan(q, { p, m }) { duongMon(q, p, [[-60, 2400, 200], [0, 1500, 230], [-40, 700, 260], [20, -300, 300]], '#b0a68c');
    const r = rng(17); for (let i = 0; i < 60; i++) { const [x, y, s] = p((r() - 0.5) * 3400, r() * 2200); coBui(q, x, y, s, r, '#8a8a4c'); }
    if (M.tiet === 'tuyet') { q.globalAlpha = 0.5; q.fillStyle = '#eef2f6'; for (let i = 0; i < 160; i++) { const [x, y, s] = p((r() - 0.5) * 3400, -200 + r() * 2600); q.fill(ell(x, y, 40 * s, 12 * s)); } q.globalAlpha = 1; } },
  vat: (m) => [
    // tuong thanh chay ngang, cong vom o giua, thap canh hai ben
    v(0, 3000, (g) => { kh(g, R(-2800, -520, 5600, 520), '#8a8276', (g) => { tuongDa(g, 5600, 520, '#8a8276', { seed: 5 }); g.fillStyle = '#ffffff44'; for (let i = 0; i < 60; i++) g.fillRect(-2800 + i * 94, -520, 86, 13); }, 4.4);
      for (let i = 0; i < 28; i++) { const x = -2700 + i * 200; kh(g, R(x, -600, 120, 82, 2), '#8a8276', null, 3.4); }   // lo chau mai
      kh(g, R(-230, -430, 460, 430), '#2a1f1a', (g) => { kh(g, curve([[-230, 0, 1], [-230, -230], [-130, -400], [0, -430, 1], [130, -400], [230, -230], [230, 0, 1]]), M.gio === 'dem' ? '#1a1a26' : '#3a2f28', null, 0); }, 4);
      kh(g, curve([[-250, -10, 1], [-250, -240], [-140, -420], [0, -452, 1], [140, -420], [250, -240], [250, -10, 1], [214, -10, 1], [214, -236], [120, -384], [0, -414, 1], [-120, -384], [-214, -236], [-214, -10, 1]]), '#9a9286', null, 4);
      kh(g, R(-170, -560, 340, 96, 3), '#2f3a2c', (g) => { g.strokeStyle = '#d9a63a'; g.lineWidth = 4; g.strokeRect(-156, -548, 312, 70); chuHan(g, '雁門關', 0, -512, '#e9c66a', 62); }, 3.8);
      for (const s of [-1, 1]) { g.save(); g.translate(s * 900, -520); kh(g, R(-200, -330, 400, 330), '#8a8276', (g) => tuongDa(g, 400, 330, '#8a8276', { seed: s + 9 }), 4); for (let i = 0; i < 5; i++) kh(g, R(-180 + i * 76, -420, 50, 92, 2), '#8a8276', null, 3); g.translate(0, -326); mai(g, 460, 130, { loai: 'amduong', cong: 0.8, dinh: 0.8, mau: '#5f6064' }); g.restore(); }
      g.save(); g.translate(0, -600); mai(g, 5700, 70, { loai: 'amduong', dinh: 0.99, mau: '#5f6064' }); g.restore(); }, { ten: 'thanh', bong: 0 }),
    ...[-1, 1].map((s) => dd('cophuon', s * 420, 2600, { s: 1.5, chu: s < 0 ? '雁' : '關', mau: s < 0 ? SON : '#2f3a5a', le: s, bong: 60 })),
    ...[-1, 1].flatMap((s) => [d('dahoc', s * 1100, 1500, { s: 1.5, seed: s + 3, bong: 130 }), d('dahoc', s * 1500, 900, { s: 1.3, seed: s + 11, bong: 120 }),
      v(s * 1750, 2100, (g) => cay(g, 'thong', { cao: 620, seed: s + 5, on: 1 }), { ten: 'thong' + s, bong: 130, lay: 0.7 })]),
    d('biada', -800, 760, { s: 1.2, chu: '關', bong: 90 }), d('dongda', 760, 620, { s: 1.2, bong: 80 }),
    v(0, 2300, (g) => { for (let i = 0; i < 5; i++) kh(g, R(-300 - i * 16, -20 - i * 22, 600 + i * 32, 23, 1), sang('#a09884', i * 0.02), null, 3); }, { ten: 'bac' }),
    cv('ngua', -560, 1300, { bong: 90, khi: MOI, s: 1.05 }),
    ...[0, 1, 2, 3, 4].map((i) => cv('chim', -600 + i * 300, 2600 + i * 120, { y: 1300 + i * 60, bay: 1, le: i * 1.3, khi: NGAY, ten: 'nhan' + i })),
    ...(m.cu ? [v(-260, 1300, (g) => bui(g, { w: 220, h: 130 }))] : [])],
  den: dem([{ x: -900, y: 560, z: 2950, r: 700, loai: 'lua' }, { x: 900, y: 560, z: 2950, r: 700, loai: 'lua' }, { x: 0, y: 300, z: 2850, r: 620, loai: 'long' }]),
  dienanh: { suong: 0.7, no: 0.161, mau: 0.858 },
  goc: { toan: { x: 0, y: 225, z: -680, f: 1100, hor: 620 }, trung: { x: -180, y: 200, z: 200, f: 1230, hor: 610 }, can: { x: 420, y: 170, z: 760, f: 1360, hor: 590 },
    thap: { x: 0, y: 66, z: 520, f: 1050, hor: 880 }, cong: { x: 0, y: 240, z: 1700, f: 1150, hor: 560 } },
  dung: { giua: [0, 400], duong: [0, 1200], cong: [0, 2700], trai: [-420, 700], phai: [420, 700] } });
