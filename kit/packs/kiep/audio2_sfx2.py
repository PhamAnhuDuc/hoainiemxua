"""audio2_sfx2.py — SFX v2 phan 2: do vat & nha cua, tam linh, phuong tien & hien dai, stinger, nhac ngan."""
import numpy as np
import audio2_lib as L
from audio2_lib import (SR, lp, hp, bp, reverb, impact, ding, sweep_filter, ns, T, N, U, pick, ph, mf, saw, sq, dec, lfn, env, hann,
                        wid, st, st2, mix, put, fio, peak, varpeak, formant, vmorph, voice, modal, bubble, scatter, stickslip, reg)
from audio2_sfx import scream, fire_mono, step, R_int, breath, k_metal

G4, G5, G6, G7, G8 = 'Đồ vật & nhà cửa', 'Tâm linh', 'Phương tiện & hiện đại', 'Stinger', 'Nhạc ngắn (không lặp)'


# ================= DO VAT & NHA CUA
def knock(hard=1.0, f0=120):
    x = modal(0.35, f0, [(1, 1, 22), (1.6, .7, 30), (2.4, .5, 40), (3.9, .3, 55), (6.1, .15, 80)])
    x += bp(N(ns(.35)), 800, 4000) * dec(ns(.35), 180) * 0.6 * hard
    return np.tanh(x * (1 + hard))


ROOM3 = [(1.2, .3, 3500), (2.2, .4, 3000), (0.8, .2, 5000)]


@reg(G4, 'cua_go1', 3, 'gõ cửa gỗ 1 tiếng "cốc" (đêm khuya)', -6)
def _(v): return reverb(wid(knock(1.0, [110, 140, 95][v])), *ROOM3[v])


@reg(G4, 'cua_go3', 3, 'gõ cửa 3 tiếng cốc cốc cốc', -6)
def _(v):
    o = np.zeros(ns(1.8)); gap = [0.3, 0.28, 0.55][v]
    for k in range(3): put(o, knock(1.0 - 0.1 * k, [115, 135, 100][v]), k * gap)
    return reverb(wid(o), *ROOM3[v])


@reg(G4, 'cua_godon', 3, 'đập cửa dồn dập, cửa rung bần bật', -4, .9)
def _(v):
    o = np.zeros(ns(3.0)); t0 = 0
    while t0 < 2.5:
        put(o, knock(2.0, U(80, 100)), t0, U(.7, 1))
        put(o, scatter(ns(.2), 300, [hp(N(ns(.002)), 2500) * dec(ns(.002), 900)], envl=dec(ns(.2), 20)) * 0.3, t0 + 0.01)
        t0 += U(.13, .24)
    return reverb(wid(o), *ROOM3[v])


def wood_kern(f0=380): return modal(0.06, f0, [(1, 1, 40), (2.1, .6, 50), (3.3, .5, 70), (5.6, .3, 90)])


@reg(G4, 'cua_keot', 3, 'cửa gỗ mở kẽo kẹt chậm', -8)
def _(v):
    d = [2.4, 3.2, 1.6][v]; tt = T(d); n = len(tt)
    rate = 40 + 110 * np.abs(np.sin(np.pi * tt / d * U(1, 2))) + 20 * lfn(n, 6)
    x = stickslip(d, rate, wood_kern(U(330, 430))) * np.sin(np.pi * tt / d) ** 0.5
    return reverb(wid(x), 1.5, 0.3, 4000)


@reg(G4, 'cua_sat', 3, 'cổng sắt rít ken két rồi đóng sầm', -6, .9)
def _(v):
    d = 2.2; tt = T(d); n = len(tt); o = np.zeros(ns(4.5))
    rate = 300 + 300 * np.abs(np.sin(np.pi * tt / d)) + 40 * lfn(n, 8)
    put(o, stickslip(d, rate, modal(0.15, U(850, 1000), [(1, 1, 8), (1.9, .6, 12), (3.1, .4, 15)])) * np.sin(np.pi * tt / d) ** .5, 0, .5)
    put(o, mix(modal(2.3, [180, 150, 210][v], [(1, 1, 2), (2.6, .6, 3), (4.6, .5, 4), (7.2, .3, 6)], .6), lp(impact(0.6, 120, 60, .6, .8), 1500)), 2.2)
    return reverb(wid(o), 2.0, 0.3, 4000)


@reg(G4, 'thencai', 3, 'then cài cửa kéo soạt + cạch', -8)
def _(v):
    o = np.zeros(ns(1.1)); n = ns(.3)
    scr = bp(N(n), 1500, 6000) * hann(n) * (0.6 + 0.4 * np.abs(lfn(n, 40)))
    clk = modal(0.2, U(2000, 2500), [(1, 1, 60), (2.7, .5, 80)]) + lp(impact(0.2, 180, 90, .5, .4), 1200)
    if v == 1: put(o, clk, 0); put(o, scr, 0.15, .7)
    else: put(o, scr, 0, .7); put(o, clk, 0.32)
    return reverb(wid(o), *ROOM3[v])


@reg(G4, 'khoa', 3, 'chìa khoá tra ổ, lách cách, chùm chìa leng keng', -8)
def _(v):
    o = np.zeros(ns(1.4)); put(o, bp(N(ns(.15)), 2000, 7000) * hann(ns(.15)) * .4, 0)
    for t0 in (0.18, 0.42) + ((0.6,) if v == 2 else ()): put(o, modal(0.05, U(3000, 5000), [(1, 1, 120), (2.3, .5, 160)], .5), t0)
    put(o, scatter(ns(.6), 40, [modal(0.2, U(3000, 7000), [(1, 1, 25), (2.7, .4, 40)]) for _ in range(5)], envl=dec(ns(.6), 4)) * .5, 0.05)
    return reverb(wid(o), 0.8, 0.2, 6000)


@reg(G4, 'cua_so', 3, 'cửa sổ đập phành phạch trong gió', -6)
def _(v):
    d = 4.2; o = np.zeros(ns(d)); o += lp(N(len(o)), 600) * 0.06 * (0.5 + np.abs(lfn(len(o), .5)))
    for t0 in (0.2, 1.4 + U(0, .4), 2.7 + U(0, .5)) + ((3.4,) if v == 2 else ()):
        put(o, lp(impact(0.4, 140, 70, .7, .8), 3000), t0, U(.6, 1))
        put(o, scatter(ns(.2), 120, [modal(0.1, U(2500, 5000), [(1, 1, 50)]) for _ in range(3)]) * 0.3, t0 + .01)
    return reverb(wid(o), 1.4, 0.3, 4000)


@reg(G4, 'sango', 3, 'sàn gỗ kêu cót két khi bước', -10)
def _(v):
    d = [0.7, 0.9, 0.5][v]; tt = T(d); x = stickslip(d, 25 + 50 * np.sin(np.pi * tt / d), wood_kern(U(180, 260))) * np.sin(np.pi * tt / d)
    return reverb(wid(x), 1.2, 0.25, 4000)


