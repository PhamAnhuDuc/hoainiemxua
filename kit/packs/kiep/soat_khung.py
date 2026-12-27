# soat_khung.py — do khung TRONG trong ban MP4 da xuat.
#
# Vi sao can: blackdetect chi bat khung DEN. Khi render ca tap lien mach, co luc trinh duyet
# ve hut, ra mot mang mau phang (nuoc, troi, hoac mot cay coc khong lo che het khung). Khung do
# khong den, khong toi, nen moi phep do do sang deu cho qua. Tap 03 tung lot 17 giay nhu vay.
#
# Cach do: lay 1 khung moi giay, cat bo dai phu de, do TI LE DIEM CO BIEN (edge density).
# Canh that luon co vien but nau nen ti le nay cao; mang mau phang thi gan 0.
#
#   python packs/kiep/soat_khung.py --video out/abc.mp4 [--nguong 0.055] [--anh]
#
# Ket qua: in tung doan trong theo phut:giay. Co --anh thi ghep mot to anh cac khung do.
import argparse, glob, os, subprocess, sys, tempfile, warnings
warnings.filterwarnings('ignore')
sys.stdout.reconfigure(encoding='utf-8', errors='replace')
from PIL import Image, ImageFilter

FF = os.environ.get('FFMPEG_DIR', 'D:/EDIT VIDEO CLAUDE/TOOLS/ffmpeg/ffmpeg-9.0.2-full_build/bin')
ffmpeg = os.path.join(FF, 'ffmpeg.exe') if os.path.isdir(FF) else 'ffmpeg'

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--video', required=True)
    ap.add_argument('--nguong', type=float, default=0.055, help='duoi muc nay coi la khung trong')
    ap.add_argument('--anh', action='store_true', help='ghep to anh cac khung trong')
    a = ap.parse_args()

    tmp = tempfile.mkdtemp(prefix='soatkhung')
    # cat 18% duoi de bo phu de — chu trang tren nen toi tao ra rat nhieu bien gia
    subprocess.run([ffmpeg, '-v', 'error', '-i', a.video, '-vf',
                    'fps=1,crop=iw:ih*0.82:0:0,scale=192:-1', os.path.join(tmp, 'f%05d.jpg'), '-y'], check=True)

    xau = []
    fs = sorted(glob.glob(os.path.join(tmp, 'f*.jpg')))
    for f in fs:
        t = int(os.path.basename(f)[1:6]) - 1
        im = Image.open(f).convert('L')
        d = list(im.filter(ImageFilter.FIND_EDGES).getdata())
        bien = sum(1 for v in d if v > 24) / len(d)
        if bien < a.nguong:
            xau.append((t, round(bien, 4)))

    print(f'Quet {len(fs)} giay · nguong {a.nguong}')
    if not xau:
        print('Khong co khung trong.')
        return 0
    doan = []
    for t, b in xau:
        if doan and t - doan[-1][1] <= 2:
            doan[-1][1] = t; doan[-1][2] = min(doan[-1][2], b)
        else:
            doan.append([t, t, b])
    print(f'CO {len(xau)} khung trong, {len(doan)} doan:')
    for s, e, b in doan:
        print(f'  {s//60:02d}:{s%60:02d} - {e//60:02d}:{e%60:02d}  ({e-s+1} giay, bien={b})')
    if a.anh:
        ds = [os.path.join(tmp, f'f{t+1:05d}.jpg') for t, _ in xau[:24]]
        lst = os.path.join(tmp, 'ds.txt')
        open(lst, 'w').write(''.join(f"file '{p}'\n" for p in ds))
        out = os.path.splitext(a.video)[0] + '_khungtrong.jpg'
        subprocess.run([ffmpeg, '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lst,
                        '-filter_complex', f'tile=6x{max(1,(len(ds)+5)//6)}', out, '-y'])
        print('To anh:', out)
    print('\nKhung trong thuong la loi RENDER, khong phai loi canh: dung lai rieng doan do')
    print('bang --from/--to de kiem. Neu dung rieng ra hinh dung thi ha --moi-sau xuong 400.')
    return 1

sys.exit(main())
