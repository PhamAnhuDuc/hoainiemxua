# -*- coding: utf-8 -*-
"""soat_hinh.py — ra soat khop LOI DOC vs HINH truoc khi dung.
Luat goc (cach cac kenh tai lieu lam): cau doc nhac den cai gi thi hinh phai cho thay dung cai do.
Hinh trang tri (can canh do vat / can tay) la lua chon YEU NHAT: chi dung cho cau khong neu
nguoi, noi chon hay su kien. Canh co dam dong moi dien ta duoc "quan doi", "dan chung".

Chay:  python packs/kiep/soat_hinh.py --hinh <03-HINH.json> --voice <02-VOICE.txt>
Tra ve ma 1 neu con loi, de khong dung nham ban sai.
"""
import sys, os, json, re, glob, argparse

try:
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    sys.stderr.reconfigure(encoding='utf-8', errors='replace')
except Exception:
    pass

def R(p):
    return re.compile(p, re.I)

YEU = {'canvat', 'cantay'}          # hinh trang tri
DOHOA_OK = {'dohoa'}

# ---- ho boi canh: ten canh -> cac nhom no thuoc ve ----
HO = {
    'tran_bo':   {'chientruong', 'daiquan', 'quanai', 'trailinh', 'doanhtran', 'deo', 'chilang',
                  # vo hiep: cho tu hop dong nguoi cua cac mon phai (them o tap 06)
                  'sonmon', 'luankiem', 'dinhgiaophai', 'sanluyenvo', 'ngudaison'},
    'tran_thuy': {'tranthuy', 'bachdang', 'hamdoi', 'bencangtran', 'thuyenbao', 'baisong', 'haucan', 'bocamcoc',
                  'daothan'},
    'coc':       {'bocamcoc', 'bachdang'},
    'haucan':    {'haucan', 'bencangtran', 'thuyenbao'},
    # haucan va bencangtran deu la canh song nuoc co thuyen
    'trieu':     {'dienhong', 'cungtran', 'cungvua', 'congthanhtran',
                  # cung dinh Trung Quoc / nuoc ngoai (them o tap 04)
                  'sancungminh', 'thuphong', 'daiden', 'phongminh', 'nguthien', 'cungnga',
                  # them o tap 05: dien thiet trieu, hanh lang cung, nha lao vuong phu nha Thanh
                  'trongdien', 'hanhlang', 'laothanh'},
    'dan':       {'ruonglua', 'conglang', 'langque', 'chayloan', 'kechotran', 'langchai',
                  'ngominh', 'kyvien', 'tuulau', 'daohoa',
                  # vo hiep (them o tap 06)
                  'khachdiem', 'ngotruc', 'rungtruc', 'tieucuc'},
    'thanh':     {'congthanhtran', 'kechotran', 'cungtran', 'dienhong',
                  'sancungminh', 'ngominh', 'daothan',
                  # them o tap 05
                  'trongdien', 'thuphong', 'quanai',
                  # vo hiep: son mon, dinh giao phai, tieu cuc deu la cho co tuong thanh (them o tap 06)
                  'sonmon', 'dinhgiaophai', 'tieucuc', 'luankiem', 'ngudaison'},
}
# boi canh mang dang thoi Nguyen — cam dung cho tap nha Tran
# Ban do chi duoc thay cho canh thuc o nhung cau noi ve THE TRAN va HUONG QUAN.
# Cau ta mot thu nhin thay duoc (coc go nhô len, thuyen chay, nguoi an mung) thi phai co canh that.
MAP_OK = {'tien cong', 'rut lui', 'quy mo quan'}
CAM_NIENDAI = {'congthanh', 'kecho', 'thuongcang', 'langvua'}

# boi canh TU NO da ve san hang tram quan / ca ham doi -> khong doi them dam dong
CANH_DONG = {'daiquan', 'hamdoi', 'tranthuy'}

# cau suy ngam / ket luan: noi ve y nghia, khong ta su kien -> duoc phep dung hinh tinh
SUYNGAM = R(r'tôi (hiểu|biết|nghĩ|mong|muốn|vẫn|không thể|chỉ)|điều quan trọng|ý chí|danh dự|không thuộc về|'
            r'mục đích|nếu được|hậu thế|lịch sử mới|khoan thư|sức dân|bài học|có lẽ|giá như|'
            r'không chịu khuất phục|không thể tồn tại|chỉ biết|vẫn muốn|làm thế nào|\?$')


