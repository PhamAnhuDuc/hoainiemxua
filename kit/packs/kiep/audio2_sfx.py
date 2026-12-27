"""audio2_sfx.py — SFX v2 phan 1: thoi tiet & thien nhien, dem & con vat, nguoi. Moi ham nhan v = so thu tu bien the (0..n-1).
Ten tranh moi tien to cua ten v1 (tm_gio, tm_mua, tm_go, tm_mo, tm_xe, tm_ke, tm_tim, tm_lua...) vi mix.py khop tien to."""
import numpy as np
import audio2_lib as L
from audio2_lib import (SR, lp, hp, bp, reverb, impact, ns, T, N, U, pick, ph, saw, sq, dec, lfn, env, hann, wid, st2, mix, put,
                        fio, peak, varpeak, formant, vmorph, voice, modal, bubble, scatter, stickslip, reg)

G1, G2, G3 = 'Thời tiết & thiên nhiên', 'Đêm & con vật', 'Người'


# ================= THOI TIET & THIEN NHIEN
def k_drop(k=4, f=2500): return [hp(N(ns(.006)), f) * dec(ns(.006), 500) for _ in range(k)]
def k_metal(k=6, lo=1400, hi=4200): return [modal(0.1, U(lo, hi), [(1, 1, U(35, 60)), (U(1.4, 1.7), .5, 70), (U(2.2, 2.6), .3, 100)], .5) for _ in range(k * 4)]
def k_soft(k=4): return [lp(N(ns(.02)), 1800) * dec(ns(.02), 150) for _ in range(k)]
def k_tile(k=5): return [modal(0.03, U(900, 2200), [(1, 1, 160), (1.7, .4, 220)], .3) for _ in range(k)]
def k_fabric(k=5): return [modal(0.08, U(350, 800), [(1, 1, 60), (2.1, .3, 90)], .3) for _ in range(k)]


def rain_mono(d, dens, lo, hi, kern, a=0.3, kg=1.0):
    n = ns(d); return bp(N(n), lo, hi) * a + scatter(n, dens, kern) * kg


@reg(G1, 'hatmua_nho', 2, 'mưa nhỏ lất phất, hạt thưa', -14)
def _(v):
    d = 6 + .5 * v; return fio(st2(rain_mono, d, 50 + 30 * v, 1500, 9000, k_drop(), 0.10, 0.6), .8, 1.2)


@reg(G1, 'hatmua_to', 2, 'mưa rào to, dày hạt, có tiếng ầm nền', -12)
def _(v):
    d = 6.5; x = st2(rain_mono, d, 500 + 150 * v, 250, 10000, k_drop(6, 2000), 0.45, 0.5)
    return fio(mix(x, wid(lp(N(ns(d)), 220) * 0.25)), .8, 1.2)


@reg(G1, 'hatmua_maiton', 2, 'mưa gõ mái tôn lốp đốp, vang kim loại', -12)
def _(v):
    d = 6.5; x = st2(rain_mono, d, 160 + 80 * v, 600, 8000, k_metal(8, 1300 - 200 * v, 4200), 0.08, 1.0)
    return fio(mix(x, wid(bp(N(ns(d)), 150, 500) * 0.08)), .8, 1.2)


@reg(G1, 'hatmua_maila', 2, 'mưa trên mái lá / mái tranh, mềm, trầm', -12)
def _(v):
    d = 6.5; return fio(st2(rain_mono, d, 280 + 80 * v, 300, 4000, k_soft(6), 0.12, 0.8), .8, 1.2)


@reg(G1, 'hatmua_o', 2, 'mưa gõ trên ô (dù) sát tai + mưa xa', -12)
def _(v):
    d = 6; close = st2(lambda: scatter(ns(d), 90 + 30 * v, k_fabric(6)) * 0.9)
    return fio(mix(close, st2(rain_mono, d, 40, 400, 6000, k_drop(), 0.15, 0.2)), .6, 1.0)


def rumble(d, swells, k=0.9, fc=180):
    tt = T(d); n = len(tt); x = np.zeros(n)
    for s0, a in swells:
        e = np.clip((tt - s0) / 0.25, 0, 1) ** 2 * np.exp(-np.clip(tt - s0, 0, None) * k); x += lp(N(n), fc) * e * a
    return x * (1 + 0.4 * lfn(n, 3).clip(-1.5, 1.5) * 0.5)


@reg(G1, 'tiengsam_xa', 2, 'sấm xa ì ầm, trầm, không có tiếng nổ', -10)
def _(v):
    sw = [(0.1, 1), (0.7 + U(0, .4), .8), (1.6 + U(0, .5), .6), (2.8, .35)]
    return reverb(wid(rumble(7, sw, 0.8, 110 + 40 * v)), 4.0, 0.45, 1500)


