"""audio2_lib.py — ham dung chung cho thu vien am v2 cua pack mientay (chep tu truyenma). 100% tong hop bang numpy/scipy, khong dung mau am ngoai."""
import os, zlib
import numpy as np, soundfile as sf
from scipy import signal
import synth, music
from synth import SR, lp, hp, bp, sweep_filter, ding, impact, reverb, pan

AUDIO = os.path.dirname(os.path.abspath(synth.__file__))
SFXD = os.path.join(AUDIO, 'sfx'); MUSD = os.path.join(AUDIO, 'music')
R = np.random.default_rng(0)


def seed(key):
    """moi am co seed rieng theo ten -> build lai (toan bo / rieng le / song song) ra y nhu nhau"""
    global R
    R = np.random.default_rng(zlib.crc32(key.encode()))
    synth.rng = R; music.rng = R; synth._ir_cache.clear()


def ns(d): return int(round(d * SR))
def T(d): return np.arange(ns(d)) / SR
def N(n): return R.standard_normal(int(n))
def U(a=0.0, b=1.0, k=None): return R.uniform(a, b, k)
def pick(s): return s[int(R.integers(len(s)))]
def mf(m): return 440.0 * 2 ** ((m - 69) / 12)
def qf(f, L): return max(1, round(f * L)) / L   # tan so tron chu ky L giay -> lap lai khit


def ph(f, n=None):
    if np.isscalar(f): return 2 * np.pi * f * np.arange(n) / SR
    return 2 * np.pi * np.cumsum(f) / SR


def saw(p): return (p / np.pi) % 2 - 1
def sq(p): return np.sign(np.sin(p))
def dec(n, k): return np.exp(-np.arange(int(n)) / SR * k)


def lfn(n, fc):
    """nhieu loc thap chuan hoa (do lech 1) — dung lam LFO ngau nhien"""
    x = lp(N(n), fc); return x / (x.std() + 1e-12)