# ---- bang luat: (mo ta, regex cau doc, yeu cau) ----
# yeu cau: ho = phai thuoc mot trong cac ho nay; nguoi = so nguoi it nhat (dam tinh theo n);
#          cam_yeu = True thi khong duoc dung can vat / can tay; the = tu the bat buoc co mot trong so
LUAT = [
    # 'rút lui khỏi triều đình / quan trường' la tu quan, khong phai rut quan
    ('rut lui',      R(r'(?:rút lui|rút chạy|rút khỏi|rút về)(?! êm đẹp khỏi triều đình)(?!.{0,20}(?:quan trường|triều đình|giang hồ))|rút quân|lui binh|bỏ chạy'),
     dict(ho=['tran_bo', 'tran_thuy'], nguoi=8, cam_yeu=True,
          the={'di', 'chay', 'met', 'vacco', 'gucnga', 'thoituva', 'quyhang', 'quygoi'})),
    ('tien cong',    R(r'phản công|tiến công|truy kích|xung trận|dấy binh|tấn công|đánh úp|giao chiến|bùng nổ|truy đuổi|đuổi đánh|đuổi giết|tiến vào|kéo sang|tiến xuống|tiến ra|công phá|bao vây'),
     dict(ho=['tran_bo', 'tran_thuy', 'thanh'], nguoi=10, cam_yeu=True,
          the={'xungphong', 'damgiao', 'nganhgiao', 'chekhien', 'bancung', 'nemlao', 'chay', 'cheothuyen', 'phonglao'})),
    # 'bắt sống' chi tinh khi KHONG phai minh bi bat ('tôi bị ... bắt sống' la bi bat, khong phai thang);
    # 'giữ được' phai di voi muc tieu quan su, khong phai 'giữ được cái mạng'
    ('thang tran',   R(r'thắng lợi|chiến thắng|giải phóng|đánh tan(?=\s+(?:qu[âa]n|gi[ặa]c|đ[ạa]o|đ[ộo]i|ph[òo]ng tuy[ếe]n|th[ếe] tr[ậa]n|v[òo]ng v[âa]y|li[êe]n qu[âa]n|thu[ỷy] qu[âa]n|t[áa]c))|chiến công|khuất phục|(?<!bị )(?<!bị ai )bắt sống|giữ được (?:thành|nước|đất|biên cương|phòng tuyến|trận địa)|bảo vệ được (?:thành|nước|đất|biên cương)'),
     dict(ho=['tran_bo', 'tran_thuy', 'thanh', 'dan'], nguoi=8, cam_yeu=True,
          the={'tungho', 'vacco', 'hohich', 'dongthanh', 'quyhang', 'quygoi', 'gucnga', 'hanhoan'})),
    ('thuy quan',    R(r'thuỷ quân|thủy quân|chiến thuyền|hạm đội|đoàn thuyền|thuyền chiến|trên biển|mặt sông'),
     dict(ho=['tran_thuy'], cam_yeu=True)),
    ('hau can',      R(r'lương thực|lương thảo|hậu cần|thuyền lương|kho thóc|tiếp tế|vận chuyển lương'),
     dict(ho=['haucan'], cam_yeu=True)),
    ('bai coc',      R(r'cọc gỗ|bãi cọc|đóng cọc|trận địa thuỷ chiến|trận địa thủy chiến|nước rút'),
     dict(ho=['coc'], cam_yeu=True)),
    ('trieu dinh',   R(r'triều đình|hội nghị|Diên Hồng|thiết triều'),
     dict(ho=['trieu'], cam_yeu=True, nhuong=True)),
    ('quy mo quan',  R(r'lực lượng lớn|huy động|đạo quân|binh lực|quân đội.*(lớn|hùng mạnh)|hàng vạn (quân|binh)|đại quân'),
     dict(ho=['tran_bo', 'tran_thuy'], nguoi=12, cam_yeu=True)),
    ('nhan dan',     R(r'nhân dân|người dân|dân chúng|làng mạc|rời bỏ nhà cửa'),
     dict(ho=['dan'], nguoi=8, cam_yeu=True)),
]

