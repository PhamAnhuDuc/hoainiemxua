// mat.js — khuon mat: 6 dang mat, 6 kieu mat, 5 mui, 5 may, 5 mieng, 6 rau, 6 tong da, dau nhan dien. 3 goc nhin: tr (chinh dien / 3-4), ng (nghieng han, quay ve +x), lg (quay lung).
// Goc toa do: tam mat (0,0); cam o y = 46; dinh so o y = -47.
import { INK, TAU, curve, ell, kh, gop, net, mix, toi, sang, clamp, lerp, rg, rng } from './but.js';

export const DA = ['#f6d6b4', '#f0c49c', '#e2ad80', '#d19a6c', '#b97e54', '#8f5a3c'];
export const layDa = (v) => (typeof v.da === 'number' ? DA[v.da] : v.da || DA[1]);
// a, b, c, d = nua be rong mat o y = -14, 8, 28, 42; e = y cua cam; hop = ma hop; nong = hai cam
// a, b, c, d = nua be rong o y = -14, 8, 28, 42; e = y cam; f = nua be rong o y = -38; tr = y dinh so
// hop = ma hop (co net lom); nong = hai cam; ham = ham duoi doi ra (dung khi ve nghieng); go = go ma cao
export const DANGMAT = {
  tron: { a: 46, b: 45, c: 37, d: 18, e: 46 }, xoan: { a: 45, b: 43, c: 33, d: 18, e: 50 }, vuong: { a: 46, b: 46, c: 43, d: 30, e: 46 },
  dai: { a: 42, b: 40, c: 35, d: 24, e: 56, f: 32, tr: -49 }, gay: { a: 45, b: 41, c: 29, d: 19, e: 51, hop: 1 }, bau: { a: 47, b: 50, c: 46, d: 28, e: 48, nong: 1 },
  // --- them: 8 dang nua, cho khoi mot motip
  nhon: { a: 47, b: 44, c: 29, d: 11, e: 53, f: 33, go: 1 },            // cam nhon chu V, go ma cao
  banh: { a: 45, b: 48, c: 48, d: 35, e: 45, f: 32, ham: 3 },           // ham bannh vuong, mat ngan
  hop: { a: 47, b: 39, c: 28, d: 19, e: 52, f: 35, hop: 1, go: 1 },     // ma hop, go ma nho cao
  phinh: { a: 45, b: 52, c: 49, d: 29, e: 47, f: 31, nong: 1 },         // ma phinh, bau binh
  dien: { a: 44, b: 46, c: 45, d: 33, e: 49, f: 35 },                   // mat chu dien, deu tu tren xuong
  tamgiac: { a: 49, b: 44, c: 32, d: 15, e: 47, f: 39, tr: -45 },       // tran rong, cam nho
  moc: { a: 42, b: 44, c: 46, d: 34, e: 51, f: 30, ham: 5 },            // ham duoi doi ra
  det: { a: 48, b: 49, c: 42, d: 27, e: 42, f: 36, tr: -44, nong: 1 },  // mat ngan va rong
  // --- net co: go ma cao, tran vat, ham ban, mat dai gay (kieu tuong co, phu dieu Dong Son)
  gocao: { a: 49, b: 41, c: 31, d: 20, e: 50, f: 33, go: 2, hop: 1 },   // go ma nho cao ro
  tranvat: { a: 44, b: 45, c: 40, d: 27, e: 48, f: 29, tr: -43 },       // tran vat ve sau
  hamban: { a: 43, b: 47, c: 49, d: 37, e: 47, f: 31, ham: 4, go: 1 },  // ham duoi ban rong
  dailoi: { a: 41, b: 38, c: 32, d: 21, e: 58, f: 31, tr: -50, hop: 1 },// mat dai gay
  tronco: { a: 46, b: 48, c: 44, d: 26, e: 45, f: 30, tr: -43, nong: 1 },// mat tron, tran hep
  vuongco: { a: 45, b: 47, c: 46, d: 36, e: 46, f: 37, tr: -43, ham: 2 },// vuong chu dien, tran thap
  // --- 6 dang mat ham day, KHONG vat chu V (them o tap 7). Be rong cam = 0,42*d; do sa cam = e-42.
  // Co so: cam nhon la mac dinh cua loi ve hoat hinh va doc ra "gian, sac, nguy hiem"; ham tron doc ra
  // "hien", ham vuong doc ra "cung cap"; dang tron can mot day bang hoac mot goc ham de khoi yeu ot.
  // Nguon: hyphemotion.com/shape-language-in-character-design, nickgowman.com/how-to-draw-cartoon-faces,
  // mdpi.com/2071-1050/14/20/13468 (do dac mat hoat hinh). Tri so cu the la dung.
  bauhien:   { a: 46, b: 50, c: 48, d: 39, e: 45, f: 33, tr: -44, nong: 1 }, // tron hien, cam rong day bang
  vuongmem:  { a: 46, b: 49, c: 50, d: 43, e: 45, f: 36, tr: -45, ham: 2 },  // ham vuong goc bo, cung ma khong hoc
  phinhruou: { a: 44, b: 54, c: 53, d: 41, e: 46, f: 31, tr: -43, nong: 1 }, // ma phinh, hai cam, mat thap rong
  giaban:    { a: 45, b: 46, c: 44, d: 37, e: 46, f: 33, tr: -44, hop: 1 },  // lao: ma hoi hop ma ham van ban
  trebau:    { a: 46, b: 49, c: 47, d: 38, e: 43, f: 32, tr: -46, nong: 1 }, // tre con: mat ngan, cam rong
  thonmem:   { a: 44, b: 45, c: 40, d: 33, e: 46, f: 31, tr: -45 },          // thon ma cam van tron, thay cho 'gay'
};
export const dm = (v) => DANGMAT[v && v.mat] || DANGMAT.tron;
export const km = (v) => KIEUMAT[v && v.kmat] || KIEUMAT.to;