@reg(G1, 'tiengsam_gan', 2, 'sấm gần: tiếng xé rắc rồi ầm ầm cuộn', -8, .92)
def _(v):
    d = 7; n = ns(d); tt = T(d)
    crack = hp(N(n), 1200) * np.exp(-tt * 8) * 0.7 + scatter(n, 250, k_drop(4, 800), envl=np.exp(-tt * 5)) * 0.6
    x = crack + rumble(d, [(0.05, 1.4), (0.5 + U(0, .3), 1), (1.4, .7), (2.4, .4)], 0.9, 200 + 30 * v)
    return reverb(wid(x), 3.5, 0.4, 2500)


@reg(G1, 'setdanh', 3, 'sét đánh sát: nổ chát ngay 0 s + điện xèo + ầm', -6, .93)
def _(v):
    d = 6; n = ns(d); tt = T(d)
    snap = hp(N(n), 300) * np.exp(-tt * 55) * 1.6 + hp(N(n), 3000) * np.exp(-tt * 14) * 0.4
    x = mix(np.tanh(snap * 2), impact(2.5, 90 + 20 * v, 30, 1.0, 0.8) * 0.9, rumble(d, [(0.02, 1.2), (0.6, .8), (1.5, .5)], 0.8, 220))
    return reverb(wid(x), 3.0, 0.35, 3500)


@reg(G1, 'hukhe', 2, 'gió hú qua khe cửa, rít u u cao thấp', -12)
def _(v):
    d = 7; n = ns(d); f0 = [650, 900, 480][v]
    def one():
        fc = f0 * (1 + 0.2 * lfn(n, 0.4)); gust = 0.3 + 0.7 / (1 + np.exp(-2 * lfn(n, 0.3)))
        return (varpeak(N(n), fc, 30) * 1.0 + varpeak(N(n), fc * 1.52, 25) * 0.5) * gust * 3 + bp(N(n), 200, 1200) * 0.15 * gust
    return fio(st2(one), 1.5, 2.0)


@reg(G1, 'rung_gio', 2, 'gió lùa qua rừng cây, từng cơn', -12)
def _(v):
    d = 7; n = ns(d)
    def one():
        g = 0.3 + 0.7 / (1 + np.exp(-2 * lfn(n, 0.25)))
        return lp(N(n), 700 + 300 * v) * g + hp(N(n), 2500) * g ** 2 * (0.6 + 0.4 * np.abs(lfn(n, 40))) * 0.3
    return fio(st2(one), 1.5, 2.0)


@reg(G1, 'laxao', 3, 'lá khô xào xạc gần (có ai đi trong lùm)', -12)
def _(v):
    d = 5; n = ns(d); e = (0.2 + np.abs(lfn(n, 1.5))) ** 2
    ker = [hp(N(ns(.012)), 2000 + 500 * v) * dec(ns(.012), 250) for _ in range(6)]
    return fio(st2(lambda: scatter(n, 600, ker, envl=e) + lp(N(n), 900) * e * 0.05), .3, .6)


@reg(G1, 'canhgay', 3, 'cành cây gãy rắc (gần)', -8)
def _(v):
    x = np.zeros(ns(1.6)); t0 = 0.35 if v == 1 else 0.0
    if v == 1:
        for k in range(6): put(x, hp(N(ns(.003)), 2500) * dec(ns(.003), 900), k * 0.05 + U(0, .02), U(.1, .3))
    for k in range(int(R_int(3, 7))):
        c = mix(hp(N(ns(.004)), 1500) * dec(ns(.004), 600), modal(0.15, U(300, 900), [(1, 1, 40), (2.3, .5, 60), (3.9, .3, 90)]) * 0.4)
        put(x, c, t0 + U(0, .09), U(.4, 1))
    put(x, scatter(ns(.6), 200, [hp(N(ns(.008)), 2500) * dec(ns(.008), 300)]), t0 + 0.15, 0.25)
    return reverb(wid(x), [1.2, 2.0, 0.8][v], 0.25, 5000)


def R_int(a, b): return L.R.integers(a, b)


@reg(G1, 'songvo', 2, 'sóng vỗ bờ, dâng rồi rút, bọt xì', -12)
def _(v):
    d = 8; n = ns(d); tt = T(d)
    def one():
        e = np.zeros(n)
        for s0 in (0.2 + U(0, .3), 4.0 + U(0, .4)):
            u = (tt - s0) / 3.6; e += np.where((u > 0) & (u < 1), np.sin(np.pi * np.clip(u, 0, 1)) ** 2 * np.exp(-u * 1.2), 0)
        return lp(N(n), 450) * e + bp(N(n), 800, 3000) * e ** 2 * 0.4 + hp(N(n), 3000) * e ** 3 * 0.3 + lp(N(n), 200) * 0.08
    return fio(st2(one), .3, 1.0)


@reg(G1, 'suoi', 2, 'suối chảy róc rách', -12)
def _(v):
    d = 6; n = ns(d); ker = [bubble(U(500, 2400), 0.05, U(60, 120), U(3, 10)) for _ in range(10)]
    return fio(st2(lambda: scatter(n, 70 + 30 * v, ker) * 0.5 + lp(N(n), 1200) * 0.15 + bp(N(n), 400, 3000) * 0.05), .8, 1.2)


