"""audio.py (pack kiep) — am thanh rieng ngach "kiep nguoi trong su", 100% tong hop bang code, khong dung mau am hay nhac cua ai.
  Nhac nen (dan tranh, sao truc, dan bau; giai dieu tu soan, ngu cung): bed kpke | kpam | kpbuon | kpcang | kplang | kpket
  Tieng nen: sfx/amb_kp_<ten>.wav (loop lien mach) — bang canh -> nen o am.json
  Hieu ung: sfx/kp_<ten>__<k>.wav — bang hanh dong -> tieng o am.json
Chay boi audio/build_audio.py. File da co thi bo qua (--lai de lam lai het). Loi hoa tau, hieu ung goc: audio2_*.py (thu vien chung cua H2)."""
import os, sys, glob
PACK = os.path.dirname(os.path.abspath(__file__)); AUDIO = os.path.join(os.path.dirname(os.path.dirname(PACK)), 'audio')
sys.path.insert(0, AUDIO); sys.path.insert(0, PACK)
import numpy as np
import audio2_lib as L
from audio2_lib import SR, T, U, N, ns, lp, hp, bp, ph, mf, put, wid, st, st2, modal, env, dec, hann, reverb, seed, save_sfx, write, loopify, scatter, stickslip, bubble, lfn, qf
import audio2_sfx, audio2_sfx2, audio2_amb as A, audio2_nhac as NH
from audio2_nhac import sao, drone, chord, seq, boom
from audio2_sfx2 import bau, bigbell
from music import pad

# ---------- nhac cu
def tranh(f, d, nhan=0.0, v=1.0):
    """dan tranh: day thep gay, tat nhanh dan theo boi am, rung sau khi gay; nhan = nhan day len bao nhieu nua cung"""
    tt = T(d); k = np.clip((tt - .12) / .2, 0, 1); fb = f * 2 ** (nhan / 12 * k) * (1 + .005 * k * np.sin(2 * np.pi * 5.6 * tt)); x = np.zeros(len(tt)); p = ph(fb)
    for h in range(1, 12):
        if f * h > 11000: break
        x += np.sin(h * p + h) * (abs(np.sin(np.pi * h * .13)) + .12) / h ** .85 * np.exp(-tt * (1.5 + .62 * h + f / 700))
    return (x + hp(N(len(tt)), 2500) * np.exp(-tt * 260) * .35) * np.minimum(1, tt / .0012) * np.minimum(1, (d - tt) / .15) * v * .5
def vuot(buf, t0, ms, buoc=.055, g=.12, p=-.3):
    for i, m in enumerate(ms): put(buf, tranh(mf(m), 2.4), t0 + i * buoc, g * (.7 + .3 * i / len(ms)), p + .07 * i)
NC = {0: [50, 53, 55, 57, 60, 62, 65, 67, 69, 72, 74], 1: [48, 50, 52, 55, 57, 60, 62, 64, 67, 69, 72, 74]}
NH.BEDS.clear(); bed, cont, end = NH.bed, NH.cont, NH.end

@bed('kpke', 'Dm', 72, 32, 2, 'ke chuyen, to mo: dan tranh rai thua, trong nho, sao diem', rev=(2.4, .26, 4600))
def _(buf, t0, ci, c):
    b = c['beat']
    for k, ch in enumerate([[50, 57, 62], [48, 55, 60], [53, 57, 60], [55, 58, 62]] * 2):
        t = t0 + k * 4 * b; put(buf, pad(chord(ch), 4 * b + 1, 900), t, .13)
        for i, m in enumerate([ch[0], ch[1], ch[2], ch[1] + 12, None, ch[2] + 12, ch[1], None]):
            if m: put(buf, tranh(mf(m), 1.9, 0, .8 if i else 1), t + i * b / 2 + U(0, .01), .17, -.25 + .06 * i)
        put(buf, lp(L.impact(.5, 95, 60, .8, .05), 300), t, .13)
    seq(buf, t0 + (4 if ci % 2 else 20) * b, b, [(74, 1.5), (72, .5), (69, 2), (67, 1), (69, 3)], sao, .075, .3)