def doc_nguoi(c):
    """tra ve (so nguoi, tap tu the, co hieu ung tran khong)"""
    n = 0; the = set(); hu = False
    for x in (c.get('nguoi') or []):
        if isinstance(x, str):
            n += 1; continue
        if x.get('dam'):
            d = x['dam']; n += int(d.get('n') or 0)
            t = d.get('the') or []
            the |= set(t if isinstance(t, list) else [t])
        elif x.get('vat'):
            if x['vat'] in ('muaten', 'khoilua', 'buitran', 'rronggiao', 'tranSong', 'doithuyen', 'cosoaitran'):
                hu = True
        else:
            n += 1
            if x.get('the'): the.add(x['the'])
    return n, the, hu

# ---- LUAT LOGIC HINH <-> NOI DUNG (them sau tap 04) ----
# Loi doc nhac toi hanh dong manh thi KHONG duoc minh hoa bang can tay / can vat dung yen.
DONG_MANH = re.compile(
    r'(chém\s+(?:bừa|một|xuống|tới)|đâm\s+(?:tới|vào|lén|một)|bóp cổ|lao\s+(?:vào|tới|thẳng)|'
    r'xông\s+(?:vào|tới|ra)|quỳ\s+(?:rạp|xuống|sụp)|vật\s+nhau|ôm\s+(?:lấy|chầm)|'
    r'ngã\s+(?:xuống|lăn)|đổ\s+(?:xuống|gục)|tắt thở|dập đầu|nhảy\s+(?:xổ|vào|lên))',
    re.I)
# Cau dang MO TA mot do vat thi can vat la dung, du trong cau co dong tu manh.
TA_VAT = re.compile(r'\b(một|cái|chiếc|thanh|con|món|bộ|tấm|cuốn|pho)\s+\S+', re.I)
# Cau ke ve NGUOI thi canh phai co nguoi.
CO_NGUOI = re.compile(
    r'\b(tôi|hắn|lão|cậu|cô|bà|ông|chúng|họ|đám|cả bọn|mọi người|quân|lính|dân|'
    r'vua|hoàng đế|thái hậu|công chúa|sư phụ|huynh đệ|giáo chúng)\b', re.I)
# Ten vat <-> chu trong loi doc: can vat chi dung khi loi THAT SU nhac toi vat do.
VAT_TU = {
    'anbac': ['ấn', 'quan', 'chức'], 'anchuong': ['ấn', 'chuông'], 'bandoda': ['bản đồ', 'kho báu'],
    'baoy': ['bảo y', 'áo giáp', 'áo'], 'batsu': ['bát', 'thuốc', 'uống'],
    'chuythu': ['chủy thủ', 'dao', 'đâm', 'chém'], 'guongdong': ['gương'],
    'hoaphao': ['pháo', 'đại bác', 'nã'], 'holoruou': ['rượu', 'bầu'],
    'kiemtua': ['kiếm', 'gươm', 'danh tiếng', 'sức lực'], 'kinhchuong': ['kinh', 'chương', 'bộ kinh'],
    'kinhthu': ['sách', 'kinh', 'thư', 'bảo điển', 'bí kíp', 'pho'], 'luocgo': ['lược', 'chải'],
    'ngocboi': ['ngọc', 'bội'], 'tayao': ['tay áo', 'ống tay'],
    'thebai': ['thẻ', 'bài'], 'tienxau': ['tiền', 'bạc', 'lượng', 'vàng'],
    'xucxac': ['xúc xắc', 'bạc', 'đánh bạc', 'gieo', 'cờ bạc'],
}