@reg(G1, 'nhogiot', 3, 'nước nhỏ giọt tí tách (phòng / hang / giếng)', -10)
def _(v):
    x = np.zeros(ns(3.2))
    for t0 in (0.0, 0.9 + U(0, .3), 2.0 + U(0, .3)):
        put(x, mix(bubble(U(900, 2600), 0.09, 45, 15), hp(N(ns(.01)), 3000) * dec(ns(.01), 400) * 0.2), t0, U(.6, 1))
    return reverb(wid(x), *[(1.0, 0.3, 6000), (3.5, 0.5, 4000), (2.0, 0.45, 2500)][v])


@reg(G1, 'soiuc', 2, 'nước sôi ùng ục trong nồi', -12)
def _(v):
    d = 5; n = ns(d); ker = [bubble(U(150, 600), 0.08, 30, U(2, 6)) for _ in range(8)]
    x = st2(lambda: scatter(n, 90 + 40 * v, ker) + lp(N(n), 250) * 0.3 + hp(N(n), 4000) * 0.05)
    return fio(x, .6, .8)


def fire_mono(d, crack_rate=15):
    n = ns(d); x = lp(N(n), 250) * (0.6 + 0.4 * np.abs(lfn(n, 3))) + bp(N(n), 400, 1500) * 0.08
    x += scatter(n, crack_rate, [hp(N(ns(.003)), 2000) * dec(ns(.003), 800) for _ in range(4)]) * 0.8
    x += scatter(n, 3, [modal(0.05, U(1000, 3000), [(1, 1, 80)]) for _ in range(3)]) * 0.4
    return x


@reg(G1, 'lachtach', 2, 'lửa cháy lách tách (bếp củi, đống lửa)', -12)
def _(v): return fio(st2(fire_mono, 6, 12 + 8 * v), .6, 1.0)


@reg(G1, 'cuino', 3, 'củi nổ đốp + tàn lửa bắn', -8)
def _(v):
    x = np.zeros(ns(2.6)); x[:] += lp(N(len(x)), 300) * 0.05
    for t0, a in ([(0, 1)] + ([(0.9 + U(0, .5), .6)] if v != 1 else [])):
        put(x, mix(bp(N(ns(.05)), 300, 8000) * dec(ns(.05), 150), modal(0.3, U(500, 1200), [(1, 1, 30), (2.4, .5, 50)]) * 0.5), t0, a)
        put(x, scatter(ns(.7), 80, [hp(N(ns(.002)), 3000) * dec(ns(.002), 900)], envl=dec(ns(.7), 5)) * 0.5, t0 + 0.03, a)
    return reverb(wid(x), 0.9, 0.2, 6000)


# ================= DEM & CON VAT
def cricket(d, fc, rate, pulses=3, pr=30):
    n = ns(d); e = np.zeros(n); one = np.zeros(ns(pulses / pr + 0.02)); pl = ns(0.012)
    for k in range(pulses): put(one, hann(pl), k / pr)
    t0 = U(0, 1 / rate)
    while t0 < d - 0.2: put(e, one, t0, U(.6, 1)); t0 += 1 / rate * U(.92, 1.08)
    return np.sin(ph(fc * (1 + 0.003 * lfn(n, 2)))) * e


@reg(G2, 'de', 2, 'dế kêu ri ri đêm (vài con, xa gần)', -14)
def _(v):
    d = 6; x = np.zeros((ns(d), 2)); cnt = [4, 6, 1][v]
    for i in range(cnt): put(x, cricket(d, U(3800, 5200), U(1.5, 3.5), int(R_int(2, 5))), 0, U(.4, 1) if v != 2 else 1, U(-.8, .8))
    return fio(x, .5, .8)


def croak(f0, d=0.16):
    tt = T(d); x = voice(f0 * (1 - 0.15 * tt / d), ['u', 'o'], 0.8, 0.2, 0.6, 2500)
    return x * np.sin(np.pi * tt / d) ** 0.7


@reg(G2, 'ech', 2, 'ếch kêu ộp ộp bờ ao', -12)
def _(v):
    d = 6; x = np.zeros((ns(d), 2))
    for i in range(3):
        f0 = U(95, 150) * [1, 1.15, .85][v]; p = U(-.7, .7); t0 = U(0, .8)
        while t0 < d - 0.6: put(x, croak(f0), t0, U(.6, 1), p); put(x, croak(f0 * .95), t0 + 0.21, U(.5, .9), p); t0 += U(1.0, 2.2)
    return reverb(fio(x, .3, .5), 1.2, 0.2, 4000)


@reg(G2, 'nhai', 2, 'nhái / chẫu chuộc kêu ộp éc ran ran', -14)
def _(v):
    d = 6; x = np.zeros((ns(d), 2))
    for i in range(6):
        f0 = U(500, 850); p = U(-.9, .9); t0 = U(0, 1)
        while t0 < d - 0.6:
            for k in range(int(R_int(3, 7))): put(x, voice(np.full(ns(.045), f0), ['e'], 1.5, .3, .5) * hann(ns(.045)), t0 + k * 0.075, 0.5, p)
            t0 += U(0.8, 2.0)
    return reverb(fio(x, .3, .5), 1.0, 0.25, 5000)


