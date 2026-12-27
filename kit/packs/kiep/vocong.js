// vocong.js — hieu ung vo cong (Kim Dung) va than thong (Tay Du Ky).
// Goi duoc o ba cho: trong canh (dong / sauSang), trong tu the (vatTruoc / vatTren / vatSau), trong the doi (giua).
// Moi ham nhan (g, o) voi o.t la thoi gian giay. Toa do theo khung nguoi: 0 = giua than, am = len tren.
import { TAU, INK, curve, ell, R, poly, kh, net, mix, toi, sang, lerp, clamp, rng, lg, rg } from './but.js';
import { themVat, vat } from './vat.js';
import { themThe } from './the.js';
import { themDoi } from './doi.js';

const sc = (g, f) => { g.save(); g.globalCompositeOperation = 'screen'; f(g); g.restore(); };
const mo = (g, px, f) => { g.save(); g.filter = `blur(${px}px)`; f(g); g.restore(); };

// ====================== A. KIM DUNG — NOI CONG, KIEM KHI ======================

// 1. kiem khi: luoi liem sang bay theo huong, co duoi mo
export function kiemKhi(g, o = {}) { const t = o.t || 0, n = o.n || 3, L = o.dai || 260, w = o.day || 46, a = o.goc ?? -0.35, c = o.mau || '#dff0ff', A = o.a ?? 0.9, v = o.toc ?? 1;
  sc(g, (g) => { for (let i = 0; i < n; i++) { const k = ((t * v + i / n) % 1), x = (o.x || 0) + Math.cos(a) * k * L * 2.2, y = (o.y || -90) + Math.sin(a) * k * L * 2.2, al = A * Math.sin(k * Math.PI) ** 0.7;
    g.save(); g.translate(x, y); g.rotate(a); g.globalAlpha = al; mo(g, 3, (g) => {
      g.fillStyle = lg(g, 0, -w, 0, w, [0, c + '00'], [0.5, c], [1, c + '00']);
      g.fill(curve([[-L * 0.5, -w * 0.1, 1], [-L * 0.1, -w * 0.5], [L * 0.42, -w * 0.12, 1], [L * 0.5, 0, 1], [L * 0.42, w * 0.12, 1], [-L * 0.1, w * 0.5], [-L * 0.5, w * 0.1, 1]]));
      g.globalAlpha = al * 0.9; g.fillStyle = '#ffffff'; g.fill(curve([[-L * 0.4, 0, 1], [0, -w * 0.14], [L * 0.44, 0, 1], [0, w * 0.14]])); }); g.restore(); } });
  // lop dac: de luoi khi doc duoc tren nen sang (hoang hon, tuyet, giay)
  for (let i = 0; i < n; i++) { const k = ((t * v + i / n) % 1), x = (o.x || 0) + Math.cos(a) * k * L * 2.2, y = (o.y || -90) + Math.sin(a) * k * L * 2.2, al = A * Math.sin(k * Math.PI) ** 0.7;
    g.save(); g.translate(x, y); g.rotate(a); g.globalAlpha = al * 0.95;
    const P = curve([[-L * 0.44, -w * 0.07, 1], [-L * 0.08, -w * 0.4], [L * 0.4, -w * 0.09, 1], [L * 0.48, 0, 1], [L * 0.4, w * 0.09, 1], [-L * 0.08, w * 0.4], [-L * 0.44, w * 0.07, 1]]);
    g.fillStyle = o.loi || '#7fc4f0'; g.fill(P); g.strokeStyle = o.vien || '#2f7ec4'; g.lineWidth = 3; g.stroke(P);
    g.fillStyle = '#ffffff'; g.fill(curve([[-L * 0.36, 0, 1], [0, -w * 0.15], [L * 0.42, 0, 1], [0, w * 0.15]])); g.restore(); } }

// 2. kiem quang: vet sang bam theo luoi kiem khi vung (dat trong vatTren cua the)
export function kiemQuang(g, o = {}) { const t = o.t || 0, R0 = o.r || 150, c = o.mau || '#cfe6ff', g0 = o.tu ?? -2.2, g1 = o.den ?? 0.6, n = 11;
  sc(g, (g) => { g.save(); g.translate(o.x || 0, o.y || -110); mo(g, 4, (g) => { for (let i = 0; i < n; i++) { const k = i / (n - 1), a = lerp(g0, g1, k) + Math.sin(t * 4) * 0.12;
    g.globalAlpha = (o.a ?? 0.75) * k * k; g.strokeStyle = i > n - 3 ? '#ffffff' : c; g.lineWidth = lerp(3, 17, k);
    g.beginPath(); g.arc(0, 0, R0, a - 0.1, a + 0.1); g.stroke(); } }); g.restore(); }); }

// 3. chuong luc: song tron dong tam tu long ban tay
export function chuongLuc(g, o = {}) { const t = o.t || 0, n = o.n || 3, R0 = o.r || 170, c = o.mau || '#bfe0ff', hu = o.huong ?? 0;
  sc(g, (g) => { g.save(); g.translate(o.x || 60, o.y || -100); g.rotate(hu); mo(g, 2.6, (g) => {
    for (let i = 0; i < n; i++) { const k = ((t * (o.toc ?? 1.3) + i / n) % 1), r = R0 * (0.15 + k), al = (o.a ?? 0.85) * (1 - k) ** 1.3;
      g.globalAlpha = al; g.strokeStyle = c; g.lineWidth = lerp(13, 3, k); g.beginPath(); g.arc(0, 0, r, -0.95, 0.95); g.stroke(); }
    g.globalAlpha = (o.a ?? 0.85) * (0.5 + 0.3 * Math.sin(t * 9)); g.fillStyle = rg(g, 0, 0, R0 * 0.45, [0, '#ffffff'], [0.45, c + 'aa'], [1, c + '00']); g.fillRect(-R0, -R0, R0 * 2, R0 * 2); }); g.restore(); }); }

