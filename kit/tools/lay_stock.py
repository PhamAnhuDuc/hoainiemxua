"""lay_stock.py (dung chung moi ngach) — tai ANH / VIDEO mien phi ban quyen tu Pexels hoac Pixabay theo file danh sach nen (04-NEN-...),
luu <du an>/anh/<MA>.jpg hoac <MA>.webm va ghi nguon vao anh/nguon.json + out/NGUON-ANH.txt (chung file voi tools/tim_anh.py).
Video doi sang WebM VP9 (khong tieng, 1280 ngang, khung khoa moi giay) de trinh ve tua dung tung khung.

Can khoa API mien phi (dat bien moi truong): PEXELS_API_KEY (https://www.pexels.com/api/) va/hoac PIXABAY_API_KEY (https://pixabay.com/api/docs/).
  python tools/lay_stock.py --project projects/<ten> --list "<04-NEN-<slug>.txt>" [--only P003,N001] [--force]
  python tools/lay_stock.py --project projects/<ten> --webm      doi video tai tay (anh/<MA>.mp4|.mov|.m4v) sang <MA>.webm
  (Tai tay tu trang web cung duoc: dat ten file = ma, vd anh/P003.mp4, roi chay --webm. Nguon tai tay khong tu ghi -> ghi tay vao mo ta.)

File 04-NEN: moi khoi
  ### P003 | V012 | <cum chu neo trong 02-HIENTHI>
  loai: video | anh                     (mac dinh anh)
  tim: autumn persimmon tree old house  (tu khoa tieng Anh; nhieu dong tim: = thu lan luot)
  link: https://www.pexels.com/video/xxx-1234567/   (tuy chon: lay dung file nay; pexels.com hoac pixabay.com)
  nguon: pexels | pixabay | wikimedia   (mac dinh: pexels neu co khoa, khong thi pixabay; wikimedia -> bo qua, dung tools/tim_anh.py)
Chi lay nen KHONG co nguoi lam chu the (license khong cap quyen dung mat nguoi). Xem lai tung file truoc khi xuat ban.
"""
import argparse, json, os, re, subprocess, sys, time, urllib.parse, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tim_anh import credits_txt

UA = 'H2Studio/1.0 (video tool)'
LIC = {'pexels': 'Pexels License', 'pixabay': 'Pixabay Content License'}

def parse_list(path):
    txt = open(path, encoding='utf-8-sig').read(); out = []
    for m in re.finditer(r'^#{2,3}\s*([A-Z]\d{3})\s*\|\s*([^|\n]*)\|\s*(.*?)\s*$\n(.*?)(?=^#{2,3}\s*[A-Z]\d{3}|\Z)', txt, re.M | re.S):
        it = {'id': m.group(1), 'text': m.group(3).strip(), 'q': [], 'link': '', 'kind': 'anh', 'site': ''}
        for line in m.group(4).splitlines():
            k, _, v = line.partition(':'); k, v = k.strip().lower(), v.strip()
            if k == 'tim' and v: it['q'].append(v)
            elif k == 'link': it['link'] = line.split(':', 1)[1].strip()
            elif k == 'loai': it['kind'] = 'video' if v.lower().startswith('vid') else 'anh'
            elif k == 'nguon': it['site'] = v.lower()
        out.append(it)
    return out

def get_json(url, headers=None):
    req = urllib.request.Request(url, headers={'User-Agent': UA, **(headers or {})})
    with urllib.request.urlopen(req, timeout=30) as r: return json.loads(r.read().decode('utf-8'))

def best_video_file(files):  # file mp4 ngang gan 1920 nhat, toi thieu 1280
    ok = [f for f in files if (f.get('width') or 0) >= 1280 and (f.get('width') or 0) >= (f.get('height') or 0)]
    return min(ok or files, key=lambda f: abs((f.get('width') or 0) - 1920)) if (ok or files) else None

# ---------- Pexels: tra ve {url, page, artist, ext}
def pexels(it, key):
    H = {'Authorization': key}; vid = it['kind'] == 'video'
    m = re.search(r'pexels\.com/(?:[a-z-]+/)?(photo|video)/[^/]*?-?(\d+)/?', it['link'] or '')
    if m: items = [get_json(f'https://api.pexels.com/{"videos/videos" if m.group(1) == "video" else "v1/photos"}/{m.group(2)}', H)]; vid = m.group(1) == 'video'
    else:
        items = []
        for q in it['q']:
            u = ('https://api.pexels.com/videos/search?' if vid else 'https://api.pexels.com/v1/search?') + urllib.parse.urlencode({'query': q, 'orientation': 'landscape', 'per_page': 5})
            items = get_json(u, H).get('videos' if vid else 'photos', [])
            if items: break
    if not items: return None
    x = items[0]
    if vid:
        f = best_video_file(x.get('video_files', []))
        return f and {'url': f['link'], 'page': x.get('url', ''), 'artist': (x.get('user') or {}).get('name', ''), 'ext': 'mp4'}
    return {'url': x['src'].get('large2x') or x['src']['original'], 'page': x.get('url', ''), 'artist': x.get('photographer', ''), 'ext': 'jpg'}