def hoot(f, d):
    tt = T(d); x = np.sin(ph(f * (1 - 0.06 * tt / d))) + 0.15 * np.sin(ph(2 * f * (1 - 0.06 * tt / d))) + lp(N(len(tt)), f * 2) * 0.05
    return x * np.minimum(1, tt / 0.06) * np.minimum(1, (d - tt) / 0.12)


@reg(G2, 'cu', 3, 'cú kêu "hú... hù hù" trong rừng đêm', -12)
def _(v):
    f = [380, 330, 430][v]; x = np.zeros(ns(3.6))
    for t0, dd, a in ((0, .55, 1), (.95, .25, .8), (1.3, .4, .9)): put(x, hoot(f, dd), t0, a)
    return reverb(wid(x), 2.6, 0.38, 3000)


@reg(G2, 'chimlon', 3, 'chim lợn rít "éc" khàn the thé (điềm gở)', -10)
def _(v):
    x = np.zeros(ns(2.6))
    for t0 in ((0,) if v == 0 else (0, 1.2)):
        d = U(0.9, 1.3); tt = T(d); f = U(1300, 1700) * (1 - 0.25 * tt / d)
        s = (bp(N(len(tt)), 1800, 6000) * 0.8 + saw(ph(f)) * 0.3) * (1 + 0.5 * np.sin(2 * np.pi * 55 * tt))
        put(x, bp(s, 1200, 7000) * np.minimum(1, tt / 0.08) * np.minimum(1, (d - tt) / 0.3), t0, 1)
    return reverb(wid(x), 2.4, 0.35, 5000)


@reg(G2, 'quakeu', 3, 'quạ kêu "quạ quạ" khàn (bản mới, khác tm_quat)', -10)
def _(v):
    x = np.zeros(ns(2.4)); f = [520, 600, 460][v]
    for k in range(int(R_int(2, 4))):
        d = 0.33; tt = T(d); src = voice(f * (1 - 0.18 * tt / d), ['a'], 1.3, .4, .9, 5000)
        put(x, np.tanh(src * 3) * np.sin(np.pi * tt / d) ** 0.5, k * U(.42, .55), 1)
    return reverb(wid(x), 2.5, 0.35, 4000)


def bark(f0=380, d=0.16, scale=1.0):
    tt = T(d); f = f0 * (1 + 0.25 * np.exp(-tt * 30)) * (1 - 0.3 * tt / d)
    x = vmorph(lp(saw(ph(f)) * 0.7 + N(len(tt)) * 0.35, 5000), ['a', 'o'], scale)
    return np.tanh(x * np.minimum(1, tt / 0.004) * np.exp(-tt * 14) * 3)


@reg(G2, 'chosua', 3, 'chó sủa xa trong xóm (gâu gâu)', -12)
def _(v):
    x = np.zeros(ns(4.5)); f0 = U(330, 420)
    for t0 in (0, .42, .85, 1.9, 2.3):
        put(x, bark(f0 * U(.95, 1.05)), t0 + U(0, .05), U(.7, 1))
    if v == 2:
        for t0 in (0.6, 1.4, 2.8): put(x, bark(f0 * 0.75, 0.2, 0.9), t0, 0.7)
    lpf, wet = [(1800, .55), (3500, .35), (2000, .5)][v]
    return reverb(wid(lp(x, lpf)), 2.8, wet, 2000)


@reg(G2, 'chotru', 3, 'chó tru dài u u (đêm, rợn)', -10)
def _(v):
    d = 3.3; tt = T(d); s = [1, .85, 1.15][v]
    f = np.where(tt < 0.6, 300 + 220 * np.sin(np.pi / 2 * tt / 0.6), 520 - 140 * np.clip((tt - 2.4) / 0.9, 0, 1)) * s * (1 + 0.015 * np.sin(2 * np.pi * 5 * tt))
    x = voice(f, ['u', 'o', 'u'], 1.0, .15, 0, 3000) * np.minimum(1, tt / 0.3) * np.minimum(1, (d - tt) / 0.6)
    return reverb(wid(lp(x, 2500)), 3.5, 0.5, 2500)


@reg(G2, 'chogru', 3, 'chó gầm gừ gần, trầm, khàn', -8)
def _(v):
    d = 2.5; n = ns(d); f0 = [75, 90, 65][v] * (1 + 0.15 * lfn(n, 3))
    src = saw(ph(f0)) * (0.6 + 0.4 * np.abs(lfn(n, 25))) + N(n) * 0.4
    x = np.tanh(vmorph(lp(src, 2500), ['o', 'a', 'o'], 0.7) * 3) * env(n, 0.3, 0.4)
    return reverb(wid(x), 0.8, 0.2, 4000)