@reg(G4, 'giuong', 3, 'giường tre / gỗ kẽo kẹt khi trở mình', -10)
def _(v):
    o = np.zeros(ns(3.0))
    for k in range(3):
        d = U(.35, .6); tt = T(d); put(o, stickslip(d, 50 + 60 * np.sin(np.pi * tt / d), wood_kern(U(250, 450))) * np.sin(np.pi * tt / d), k * U(.75, .95))
    if v == 1: tt = T(1.0); put(o, np.sin(ph(520 * (1 + 0.01 * np.sin(2 * np.pi * 6 * tt)))) * np.exp(-tt * 4) * 0.2, 0.1)
    return reverb(wid(o), 1.0, 0.2, 5000)


@reg(G4, 'ghedo', 3, 'ghế gỗ đổ rầm, nảy lạch cạch', -6)
def _(v):
    o = np.zeros(ns(2.0)); put(o, bp(N(ns(.15)), 300, 3000) * hann(ns(.15)) * .3, 0)
    for t0, a in ((0.15, 1), (0.4, .4), (0.57, .25), (0.68, .12)): put(o, mix(knock(1.2, U(180, 260)), lp(impact(.3, 120, 60, .5, .3), 800) * a), t0, a)
    return reverb(wid(o), *ROOM3[v])


def shards(d, rate, lo, hi, k=(40, 80), decay=4):
    n = ns(d); return scatter(n, rate, [modal(0.15, U(lo, hi), [(1, 1, U(*k)), (2.4, .4, 100)]) for _ in range(8)], envl=np.exp(-np.arange(n) / SR * decay))


@reg(G4, 'batvo', 3, 'bát sứ rơi vỡ choang', -6)
def _(v):
    o = np.zeros(ns(2.0)); put(o, modal(1.2, U(1700, 2100), [(1, 1, 12), (1.71, .7, 15), (2.6, .5, 20), (3.9, .3, 30)]) * .6, 0)
    put(o, hp(N(ns(.1)), 1000) * dec(ns(.1), 60), 0); put(o, shards(1.2, 150, 3000, 8000), 0.01, .6)
    put(o, lp(impact(.3, 150, 80, .4, .3), 800), 0, .4)
    return reverb(wid(o), *ROOM3[v])


def glass(d=2.0):
    o = np.zeros(ns(d)); put(o, hp(N(ns(.08)), 800) * dec(ns(.08), 40), 0)
    put(o, shards(1.5, 300, 4000, 11000, (30, 60), 4), 0.005, .8); put(o, shards(1.4, 25, 3000, 9000, (20, 40), 1.5), 0.3, .4); return o


@reg(G4, 'kinhvo', 3, 'kính vỡ loảng xoảng', -6)
def _(v): return reverb(wid(glass(2.4)), *ROOM3[v])


@reg(G4, 'guongnut', 3, 'gương nứt răng rắc rồi ngân (ma ám)', -8)
def _(v):
    o = np.zeros(ns(3.0)); K = 12
    for k in range(K): put(o, mix(hp(N(ns(.002)), 3000) * dec(ns(.002), 800), modal(.06, U(3000, 6000), [(1, .4, 90)])), 0.9 * (1 - (1 - k / K) ** 0.5) ** 1.0 * 0.9, U(.3, .7))
    put(o, mix(hp(N(ns(.05)), 1500) * dec(ns(.05), 60), modal(1.8, [2800, 2400, 3300][v], [(1, 1, 2.5), (2.3, .4, 4), (3.6, .2, 6)]) * .4), 0.95)
    return reverb(wid(o), 3.0, 0.45, 6000)


@reg(G4, 'vatroi', 3, 'đồ vật rơi xuống nền, nảy (gỗ / hộp sắt / bọc vải)', -6)
def _(v):
    o = np.zeros(ns(1.6))
    for t0, a in ((0, 1), (0.22, .4), (0.36, .2), (0.45, .1)):
        x = [modal(.3, 400, [(1, 1, 30), (2.3, .5, 45)], .5), modal(.5, 900, [(1, 1, 8), (2.76, .6, 12), (5.4, .3, 20)], .6), lp(impact(.3, 90, 60, .5, .1), 600)][v]
        put(o, x, t0, a)
    return reverb(wid(o), 1.0, 0.2, 5000)


@reg(G4, 'levatnang', 3, 'kéo lê vật nặng sột sệt trên nền', -8)
def _(v):
    d = 3.5; tt = T(d); n = len(tt); e = env(n, .2, .4) * ((tt % 1.75 < 1.4) if v == 1 else 1)
    x = lp(N(n), 600) * (0.6 + 0.4 * np.abs(lfn(n, 20))) + stickslip(d, 40 + 30 * np.abs(lfn(n, 3)), modal(.08, 90, [(1, 1, 30), (2.3, .5, 40)])) * .5
    return reverb(wid(lp(x * lp(e * 1.0, 30), 3000)), *ROOM3[v])


@reg(G4, 'caomong', 3, 'móng tay cào rèn rẹt trên ván gỗ', -8)
def _(v):
    o = np.zeros(ns(3.0))
    for k in range(3):
        d = U(.45, .75); tt = T(d)
        x = bp(stickslip(d, U(250, 500) * (1 + .2 * np.sin(np.pi * tt / d)), hp(N(ns(.002)), 2000) * dec(ns(.002), 900)), 1500, 7000)
        put(o, x * np.sin(np.pi * tt / d) ** .7, 0.1 + k * U(.8, 1.0))
    return reverb(wid(o), *ROOM3[v])


@reg(G4, 'giay', 3, 'giấy sột soạt (lật thư, giấy bản)', -10)
def _(v):
    n = ns(2.0); e = (0.1 + np.abs(lfn(n, 3))) ** 2
    x = scatter(n, 900, [hp(N(ns(.006)), 2500) * dec(ns(.006), 600) for _ in range(5)], envl=e) + lp(N(n), 1500) * e * .05
    return reverb(wid(fio(x, .05, .2)), 0.6, 0.12, 7000)


@reg(G4, 'diem', 3, 'quẹt diêm xoẹt, bùng lửa', -8)
def _(v):
    o = np.zeros(ns(2.0)); n = ns(.12)
    put(o, bp(N(n), 1500, 7000) * (0.5 + 0.5 * np.abs(lfn(n, 300))) * hann(n), 0)
    m = ns(.8); put(o, bp(N(m), 300, 4000) * env(m, .02, .1) * dec(m, 6) * .8, 0.12); put(o, lp(N(ns(1.6)), 400) * .12 * dec(ns(1.6), 1.5), 0.2)
    return reverb(wid(o), 0.7, 0.15, 6000)


