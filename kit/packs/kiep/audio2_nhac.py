"""audio2_nhac.py — nhac nen v2: music/bed_<key>_<Giong>_<bpm>bpm.wav (loop lien mach) + music/tail_<key>.wav (ban ket).
Cach lam loop: render ncyc+2 chu ky, lay tu chu ky thu 2 (da co duoi vang cua chu ky truoc), tron cheo ngan phan dau voi
dau chu ky ke tiep -> mau cuoi noi thang mau dau. Drone dung tan so tron chu ky (qf) nen lap khit pha.
Moi giai dieu deu tu soan (ngu cung / hoi oan), khong dung bai hat hay bai ru co that."""
import numpy as np
import audio2_lib as L
from audio2_lib import SR, lp, hp, bp, reverb, ding, impact, ns, T, N, U, ph, mf, qf, saw, dec, env, wid, st, put, formant, modal, soften, write
from music import pad, piano, pluck, sub
from audio2_sfx2 import bau, bigbell, mo_tok, stickslip

BEDS = []


def bed(key, giong, bpm, beats, ncyc, desc, rev=(3.5, .4, 3500), xf=1.5):
    def deco(body):
        BEDS.append(dict(key=key, giong=giong, bpm=bpm, beats=beats, ncyc=ncyc, desc=desc, rev=rev, xf=xf, body=body, cont=None, end=None))
        return body
    return deco


def cont(fn): BEDS[-1]['cont'] = fn; return fn
def end(fn): BEDS[-1]['end'] = fn; return fn


def drone(n, fs, Lp, cut=450, amp=.2, wob=.05):
    tt = np.arange(n) / SR; x = sum(saw(2 * np.pi * qf(f, Lp) * tt + U(0, 6)) for f in fs)
    return wid(lp(x, cut) * (0.75 + 0.25 * np.sin(2 * np.pi * qf(wob, Lp) * tt)) * amp)


def chord(ms): return [mf(m) for m in ms]


def sao(f, d):
    """sao truc: sin + hoi tho nhieu + vibrato tre"""
    tt = T(d); n = len(tt); fb = f * (1 + 0.006 * np.clip((tt - .3) / .3, 0, 1) * np.sin(2 * np.pi * 5 * tt)) * 2 ** (-0.4 / 12 * np.exp(-tt * 25))
    x = np.sin(ph(fb)) + .25 * np.sin(ph(2 * fb)) + .08 * np.sin(ph(3 * fb)) + bp(N(n), f * .8, f * 1.6) * .25 + hp(N(n), 4000) * .03
    return x * env(n, .08, .25)


def hopnhac(f, d=2.2):
    """hop nhac lech: tine sin, lech cao do ngau nhien +-15 cent"""
    return modal(d, f * 2 ** (U(-15, 15) / 1200), [(1, 1, 2.0), (2.01, .12, 4), (4.2, .18, 7)], .05)


def choir(fs, d, vow='u', scale=.9, cut=1500):
    n = ns(d); tt = np.arange(n) / SR; o = np.zeros(n)
    for f in fs:
        for dd in (-.004, .004): o += formant(saw(ph(np.full(n, f * (1 + dd)) * (1 + .004 * np.sin(2 * np.pi * 5.2 * tt + U(0, 6))))) + .1 * N(n), vow, scale)
    return lp(o, cut) * env(n, d / 3, d / 3)


def line(notes, beat, kind='nhi'):
    """giai dieu legato co luyen (dan nhi lech tong): notes = [(midi|None, phach)]"""
    fs, amp = [], []
    for m, b in notes:
        n = ns(b * beat)
        fs.append(np.full(n, mf(m) if m else (fs[-1][-1] if fs else 300.))); amp.append(np.zeros(n) if m is None else env(n, .12, .2))
    f = np.concatenate(fs); f = lp(f - f[0], 12) + f[0]; a = lp(np.concatenate(amp), 15); tt = np.arange(len(f)) / SR
    f = f * 2 ** (30 / 1200) * (1 + .012 * np.sin(2 * np.pi * 6 * tt))     # lech tong +30 cent + rung day
    return (lp(saw(ph(f)), 1600) + bp(N(len(f)), 1500, 4000) * .04) * a


