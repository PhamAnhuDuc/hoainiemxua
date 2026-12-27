// dienanh.js — lop "chat dien anh" phu len moi boi canh: suong theo chieu sau, bui sang bay, no sang (bloom),
// mau phim (bong lam lanh - sang ho phach). Goi tu may.js sau phuSang, truoc toiVien. Toa do khung 1920x1080.
// Tat / chinh: DIENANH.bat = 0, hoac tung canh { dienanh: { suong, bui, no, mau, am } }; am = 1 cho canh am (hang, dong).
import { TAU, INK, curve, ell, R, poly, kh, net, mix, toi, sang, lerp, clamp, rng, lg, rg } from './but.js';
import { W, H, vaiVe, quang } from './anhsang.js';

export const DIENANH = { bat: 1, suong: 1, bui: 1, no: 1, mau: 1 };
// muc mac dinh theo gio: [suong, bui, no, mau]
const MUC = { sang: [0.26, 0.55, 0.09, 0.3], trua: [0.15, 0.32, 0.06, 0.2], chieu: [0.4, 0.62, 0.14, 0.46], dem: [0.38, 0.45, 0.17, 0.55] };
// mau phim: [bong (nhan vao), sang (chieu len)]
const PHIM = { sang: ['#2f4a6a', '#ffdda6'], trua: ['#38506a', '#fff0cc'], chieu: ['#2a3a6a', '#ffb86a'], dem: ['#16244a', '#9ec0ff'] };

let NO, no1, NO2, no2;
// no sang: binh phuong do sang (nhan anh voi chinh no) roi lam mo va chieu len → chi vung sang moi loe
function noSang(g, a) {
  const cw = g.canvas.width, ch = g.canvas.height, tw = Math.max(64, Math.round(cw / 4)), th = Math.max(36, Math.round(ch / 4));
  if (!NO || NO.width !== tw || NO.height !== th) { NO = vaiVe(tw, th); no1 = NO.getContext('2d'); NO2 = vaiVe(tw, th); no2 = NO2.getContext('2d'); }
  for (const q of [no1, no2]) { q.setTransform(1, 0, 0, 1, 0, 0); q.globalAlpha = 1; q.globalCompositeOperation = 'source-over'; q.filter = 'none'; q.clearRect(0, 0, tw, th); }
  no1.drawImage(g.canvas, 0, 0, cw, ch, 0, 0, tw, th); no1.globalCompositeOperation = 'multiply'; no1.drawImage(NO, 0, 0);   // sang^2
  no2.filter = `blur(${Math.max(2, tw / 90)}px)`; no2.drawImage(NO, 0, 0); no2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = a; g.imageSmoothingQuality = 'high'; g.drawImage(NO2, 0, 0, W, H); g.restore();
}
// suong theo chieu sau: day o chan troi, mong dan xuong gan, troi cham sang hai ben
function suongSau(g, t, hor, a, c) {
  g.save(); g.globalCompositeOperation = 'screen';
  g.globalAlpha = a * 0.26; g.fillStyle = lg(g, 0, hor - 190, 0, hor + 120, [0, c + '00'], [0.44, c + 'b0'], [1, c + '00']); g.fillRect(-40, hor - 190, W + 80, 320);
  for (let i = 0; i < 3; i++) { const y = hor - 96 + i * 86, w = 2400 + i * 420, x = ((i * 811 + t * (9 + i * 6)) % (W + w)) - w;
    g.globalAlpha = a * (0.16 - i * 0.045); g.fillStyle = lg(g, 0, y - 60, 0, y + 110, [0, c + '00'], [0.5, c], [1, c + '00']);
    g.beginPath(); g.ellipse(x + w / 2, y + 40, w / 2, 110 + i * 40, 0, 0, TAU); g.fill(); }
  g.restore();
}
// bui sang: hat bui li ti bay, sang hon khi o gan mot nguon den
export function buiSang(g, t, L, a, k = 1) {
  const r = rng(77); g.save(); g.globalCompositeOperation = 'screen'; g.lineCap = 'round';
  for (let i = 0; i < 90 * k; i++) {
    const x0 = r() * W, y0 = r() * H, s = 0.6 + r() * 2.1, v = 5 + r() * 16, ph = r() * 9;
    const x = x0 + Math.sin(t * 0.3 + ph) * 46 + Math.sin(t * 0.11 + ph * 2) * 90, y = ((y0 - t * v) % (H + 120) + H + 120) % (H + 120) - 60;
    let b = 0.1; for (const d of L) { const q = 1 - Math.hypot(d.px - x, d.py - y) / (d.pr * 1.25); if (q > 0) b = Math.max(b, q * d.n * d.m); }
    if (b < 0.14) continue; g.globalAlpha = clamp(b * a * (0.3 + r() * 0.7)); g.fillStyle = L.length ? '#fff0c8' : '#ffffff';
    g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill();
  } g.restore();
}
// luong nang xuyen tan la / khe nui: n dai sang nghieng, dung trong canh (goi o sauSang hoac dong)
export function luongSang(g, o = {}) {
  const n = o.n || 5, x0 = o.x ?? W * 0.3, y0 = o.y ?? -80, L = o.dai || 1250, ng = o.ng ?? 0.42, w = o.w || 120, c = o.mau || '#ffe6b0', a = o.a ?? 0.26;
  g.save(); g.globalCompositeOperation = 'screen'; const r = rng(o.seed || 7);
  for (let i = 0; i < n; i++) { const x = x0 + (i - n / 2) * (o.cach || 230) + (r() - 0.5) * 60, ww = w * (0.5 + r()), dx = Math.sin(ng) * L, dy = Math.cos(ng) * L;
    g.globalAlpha = a * (0.4 + r() * 0.6); g.fillStyle = lg(g, x, y0, x + dx, y0 + dy, [0, c + 'dd'], [0.5, c + '55'], [1, c + '00']);
    g.beginPath(); g.moveTo(x - ww / 2, y0); g.lineTo(x + ww / 2, y0); g.lineTo(x + dx + ww * 1.5, y0 + dy); g.lineTo(x + dx - ww * 1.5, y0 + dy); g.closePath(); g.fill(); }
  g.restore();
}
// bien may duoi chan: nhieu dai may xep lop, troi cham (dinh nui, cau day)
export function bienMay(g, t, y, o = {}) {
  const r = rng(o.seed || 5), n = o.n || 6, c = o.mau || '#f2f4f6', h = o.h || 150;
  g.save(); for (let i = 0; i < n; i++) { const yy = y + i * (o.cach || 54) - (o.len || 0), w = 1500 + i * 300, x = ((i * 577 + t * (6 + i * 4) * (i & 1 ? 1 : -1) + 4000) % (W + w)) - w;
    g.globalAlpha = (o.a ?? 0.8) * (0.42 + i * 0.07); g.fillStyle = lg(g, 0, yy - h * 0.7, 0, yy + h * 0.6, [0, c + '00'], [0.45, c], [1, c + '55']);
    const P = [[x, yy + h * 0.5, 1]]; for (let k = 0; k <= 9; k++) { const u = k / 9; P.push([x + u * w, yy - h * (0.2 + 0.8 * Math.abs(Math.sin(u * 5 + i * 2 + r()))) * 0.6]); } P.push([x + w, yy + h * 0.5, 1]);
    g.fill(curve(P)); } g.restore();
}
// mua mo truoc ong kinh: vai net nhoe o mep khung (chieu sau gia)
export function mepMo(g, o = {}) { g.save(); g.globalAlpha = o.a ?? 0.5; g.filter = `blur(${o.mo || 16}px)`; o.ve?.(g); g.filter = 'none'; g.restore(); }