@reg(G4, 'batlua', 3, 'bật lửa: tách tách, xì gas, lửa cháy (v2: nắp kim loại)', -8)
def _(v):
    o = np.zeros(ns(1.8)); t0 = 0.0
    if v == 2: put(o, modal(.4, 2400, [(1, 1, 15), (2.6, .4, 25)], .5), 0); t0 = 0.25
    put(o, stickslip(0.12, np.full(ns(.12), 60.), hp(N(ns(.003)), 3000)), t0)
    put(o, scatter(ns(.15), 200, [hp(N(ns(.002)), 4000)], envl=dec(ns(.15), 20)) * .5, t0 + 0.1)
    m = ns(1.1); put(o, (bp(N(m), 2000, 8000) * .15 + lp(N(m), 300) * .2) * env(m, .05, .2), t0 + 0.12)
    return reverb(wid(o), 0.6, 0.12, 6000)


@reg(G4, 'nentat', 3, 'thổi / gió làm nến tắt phụt', -8)
def _(v):
    o = np.zeros(ns(1.2)); n = ns(.25); tt = T(.7)
    put(o, bp(N(n), 300, 2500) * env(n, .02, .05) * dec(n, 10), 0)
    put(o, lp(N(len(tt)), 200) * (0.5 + 0.5 * np.sin(2 * np.pi * 12 * tt)) * np.exp(-tt * 5) * .3, 0.05)
    return reverb(wid(o), *ROOM3[v])


@reg(G4, 'congtac', 3, 'công tắc đèn tách', -10)
def _(v):
    o = np.zeros(ns(.45)); c = lambda: mix(hp(N(ns(.01)), 2000) * dec(ns(.01), 800), modal(.06, U(1800, 2500), [(1, .5, 120)]), lp(N(ns(.03)), 400) * dec(ns(.03), 80) * .3)
    put(o, c(), 0); put(o, c() * .3, 0.09)
    return reverb(wid(o), 0.6, 0.15, 6000)


@reg(G4, 'denchap', 3, 'đèn chập điện rè rè, tia lửa lẹt xẹt, tắt phụt', -10)
def _(v):
    d = 3.0; tt = T(d); n = len(tt); g = np.zeros(n); t0 = 0
    while t0 < d - 0.3:
        L_ = U(.05, .4); a = ns(t0); g[a:a + ns(L_)] = 1; t0 += L_ + U(.03, .25)
    g = lp(g, 300); buzz = lp(saw(ph(np.full(n, [100., 120., 100.][v]))), 3000) * .4 + np.sin(ph(np.full(n, 100.))) * .2
    sp = scatter(n, 40, [hp(N(ns(.003)), 3000) * dec(ns(.003), 800)], envl=np.abs(np.diff(g, prepend=0)) * 200 + .05)
    x = buzz * g + sp * .5; put(x, hp(N(ns(.03)), 1000) * dec(ns(.03), 100), d - 0.3, .6)
    return wid(x)


def tick(f):
    return mix(modal(.05, f, [(1, 1, 200), (1.7, .5, 250)]), hp(N(ns(.01)), 3000) * dec(ns(.01), 600) * .3)


@reg(G4, 'dongho_tich', 2, 'đồng hồ quả lắc tích tắc (6 s, lặp được)', -12)
def _(v):
    per = [0.5, 0.5, 1.0][v]; o = np.zeros(ns(6.0))
    for k in range(int(6 / per)): put(o, mix(tick(3100 if k % 2 else 2500), lp(impact(.08, 200, 120, .3, 0), 800) * .3), k * per)
    return reverb(wid(o), *[(0.9, .2, 6000), (1.8, .35, 4000), (1.2, .25, 5000)][v])


def chime(f0, d=5.0):
    return modal(d, f0, [(1, 1, .8), (2.0, .4, 1.2), (2.76, .5, 1.6), (5.4, .2, 3), (8.9, .1, 5)], .3)


@reg(G4, 'dongho_do', 2, 'đồng hồ cổ đổ chuông boong boong (nửa đêm)', -8)
def _(v):
    o = np.zeros(ns(8.0)); put(o, stickslip(0.45, np.full(ns(.45), 40.), modal(.03, 3500, [(1, 1, 200)])) * .3, 0)
    f0 = [520, 440, 600][v]
    for k in range(3 + (v == 1)): put(o, chime(f0), 0.6 + k * 1.3)
    return reverb(wid(o), 2.0, 0.35, 4000)


# ================= TAM LINH
def bigbell(f0, d=10.0):
    parts = [(0.5, .6, .25), (0.502, .4, .25), (1, .8, .5), (1.004, .5, .5), (1.19, .5, .6), (1.5, .35, .8), (2, .5, .9), (2.52, .3, 1.3), (3, .2, 1.6), (4.2, .15, 2.2), (5.4, .08, 3)]
    return modal(d, f0, parts) + lp(N(ns(d)), 400) * dec(ns(d), 40) * .5


@reg(G5, 'hongchung', 2, 'chuông chùa lớn vọng xa, ngân dài', -8)
def _(v): return reverb(wid(lp(bigbell([128, 150, 110][v], 8.0), 3000)), 4.0, 0.5, 2000)


@reg(G5, 'phongling', 3, 'chuông gió leng keng trước hiên', -12)
def _(v):
    d = 6.0; o = np.zeros(ns(d)); notes = np.array([1047, 1175, 1319, 1568, 1760, 2093]) * [1, .89, 1.12][v]; t0 = U(0, .2)
    while t0 < d - 2.5:
        put(o, modal(2.5, pick(notes), [(1, 1, 1.2), (2.76, .4, 2.5), (5.4, .2, 4)], .2), t0, U(.3, 1), )
        t0 += 1 / (1 + 6 * np.sin(np.pi * t0 / (d - 2.5)) ** 2) * U(.5, 1.2)
    return reverb(L.pan(o, 0.3 * np.sin(np.linspace(0, 2, len(o)))), 2.0, 0.3, 7000)


def mo_tok(f0): return modal(0.3, f0, [(1, 1, 28), (2.4, .25, 45), (4.1, .1, 70)]) + hp(N(ns(.3)), 2500) * dec(ns(.3), 500) * .2


@reg(G5, 'tieng_mo', 3, 'mõ gỗ "cốc" một / hai tiếng trong chùa', -8)
def _(v):
    o = np.zeros(ns(1.2)); put(o, mo_tok([720, 560, 880][v]), 0)
    if v == 1: put(o, mo_tok(560), 0.5, .8)
    return reverb(wid(o), *[(2.0, .35, 4000), (1.5, .3, 4000), (4.0, .5, 3500)][v])


@reg(G5, 'khanh', 2, 'khánh đồng ngân trong trẻo, lạnh', -8)
def _(v):
    f0 = [620, 780, 520][v]; x = modal(6.0, f0, [(1, 1, .9), (1.003, .5, .9), (2.32, .6, 1.4), (4.25, .4, 2.2), (6.63, .2, 3.5), (9.1, .1, 5)], .4)
    return reverb(wid(x), 3.5, 0.4, 5000)