export const KIEUMAT = {   // w,h ti le; ng = goc xech (rad, + la duoi mat len); mi = net mi tren; td = co trong den
  to: { w: 1, h: 1, ng: 0, mi: 1, td: 1 }, hat: { w: 1.14, h: 0.74, ng: 0.1, mi: 1, td: 0.92 }, motmi: { w: 1.04, h: 0.56, ng: 0.04, mi: 0, td: 0.86 },
  xech: { w: 1.12, h: 0.7, ng: 0.3, mi: 1, td: 0.9 }, cup: { w: 1.04, h: 0.8, ng: -0.26, mi: 1, td: 0.95 }, ti: { w: 0.72, h: 0.62, ng: 0, mi: 0, td: 0.84 },
  // --- them 5 kieu
  sup: { w: 1.08, h: 0.62, ng: -0.1, mi: 1, td: 0.88, sup: 1 },   // mi tren sup xuong, met moi
  loi: { w: 1, h: 1.12, ng: 0, mi: 1, td: 1.06, loi: 1 },         // mat loi, tron to
  dai: { w: 1.32, h: 0.52, ng: 0.08, mi: 1, td: 0.84 },           // mat dai va hep
  sau: { w: 0.9, h: 0.74, ng: 0.05, mi: 1, td: 0.9, sau: 1 },     // mat sau trong hoc, may nang
  trontho: { w: 0.88, h: 1.02, ng: 0, mi: 0, td: 1.02 },          // tron ngo, hay dung cho tre
};

export function duongMat(v, X = 0) { const q = dm(v), f = q.f ?? 34, tr = q.tr ?? -47, ca = Math.max(4, q.d * 0.42);
  return curve([[-q.a, -14], [-q.b, 8], [-q.c, 28], [-q.d, 42], [-ca + X * 0.35, q.e], [ca + X * 0.35, q.e], [q.d, 42], [q.c, 28], [q.b, 8], [q.a, -14], [f, -38], [0, tr], [-f, -38]]); }
// net ma hop / go ma cao: ve them trong matTruoc
export function netMa(g, v, X, da) { const q = dm(v); if (!q.hop && !q.go) return; const c = toi(da, 0.86);
  for (const s of [-1, 1]) { const x = s * (q.b - 5) + X * 0.5;
    if (q.go) net(g, [[x, 2], [x + s * 2, 9]], 2.4, c, 0.42);
    if (q.hop) net(g, [[x - s * 1, 13], [x - s * 5, 24], [x - s * 2, 32]], 2.2, c, 0.4); } }
const MUI_NG = { nhon: 7, tron: 5, be: 4, khoam: 9, nho: 3, tet: 2, cao: 10, hech: 6 };
function duongNghieng(v) {
  const q = dm(v), n = MUI_NG[v.mui] ?? 5, e = q.e, mom = v.mieng === 'mom' ? 4 : 0;
  return curve([[-24, -38], [4, -47], [27, -40], [40, -22], [42, -6], [41, 3], [43 + n * 0.7, 11], [42 + n, 16.5], [42, 22], [43.5 - mom, 27], [40.5 - mom, 31], [40 - mom * 0.5, 38], [33 + (v.mat === 'vuong' ? 4 : 0), e], [18, e + 1], [-6, 38], [-20, 22], [-26, 0]]);
}

