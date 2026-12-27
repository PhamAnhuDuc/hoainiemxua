"""sua_anh.py (dung chung moi ngach anh that) — tu SUA anh tu lieu / anh minh hoa da tai (tools/tim_anh.py, tools/lay_stock.py)
cho dung kieu the anh tren video: cat vien giay / vien den / dai chu cua ban scan, cat theo khuon mat (chan dung), cat bo khung qua dai,
can mau (tu dong / den trang / sepia / giu nguyen), tang tuong phan nhe, lam net, thu nho. Anh goc giu o anh/goc/ (chay lai bao nhieu lan cung duoc).

  python tools/sua_anh.py --project projects/<ten> [--list "<04-ANH-<slug>.txt>"] [--only P001,P003] [--xem]
  --xem : chi ve anh tong hop anh/_xem.jpg (goc | da sua) de kiem tra, khong sua lai.

Doc them tu file 04 (moi khoi ### P001 | V003 | ...):
  loai: anh | chan-dung        chan-dung -> cat 4:5 quanh khuon mat (OpenCV neu co, khong thi lay phan tren giua)
  tong: tu-dong | goc | den-trang | sepia      (mac dinh tu-dong: anh gan nhu xam -> den trang am; anh mau -> giu mau, can sang)
  cat: tu-dong | giu | 0.1,0.05,0.9,0.8         (giu = khong cat ti le; 4 so = khung x0,y0,x1,y1 theo ti le 0..1 tren anh goc)
  ten / yomi / vai: ten nguoi, cach doc, chuc danh -> ghi input/chan-dung.json + config.json 'people' cho the 'portrait' cua pack
"""
import argparse, glob, json, os, re, shutil, sys
from PIL import Image, ImageOps, ImageFilter, ImageEnhance, ImageChops, ImageDraw
try:
    import numpy as np
except Exception:
    np = None

EXT = ('.jpg', '.jpeg', '.png', '.webp')


def parse_list(path):
    out = {}
    if not path or not os.path.exists(path): return out
    txt = open(path, encoding='utf-8-sig').read()
    for m in re.finditer(r'^#{2,3}\s*([A-Z]\d{3})\s*\|[^\n]*\n(.*?)(?=^#{2,3}\s*[A-Z]\d{3}|\Z)', txt, re.M | re.S):
        it = {}
        for line in m.group(2).splitlines():
            k, _, v = line.partition(':'); k, v = k.strip().lower(), v.strip()
            if k and v: it[k] = v
        out[m.group(1)] = it
    return out


def trim_border(im, thr=28, min_cut=0.01):
    """cat vien dong mau o 4 canh (giay trang scan, khung den, nen xam bao tang). Lap 2 lan cho vien kep."""
    for _ in range(2):
        rgb = im.convert('RGB'); w, h = rgb.size
        corners = [rgb.getpixel((2, 2)), rgb.getpixel((w - 3, 2)), rgb.getpixel((2, h - 3)), rgb.getpixel((w - 3, h - 3))]
        bg = tuple(sorted(c[i] for c in corners)[1] for i in range(3))  # trung vi thap
        # chi cat khi it nhat 3 goc cung mau (vien that), khong thi la anh chup co canh (go, dia...) -> giu nguyen
        if sum(1 for c in corners if sum(abs(c[k] - bg[k]) for k in range(3)) < 45) < 3: return im
        diff = ImageChops.difference(rgb, Image.new('RGB', rgb.size, bg)).convert('L').point(lambda p: 255 if p > thr else 0)
        diff = diff.filter(ImageFilter.MedianFilter(5))
        box = diff.getbbox()
        if not box: return im
        x0, y0, x1, y1 = box
        if x0 / w < min_cut and y0 / h < min_cut and (w - x1) / w < min_cut and (h - y1) / h < min_cut: return im
        if (x1 - x0) < w * 0.45 or (y1 - y0) < h * 0.45: return im  # cat qua nhieu -> nghi ngo, bo qua
        pad = int(min(w, h) * 0.004)
        im = im.crop((max(0, x0 + pad), max(0, y0 + pad), min(w, x1 - pad), min(h, y1 - pad)))
    return im


def text_band(im):
    """ban chan dung cu hay co dai chu / nen vang o day (vd tranh Xavier): tim dong ngang doi mau manh o 25% duoi -> cat bo."""
    if np is None: return im
    a = np.asarray(im.convert('RGB').resize((200, int(200 * im.height / im.width))), dtype=np.float32)
    rows = a.mean(axis=1); H = len(rows); best, cut = 0, None
    for y in range(int(H * 0.72), H - 3):
        d = np.abs(rows[y + 2] - rows[y - 2]).sum()
        if d > best: best, cut = d, y
    if best > 70 and cut:
        return im.crop((0, 0, im.width, int(im.height * cut / H)))
    return im