@reg(G5, 'chieng', 2, 'chiêng núm ngân "boong" rung rung', -8)
def _(v):
    d = 7.0; tt = T(d); f0 = [190, 230, 160][v] * (1 + 0.012 * np.exp(-tt * 3)); x = np.zeros(len(tt))
    for r, a, k in ((1, 1, .7), (1.002, .6, .7), (2.0, .35, 1.2), (2.98, .25, 1.6), (4.1, .12, 2.5)): x += a * np.sin(ph(f0 * r)) * np.exp(-tt * k)
    x = x * np.minimum(1, tt / 0.004) + lp(N(len(tt)), 300) * dec(len(tt), 30) * .4
    return reverb(wid(x), 3.0, 0.35, 3500)


def drum(f=66, a=1.0):
    d = 3.0; tt = T(d); x = np.zeros(len(tt))
    for r, g, k in ((1, 1, 5), (1.59, .5, 9), (2.14, .35, 12), (2.3, .2, 14), (2.65, .15, 18)): x += g * np.sin(ph(f * r * (1 + 0.08 * np.exp(-tt * 20)))) * np.exp(-tt * k)
    return (x + bp(N(len(tt)), 200, 2000) * np.exp(-tt * 60) * .4) * np.minimum(1, tt / .002) * a


@reg(G5, 'trongdinh', 3, 'trống đình "tùng" (1 tiếng / 3 tiếng / hồi dồn)', -6, .9)
def _(v):
    o = np.zeros(ns(7.0)); f = [66, 72, 62][v]
    if v == 0: put(o, drum(f), 0)
    elif v == 1:
        for k in range(3): put(o, drum(f, 1 - .1 * k), k * 0.7)
    else:
        t0 = 0; g = 0.6
        while g > 0.24: put(o, drum(f, .7), t0); t0 += g; g *= 0.85
        put(o, drum(f * .95, 1.0), t0 + .15)
    return reverb(wid(o), 2.5, 0.35, 2500)


OAN = [62, 65, 67, 69, 72, 74, 77]   # D F G A C D F (hoi oan tu soan)


def reed_line(notes, nasal=True):
    """ken bau tong hop: giai dieu (midi, phach-giay, kieu) noi legato co luyen lay"""
    fs, amp = [], []
    for m, d, kind in notes:
        n = ns(d); tt = np.arange(n) / SR
        if m is None: fs.append(np.full(n, fs[-1][-1] if fs else 300.)); amp.append(np.zeros(n)); continue
        f = mf(m) * np.ones(n)
        if kind == 'lay': f *= 2 ** (-np.exp(-tt * 18) / 12)          # vuot tu duoi len
        if kind == 'nhan': f *= 2 ** (np.clip(tt - d * .6, 0, None) / (d * .4) * -1 / 12)   # nhan xuong cuoi not
        f *= 1 + 0.008 * np.minimum(1, tt / .3) * np.sin(2 * np.pi * 5.5 * tt)
        fs.append(f); amp.append(env(n, .03, .05))
    f = np.concatenate(fs); a = lp(np.concatenate(amp), 20)
    f = lp(f - f[0], 25) + f[0]  # luyen giua cac not
    x = saw(ph(f)) * 0.7 + sq(ph(f)) * 0.3
    x = peak(x, 1100, 4) + peak(x, 2400, 5) * .6 + peak(x, 600, 3) * .5
    return x * a


MEL_KEN = [[(69, .45, 'lay'), (72, .4, ''), (74, 1.2, 'nhan'), (72, .3, ''), (69, .35, ''), (67, .6, ''), (65, .45, 'lay'), (67, .4, ''), (69, 1.6, 'nhan'), (None, .4, '')],
           [(74, .5, 'lay'), (77, .35, ''), (74, .35, ''), (72, .8, 'nhan'), (69, .5, ''), (72, .4, 'lay'), (69, .35, ''), (67, .5, ''), (62, 1.8, 'nhan'), (None, .4, '')]]


@reg(G5, 'damma_ken', 3, 'kèn bầu đám ma ỉ ôi vọng xa (giai điệu tự soạn)', -10)
def _(v):
    x = reed_line(MEL_KEN[v % 2] if v < 2 else [(m - 5 if m else None, d, k) for m, d, k in MEL_KEN[0]])
    return reverb(wid(lp(x, [3000, 3000, 4500][v])), *[(3.5, .45, 3000), (3.5, .45, 3000), (2.0, .3, 4000)][v])


@reg(G5, 'tungkinh', 2, 'tiếng tụng kinh xa ngân nga (không lời) + mõ', -12)
def _(v):
    d = 7.0; n = ns(d); tt = T(d); o = np.zeros(n); base = [115, 105, 125][v]
    syl = 3.2; path = [pick('aouo') for _ in range(int(d * syl / 2))]
    for i in range(4):
        f = base * (1 + U(-.02, .02)) * np.where((tt % 6) > 4.6, 2 ** (-5 / 12), 1)
        am = 0.45 + 0.55 * np.abs(np.sin(np.pi * syl * tt + i * .2)) ** .6
        o += voice(lp(f, 8), path, 0.9, .15) * am
    for k in range(int(d / 0.62)): put(o, mo_tok(700) * .25, k * 0.62)
    return fio(reverb(wid(lp(o, 1800)), 4.0, 0.5, 2000), 1.0, 1.5)


@reg(G5, 'vangma', 2, 'đốt vàng mã: lửa bùng, giấy cháy cuộn lách tách', -10)
def _(v):
    d = 6; n = ns(d); tt = T(d)
    def one():
        x = fire_mono(d, 25) * (0.4 + 0.6 * np.minimum(1, tt / 1.0))
        x += scatter(n, 500, [hp(N(ns(.006)), 2500) * dec(ns(.006), 600) for _ in range(4)], envl=np.exp(-tt * .4) * (.3 + np.abs(lfn(n, 2)))) * .5
        m = ns(1.5); x[ns(.2):ns(.2) + m] += bp(N(m), 300, 3000) * env(m, .1, .8) * .6
        return x
    return fio(st2(one), .2, 1.0)


@reg(G5, 'caucoi', 3, 'cầu cơ: gõ cộc cộc trên bàn, con trỏ trượt rè rè', -8)
def _(v):
    o = np.zeros(ns(3.2)); tap = lambda: mix(modal(.15, U(420, 520), [(1, 1, 40), (2.3, .4, 60)]), hp(N(ns(.01)), 2000) * dec(ns(.01), 600) * .3)
    taps = [(0, .5, 1.0), (0,), (0, .35)][v]
    for t0 in taps: put(o, tap(), t0)
    m = ns(.9); put(o, peak(bp(N(m), 400, 3000) * (0.5 + 0.5 * np.abs(lfn(m, 30))), 300, 2) * hann(m) * 2, taps[-1] + 0.5, .5)
    return reverb(wid(o), 1.2, 0.25, 4500)