@reg(G2, 'meogao', 3, 'mèo gào "ngao" đêm khuya', -10)
def _(v):
    d = [1.6, 1.9, 2.3][v]; tt = T(d); f = (450 + 320 * np.sin(np.pi * tt / d) ** 1.5) * (1 + 0.02 * np.sin(2 * np.pi * 6 * tt))
    x = voice(f, ['i', 'a', 'u'], 1.25, .2, .2 * v) * env(len(tt), 0.1, 0.3)
    return reverb(wid(x), 2.0, 0.3, 5000)


@reg(G2, 'meorit', 3, 'mèo rít / phì khè giận dữ', -10)
def _(v):
    d = 1.2; tt = T(d); n = len(tt)
    x = bp(N(n), 2500, 9000) * np.minimum(1, tt / 0.02) * np.exp(-tt * 1.5) + bp(N(n), 1000, 6000) * np.exp(-np.abs(tt - 0.12) * 60) * 0.8
    if v == 2: x += voice(np.full(n, 280.) * (1 + 0.1 * np.sin(2 * np.pi * 9 * tt)), ['a'], 1.2, .3, .5) * np.exp(-tt * 2) * 0.3
    return reverb(wid(x), 0.7, 0.2, 6000)


@reg(G2, 'gagay', 3, 'gà gáy "ò ó o o" (canh khuya / tờ mờ sáng)', -12)
def _(v):
    x = np.zeros(ns(2.6))
    for t0, d, a0, a1 in ((0, .22, 550, 600), (.25, .28, 620, 820), (.56, .55, 820, 760), (1.13, .7, 760, 430)):
        tt = T(d); f = a0 + (a1 - a0) * tt / d
        put(x, np.tanh(voice(f, ['o', 'a'], 1.3, .2, .3) * 2) * env(len(tt), .02, .06), t0)
    return reverb(wid(lp(x, [6000, 2500, 4000][v])), *[(1.5, .25, 5000), (3.0, .45, 2500), (2.0, .3, 4000)][v])


@reg(G2, 'muoi', 3, 'muỗi vo ve bay sát tai (lướt qua)', -12)
def _(v):
    d = 3.0; tt = T(d); n = len(tt); tc = d / 2 + U(-.3, .3)
    f = U(520, 620) * (1 + 0.03 * lfn(n, 4)) * (1 - 0.04 * np.tanh((tt - tc) * 2))
    x = lp(saw(ph(f)), 6000) + 0.3 * np.sin(ph(2 * f)); a = 1 / (0.15 + (tt - tc) ** 2); a /= a.max()
    return fio(L.pan(x * a, np.clip((tt - tc) * 0.8, -0.9, 0.9)), .2, .3)


@reg(G2, 'doi', 3, 'dơi vỗ cánh phành phạch bay vụt + kêu chí chí', -10)
def _(v):
    d = 1.6; x = np.zeros(ns(d)); t0 = 0.0
    while t0 < d - 0.1: put(x, lp(N(ns(.04)), 1500) * hann(ns(.04)), t0, U(.5, 1)); t0 += 1 / U(11, 14)
    for k in range(4): tt = T(.025); put(x, np.sin(ph(U(7000, 9000) * (1 - 0.3 * tt / .025))) * hann(len(tt)) * 0.3, U(0, d - .1))
    tt = T(d); x *= np.sin(np.pi * tt / d) ** 0.7
    return L.pan(x, np.linspace(-.8, .8, len(x)) * (1 if v != 1 else -1))


@reg(G2, 'ranbo', 3, 'rắn trườn sột soạt trên lá / nền đất', -12)
def _(v):
    d = 4; n = ns(d); e = (0.3 + 0.7 * np.abs(lfn(n, 0.8))) * (0.6 + 0.4 * np.abs(lfn(n, 35)))
    x = bp(N(n), 1500, 7000) * e + lp(N(n), 400) * 0.15 * e
    if v == 1: x += scatter(n, 120, [hp(N(ns(.006)), 2500) * dec(ns(.006), 400)], envl=e) * 0.4
    return fio(wid(x), .3, .5)


@reg(G2, 'ranrit', 3, 'rắn phì "xì..." đe doạ', -10)
def _(v):
    d = 1.5; tt = T(d); n = len(tt); x = bp(N(n), 3000, 10000) * env(n, .05, .3)
    if v == 2: x *= 0.7 + 0.3 * np.sin(2 * np.pi * 8 * tt)
    return wid(x * [1, .8, 1][v])


@reg(G2, 'nguahi', 3, 'ngựa hí + phì mũi', -10)
def _(v):
    d = 1.5; tt = T(d); f = (400 + 550 * np.exp(-tt * 2.2)) * (1 + 0.12 * np.sin(2 * np.pi * 12 * tt)) * [1, .9, 1.1][v]
    x = np.zeros(ns(2.4)); put(x, np.tanh(voice(f, ['e', 'a', 'a'], 1.2, .3, .3) * 2) * env(len(tt), .03, .3), 0)
    put(x, bp(N(ns(.3)), 300, 2000) * dec(ns(.3), 12), 1.65, .5)
    return reverb(wid(x), 1.8, 0.3, 4000)


