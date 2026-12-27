"""audio2_amb.py — nen am (ambience) v2: sfx/amb_<ten>.wav, 32 s stereo, loop lien mach.
Cach lam loop: sinh dai LOOP+XF giay, su kien diem (cho sua, giot nuoc...) nam tron trong doan do,
roi tron cheo XF giay thua cuoi vao dau (loopify) -> mau cuoi noi thang vao mau dau, khong cat su kien nao."""
import numpy as np
import audio2_lib as L
from audio2_lib import (SR, lp, hp, bp, reverb, ns, T, N, U, pick, ph, qf, saw, dec, lfn, env, hann, wid, st, st2, mix, put,
                        fio, varpeak, formant, voice, modal, bubble, scatter, stickslip, reg, loopify, write)
from audio2_sfx import rain_mono, k_drop, k_tile, k_soft, k_metal, cricket, croak, fire_mono, R_int, G2
from audio2_sfx2 import eng, tick

LOOP, XF = 30.0, 4.0
D = LOOP + XF
AMB = []


def amb(name, desc, gain=-6):
    def deco(fn): AMB.append(dict(name=name, desc=desc, gain=gain, fn=fn)); return fn
    return deco


def sfxw(name, v=0):
    """lay am tu danh muc SFX lam su kien trong nen am (chuan hoa dinh = 1)"""
    fn = next(e['fn'] for e in L.CAT if e['name'] == name); x = fn(v); x = x[0] if isinstance(x, tuple) else x
    x = st(x); return x / (np.abs(x).max() + 1e-12)


def ev(buf, make, k, g, spread=0.8):
    """k su kien rai trong [0.3, D - do dai - 0.3]: khong cai nao bi cat o bien loop"""
    for _ in range(k):
        x = make(); x = x / (np.abs(x).max() + 1e-12); dl = len(x) / SR
        put(buf, x, U(0.3, max(0.31, D - dl - 0.3)), g * U(.7, 1), U(-spread, spread))


# ---- cac lop nen lien tuc (mono, do dai n)
def gust(n, fc=0.15): return 0.3 + 0.7 / (1 + np.exp(-2 * lfn(n, fc)))


def c_wind(n, fc=600, howl=None):
    g = gust(n); x = lp(N(n), fc) * g
    if howl: x += varpeak(N(n), howl * (1 + .2 * lfn(n, .3)), 25) * g * 2.5
    return x


def c_leaves(n): g = gust(n, .2); return hp(N(n), 2500) * g ** 2 * (0.6 + 0.4 * np.abs(lfn(n, 40)))
def c_room(n): return lp(N(n), 250) * .3 + np.sin(ph(50., n)) * .01


def c_hum(n, f=100.):
    return lp(saw(ph(f, n)), 2500) * .3 + np.sin(ph(f, n)) * .3 + bp(N(n), 2000, 6000) * .02 * (1 + .5 * np.abs(lfn(n, 3)))


def c_traffic(n, dens=1.0):
    return lp(N(n), 300) * (0.5 + 0.5 / (1 + np.exp(-2 * lfn(n, .1 * dens)))) + bp(N(n), 500, 2000) * .08 * gust(n, .1 * dens)


def c_lap(n): return lp(N(n), 600) * gust(n, 1.2) + scatter(n, 8, [L.bubble(U(300, 900), .06, 40, 4) for _ in range(4)]) * .3


def c_gutter(n): return lp(N(n), 1500) * .3 + scatter(n, 40, [L.bubble(U(500, 1500), .05, 60, 6) for _ in range(5)]) * .3


def c_crowd(n, k=5):
    tt = np.arange(n) / SR; o = np.zeros(n)
    for i in range(k):
        f0 = U(110, 240) * (1 + .1 * lfn(n, 1)); talk = lp((lfn(n, .3) > -.2).astype(float), 5)
        src = saw(ph(f0)) * (0.2 + 0.8 * np.abs(np.sin(np.pi * U(3, 5) * tt + U(0, 6))) ** 2) * talk + N(n) * .05
        w = 0.5 + 0.5 * np.sin(2 * np.pi * U(1, 3) * tt + U(0, 6)); o += formant(src, 'a') * w + formant(src, 'o') * (1 - w)
    return lp(o, 2500)