@reg(G5, 'xulan', 3, 'đồng xu lăn rồi xoay tít, đổ kêu leng keng', -8)
def _(v):
    d = 2.8; tt = T(d); f0 = [3200, 2700, 3600][v]; w = 5 + 35 * (tt / d) ** 2; am = 0.5 + 0.5 * np.sin(ph(w))
    x = sum(a * np.sin(2 * np.pi * f0 * r * tt) for r, a in ((1, 1), (1.58, .6), (2.3, .4))) * am * .3 + hp(N(len(tt)), 2000) * .08 * am
    o = np.zeros(ns(4.2)); put(o, x * np.minimum(1, tt / .05), 0)
    for k in range(3): put(o, modal(1.0, f0, [(1, 1, 3), (1.58, .5, 5)], .5) * (1 - .3 * k), d + k * .06)
    return reverb(wid(o), 1.0, 0.2, 6000)


@reg(G5, 'xich', 3, 'xích sắt kéo loảng xoảng (ngục, âm phủ)', -8)
def _(v):
    d = 4.0; n = ns(d); tt = T(d); e = np.clip(np.sin(np.pi * ((tt % 1.33) / 1.33)), 0, 1) ** 2
    def one():
        x = scatter(n, 30 + 10 * v, [modal(.15, U(1800, 6000), [(1, 1, U(40, 80)), (2.4, .4, 100)]) for _ in range(8)], envl=e)
        return x + lp(N(n), 1500) * .1 * e
    return reverb(st2(one), 1.8, 0.35, 4000)


@reg(G5, 'lacchuong', 3, 'chuông lắc của thầy pháp reng reng từng hồi', -10)
def _(v):
    o = np.zeros(ns(4.4)); f0 = [1650, 1400, 1900][v]
    for a0, a1 in ((0, 1.0), (1.4, 2.4), (2.8, 3.5)):
        t0 = a0; k = 0
        while t0 < a1:
            put(o, modal(.6, f0 * U(.995, 1.005), [(1, 1, 4), (2.4, .5, 6), (3.9, .3, 9), (5.2, .2, 12)], .3), t0, 1 if k % 2 else .6); t0 += 1 / U(7, 9); k += 1
    return reverb(wid(o), 1.6, 0.3, 6000)


@reg(G5, 'amphong', 4, 'gió âm: luồng lạnh vụt qua, hú trầm + ngân lạnh', -8)
def _(v):
    d = [3.0, 2.2, 3.8, 2.6][v]; tt = T(d); n = len(tt); f0, f1 = [(1400, 350), (900, 300), (1800, 400), (600, 1200)][v]
    fc = f0 * (f1 / f0) ** (tt / d); e = np.sin(np.pi * tt / d) ** 2
    x = (varpeak(N(n), fc, 6) + varpeak(N(n), fc * 1.5, 8) * .5) * e
    sh = sum(np.sin(ph(np.full(n, f)) + U(0, 6)) for f in U(3000, 4500, 3)) * e ** 2 * .03
    return reverb(L.pan(x + sh, np.linspace(-.8, .8, n) * (1 if v % 2 else -1)), 3.0, 0.4, 6000)


@reg(G5, 'honluot', 3, 'hồn lướt qua: tiếng "aaa" thở dài trôi trái sang phải', -8)
def _(v):
    d = 3.2; tt = T(d); n = len(tt); dop = 1.05 - 0.1 * (tt / d)
    f = [360, 300, 440][v] * (1 - 0.15 * tt / d) * dop
    x = voice(f, ['a', 'o'], 1.1, .8) * np.sin(np.pi * tt / d) ** 2 * .5 + varpeak(N(n), 600 * dop, 3) * np.sin(np.pi * tt / d) ** 2 * .3
    return reverb(L.pan(x, np.linspace(-.9, .9, n)), 3.5, 0.5, 4000)


# ================= PHUONG TIEN & HIEN DAI
def eng(rpm, cyl=6, harm=12, rough=0.3, fc=900, stroke=4):
    ff = rpm / 60 * cyl / (stroke / 2); p = ph(ff)
    x = sum(np.sin(k * p + U(0, 6)) / k ** 0.7 for k in range(1, harm + 1))
    x = x * (1 + rough * 0.5 * lfn(len(p), 25)) + bp(N(len(p)), 1500, 4000) * (0.5 + 0.5 * np.sin(p)) ** 8 * .3
    return lp(x, fc)


@reg(G6, 'dongco_no', 3, 'xe khách đề máy xình xịch rồi nổ máy, nổ không tải', -8)
def _(v):
    d = 6.0; tt = T(d); n = len(tt); tc = [1.3, 1.8, 1.0][v]
    crank = (np.sin(ph(np.full(n, 700.)) + 0.5) * .1 + lp(N(n), 800) * np.abs(np.sin(np.pi * 4.5 * tt)) ** 4 * .6) * (tt < tc)
    rpm = np.where(tt < tc, 150, 700 + 800 * np.exp(-(tt - tc) * 2.2) * np.minimum(1, (tt - tc) / .25)) * (1 + .02 * lfn(n, 2))
    x = crank + eng(rpm) * np.clip((tt - tc) / .08, 0, 1)
    return fio(wid(x), .02, .5)


@reg(G6, 'dongco_tat', 3, 'tắt máy: máy giảm dần, giật cục rồi im', -8)
def _(v):
    d = 3.8; tt = T(d); n = len(tt); ts = [2.0, 1.6, 2.4][v]
    rpm = np.where(tt < ts, 720, 720 * np.exp(-(tt - ts) * 3.5)); rpm *= 1 + .02 * lfn(n, 2)
    x = eng(rpm) * np.where(tt < ts, 1, np.exp(-(tt - ts) * 2.5))
    put(x, lp(impact(.4, 80, 40, .8, .2), 400), ts + .7, .5)
    return fio(wid(x), .3, .3)


@reg(G6, 'dongco_chet', 3, 'xe chết máy: ho sù sụ, khục khặc, tắt ngấm', -8)
def _(v):
    d = 5.0; tt = T(d); n = len(tt); g = np.ones(n)
    for k in range(5): a = ns(U(.4, 3.0)); g[a:a + ns(U(.08, .25))] = 0
    g = lp(g, 40); rpm = 700 * (0.85 + 0.15 * g) * np.where(tt > 3.4, np.exp(-(tt - 3.4) * 3), 1)
    x = eng(rpm) * g * np.where(tt > 3.4, np.exp(-(tt - 3.4) * 2), 1)
    for k in range(4): put(x, lp(N(ns(.12)), 900) * dec(ns(.12), 25) * .8, U(.5, 3.5))
    if v == 2:
        m = ns(1.0); put(x, (np.sin(ph(np.full(m, 700.))) * .1 + lp(N(m), 800) * np.abs(np.sin(np.pi * 4.5 * T(1.0))) ** 4 * .6), 4.0)
    return wid(fio(x, .2, .1))


@reg(G6, 'phanh', 3, 'phanh gấp: lốp rít két dài, xe chồm', -6)
def _(v):
    d = 2.2; tt = T(d); n = len(tt); f = U(1100, 1600) * (1 + .03 * lfn(n, 15)) * (1 - .1 * tt / d)
    e = np.minimum(1, tt / .05) * np.clip((1.9 - tt) / .3, 0, 1)
    x = (lp(saw(ph(f)), 6000) * .4 + bp(N(n), 800, 5000) * .6) * e + lp(N(n), 200) * .2 * e
    o = np.zeros(ns(2.8)); put(o, x, 0); put(o, lp(impact(.6, 90, 45, .8, .3), 600), 1.9, .7)
    return reverb(wid(o), 1.5, 0.2, 5000)