@reg(G2, 'traurong', 3, 'trâu rống "ọ..." trầm', -10)
def _(v):
    d = 2.6; tt = T(d); f = (105 + 25 * np.sin(np.pi * tt / d)) * [1, .9, 1.12][v]
    x = voice(f, ['u', 'o', 'o', 'u'], 0.8, .15, .2, 3000) * env(len(tt), .25, .6)
    return reverb(wid(x), 2.5, 0.35, 3000)


@reg(G2, 'contrungbo', 3, 'côn trùng bò lạo xạo li ti (cận tai)', -14)
def _(v):
    d = 3; n = ns(d); e = (0.2 + np.abs(lfn(n, 2))) ** 2
    x = scatter(n, 50 + 30 * v, [hp(N(ns(.0015)), 3000) * dec(ns(.0015), 2000) for _ in range(3)], envl=e)
    return fio(L.pan(x, 0.5 * np.sin(np.linspace(0, 3, n))), .2, .3)


# ================= NGUOI
def step(kind):
    if kind == 'dat':
        return mix(lp(impact(0.2, 110, 60, 0.5, 0.0), 400), bp(N(ns(.1)), 800, 4000) * dec(ns(.1), 30) * 0.3 * (0.5 + np.abs(lfn(ns(.1), 300))))
    if kind == 'go':
        return modal(0.25, U(110, 150), [(1, 1, 25), (2.3, .4, 40), (3.7, .2, 60)]) + hp(N(ns(.25)), 2000) * dec(ns(.25), 300) * 0.3
    if kind == 'da':
        o = np.zeros(ns(.2))
        for t0, a in ((0, 1), (0.07, .6)): put(o, mix(hp(N(ns(.03)), 1500) * dec(ns(.03), 150), modal(0.08, U(1800, 2600), [(1, .3, 80)])), t0, a)
        return o
    if kind == 'nuoc':
        n = ns(.3); return bp(N(n), 400, 5000) * env(n, .01, .01) * dec(n, 18) + scatter(n, 60, [bubble(U(400, 1500), .04, 70, 6) for _ in range(3)]) * 0.4 + lp(N(n), 500) * dec(n, 10) * 0.4
    if kind == 'soi':
        o = np.zeros(ns(.25)); ker = [hp(N(ns(.0015)), 1500) * dec(ns(.0015), 1500) for _ in range(3)]
        for t0, a in ((0, 1), (0.08, .7)): put(o, scatter(ns(.12), 1500, ker, envl=dec(ns(.12), 25)), t0, a)
        return o + lp(impact(0.25, 100, 60, .3, 0), 400) * 0.5
    if kind == 'tran':
        return lp(N(ns(.08)), 700) * dec(ns(.08), 40) + bp(N(ns(.08)), 1000, 3000) * dec(ns(.08), 150) * 0.4
    if kind == 'guoc':
        return modal(0.15, U(650, 800), [(1, 1, 45), (2.6, .5, 70), (4.1, .25, 90)]) + hp(N(ns(.15)), 2500) * dec(ns(.15), 400) * 0.3


def walk(kind, n, gap, jit=0.04):
    o = np.zeros((ns(n * gap + 0.6), 2))
    for k in range(n): put(o, step(kind), k * gap + U(-jit, jit) + jit, U(.7, 1), 0.2 if k % 2 else -0.2)
    return o


def mk_walk(kind, desc, gaps=(0.7, 0.55, 0.6), rooms=((0.8, .15, 5000), (0.6, .1, 6000), (2.2, .4, 3500))):
    @reg(G3, 'chan_' + kind, 3, desc, -10)
    def _(v): return reverb(walk(kind, [5, 7, 6][v], gaps[v]), *rooms[v])


mk_walk('dat', 'bước chân trên đất / đường làng')
mk_walk('go', 'bước chân trên sàn gỗ (nhà sàn, gác)')
mk_walk('da', 'bước chân trên nền đá, gạch (vang)', rooms=((1.2, .25, 5000), (0.8, .15, 6000), (3.5, .45, 4000)))
mk_walk('nuoc', 'lội nước bì bõm', gaps=(0.8, 0.65, 0.7))
mk_walk('soi', 'bước trên sỏi lạo xạo')
mk_walk('tran', 'chân trần đi nhẹ (rón rén)', gaps=(0.8, 0.6, 0.7))
mk_walk('guoc', 'guốc gỗ lộc cộc (nền gạch)', rooms=((1.4, .3, 5000), (0.9, .2, 6000), (3.0, .45, 4000)))


@reg(G3, 'chan_chay', 3, 'chạy thình thịch trên đất (hoảng loạn)', -8)
def _(v):
    kind = ['dat', 'go', 'soi'][v]; o = np.zeros((ns(3.6), 2))
    for k in range(11): put(o, step(kind) * 1.3, k * 0.3 + U(-.02, .02) + .02, U(.8, 1), 0.15 if k % 2 else -0.15)
    return reverb(o, 1.0, 0.2, 5000)