@cont
def _(n, c): return drone(n, [73.42, 110.], c['L'], 320, .05)
@end
def _(buf, c): vuot(buf, 0, [50, 57, 62, 65, 69, 74]); put(buf, pad(chord([50, 57, 62]), 7, 900), 0, .2)

@bed('kpam', 'C', 66, 32, 2, 'am, gan gui: sao truc va dan tranh, hop am sang', rev=(2.8, .32, 4600))
def _(buf, t0, ci, c):
    b = c['beat']
    for k, ch in enumerate([[48, 55, 64], [45, 52, 60], [53, 57, 60], [55, 59, 62]] * 2):
        t = t0 + k * 4 * b; put(buf, pad(chord(ch), 4 * b + 1.4, 1200), t, .22); put(buf, tranh(mf(ch[0]), 3.2), t, .16, -.2)
        for i in range(1, 4): put(buf, tranh(mf(ch[i % 3] + 12), 2.2, 0, .7), t + i * b + U(0, .015), .13, .1 * i)
    seq(buf, t0, b, [(None, 2), (76, 1), (74, 1), (72, 2), (69, 2), (67, 3), (None, 1), (69, 1), (72, 1), (74, 2), (76, 4), (None, 2), (74, 1), (72, 1), (69, 2), (67, 4)], sao, .1, .22)
@end
def _(buf, c): vuot(buf, 0, [48, 55, 60, 64, 67, 72, 76]); put(buf, pad(chord([48, 55, 64]), 8, 1200), 0, .28)

@bed('kpbuon', 'Am', 56, 32, 2, 'buon, nho: dan bau tren hoi dem mong', rev=(3.6, .42, 3600))
def _(buf, t0, ci, c):
    b = c['beat']
    for k, ch in enumerate([[45, 52, 60], [41, 48, 57], [43, 50, 59], [45, 52, 57]] * 2): put(buf, pad(chord(ch), 4 * b + 2, 750), t0 + k * 4 * b, .25)
    seq(buf, t0, b, [(69, 2, 0), (72, 1, 0), (74, 3, -2), (None, 2), (69, 1, 0), (67, 1, 0), (64, 4, 0), (None, 2), (67, 2, 2), (69, 2, 0), (64, 3, 0), (None, 1), (62, 2, 0), (64, 1, 0), (57, 5, 0)], lambda f, d, u=0: bau(f, d, u), .22, -.08)
@cont
def _(n, c): return drone(n, [55., 82.41], c['L'], 300, .05)
@end
def _(buf, c): put(buf, bau(mf(57), 6, -1, .5), 0, .26); put(buf, pad(chord([45, 52, 60]), 7.5, 750), 0, .25)

@bed('kpcang', 'Dm', 84, 32, 2, 'cang: trong tram, tranh bit day, drone', rev=(2.2, .25, 3200))
def _(buf, t0, ci, c):
    b = c['beat']
    for k in range(8):
        t = t0 + k * 4 * b
        for i, g in enumerate([1, 0, .45, .7]):
            if g: put(buf, lp(L.impact(.6, 85, 48, 1, .04), 210), t + i * b, .34 * g)
        for i in range(8):
            m = [50, 50, 53, 50, 51, 50, 48, 50][(i + k) % 8]; x = tranh(mf(m), .32); put(buf, lp(x, 1500) * dec(len(x), 9), t + i * b / 2, .2, -.3 + .08 * i)
        if k % 4 == 3: put(buf, sao(mf(63), 2.6), t + b, .055, .35)
@cont
def _(n, c): return drone(n, [36.71, 55., 73.42], c['L'], 360, .13)
@end
def _(buf, c): put(buf, boom(), 0, .55); put(buf, pad(chord([38, 45, 51]), 6, 500), 0, .22)

@bed('kplang', 'Am', 46, 16, 3, 'gan nhu im: mot not bau, hoi dem rat mong (doan noi that)', rev=(4.2, .5, 3000))
def _(buf, t0, ci, c):
    b = c['beat']; put(buf, pad(chord([45, 52]), 9 * b, 480), t0, .24); put(buf, pad(chord([41, 48]), 8 * b, 480), t0 + 8 * b, .24)
    seq(buf, t0 + 3 * b, b, [(57, 5, 0), (None, 3), (60, 4, -1)], lambda f, d, u=0: bau(f, d, u), .12)
