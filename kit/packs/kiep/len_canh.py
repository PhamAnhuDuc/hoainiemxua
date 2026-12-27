"""len_canh.py — bien ke hoach hinh 03-HINH-<slug>.json thanh story/shots.json (moc lay theo voice that).
  python packs/kiep/len_canh.py --project projects/<ten> --hinh <03-HINH.json> [--md <03-HINH.md>] [--thu]
Chay sau tools/prep_voice.py. --thu: chi kiem ten va in thong ke, khong ghi (chua co voice van chay duoc).
03-HINH.json:
 { "title": "...", "kiep": 1,
   "vai":  { "ban": { "moc": "tram", "tuoi": 22 }, "me": { "tu": "nongphu", "tuoi": 40 } },
   "hien": { "một ngàn tám trăm sáu mươi sáu": "1866" },               chu dung tren phu de thay cho chu doc
   "nghi": { "57": 1.0 },                                            them giay lang sau doan 57
   "nhac": [ { "d": 1, "bed": "kpcang" }, { "d": 58, "bed": "none" } ],   nhac doi o dau doan d; none = tat
   "canh": [ { "d": 1, "cau": "Trời không trăng", "tpl": "canh", "canh": "deobien", ... , "y": "ghi chu cho nguoi doc", "in": "fade", "sfx": [["lucba", "Một Hai Ba", -8]], "am": "deodem" } ] }
 d = so doan voice; cau = cum chu bat dau canh (bo trong = dau doan); "sau": giay lech. Canh keo dai toi canh ke tiep.
 Moi khoa con lai la tham so cua mau canh (xem references/mau-canh.md). Tieng dong tu dat theo am.json; "imtieng": 1 de tat."""
import argparse, json, os, re, shutil, sys, unicodedata
import numpy as np, soundfile as sf
DAY = os.path.dirname(os.path.abspath(__file__)); doc = lambda p, md=None: json.load(open(p, encoding='utf-8')) if os.path.exists(p) else md
ap = argparse.ArgumentParser(); ap.add_argument('--project', required=True); ap.add_argument('--hinh', required=True); ap.add_argument('--md'); ap.add_argument('--thu', action='store_true'); a = ap.parse_args()
H = doc(a.hinh); KHO = doc(os.path.join(DAY, 'kho.json')); AM = doc(os.path.join(DAY, 'am.json')); TL = os.path.join(a.project, 'timeline'); loi, nhac_nho = [], []
if H is None: sys.exit('Khong thay ' + a.hinh)
nz = lambda s: re.sub(r'[\W_]', '', unicodedata.normalize('NFC', str(s)).lower())

# ---- khoang lang them: luon tinh lai tu ban goc timeline/goc
def them_nghi():
    G = os.path.join(TL, 'goc'); f = ['voice.wav', 'blocks.json', 'lines.json', 'words.json']
    moi = lambda n: not os.path.exists(os.path.join(G, n)) or not os.path.exists(os.path.join(TL, '.nghi')) or os.path.getmtime(os.path.join(TL, 'transcript.txt')) > os.path.getmtime(os.path.join(TL, '.nghi'))
    if moi('voice.wav'): os.makedirs(G, exist_ok=True); [shutil.copy2(os.path.join(TL, n), os.path.join(G, n)) for n in f]
    B, LN, W = (doc(os.path.join(G, n)) for n in f[1:]); y, sr = sf.read(os.path.join(G, 'voice.wav')); N = sorted((int(k), float(v)) for k, v in (H.get('nghi') or {}).items()); moc = [(B[k - 1]['end'], v) for k, v in N if 0 < k <= len(B)]
    doi = lambda t: round(t + sum(v for m, v in moc if t > m + 0.02), 3)
    if not a.thu:
        ra, i0 = [], 0
        for m, v in moc: i = int((m + 0.1) * sr); ra += [y[i0:i], np.zeros((int(v * sr),) + y.shape[1:])]; i0 = i
        sf.write(os.path.join(TL, 'voice.wav'), np.concatenate(ra + [y[i0:]]), sr)
    for x in B + LN: x['start'], x['end'] = doi(x['start']), doi(x['end'])
    for w in W: w['t'], w['e'] = doi(w['t']), doi(w['e'])
    if not a.thu:
        for n, d in zip(f[1:], (B, LN, W)): json.dump(d, open(os.path.join(TL, n), 'w', encoding='utf-8'), ensure_ascii=False)
        open(os.path.join(TL, '.nghi'), 'w').write(json.dumps(H.get('nghi') or {}))
    return B, W, len(y) / sr + sum(v for _, v in moc)