def breath(d, vow='a', inhale=False, amp=1.0):
    tt = T(d); src = N(len(tt)); x = formant(src, vow) * 0.6 + hp(src, 3000) * 0.15
    if inhale: x = hp(x, 600)
    return x * np.sin(np.pi * np.clip(tt / d, 0, 1)) ** 1.5 * amp


@reg(G3, 'thogap', 3, 'thở gấp hổn hển (sợ hãi, vừa chạy)', -10)
def _(v):
    o = np.zeros(ns(4.4)); t0 = 0; per = [0.55, 0.5, 0.42][v]
    while t0 < 4.0:
        put(o, breath(per * 0.42, 'a', True, .7), t0); ex = breath(per * 0.55, 'a', False, 1)
        if v == 1: ex = ex + voice(np.full(len(ex), 270.), ['a'], 1.15, .5) * hann(len(ex)) * 0.15
        put(o, ex, t0 + per * 0.45); t0 += per * U(.95, 1.05)
    return reverb(wid(o), 0.7, 0.15, 6000)


@reg(G3, 'thoradai', 3, 'hít sâu rồi thở dài thườn thượt (bản mới)', -10)
def _(v):
    o = np.zeros(ns(3.0)); put(o, breath(0.9, 'o', True, .5), 0)
    tt = T(1.7); f0 = [170, 240, 140][v] * (1 - 0.3 * tt / 1.7)
    put(o, breath(1.7, 'a', False, 1) + voice(f0, ['a', 'o'], [1, 1.15, .9][v], .8) * np.sin(np.pi * tt / 1.7) ** 2 * 0.25, 0.95)
    return reverb(wid(o), 1.2, 0.25, 5000)


@reg(G3, 'ninthoi', 3, 'hớp hơi nín thở, im, rồi thở ra run run', -10)
def _(v):
    o = np.zeros(ns(3.4)); put(o, breath(0.35, 'a', True, 1) * np.linspace(.4, 1, ns(.35)), 0)
    tt = T(1.3); put(o, breath(1.3, 'o', False, .7) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * tt)), [1.7, 1.9, 1.5][v])
    return reverb(wid(o), 0.9, 0.2, 5000)


@reg(G3, 'nuot', 3, 'nuốt nước bọt ực (căng thẳng)', -8)
def _(v):
    o = np.zeros(ns(0.7)); put(o, hp(N(ns(.01)), 2500) * dec(ns(.01), 400), 0, .4)
    put(o, modal(0.15, [140, 120, 160][v], [(1, 1, 40)]) + lp(N(ns(.15)), 300) * dec(ns(.15), 30) * .5, 0.08)
    put(o, bubble(900, 0.03, 80, 8) * 0.4, 0.22)
    return reverb(wid(o), 0.5, 0.1, 6000)


def lubdub(gap=0.2, f=65):
    o = np.zeros(ns(0.6)); one = lp(impact(0.3, f, 38, 1.0, 0.0), 250); put(o, one, 0); put(o, one * 0.6, gap); return o


@reg(G3, 'nhiptim_cham', 3, 'tim đập chậm thình... thịch (hồi hộp)', -8)
def _(v):
    bpm = [52, 60, 46][v]; o = np.zeros(ns(7 * 60 / bpm + 0.6))
    for k in range(7): put(o, lubdub(0.22, [65, 60, 70][v]), k * 60 / bpm)
    return wid(o)


@reg(G3, 'nhiptim_nhanh', 3, 'tim đập nhanh dồn dập (hoảng)', -8)
def _(v):
    bpm = [130, 150, 115][v]; o = np.zeros(ns(12 * 60 / bpm + 0.6))
    for k in range(12): put(o, lubdub(0.14, 68), k * 60 / bpm)
    return wid(o)


@reg(G3, 'rangva', 3, 'răng va lập cập (lạnh / sợ)', -10)
def _(v):
    d = 2.5; o = np.zeros(ns(d)); t0 = 0; e = lambda t: 0.5 + 0.5 * abs(np.sin(t * 2.3))
    while t0 < d - 0.05:
        put(o, mix(hp(N(ns(.004)), 2000) * dec(ns(.004), 500), modal(0.02, U(2500, 4000), [(1, .4, 300)])), t0, e(t0) * U(.5, 1)); t0 += 1 / U(12, 16)
    return wid(o)


def scream(d, f0, scale=1.15, vow=('a', 'a', 'e'), drive=2.5, vib=6):
    tt = T(d); n = len(tt)
    f = f0 * (1 + 0.05 * np.sin(2 * np.pi * vib * tt) + 0.015 * lfn(n, 30)) * (1 - 0.25 * np.clip((tt - d * 0.65) / (d * 0.35), 0, 1))
    f *= 0.85 + 0.15 * np.minimum(1, tt / 0.12)
    x = vmorph(lp(saw(ph(f)) + 0.3 * N(n), 7000), list(vow), scale)
    return np.tanh(x * np.minimum(1, tt / 0.03) * np.minimum(1, (d - tt) / 0.3) * drive)


