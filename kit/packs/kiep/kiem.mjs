// kiem.mjs — tu kiem ca tap truoc khi xuat. Chay o goc kit:
//   node packs/kiep/kiem.mjs --project projects/<ten>              do trong trang (khong can render)
//   node packs/kiep/kiem.mjs --project projects/<ten> --video out/<file>.mp4    them: khung chop bat thuong + do to
// Kiem: chu de mat / de vat chinh / ra ngoai khung, chu cong bong de len nhau, mat nguoi chong nhau, mat bi cat mep, chan truot, tay voi qua tam (roi vat), mua trong nha, do sai thoi,
// boi canh + goc lap qua 3 lan, canh qua dai / qua ngan, moi phut co can mat + can vat. LOI = phai sua; nhac = xem lai bang mat. Ket qua: build/kiem.json
import os from 'node:os'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawnSync, spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), arg = (k) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
const PROJ = path.resolve(arg('project') || '.'), D = JSON.parse(fs.readFileSync(path.join(PROJ, 'story/shots.json'), 'utf8')), KHO = JSON.parse(fs.readFileSync(path.join(KIT, 'packs/kiep/kho.json'), 'utf8')), LOI = [], NHAC = [], S = D.shots;
const ghi = (ds, id, s) => { if (!ds.some((x) => x.id === id && x.s.split(':')[0] === s.split(':')[0])) ds.push({ id, s }); };

// ---- 1. khai bao: thoi, mua trong nha, lap goc, nhip
// nam som nhat vat / boi canh xuat hien o Viet Nam (truoc nam do la sai thoi). Moc uoc luong theo tu-lieu-hinh.md, sua o day khi co nguon khac.
const TU = { nhaga: 1885, phohanoi: 1885, caosu: 1897, mothan: 1888, congduong: 1887, nhathuong: 1887, toatau: 1885, duongray: 1885, daumay: 1885, cotdien: 1892, voinuoc: 1894, xedap: 1890, xekeo: 1883, dongho: 1860, dongholac: 1860, maydanh: 1895, denbao: 1870, thungton: 1890, valimay: 1885, giuongsat: 1885, tamcaosu: 1897, goong: 1888, xecutkit: 1880, maycan: 1885 }, NGOAI = Object.entries(KHO.canh).filter(([, c]) => c.nhom === 'nuockhac').map(([k]) => k);
const nam = arg('nam') || D.nam, noi = D.nuoc || 'viet'; let canhNay = {};
const DEN = (a) => [a.canh, ...(a.nguoi || []).flatMap((n) => [n.vat, n.o?.vat, n.vatTrao])].filter(Boolean);
for (const s of S) { const a = s.args || {}, c = KHO.canh[a.canh];
  if (c && !c.ngoai && ['mua', 'bao'].includes(a.tiet)) ghi(LOI, s.id, `mua trong nha: ${a.canh} la boi canh trong nha, bo "tiet"`);
  for (const x of DEN(a)) { if (nam && TU[x] > +nam) ghi(LOI, s.id, `sai thoi: "${x}" chi co tu khoang ${TU[x]}, tap nay nam ${nam}`); if (noi === 'viet' && !a.nuocKhac && NGOAI.includes(x)) ghi(LOI, s.id, `sai vung: boi canh "${x}" la nuoc khac`); }
  if (s.tpl === 'canh') (canhNay[a.canh + ' / ' + (a.goc || 'toan')] ||= []).push(s.id); const d = s.end - s.start; if (d > 9.5) ghi(NHAC, s.id, `canh dai: ${d.toFixed(1)} s`); if (d < 1.2) ghi(NHAC, s.id, `canh ngan: ${d.toFixed(1)} s`); }
const phut = S.at(-1).end / 60, tran = Math.max(3, Math.ceil(phut / 4)); if (!nam) NHAC.push({ id: '-', s: 'chua ghi nam cua tap ("nam" trong 03-HINH): khong kiem duoc do sai thoi' });
for (const [k, v] of Object.entries(canhNay)) if (v.length > tran) NHAC.push({ id: v[0], s: `lap goc: ${k} dung ${v.length} lan (${v.join(' ')})` });
for (let p = 0; p < Math.ceil(phut - 0.3); p++) { const t = S.filter((s) => s.end > p * 60 && s.start < p * 60 + 60).map((s) => s.tpl); if (!t.includes('canmat')) NHAC.push({ id: '-', s: `phut ${p}: khong co can mat` }); if (!t.includes('canvat') && !t.includes('cantay')) NHAC.push({ id: '-', s: `phut ${p}: khong co can vat` }); }