# ---- LUAT LOGIC 5 (them sau tap 05): LOI GOI TEN MOT DO VAT -> HINH PHAI CHO THAY CHINH DO VAT DO ----
# Nguoi xem tap 05 chi ra: cau "chinh tam bao y nay la thu cau quy hon moi chuc tuoc" lai minh hoa
# bang mot ban tay nam lai. Ban tay KHONG thay duoc cai ao. Cung the, cai an khong thay duoc cuon
# kinh, con dao khong thay duoc tam ban do.
# Chi liet ke nhung cum tu GOI DUNG TEN mot do vat, khong lay tu chung chung ('ao', 'dao', 'tien'),
# de bo nay khong bat nham.
VAT_RO = {
    'baoy':        [r'b[ảa]o y', r'[áa]o gi[áa]p', r'[áa]o t[ơo] v[àa]ng', r'gi[áa]p t[ơo]'],
    'chuythu':     [r'ch[ủu]y th[ủu]'],
    'xucxac':      [r'x[úu]c x[ắa]c'],
    'bandoda':     [r'b[ảa]n đ[ồo]', r'kho b[áa]u'],
    'kinhchuong':  [r'ch[ươu]ng kinh', r'b[ộo] kinh', r'quy[ểe]n kinh', r'T[ứu] Th[ậa]p Nh[ịi] Ch[ươu]ng Kinh'],
    'kinhthu':     [r'cu[ốo]n s[áa]ch', r'pho s[áa]ch'],
    'thutrien':    [r'b[ứu]c th[ưu]', r'm[ậa]t th[ưu]', r't[ờo] ch[ỉi]'],
    'anbac':       [r'[ấa]n t[íi]n', r'[ấa]n son'],
    'thebai':      [r'th[ẻe] b[àa]i', r'l[ệe]nh b[àa]i'],
    'ngocboi':     [r'ng[ọo]c b[ộo]i'],
    'guongdong':   [r'g[ươu][ơo]ng đ[ồo]ng', r't[ấa]m g[ươu][ơo]ng'],
    'holoruou':    [r'b[ầa]u r[ượu][ợo]u', r'h[ồo] l[ôo]'],
    'hoaphao':     [r'đ[ạa]i b[áa]c', r'h[ỏo]a ph[áa]o', r's[úu]ng th[ầa]n c[ôo]ng'],
    'kiemtua':     [r'thanh ki[ếe]m', r'thanh g[ươu][ơo]m', r'tr[ưu][ờo]ng ki[ếe]m'],
    'tayao':       [r'[ốo]ng tay [áa]o'],
    'tienxau':     [r'x[âa]u ti[ềe]n', r'n[éé]n b[ạa]c', r'l[ạa]ng b[ạa]c'],
    'nonla':       [r'n[óo]n l[áa]'],
    'luocgo':      [r'c[áa]i l[ượu][ợo]c', r'l[ượu][ợo]c g[ỗo]'],
    'daynut':      [r'd[âa]y n[úu]t', r'n[úu]t th[ắa]t(?!\s+v[ềe])'],
    # them o tap 06 (vo hiep Kim Dung)
    'nhacpho':     [r'b[ảa]n nh[ạa]c', r'nh[ạa]c ph[ổo]'],
    'aocasa':      [r'[áa]o c[àa] sa', r'c[àa] sa'],
    'kimtheu':     [r'kim th[êe]u', r'chi[ếe]c kim', r'c[âa]y kim'],
}
VAT_RO_RX = {v: re.compile('|'.join(p), re.I) for v, p in VAT_RO.items()}
# Ban tay nao TU NO da cam dung mon do do thi khong tinh la lech.
TAY_CAM = {
    'namguomthuanthien': 'kiemtua', 'camriu': 'riu', 'camvanthuong': 'gayvanthuong',
    'namgay': 'gayvanthuong', 'vuotlongngong': 'longngong', 'camchen': 'coctran',
    'rottra': 'coctran', 'rotdongnong': 'coctran', 'nangbat': 'batsu', 'batan': 'anbac',
    'but': 'butnghien', 'vietbinhngo': 'butnghien', 'luoc': 'luocgo', 'tranghat': 'tranghat',
    'traothu': 'thutrien', 'khau': 'vongkimco', 'dua': 'duahau', 'namchuoi': 'namcom',
}