// ---------- mat (con nguoi) ----------
function mot(g, v, m, s, ex, ey, thu, nghieng = 0) {
  const K = km(v), chop = m.chop ?? 1, mo = clamp(m.mo * chop, 0, 1.3), [nx, ny] = m.nhin, gia = v.gia > 0.6, gian = Math.max(0, m.may * -1);
  g.save(); g.translate(ex, ey); g.rotate(-s * K.ng); g.scale(thu * K.w, 1); g.lineWidth = 1;
  if (mo < 0.15) {
    const cuoi = m.nheo > 0.3 && m.cong > 0.4; net(g, cuoi ? [[-10, 3], [0, -3.5], [10, 3]] : [[-10, 0], [0, 4], [10, 0]], 3.6);
    if (v.nu) { net(g, [[s * 9, 1], [s * 13, cuoi ? 0 : 4]], 2.4); }
    if (m.le > 0.5) net(g, [[-6, 6], [0, 8], [6, 6]], 2, '#bfe6ff', 0.8);
  } else {
    const h = 11.5 * mo * K.h, d = 9.5 * (0.55 + 0.45 * K.h) * (1 - m.nheo * 0.5), g2 = gian * 3.5 * s, tr = [[-11, 1], [-6, -h * 0.85 + (s < 0 ? 0 : g2 * 0.6)], [2, -h + gian * 1.4], [9, -h * 0.62 + (s < 0 ? -g2 * 0.6 : 0)], [11.5, 1]];
    const E = curve([[-10.5, 1], tr[1], tr[2], tr[3], [11, 1], [6, d], [-5, d]]);
    g.fillStyle = m.tai > 0.5 ? '#f4eee2' : '#fffaf0'; g.fill(E); g.save(); g.clip(E);
    const soc = m.nhuong > 1 ? 0.8 : 1, ix = nx * 4.4 + nghieng * 2.6, iy = ny * 3.4 - 0.5, r = K.td * soc, G = g.createLinearGradient(0, iy - 10, 0, iy + 10);
    G.addColorStop(0, '#20120f'); G.addColorStop(0.55, v.mauMat || '#4a2a1c'); G.addColorStop(1, mix(v.mauMat || '#4a2a1c', '#e0944e', 0.55));
    g.fillStyle = G; g.beginPath(); g.ellipse(ix, iy, 7.6 * r, 10 * r, 0, 0, TAU); g.fill();
    g.fillStyle = '#150b0a'; g.beginPath(); g.ellipse(ix, iy, 3.7 * r, 5.2 * r, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgba(43,20,30,.28)'; g.fillRect(-14, -h - 2, 28, 6.5);
    g.fillStyle = '#fff'; g.beginPath(); g.ellipse(ix + 2.8, iy - 4.2, 2.6, 3.1, 0.3, 0, TAU); g.fill(); g.beginPath(); g.arc(ix - 2.7, iy + 4.4, 1.4, 0, TAU); g.fill();
    if (gia) { g.fillStyle = 'rgba(214,224,232,.22)'; g.beginPath(); g.ellipse(ix, iy, 7, 9, 0, 0, TAU); g.fill(); }
    if (m.le) { g.fillStyle = 'rgba(190,232,255,.85)'; g.beginPath(); g.ellipse(0, d, 10, 1 + 3.2 * m.le, 0, 0, TAU); g.fill(); }
    g.restore();
    net(g, tr, 3.7); if (v.nu) net(g, [[s * 10.5, -h * 0.15], [s * 14.5, -h * 0.42]], 2.6);
    net(g, [[-6, d + 0.5], [5, d + 0.5]], 1.4, INK, 0.45 + m.nheo * 0.3);
    if (m.nheo > 0.35) net(g, [[-8, d + 5], [0, d + 6.5], [8, d + 5]], 1.4, INK, 0.35 * m.nheo);
    if (gia) net(g, [[-9, -h - 2], [2, -h - 3.2], [12, -h + 3]], 2, INK, 0.6); else if (K.mi) net(g, [[-6, -h - 4], [2, -h - 5.2], [9, -h - 2.6]], 1.4, INK, 0.4);
    if (K.sup) { net(g, [[-11, -h * 0.5], [-2, -h - 1.4], [10, -h * 0.34]], 3, INK, 0.72); net(g, [[-9, -h * 0.2], [0, -h * 0.5], [9, -h * 0.1]], 1.6, INK, 0.3); }
    if (K.sau) { g.save(); g.globalAlpha *= 0.3; g.fillStyle = '#5a3a34'; g.beginPath(); g.ellipse(0, -h - 1, 14, 6.5, 0, 0, TAU); g.fill(); g.restore(); net(g, [[-12, -h - 5], [0, -h - 7], [12, -h - 3]], 2.2, INK, 0.4); }
    if (K.loi) net(g, [[-12, d - 1], [0, d + 3.4], [12, d - 1.4]], 2.2, INK, 0.3);
    if (m.met || m.tai > 0.3 || gia) net(g, [[-8, d + 4], [0, d + 6], [8, d + 3.6]], 1.6, '#6b3a4a', 0.35);
  }
  g.restore();
  // nuoc mat: vet uot + 2 giot lech pha
  if (m.khoc > 0) for (const p of [0, 0.5]) { const q = ((m.tLe * 0.62 + p + (s > 0 ? 0.23 : 0)) % 1), a = m.khoc * Math.min(1, 6 * (1 - q)), y1 = ey + 12, ly = y1 + q * 30, lx = ex + s * (4 + q * 5); if (p && m.khoc < 0.8) continue; g.save(); g.globalAlpha *= 0.55 * m.khoc; net(g, [[ex + s * 3, y1], [lx, ly]], 3.4, '#d8f1ff'); g.restore(); g.save(); g.globalAlpha *= a; kh(g, curve([[lx, ly - 6, 1], [lx + 4, ly + 1], [lx, ly + 5.5], [lx - 4, ly + 1]]), '#d3efff', (g) => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(lx - 1.2, ly + 0.6, 0.9, 1.7, 0, 0, TAU); g.fill(); }, 1.3, '#4d7a94'); g.restore(); }
}
// ---------- may: thang | laLieu | ram | ngan | xech
function longMay(g, v, m, s, ex, thu) {
  const b = m.may, k = v.kmay || (v.nu ? 'laLieu' : 'ram'), by = -17 - m.nhuong * 5 + (1 - Math.min(1, m.mo)) * 2 + m.nheo * 1.5, col = v.mayC || (v.gia > 0.6 ? '#8f857f' : INK);
  const lw = { thang: 4, laLieu: 3.2, ram: 5.4, ngan: 5, xech: 4.2, kiem: 5, caocong: 2.6, cum: 6.2, thua: 2.2 }[k] ?? 4;
  const cg = { thang: 1, laLieu: 3.4, ram: 2.4, ngan: 1.8, xech: 1.6, kiem: 0.4, caocong: 5, cum: 1.6, thua: 2.6 }[k] ?? 2;
  const len = k === 'ngan' ? 0.62 : k === 'cum' ? 0.88 : k === 'caocong' ? 1.06 : 1, x2 = k === 'xech' ? -4 : k === 'kiem' ? -7 : 0;
  const nang = k === 'caocong' ? -5 : k === 'cum' ? 4 : 0, gan = k === 'cum' ? -3 : 0;
  const vao = Math.max(0, -b) * 3; net(g, [[ex - s * (9 * len - (1 - len) * 2) - s * vao + s * gan, by + nang - b * 5.5], [ex + s * gan * 0.4, by + nang - cg - b * 0.5], [ex + s * 11 * thu * len, by + nang + b * 4 + x2]], lw, col);
  if (k === 'thua') { g.save(); g.globalAlpha *= 0.5; net(g, [[ex - s * 6, by - 2 - b * 4], [ex + s * 7 * thu, by + 1 + b * 3]], 1.6, col); g.restore(); }
  if (v.gia > 0.6 && k === 'ram') net(g, [[ex + s * 9, by + b * 4], [ex + s * 14, by + b * 4 + 6]], 2.4, col);
}
// ---------- mieng tham so: cong, ha, rong, rang, mep
function mieng(g, v, m, mx, my) {
  const k = v.kmieng || 'vua', w0 = { vua: 8, nho: 6, day: 8, rong: 10.5, mom: 7, mong: 8.5, chumchim: 5, lech: 8.5 }[k] ?? 8, w = w0 * m.rong * (m.noiR ?? 1), h = m.ha * 9 + (m.noiH || 0) * 8, c = m.cong, ep = m.mep * 2.4, son = v.moi || '#b5564a';
  if (h < 0.9 && m.rang > 0.3) { if (v.rangden) { g.save(); g.lineJoin = 'round'; g.strokeStyle = son; g.lineWidth = 6.5; g.stroke(curve([[mx - w, my - c * 2], [mx, my - 3.4 - m.rang * 1.2 - c], [mx + w, my - c * 2], [mx + w * 0.9, my + 3], [mx, my + 4.6 - c], [mx - w * 0.9, my + 3]])); g.restore(); } kh(g, curve([[mx - w, my - c * 2], [mx, my - 3.4 - m.rang * 1.2 - c], [mx + w, my - c * 2], [mx + w * 0.9, my + 3], [mx, my + 4.6 - c], [mx - w * 0.9, my + 3]]), v.rangden ? '#3d2a2e' : '#fff6ea', (g) => { const q = v.rangden ? '#8f7478' : INK; net(g, [[mx - w, my + 0.6], [mx + w, my + 0.6]], 1.5, q, 0.7); for (let i = -2; i <= 2; i++) net(g, [[mx + i * 3.6, my - 6], [mx + i * 3.6, my + 6]], 1.1, q, 0.55); }, 2.8); return; }
  if (h < 0.9) {
    const q = [-1, -0.5, 0, 0.5, 1].map((u) => [mx + u * w, my + (c >= 0 ? c * (3.6 - 5 * u * u) : -c * 4.4 * u * u) + ep * u]);
    if (v.nu || k === 'day') { g.save(); g.globalAlpha *= 0.55; net(g, [[mx - w * 0.5, my + 3 + Math.max(0, c) * 4], [mx, my + 4.4 + Math.max(0, c) * 4], [mx + w * 0.5, my + 3 + Math.max(0, c) * 4]], k === 'day' ? 5 : 3.4, son); g.restore(); }
    net(g, q, 3); if (k === 'mom') { for (const s of [-1, 1]) net(g, [[mx + s * (w - 1), my - 4], [mx + s * (w + 2), my + 1], [mx + s * (w + 1), my + 6]], 1.6, INK, 0.45); for (let i = -1; i < 2; i++) net(g, [[mx + i * 3.4, my - 3], [mx + i * 3, my - 0.6]], 1.2, INK, 0.35); } else net(g, [[mx - 3, my + 7.5 + Math.max(0, c) * 2], [mx + 3, my + 7.5 + Math.max(0, c) * 2]], 1.4, INK, 0.35);
    return;
  }
  const P = curve([[mx - w, my - c * 2.6 + ep * -0.5, 1], [mx - w * 0.45, my - h * 0.32 + c * 0.6], [mx, my - h * 0.3 + c * 0.8], [mx + w * 0.45, my - h * 0.32 + c * 0.6], [mx + w, my - c * 2.6 + ep * 0.5, 1], [mx + w * 0.74, my + h * 0.62 + c], [mx, my + h + c * 1.4], [mx - w * 0.74, my + h * 0.62 + c]]);
  kh(g, P, '#5a1f22', (g) => { g.fillStyle = '#d9716a'; g.beginPath(); g.ellipse(mx, my + h * 1.12, w * 0.75, h * 0.55, 0, 0, TAU); g.fill(); g.fillStyle = v.rangden ? '#2a1a1c' : '#fff6ea'; g.beginPath(); g.ellipse(mx, my - h * 0.42, w * 0.86, Math.min(4.4, h * 0.42), 0, 0, TAU); g.fill(); }, v.nu ? 3.2 : 2.8, v.nu && v.sonmoi ? mix(son, INK, 0.45) : INK);
}
// ---------- mui: tron (mac dinh mau) | nhon | be | khoam | nho
function mui(g, v, X, y) {
  const c = toi(layDa(v), 0.72), s = y >= 0 ? 1 : -1, x = X * 1.4;
  ({ tron: () => net(g, [[x + 1, 12], [x + s * 4.5, 17.5], [x - 1, 19]], 2.5, c), nhon: () => { net(g, [[x - s * 1, 6], [x + s * 2, 12], [x + s * 5, 18, 1], [x - s * 1, 19.5]], 2.3, c); },
    be: () => { net(g, [[x - 6, 17], [x - 3, 20], [x, 18.6], [x + 3, 20], [x + 6, 17]], 2.5, c); net(g, [[x - 2, 11], [x + 2, 11]], 2, sang(layDa(v), 0.6), 0.7); },
    khoam: () => { net(g, [[x - s * 1.5, 3], [x + s * 2.6, 9], [x + s * 5, 17], [x + s * 2, 20.5], [x - s * 2, 18.5]], 2.6, c); }, nho: () => net(g, [[x - 1.6, 16.6], [x + 1.6, 17.4]], 2.8, c),
    tet: () => { net(g, [[x - 8, 18.5], [x - 4, 21], [x, 19.6], [x + 4, 21], [x + 8, 18.5]], 2.8, c); net(g, [[x - 4.6, 20.4], [x - 3, 20.6]], 2.4, toi(c, 0.5), 0.7); net(g, [[x + 3, 20.6], [x + 4.6, 20.4]], 2.4, toi(c, 0.5), 0.7); },
    cao: () => { net(g, [[x - s * 0.5, 2], [x + s * 1.5, 10], [x + s * 3, 18, 1], [x + s * 0.5, 20.4], [x - s * 2.4, 19.4]], 2.4, c); net(g, [[x + s * 1.2, 5], [x + s * 2.2, 13]], 1.6, sang(layDa(v), 0.55), 0.6); },
    hech: () => { net(g, [[x - s * 1, 10], [x + s * 3.4, 15.5], [x + s * 2, 19.6], [x - s * 3, 18.2]], 2.5, c); net(g, [[x - s * 2.6, 19.4], [x + s * 1.6, 20]], 1.8, toi(c, 0.5), 0.6); } }[v.mui || 'tron'])();
}
// ---------- rau: ria | bachom | dai | quainon | de | vuongria
function rau(g, v, X, my, m) {
  if (!v.rau) return; const c = v.rauC || (v.gia > 0.6 ? '#d9d3cb' : v.tocC || '#2a2022'), mx = X * 1.2, h = (m.ha * 9 + (m.noiH || 0) * 8) * 0.8, L = m.lac || 0;
  const chum = (x0, x1, y0, dai, nh) => kh(g, curve([[mx + x0, y0, 1], [mx + (x0 + x1) / 2, y0 + 2.5], [mx + x1, y0, 1], [mx + lerp(x1, nh, 0.45) + L * 0.4, y0 + dai * 0.55], [mx + nh + L, y0 + dai, 1], [mx + lerp(x0, nh, 0.45) + L * 0.4, y0 + dai * 0.55]]), c, (g) => { for (let i = 1; i < 5; i++) net(g, [[mx + lerp(x0, x1, i / 5), y0], [mx + lerp(lerp(x0, x1, i / 5), nh, 0.5) + L * 0.4, y0 + dai * 0.55], [mx + nh + L, y0 + dai]], 1.2, v.gia > 0.6 ? '#8d8580' : '#6b5a5e', 0.6); }, 2.8);
  const ria = (dai, y2) => { for (const s of [-1, 1]) net(g, [[mx + s * 2, my - 5], [mx + s * 8, my - 4.4], [mx + s * dai, my + y2]], 3.4, c); };
  const cam = (dm(v)).e;
  ({ ria: () => ria(12, -1), vuongria: () => { ria(16, -9); }, de: () => chum(-6, 6, cam - 7 + h * 0.5, 20, 0), bachom: () => { ria(15, 9); chum(-7, 7, cam - 8 + h * 0.5, 30, 0); for (const s of [-1, 1]) net(g, [[mx + s * 14, my + 6], [mx + s * 16 + L * 0.5, my + 18]], 2.6, c); },
    dai: () => { chum(-20, 20, cam - 13 + h * 0.5, 54, 0); ria(17, 12); },
    bachom: () => { ria(14, 9); chum(-6, 6, cam - 7 + h * 0.5, 28, 0); for (const s of [-1, 1]) net(g, [[mx + s * 13, my + 6], [mx + s * 15 + L * 0.5, my + 18]], 2.6, c); },
    bachomdai: () => { ria(16, 10); for (const s of [-1, 1]) chum(s * 5, s * 15, my + 8, 40, s * 9); chum(-6, 6, cam - 6 + h * 0.5, 58, 0); },
    camchi: () => chum(-4, 4, cam - 6 + h * 0.5, 16, 0),
    thua: () => {                                                            // rau lo tho may soi: nguoi be tha
      for (const s2 of [-1, 1]) for (const [a, b2, d2, e2] of [[6, -4, 7, 6], [12, -3, 14, 4]])
        net(g, [[mx + s2 * a, my + b2], [mx + s2 * d2 + L * 0.3, my + e2]], 2.6, c, 0.88);  // dung hai soi moi ben: "so so lac lac"
      for (const [x, d2] of [[-5, 14], [2, 19], [8, 12]])
        net(g, [[mx + x, cam - 10 + h * 0.5], [mx + x * 1.6 + L * 0.4, cam - 10 + h * 0.5 + d2]], 2.3, c, 0.85);
    },

    quaiham: () => { const q = dm(v); kh(g, curve([[-q.b - 2, -2, 1], [-q.c - 3, 26], [-q.d - 4, 44], [mx * 0.4, q.e + 6], [q.d + 4, 44], [q.c + 3, 26], [q.b + 2, -2, 1], [q.c - 6, 22], [mx + 14, my - 6], [mx, my - 8], [mx - 14, my - 6], [-q.c + 6, 22]]), c, (g) => { for (let i = -4; i < 5; i++) net(g, [[i * 9, 18], [i * 10, 34]], 1.4, mix(c, '#fff', 0.3), 0.4); }, 3); ria(14, -2); },
    quainon: () => { const q = dm(v); kh(g, curve([[-q.b - 1, 4, 1], [-q.c - 2, 28], [-q.d - 3, 45], [mx * 0.4, q.e + 7], [q.d + 3, 45], [q.c + 2, 28], [q.b + 1, 4, 1], [q.c - 8, 24], [mx + 12, my - 7], [mx, my - 9], [mx - 12, my - 7], [-q.c + 8, 24]]), c, (g) => { for (let i = -7; i <= 7; i++) net(g, [[i * 6, 24], [i * 6.4, 54]], 1.2, '#7a6a6c', 0.5); g.globalCompositeOperation = 'source-over'; g.fillStyle = layDa(v); g.beginPath(); g.ellipse(mx, my + 1 + h * 0.4, 9.5, 5.5 + h * 0.5, 0, 0, TAU); g.fill(); }, 3); } }[v.rau] || (() => {}))();
}
// ---------- dau nhan dien suot doi: { k: notruoi|seo|tannhang|bot, x, y } toa do tren mat
function dauVet(g, v, X, gn) {
  for (const d0 of v.dau || []) { const d = typeof d0 === 'string' ? { k: d0 } : d0; const x = (d.x ?? 14) + X * 1.1, y = d.y ?? 20; if (gn === 'ng' && x < -6) continue;
    if (d.k === 'nhem') { g.save(); g.globalAlpha *= 0.34; g.fillStyle = '#1c1a1e'; for (const [a, b, w, h, r] of [[-26, 22, 13, 6, -0.5], [28, 12, 9, 5, 0.4], [-14, -24, 15, 5, 0.1], [10, 36, 11, 4, 0]]) g.fill(ell(a + X, b, w, h, r)); g.restore(); } else if (d.k === 'notruoi') { g.fillStyle = '#3a1d18'; g.fill(ell(x, y, 2.1)); } else if (d.k === 'seo') { net(g, [[x - 5, y - 8], [x, y], [x + 3, y + 8]], 2.6, '#b0594c', 0.85); for (const q of [-4, 1, 5]) net(g, [[x - 4 + q * 0.4, y + q + 1], [x + 3.4 + q * 0.4, y + q - 1.6]], 1.3, '#b0594c', 0.7); }
    else if (d.k === 'seochem') { g.save(); g.lineCap = 'round'; net(g, [[x - 16, y - 16], [x + 10, y + 16]], 3.4, mix(layDa(v), '#8a3a2a', 0.65)); net(g, [[x - 13, y - 12], [x - 9, y - 8]], 1.6, mix(layDa(v), '#8a3a2a', 0.45)); net(g, [[x + 2, y + 6], [x + 6, y + 10]], 1.6, mix(layDa(v), '#8a3a2a', 0.45)); g.restore(); }
    else if (d.k === 'muiruou') { const xm = X * 1.4; g.save(); g.globalAlpha *= 0.46; g.fillStyle = '#b25a4a';
      g.fill(ell(xm + 0.4, 16.4, 6.4, 5.4)); g.fillStyle = '#c9705c'; g.fill(ell(xm + 0.4, 14.6, 4.2, 3.2)); g.restore();
      g.save(); g.globalAlpha *= 0.4; g.fillStyle = '#8e4036';
      for (const [a, b] of [[-2.8, 14.2], [1.9, 17.6], [-0.5, 19.6], [3.4, 13.8], [-3.4, 18]]) g.fill(ell(xm + a, b, 1.05, 0.95)); g.restore();
      g.save(); g.globalAlpha *= 0.3; g.fillStyle = '#b25a4a'; for (const s2 of [-1, 1]) g.fill(ell(xm + s2 * 11, 13.5, 5, 3.2)); g.restore(); }
    else if (d.k === 'xamtran') { g.save(); g.globalAlpha *= 0.72; const c2 = '#2f4a5a'; for (let i = -1; i < 2; i++) net(g, [[X + i * 13 - 5, -28], [X + i * 13, -36], [X + i * 13 + 5, -28]], 2.6, c2); net(g, [[X - 20, -22], [X + 20, -22]], 2.4, c2); g.restore(); }
    else if (d.k === 'xamcam') { g.save(); g.globalAlpha *= 0.7; const c2 = '#2f4a5a'; for (let i = -1; i < 2; i++) net(g, [[X + i * 9, 36], [X + i * 9, 44]], 2.4, c2); g.restore(); }
    else if (d.k === 'tannhang') { const r = rng(5); g.fillStyle = mix(layDa(v), '#7a3a22', 0.55); for (const s of [-1, 1]) for (let i = 0; i < 7; i++) g.fill(ell(s * 24 + X + (r() - 0.5) * 20, 15 + r() * 9, 1.2)); } else if (d.k === 'bot') { g.save(); g.globalAlpha *= 0.4; g.fillStyle = '#8c2f3a'; g.fill(curve([[x - 8, y], [x - 3, y - 7], [x + 6, y - 4], [x + 8, y + 4], [x, y + 7]])); g.restore(); } }
}
const maHong = (g, cx, c, a) => { g.save(); g.globalAlpha *= clamp(a, 0, 1.6) / 1.6; const G = rg(g, cx, 18, 17, [0, c + 'ff'], [0.45, c + '99'], [1, c + '00']); g.fillStyle = G; g.fillRect(cx - 18, 0, 36, 36); g.restore(); };
const gach = (g, cx, a) => { for (let i = 0; i < 3; i++) net(g, [[cx - 5 + i * 5, 21], [cx - 8 + i * 5, 15]], 1.5, '#b8493c', 0.55 * clamp(a)); };