// 4. ho the chan khi: quang sang om lay nguoi, co hat bay len
export function hoThe(g, o = {}) { const t = o.t || 0, w = o.w || 120, h = o.h || 230, c = o.mau || '#9fd8ff', r = rng(o.seed || 3);
  sc(g, (g) => { g.save(); g.translate(o.x || 0, o.y || -110); const k = 1 + 0.035 * Math.sin(t * 2.4);
    mo(g, 10, (g) => { g.globalAlpha = (o.a ?? 0.5) * (0.8 + 0.2 * Math.sin(t * 3.1)); g.fillStyle = rg(g, 0, 0, w * k, [0, c + '00'], [0.62, c + '55'], [0.88, c + 'cc'], [1, c + '00']);
      g.save(); g.scale(1, h / w / 1.6); g.fill(ell(0, 0, w * 1.5 * k, w * 1.5 * k)); g.restore(); });
    g.globalAlpha = (o.a ?? 0.5) * 0.9; for (let i = 0; i < 16; i++) { const u = (t * 0.55 + i / 16) % 1, x = (r() - 0.5) * w * 1.5, y = h * 0.5 - u * h * 1.25, s = 2 + r() * 3.4;
      g.globalAlpha = (o.a ?? 0.5) * (1 - u) * 0.95; g.fillStyle = '#ffffff'; g.fill(ell(x * (1 - u * 0.3), y, s)); } g.restore(); }); }

// 5. diem huyet: cham sang + tia ngan toa ra tai mot diem
export function diemHuyet(g, o = {}) { const t = o.t || 0, k = clamp((o.k ?? ((t * 1.6) % 1)) , 0, 1), c = o.mau || '#ffe6a0', R0 = o.r || 54;
  sc(g, (g) => { g.save(); g.translate(o.x || 0, o.y || -140); const al = (o.a ?? 1) * Math.sin(k * Math.PI) ** 0.6;
    mo(g, 3, (g) => { g.globalAlpha = al; g.fillStyle = rg(g, 0, 0, R0 * (0.3 + k), [0, '#ffffff'], [0.4, c], [1, c + '00']); g.fillRect(-R0 * 2, -R0 * 2, R0 * 4, R0 * 4);
      g.strokeStyle = '#ffffff'; for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + k * 0.5; g.lineWidth = 4 * (1 - k); net(g, [[Math.cos(a) * R0 * (0.3 + k * 0.8), Math.sin(a) * R0 * (0.3 + k * 0.8)], [Math.cos(a) * R0 * (0.7 + k * 1.5), Math.sin(a) * R0 * (0.7 + k * 1.5)]], 4 * (1 - k) + 1, '#ffffff', al); } }); g.restore(); }); }

// 6. vet khinh cong: ban sao mo cua nguoi keo ve phia sau (goi truoc khi ve nguoi)
export function vetKhinhCong(g, o = {}) { const n = o.n || 3, dx = o.dx ?? -90, dy = o.dy ?? 0, ve = o.ve;
  if (!ve) return; for (let i = n; i >= 1; i--) { const k = i / n; g.save(); g.globalAlpha = (o.a ?? 0.3) * (1 - k * 0.72); g.filter = `blur(${2 + k * 5}px)`; g.translate(dx * k, dy * k); g.scale(1 - k * 0.04, 1 - k * 0.04); ve(g, k); g.restore(); } }
// vet toc do: nhung duong keo ngang
export function vetToc(g, o = {}) { const t = o.t || 0, n = o.n || 7, L = o.dai || 220, c = o.mau || '#ffffff', r = rng(o.seed || 5);
  sc(g, (g) => { g.save(); g.translate(o.x || 0, o.y || -120); g.rotate(o.goc ?? 0); for (let i = 0; i < n; i++) { const u = ((t * 2.2 + i / n) % 1), y = (r() - 0.5) * (o.cao || 170), x = -u * L;
    g.globalAlpha = (o.a ?? 0.55) * Math.sin(u * Math.PI); g.strokeStyle = c; g.lineWidth = 2 + r() * 3; net(g, [[x, y], [x + L * 0.42, y]], 2 + r() * 3, c, g.globalAlpha); } g.restore(); }); }

// 7. truyen noi luc: dong hat sang chay tu A sang B
export function truyenLuc(g, o = {}) { const t = o.t || 0, A = o.a1 || [-40, -120], B = o.a2 || [40, -120], c = o.mau || '#bfe8ff', n = o.n || 9;
  sc(g, (g) => { mo(g, 2.4, (g) => { g.globalAlpha = (o.a ?? 0.8) * (0.7 + 0.3 * Math.sin(t * 5)); g.strokeStyle = c; g.lineWidth = 7;
      const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2 - (o.vong ?? 34); g.beginPath(); g.moveTo(A[0], A[1]); g.quadraticCurveTo(mx, my, B[0], B[1]); g.stroke();
      for (let i = 0; i < n; i++) { const u = (t * 0.8 + i / n) % 1, x = (1 - u) ** 2 * A[0] + 2 * (1 - u) * u * mx + u * u * B[0], y = (1 - u) ** 2 * A[1] + 2 * (1 - u) * u * my + u * u * B[1];
        g.globalAlpha = (o.a ?? 0.8) * Math.sin(u * Math.PI); g.fillStyle = '#ffffff'; g.fill(ell(x, y, 4.6 + Math.sin(u * 6) * 1.6)); } }); }); }

// 8. mang khi (xung quanh vat/nguoi khi vận công): hat sang hut vao
export function hutKhi(g, o = {}) { const t = o.t || 0, R0 = o.r || 200, c = o.mau || '#cfe8ff', r = rng(o.seed || 7), n = o.n || 22;
  sc(g, (g) => { g.save(); g.translate(o.x || 0, o.y || -110); for (let i = 0; i < n; i++) { const u = (t * 0.7 + i / n) % 1, a = r() * TAU, d = R0 * (1 - u);
    g.globalAlpha = (o.a ?? 0.7) * (1 - Math.abs(u - 0.5) * 1.6); g.fillStyle = i % 4 ? c : '#ffffff'; g.fill(ell(Math.cos(a) * d, Math.sin(a) * d * 0.8, 2.4 + (1 - u) * 3)); } g.restore(); }); }