def c_waves(n, per=8.0):
    tt = np.arange(n) / SR; e = np.zeros(n)
    for s0 in np.arange(-per, n / SR, per):
        u = (tt - s0 - U(0, .8)) / (per * .55); e += np.where((u > 0) & (u < 1.6), np.sin(np.pi * np.clip(u, 0, 1)) ** 2 * np.exp(-np.clip(u, 0, None) * 1.2), 0)
    return lp(N(n), 450) * e + bp(N(n), 800, 3000) * e ** 2 * .4 + hp(N(n), 3000) * e ** 3 * .3 + lp(N(n), 200) * .1


def crickets(n, k, lvl=1.0):
    o = np.zeros((n, 2))
    for i in range(k): put(o, cricket(n / SR, U(3800, 5200), U(1.5, 3.5), int(R_int(2, 5))), 0, lvl * U(.3, 1), U(-.9, .9))
    return o


def frogs(n, k, f=(95, 150), rate=(1.0, 2.4)):
    o = np.zeros((n, 2))
    for i in range(k):
        f0 = U(*f); p = U(-.9, .9); t0 = U(0, 1); g = U(.4, 1)
        while t0 < n / SR - 0.6:
            put(o, croak(f0), t0, g, p); put(o, croak(f0 * .95), t0 + .21, g * .8, p); t0 += U(*rate)
    return o


# ---- su kien rieng cua nen am
def gecko():
    """tac ke: 'tac... ke' 5 lan, nho dan"""
    o = np.zeros(ns(5.0)); put(o, voice(np.full(ns(.4), 300.), ['a'], 1.1, .4, .8) * hann(ns(.4)) * (0.5 + .5 * np.sign(np.sin(ph(25., ns(.4))))), 0, .4)
    for k in range(5):
        t0 = .6 + k * .85; put(o, voice(np.full(ns(.07), 650.), ['a'], 1.2, .3, .5) * hann(ns(.07)), t0, 1 - .12 * k)
        put(o, voice(np.full(ns(.14), 480.), ['e'], 1.2, .3, .5) * hann(ns(.14)), t0 + .22, 1 - .12 * k)
    return reverb(wid(o), 1.5, .3, 4000)


reg(G2, 'tacke', 2, 'tắc kè kêu "tắc... kè" 5 lần trong đêm', -12)(lambda v: gecko() if v == 0 else lp(gecko(), 2500))


def bird():
    o = np.zeros(ns(1.2)); f0 = U(2500, 4000)
    for k in range(int(R_int(3, 7))):
        tt = T(.07); put(o, np.sin(ph(f0 * (1 + .4 * tt / .07) * (1 + .05 * np.sin(2 * np.pi * 40 * tt)))) * hann(len(tt)), k * U(.1, .15))
    return o


def drip(): return reverb(wid(bubble(U(900, 2600), .09, 45, 15)), 1.2, .3, 5000)
def clink(): return modal(.6, U(1800, 3500), [(1, 1, 8), (1.7, .5, 12), (2.6, .3, 18)], .3)
def bamboo_knock(): return modal(.4, U(300, 450), [(1, 1, 15), (2.0, .5, 25), (3.1, .2, 35)], .2)


def bamboo_creak():
    d = U(.5, 1.2); tt = T(d); return stickslip(d, 30 + 60 * np.sin(np.pi * tt / d), modal(.06, U(500, 700), [(1, 1, 30), (1.5, .6, 40), (2.2, .4, 50)])) * np.sin(np.pi * tt / d)


def moan():
    d = U(2.0, 3.5); tt = T(d); return lp(voice(U(80, 100) * (1 - .15 * tt / d), ['o', 'u'], .8, .4), 1500) * np.sin(np.pi * tt / d) ** 2