def find_face(im):
    try:
        import cv2
    except Exception:
        return None
    a = np.asarray(im.convert('L')); sc = 800 / max(a.shape)
    small = cv2.resize(a, (int(a.shape[1] * sc), int(a.shape[0] * sc))) if sc < 1 else a; sc = min(sc, 1)
    best = None
    for name in ('haarcascade_frontalface_default.xml', 'haarcascade_frontalface_alt2.xml', 'haarcascade_profileface.xml'):
        f = os.path.join(getattr(getattr(cv2, 'data', None), 'haarcascades', ''), name)
        if not os.path.exists(f): continue
        cc = cv2.CascadeClassifier(f)
        if cc.empty(): continue
        fs = cc.detectMultiScale(cv2.equalizeHist(small), 1.08, 5, minSize=(int(small.shape[1] * 0.07),) * 2)
        for (x, y, w, h) in fs:
            if best is None or w * h > best[2] * best[3]: best = (x, y, w, h)
        if best is not None: break
    if best is None: return None
    x, y, w, h = best
    return (x / sc, y / sc, w / sc, h / sc)


def crop_aspect(im, ar, cy=0.5, cx=0.5):
    w, h = im.size
    if w / h > ar:
        nw = int(h * ar); x0 = int(max(0, min(w - nw, cx * w - nw / 2))); return im.crop((x0, 0, x0 + nw, h))
    nh = int(w / ar); y0 = int(max(0, min(h - nh, cy * h - nh / 2))); return im.crop((0, y0, w, y0 + nh))


def portrait_crop(im):
    f = find_face(im); w, h = im.size
    if f:
        fx, fy, fw, fh = f; cw = min(w, fw * 3.0); ch = min(h, cw * 1.25); cw = ch / 1.25
        cx, cy = fx + fw / 2, fy + fh / 2 + fh * 0.55  # mat o khoang 38% tu tren
        x0 = max(0, min(w - cw, cx - cw / 2)); y0 = max(0, min(h - ch, cy - ch / 2))
        return im.crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch))), True
    return crop_aspect(im, 0.8, cy=0.42), False


def colorfulness(im):
    if np is None: return 30
    a = np.asarray(im.convert('RGB').resize((160, 160)), dtype=np.float32)
    rg = a[..., 0] - a[..., 1]; yb = 0.5 * (a[..., 0] + a[..., 1]) - a[..., 2]
    return float(np.sqrt(rg.std() ** 2 + yb.std() ** 2) + 0.3 * np.sqrt(rg.mean() ** 2 + yb.mean() ** 2))


def tone(im, mode):
    im = im.convert('RGB')
    if mode == 'goc': return im
    cf = colorfulness(im)
    if mode == 'tu-dong': mode = 'den-trang' if cf < 14 else ('cu' if cf < 30 else 'mau')
    if mode in ('den-trang', 'sepia'):
        g = ImageOps.autocontrast(im.convert('L'), cutoff=1)
        lo, hi = ((26, 24, 22), (246, 243, 236)) if mode == 'den-trang' else ((38, 26, 16), (246, 230, 200))
        return ImageOps.colorize(g, lo, hi)
    im = ImageOps.autocontrast(im, cutoff=0.6, preserve_tone=True) if 'preserve_tone' in ImageOps.autocontrast.__code__.co_varnames else ImageOps.autocontrast(im, cutoff=0.6)
    if mode == 'cu': im = ImageEnhance.Color(im).enhance(0.92)  # tranh / ban in cu: giu mau, bot choi
    else: im = ImageEnhance.Color(im).enhance(0.95)
    return ImageEnhance.Contrast(im).enhance(1.04)


def process(src, it):
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB'); info = {}
    cat = it.get('cat', 'tu-dong'); loai = it.get('loai', 'anh')
    m = re.match(r'^\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*$', cat)
    if m:
        x0, y0, x1, y1 = map(float, m.groups()); w, h = im.size; im = im.crop((int(x0 * w), int(y0 * h), int(x1 * w), int(y1 * h))); info['cat'] = 'tay'
    elif cat != 'giu':
        im = trim_border(im)
        if loai.startswith('chan'):
            im = text_band(im); im, face = portrait_crop(im); info['mat'] = face
        else:
            ar = im.width / im.height
            if ar > 2.0: im = crop_aspect(im, 2.0)       # binh phong / tranh cuon qua dai -> cat giua
            elif ar < 0.62: im = crop_aspect(im, 0.7, cy=0.4)
    im = tone(im, it.get('tong', 'tu-dong'))
    long = 1200 if loai.startswith('chan') else 1600
    if max(im.size) > long: im.thumbnail((long, long), Image.LANCZOS)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=55, threshold=2))
    info.update({'w': im.width, 'h': im.height, 'loai': loai})
    return im, info