export function tai(g, v, X, y) { // hai tai (chinh dien)
  const da = layDa(v), D = v.taiDai || 0; for (const s of [-1, 1]) { if (s * y > 0.35 && Math.abs(y) > 0.7) continue; const q = dm(v), ex = s * (q.b + 2) - X * 0.55;
    if (D) kh(g, curve([[ex - 9, -2, 1], [ex - 10, 10], [ex - 6, 20 + D * 14, 1], [ex + 3, 22 + D * 15], [ex + 9, 12, 1], [ex + 8, -2, 1], [ex, -8, 1]]), da, (g) => { g.fillStyle = toi(da, 0.22); g.fill(ell(ex + s, 6, 4.5, 8)); }, 3.6);
    else kh(g, ell(ex, 6, 9, 12, s * 0.15), da, (g) => { g.fillStyle = toi(da, 0.22); g.fill(ell(ex + s, 8, 4.5, 7)); }, 3.6);
    hoaTai(g, v, ex, 19 + D * 13); }
}
export function hoaTai(g, v, x, y, L = 0) { const k = v.hoatai; if (!k) return; const c = k === 'bac' ? '#d5dade' : k === 'ngoc' ? '#5fae8c' : '#e7c25a'; if (k === 'vong' || k === 'bac') { g.strokeStyle = INK; g.lineWidth = 5; g.stroke(ell(x + L * 0.3, y + 5, 5.5, 6.5)); g.strokeStyle = c; g.lineWidth = 2.4; g.stroke(ell(x + L * 0.3, y + 5, 5.5, 6.5)); } else if (k === 'long') { net(g, [[x, y], [x + L * 0.6, y + 10]], 1.8, '#c99a3a'); kh(g, curve([[x + L * 0.6, y + 8, 1], [x + 3.6 + L, y + 16], [x + L, y + 20], [x - 3.6 + L, y + 16]]), '#5fae8c', null, 1.8); } else kh(g, ell(x, y + 1, 3.4, 3.8), c, null, 1.8); }