// ====================== B. TAY DU KY — THAN THONG ======================

// 9. hao quang phat / bo tat: vong sang + tia dai xoay cham
export function haoQuang(g, o = {}) { const t = o.t || 0, R0 = o.r || 170, c = o.mau || '#ffe9a8', n = o.n || 16;
  sc(g, (g) => { g.save(); g.translate(o.x || 0, o.y || -150); mo(g, 5, (g) => {
    g.globalAlpha = (o.a ?? 0.75) * (0.85 + 0.15 * Math.sin(t * 1.6)); g.fillStyle = rg(g, 0, 0, R0 * 1.15, [0, '#ffffff'], [0.3, c + 'cc'], [0.62, c + '55'], [1, c + '00']); g.fillRect(-R0 * 1.3, -R0 * 1.3, R0 * 2.6, R0 * 2.6);
    g.rotate(t * 0.26); for (let i = 0; i < n; i++) { const a = i * TAU / n, L = R0 * (1.08 + 0.3 * Math.sin(t * 2 + i)); g.globalAlpha = (o.a ?? 0.75) * 0.55;
      g.fillStyle = c; g.fill(poly([[Math.cos(a) * R0 * 0.6, Math.sin(a) * R0 * 0.6], [Math.cos(a + 0.05) * L, Math.sin(a + 0.05) * L], [Math.cos(a - 0.05) * L, Math.sin(a - 0.05) * L]])); }
    g.rotate(-t * 0.52); g.globalAlpha = (o.a ?? 0.75) * 0.85; g.strokeStyle = '#fff6cc'; g.lineWidth = 5; g.stroke(ell(0, 0, R0 * 0.92, R0 * 0.92)); }); g.restore(); }); }

// 10. can dau van: may duoi chan + vet toc do
export function canDauVan(g, o = {}) { const t = o.t || 0, w = o.w || 150;
  vat(g, 'dammay', o.x || 0, o.y || 6, { w, t, s: 1 });
  vetToc(g, { t, x: (o.x || 0) - w * 0.4, y: (o.y || 0) - 70, dai: w * 1.5, cao: 150, n: 6, a: 0.4, goc: o.goc ?? 0.15 });
  sc(g, (g) => { g.globalAlpha = 0.34 + 0.12 * Math.sin(t * 3); g.fillStyle = rg(g, o.x || 0, (o.y || 0) - 10, w * 0.9, [0, '#ffffff'], [0.5, '#dff0ff55'], [1, '#dff0ff00']); g.fillRect((o.x || 0) - w, (o.y || 0) - w, w * 2, w * 1.6); }); }

// 11. lua tam muoi: ngon lua do cam cuon, co loi trang
export function luaTamMuoi(g, o = {}) { const t = o.t || 0, w = o.w || 110, h = o.h || 260, r = rng(o.seed || 9);
  g.save(); g.translate(o.x || 0, o.y || 0); g.filter = 'blur(5px)';
  for (const [q, cc, al] of [[1, o.ngoai || '#e03a1a', 0.55], [0.64, o.giua || '#ff9a28', 0.7], [0.3, o.trong || '#ffe6a0', 0.85]]) {
    const n = 9, L = [], RR = []; for (let i = 0; i <= n; i++) { const k = i / n, sw = Math.sin(k * 4.5 - t * 5 + q * 3) * w * 0.22 * k, rr = w * q * (0.5 + 0.55 * Math.sin(k * 2.6)) * (1 - k * 0.85);
      L.push([sw - rr, -k * h * q ** 0.4]); RR.push([sw + rr, -k * h * q ** 0.4]); }
    g.globalAlpha = al * (o.a ?? 1) * (0.86 + 0.14 * Math.sin(t * 8 + q)); g.fillStyle = cc; g.fill(curve([...L, ...RR.reverse()])); }
  g.filter = 'none'; g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { const u = (t * 0.9 + i / 9) % 1; g.globalAlpha = (o.a ?? 1) * (1 - u) * 0.8; g.fillStyle = i % 2 ? '#ffd27a' : '#ff8a3a'; g.fill(ell((r() - 0.5) * w * 1.3, -h * 0.5 - u * h * 0.8, 2.4 + r() * 3)); }
  g.restore(); }

// 12. bien hoa: khoi xoay + dom sang, dung khi nhan vat doi hinh
export function bienHoa(g, o = {}) { const t = o.t || 0, k = clamp(o.k ?? ((t * 0.8) % 1), 0, 1), R0 = o.r || 150, c = o.mau || '#cfe0ff';
  sc(g, (g) => { g.save(); g.translate(o.x || 0, o.y || -110); g.globalAlpha = (o.a ?? 0.9) * Math.sin(k * Math.PI) ** 0.6;
    mo(g, 7, (g) => { for (let i = 0; i < 5; i++) { const a0 = i * TAU / 5 + k * 7; g.strokeStyle = i % 2 ? c : '#ffffff'; g.lineWidth = 11 - i;
      g.beginPath(); for (let j = 0; j <= 22; j++) { const u = j / 22, a = a0 + u * 4.2, rr = R0 * (0.12 + u * (0.5 + k * 0.6)); const x = Math.cos(a) * rr, y = Math.sin(a) * rr * 0.75; j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } });
    for (let i = 0; i < 18; i++) { const a = i * TAU / 18 + k * 3, d = R0 * (0.3 + k * 0.9); g.globalAlpha = (o.a ?? 0.9) * (1 - k) * 0.9; g.fillStyle = '#ffffff'; g.fill(ell(Math.cos(a) * d, Math.sin(a) * d * 0.75, 3 + (1 - k) * 4)); } g.restore(); }); }

// 13. than thong phong sang: chum tia tu mot diem ban ra
export function thanThong(g, o = {}) { const t = o.t || 0, n = o.n || 7, L = o.dai || 420, c = o.mau || '#fff0b8', a0 = o.goc ?? -0.3, mo2 = o.toe ?? 0.5;
  sc(g, (g) => { g.save(); g.translate(o.x || 60, o.y || -120); mo(g, 4, (g) => { for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, a = a0 + (u - 0.5) * mo2, k = 0.6 + 0.4 * Math.sin(t * 6 + i * 2);
    g.globalAlpha = (o.a ?? 0.8) * k; g.fillStyle = c; const w = (o.day || 17) * k; g.fill(poly([[0, 0], [Math.cos(a) * L - Math.sin(a) * w, Math.sin(a) * L + Math.cos(a) * w], [Math.cos(a) * L + Math.sin(a) * w, Math.sin(a) * L - Math.cos(a) * w]])); }
    g.globalAlpha = (o.a ?? 0.8); g.fillStyle = rg(g, 0, 0, 62, [0, '#ffffff'], [0.4, c + 'cc'], [1, c + '00']); g.fillRect(-70, -70, 140, 140); }); g.restore(); }); }