# ---------- Pixabay
def pixabay(it, key):
    vid = it['kind'] == 'video'
    m = re.search(r'pixabay\.com/(?:[a-z]{2}/)?(videos|photos)/[^/]*?-(\d+)/?', it['link'] or '')
    base = 'https://pixabay.com/api/videos/?' if (vid or (m and m.group(1) == 'videos')) else 'https://pixabay.com/api/?'
    vid = 'videos' in base
    qs = [{'id': m.group(2)}] if m else [{'q': q, 'per_page': 5, 'safesearch': 'true', **({} if vid else {'image_type': 'photo', 'orientation': 'horizontal'})} for q in it['q']]
    hits = []
    for q in qs:
        hits = get_json(base + urllib.parse.urlencode({'key': key, **q})).get('hits', [])
        if hits: break
    if not hits: return None
    x = hits[0]
    if vid:
        v = x.get('videos', {}); f = v.get('large') if (v.get('large') or {}).get('url') else v.get('medium')
        return f and {'url': f['url'], 'page': x.get('pageURL', ''), 'artist': x.get('user', ''), 'ext': 'mp4'}
    return {'url': x.get('largeImageURL'), 'page': x.get('pageURL', ''), 'artist': x.get('user', ''), 'ext': 'jpg'}

def download(url, dst):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=120) as r: data = r.read()
    if len(data) < 2000: raise RuntimeError('file qua nho')
    open(dst, 'wb').write(data)

def to_webm(src, dst):
    # khung khoa moi 24 khung de tua nhanh; bo tieng; toi da 60 giay
    r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-an', '-t', '60', '-vf', 'scale=1280:-2,fps=24', '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '36',
                        '-row-mt', '1', '-deadline', 'good', '-cpu-used', '5', '-g', '24', dst])
    if r.returncode: raise RuntimeError('ffmpeg khong doi duoc ' + src)

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--project', required=True); ap.add_argument('--list'); ap.add_argument('--webm', action='store_true')
    ap.add_argument('--only', default=''); ap.add_argument('--force', action='store_true')
    a = ap.parse_args(); P = a.project; A = os.path.join(P, 'anh'); os.makedirs(A, exist_ok=True)
    if a.webm:
        n = 0
        for f in sorted(os.listdir(A)):
            stem, ext = os.path.splitext(f)
            if ext.lower() in ('.mp4', '.mov', '.m4v') and re.fullmatch(r'[A-Z]\d{3}', stem.upper()):
                to_webm(os.path.join(A, f), os.path.join(A, stem.upper() + '.webm')); os.remove(os.path.join(A, f)); n += 1; print(f'{stem}: -> {stem.upper()}.webm')
        print(f'Doi {n} video.'); return
    if not a.list: sys.exit('Thieu --list <04-NEN-...> (hoac --webm).')
    keys = {'pexels': os.environ.get('PEXELS_API_KEY', ''), 'pixabay': os.environ.get('PIXABAY_API_KEY', '')}
    nfile = os.path.join(A, 'nguon.json'); src = json.load(open(nfile, encoding='utf-8')) if os.path.exists(nfile) else {}
    only = {x.strip().upper() for x in a.only.split(',') if x.strip()}
    have = {os.path.splitext(f)[0].upper() for f in os.listdir(A)}
    got, miss = 0, []
    for it in parse_list(a.list):
        if (only and it['id'] not in only) or (it['id'] in have and not a.force): continue
        site = it['site'] or ('pixabay' if 'pixabay.com' in it['link'] else 'pexels' if 'pexels.com' in it['link'] else 'pexels' if keys['pexels'] else 'pixabay')
        if site == 'wikimedia': print(f'{it["id"]}: nguon wikimedia -> chay tools/tim_anh.py'); continue
        if not keys.get(site): miss.append(it['id']); print(f'{it["id"]}: thieu khoa {site.upper()}_API_KEY'); continue
        try: c = (pexels if site == 'pexels' else pixabay)(it, keys[site])
        except Exception as e: miss.append(it['id']); print(f'{it["id"]}: loi {site} ({e})'); continue
        if not c: miss.append(it['id']); print(f'{it["id"]}: khong tim thay ({" / ".join(it["q"])})'); continue
        raw = os.path.join(A, f'{it["id"]}.{c["ext"]}')
        try:
            download(c['url'], raw)
            if c['ext'] == 'mp4': to_webm(raw, os.path.join(A, it['id'] + '.webm')); os.remove(raw)
        except Exception as e: miss.append(it['id']); print(f'{it["id"]}: loi tai ({e})'); continue
        src[it['id']] = {'site': site, 'page': c['page'], 'artist': c['artist'], 'license': LIC[site], 'kind': it['kind']}
        json.dump(src, open(nfile, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); got += 1
        print(f'{it["id"]}: {site} {it["kind"]} {c["page"]}'); time.sleep(0.4)
    out, n = credits_txt(P)
    print(f'Tai {got} file. Thieu: {", ".join(miss) or "khong"}. Nguon: {out}. Mo tung file kiem tra (khong nguoi lam chu the, khong logo).')

if __name__ == '__main__': main()