// ---- 2. do trong trang: moi canh lay 5 thoi diem + 1 cap khung lien nhau cho buoc chan
const { chromium } = await import('playwright'); const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2' };
const doc = (r, f) => { if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); };
const sv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/__assets') return r.end('[]'); if (u === '/__manifest') { const sc = path.join(PROJ, 'scenes'), l = (d, p) => (fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.endsWith('.js') && !f.startsWith('_') && f !== 'cast.js').sort().map((f) => p + f) : []); r.writeHead(200, { 'content-type': 'application/json' }); return r.end(JSON.stringify([...l(path.join(sc, 'sets'), 'scenes/sets/'), ...l(path.join(sc, 'shots'), 'scenes/shots/'), ...l(sc, 'scenes/')])); } return doc(r, u.startsWith('/proj/') ? path.join(PROJ, u.slice(6)) : path.join(KIT, u)); }).listen(0, '127.0.0.1');
await new Promise((r) => sv.on('listening', r)); const LAUNCH_ARGS = ['--disable-dev-shm-usage', '--font-render-hinting=none'];
async function moTrinhVe() {   // Windows co card do hoa: dung Edge / Chrome san co, ve bang GPU (ANGLE D3D11)
  if (process.platform === 'win32' && !process.argv.includes('--cpu')) {
    const gpu = [...LAUNCH_ARGS, '--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu-rasterization'];
    for (const channel of ['msedge', 'chrome', 'chromium']) {
      try { const b = await chromium.launch({ channel, args: gpu, timeout: 60000 }); console.log('  Trinh ve: ' + channel + ' (GPU)'); return b; } catch (e) { }
    }
  }
  console.log('  Trinh ve: chromium (CPU)'); return await chromium.launch({ args: LAUNCH_ARGS, timeout: 60000 });
}
const br = await moTrinhVe(), LUONG = Math.min(+(process.argv[process.argv.indexOf('--workers')+1] || 0) || Math.max(2, Math.min(6, (os.cpus?.().length || 4) - 2)), S.length), T0 = Date.now();
const lam = async (k) => { const pg = await br.newPage(); pg.on('pageerror', (e) => ghi(LOI, '-', 'loi trang: ' + e.message)); pg.on('console', (m) => { if (m.type() === 'error' && /KIEP|LOI|Error/.test(m.text())) ghi(LOI, '-', m.text().slice(0, 160)); });
  await pg.goto(`http://127.0.0.1:${sv.address().port}/player.html?proj=/proj&scale=0.25`); await pg.waitForFunction(() => window.__ready || window.__bootError, null, { timeout: 60000 }); const e0 = await pg.evaluate(() => window.__bootError || null); if (e0) throw new Error(e0); const fps = (await pg.evaluate(() => window.__info)).fps;
  for (let i = k; i < S.length; i += LUONG) { const s = S[i], a = s.args || {}, d = s.end - s.start, dir = (a.nguoi || []).some((n) => n.den) ? 8 : 5;
    for (let j = 0; j < dir; j++) { const f = Math.round((s.start + d * (0.12 + 0.8 * j / (dir - 1))) * fps); const K = await pg.evaluate(async (f) => { await window.renderFrame(f, { q: 0.1 }); const A = window.__kiep(); await window.renderFrame(f + 1, { q: 0.1 }); return { ...A, di2: window.__kiep().di }; }, f); xet(s, K, f / fps); } } await pg.close(); };