@end
def _(buf, c): put(buf, pad(chord([45, 52]), 8, 480), 0, .24)

@bed('kpket', 'F', 62, 32, 2, 'giai toa, ket: hop am mo rong, tranh vuot, sao va bau doi dap', rev=(3.4, .4, 4400))
def _(buf, t0, ci, c):
    b = c['beat']
    for k, ch in enumerate([[41, 48, 57, 64], [48, 55, 64, 67], [50, 57, 60, 65], [46, 53, 58, 65]] * 2):
        t = t0 + k * 4 * b; put(buf, pad(chord(ch), 4 * b + 2, 1300), t, .27)
        for i, m in enumerate(ch + [ch[2] + 12]): put(buf, tranh(mf(m), 2.8, 0, .85), t + i * b * .5, .12, -.3 + .12 * i)
        if k % 4 == 3: vuot(buf, t + 2 * b, [60, 62, 65, 67, 69, 72, 74, 77], .07, .075)
    seq(buf, t0, b, [(72, 3), (69, 1), (67, 2), (65, 2), (None, 2), (67, 1), (69, 1), (72, 4)], sao, .1, .25)
    seq(buf, t0 + 16 * b, b, [(65, 3, 0), (67, 1, 0), (69, 4, 0), (None, 2), (67, 2, -2), (60, 4, 0)], lambda f, d, u=0: bau(f, d, u), .17, -.2)
@end
def _(buf, c): vuot(buf, 0, [41, 48, 53, 57, 60, 65, 69, 72], .08, .14); put(buf, pad(chord([41, 48, 57, 64]), 9, 1300), 0, .32); put(buf, bigbell(174.6, 7), .4, .05)

# ---------- hieu ung: lay lai tu thu vien chung (ten moi -> ten goc) + tieng rieng cua ngach
LAI = dict(gio='rung_gio', la='laxao', canhgay='canhgay', song='songvo', suoi='suoi', giot='nhogiot', soi='soiuc', lua='lachtach', cuino='cuino', ech='ech', cu='cu', qua='quakeu', chosua='chosua', gagay='gagay', nguahi='nguahi', trau='traurong', chan='chan_chay',
           thogap='thogap', thodai='thoradai', nin='ninthoi', tim='nhiptim_cham', timnhanh='nhiptim_nhanh', ho='ho', nuc='nucno', cua='cua_keot', dapcua='cua_godon', gocua='cua_go3', then='thencai', san='sango', giuong='giuong', batvo='batvo', roi='vatroi', le='levatnang', giay='giay',
           tatden='nentat', chuongchua='hongchung', mo='tieng_mo', khanh='khanh', chieng='chieng', trong='trongdinh', xu='xulan', xich='xich', sam='tiengsam_xa', samgan='tiengsam_gan', hit='hittram', luot='whoosh')
RIENG = {}
def rieng(ten, k=3, pk=.85):
    def d(fn): RIENG[ten] = (fn, k, pk); return fn
    return d
def lacdong(f=1.0, v=1.0):
    """mot tieng luc lac dong: vo dong day, hat ben trong va hai nhip"""
    o = np.zeros(ns(1.7)); f0 = 1180 * f
    for u, a in ((0, 1), (.052 + U(0, .02), .5), (.115 + U(0, .02), .22)): put(o, modal(1.4, f0 * U(.995, 1.005), [(1, 1, 4.2), (1.51, .55, 5.5), (2.32, .5, 8), (3.17, .3, 12), (4.4, .16, 20)], .22), u, a)
    return o * v
@rieng('lucrung', 3)
def _(v): return reverb(wid(lacdong(1 - .03 * v)), 1.6, .24, 6000)
@rieng('lucba', 2)
def _(v):
    o = np.zeros(ns(4.4))
    for i in range(3): put(o, lacdong(1 - .01 * i), i * (.86 if v else .78), 1)
    return reverb(wid(o), 2.2, .3, 5600)
@rieng('lucchay', 3, .6)
def _(v):
    o = np.zeros(ns(2.6))
    for i in range(8): put(o, lacdong(U(.97, 1.03), U(.35, .7))[:ns(.5)] * dec(ns(.5), 5), i * .3 + U(0, .03))
    return reverb(wid(o), .8, .14, 6000)