def rev_bell():
    x = reverb(wid(modal(3.0, U(600, 1200), [(1, 1, 1), (2.32, .4, 2), (4.25, .2, 3)], .2)), 3.0, .6, 5000)[::-1]; return x[-ns(3.0):]


def splash(): return L.mix(bp(N(ns(.3)), 300, 3000) * dec(ns(.3), 15), scatter(ns(.3), 50, [bubble(U(400, 1200), .05, 60, 6) for _ in range(3)]) * .5)


def rattle():
    n = ns(U(.3, .8)); return scatter(n, 200, [modal(.03, U(1500, 4000), [(1, 1, 150)]) for _ in range(3)], envl=hann(n))


def flag(n): return bp(N(n), 200, 1500) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * qf(7, LOOP) * np.arange(n) / SR))) * gust(n, .3) ** 2


# ================= DANH SACH NEN AM (n = so mau cua D giay)
n = ns(D)


@amb('deomua', 'đèo đêm mưa gió: mưa xối + gió hú vách núi + sấm xa ì ầm', -6)
def _():
    b = st2(rain_mono, D, 500, 250, 10000, k_drop(6, 2000), .45, .5) + st2(c_wind, n, 700, 500) * .5
    ev(b, lambda: sfxw('tiengsam_xa', int(R_int(0, 3))), 2, .5); return b


@amb('runggia', 'rừng già đêm: gió ngọn cây, lá xào xạc, dế thưa, cú kêu', -6)
def _():
    b = st2(c_wind, n, 700) * .6 + st2(c_leaves, n) * .15 + crickets(n, 3, .2)
    ev(b, lambda: sfxw('cu', int(R_int(0, 3))), 2, .3); ev(b, lambda: sfxw('canhgay', 0), 1, .12); return b


@amb('rungtre', 'rừng tre gió: tre cọ kẽo kẹt, đốt tre gõ lóc cóc, lá rì rào', -6)
def _():
    b = st2(c_wind, n, 900) * .5 + st2(c_leaves, n) * .3
    ev(b, bamboo_creak, 7, .25); ev(b, bamboo_knock, 5, .2); return reverb(b, 1.5, .2, 5000)[:n]


@amb('bensong', 'bến sông đêm: nước vỗ mạn, ếch nhái, dế, cá quẫy', -6)
def _():
    b = st2(c_lap, n) * .8 + frogs(n, 3) * .25 + crickets(n, 3, .2)
    ev(b, splash, 2, .25); return b


@amb('langdem', 'làng quê đêm: dế ran + ếch xa + chó sủa xa + tắc kè', -6)
def _():
    b = crickets(n, 6, .8) + frogs(n, 2) * .12 + st2(c_wind, n, 500) * .12
    ev(b, lambda: sfxw('chosua', 0), 2, .25); ev(b, gecko, 1, .2); return b


@amb('nghiadia', 'nghĩa địa: gió lạnh, dế thưa, cú, chó tru xa', -6)
def _():
    b = st2(c_wind, n, 500) * .5 + crickets(n, 2, .2) + st2(c_leaves, n) * .1
    ev(b, lambda: sfxw('cu', 1), 1, .25); ev(b, lambda: sfxw('chotru', 0), 1, .18); return b


@amb('mieuhoang', 'miếu hoang: gió hú qua khe, mái dột tí tách, gỗ mục kẽo kẹt', -6)
def _():
    b = st2(c_wind, n, 500, 650) * .5 + st2(c_leaves, n) * .06
    ev(b, drip, 10, .25); ev(b, bamboo_creak, 3, .15); return reverb(b, 1.8, .25, 4000)[:n]


@amb('nhabagian', 'nhà ba gian đêm: đồng hồ tích tắc + mưa mái ngói + máng xối', -6)
def _():
    b = st2(rain_mono, D, 250, 400, 6000, k_tile(6), .1, .5) * .7 + st2(c_gutter, n) * .2 + st2(c_room, n) * .2
    for k in range(int(D / .5)): put(b, tick(3100 if k % 2 else 2500), k * .5, .12)
    ev(b, gecko, 1, .15); return b