@reg(G6, 'bamcoi', 3, 'bấm còi: xe khách bin / xe máy tin tin / ô tô', -8)
def _(v):
    if v == 0: tt = T(.9); x = lp(sum(saw(ph(np.full(len(tt), f))) for f in (311, 392)), 2500) * env(len(tt), .02, .08)
    elif v == 1:
        x = np.zeros(ns(.6))
        for t0 in (0, .3): tt = T(.18); put(x, lp(sum(sq(ph(np.full(len(tt), f))) for f in (440, 554)), 3500) * env(len(tt), .005, .02), t0)
    else: tt = T(1.4); x = lp(sum(saw(ph(np.full(len(tt), f))) for f in (370, 466)), 3000) * env(len(tt), .02, .1)
    return reverb(wid(x), 1.5, 0.25, 4000)


@reg(G6, 'dam', 3, 'đâm xe: rầm + kim loại méo + kính vỡ + mảnh văng', -4, .93)
def _(v):
    o = np.zeros(ns(3.5)); put(o, impact(2.0, 120, 34, 1.0, 1.0), 0)
    put(o, scatter(ns(.6), 80, [modal(.4, U(300, 2500), [(1, 1, U(10, 30)), (2.7, .5, 40)]) for _ in range(8)], envl=dec(ns(.6), 5)) * .8, 0)
    put(o, bp(N(ns(.8)), 300, 3000) * dec(ns(.8), 5) * .4, 0); put(o, glass(2.0) * .7, 0.04)
    for k in range(4): put(o, modal(.2, U(300, 900), [(1, 1, 30)]) * .3, U(.6, 1.5))
    return reverb(wid(o), 1.8, 0.25, 4000)


@reg(G6, 'dongco_xemay', 3, 'xe máy chạy vụt qua (pô nổ, Doppler)', -10)
def _(v):
    d = 5.0; tt = T(d); n = len(tt); tc = 2.5; sp = [1.5, 1.0, 2.2][v]
    rpm = 4800 * (1 + .05 * lfn(n, 1)) * (1 + 0.06 * -np.tanh((tt - tc) * sp))
    x = eng(rpm, 1, 20, .5, 2500) + bp(N(n), 300, 2000) * .2
    a = 1 / (1 + ((tt - tc) / (0.9 / sp)) ** 2)
    return L.pan(x * a, np.tanh((tt - tc) * 1.2 * sp) * .8)


@reg(G6, 'tauhoa', 2, 'tàu hoả chạy xa xình xịch, ray kêu cạch cạch', -12)
def _(v):
    d = 7.0; n = ns(d); tt = T(d); o = lp(N(n), 150) * .6 + lp(N(n), 600) * .2
    for t0 in np.arange(0.2, d - .3, 1.05):
        for dt in (0, .13): put(o, lp(impact(.15, 90, 60, .6, .5), 900), t0 + dt, .8)
    o *= np.sin(np.pi * tt / d) ** .5
    if v == 2:
        tt2 = T(1.6); put(o, lp(sum(saw(ph(np.full(len(tt2), f))) for f in (220, 262)), 1200) * env(len(tt2), .15, .4) * .4, 3.0)
    return reverb(wid(o), 3.0, 0.4, 1500)


@reg(G6, 'dt_rung', 3, 'điện thoại rung rè rè trên bàn', -8)
def _(v):
    o = np.zeros(ns(3.0)); tt = T(.45)
    for k in range(3):
        x = lp(sq(ph(np.full(len(tt), U(170, 200)))), 600) * .5 + (hp(N(len(tt)), 1500) * .15 * (v != 1)) * (0.5 + 0.5 * sq(ph(np.full(len(tt), 180.))))
        put(o, x * env(len(tt), .01, .02), k * 1.0)
    return wid(o)


TONES = [[76, 79, 81, 84], [72, 76, 79, 77], [74, 81, 79, 76]]   # nhac chuong tu soan


@reg(G6, 'dt_chuong', 3, 'điện thoại đổ chuông (nhạc chuông tự soạn, loa nhỏ)', -8)
def _(v):
    o = np.zeros(ns(4.0))
    for r in range(2):
        for k, m in enumerate(TONES[v]):
            tt = T(.4); f = mf(m); put(o, (np.sin(ph(np.full(len(tt), f))) + .3 * np.sin(ph(np.full(len(tt), 4 * f))) * np.exp(-tt * 30)) * np.exp(-tt * 8), r * 1.8 + k * .2)
    return reverb(wid(bp(o, 500, 6000)), 0.6, 0.15, 6000)


@reg(G6, 'tinnhan', 3, 'tin nhắn đến "ting"', -10)
def _(v):
    o = np.zeros(ns(.9)); seq = [[1319, 1760], [1568, 2093, 2637], [988]][v]
    for k, f in enumerate(seq): tt = T(.35); put(o, np.sin(ph(np.full(len(tt), f))) * np.exp(-tt * 12) * np.minimum(1, tt / .003), k * .09)
    if v == 2: put(o, bubble(600, .05, 60, 8) * .6, 0)
    return reverb(wid(o), 0.6, 0.15, 7000)


@reg(G6, 'radio', 3, 'radio rè rè dò sóng, tiếng người lẫn nhiễu', -10)
def _(v):
    d = 4.0; n = ns(d); tt = T(d); o = bp(N(n), 300, 5000) * .4 + scatter(n, 30, [hp(N(ns(.003)), 1000) * dec(ns(.003), 500)]) * .5
    wf = 800 * 2 ** (1.6 * np.sin(np.pi * tt / d * U(1, 2))); o += np.sin(ph(wf)) * .15 * (np.abs(lfn(n, .7)) > .6)
    path = [pick('aeiou') for _ in range(int(d * 4))]; bab = voice(130 * (1 + .1 * lfn(n, 2)), path, 1.0, .2) * (0.3 + 0.7 * np.abs(np.sin(np.pi * 4 * tt)))
    o += bp(bab, 300, 3000) * .5 * (0.5 + 0.5 * np.sin(2 * np.pi * tt / d * [1, 2, 0.5][v]))
    return fio(wid(o), .05, .2)


@reg(G6, 'tivi', 3, 'tivi mất sóng rào rào (v3: bật CRT tách)', -12)
def _(v):
    d = 4.0; n = ns(d); x = st2(lambda: hp(N(n), 200) * .6 + bp(N(n), 2000, 8000) * .3)
    x += wid(lp(saw(ph(np.full(n, 60.))), 400) * .08)
    if v == 2: put(x, lp(impact(.3, 200, 100, .5, 1), 3000), 0, 1.5)
    return fio(x, .02 if v == 2 else .1, .2)