@rieng('lucxa', 2, .5)
def _(v):
    o = np.zeros(ns(3.4))
    for i in range(5): put(o, lacdong(U(.98, 1.02), .3 + .1 * i), i * .46)
    return lp(reverb(wid(o), 3, .6, 3000), 2600)
def buoc(k, nhip, nang=1.0):
    o = np.zeros(ns(k * nhip + .4))
    for i in range(k): n = ns(.15); x = lp(N(n), 420) * dec(n, 42) * 1.6 + bp(N(n), 900, 3600) * dec(n, 60) * .28 + np.sin(ph(np.linspace(105, 58, n))) * dec(n, 40) * .8; put(o, x, i * nhip + U(0, .015), nang * U(.75, 1) * (1 if i % 2 else .86))
    return o
@rieng('buocdi', 3, .5)
def _(v): return wid(buoc(4, .5, .8), 7)
@rieng('buocchay', 3, .7)
def _(v): return wid(buoc(8, .285), 7)
@rieng('chanvap', 2)
def _(v): return wid(L.mix(buoc(2, .13, 1.2), bp(N(ns(.6)), 700, 3000) * dec(ns(.6), 9) * .35), 9)
@rieng('vachthan', 4, .6)
def _(v): d = U(.22, .3); n = ns(d); return wid(bp(N(n), 1500, 6200) * hann(n) ** .5 * (1 + .6 * np.sign(np.sin(ph(np.full(n, 95.))))), 5)
@rieng('dongtrien', 2)
def _(v): return reverb(wid(L.mix(lp(L.impact(.5, 150, 62, 1, .3), 1100), bp(N(ns(.12)), 600, 2600) * dec(ns(.12), 40) * .4)), .7, .14, 3000)
@rieng('latsach', 3, .6)
def _(v): d = .5; n = ns(d); tt = T(d); return wid(bp(N(n), 1300, 7600) * (np.exp(-((tt - .1) / .05) ** 2) * .6 + np.exp(-((tt - .3) / .075) ** 2)), 9)
@rieng('traigiay', 3, .55)
def _(v): d = .75; n = ns(d); tt = T(d); return wid(bp(N(n), 1100, 6200) * np.sin(np.pi * tt / d) ** 2 * (.45 + .55 * np.abs(lfn(n, 22))), 9)
@rieng('chuhien', 3, .5)
def _(v): return reverb(wid(tranh(mf([74, 69, 72][v]), 1.3) * .6), 1, .22, 5000)
@rieng('themuc', 2, .7)
def _(v):
    o = np.zeros((ns(3.4), 2)); vuot(o, 0, [50, 57, 62, 65, 69, 74] if v == 0 else [74, 69, 65, 62, 57, 50], .06, .5); put(o, boom(), .34, .5); return reverb(o, 2.4, .35, 4500)
@rieng('lat', 2, .9)
def _(v): o = np.zeros((ns(4), 2)); put(o, boom(), 0, 1); put(o, bau(mf(45), 3.6, -1.5, .3), .05, .5); return reverb(o, 3, .4, 3000)
@rieng('gamgu', 3, .75)
def _(v): d = 2.2; n = ns(d); f = 52 + 9 * np.sin(np.pi * T(d) / d) + 2 * lfn(n, 5); x = L.voice(f, ['u', 'o', 'u'], .62, .35, .8, 1500); return reverb(wid(x * hann(n) ** .7 * (.6 + .4 * np.abs(lfn(n, 13)))), 2, .3, 1800)
@rieng('choi', 3, .5)
def _(v):
    o = np.zeros(ns(2.4))
    for i in range(3): d = .5; put(o, bp(N(ns(d)), 1600, 7000) * hann(ns(d)) * (.6 + .4 * np.abs(lfn(ns(d), 40))), i * .74)
    return wid(o, 9)