def env(n, a=0.005, r=0.05):
    e = np.ones(n); a = min(ns(a), n // 2); r = min(ns(r), n - a)
    if a: e[:a] = np.linspace(0, 1, a)
    if r: e[n - r:] = np.linspace(1, 0, r)
    return e


def hann(n): return np.sin(np.pi * np.arange(n) / max(n - 1, 1)) ** 2


def st(x):
    x = np.asarray(x, float); return np.stack([x, x], 1) if x.ndim == 1 else x


def wid(x, ms=17):
    return np.stack([x, np.roll(x, int(ms * SR / 1000))], 1)


def st2(fn, *a):
    """stereo rong: 2 lan sinh doc lap cho trai / phai"""
    l = fn(*a); r = fn(*a); n = min(len(l), len(r)); return np.stack([l[:n], r[:n]], 1)


def mix(*xs):
    xs = [np.asarray(x, float) for x in xs]
    stereo_ = any(x.ndim == 2 for x in xs); n = max(len(x) for x in xs)
    o = np.zeros((n, 2) if stereo_ else n)
    for x in xs:
        if stereo_: x = st(x)
        o[:len(x)] += x
    return o


def put(buf, x, t0, g=1.0, p=0.0):
    s = ns(t0)
    if s >= len(buf) or s < 0: return
    x = np.asarray(x, float)
    if buf.ndim == 2 and x.ndim == 1: x = pan(x, p) * 1.414
    elif buf.ndim == 1 and x.ndim == 2: x = x.mean(1)
    e = min(len(buf), s + len(x)); buf[s:e] += x[:e - s] * g


def fio(x, a=0.4, r=0.6):
    x = np.array(x, float); n = len(x); a = min(ns(a), n // 2); r = min(ns(r), n // 2)
    sh = (slice(None),) + ((None,) if x.ndim == 2 else ())
    if a: x[:a] *= np.linspace(0, 1, a)[sh]
    if r: x[n - r:] *= np.linspace(1, 0, r)[sh]
    return x


def peak(x, f, q):
    b, a = signal.iirpeak(float(np.clip(f, 30, SR / 2 - 1500)), q, fs=SR); return signal.lfilter(b, a, x)


def varpeak(x, fc, q, blk=256):
    """loc cong huong co tan so thay doi theo thoi gian (fc: mang cung do dai x)"""
    out = np.zeros(len(x)); zi = np.zeros(2)
    for i in range(0, len(x), blk):
        b, a = signal.iirpeak(float(np.clip(fc[i], 30, SR / 2 - 1500)), q, fs=SR)
        out[i:i + blk], zi = signal.lfilter(b, a, x[i:i + blk], zi=zi)
    return out


VOW = {'a': [(800, 90, 1), (1250, 100, .5), (2600, 140, .25)], 'e': [(480, 70, 1), (1900, 110, .45), (2600, 140, .25)],
       'i': [(310, 60, 1), (2300, 110, .4), (3000, 150, .25)], 'o': [(520, 70, 1), (880, 90, .5), (2500, 140, .15)],
       'u': [(340, 55, 1), (760, 80, .35), (2400, 140, .1)]}


def formant(src, v, scale=1.0):
    return sum(g * peak(src, F * scale, F / bw) for F, bw, g in VOW[v])


def vmorph(src, path, scale=1.0):
    """nguyen am chuyen dan theo path (vd ['i','a','u']) — giong nguoi / con vat tong hop"""
    if len(path) == 1: return formant(src, path[0], scale)
    n = len(src); pos = np.linspace(0, len(path) - 1, n); j = np.minimum(pos.astype(int), len(path) - 2); w = pos - j
    out = np.zeros(n)
    for k in range(3):
        F = np.array([VOW[v][k][0] for v in path]); fc = (F[j] * (1 - w) + F[j + 1] * w) * scale
        F0, bw, g = VOW[path[0]][k]; out += g * varpeak(src, fc, F0 / bw)
    return out


def voice(f0, path, scale=1.0, breath=0.1, rough=0.0, bright=4500):
    n = len(f0); f = f0 * (1 + 0.008 * lfn(n, 25))
    src = saw(ph(f))
    if rough: src = src * (1 + rough * np.sin(ph(f * 0.5)))
    return vmorph(lp(src, bright) + breath * N(n), path, scale)


def modal(d, f0, parts, strike=0.0):
    tt = T(d); x = np.zeros(len(tt))
    for r, a, k in parts:
        if f0 * r < SR / 2 - 1500: x += a * np.sin(2 * np.pi * f0 * r * tt + U(0, 6)) * np.exp(-tt * k)
    if strike: x += strike * hp(N(len(tt)), 2000) * np.exp(-tt * 300)
    return x * np.minimum(1, tt / 0.0015) * np.minimum(1, (d - tt) / min(0.3, d * 0.2))   # tat em cuoi mang, khong cat cut


def bubble(f0, d=0.05, k=60, rise=4.0):
    tt = T(d); return np.sin(ph(f0 * (1 + rise * tt))) * np.exp(-tt * k) * np.minimum(1, tt / 0.001)


def scatter(n, rate, kernels, a=(0.2, 1.0), envl=None):
    """rai ngau nhien cac 'hat' am (giot mua, tieng lach tach...) bang tich chap"""
    n = int(n); out = np.zeros(n)
    for k in kernels:
        imp = np.zeros(n); m = R.poisson(max(rate * n / SR / len(kernels), 0.0))
        if m == 0: continue
        idx = R.integers(0, n, m); np.add.at(imp, idx, U(a[0], a[1], m) * np.sign(N(m)))
        if envl is not None: imp *= envl
        out += signal.fftconvolve(imp, k)[:n]
    return out


def stickslip(d, rate, kern):
    """kẽo kẹt: chuoi xung ma sat co nhip rate (Hz, mang) kich cong huong kern"""
    n = ns(d); c = np.cumsum(np.maximum(rate, 0)) / SR; idx = np.where(np.diff(np.floor(c)) > 0)[0]
    imp = np.zeros(n); imp[idx] = U(0.5, 1.0, len(idx))
    return signal.fftconvolve(imp, kern)[:n]


def peq(x, f0, gdb, q=0.8):
    A = 10 ** (gdb / 40); w = 2 * np.pi * f0 / SR; al = np.sin(w) / (2 * q); c = np.cos(w)
    b = np.array([1 + al * A, -2 * c, 1 - al * A]); a = np.array([1 + al / A, -2 * c, 1 - al / A])
    return signal.lfilter(b / a[0], a / a[0], x, axis=0)


def filt0(x, kind, f, order=2):
    sos = signal.butter(order, f, kind, fs=SR, output='sos'); return signal.sosfilt(sos, x, axis=0)


def soften(x):
    """nhac nam duoi giong doc: khoet nhe 1-3 kHz, cat sang tren 8 kHz"""
    return filt0(peq(x, 2000, -5, 0.7), 'lowpass', 8000)


def loopify(x, L, xf, power=True):
    """loop lien mach: sinh dai L+xf roi tron phan thua cuoi vao dau (x[-1] noi thang vao x[0])"""
    n, m = ns(L), ns(xf); x = st(x); y = x[:n].copy(); tail = x[n:n + m]
    w = np.linspace(0, 1, m)[:, None]
    fi, fo = (np.sin(w * np.pi / 2), np.cos(w * np.pi / 2)) if power else (w, 1 - w)
    y[:m] = y[:m] * fi + tail * fo
    return y


def write(path, x, sub='PCM_16'):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    sf.write(path, np.clip(x, -1, 1).astype(np.float32), SR, subtype=sub); return path


def save_sfx(name, x, pk=0.85, fade=0.12, trim=True):
    x = st(x); x = filt0(x, 'highpass', 25)
    x = x / (np.abs(x).max() + 1e-12) * pk
    if trim:
        idx = np.where(np.abs(x).max(1) > 2.5e-3)[0]   # cat duoi vang o -50 dB so voi dinh
        if len(idx): x = x[:min(len(x), idx[-1] + ns(0.03))]
    f = min(ns(fade), len(x) // 4)
    if f: x[-f:] *= np.linspace(1, 0, f)[:, None]
    return write(os.path.join(SFXD, name + '.wav'), x)


# ---- danh muc SFX: moi muc -> file sfx/tm_<ten>__<k>.wav (ham tra ve (x, hit_giay) thi them _hitAt<ms>ms vao ten)
CAT = []


def reg(group, name, nvar, desc, gain=-8, pk=0.85, fade=0.12):
    def deco(fn):
        CAT.append(dict(group=group, name=name, n=nvar, desc=desc, gain=gain, pk=pk, fade=fade, fn=fn)); return fn
    return deco