// 14. bua chu phat no: vong tron bua xoay roi bung sang
export function buaNo(g, o = {}) { const t = o.t || 0, k = clamp(o.k ?? ((t * 0.7) % 1), 0, 1), R0 = o.r || 130, c = o.mau || '#ffd27a';
  sc(g, (g) => { g.save(); g.translate(o.x || 0, o.y || -120); const vong = k < 0.6 ? 1 : 0, al = (o.a ?? 0.9) * (k < 0.6 ? 0.6 + k : (1 - (k - 0.6) / 0.4));
    g.globalAlpha = al; mo(g, 3, (g) => {
      if (vong) { g.rotate(t * 1.6); g.strokeStyle = c; g.lineWidth = 5; g.stroke(ell(0, 0, R0 * 0.9, R0 * 0.9)); g.lineWidth = 3; g.stroke(ell(0, 0, R0 * 0.64, R0 * 0.64));
        for (let i = 0; i < 8; i++) { const a = i * TAU / 8; net(g, [[Math.cos(a) * R0 * 0.64, Math.sin(a) * R0 * 0.64], [Math.cos(a) * R0 * 0.9, Math.sin(a) * R0 * 0.9]], 4, c, al);
          g.save(); g.translate(Math.cos(a) * R0 * 0.77, Math.sin(a) * R0 * 0.77); g.rotate(a + 1.57); g.fillStyle = '#fff2cc'; g.fillRect(-3, -8, 6, 16); g.restore(); } }
      else { const kk = (k - 0.6) / 0.4; g.strokeStyle = '#ffffff'; g.lineWidth = lerp(16, 2, kk); g.stroke(ell(0, 0, R0 * (0.6 + kk * 1.4), R0 * (0.6 + kk * 1.4)));
        g.fillStyle = rg(g, 0, 0, R0 * (0.4 + kk), [0, '#ffffff'], [0.5, c + '99'], [1, c + '00']); g.fillRect(-R0 * 2, -R0 * 2, R0 * 4, R0 * 4); } }); g.restore(); }); }

// 15. khoi yeu khi: khoi den tim boc len (dung cho yeu quai, dong yeu)
export function yeuKhi(g, o = {}) { const t = o.t || 0, w = o.w || 120, h = o.h || 280, r = rng(o.seed || 11), c = o.mau || '#6a3a7a';
  g.save(); g.translate(o.x || 0, o.y || 0); g.filter = 'blur(9px)'; g.globalAlpha = (o.a ?? 0.55);
  for (let i = 0; i < 4; i++) { const q = 1 - i * 0.2, n = 8, L = [], RR = []; for (let j = 0; j <= n; j++) { const k = j / n, sw = Math.sin(k * 3.6 - t * 1.1 + i * 2) * w * 0.3 * k, rr = w * q * (0.3 + 0.6 * Math.sin(k * 2.4)) * (1 - k * 0.6);
      L.push([sw - rr, -k * h]); RR.push([sw + rr, -k * h]); }
    g.fillStyle = i < 2 ? c : mix(c, '#1a1020', 0.5); g.fill(curve([...L, ...RR.reverse()])); }
  g.filter = 'none'; g.globalCompositeOperation = 'screen'; for (let i = 0; i < 7; i++) { const u = (t * 0.6 + i / 7) % 1; g.globalAlpha = (o.a ?? 0.55) * (1 - u); g.fillStyle = '#c070e0'; g.fill(ell((r() - 0.5) * w * 1.4, -u * h, 3 + r() * 4)); } g.restore(); }

// 16. set danh / loi: tia set gay khuc
export function tiaSet(g, o = {}) { const t = o.t || 0, k = clamp(o.k ?? ((t * 1.1) % 1), 0, 1), L = o.dai || 460, c = o.mau || '#cfe8ff';
  if (k > 0.35) return; const r = rng(Math.floor(t * 1.1) + (o.seed || 1)); const P = [[o.x || 0, o.y || -520]];
  for (let i = 1; i <= 7; i++) P.push([(o.x || 0) + (r() - 0.5) * 90, (o.y || -520) + i * L / 7]);
  sc(g, (g) => { g.globalAlpha = (o.a ?? 1) * (1 - k / 0.35); mo(g, 7, (g) => net(g, P, 17, c, g.globalAlpha)); net(g, P, 5, '#ffffff', g.globalAlpha); }); }

// ====================== C. TU THE & THE DOI DUNG HIEU UNG ======================
themThe('phatchuong', (t) => { const q = Math.sin(t * 3); return { rig: 'F', the: 'dung', khom: 0.06, tayP: [66 + q * 6, -34], banP: 'che', coP: -1.5, latP: 1, gapP: -1.2, tayT: [-44, 18], banT: 'nam', coT: 0.5,
  vatTren: (g) => chuongLuc(g, { t, x: 96, y: -34, r: 165 }) }; });
themThe('vanconghao', (t) => ({ rig: 'F', the: 'ngoixom', ngoithien: 1, tayT: [-32, 34], tayP: [32, 34], banT: 'up', banP: 'up', coT: 0.6, coP: -0.6, dauY: 1,
  vatSau: (g) => hoThe(g, { t, y: -84, w: 110, h: 200 }), vatTren: (g) => hutKhi(g, { t, y: -84, r: 180, a: 0.55 }) }));