@amb('phongtro', 'phòng trọ: quạt trần vù vù + xe ngoài phố + tủ lạnh ù', -6)
def _():
    tt = T(D)[:n]; fan = lp(N(n), 1200) * (0.6 + 0.4 * np.sin(2 * np.pi * qf(3.6, LOOP) * tt) ** 2)
    b = wid(fan) * .5 + st2(c_traffic, n) * .35 + wid(lp(sum(np.sin(ph(50. * k, n)) / k for k in range(1, 7)), 500)) * .1
    ev(b, lambda: sfxw('dongco_xemay', int(R_int(0, 3))), 2, .15); return b


@amb('benhvien', 'hành lang bệnh viện / nhà xác: đèn ù, quạt thông gió, nước nhỏ giọt', -6)
def _():
    b = wid(c_hum(n, 100.)) * .25 + st2(lambda: lp(N(n), 500)) * .5
    ev(b, drip, 6, .2); ev(b, lambda: sfxw('cua_keot', 2), 1, .1); return reverb(b, 2.0, .25, 4000)[:n]


@amb('doanhtrai', 'doanh trại đêm: dế, gió, cờ phần phật, máy phát xa, lính gác bước sỏi', -6)
def _():
    b = crickets(n, 4, .5) + st2(c_wind, n, 600) * .35 + st2(flag, n) * .15 + wid(eng(np.full(n, 1500.), 4, 8, .2, 300)) * .1
    ev(b, lambda: sfxw('chan_soi', 2), 1, .2); ev(b, lambda: sfxw('chosua', 0), 1, .15); return b


@amb('xekhach', 'trong xe khách đêm: máy chạy đều, đường ù, đồ lạch cạch, ổ gà', -6)
def _():
    b = wid(eng(1400 * (1 + .08 * lfn(n, .2)), 6, 12, .3, 700)) * .6 + st2(lambda: lp(N(n), 350)) * .5
    ev(b, rattle, 12, .15); ev(b, lambda: L.lp(L.impact(.5, 80, 45, .8, .3), 500), 4, .25); return b


@amb('chodem', 'chợ đêm vãn: người lao xao thưa, bát đũa leng keng, xe máy xa', -6)
def _():
    b = st2(c_crowd, n, 4) * .4 + st2(c_wind, n, 500) * .1
    ev(b, clink, 10, .15); ev(b, lambda: sfxw('dongco_xemay', 1), 2, .15); return b


@amb('damtang', 'đám tang: người lao xao thấp, kèn bầu vọng, chiêng khẽ, dế', -6)
def _():
    b = st2(c_crowd, n, 5) * .3 + crickets(n, 3, .2)
    ev(b, lambda: sfxw('damma_ken', int(R_int(0, 2))), 2, .3); ev(b, lambda: sfxw('chieng', 2), 1, .15); return b


@amb('amphu', 'âm phủ: drone sâu nghịch, gió thổi ngược, xích sắt xa, tiếng rên', -6)
def _():
    tt = T(D)[:n]; dr = sum(lp(saw(ph(qf(f, LOOP), n)), 300) for f in (27.5, 38.9, 55.0)) * (0.7 + 0.3 * np.sin(2 * np.pi * qf(.05, LOOP) * tt))
    seg = ns(4); sw = np.concatenate([np.linspace(0, 1, seg - ns(.6)) ** 2, np.linspace(1, 0, ns(.6))])
    w = np.concatenate([c_wind(seg, 900)[::-1] * sw for _ in range(int(D / 4))])
    w = np.pad(w, (0, n - len(w)))
    b = wid(dr) * .5 + wid(w) * .3
    ev(b, lambda: sfxw('xich', 0), 2, .2); ev(b, moan, 2, .25); return reverb(b, 3.0, .35, 2500)[:n]