co_voice = os.path.exists(os.path.join(TL, 'voice.wav'))
if co_voice: B, W, DAI = them_nghi()
elif a.thu: B = [{'start': i * 4.6, 'end': i * 4.6 + 4.3, 'text': ''} for i in range(max(c['d'] for c in H['canh']))]; W = []; DAI = len(B) * 4.6
else: sys.exit('Chua co timeline/voice.wav: chay tools/prep_voice.py truoc (hoac --thu de chi kiem ten).')
def tim(cau, t0, t1):
    q = [nz(x) for x in str(cau).split() if nz(x)]; ws = [w for w in W if t0 - 0.05 <= w['t'] <= t1 + 0.05]
    for i in range(len(ws) - len(q) + 1):
        if all(nz(ws[i + j]['w']) == q[j] for j in range(len(q))): return ws[i]['t'] - 0.06
def moc(at, s0, s1, md=0.0):
    if at is None: return md
    if isinstance(at, (int, float)): return float(at)
    t = tim(at, s0 - 0.12, s1 + 0.05); return md if t is None else max(0.0, t - s0)

# ---- cau hinh cua ngach: chi dat lan dau (khoa "kiep"), sau do nguoi dung sua tuy y
CF = os.path.join(a.project, 'config.json'); cf = doc(CF)
if cf and not cf.get('kiep') and not a.thu:
    cf.update(kiep=1, fps=30, captions=True, bars='none', pack='kiep', style='kiep', music={'enabled': True, 'gainDb': -12, 'duck': 3}, sfx={'enabled': True, 'gainDb': -4, 'capDb': 3}, amb={'enabled': True, 'gainDb': -5, 'xfade': 0.8}, loudness=-14, truePeak=-1.2)
    json.dump(cf, open(CF, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# ---- kiem ten
VAI = {**KHO['vai'], **(H.get('vai') or {})}
def co(bang, x, gi, noi):
    if x is not None and x not in KHO[bang]: loi.append(f'{noi}: khong co {gi} "{x}"')
def kiem_vai(x, noi):
    if x is None: return loi.append(f'{noi}: thieu vai')
    if isinstance(x, str):
        if x not in VAI: loi.append(f'{noi}: khong co vai "{x}"')
        return
    if x.get('tu') and x['tu'] not in KHO['vai']: loi.append(f'{noi}: khong co vai "{x["tu"]}"')
    if x.get('moc') and x['moc'] not in KHO['moc']: loi.append(f'{noi}: khong co nguoi nhieu tuoi "{x["moc"]}"')
    if x.get('goi') and x['goi'] not in VAI: loi.append(f'{noi}: khong co vai "{x["goi"]}"')
for k, v in (H.get('vai') or {}).items(): kiem_vai(v, 'vai ' + k)
def kiem_nguoi(n, c, noi):
    if n.get('dam'): [kiem_vai(v, noi) for v in np.atleast_1d(n['dam'].get('vai', 'nongdan')).tolist()]; return
    if n.get('con'): return co('convat', n['con'], 'con vat', noi)
    if n.get('vat'): return co('vat', n['vat'], 'do vat', noi)
    kiem_vai(n.get('vai'), noi); co('doi', n.get('doi'), 'the cap', noi)
    if n.get('doi'): kiem_vai(n.get('voi'), noi)
    for q in [n] + (n.get('khi') or []): co('the', q.get('the'), 'tu the', noi); co('bc', q.get('bc'), 'bieu cam', noi)
    if n.get('kieu') and n['kieu'] not in KHO['di']: loi.append(f'{noi}: "{n["kieu"]}" khong phai kieu di')
    for k in ('cho', 'tu', 'den'):
        if c.get('canh') in KHO['canh'] and isinstance(n.get(k), str) and n[k] not in KHO['canh'][c['canh']]['cho']: loi.append(f'{noi}: canh {c["canh"]} khong co cho "{n[k]}"')
KHONG = {'d', 'cau', 'sau', 'tpl', 'y', 'in', 'sfx', 'am', 'imtieng', 'notes'}; S = []
for i, c in enumerate(H['canh']):
    noi = f's{i + 1:03} (doan {c["d"]})'; tpl = c.get('tpl', 'canh'); arg = {k: v for k, v in c.items() if k not in KHONG}
    if tpl not in ('canh', 'canmat', 'cantay', 'canvat', 'dohoa'): loi.append(f'{noi}: khong co mau "{tpl}"')
    if c.get('canh') or tpl != 'dohoa': co('canh', c.get('canh') or ('?' if tpl == 'canh' else None), 'boi canh', noi)
    if c.get('canh') in KHO['canh'] and c.get('goc') and c['goc'] not in KHO['canh'][c['canh']]['goc']: loi.append(f'{noi}: canh {c["canh"]} khong co goc "{c["goc"]}"')
    co('gio', c.get('gio'), 'gio', noi)
    if tpl == 'cantay': co('can', c.get('can'), 'can tay', noi)
    if tpl == 'canvat': co('vatgan', c.get('vat'), 'can vat', noi)
    if tpl == 'dohoa': co('dohoa', c.get('kieu'), 'do hoa', noi)
    if tpl in ('canh', 'canmat'): [kiem_nguoi(n, c, noi) for n in c.get('nguoi') or ([c] if tpl == 'canmat' else [])]
    if not 0 < c['d'] <= len(B): loi.append(f'{noi}: khong co doan {c["d"]}'); continue
    b = B[c['d'] - 1]; t = b['start'] - 0.22   # cat hinh truoc khi chu dau cau vang len (J-cut)
    if c.get('cau') and W:
        q = tim(c['cau'], b['start'], b['end'])
        if q is None: loi.append(f'{noi}: khong thay "{c["cau"]}" trong doan'); q = t
        t = q
    elif c.get('cau'): t += 2.3
    S.append({'id': f's{i + 1:03}', 'start': round(max(0, t + c.get('sau', 0)), 3), 'tpl': tpl, 'args': arg, '_c': c})
S and S[0].update(start=0)
for x, y in zip(S, S[1:]):
    x['end'] = y['start']
    if y['start'] <= x['start']: loi.append(f'{y["id"]}: bat dau truoc {x["id"]}')
if S: S[-1]['end'] = round(DAI + 0.6, 3)

# ---- am: nen theo boi canh, tieng theo hanh dong
def nen(c, tpl):
    if 'am' in c: return c['am'] if c['am'] in (None, 'none') else 'amb_kp_' + c['am']
    if tpl == 'dohoa': return 'amb_kp_' + AM['nenDohoa']
    n = c.get('canh'); K = KHO['canh'].get(n, {}); gio = c.get('gio') or K.get('gio')
    if c.get('tiet') in ('mua', 'bao'): return 'amb_kp_' + (AM['muaNui'] if K.get('nhom') in ('nui', 'bien') else AM['mua'])
    x = AM['nen'].get(n, 'trongnha'); return 'amb_kp_' + (AM['nenDemRieng'].get(n) or AM['nenDem'].get(x, x) if gio == 'dem' else x)
def tieng(s):
    c, tpl, t0, t1 = s['_c'], s['tpl'], s['start'], s['end']; ds = []; them = lambda q, at: q and ds.append([q[0], at, q[1]])
    if not c.get('imtieng'):
        if tpl == 'dohoa':
            if c['kieu'] == 'vach': [them([AM['dohoa']['vach'][0], AM['dohoa']['vach'][1] - k], 0.35 + k * 0.24) for k in range(4)]
            else: them(AM['dohoa'].get(c['kieu']), 0.1)
        if tpl == 'cantay': them(AM['can'].get(c.get('can')), 0.2)
        if tpl == 'canvat': them(AM['vatgan'].get(c.get('vat')), 0.25)
        for n in (c.get('nguoi') or []) if tpl in ('canh', 'canmat') else []:
            if n.get('dam'): continue
            if n.get('con'): them(AM['con'].get(n['con']), 0.5); continue
            if n.get('den') is not None: 
                k = n.get('doi') or n.get('kieu') or 'diben'; q = AM['di'].get(k); d0 = moc(n.get('diTu'), t0, t1); buoc = 2.0; m = 0
                while q and d0 + m * buoc < min(t1 - t0 - 0.4, d0 + 6) and m < 3: them(q, round(d0 + m * buoc, 2)); m += 1
            if n.get('doi'): them(AM['doi'].get(n['doi']), moc(n.get('kAt'), t0, t1, 0.4))
            for j, q in enumerate([n] + (n.get('khi') or [])):
                at = moc(q.get('at'), t0, t1, 0.8 + j) if j else 0.3
                if tpl == 'canh': them(AM['the'].get(q.get('the')), at)
                them(AM['bc'].get(q.get('bc')), at)
        for j, q in enumerate((c.get('lop') or (c.get('chu') if isinstance(c.get('chu'), list) else None)) or []): them(AM['chu'].get(q['k']), moc(q.get('at'), t0, t1, 0.35 + j * 0.7))
        ds.sort(key=lambda x: x[2], reverse=True); da, giu = {}, []
        for x in ds:
            if da.get(x[0], 0) < (4 if x[0] in ('buocchay', 'buocdi', 'vachthan') else 1) and len(giu) < 6: giu.append(x); da[x[0]] = da.get(x[0], 0) + 1
        ds = giu
    ra = [{'name': 'kp_' + n, 'at': round(at, 2), 'gain': g} for n, at, g in sorted(ds, key=lambda x: x[1])]
    for q in c.get('sfx') or []:
        if isinstance(q, dict): ra.append(q); continue
        if isinstance(q[1], str) and W and tim(q[1], t0 - 0.12, t1 + 0.05) is None: loi.append(f'{s["id"]}: tieng {q[0]}: khong thay "{q[1]}"')
        ra.append({'name': 'kp_' + q[0], 'at': round(moc(q[1] if len(q) > 1 else 0, t0, t1), 2), 'gain': q[2] if len(q) > 2 else -9})
    return ra
co_am = {re.sub(r'(_hitAt\d+ms)?__\d+$', '', os.path.splitext(f)[0]) for f in os.listdir(os.path.join(DAY, '../../audio/sfx'))} if os.path.isdir(os.path.join(DAY, '../../audio/sfx')) else set()
ra = []
for s in S:
    c = s['_c']; o = {'id': s['id'], 'start': s['start'], 'end': s['end'], 'tpl': s['tpl'], 'args': s['args'], 'sfx': tieng(s), 'amb': nen(c, s['tpl']) or 'none'}
    v = c.get('in')
    if v: o['in'] = v if isinstance(v, dict) else {'type': v, 'dur': {'fade': 0.7, 'dip': 0.9, 'flash': 0.25}.get(v, 0.35)}
    for x in [q['name'] for q in o['sfx'] if q.get('name')] + ([o['amb']] if o['amb'] != 'none' else []):
        if co_am and x not in co_am: loi.append(f'{s["id"]}: khong co file am "{x}" (chay python audio/build_audio.py)')
    ra.append(o)
NH = H.get('nhac') or [{'d': 1, 'bed': 'kpke'}]; nhac = []
for i, n in enumerate(NH):
    f = lambda q: max(0, B[q['d'] - 1]['start'] - 0.25 + q.get('sau', 0)); nhac.append({'start': round(f(n) if i else 0, 2), 'end': round(f(NH[i + 1]) if i + 1 < len(NH) else S[-1]['end'], 2), 'bed': n['bed'], 'gainDb': n.get('db', 0)})

# ---- thong ke nhip
dai = [s['end'] - s['start'] for s in S]; P = S[-1]['end'] / 60; kho_ = {}
for s in S:
    if s['tpl'] == 'canh': k = (s['args'].get('canh'), s['args'].get('goc', 'toan')); kho_.setdefault(k, []).append(s['id'])
    if s['end'] - s['start'] > 9.6: nhac_nho.append(f'{s["id"]} dai {s["end"] - s["start"]:.1f} s (nen 5-7 s, chia doi)')
    if s['end'] - s['start'] < 1.3: nhac_nho.append(f'{s["id"]} chi {s["end"] - s["start"]:.1f} s')
for k, v in kho_.items():
    if len(v) > 3 * max(1, P / 9 if P > 12 else 1): nhac_nho.append(f'{k[0]} goc {k[1]} lap {len(v)} lan: {" ".join(v)}')
for ph in range(int(np.ceil(P - 0.25))):
    t = [s['tpl'] for s in S if ph * 60 <= s['start'] < ph * 60 + 60]
    if 'canmat' not in t: nhac_nho.append(f'phut {ph}: chua co can mat')
    if 'canvat' not in t and 'cantay' not in t: nhac_nho.append(f'phut {ph}: chua co can vat hoac can tay')
print(f'{len(S)} canh / {P:.1f} phut · trung binh {np.mean(dai):.1f} s, trung vi {np.median(dai):.1f} s · {len({k[0] for k in kho_})} boi canh, {len(kho_)} cap boi canh + goc · can mat {sum(s["tpl"] == "canmat" for s in S)}, can vat/tay {sum(s["tpl"] in ("canvat", "cantay") for s in S)}, do hoa {sum(s["tpl"] == "dohoa" for s in S)}')
for x in nhac_nho: print('  nhac:', x)
for x in loi: print('  LOI:', x)
if a.md:
    with open(a.md, 'w', encoding='utf-8') as f:
        f.write(f'# Kế hoạch hình: {H["title"]}\n\n| Cảnh | Đoạn | Giây | Mẫu | Bối cảnh · góc · giờ · thời tiết | Nguồn sáng | Vai, tư thế, biểu cảm | Chữ trên hình | Chuyển cảnh | Ý |\n|---|---|---|---|---|---|---|---|---|---|\n')
        for s in S:
            c = s['_c']; ten = lambda v: v if isinstance(v, str) else (v or {}).get('goi') or (v or {}).get('tu') or (v or {}).get('moc') or '' ; N = '; '.join((f'đám {n["dam"].get("n", 10)} người' if n.get('dam') else n.get('con') or n.get('vat') or ' '.join(filter(None, [ten(n.get('vai')), n.get('doi') and f'{n["doi"]} {ten(n.get("voi"))}', n.get('the') or (n.get('den') is not None and (n.get('kieu') or 'đi')) or '', n.get('bc')] + [f'→ {q.get("the", "")} {q.get("bc", "")}'.strip() for q in n.get('khi') or []]))) for n in (c.get('nguoi') or ([c] if s['tpl'] == 'canmat' else []))); L = c.get('lop') or c.get('chu'); L = '; '.join(f'{q["k"]}: {q.get("s", "")}' for q in L) if isinstance(L, list) else (L or '')
            f.write('| ' + ' | '.join(str(x).replace('|', '/').replace('\n', ' ') for x in [s['id'], c['d'], f'{s["start"]:.1f}–{s["end"]:.1f}', ' '.join(filter(None, [s['tpl'], c.get('can') or (c.get('vat') if s['tpl'] == 'canvat' else '') or (c.get('kieu') if s['tpl'] == 'dohoa' else '')])), ' · '.join(filter(None, [c.get('canh'), c.get('goc'), c.get('gio'), c.get('tiet')])), c.get('sang') or ('đuốc cầm tay' if 'duoc' in str(c.get('nguoi')) else '' if s['tpl'] == 'dohoa' else {'sang': 'nắng sớm', 'trua': 'nắng trưa', 'chieu': 'nắng chiều', 'dem': 'đèn, lửa hoặc trăng của bối cảnh'}.get(c.get('gio') or KHO['canh'].get(c.get('canh'), {}).get('gio'), '')), N, L, c.get('in') or 'cắt', c.get('y', '')]) + ' |\n')
if loi: sys.exit(f'{len(loi)} loi: sua 03-HINH roi chay lai')
if not a.thu:
    p = os.path.join(a.project, 'story', 'shots.json'); os.makedirs(os.path.dirname(p), exist_ok=True)
    json.dump({'title': H['title'], 'duration': S[-1]['end'], 'vai': H.get('vai') or {}, 'hien': H.get('hien') or {}, 'nam': H.get('nam'), 'nuoc': H.get('nuoc', 'viet'), 'music': nhac, 'shots': ra}, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print('->', p)