themThe('xuatkiemkhi', (t) => { const q = Math.sin(t * 3.4); return { rig: 'F', the: 'dung', khom: 0.05, tayP: [60, -56 - q * 10], banP: 'nam', coP: -1, latP: 1, tayT: [-46, 22], banT: 'nam',
  vatTren: (g) => { g.save(); g.translate(60, -56 - q * 10); g.rotate(-1.1); vat(g, 'kiem', 0, 0, { dai: 230, s: 0.95 }); g.restore();
    kiemQuang(g, { t, x: 58, y: -70, r: 160 }); kiemKhi(g, { t, x: 130, y: -92, dai: 230, goc: -0.34 }); } }; });
themThe('thanthongsang', (t) => ({ rig: 'F', the: 'dung', tayP: [58, -70], banP: 'che', coP: -1.3, latP: 1, tayT: [-30, 34], banT: 'buong',
  vatTren: (g) => thanThong(g, { t, x: 84, y: -78, dai: 380 }) }));
themThe('haoquangthan', (t) => ({ rig: 'F', the: 'dung', tayT: [-14, 16], tayP: [14, 16], banT: 'chap', banP: 'chap', coT: 0.5, coP: -0.5,
  vatSau: (g) => haoQuang(g, { t, y: -120, r: 175 }) }));
themThe('phunlua', (t) => ({ rig: 'S', nga: 0.2, hy: -86, cP: [-34, -10], cT: [34, -10], tP: [52, -118], tT: [-26, -96], banP: 'chi', banT: 'nam', dau: -0.2,
  vatTren: (g) => { g.save(); g.translate(64, -150); g.rotate(1.25); luaTamMuoi(g, { t, w: 86, h: 300 }); g.restore(); } }));

// the doi: do chuong (hai nguoi day chuong vao nhau)
themDoi('dochuong', (t, o, q) => { const k = 0.5 + 0.5 * Math.sin(t * 2.4); q.dat(-118, 1, 118, -1);
  return { A: { p: { rig: 'S', nga: 0.3, hy: -84, cP: [-44, -10], cT: [34, -10], bP: -0.3, bT: 0.4, tP: q.sA([56, -112]), tT: q.sA([18, -120]), banP: 'che', banT: 'che', gP: 1 }, m: { xoay: 0.3, bc: 'canrang' } },
    B: { p: { rig: 'S', nga: 0.3, hy: -84, cP: [44, -10], cT: [-34, -10], bP: 0.3, bT: -0.4, tP: q.sB([-56, -112]), tT: q.sB([-18, -120]), banP: 'che', banT: 'che', gP: 1 }, m: { xoay: -0.3, bc: 'canrang' } },
    giua: ((g) => { chuongLuc(g, { t, x: -48, y: -112, r: 140, huong: 0 }); chuongLuc(g, { t: t + 0.4, x: 48, y: -112, r: 140, huong: Math.PI });
      sc(g, (g) => { g.globalAlpha = 0.55 + 0.35 * k; g.fillStyle = rg(g, 0, -112, 86, [0, '#ffffff'], [0.42, '#cfe8ffaa'], [1, '#cfe8ff00']); g.fillRect(-120, -220, 240, 220); }); }) }; });
// the doi: truyen noi luc (A ngoi, B dat tay sau lung A)
themDoi('truyennoiluc2', (t, o, q) => { q.dat(-18, 1, 70, -1);
  return { A: { p: { rig: 'S', the: 'ngoixom', ngoithien: 1, hy: -60, tP: q.sA([-14, -70]), tT: q.sA([-18, -74]), banP: 'up', banT: 'up', dau: 0.1 }, m: { xoay: 0.2, bc: 'nhammat' } },
    B: { p: { rig: 'S', quy: 1, hy: -52, nga: 0.16, tP: q.sB([-46, -76]), tT: q.sB([-40, -82]), banP: 'che', banT: 'che', gP: 1, gT: 1 }, m: { xoay: -0.3, bc: 'tapchung' } },
    giua: ((g) => truyenLuc(g, { t, a1: [40, -84], a2: [-6, -82], mau: '#bfe8ff', vong: 18 }) ) }; });

// ====================== D. GOI NHANH TRONG CANH ======================
// dat nhu mot "vat" de xep vao canh: vat(g,'hieuung', x, z, { loai:'luatammuoi', ... })
themVat('hieuung', (g, o = {}) => { const f = { kiemkhi: kiemKhi, kiemquang: kiemQuang, chuong: chuongLuc, hothe: hoThe, diemhuyet: diemHuyet, vettoc: vetToc, truyenluc: truyenLuc, hutkhi: hutKhi,
  haoquang: haoQuang, candauvan: canDauVan, luatammuoi: luaTamMuoi, bienhoa: bienHoa, thanthong: thanThong, buano: buaNo, yeukhi: yeuKhi, tiaset: tiaSet }[o.loai || 'hothe'];
  if (f) f(g, { ...o, x: 0, y: o.cao ?? 0 }); });


// ====================== E. CHIEU THUC KIM DUNG ======================