const giao = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
function xet(s, K, t) { const a = s.args || {}, o = (m) => ({ x: m.x - m.r * 0.78, y: m.y - m.r * 0.72, w: m.r * 1.56, h: m.r * 1.5 }), luc = ` (giay ${t.toFixed(1)})`, trong = K.mat.filter((m) => m.x > 0 && m.x < 1920 && m.y > 0 && m.y < 1080);
  for (const c of K.chu) { if (c.x < -4 || c.y < -4 || c.x + c.w > 1924 || c.y + c.h > 1084) ghi(LOI, s.id, `chu ra ngoai khung: ${c.k}` + luc);
    for (const m of trong) { const b = o(m); if (giao(c, b) > b.w * b.h * 0.12) ghi(LOI, s.id, `chu de mat: ${c.k} che ${(100 * giao(c, b) / (b.w * b.h)).toFixed(0)}% mat nguoi ${m.i}` + luc); }
    for (const v of K.vat) if (giao(c, v) > v.w * v.h * 0.12) ghi(LOI, s.id, `chu de vat chinh: ${c.k}` + luc); for (const c2 of K.chu) if (c2 !== c && giao(c, c2) > Math.min(c.w * c.h, c2.w * c2.h) * 0.08) ghi(LOI, s.id, `chu de len chu: ${c.k} va ${c2.k}` + luc); }
  const doi = (i) => a.nguoi?.[i]?.doi, dam = (i) => a.nguoi?.[i]?.dam;
  trong.forEach((m, i) => trong.slice(i + 1).forEach((n) => { if (m.i === n.i || dam(m.i) || dam(n.i)) return; const g = Math.hypot(m.x - n.x, m.y - n.y), R = Math.max(m.r, n.r); if (g < R * 0.8) ghi(LOI, s.id, `nguoi chong nhau: mat nguoi ${m.i} va ${n.i}` + luc); }));
  for (const m of K.mat) { if (doi(m.i) || dam(m.i) || a.nguoi?.[m.i]?.den) continue; const lo = Math.max(0, m.r * 0.8 - m.x, m.x + m.r * 0.8 - 1920) / (m.r * 1.6), le = Math.max(0, m.r * 0.6 - m.y) / (m.r * 1.6); if (lo > 0.15 && lo < 1) ghi(LOI, s.id, `mat bi cat mep: nguoi ${m.i} mat ${(lo * 100).toFixed(0)}% ra ngoai` + luc); if (le > 0.12) ghi(LOI, s.id, `mat bi cat mep tren: nguoi ${m.i}` + luc); }
  for (const p of K.di) { const q = K.di2.find((x) => x.i === p.i && x.id === p.id); if (!q || p.cT == null) continue; const v = (u, k) => u.x + u[k] * u.lat * u.kb, tr = Math.min(Math.abs(v(q, 'cP') - v(p, 'cP')), Math.abs(v(q, 'cT') - v(p, 'cT'))); if (tr > 2.2 && a.nguoi?.[p.i]?.kieu !== 'chay' || tr > 5) ghi(LOI, s.id, `chan truot: nguoi ${p.i} truot ${tr.toFixed(1)} don vi moi khung` + luc); }
  for (const p of K.tay || []) if (p.h > 38) ghi((s.args.nguoi || []).some((n) => n.doi) ? NHAC : LOI, s.id, `tay roi vat: ban tay (${p.ban}) cach cho can cham ${p.h.toFixed(0)} don vi` + luc); K.loi.forEach((x) => ghi(LOI, s.id, 'khai bao: ' + x)); }
await Promise.all([...Array(LUONG)].map((_, k) => lam(k))); await br.close(); sv.close();

// ---- 3. tren video: khung chop (sang vot roi tro lai ngay) + do to
const V = arg('video'); let am = null;
if (V) { const f = path.resolve(V), W = 32, H = 18, N = W * H; let du = Buffer.alloc(0), truoc = null, ds = [];
  await new Promise((ok) => { const p = spawn('ffmpeg', ['-v', 'error', '-i', f, '-vf', `scale=${W}:${H}:flags=area,format=gray`, '-f', 'rawvideo', '-']); p.stdout.on('data', (b) => { du = du.length ? Buffer.concat([du, b]) : b; while (du.length >= N) { const x = du.subarray(0, N); if (truoc) { let c = 0, m = 0; for (let i = 0; i < N; i++) { c += Math.abs(x[i] - truoc[i]); m += x[i] - truoc[i]; } ds.push([c / N, m / N]); } truoc = Buffer.from(x); du = du.subarray(N); } }); p.on('close', ok); });
  const fps = JSON.parse(fs.readFileSync(path.join(PROJ, 'config.json'))).fps || 30, chop = (s) => s.in?.type === 'flash'; for (let i = 1; i < ds.length - 1; i++) { const [a] = ds[i], b = ds[i + 1]; if (a > 14 && b[0] > 14) { const t = (i + 1) / fps, s = S.find((s) => t >= s.start - 0.05 && t < s.end); if (s && !chop(s)) ghi(LOI, s.id, `khung chop: doi manh 2 khung lien nhau (giay ${t.toFixed(2)})`); } }
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8' }).stderr, I = r.match(/I:\s+(-?[\d.]+) LUFS/g)?.at(-1), P = r.match(/Peak:\s+(-?[\d.]+) dBFS/g)?.at(-1); am = `${I} · ${P}`; const l = +I?.match(/-?[\d.]+/)[0]; if (Math.abs(l + 14) > 1) LOI.push({ id: '-', s: `do to: ${I}, dich -14 LUFS` }); }
const xep = (d) => d.sort((a, b) => a.id.localeCompare(b.id)); fs.mkdirSync(path.join(PROJ, 'build'), { recursive: true }); fs.writeFileSync(path.join(PROJ, 'build/kiem.json'), JSON.stringify({ loi: xep(LOI), nhac: xep(NHAC), am }, null, 1));
console.log(`${S.length} canh, ${phut.toFixed(1)} phut, trung binh ${(phut * 60 / S.length).toFixed(1)} s/canh, ${Object.keys(canhNay).length} cap boi canh + goc${am ? ' · ' + am : ''} (kiem ${((Date.now() - T0) / 1000).toFixed(0)} s)`); LOI.forEach((x) => console.log('  LOI ', x.id, x.s)); NHAC.forEach((x) => console.log('  nhac', x.id, x.s)); console.log(LOI.length ? `${LOI.length} LOI` : 'OK: khong co loi'); process.exit(LOI.length ? 1 : 0);
