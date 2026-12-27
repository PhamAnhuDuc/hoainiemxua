"""common.py — doc/ghi am thanh qua ffmpeg, doc file du an. Chi can numpy + ffmpeg."""
import json, os, re, subprocess, sys, wave
import numpy as np
import shutil as _sh, os as _os
import sys
# Windows: console codepage 1252 lam print tieng Viet nem UnicodeEncodeError -> ep UTF-8.
try:
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    sys.stderr.reconfigure(encoding='utf-8', errors='replace')
except Exception:
    pass

_FFDIR = _os.environ.get('FFMPEG_DIR') or (_os.path.dirname(_sh.which('ffm'+'peg')) if _sh.which('ffm'+'peg') else '')
FFMPEG  = _os.path.join(_FFDIR, 'ffm'+'peg.exe')  if _FFDIR and _os.name == 'nt' else 'ffm'+'peg'
FFPROBE = _os.path.join(_FFDIR, 'ffpr'+'obe.exe') if _FFDIR and _os.name == 'nt' else 'ffpr'+'obe'


SR = 48000

def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        sys.exit(f"Loi khi chay: {' '.join(cmd[:4])}...\n{r.stderr[-800:]}")
    return r.stdout

def load_audio(path, sr=SR, ch=1):
    p = subprocess.run([FFMPEG, "-v", "error", "-i", path, "-f", "f32le", "-acodec", "pcm_f32le", "-ac", str(ch), "-ar", str(sr), "-"], capture_output=True)
    if p.returncode:
        sys.exit(f"Khong doc duoc am thanh: {path}\n{p.stderr.decode()[-500:]}")
    y = np.frombuffer(p.stdout, dtype=np.float32).copy()
    return y.reshape(-1, ch) if ch > 1 else y

def save_wav(path, y, sr=SR):
    y = np.asarray(y, dtype=np.float32)
    if y.ndim == 1: y = y[:, None]
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    pcm = (np.clip(y, -1, 1) * 32767).astype("<i2")
    with wave.open(path, "wb") as w:
        w.setnchannels(y.shape[1]); w.setsampwidth(2); w.setframerate(sr); w.writeframes(pcm.tobytes())

def duration(path):
    out = run([FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path]).strip()
    return float(out or 0)

def read_json(path, default=None):
    if not os.path.exists(path): return default
    with open(path, encoding="utf-8") as f: return json.load(f)

def write_json(path, obj):
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f: json.dump(obj, f, ensure_ascii=False, indent=1)

def rms_env(y, hop=0.01, sr=SR):
    h = int(hop * sr); n = len(y) // h
    if n < 1: return np.zeros(1)
    return np.sqrt(np.mean(y[: n * h].reshape(n, h) ** 2, 1) + 1e-12)

def trim(y, thr=0.004, sr=SR, pre=0.06, post=0.10, vao=0.022, ra=0.05):
    """Cat im lang hai dau. Giong may doc vao tieng dot ngot ngay o bien do lon, cat thang
    se thanh mot tieng 'tach' lam chu dau cau nghe nhu bi dat di -> vuot mem hai mep."""
    idx = np.where(np.abs(y) > thr)[0]
    if len(idx) == 0: return y
    a = max(0, idx[0] - int(pre * sr)); b = min(len(y), idx[-1] + int(post * sr))
    y = y[a:b].astype(np.float32).copy()
    n = min(int(vao * sr), len(y) // 3)
    m = min(int(ra * sr), len(y) // 3)
    if n > 0: y[:n] *= np.linspace(0.0, 1.0, n) ** 0.6
    if m > 0: y[-m:] *= np.linspace(1.0, 0.0, m) ** 0.6
    return y

def pauses(y, min_len=0.12, sr=SR):
    """khoang lang ben trong (giay): [(start, end)]"""
    e = rms_env(y, 0.01, sr)
    if len(e) < 3: return []
    thr = max(np.percentile(e, 20) * 1.8, e.max() * 0.04)
    low = e < thr; res = []; s = None
    for i, l in enumerate(low):
        if l and s is None: s = i
        if not l and s is not None:
            if (i - s) * 0.01 >= min_len and s > 0: res.append((s * 0.01, i * 0.01))
            s = None
    return res

_ABBR = re.compile(r'(?:^|\s)(?:Mr|Mrs|Ms|Dr|St|Jr|Sr|Prof|Mt|vs|No)\.$')
def sentences(text):
    """tach cau: giu dau cau, khong tach so thap phan; chu hoa moi ngon ngu (Viet, Anh...)"""
    parts, cur = [], ""
    for tok in re.split(r'(?<=[.!?…])\s+|(?<=[.!?…]["”’])\s+', text.strip()):
        nxt = tok.lstrip('"\'“(')
        if cur and nxt and (nxt[0].isupper() or nxt[0].isdigit()) and not _ABBR.search(cur):
            parts.append(cur.strip()); cur = tok
        else:
            cur = (cur + " " + tok) if cur else tok
    if cur.strip(): parts.append(cur.strip())
    return parts