@reg(G3, 'het', 3, 'tiếng hét thất thanh (nữ)', -6, .9)
def _(v): return reverb(wid(scream([1.6, 2.0, 1.3][v], [950, 1100, 820][v])), *[(1.2, .25, 6000), (2.5, .4, 5000), (0.8, .15, 7000)][v])


@reg(G3, 'hetnam', 3, 'tiếng thét (nam) hoảng hốt', -6, .9)
def _(v): return reverb(wid(scream([1.5, 1.8, 1.2][v], [320, 380, 280][v], 1.0, ('a', 'a', 'o'))), *[(1.2, .25, 6000), (2.5, .4, 5000), (0.8, .15, 7000)][v])


@reg(G3, 'nucno', 2, 'khóc nức nở, nấc từng hồi (nữ / trẻ / xa)', -10)
def _(v):
    o = np.zeros(ns(6.4)); f0, sc = [(360, 1.15), (460, 1.3), (340, 1.1)][v]
    for t0 in (0.1, 1.7, 3.3, 4.8):
        for k in range(int(R_int(2, 4))): put(o, breath(0.07, 'i', True, .6), t0 + k * 0.1)
        d = U(.6, .9); tt = T(d); f = f0 * (1 - 0.25 * tt / d) * (1 + 0.04 * np.sin(2 * np.pi * 7 * tt))
        put(o, voice(f, ['u', 'a', 'u'], sc, .5) * np.sin(np.pi * tt / d) ** 2 * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 3 * tt))), t0 + 0.35)
    if v == 2: o = lp(o, 2000)
    return reverb(wid(o), *[(1.5, .3, 5000), (1.2, .25, 5000), (3.0, .5, 2500)][v])


@reg(G3, 'cuoima', 3, 'cười khúc khích "hi hi" của ma (vang, ma mị)', -10)
def _(v):
    o = np.zeros(ns(3.0)); base = [650, 820, 380][v]; dd = [0.09, 0.08, 0.16][v]; gap = [0.14, 0.12, 0.24][v]
    for k in range(8 if v != 2 else 6):
        tt = T(dd); f = base * (1 + 0.04 * k) * (1 + 0.1 * tt / dd)
        put(o, mix(voice(f, ['i'], 1.2, .5) * hann(len(tt)), hp(N(ns(.03)), 2500) * hann(ns(.03)) * 0.15), k * gap, 1 - 0.07 * k)
    return reverb(L.pan(o, np.linspace(-.5, .5, len(o)) * (1 if v else -1)), 3.5, 0.5, 5000)


@reg(G3, 'xixao', 3, 'thì thầm xì xào không rõ chữ, lởn vởn quanh tai', -10)
def _(v):
    o = np.zeros(ns(3.4)); t0 = 0.05
    while t0 < 3.0:
        d = U(.12, .28); src = N(ns(d)); x = formant(src, pick('aeiou')) * 0.6 + hp(src, 4000) * (0.45 if U() < .35 else 0.08)
        put(o, x * hann(len(src)), t0, U(.5, 1)); t0 += d + U(.02, .12)
    o = bp(o, 900, 8000); n = len(o)
    return reverb(L.pan(o, [0.6 * np.sin(np.linspace(0, 4, n)), np.full(n, -0.7), np.full(n, 0.7)][v]), 2.2, 0.45, 6000)


@reg(G3, 'ho', 3, 'ho khan khụ khụ (nam / nữ / ông già)', -10)
def _(v):
    o = np.zeros(ns(1.6)); f0, sc = [(160, 1), (260, 1.15), (120, .9)][v]
    for t0 in (0, .38, .72)[:int(R_int(2, 4))]:
        n = ns(.35); x = formant(N(n), 'a', sc) * dec(n, 25) + voice(np.full(n, f0), ['a'], sc, .3) * dec(n, 20) * 0.4
        if v == 2: x *= 1 + 0.5 * np.sin(2 * np.pi * 30 * np.arange(n) / SR)
        put(o, np.tanh(x * 2) * np.minimum(1, np.arange(n) / ns(.01)), t0)
    return reverb(wid(o), 1.0, 0.2, 5000)


@reg(G3, 'ngay', 3, 'ngáy khò khò (người ngủ say)', -10)
def _(v):
    o = np.zeros(ns(6.0))
    for c in range(2):
        t0 = c * 2.9; tt = T(1.4); fl = 0.5 + 0.5 * np.sign(np.sin(2 * np.pi * [30, 35, 26][v] * tt))
        x = (lp(N(len(tt)), 800) * 0.5 + voice(np.full(len(tt), 80.), ['o'], .8, .3) * 0.4) * lp(fl, 200) * np.sin(np.pi * tt / 1.4) ** 1.5
        put(o, x, t0); put(o, breath(1.1, 'a', False, .35), t0 + 1.55)
    return reverb(wid(o), 0.8, 0.15, 5000)