@reg(G6, 'canhquat', 2, 'quạt trần quay vù vù đều, motor ù (6 s)', -12)
def _(v):
    d = 5.0; n = ns(d); tt = T(d); r = [1.2, 1.5, 0.9][v]
    x = lp(N(n), 1200) * (0.6 + 0.4 * np.sin(2 * np.pi * 3 * r * tt) ** 2) + np.sin(ph(np.full(n, 100.))) * .05 + np.sin(ph(np.full(n, 200.))) * .02
    for t0 in np.arange(0, d, 1 / r): put(x, hp(N(ns(.005)), 2000) * dec(ns(.005), 600) * .05, t0)
    return fio(wid(x), .3, .3)


@reg(G6, 'tulanh', 2, 'tủ lạnh ù ù (v2: ù rồi rơ-le ngắt)', -14)
def _(v):
    d = 5.0; n = ns(d); tt = T(d)
    x = lp(sum(np.sin(ph(np.full(n, 50. * k))) / k for k in range(1, 9)), 600) * .4 + lp(N(n), 300) * .2
    x *= 1 + .1 * np.sin(2 * np.pi * .3 * tt)
    if v == 1: x *= np.clip((4.2 - tt) / 1.5, 0, 1); put(x, modal(.05, 2000, [(1, 1, 150)], .5), 4.2, .6)
    return fio(wid(x), .02 if v == 1 else .3, .3)


# ================= STINGER
def hit0(x, head=0.04):
    """giu dinh lon nhat trong 40 ms dau: phan sau bi ha muot neu to hon 85% dinh dau"""
    x = st(x); h = ns(head); a = np.abs(x[:h]).max(); b = np.abs(x[h:]).max()
    if b > .85 * a:
        r = .85 * a / b; g = np.full(len(x), r); g[:h] = 1; k = ns(.03); g[h:h + k] = np.linspace(1, r, k); x = x * g[:, None]
    return x


CL = [[233.1, 246.9, 349.2, 370.0, 466.2, 493.9], [220, 233.1, 311.1, 329.6, 440, 466.2], [261.6, 277.2, 392, 415.3, 523.3, 554.4]]


def stab(fr, d=2.2):
    tt = T(d); x = sum(saw(ph(np.full(len(tt), f * dd))) for f in fr for dd in (1, 1.006, .994)) / len(fr)
    return lp(x, 5000) * np.exp(-tt * 2.5) * np.minimum(1, tt / .002)


@reg(G7, 'jump_chat', 3, 'jumpscare CHÁT: hợp âm nghịch chói + tiếng nứt, va ở 0 s', -2, .93)
def _(v):
    tt = T(2.2); x = mix(stab(CL[v]), stab([f * 2 for f in CL[v][:3]]) * .4, hp(N(len(tt)), 1500) * np.exp(-tt * 30) * .6, impact(1.5, 100, 35, 1, 1) * .8)
    return reverb(wid(np.tanh(x * 1.5)), 2.2, 0.35, 5000)


@reg(G7, 'jump_gao', 3, 'jumpscare GÀO: tiếng ma gào xé + dây rít, va ở 0 s', -2, .93)
def _(v):
    d = 2.0; tt = T(d); s = scream(1.5, [1050, 900, 1250][v], 1.2, ('a', 'e', 'a'), 4.0)
    strg = sum(saw(ph(f * (1 + .01 * np.sin(2 * np.pi * 12 * tt)))) for f in (1760, 1865, 2489)) * np.exp(-tt * 2) * .15
    return reverb(wid(mix(s, lp(strg, 6000), impact(1.0, 120, 40, .8, .8) * .6)), 2.5, 0.35, 5000)


def bowed(f, d, trem=0.0):
    tt = T(d); n = len(tt); fr = f if not np.isscalar(f) else np.full(n, f)
    x = sum(saw(ph(fr * dd)) for dd in (1, 1.008, .993)) / 3 + bp(N(n), 2000, 7000) * .15
    if trem: x *= 0.6 + 0.4 * np.sin(2 * np.pi * trem * tt)
    return lp(x, 7000)


@reg(G7, 'jump_rit', 3, 'jumpscare RÍT DÂY: vĩ cầm rít chói (nhát cắt / trượt), va ở 0 s', -3, .93)
def _(v):
    o = np.zeros(ns(2.0))
    if v == 0:
        for k, f in enumerate((1480, 1568, 1397, 1661)): put(o, bowed(f, .22) * np.exp(-T(.22) * 6), k * .19)
    elif v == 1: tt = T(1.4); put(o, bowed(2600 * (1400 / 2600) ** (tt / 1.4), 1.4, 9) * np.exp(-tt * 1.2), 0)
    else: tt = T(1.2); put(o, bowed(1200 * 2 ** (tt / 1.2), 1.2, 14) * np.minimum(1, (1.2 - tt) / .2) + bowed(1210, 1.2) * np.exp(-tt * 8), 0)
    return reverb(wid(o), 2.0, 0.3, 6000)


@reg(G7, 'jump_bum', 3, 'jumpscare BÙM TRẦM: nổ trầm sâu + đồng thau thấp, va ở 0 s', -2, .93)
def _(v):
    d = 3.5; tt = T(d); s = [1, .85, 1.2][v]
    sub = np.sin(ph((55 * np.exp(-tt * 1.5) + 28) * s)) * np.exp(-tt * 1.2)
    br = lp(sum(saw(ph(np.full(len(tt), f * s))) for f in (55, 58.3, 82.4)), 400) * np.exp(-tt * 1.0) * .5
    return hit0(reverb(wid(np.tanh(mix(sub, impact(3.0, 90, 28, 1.0, .5) * .8, br) * 2)), 3.5, 0.35, 1500))


def riser_hit(D, v):
    tt = T(D); n = len(tt); p = tt / D; base = [110, 98][v]
    tones = sum(saw(ph(base * r * 2 ** (p * 2) * (1 + .003 * np.sin(2 * np.pi * (4 + 12 * p) * tt)))) for r in (1, 1.06, 1.5))
    tones = lp(tones, 500) * (1 - p) + lp(tones, 6000) * p
    pre = (tones * .4 + sweep_filter(N(n), 300, 8000, 1.0) * .6) * p ** 2.5
    tt2 = T(2.5); hit = mix(stab(CL[v]) * .6, impact(2.5, 100, 32, 1, .8)) * np.minimum(1, tt2 / .002)
    o = np.zeros(n + len(hit)); o[:n] += pre; o[n:] += hit
    return reverb(wid(np.tanh(o * 1.3)), 2.5, 0.3, 5000), D


for _D in (3, 5, 8):
    reg(G7, f'riser{_D}', 2, f'riser {_D} s dồn lên rồi nổ (điểm va ghi trong tên: hitAt{_D * 1000}ms)', -6, .93)(lambda v, D=_D: riser_hit(D, v))