@amb('giacmo', 'giấc mơ / hồi tưởng: ngân mờ lung linh, gió nhẹ, chuông ngược', -6)
def _():
    tt = T(D)[:n]; sh = sum(np.sin(ph(qf(f, LOOP), n) + U(0, 6)) * (0.5 + 0.5 * np.sin(2 * np.pi * qf(U(.05, .15), LOOP) * tt + U(0, 6))) for f in (220, 277.2, 329.6, 440, 554.4))
    b = wid(sh) * .3 + st2(lambda: lp(N(n), 1500)) * .1
    ev(b, rev_bell, 4, .3); return reverb(b, 4.0, .5, 4000)[:n]


@amb('hangda', 'hang đá: giọt nước vang dài, gió ù cửa hang', -6)
def _():
    b = st2(lambda: lp(N(n), 120)) * .3 + st2(c_wind, n, 300, 250) * .2
    ev(b, lambda: wid(bubble(U(900, 2600), .09, 45, 15)), 22, .35); return reverb(b, 4.0, .5, 3500)[:n]


@amb('biendem', 'biển đêm: sóng vỗ đều từng đợt, gió biển', -6)
def _(): return st2(c_waves, n, LOOP / 4) * .8 + st2(c_wind, n, 800) * .3


@amb('ruongdem', 'ruộng đêm: ếch nhái dày, dế, gió đồng nhẹ', -6)
def _():
    b = frogs(n, 6) * .6 + frogs(n, 6, (450, 800), (.6, 1.5)) * .15 + crickets(n, 5, .5) + st2(c_wind, n, 500) * .15
    ev(b, lambda: sfxw('chosua', 0), 1, .12); return b


@amb('phodem', 'phố đêm vắng: xe xa ù ù, đèn đường rè, xe máy lẻ, chó xa', -6)
def _():
    b = st2(c_traffic, n, .6) * .4 + wid(c_hum(n, 100.)) * .05 + st2(c_wind, n, 500) * .15
    ev(b, lambda: sfxw('dongco_xemay', int(R_int(0, 3))), 2, .25); ev(b, lambda: sfxw('chosua', 0), 1, .12); return b


@amb('muadem', 'mưa đêm trên mái ngói (nền thay khi cảnh có mưa)', -6)
def _(): return st2(rain_mono, D, 350, 300, 8000, k_tile(6) + k_drop(3), .2, .5) * .8 + st2(c_gutter, n) * .25


@amb('muamaiton', 'mưa đêm trên mái tôn / mái lá nhà nghèo', -6)
def _(): return st2(rain_mono, D, 220, 500, 8000, k_metal(8), .08, 1.0) * .7 + st2(rain_mono, D, 200, 300, 4000, k_soft(4), .1, .5) * .4


@amb('langngay', 'làng quê ban ngày: chim hót, gà gáy xa, gió lá, chó xa', -6)
def _():
    b = st2(c_wind, n, 700) * .25 + st2(c_leaves, n) * .1
    ev(b, bird, 22, .25); ev(b, lambda: sfxw('gagay', 1), 1, .2); ev(b, lambda: sfxw('chosua', 0), 1, .1); return b


@amb('phongay', 'phố ban ngày: xe cộ đông, còi xa, xe máy, người nói', -6)
def _():
    b = st2(c_traffic, n, 2.0) * .6 + st2(c_crowd, n, 4) * .2
    ev(b, lambda: sfxw('bamcoi', int(R_int(0, 3))), 3, .12); ev(b, lambda: sfxw('dongco_xemay', int(R_int(0, 3))), 4, .25); return b


@amb('deogio', 'đèo đêm gió (không mưa): gió hú vách đá, biển xa dưới chân, dế thưa', -6)
def _():
    b = st2(c_wind, n, 600, 550) * .55 + st2(lambda: lp(c_waves(n, LOOP / 3), 500)) * .3 + crickets(n, 2, .15)
    ev(b, lambda: sfxw('cu', 2), 1, .15); return b


