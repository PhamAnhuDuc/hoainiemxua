# -*- coding: utf-8 -*-
"""them_dong.py — rai CHUYEN DONG MAY va CHUYEN CANH cho ca tap.

LUAT CUA KENH (bat buoc, xem references/tu-lieu-hinh.md):
  1. Moi canh deu phai co chuyen dong may. Khong canh nao de may dung yen.
  2. Khong dung lien hai canh cung mot kieu may — cat se bi giat.
  3. Kieu may phai hop nghia cau doc: tien cong thi day toi, rut lui thi lui ra,
     quet mot dam dong hay mot ham doi thi lia ngang, suy ngam thi lui cham.
  4. Canh dai hon 4 giay ma co nguoi dung yen thi nguoi phai doi tu the giua canh.
  5. Doi boi canh thi chuyen canh bang 'dip'; mo dau va ket bang 'fade'; con lai cat thang.

Chay:  python packs/kiep/them_dong.py --hinh <03-HINH.json> --voice <02-VOICE.txt>
       them --thu de chi xem, khong ghi.
"""
import json, io, re, sys, argparse, unicodedata

def bo_dau(s):
    return ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn')

R = lambda p: re.compile(p)
TIEN  = R(r'tien cong|tien vao|tien xuong|tien ra|xung|truy kich|duoi|tan cong|phan cong|bung no|ap sat|keo sang|do bo|vay')
LUI   = R(r'rut lui|rut chay|rut khoi|thao chay|bo chay|lui binh|roi khoi|rut ve|tan ra|chim|tan vo|that bai|mat|chet|qua doi|hi sinh')
QUET  = R(r'ham doi|doan thuyen|dai quan|luc luong|hang ngu|doi hinh|khap|moi noi|ca nuoc|hang van|hang nghin|doan quan|tran dia|bai coc')
NGAM  = R(r'toi hieu|toi biet|toi nghi|dieu quan trong|neu|gia nhu|co the|chi mong|khong can|van muon|bai hoc|y chi|long dan|\?$')
LEN   = R(r'thanh|cung|dien|nui|co|troi|cao|vua|hoang de|ngoi bau|tuong dai|chan dung')

# kieu may hop voi tung nhom nghia
NHOM = [(TIEN, ['day', 'phai']), (LUI, ['lui', 'trai']), (QUET, ['trai', 'phai']),
        (NGAM, ['lui', 'len']), (LEN, ['len', 'day'])]
MOI = ['day', 'lui', 'trai', 'phai', 'len']

ap = argparse.ArgumentParser()
ap.add_argument('--hinh', required=True); ap.add_argument('--voice', required=True)
ap.add_argument('--thu', action='store_true')
A = ap.parse_args()

H = json.load(io.open(A.hinh, encoding='utf-8'))
L = [l.strip().rstrip('|').strip() for l in io.open(A.voice, encoding='utf-8') if l.strip()]
cau = lambda d: L[d - 1] if 1 <= d <= len(L) else ''

canh = H['canh']
# tu the noi tiep: dung im -> cu dong nho, cho nhan vat song
DOI_THE = {'chongnanh': 'chithang', 'chithang': 'chongnanh', 'camgiao': 'camgiaolac', 'camgiaolac': 'camgiao',
  'camguomlac': 'chithang', 'camvanthuong': 'chithang', 'vacco': 'tungho', 'chapbung': 'cuichao',
  'chapsau': 'chapbung', 'trangnghiem': 'chapbung', 'quyhang': 'gucnga', 'nganhgiao': 'damgiao',
  'bancung': 'nemlao', 'nemlao': 'bancung', 'cheokhien': 'chekhien', 'chekhien': 'damgiao',
  'danhtrong': 'danhtrong', 'cheothuyen': 'cheothuyen', 'tungho': 'vacco', 'di': 'di'}
DOI_BC = {'quyet': 'quyet_sat', 'quyet_sat': 'quyet', 'binhthan': 'trangnghiem', 'trangnghiem': 'binhthan',
  'buon': 'thuong', 'thuong': 'buon', 'so': 'kinhhoang', 'kinhhoang': 'so', 'met': 'buon',
  'ngaonghe': 'lanhlung', 'lanhlung': 'ngaonghe', 'khangkhai': 'vui', 'vui': 'khangkhai', 'gian': 'uatuc'}
# ho boi canh: chi mo chuyen canh khi nhay giua hai ho khac nhau
HO = {}
for _t, _ds in [('tran', 'chientruong daiquan quanai trailinh doanhtran deo chilang'),
                ('thuy', 'tranthuy bachdang hamdoi bencangtran thuyenbao baisong haucan bocamcoc'),
                ('trieu', 'dienhong cungtran cungvua congthanhtran'),
                ('dan', 'ruonglua conglang langque chayloan kechotran langchai langtran'),
                ('do', 'dohoa canmat cantay canvat')]:
    for _x in _ds.split(): HO[_x] = _t
cuoi_dip = -9
truoc_may, truoc_canh, n_may, n_in, n_the = None, None, 0, 0, 0
for i, c in enumerate(canh):
    t = bo_dau(cau(c.get('d', 0)))
    # --- 1..3. chon kieu may theo nghia, tranh lap lien ke
    uu = []
    for rx, ds in NHOM:
        if rx.search(t): uu += ds
    uu += MOI
    chon = next((m for m in uu if m != truoc_may), 'day')
    if c.get('may') in (None, 'yen'):
        c['may'] = chon; n_may += 1
    truoc_may = c['may'] if isinstance(c['may'], str) else truoc_may

    # --- 4. canh co nguoi dung yen thi phai doi tu the giua canh (khong dung im chop mat)
    ng = [n for n in (c.get('nguoi') or []) if not n.get('dam') and not n.get('vat') and not n.get('con')]
    for n in ng:
        if n.get('den') or n.get('khi') or n.get('kieu'):
            continue
        the0, bc0 = n.get('the'), n.get('bc')
        tiep = DOI_THE.get(the0)
        if tiep or bc0:
            q = {'at': 1.6}
            if tiep: q['the'] = tiep
            if bc0 and DOI_BC.get(bc0): q['bc'] = DOI_BC[bc0]
            if len(q) > 1:
                n['khi'] = [q]; n_the += 1

    # --- 5. chuyen canh: chi mo khi DOI HAN khung canh (khac ho boi canh), dau/cuoi thi fade
    nay = c.get('canh') or c.get('kieu') or c.get('tpl')
    if 'in' not in c:
        if i == 0 or i == len(canh) - 1:
            c['in'] = {'type': 'fade', 'dur': 0.8}; n_in += 1
        elif HO.get(nay) and HO.get(truoc_canh) and HO[nay] != HO[truoc_canh] and i - cuoi_dip >= 4:
            c['in'] = {'type': 'dip', 'dur': 0.5}; n_in += 1; cuoi_dip = i
    truoc_canh = nay

print(f'may: them {n_may} canh · chuyen canh: them {n_in} canh · doi tu the: {n_the} nguoi')
if not A.thu:
    json.dump(H, io.open(A.hinh, 'w', encoding='utf-8', newline=''), ensure_ascii=False, indent=1)
    print('da ghi', A.hinh)