def soat(hinh, loi):
    L = [l.strip().rstrip('|').strip() for l in open(loi, encoding='utf-8') if l.strip()]
    H = json.load(open(hinh, encoding='utf-8'))
    loi_ds = []; nhac = []; canh_goc = {}; may_truoc = None
    # mot cau co the duoc minh hoa bang NHIEU canh (vd cau ghep hai ve).
    # Gom truoc de biet trong cung mot khoi da co canh nao dung ho chua.
    ten_theo_d = {}
    for c in H['canh']:
        if (c.get('tpl') or 'canh') == 'canh' and c.get('canh'):
            ten_theo_d.setdefault(c.get('d'), set()).add(c['canh'])
    for c in H['canh']:
        d = c.get('d'); t = L[d - 1] if 0 < d <= len(L) else ''
        tpl = c.get('tpl') or 'canh'; ten = c.get('canh') or ''
        n, the, hu = doc_nguoi(c)
        tag = f"canh {d:3d}"

        if tpl == 'dohoa' and (c.get('kieu') or '') in ('bando', 'bandotran'):
            # LUAT KENH: moi ban do hinh chu S cua Viet Nam phai co ca Hoang Sa va Truong Sa.
            # Ham bando tu ve khung phu khi quan dao ra ngoai khung, nen chi can canh bao khi
            # ai do tat no di hoac dung do hoa ban do khac.
            if c.get('khongQuanDao'):
                loi_ds.append(f"{tag} BAN DO: da tat Hoang Sa / Truong Sa — ban do Viet Nam phai co ca hai")

        # LUAT LOGIC 1: nhan ten phai chi dung nguoi.
        # Canh co tu 2 nguoi tro len ma nhan ten khong khai "nguoi" thi no chi vao nguoi dau tien,
        # rat de chi sai (vd nhan "Song Nhi" lai tro vao Vi Tieu Bao).
        ds_ng = c.get('nguoi') or []
        for ch in (c.get('chu') or []):
            if not isinstance(ch, dict):
                continue        # canh do hoa: 'chu' la chu tren giay, khong phai lop nhan
            if ch.get('k') == 'nhan' and len(ds_ng) > 1 and 'nguoi' not in ch:
                loi_ds.append(f"{tag} NHAN TEN: '{ch.get('s')}' khong khai 'nguoi' trong canh co {len(ds_ng)} nguoi — se chi vao nguoi dau tien")

        # LUAT LOGIC 2: loi noi hanh dong manh thi phai thay hanh dong, khong duoc can tay / can vat.
        if tpl in ('cantay', 'canvat') and DONG_MANH.search(t) and not TA_VAT.search(t):
            tu = DONG_MANH.search(t).group(0)
            loi_ds.append(f"{tag} TINH VAT: loi noi \'{tu}\' ma hinh chi la {tpl} dung yen: \"{t[:46]}\"")

        # LUAT LOGIC 3: can vat phai la vat ma loi doc that su nhac toi.
        if tpl == 'canvat':
            vat = c.get('vat') or ''
            tu_can = VAT_TU.get(vat)
            # vat xuyen phim duoc phep xuat hien o moc va o ket du loi khong nhac ten no
            if tu_can and vat != (H.get('vatXuyen') or '') and not any(k in t.lower() for k in tu_can):
                nhac.append(f"{tag} can vat '{vat}' ma loi khong nhac toi no: \"{t[:44]}\" — xem co dung khong")

        # LUAT LOGIC 5: loi goi dung ten mot do vat thi hinh phai cho thay chinh do vat do.
        if tpl in ('cantay', 'canvat'):
            goi = [v for v, rx in VAT_RO_RX.items() if rx.search(t)]
            # vat xuyen phim duoc phep xuat hien o bat cu dau, do la viec cua no
            if goi and c.get('vat') == (H.get('vatXuyen') or ''):
                goi = []
            if goi:
                dang = c.get('vat') if tpl == 'canvat' else TAY_CAM.get(c.get('can') or '')
                if dang not in goi:
                    cho = 'can ban tay \'%s\'' % (c.get('can') or '?') if tpl == 'cantay' \
                        else "can vat '%s'" % (c.get('vat') or '?')
                    loi_ds.append(f"{tag} SAI VAT: loi goi ten '{goi[0]}' ma hinh la {cho} — "
                                  f"phai cho thay chinh mon do do: \"{t[:46]}\"")

        # LUAT LOGIC 4: cau ke ve nguoi thi canh phai co nguoi.
        # CANH_DONG tu ve dam dong trong 'vat' cua no nen khong can khai 'nguoi'
        if tpl == 'canh' and not ds_ng and ten not in CANH_DONG and CO_NGUOI.search(t):
            loi_ds.append(f"{tag} CANH TRONG: loi ke ve nguoi ma canh khong co ai: \"{t[:46]}\"")

        # LUAT KENH: moi canh phai co chuyen dong may, khong canh nao de yen,
        # va khong dung lien hai canh cung mot kieu may (cat se bi giat).
        m = c.get('may')
        if m in (None, 'yen'):
            loi_ds.append(f"{tag} DUNG YEN: chua co chuyen dong may — chay them_dong.py")
        elif isinstance(m, str) and m == may_truoc:
            nhac.append(f"{tag} LAP MAY: '{m}' dung lien hai canh — doi kieu khac")
        if isinstance(m, str): may_truoc = m

        if ten in CAM_NIENDAI:
            loi_ds.append(f"{tag} NIEN DAI: boi canh '{ten}' mang dang thoi Nguyen, khong dung cho nha Tran")

        if tpl == 'canh' and ten:
            k = (ten, c.get('goc') or '-')
            canh_goc.setdefault(k, []).append(d)

        khop = [x for x in LUAT if x[1].search(t)]
        tran = any(m in ('rut lui', 'tien cong', 'thang tran') for m, _, _ in khop)
        for mo, rx, yc in khop:
            if yc.get('nhuong') and tran:
                continue                                   # cau vua noi trieu dinh vua ta tran -> uu tien tran
            if SUYNGAM.search(t) and mo in ('thang tran', 'quy mo quan', 'nhan dan', 'trieu dinh'):
                continue                                   # cau suy ngam, khong phai ta su kien
            if mo == 'thang tran' and re.search(r'\bbị\b[^.,;]{0,24}bắt sống', t, re.I):
                continue                                   # CHINH MINH bi bat song -> khong phai thang tran
            if mo == 'trieu dinh' and re.search(r'(tránh xa|rời|từ biệt|bỏ|xa)[^.,;]{0,28}(triều đình|quan trường)', t, re.I):
                continue                                   # cau noi RIEN BO trieu dinh -> canh ngoai trieu moi dung
            if mo == 'thuy quan' and re.search(r'trên bộ|bộ binh|cả quân', t, re.I):
                continue                                   # cau ke ca bo lan thuy -> canh bo cung dat
            if yc.get('cam_yeu') and tpl in YEU:
                loi_ds.append(f"{tag} [{mo}] dung hinh trang tri '{tpl}' cho cau co su kien: \"{t[:52]}\"")
                continue
            if yc.get('ho'):
                ok = set()
                for h in yc['ho']:
                    ok |= HO[h]
                if tpl == 'dohoa' and mo in MAP_OK:
                    pass          # ban do chi thay duoc cho cau noi ve the tran, huong quan, quy mo
                elif ten not in ok:
                    # canh khac trong cung khoi da dung ho -> canh nay la canh bo tro, chi nhac
                    if ten_theo_d.get(d, set()) & ok:
                        nhac.append(f"{tag} [{mo}] canh bo tro '{ten}' khong thuoc {yc['ho']} "
                                    f"(khoi da co canh dung ho)")
                    else:
                        loi_ds.append(f"{tag} [{mo}] boi canh '{ten}' khong thuoc {yc['ho']}: \"{t[:52]}\"")
                    continue
            if tpl == 'canh' and yc.get('nguoi') and n < yc['nguoi'] and ten not in CANH_DONG:
                loi_ds.append(f"{tag} [{mo}] chi co {n} nguoi, can it nhat {yc['nguoi']}: \"{t[:52]}\"")
            if tpl == 'canh' and yc.get('the') and the and ten not in CANH_DONG and not (the & yc['the']):
                loi_ds.append(f"{tag} [{mo}] tu the {sorted(the)} khong dien ta duoc '{mo}'")

    # ---- LUAT LOGIC 6 (them sau tap 05): khong duoc de qua nhieu canh ban dem ----
    # Noi that cung Thanh (va moi noi that go sam) ban dem toi gan nhu den. Tap 05 ban dau
    # co 112/325 canh dem (34%) va nguoi xem bao "sao nhieu canh toi the".
    # Chi cho ban dem nhung doan truyen THAT SU xay ra ban dem, toi da 15% so canh.
    tong = len(H['canh'])
    so_dem = sum(1 for c in H['canh'] if c.get('gio') == 'dem')
    if tong and so_dem * 100 / tong > 15:
        loi_ds.append(f"QUA NHIEU CANH DEM: {so_dem}/{tong} canh ({so_dem * 100 // tong}%) o ban dem, "
                      f"toi da 15% — doi sang 'sang' hoac 'chieu' tru nhung doan that su la dem")

    for (ten, g), ds in sorted(canh_goc.items()):
        if len(ds) >= 5:
            nhac.append(f"LAP: {ten}/{g} dung {len(ds)} lan (canh {', '.join(map(str, ds))}) — doi goc hoac canh khac")
    return loi_ds, nhac

if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--hinh', required=True)
    ap.add_argument('--voice', required=True)
    a = ap.parse_args()
    ds, nhac = soat(a.hinh, a.voice)
    for x in ds:
        print('  LOI ', x)
    for x in nhac:
        print('  nhac', x)
    print(f"\n{len(ds)} cho lech loi doc va hinh, {len(nhac)} nhac nho."
          if ds else f"\nKhop het: loi doc va hinh khong con cho nao lech ({len(nhac)} nhac nho).")
    sys.exit(1 if ds else 0)