def seq(buf, t0, beat, notes, inst, g, p=0.0):
    t = t0
    for nt in notes:
        m, b = nt[0], nt[1]
        if m is not None: put(buf, inst(mf(m), b * beat + 1.0, *nt[2:]), t, g, p)
        t += b * beat


def boom(): return lp(impact(2.0, 70, 32, 1, .1), 250)


# ---------------------------------------------------------------- 1 u am cham
@bed('tmuam', 'Dm', 50, 16, 3, 'u ám chậm: drone Rê thấp + pad trầm + piano rời rạc + chuông xa (nền kể chuyện đêm)')
def _(buf, t0, ci, c):
    b = c['beat']
    for k, ch in enumerate([[50, 53, 57], [46, 50, 53], [43, 46, 50], [45, 49, 52]]):
        tb = t0 + k * 4 * b; put(buf, pad(chord(ch), 4 * b + 1.5, 700), tb, .3); put(buf, piano(mf(ch[0] - 12), 4.0, .5), tb, .2, -.2)
    seq(buf, t0 + 10 * b, b, [(69, 1), (67, 1), (65, 2)], lambda f, d: piano(f, 3.0, .35), .1, .3)
    put(buf, lp(ding(mf(81), 5, .25), 3000), t0 + b, .04, .6)
@cont
def _(n, c): return drone(n, [36.71, 55.0, 73.42], c['L'], 450, .25)
@end
def _(buf, c):
    put(buf, pad(chord([50, 53, 57]), 8.0, 700), 0, .3); put(buf, piano(mf(38), 6, .5), 0, .25); put(buf, piano(mf(45), 6, .3), .6, .12)
    put(buf, lp(ding(mf(74), 6, .25), 3000), 1.0, .05, .5)


# ---------------------------------------------------------------- 2 hoi hop tang dan
@bed('tmhoihop', 'Am', 72, 16, 4, 'hồi hộp tăng dần: nhịp La trầm đều + hợp âm nhích bán cung + tích tắc mảnh')
def _(buf, t0, ci, c):
    b = c['beat']
    for k in range(32): put(buf, lp(pluck(110, .35, .1), 500), t0 + k * b / 2, .25 * (1.4 if k % 2 == 0 else 1))
    for k, top in enumerate([64, 65, 66, 67]): put(buf, pad(chord([45, 52, top]), 4 * b + 1.2, 900), t0 + k * 4 * b, .25)
    for k in range(16): put(buf, hp(N(ns(.02)), 5000) * dec(ns(.02), 200), t0 + k * b, .04, .4)
    tt = T(4 * b); put(buf, np.sin(ph(np.full(len(tt), 880.))) * (0.5 + 0.5 * np.sin(2 * np.pi * 8 * tt)) * env(len(tt), 1, 1), t0 + 12 * b, .02, .5)
@cont
def _(n, c): return drone(n, [55.0, 82.41], c['L'], 400, .15)
@end
def _(buf, c):
    put(buf, pad(chord([45, 52, 57]), 7.0, 800), 0, .3); put(buf, boom(), 0, .4); put(buf, lp(ding(mf(81), 5, .3), 3000), .4, .04, .4)


# ---------------------------------------------------------------- 3 duoi bat
def stacc(f): tt = T(.12); return lp(saw(ph(np.full(len(tt), f))) + saw(ph(np.full(len(tt), f * 1.005))), 900) * env(len(tt), .005, .05)
def tom(): return lp(impact(.45, 110, 60, .9, .05), 220)