@amb('demtinh', 'đêm tĩnh trung tính (cận cảnh, nền trống, không đèn): phòng lặng, dế rất xa, gió khẽ', -8)
def _(): return st2(c_room, n) * .5 + crickets(n, 2, .12) + st2(c_wind, n, 400) * .15


@amb('thac', 'thác nước đổ ào ào, bụi nước, ầm trầm', -6)
def _():
    def one(): return lp(N(n), 2500) * .8 + bp(N(n), 200, 800) * .5 * gust(n, .5) + hp(N(n), 3000) * .2 + scatter(n, 60, [bubble(U(300, 1200), .06, 40, 5) for _ in range(6)]) * .3
    return st2(one)


@amb('suoi', 'suối đá đêm: nước róc rách, dế, lá khẽ, ếch lẻ', -6)
def _():
    ker = [bubble(U(500, 2400), .05, U(60, 120), U(3, 10)) for _ in range(12)]
    b = st2(lambda: scatter(n, 90, ker) * .5 + lp(N(n), 1200) * .15) + crickets(n, 3, .25) + st2(c_leaves, n) * .08
    ev(b, lambda: wid(croak(U(100, 140))), 2, .15); return b


@amb('chua', 'sân chùa / điện thờ đêm: chuông gió lác đác, dế, chuông đại vọng xa, mõ khẽ', -6)
def _():
    b = st2(c_wind, n, 500) * .2 + crickets(n, 3, .3)
    ev(b, lambda: sfxw('phongling', 0), 3, .15); ev(b, lambda: sfxw('hongchung', 0), 1, .15); ev(b, lambda: sfxw('tieng_mo', 2), 1, .1); return b


@amb('lua', 'bếp rơm / đống lửa / đốt vàng mã: lửa lách tách đều, dế ngoài sân', -6)
def _(): return st2(fire_mono, D, 14) * .6 + crickets(n, 3, .15) + st2(c_room, n) * .1


def build_amb(e):
    x = L.filt0(st(e['fn']()), 'highpass', 25)[:n]
    y = loopify(x, LOOP, XF)
    y = y / (np.sqrt((y ** 2).mean()) + 1e-12) * 10 ** (-23 / 20)
    pk = np.abs(y).max()
    if pk > .89: y *= .89 / pk
    return write(L.os.path.join(L.SFXD, 'amb_' + e['name'] + '.wav'), y)


# ---- nen am rieng pack mientay (song nuoc mien Tay)
@amb('songlon', 'sông lớn đêm: sóng vỗ mạn ghe từng đợt, gió sông, dế bờ xa', -6)
def _():
    b = st2(c_lap, n) * .9 + st2(c_wind, n, 450) * .28 + crickets(n, 3, .15)
    ev(b, splash, 2, .2); return b


@amb('kenhdem', 'kênh rạch đêm: nước lóc bóc mé dừa nước, ếch nhái, dế, cá quẫy', -6)
def _():
    b = st2(c_lap, n) * .45 + frogs(n, 5) * .4 + crickets(n, 5, .45) + st2(c_leaves, n) * .08
    ev(b, splash, 3, .18); return b


@amb('mayghe', 'máy ghe đuôi tôm nổ đều + nước rẽ mũi ghe', -7)
def _():
    from audio2_sfx2 import eng
    rpm = np.full(n, 520.) * (1 + .03 * lfn(n, .4)); m = eng(rpm, cyl=1, harm=10, rough=.5, fc=1400) * .5
    return st2(lambda k: m[:k], n) + st2(c_lap, n) * .5 + st2(c_wind, n, 700) * .12


@amb('chonoi', 'chợ nổi sáng: người lao xao trên ghe, máy ghe xa, nước vỗ', -7)
def _():
    from audio2_sfx2 import eng
    m = eng(np.full(n, 600.) * (1 + .05 * lfn(n, .2)), cyl=1, harm=8, fc=900) * .12
    return st2(lambda k: c_crowd(k, 4), n) * .35 + st2(c_lap, n) * .4 + st2(lambda k: m[:k], n)