// ---- goi tu may.js
export function veDienAnh(g, t, m, M, C, L) {
  if (!DIENANH.bat || C.dienanh === 0) return; const o = C.dienanh || {}, [s0, b0, n0, m0] = MUC[M.gio] || MUC.sang, am = o.am ? 1.35 : 1;
  const no = (o.no ?? n0) * DIENANH.no, bui = (o.bui ?? b0) * DIENANH.bui, mau = (o.mau ?? m0) * DIENANH.mau;
  let su = (o.suong ?? (C.ngoai ? s0 : s0 * 0.3)) * DIENANH.suong; if (M.tiet === 'suong') su *= 0.4; if (M.tiet === 'mua' || M.tiet === 'bao') su *= 0.5;   // da co lop rieng
  if (su > 0.02 && C.ngoai) suongSau(g, t, m.hor, su * 0.42, M.gio === 'dem' ? '#9fb4d8' : M.gio === 'chieu' ? '#ffcfa0' : '#eef0ea');
  if (bui > 0.02) buiSang(g, t, L, bui * 0.4 * am, C.ngoai ? 0.55 : 0.85);
  if (no > 0.01) noSang(g, clamp(no * am, 0, 0.28));
  if (mau > 0.01) {   // bong lanh - sang am: soft-light hai dau khung + nhan nhe mot lop lanh vao bong
    const [bg, sg] = PHIM[M.gio] || PHIM.sang; g.save();
    g.globalCompositeOperation = 'soft-light'; g.globalAlpha = clamp(mau * 0.4); g.fillStyle = lg(g, 0, 0, 0, H, [0, sg], [0.46, '#80808000'], [1, bg]); g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'multiply'; g.globalAlpha = clamp(mau * 0.07); g.fillStyle = bg; g.fillRect(0, 0, W, H); g.restore();
  }
}