@bed('tmduoi', 'Cm', 116, 32, 3, 'đuổi bắt: dây trầm móc 16 dồn + trống trầm mềm + dây dâng (chạy trốn)', rev=(2.2, .3, 3500))
def _(buf, t0, ci, c):
    b = c['beat']; pat = [0, 0, 3, 0, 7, 0, 3, 0, 0, 0, 3, 0, 7, 0, 10, 7]
    for bar, r in enumerate([48, 48, 44, 44, 41, 41, 43, 43]):
        tb = t0 + bar * 4 * b
        for k, o in enumerate(pat): put(buf, stacc(mf(r + o)), tb + k * b / 4, .12 * (1.3 if k % 4 == 0 else 1))
        for k in (0, 2): put(buf, tom(), tb + k * b, .35)
        put(buf, tom(), tb + 3.5 * b, .15)
        if bar % 2 == 0:
            x = pad(chord([r + 12, r + 15, r + 19]), 8 * b + .5, 1200); put(buf, x * np.linspace(.2, 1, len(x)), tb, .2)
@cont
def _(n, c): return drone(n, [32.7], c['L'], 200, .1)
@end
def _(buf, c):
    x = pad(chord([48, 51, 55, 60]), 6.0, 1200); put(buf, x, 0, .35); put(buf, tom(), 0, .5); put(buf, boom(), 0, .4)


# ---------------------------------------------------------------- 4 dan bau hoi tuong
MEL_BAU = [(64, 2, 2), (62, 1, 0), (60, 1, 0), (57, 3, 0), (None, 1), (60, 1, 0), (62, 1, 0), (64, 1.5, 0), (67, .5, 0), (64, 2, -2), (None, 2),
           (69, 2, 0), (67, 1, 0), (64, 1, 0), (62, 2, 2), (60, 2, 0), (62, 1, 0), (60, 1, 0), (57, 4, -1), (None, 2)]


@bed('tmdanbau', 'Am', 60, 32, 2, 'buồn / hồi tưởng: đàn bầu tổng hợp (uốn cần) trên pad ấm, ngũ cung La')
def _(buf, t0, ci, c):
    b = c['beat']
    for k, ch in enumerate([[57, 60, 64], [53, 57, 60], [50, 53, 57], [52, 55, 59]]):
        put(buf, pad(chord(ch), 8 * b + 1.5, 800), t0 + k * 8 * b, .22); put(buf, sub(mf(ch[0] - 24), 8 * b), t0 + k * 8 * b, .1)
    seq(buf, t0, b, MEL_BAU, lambda f, d, bend: bau(f, d, bend), .3, -.1)
@cont
def _(n, c): return drone(n, [55.0, 82.41], c['L'], 300, .08)
@end
def _(buf, c): put(buf, bau(mf(57), 6.0, -1, .5), 0, .3); put(buf, pad(chord([57, 60, 64]), 7.0, 800), 0, .22)


# ---------------------------------------------------------------- 5 sao truc
MEL_SAO = [(69, 1), (72, 1), (74, 2), (77, 1), (74, 1), (72, 2), (69, 4), (None, 4), (74, 1), (77, 1), (79, 2), (81, 1.5), (79, .5), (77, 2), (74, 6), (None, 2)]


@bed('tmsaotruc', 'Dm', 63, 32, 2, 'buồn mênh mang: sáo trúc tổng hợp (hơi thở + rung) trên drone Rê')
def _(buf, t0, ci, c):
    b = c['beat']
    for k, ch in enumerate([[50, 53, 57], [48, 52, 55], [46, 50, 53], [48, 52, 55]]): put(buf, pad(chord(ch), 8 * b + 1.5, 700), t0 + k * 8 * b, .2)
    seq(buf, t0, b, MEL_SAO, sao, .2, .15)
@cont
def _(n, c): return drone(n, [73.42, 110.0], c['L'], 350, .1)
@end
def _(buf, c): put(buf, sao(mf(74), 5.0), 0, .2); put(buf, pad(chord([50, 53, 57]), 7.0, 700), 0, .2)


# ---------------------------------------------------------------- 6 tam linh
@bed('tmtamlinh', 'Gm', 48, 16, 2, 'tâm linh: chuông chùa + hợp xướng ngân "u" + mõ khẽ trên drone Sol', rev=(4.5, .5, 3000))
def _(buf, t0, ci, c):
    b = c['beat']
    put(buf, choir(chord([43, 50, 55]), 8 * b + 2), t0, .12); put(buf, choir(chord([39, 46, 51]), 8 * b + 2), t0 + 8 * b, .12)
    put(buf, lp(bigbell(98.0, 9.0), 2500), t0, .12, -.2); put(buf, modal(5.0, 587.3, [(1, 1, .9), (2.32, .5, 1.4), (4.25, .3, 2.2)], .2), t0 + 8 * b, .04, .4)
    for k in (4, 12): put(buf, mo_tok(700), t0 + k * b, .05, .3)