@reg(G7, 'hittram', 3, 'hit trầm: bùm + chiêng thấp ngân (đổi chương, lộ mặt)', -4, .93)
def _(v):
    d = 4.0; tt = T(d); f = [55, 49, 62][v]
    g = sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt * k) for r, a, k in ((1, 1, .8), (2.0, .4, 1.4), (2.98, .2, 2)))
    return reverb(wid(mix(impact(3.0, 70, 30, 1.0, .3), g * .5)), 4.0, 0.4, 1500)


@reg(G7, 'whoosh', 4, 'whoosh tối chuyển cảnh (vụt qua, trầm)', -8)
def _(v):
    d, f0, f1, q = [(1.0, 200, 2500, 1.0), (1.4, 150, 1800, .9), (0.7, 300, 3500, 1.2), (1.6, 120, 1500, .8)][v]
    w = L.synth.whoosh(d, f0, f1, q); n = len(w); tt = T(d)[:n]
    sub = np.sin(ph(60 * (1 + tt / d))) * np.sin(np.pi * tt / d) ** 2 * .3
    return reverb(L.filt0(w, 'lowpass', 4000) + st(sub), 1.8, 0.3, 4000)


def hutnguoc(D, v):
    o = np.zeros(ns(5.0)); put(o, mix(stab(CL[v]) * .7, impact(2.0, 100, 35, 1, .5) * .6), 0)
    put(o, L.ding(330 * [1, 1.12, .9][v], 4.5, .5) * .4, 0)
    w = reverb(wid(o), 4.0, 0.7, 4000)[::-1]; w = w[-ns(D):]
    return w * (np.linspace(0, 1, len(w)) ** 1.5)[:, None], D


for _k, _D in enumerate((1.5, 2.5, 3.5)):
    reg(G7, f'hutnguoc{_k + 1}', 2, f'rút âm ngược {_D} s: dồn lên rồi CỤT ngay (hitAt = chỗ cụt)', -6, .9, .004)(lambda v, D=_D: hutnguoc(D, v))


@reg(G7, 'uutai', 2, 'ù tai sau va đập: tiếng o o cao + thế giới bị bóp nghẹt dần', -8)
def _(v):
    d = 7.0; tt = T(d); n = len(tt); f = [4200, 5600, 3600][v]
    ring = (np.sin(ph(np.full(n, f))) + .3 * np.sin(ph(np.full(n, f * 1.003)))) * np.minimum(1, tt / .05) * np.exp(-tt * .35) * .15
    w = np.clip(tt / 3.0, 0, 1); nz = N(n); world = (lp(nz, 5000) * (1 - w) ** 2 + lp(nz, 1200) * 2 * w * (1 - w) + lp(nz, 250) * w ** 2) * .3 * np.exp(-tt * .25)
    o = ring + world; put(o, lp(impact(.6, 80, 40, .8, .2), 300), 0, .6)
    return wid(fio(o, 0, 1.0))


@reg(G7, 'nhiptim_ngat', 2, 'nhịp tim chậm dần, nhỏ dần rồi lịm (ngất)', -6)
def _(v):
    o = np.zeros(ns(11.0)); t0 = 0
    for k, g in enumerate([0.65, 0.7, 0.8, 0.95, 1.15, 1.4, 1.75, 2.2]):
        put(o, lp(lubdub_(0.2), 300 - 25 * k) * (1 - 0.09 * k), t0); t0 += g * [1, 1.1, .9][v]
    tt = T(len(o) / SR); o += np.sin(ph(np.full(len(o), 3000.))) * .01 * np.exp(-tt * .3)
    return wid(o)


def lubdub_(gap):
    from audio2_sfx import lubdub
    return lubdub(gap)


# ================= NHAC NGAN
LOGO = [(62, 0.0), (69, 0.32), (67, 0.64), (74, 1.0)]   # motif logo kenh tu soan: D4 A4 G4 D5 (not cuoi nhan xuong)


def bau(f, d, bend=0.0, at=0.6):
    """dan bau tong hop: sin trong + uon cao do bang can dan"""
    tt = T(d); fb = f * 2 ** (bend / 12 * np.clip((tt - d * at) / (d * (1 - at) * .6 + 1e-9), 0, 1)) * (1 + 0.006 * np.minimum(1, tt / .5) * np.sin(2 * np.pi * 5.5 * tt))
    x = np.sin(ph(fb)) + 0.15 * np.sin(ph(2 * fb)) + 0.05 * np.sin(ph(3 * fb))
    return (x + hp(N(len(tt)), 1500) * np.exp(-tt * 80) * .2) * np.minimum(1, tt / .006) * np.exp(-tt * 0.8)


@reg(G8, 'nhac_modau', 2, 'logo âm mở đầu kênh 6,5 s: motif 4 nốt Rê–La–Sol–Rê + chuông + đuôi vang', -4, .9)
def _(v):
    o = np.zeros((ns(6.5), 2)); tt = T(6.5)
    o += wid(lp(sum(saw(ph(np.full(len(tt), f))) for f in (36.7, 55.0, 73.4)), 300) * np.minimum(1, tt / 1.5) * np.exp(-np.clip(tt - 3, 0, None)) * .25)
    for k, (m, t0) in enumerate(LOGO):
        last = k == len(LOGO) - 1
        x = bau(mf(m), 3.5 if last else 1.2, -1.0 if last else 0) if v == 0 else modal(3.0 if last else 1.5, mf(m + 12), [(1, 1, 1.2), (2.32, .4, 2), (4.25, .2, 3)], .3)
        put(o, x, 0.3 + t0, 1.0, -0.2 + 0.15 * k)
    put(o, bigbell(146.8, 5.0) * .35, 1.35, 1.0, .3)
    return fio(L.filt0(reverb(o, 3.5, 0.45, 4000), 'lowpass', 9000)[:ns(7.6)], 0, 1.5)


@reg(G8, 'nhac_chuong', 3, 'nhạc chuyển chương 4 s (chuông + 2 nốt motif)', -6, .9)
def _(v):
    o = np.zeros((ns(4.0), 2))
    if v == 0:
        put(o, bigbell(146.8, 3.5) * .5, 0); put(o, bau(mf(69), 1.0), .25, .8, -.2); put(o, bau(mf(74), 2.5, -1), .6, .8, .2)
    elif v == 1:
        tt = T(3.5); put(o, lp(saw(ph(np.full(len(tt), 36.7))), 300) * np.sin(np.pi * tt / 3.5) * .4, 0)
        put(o, mo_tok(700), 0.2); put(o, mo_tok(560), 0.7, .8); put(o, L.ding(587, 3.0, .4) * .3, 1.1)
    else:
        w = reverb(wid(modal(3.0, 587, [(1, 1, 1), (2.32, .5, 1.6), (4.25, .3, 2.4)], .3)), 2.5, .6, 4000)[::-1][-ns(1.2):] * np.linspace(0, 1, ns(1.2))[:, None] ** 2
        put(o, w, 0); put(o, modal(2.8, 587, [(1, 1, 1), (2.32, .5, 1.6), (4.25, .3, 2.4)], .3), 1.2)
    return fio(reverb(o, 2.8, 0.4, 4500)[:ns(4.8)], 0, 1.0)