// ================= ve mat 3 goc =================
export function matTruoc(g, v, m) {
  const da0 = layDa(v), da = m.tai ? mix(da0, '#cfd0b4', m.tai * 0.5) : da0, y = m.xoay, X = y * 13, q = dm(v), ma = v.maC || mix(da0, '#d8483e', 0.5);
  if (!v.cheTai) tai(g, v, X, y);
  kh(g, duongMat(v, X), da, (g) => {
    g.fillStyle = toi(da, 0.17); g.beginPath(); const s = y >= 0 ? -1 : 1; g.moveTo(s * 60, -60); g.quadraticCurveTo(s * 27, 6, s * 14, 60); g.lineTo(s * 70, 60); g.fill();
    if (v.bongTran !== 0) { g.fillStyle = toi(da, 0.26); g.beginPath(); if (v.bongTran === 2) g.rect(-60, -52, 120, 42); else { g.moveTo(-60, 14); g.quadraticCurveTo(-34, -22, X * 0.5, -33); g.quadraticCurveTo(34, -22, 60, 14); g.lineTo(60, -60); g.lineTo(-60, -60); } g.fill(); }
    if (v.phan) { g.fillStyle = '#fbf3ea'; g.globalAlpha = 0.86; g.fill(curve([[-q.a, -30], [-q.b, 10], [-q.c, 30], [-q.d, 44], [X * 0.35, q.e], [q.d, 44], [q.c, 30], [q.b, 10], [q.a, -30], [0, -46]])); g.globalAlpha = 1; }
    netMa(g, v, X, da);
    for (const s of [-1, 1]) maHong(g, s * 27 + X * 1.05, ma, m.ma * (1 - m.tai * 0.8));
    g.fillStyle = '#fff'; g.globalAlpha *= 0.16; g.fill(ell(X + 8, 32, 15, 6)); g.globalAlpha /= 0.16;
    if (q.hop) for (const s of [-1, 1]) { g.fillStyle = toi(da, 0.3); g.globalAlpha *= 0.75; g.fill(curve([[s * 40 + X, 12], [s * 27 + X, 21], [s * 21 + X, 36], [s * 34, 40], [s * 46, 24]])); g.globalAlpha /= 0.75; }
    if (q.nong) net(g, [[-15 + X * 0.6, 42], [X * 0.6, 44.5], [15 + X * 0.6, 42]], 2, INK, 0.35);
  }, 4.6);
  for (const s of [-1, 1]) gach(g, s * 27 + X * 1.05, m.ma);
  if (v.gia > 0.1) { const k = Math.min(1, v.gia);
    for (const s of [-1, 1]) { net(g, [[s * 15 + X, 15], [s * 20 + X, 21], [s * 20 + X, 28]], 1.9, INK, 0.5 * k); net(g, [[s * 31 + X, 14], [s * 25 + X, 17], [s * 18 + X, 16]], 1.6, INK, 0.4 * k); if (v.gia > 0.6) { net(g, [[s * 37 + X, -1], [s * 43 + X * 0.8, -4]], 1.6, INK, 0.45); net(g, [[s * 37 + X, 3], [s * 43 + X * 0.8, 4]], 1.6, INK, 0.45); } }
    net(g, [[-14 + X, -23], [X, -25], [14 + X, -23]], 1.7, INK, 0.35 * k); if (v.gia > 0.9) net(g, [[-11 + X, -28], [X, -30], [11 + X, -28]], 1.6, INK, 0.3); }
  if (m.may < -0.6) for (const s of [-1, 1]) net(g, [[X * 1.2 + s * 3, -20], [X * 1.2 + s * 2.4, -13]], 2, INK, 0.6);
  for (const s of [-1, 1]) { const thu = 1 - Math.max(0, s * y) * 0.22, ex = s * 20 + X * 1.15; mot(g, v, m, s, ex, 3, thu); longMay(g, v, m, s, ex, thu); }
  mui(g, v, X, y); dauVet(g, v, X, 'tr');
  const my = 29 + (q.e - 46) * 0.45; mieng(g, v, m, X * 1.2, my); rau(g, v, X, my, m);
  if (m.mohoi > 0.2) moHoi(g, m, [[-34 + X * 0.6, -20], [36 + X * 0.6, -12], [30 + X, 26]]);
}
export function matNghieng(g, v, m, soDau = 1) {
  const da0 = layDa(v), da = m.tai ? mix(da0, '#cfd0b4', m.tai * 0.5) : da0, ma = v.maC || mix(da0, '#d8483e', 0.5), F = duongNghieng(v), my = 28 + ((dm(v)).e - 46) * 0.4;
  gop(g, soDau ? [F, ell(-7, -8, 45, 41)] : [F], da, (g) => {
    g.fillStyle = toi(da, 0.17); g.beginPath(); g.moveTo(-60, 60); g.quadraticCurveTo(-4, 40, 40, 52); g.lineTo(40, 70); g.lineTo(-60, 70); g.fill(); g.beginPath(); g.moveTo(-60, -50); g.quadraticCurveTo(-34, 0, -30, 60); g.lineTo(-70, 60); g.fill();
    if (v.phan) { g.fillStyle = '#fbf3ea'; g.globalAlpha = 0.86; g.fill(curve([[60, -40], [4, -40], [-2, 20], [8, 46], [60, 60]])); g.globalAlpha = 1; }
    maHong(g, 17, ma, m.ma * (1 - m.tai * 0.8));
  }, 3.6);
  gach(g, 17, m.ma);
  if (v.gia > 0.3) { net(g, [[27, 19], [23, 24], [24, 31]], 1.9, INK, 0.5); net(g, [[34, 15], [26, 17]], 1.6, INK, 0.4); net(g, [[11, 0], [6, -3]], 1.6, INK, 0.45); net(g, [[11, 4], [6, 5]], 1.6, INK, 0.45); net(g, [[24, -27], [37, -24]], 1.6, INK, 0.35); }
  g.save(); g.beginPath(); g.rect(-60, -60, 101, 130); g.clip(); mot(g, v, m, 1, 27, 3, 0.72, 1); g.restore();
  // lat s: duoi mat huong ve sau tai (-x)
  g.save(); g.translate(27, 0); g.scale(-1, 1); longMay(g, v, m, 1, 0, 0.9); g.restore();
  if (v.nu && m.mo * (m.chop ?? 1) > 0.15) net(g, [[34, -6], [39, -9]], 2.6);
  dauVet(g, v, 6, 'ng');
  g.save(); g.clip(F); mieng(g, v, { ...m, rong: m.rong * 0.95 }, 39, my); g.restore();
  net(g, [[41 + (MUI_NG[v.mui] ?? 5) * 0.4, 20.5], [38, 18.5]], 2, toi(da, 0.72));
  g.save(); g.beginPath(); g.rect(-10, -60, 90, 200); g.clip(); if (v.rau) rau(g, v, 25, my, m); g.restore();
  if (m.mohoi > 0.2) moHoi(g, m, [[14, -22], [6, 14]]);
}
export function taiNghieng(g, v, L = 0) { const da = layDa(v); kh(g, curve([[-14, -4], [-6, -9], [2, -4], [1, 6], [-5, 16], [-12, 12]]), da, (g) => { net(g, [[-9, 0], [-4, -3], [-2, 3], [-6, 9]], 2, INK, 0.55); }, 3.6); hoaTai(g, v, -7, 17, L); }
export function matSau(g, v) { // quay lung: chi thay gay va tai
  const da = layDa(v); tai(g, { ...v }, 0, 0); kh(g, duongMat({ ...v, mat: v.mat === 'vuong' ? 'vuong' : 'tron' }, 0), da, (g) => { const q = g.createLinearGradient(0, 2, 0, 46); q.addColorStop(0, toi(da, 0.3) + '00'); q.addColorStop(1, toi(da, 0.3)); g.fillStyle = q; g.fillRect(-60, 0, 120, 60); for (const s of [-1, 1]) net(g, [[s * 8, 30], [s * 10, 46]], 1.6, INK, 0.35); }, 4.6);
}
function moHoi(g, m, ds) { ds.forEach(([x, y], i) => { const k = (m.tLe * 0.33 + i * 0.37) % 1; g.save(); g.globalAlpha *= clamp(m.mohoi) * Math.min(1, 5 * (1 - k)); kh(g, curve([[x, y + k * 12 - 5, 1], [x + 3, y + k * 12 + 1], [x, y + k * 12 + 4], [x - 3, y + k * 12 + 1]]), '#e2f5ff', null, 1.3, '#4d7a94'); g.restore(); }); }