@rieng('nuocdo', 2, .55)
def _(v): n = ns(1.8); return wid(scatter(n, 60, [bubble(U(420, 1500), .06, 55, 5) for _ in range(6)], envl=hann(n)) + bp(N(n), 500, 2600) * hann(n) * .13)
@rieng('aovai', 3, .4)
def _(v): n = ns(.7); return wid(bp(N(n), 500, 3400) * hann(n) * (.5 + .5 * np.abs(lfn(n, 14))), 11)
@rieng('om', 2, .5)
def _(v): n = ns(.8); return wid(L.mix(bp(N(n), 350, 2300) * hann(n) * .6, lp(L.impact(.35, 90, 60, .6, .02), 260) * .7), 11)
@rieng('gao', 2, .6)
def _(v): n = ns(1.6); return wid(scatter(n, 900, [modal(.018, U(2600, 6500), [(1, 1, 260)]) for _ in range(6)], envl=hann(n)), 6)
@rieng('da', 2, .7)
def _(v):
    o = np.zeros(ns(.9))
    for u, a in ((0, 1), (.13, .4), (.21, .2)): put(o, modal(.3, U(620, 900), [(1, 1, 45), (1.63, .7, 60), (2.71, .5, 80)], .5), u, a)
    return reverb(wid(o), .9, .16, 3500)
@rieng('vacham', 3, .8)
def _(v):
    """binh khi va nhau: tieng thep sang, nhieu bac am khong hai hoa, tat nhanh"""
    o = np.zeros(ns(1.4)); f0 = U(1750, 2250)
    put(o, modal(1.1, f0, [(1, 1, 7), (1.74, .72, 10), (2.41, .55, 14), (3.63, .34, 20), (5.17, .2, 30), (6.9, .12, 44)], .3), 0, 1)
    put(o, bp(N(ns(.09)), 2400, 9000) * dec(ns(.09), 55) * .45, 0, 1)
    if v: put(o, modal(.7, f0 * U(.88, .96), [(1, 1, 9), (1.71, .6, 13), (2.5, .4, 19)], .25), .07 + .03 * v, .55)
    return reverb(wid(o, 7), 1.3, .2, 6500)
@rieng('nopha', 2, .9)
def _(v):
    """dai bac: cu no tram, duoi vang doi lai"""
    o = np.zeros(ns(3.2))
    put(o, lp(L.impact(1.8, 95, 32, 1.5, .5), 900), 0, 1)
    put(o, lp(N(ns(.5)), 420) * dec(ns(.5), 7) * .5, .01, 1)
    put(o, lp(L.impact(1.1, 70, 28, 1.1, .2), 500), .42 + .1 * v, .3)
    return reverb(wid(o, 5), 2.6, .34, 2200)
@rieng('tungbui', 2, .5)
def _(v):
    """hat mot nam tro bui: tieng phut roi lao xao roi xuong"""
    d = 1.3; n = ns(d); tt = T(d)
    x = bp(N(n), 900, 5200) * np.exp(-((tt - .06) / .05) ** 2) * .9
    x = x + bp(N(n), 300, 2400) * np.exp(-tt * 3.2) * .3
    return wid(x, 11)
@rieng('tre', 2, .7)
def _(v): return reverb(wid(modal(.5, 380 + 60 * v, [(1, 1, 16), (2.03, .5, 26), (3.1, .25, 38)], .35)), .7, .14, 4000)
@rieng('nutre', 2)
def _(v):
    o = np.zeros(ns(.8))
    for i in range(6): put(o, modal(.12, U(700, 1900), [(1, 1, 70), (2.1, .6, 90)], 1), i * .045 + U(0, .02), U(.4, 1))
    return reverb(wid(o), .7, .15, 5000)
@rieng('duoc', 2, .5)
def _(v): d = 1.4; n = ns(d); return wid(lp(N(n), 900) * hann(n) * (.5 + .5 * np.abs(lfn(n, 9))) + bp(N(n), 1500, 5000) * hann(n) * .1, 13)

# ---------- tieng nen
NEN = ['deomua', 'runggia', 'rungtre', 'bensong', 'langdem', 'nghiadia', 'mieuhoang', 'chua', 'langngay', 'lua', 'biendem', 'suoi', 'ruongdem', 'demtinh', 'muadem', 'hangda']   # bo chonoi, chodem: co tieng may ghe, xe may
RN = {}
def nen(ten):
    def d(fn): RN[ten] = fn; return fn
    return d