def contact(P, ids):
    cells = []
    for i in ids:
        g = sorted(glob.glob(os.path.join(P, 'anh', 'goc', i + '.*'))); s = os.path.join(P, 'anh', i + '.jpg')
        if not os.path.exists(s): continue
        a = Image.open(g[0]).convert('RGB') if g else Image.new('RGB', (10, 10)); b = Image.open(s).convert('RGB')
        a.thumbnail((300, 260)); b.thumbnail((300, 260)); cells.append((i, a, b))
    if not cells: return None
    W, cols = 640, 3; rows = (len(cells) + cols - 1) // cols
    sh = Image.new('RGB', (W * cols, rows * 300), '#1d1d22'); d = ImageDraw.Draw(sh)
    for k, (i, a, b) in enumerate(cells):
        x, y = (k % cols) * W, (k // cols) * 300
        sh.paste(a, (x + 10, y + 30)); sh.paste(b, (x + 330, y + 30)); d.text((x + 10, y + 8), f'{i}  goc -> da sua', fill='#ffd84a')
    out = os.path.join(P, 'anh', '_xem.jpg'); sh.save(out, quality=85); return out


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--project', required=True); ap.add_argument('--list'); ap.add_argument('--only', default='')
    ap.add_argument('--xem', action='store_true'); a = ap.parse_args()
    P = a.project; A = os.path.join(P, 'anh'); G = os.path.join(A, 'goc'); os.makedirs(G, exist_ok=True)
    meta = parse_list(a.list); only = {x.strip() for x in a.only.split(',') if x.strip()}
    files = [f for f in sorted(glob.glob(os.path.join(A, '*'))) if f.lower().endswith(EXT) and re.match(r'^[A-Z]\d{3}$', os.path.splitext(os.path.basename(f))[0])]
    ids = sorted({os.path.splitext(os.path.basename(f))[0] for f in files} | {os.path.splitext(os.path.basename(f))[0] for f in glob.glob(os.path.join(G, '*'))})
    if only: ids = [i for i in ids if i in only]
    if a.xem: print('Anh tong hop:', contact(P, ids)); return
    done = {}; fp = os.path.join(A, 'sua.json')
    if os.path.exists(fp): done = json.load(open(fp, encoding='utf-8'))
    people = {}
    for i in ids:
        g = sorted(glob.glob(os.path.join(G, i + '.*')))
        cur = [f for f in files if os.path.splitext(os.path.basename(f))[0] == i]
        # anh moi tai ve (lan dau, hoac tai lai bang tim_anh --force) -> chuyen vao goc/ thay anh goc cu
        fresh = [f for f in cur if not g or abs(os.path.getmtime(f) - done.get(i, {}).get('mt', -1)) > 1]
        if fresh:
            for f in g: os.remove(f)
            dst = os.path.join(G, os.path.basename(fresh[0])); shutil.move(fresh[0], dst); g = [dst]
        if not g: continue
        for f in glob.glob(os.path.join(A, i + '.*')):
            if f.lower().endswith(EXT): os.remove(f)
        it = meta.get(i, {})
        try:
            im, info = process(g[0], it)
        except Exception as e:
            print(f'{i}: LOI sua anh ({e}) -> dung anh goc'); shutil.copy(g[0], os.path.join(A, i + os.path.splitext(g[0])[1])); continue
        out = os.path.join(A, i + '.jpg'); im.save(out, quality=90); info['mt'] = os.path.getmtime(out); done[i] = info
        if it.get('ten'): people[i] = {'name': it['ten'], 'yomi': it.get('yomi', ''), 'role': it.get('vai', '')}
        print(f"{i}: {info['w']}x{info['h']} {info['loai']}" + (' (tim thay mat)' if info.get('mat') else ' (khong thay mat -> cat phan tren)' if info.get('mat') is False else ''))
    json.dump(done, open(fp, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    if people:
        f = os.path.join(P, 'input', 'chan-dung.json'); os.makedirs(os.path.dirname(f), exist_ok=True)
        cur = json.load(open(f, encoding='utf-8')) if os.path.exists(f) else {}; cur.update(people)
        json.dump(cur, open(f, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        cf = os.path.join(P, 'config.json')  # pack chizu doc cfg.people de dien san bang ten the 'portrait'
        if os.path.exists(cf):
            c = json.load(open(cf, encoding='utf-8')); c['people'] = {**c.get('people', {}), **cur}
            json.dump(c, open(cf, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('Anh tong hop de kiem tra:', contact(P, ids))


if __name__ == '__main__':
    main()