@cont
def _(n, c): return drone(n, [49.0, 73.42], c['L'], 400, .15)
@end
def _(buf, c): put(buf, lp(bigbell(98.0, 9.0), 2500), 0, .12); put(buf, choir(chord([43, 50, 55]), 7.0), 0, .12)


# ---------------------------------------------------------------- 7 nghiep bao / cao trao
@bed('tmnghiep', 'Dm', 68, 32, 2, 'nghiệp báo / cao trào: dây trầm dâng từng 2 nhịp + hợp xướng "a" + bùm mềm', rev=(3.5, .4, 3000))
def _(buf, t0, ci, c):
    b = c['beat']
    for k, ch in enumerate([[50, 53, 57], [46, 50, 53], [43, 46, 50], [45, 49, 52]]):
        tb = t0 + k * 8 * b; x = pad(chord(ch), 8 * b + 1.0, 1100); put(buf, x * np.linspace(.35, 1, len(x)), tb, .3)
        put(buf, choir(chord(ch), 8 * b + 1.0, 'a', .9, 1400), tb, .07); put(buf, boom(), tb, .35)
        for j in range(16): put(buf, lp(pluck(mf(38), .3, .1), 400), tb + j * b / 2, .12)
        seq(buf, tb + 6 * b, b, [(ch[0] + 12, .5), (ch[1] + 12, .5), (ch[2] + 12, 1)], lambda f, d: piano(f, 2.5, .4), .1, .2)
@cont
def _(n, c): return drone(n, [36.71, 55.0], c['L'], 350, .15)
@end
def _(buf, c): put(buf, pad(chord([50, 53, 57, 62]), 7.0, 1100), 0, .35); put(buf, choir(chord([50, 57]), 6.0, 'a'), 0, .08); put(buf, boom(), 0, .45)


# ---------------------------------------------------------------- 8 ket lang (coda)
@bed('tmketlang', 'F', 56, 16, 3, 'kết lặng (coda): piano rải chậm trên pad Fa trưởng ấm, nhẹ nhõm mà buồn')
def _(buf, t0, ci, c):
    b = c['beat']
    for k, ch in enumerate([[53, 57, 60], [50, 53, 57], [46, 50, 53], [48, 52, 55]]):
        tb = t0 + k * 4 * b; put(buf, pad(chord(ch), 4 * b + 1.5, 1000), tb, .25)
        for j, m in enumerate([ch[0] - 12, ch[1], ch[2], ch[0] + 12]): put(buf, piano(mf(m), 3.0, .5), tb + j * b, .14, -.3 + .2 * j)
    put(buf, lp(ding(mf(84), 4, .3), 3000), t0, .03, .5)
@end
def _(buf, c):
    for j, m in enumerate([41, 53, 57, 60, 65]): put(buf, piano(mf(m), 7.0, .5), j * .12, .16, -.3 + .15 * j)
    put(buf, pad(chord([53, 57, 60]), 7.0, 1000), 0, .25)


# ---------------------------------------------------------------- 9 dan gian rung ron
MEL_NHI = [(62, 1.5), (65, .5), (67, 2), (69, 1), (67, 1), (65, 2), (62, 4), (None, 1), (60, 1), (62, 1), (65, 1), (67, 3), (65, 1), (62, 2), (60, 2), (62, 6), (None, 2)]


@bed('tmdangian', 'Dm', 66, 32, 2, 'dân gian rùng rợn: đàn nhị kéo lệch tông (hơi oán) + drone + mõ khẽ')
def _(buf, t0, ci, c):
    b = c['beat']; put(buf, line(MEL_NHI, b), t0, .14, .1)
    for k in range(0, 32, 2): put(buf, mo_tok(760), t0 + k * b, .05, -.4)