n = A.n
@nen('trongnha')
def _(): b = st2(A.c_room, n) * .7 + st2(A.c_wind, n, 420) * .1; A.ev(b, A.bird, 4, .05); A.ev(b, lambda: audio2_sfx.croak(120), 0, .1); return b
@nen('trongnhadem')
def _(): return st2(A.c_room, n) * .5 + st2(A.c_wind, n, 380) * .12 + lp(A.crickets(n, 4, .32), 3900)
@nen('cung')
def _(): b = st2(A.c_room, n) * .6 + st2(A.c_wind, n, 520) * .2; A.ev(b, A.bird, 9, .1); A.ev(b, lambda: bigbell(196., 5), 1, .05); return reverb(b, 2.2, .22, 4200)[:n]
@nen('choque')
def _(): b = st2(A.c_crowd, n, 7) * .5 + st2(A.c_wind, n, 500) * .1; A.ev(b, A.bird, 5, .08); A.ev(b, A.clink, 10, .09); return b
@nen('pho')
def _(): b = st2(A.c_crowd, n, 5) * .34 + st2(A.c_wind, n, 480) * .14; A.ev(b, A.clink, 7, .08); A.ev(b, lambda: wid(buoc(6, .48)), 5, .12); return b
@nen('chayloan')
def _(): b = st2(A.c_crowd, n, 6) * .42 + st2(audio2_sfx.fire_mono, A.D) * .35 + st2(A.c_wind, n, 520) * .3; A.ev(b, lambda: lp(L.impact(1.6, 80, 34, 1, .1), 240), 5, .5); A.ev(b, lambda: wid(buoc(9, .29)), 7, .22); return b
@nen('deodem')
def _(): b = st2(A.c_wind, n, 620, 420) * .55 + st2(A.c_leaves, n) * .14 + A.crickets(n, 3, .14); A.ev(b, lambda: A.sfxw('cu', 0), 1, .14); return b
@nen('lahien')
def _(): b = st2(A.c_wind, n, 480) * .2 + st2(A.c_leaves, n) * .06; A.ev(b, A.bird, 12, .13); A.ev(b, lambda: A.sfxw('gagay', 0), 1, .07); return b

def lam(job):
    k, ten = job; seed('kiep_' + k + ten)
    if k == 'nhac': return NH.render_bed(next(e for e in NH.BEDS if e['key'] == ten))
    if k == 'nen':
        x = RN[ten]() if ten in RN else next(a['fn'] for a in A.AMB if a['name'] == ten)()
        x = loopify(np.asarray(x)[:A.n], A.LOOP, A.XF); return write(os.path.join(L.SFXD, f'amb_kp_{ten}.wav'), x / (np.abs(x).max() + 1e-9) * .7)
    if ten in RIENG: fn, so, pk = RIENG[ten]; fade = .12
    else: e = next(e for e in L.CAT if e['name'] == LAI[ten]); fn, so, pk, fade = e['fn'], e['n'], e['pk'], e['fade']
    for v in range(so):
        seed(f'kiep_{ten}{v}'); x = fn(v); hit = ''
        if isinstance(x, tuple): x, h = x; hit = f'_hitAt{int(h * 1000)}ms'
        save_sfx(f'kp_{ten}{hit}__{v + 1}', x, pk, fade)
    return ten

if __name__ == '__main__':
    from multiprocessing import get_context
    os.makedirs(L.SFXD, exist_ok=True); os.makedirs(L.MUSD, exist_ok=True); lai = '--lai' in sys.argv; co = lambda m: not lai and glob.glob(m)
    J = [('nhac', e['key']) for e in NH.BEDS if not co(f"{L.MUSD}/bed_{e['key']}_*.wav")] + [('nen', a['name']) for a in A.AMB if a['name'] in NEN and not co(f"{L.SFXD}/amb_kp_{a['name']}.wav")] + [('nen', k) for k in RN if not co(f'{L.SFXD}/amb_kp_{k}.wav')] + [('sfx', k) for k in [*RIENG, *LAI] if not co(f'{L.SFXD}/kp_{k}_*.wav')]
    if J:
        with get_context('spawn').Pool(min(int(os.environ.get('AUDIO_JOBS', 6)), os.cpu_count() or 2)) as p:
            for _ in p.imap_unordered(lam, J): pass
    print(f'[audio] kiep: {len(J)} file moi, {len(NH.BEDS)} nhac, {len(RN) + sum(a["name"] in NEN for a in A.AMB)} nen, {len(RIENG) + len(LAI)} hieu ung')