// 17. Giang Long Thap Bat Chuong: con rong bang khi, than cuon khuc, dau co sung - rau - mieng ha
export function giangLong(g, o = {}) { const t = o.t || 0, k = clamp(o.k ?? ((t * 0.75) % 1), 0, 1), L = (o.dai || 560) * (0.25 + k * 0.95), c = o.mau || '#bfe0ff', hu = o.huong ?? 0, A = (o.a ?? 1) * Math.sin(k * Math.PI) ** 0.45;
  const n = 30, bien = (o.bien ?? 0.17) * L, song = (u) => Math.sin(u * 6.2 - t * 5) * bien * (0.35 + u * 0.95) * (o.luon ?? 1), day = (u) => (o.day || Math.max(18, L * 0.075)) * (0.4 + Math.sin(u * 2.6) * 0.78);
  g.save(); g.translate(o.x || 64, o.y || -112); g.rotate(hu); g.globalAlpha = A;
  // 1) quang sang nen
  sc(g, (g) => { mo(g, 14, (g) => { g.globalAlpha = A * 0.5; g.strokeStyle = c; g.lineWidth = Math.max(40, L * 0.2);
    g.beginPath(); for (let i = 0; i <= n; i++) { const u = i / n, x = u * L, y = song(u); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }); });
  // 2) than rong
  const TR = [], DU = [], TR2 = [], DU2 = []; for (let i = 0; i <= n; i++) { const u = i / n, x = u * L, y = song(u), r = day(u); TR.push([x, y - r]); DU.push([x, y + r]); TR2.push([x, y - r * 0.42]); DU2.push([x, y + r * 0.42]); }
  const than = curve([...TR, ...DU.reverse()]), loi = curve([...TR2, ...DU2.reverse()]), VI = o.vien || '#2f7ec4';
  g.save(); { g.globalAlpha = A * 0.9; g.fillStyle = c; g.fill(than);
    g.globalAlpha = A * 0.85; g.fillStyle = '#ffffff'; g.fill(loi);
    g.strokeStyle = VI; g.lineWidth = Math.max(3, L * 0.012); g.globalAlpha = A * 0.85; g.stroke(than); g.globalAlpha = A * 0.96;
    // vay sang doc song lung
    g.globalAlpha = A * 0.9; for (let i = 2; i < n - 1; i++) { const u = i / n, x = u * L, y = song(u), r = day(u); g.fillStyle = i & 1 ? '#ffffff' : '#9fd0f4';
      kh(g, curve([[x - r * 0.5, y - r + 2, 1], [x, y - r - r * 0.6], [x + r * 0.5, y - r + 2, 1]]), i & 1 ? '#ffffff' : '#9fd0f4', null, Math.max(1.6, L * 0.006), VI); }
    // bon chan co vuot
    for (const u0 of [0.3, 0.62]) for (const sgn of [-1, 1]) { const x = u0 * L, y = song(u0), r = day(u0), ox = x - 26, oy = y + sgn * r * 0.8;
      g.globalAlpha = A * 0.85; g.strokeStyle = c; g.lineWidth = 11; net(g, [[x, y + sgn * r * 0.5], [ox, oy + sgn * 34], [ox - 20, oy + sgn * 58]], 11, c, A * 0.85);
      for (let q = -1; q <= 1; q++) net(g, [[ox - 20, oy + sgn * 58], [ox - 34 + q * 9, oy + sgn * 76]], 4.4, '#ffffff', A * 0.9); }
    // bom (mane) chay doc co
    g.globalAlpha = A * 0.7; for (let i = n - 8; i < n; i++) { const u = i / n, x = u * L, y = song(u), r = day(u); g.fillStyle = '#eaf6ff';
      g.fill(curve([[x - 8, y - r, 1], [x - 30 - i, y - r - 34 - (i - n + 8) * 5], [x + 8, y - r + 2, 1]])); } } g.restore();
  // 3) dau rong
  const hu0 = 1 - 1 / n, hx = L, hy = song(1), ang = Math.atan2(song(1) - song(hu0), L / n);
  g.save(); g.translate(hx, hy); g.rotate(ang); const S = (o.dau ?? 1) * clamp(day(1) / 30, 0.3, 2);
  g.scale(S, S); g.save(); { g.globalAlpha = A; g.strokeStyle = o.vien || '#2f7ec4'; g.lineWidth = 3.4;
    // so + ham tren
    g.fillStyle = lg(g, -40, -40, 60, 40, [0, '#ffffff'], [0.5, c], [1, '#ffffff']);
    const ham1 = curve([[-46, -34, 1], [-6, -48], [40, -40], [74, -18, 1], [82, -2], [46, 2, 1], [6, 0], [-40, 8, 1]]); g.fill(ham1); g.stroke(ham1);
    // ham duoi ha ra
    g.fillStyle = c; const ham2 = curve([[-40, 14, 1], [4, 20], [48, 30], [70, 40, 1], [34, 42], [-8, 34], [-42, 26, 1]]); g.fill(ham2); g.stroke(ham2);
    // rang nanh
    g.fillStyle = '#ffffff'; for (const [x, s2] of [[44, 1], [58, 1]]) g.fill(poly([[x, 2], [x + 7, 18], [x + 13, 2]]));
    for (const x of [40, 54]) g.fill(poly([[x, 30], [x + 6, 16], [x + 12, 30]]));
    // mat sang
    g.globalAlpha = A; g.fillStyle = '#fff8d0'; g.fill(ell(22, -26, 9.4, 7.4)); g.fillStyle = '#1a3a66'; g.fill(ell(24, -26, 4.4, 5));
    // hai sung vuot ve sau
    g.globalAlpha = A * 0.95; g.strokeStyle = c; for (const s2 of [-1, 1]) { const P = curve([[-6, -38], [-40, -70], [-86, -82 + s2 * 12]], false); g.lineWidth = 12; g.stroke(P); g.lineWidth = 5; g.strokeStyle = '#ffffff'; g.stroke(P); g.strokeStyle = c;
      g.lineWidth = 7; g.stroke(curve([[-44, -70], [-62, -96], [-78, -100]], false)); }
    // hai rau dai bay
    g.lineWidth = 6; for (const s2 of [-1, 1]) { const w = Math.sin(t * 5 + s2) * 16; g.strokeStyle = '#eaf6ff';
      g.stroke(curve([[66, 6 + s2 * 6], [108, 26 + s2 * 30 + w], [152, 8 + s2 * 54 + w * 1.4], [192, 34 + s2 * 70]], false)); }
    // bom quanh gay
    g.globalAlpha = A * 0.8; g.fillStyle = '#bcdcf8'; for (let i = 0; i < 5; i++) g.fill(curve([[-30 - i * 10, -22 + i * 14, 1], [-66 - i * 14, -40 + i * 18], [-26 - i * 10, -4 + i * 14, 1]]));
  } g.restore(); g.restore(); g.restore(); }

// 18. Luc Mach Than Kiem: chi khi manh nhu soi chi bay rat nhanh
export function chiKhi(g, o = {}) { const t = o.t || 0, L = o.dai || 600, c = o.mau || '#dff2ff', n = o.n || 2;
  sc(g, (g) => { g.save(); g.translate(o.x || 56, o.y || -116); g.rotate(o.goc ?? -0.14);
    mo(g, 2, (g) => { for (let i = 0; i < n; i++) { const k = ((t * 2.4 + i / n) % 1), x0 = k * L, len = L * 0.3;
      g.globalAlpha = (o.a ?? 0.95) * Math.sin(k * Math.PI) ** 0.4; g.fillStyle = lg(g, x0 - len, 0, x0, 0, [0, c + '00'], [1, '#ffffff']);
      g.fillRect(x0 - len, -(o.day || 4), len, (o.day || 4) * 2); } });
    g.globalAlpha = (o.a ?? 0.95) * (0.6 + 0.4 * Math.sin(t * 14)); mo(g, 3, (g) => { g.fillStyle = rg(g, 0, 0, 30, [0, '#ffffff'], [1, c + '00']); g.fillRect(-32, -32, 64, 64); }); g.restore(); }); }

// 19. Hap Tinh Dai Phap: hat khi bi hut vao long ban tay, mau tim toi
export function hapTinh(g, o = {}) { const t = o.t || 0, R0 = o.r || 260, c = o.mau || '#b07ae0', r = rng(o.seed || 13), n = o.n || 28;
  sc(g, (g) => { g.save(); g.translate(o.x || 56, o.y || -112);
    for (let i = 0; i < n; i++) { const u = (t * 1.25 + i / n) % 1, a = r() * TAU, d = R0 * (1 - u) ** 0.7;
      g.globalAlpha = (o.a ?? 0.85) * (1 - Math.abs(u - 0.45) * 1.5); g.strokeStyle = i % 3 ? c : '#ffffff'; g.lineWidth = 2 + (1 - u) * 3;
      net(g, [[Math.cos(a) * d, Math.sin(a) * d], [Math.cos(a) * d * 0.72, Math.sin(a) * d * 0.72]], 2 + (1 - u) * 3, i % 3 ? c : '#ffffff', g.globalAlpha); }
    mo(g, 6, (g) => { g.globalAlpha = (o.a ?? 0.85) * (0.6 + 0.3 * Math.sin(t * 7)); g.fillStyle = rg(g, 0, 0, 56, [0, '#2a1038'], [0.45, c + 'aa'], [1, c + '00']); g.fillRect(-70, -70, 140, 140); }); g.restore(); }); }

// 20. kiem tran: nhieu thanh kiem lo lung quanh nguoi
export function kiemTran(g, o = {}) { const t = o.t || 0, n = o.n || 7, R0 = o.r || 190, c = o.mau || '#cfe4ff';
  for (let i = 0; i < n; i++) { const a = i * TAU / n + t * 0.7, x = (o.x || 0) + Math.cos(a) * R0, y = (o.y || -110) + Math.sin(a) * R0 * 0.42 - 10;
    g.save(); g.translate(x, y); g.rotate(Math.sin(a) * 0.3 - 0.2); g.scale(0.62, 0.62); vat(g, 'kiem', 0, 0, { dai: 220, s: 1 }); g.restore();
    sc(g, (g) => { g.globalAlpha = 0.4 + 0.3 * Math.sin(t * 5 + i); mo(g, 5, (g) => { g.fillStyle = rg(g, x, y - 60, 60, [0, c + 'cc'], [1, c + '00']); g.fillRect(x - 70, y - 130, 140, 140); }); }); } }

// 21. am khi bay: phi tieu / ngan cham bay thanh chum co duoi
export function amKhiBay(g, o = {}) { const t = o.t || 0, n = o.n || 5, L = o.dai || 540, r = rng(o.seed || 17), c = o.mau || '#cfd8dc';
  g.save(); g.translate(o.x || 40, o.y || -120); g.rotate(o.goc ?? -0.2);
  for (let i = 0; i < n; i++) { const k = ((t * 1.35 + i / n) % 1), x = k * L, y = (r() - 0.5) * (o.toe || 90) * k;
    sc(g, (g) => { g.globalAlpha = 0.55 * Math.sin(k * Math.PI); g.strokeStyle = '#ffffff'; net(g, [[x - 78, y], [x, y]], 3, '#ffffff', g.globalAlpha); });
    g.save(); g.translate(x, y); g.rotate(0.1); if ((o.loai || 'tieu') === 'kim') { net(g, [[-16, 0], [16, 0]], 3.4, INK); net(g, [[-16, 0], [16, 0]], 1.8, c); }
    else kh(g, poly([[13, 0], [0, -8], [-9, 0], [0, 8]]), c, null, 2.4); g.restore(); } g.restore(); }

// 22. va cham binh khi: tia lua + vong sang chop
export function vaCham(g, o = {}) { const t = o.t || 0, k = clamp(o.k ?? ((t * 2.6) % 1), 0, 1), r = rng(Math.floor(t * 2.6) + (o.seed || 2));
  if (k > 0.5) return; const al = (o.a ?? 1) * (1 - k / 0.5);
  sc(g, (g) => { g.save(); g.translate(o.x || 0, o.y || -130); g.globalAlpha = al;
    mo(g, 4, (g) => { g.fillStyle = rg(g, 0, 0, (o.r || 54) * (0.5 + k * 2), [0, '#ffffff'], [0.4, '#ffe9a8cc'], [1, '#ffe9a800']); g.fillRect(-150, -150, 300, 300); });
    for (let i = 0; i < 11; i++) { const a = r() * TAU, d = (o.r || 54) * (0.6 + k * 3.2) * (0.5 + r() * 0.8);
      net(g, [[Math.cos(a) * d * 0.3, Math.sin(a) * d * 0.3], [Math.cos(a) * d, Math.sin(a) * d]], 3, i & 1 ? '#fff2cc' : '#ffb85a', al); } g.restore(); }); }

// 23. nut dat: ve nut ran tren nen khi chuong danh xuong
export function nutDat(g, o = {}) { const t = o.t || 0, k = clamp(o.k ?? ((t * 0.6) % 1), 0, 1), R0 = o.r || 220, r = rng(o.seed || 19), n = o.n || 9;
  g.save(); g.translate(o.x || 0, o.y || 0); g.globalAlpha = (o.a ?? 0.85) * clamp(k * 3, 0, 1) * (1 - clamp((k - 0.75) * 4, 0, 1));
  for (let i = 0; i < n; i++) { const a = i * TAU / n + r() * 0.4, d = R0 * (0.3 + r() * 0.8) * clamp(k * 2, 0, 1), P = [[0, 0]];
    for (let j = 1; j <= 3; j++) { const u = j / 3; P.push([Math.cos(a + (r() - 0.5) * 0.5) * d * u, Math.sin(a + (r() - 0.5) * 0.5) * d * u * 0.34]); }
    net(g, P, 7 - i * 0.3, '#2a2018', g.globalAlpha); net(g, P, 3, '#6a5a48', g.globalAlpha * 0.7); }
  g.globalCompositeOperation = 'screen'; for (let i = 0; i < 14; i++) { const u = clamp(k * 1.6, 0, 1), a = r() * TAU, d = R0 * u * (0.4 + r() * 0.8);
    g.globalAlpha = (o.a ?? 0.85) * (1 - u) * 0.7; g.fillStyle = '#c9bda0'; g.fill(ell(Math.cos(a) * d, -Math.abs(Math.sin(a)) * d * 0.5 - u * 60, 5 + r() * 9, 4 + r() * 6)); } g.restore(); }

// 24. bui tuyet tung len khi giao chien
export function tungBui(g, o = {}) { const t = o.t || 0, w = o.w || 300, r = rng(o.seed || 23), c = o.mau || '#e8dcc0', n = o.n || 18;
  g.save(); g.translate(o.x || 0, o.y || 0); for (let i = 0; i < n; i++) { const u = (t * 0.9 + i / n) % 1, a = (r() - 0.5) * 2.4, d = w * u;
    g.globalAlpha = (o.a ?? 0.6) * (1 - u) ** 1.3; g.fillStyle = c; g.fill(ell(Math.sin(a) * d, -Math.abs(Math.cos(a)) * d * 0.5 - u * 30, 8 + r() * 18, 6 + r() * 12, r())); } g.restore(); }

// 25. vai rach bay (khi trung don)
export function vaiRach(g, o = {}) { const t = o.t || 0, r = rng(o.seed || 29), c = o.mau || '#8a6a4a', n = o.n || 7;
  g.save(); g.translate(o.x || 0, o.y || -110); for (let i = 0; i < n; i++) { const u = (t * 0.7 + i / n) % 1, a = r() * TAU, d = (o.r || 170) * u;
    g.save(); g.globalAlpha = (o.a ?? 0.9) * (1 - u); g.translate(Math.cos(a) * d, Math.sin(a) * d * 0.7 + u * u * 90); g.rotate(a + u * 6);
    kh(g, poly([[-11, -5], [9, -8], [13, 5], [-7, 9]]), i & 1 ? c : toi(c, 0.2), null, 1.8); g.restore(); } g.restore(); }

// 26. vet mau (dung tiet che, kieu ve khong tả thực)
export function vetMau(g, o = {}) { const t = o.t || 0, k = clamp(o.k ?? ((t * 0.9) % 1), 0, 1), r = rng(o.seed || 31), c = o.mau || '#a5202a';
  g.save(); g.translate(o.x || 0, o.y || -110); g.globalAlpha = (o.a ?? 0.8) * (1 - k);
  for (let i = 0; i < (o.n || 9); i++) { const a = (o.goc ?? 0.5) + (r() - 0.5) * 1.3, d = (o.r || 140) * k * (0.4 + r() * 0.9);
    g.fillStyle = c; g.fill(ell(Math.cos(a) * d, Math.sin(a) * d + k * k * 70, 3 + r() * 6, 2 + r() * 4, a)); } g.restore(); }

// ====================== F. TU THE DUNG CHIEU ======================
themThe('giangLongChuong', (t) => { const q = Math.sin(t * 2.6); return { rig: 'S', nga: 0.3, hy: -84, cP: [-46, -10], cT: [36, -10], bP: -0.34, bT: 0.4, tP: [58 + q * 8, -112], tT: [12, -120], banP: 'che', banT: 'che', gP: 1,
  vatTren: (g) => giangLong(g, { t, x: 76, y: -112, dai: 520 }) }; });
themThe('lucmach', (t) => ({ rig: 'F', the: 'dung', khom: 0.04, tayP: [62, -74], banP: 'chi', coP: -1.2, latP: 1, gapP: -1, tayT: [-40, 28], banT: 'nam',
  vatTren: (g) => chiKhi(g, { t, x: 92, y: -82, dai: 620 }) }));
themThe('haptinh', (t) => ({ rig: 'F', the: 'dung', khom: 0.07, tayP: [60, -62], banP: 'mo', coP: -1.3, latP: 1, gapP: -0.8, tayT: [-46, 10], banT: 'nam', dauY: -1,
  vatTren: (g) => hapTinh(g, { t, x: 86, y: -70, r: 250 }) }));
themThe('kiemtranthe', (t) => ({ rig: 'F', the: 'dung', tayT: [-16, 10], tayP: [16, 10], banT: 'chap', banP: 'chap', coT: 0.5, coP: -0.5,
  vatSau: (g) => kiemTran(g, { t, y: -110, r: 200, n: 7 }) }));
themThe('phongamkhi', (t) => { const q = Math.sin(t * 4); return { rig: 'F', the: 'dung', khom: 0.05, tayP: [58, -52 - q * 8], banP: 'chi', coP: -1, latP: 1, tayT: [-42, 30], banT: 'nam',
  vatTren: (g) => amKhiBay(g, { t, x: 84, y: -60, dai: 520 }) }; });

// bo loai moi cho vat 'hieuung'
themVat('hieuung2', (g, o = {}) => { const f = { giangLong, chiKhi, hapTinh, kiemTran, amKhiBay, vaCham, nutDat, tungBui, vaiRach, vetMau }[o.loai || 'kiemTran'];
  if (f) f(g, { ...o, x: 0, y: o.cao ?? 0 }); });