@cont
def _(n, c): return drone(n, [73.42, 110.0], c['L'], 350, .14)
@end
def _(buf, c): put(buf, line([(62, 3), (61, 3)], 60 / 66 * 1.0), 0, .14); put(buf, mo_tok(760), 0, .05)


# ---------------------------------------------------------------- 10 ru con ma mi
MEL_RU = [(76, 1), (74, 1), (72, 1), (69, 2), (72, 1), (74, 1), (76, 1), (79, 1), (76, 3), (74, 1), (72, 1), (69, 1), (72, 2), (74, 1), (76, 1), (74, 1), (72, 1), (69, 3)]


@bed('tmrucon', 'Am', 69, 24, 2, 'ru con ma mị: hộp nhạc lệch (giai điệu ngũ cung tự soạn, nhịp 3) + pad mỏng')
def _(buf, t0, ci, c):
    b = c['beat']
    for k, ch in enumerate([[57, 60, 64], [55, 60, 64], [53, 57, 60], [52, 56, 59]]): put(buf, pad(chord(ch), 6 * b + 1.5, 700), t0 + k * 6 * b, .15)
    t = t0
    for m, bb in MEL_RU: put(buf, hopnhac(mf(m)), t + U(-.02, .02) + .02, .22, .2); t += bb * b
@cont
def _(n, c): return drone(n, [55.0], c['L'], 250, .06)
@end
def _(buf, c):
    for j, m in enumerate([69, 64, 57]): put(buf, hopnhac(mf(m), 4.0), j * .5, .22, .2)
    put(buf, pad(chord([57, 60, 64]), 7.0, 700), 0, .15)


# ---------------------------------------------------------------- 11 im lang co drone
@bed('tmimlang', 'C', 40, 16, 2, 'im lặng có drone: Đô thấp ngân mờ + ánh bội âm, gần như không có nốt (trước cú doạ)')
def _(buf, t0, ci, c):
    b = c['beat']; put(buf, piano(mf(36), 5.0, .4), t0, .12); put(buf, piano(mf(43), 5.0, .3), t0 + 8 * b, .08, .3)
@cont
def _(n, c):
    tt = np.arange(n) / SR; sh = np.sin(2 * np.pi * qf(523.25, c['L']) * tt) * (0.5 + 0.5 * np.sin(2 * np.pi * qf(.04, c['L']) * tt)) * .02
    return drone(n, [32.7, 49.0], c['L'], 300, .2) + wid(sh)
@end
def _(buf, c): put(buf, piano(mf(36), 6.0, .4), 0, .12)


# ---------------------------------------------------------------- 12 am phu
def rev_swell(f):
    x = reverb(wid(modal(3.0, f, [(1, 1, 1), (2.32, .4, 2), (4.25, .2, 3)], .2)), 3.0, .6, 4000)[::-1]; return x[-ns(3.0):] * np.linspace(0, 1, ns(3.0))[:, None]


@bed('tmamphu', 'Am', 45, 16, 2, 'âm phủ: drone tam cung nghịch La–Mi giáng, cụm hợp âm chỏi, chuông ngược, sắt cọ', rev=(4.5, .5, 2500))
def _(buf, t0, ci, c):
    b = c['beat']
    for k in (0, 8): put(buf, pad(chord([45, 46, 51]), 8 * b + 1.5, 600), t0 + k * b, .25)
    put(buf, rev_swell(311.1), t0 + c['C'] - 3.0, .12)
    tt = T(2.0); put(buf, lp(stickslip(2.0, 400 + 200 * np.sin(np.pi * tt / 2), modal(.1, 1300, [(1, 1, 10), (2.3, .5, 15)])), 3000) * np.sin(np.pi * tt / 2), t0 + 8 * b, .03, .5)
    put(buf, choir([55.0, 82.41], 6.0, 'o', .8, 900), t0 + 4 * b, .06)
@cont
def _(n, c): return drone(n, [27.5, 38.89, 55.0], c['L'], 300, .25)
@end
def _(buf, c): put(buf, boom(), 0, .5); put(buf, pad(chord([45, 46, 51]), 6.0, 600), 0, .25)


# ---------------------------------------------------------------- 13 giac mo
@bed('tmgiacmo', 'F', 60, 16, 3, 'giấc mơ: pad Fa trưởng 7 lung linh + rải đàn mờ + piano ngược hút vào nhịp', rev=(4.5, .5, 4500))
def _(buf, t0, ci, c):
    b = c['beat']
    for k, ch in enumerate([[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]]):
        tb = t0 + k * 4 * b; put(buf, pad(chord(ch), 4 * b + 1.5, 1500, .006), tb, .22)
        for j in range(8): put(buf, lp(pluck(mf(ch[[0, 1, 2, 3, 2, 1, 2, 3][j]] + 12), 1.2, .3), 2500), tb + j * b / 2, .06, .5 * np.sin(j))
        rp = piano(mf(ch[0] + 12), 2.0, .4)[::-1]; put(buf, rp, max(0, tb - 2.0), .08, -.3)
    put(buf, lp(ding(mf(96), 3, .3), 4000), t0 + 6 * b, .02, .6)
@end
def _(buf, c):
    put(buf, pad(chord([53, 57, 60, 64]), 7.5, 1500, .006), 0, .22)
    for j, m in enumerate([65, 69, 72, 76]): put(buf, lp(pluck(mf(m), 2.0, .3), 2500), j * .4, .06)


def render_bed(e):
    beat = 60 / e['bpm']; C = e['beats'] * beat; Lp = C * e['ncyc']; tot = C * (e['ncyc'] + 2) + 14
    c = dict(beat=beat, C=C, L=Lp, ncyc=e['ncyc']); n_tot = ns(tot); buf = np.zeros((n_tot, 2))
    cc = e['cont'](n_tot, c) if e['cont'] else None
    if cc is not None: buf += cc
    for ci in range(e['ncyc'] + 2): e['body'](buf, ci * C, ci, c)
    buf = soften(reverb(buf, *e['rev'])[:n_tot])
    s, n, m = ns(C), ns(Lp), ns(e['xf'])
    # diem vao loop: phach dau tien (tu phach 0) co muc 0,5 s dau ~ 0,5 s cuoi (<= 2 dB), khong co thi phach lech it nhat
    h = ns(.5); lv = lambda z: 10 * np.log10((z ** 2).mean() + 1e-12); best = None
    for j in range(int(e['beats'])):
        sj = s + j * ns(beat); dj = abs(lv(buf[sj:sj + h]) - lv(buf[sj + n - h:sj + n]))
        if best is None or dj < best[0]: best = (dj, sj)
        if dj <= 2: break
    s = best[1]
    y = buf[s:s + n].copy(); w = np.linspace(0, 1, m)[:, None]; y[:m] = y[:m] * w + buf[s + n:s + n + m] * (1 - w)
    # ban ket: drone noi tiep dung pha cua loop roi tat dan + hop am chu
    TL = 12.0; tb = np.zeros((ns(TL), 2)); e['end'](tb, c); tb = soften(reverb(tb, *e['rev'])[:ns(TL)])
    if cc is not None: tb += soften(cc[s + n:s + n + ns(TL)]) * np.clip(1 - np.arange(ns(TL)) / ns(6.0), 0, 1)[:, None] ** 1.5
    g = 0.7 / max(np.abs(y).max(), np.abs(tb).max())
    y *= g; tb *= g
    a = np.abs(tb).max(1); idx = np.where(a > 10 ** (-55 / 20) * np.abs(y).max())[0]
    k = int(np.clip((idx[-1] if len(idx) else 0) + ns(.5), ns(4.0), ns(10.0))); tb = tb[:k]; f = ns(1.5); tb[-f:] *= np.linspace(1, 0, f)[:, None] ** 2
    p1 = write(L.os.path.join(L.MUSD, f"bed_{e['key']}_{e['giong']}_{e['bpm']}bpm.wav"), y, 'PCM_16')
    p2 = write(L.os.path.join(L.MUSD, f"tail_{e['key']}.wav"), tb, 'PCM_16')
    return [p1, p2]
