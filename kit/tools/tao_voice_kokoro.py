"""tao_voice_kokoro.py — tao voice tieng Anh nhieu vai bang Kokoro, chay tren may, mien phi.
  uv run --python 3.12 --with kokoro-onnx --with soundfile --with scipy python tools/tao_voice_kokoro.py --voice-txt "<02-VOICE-<slug>.txt>" --cast "<cast.json>" --out "<thu muc voice>" [--redo V041,V060]
cast.json: { "FRAME": {"voice": "am_michael", "speed": 0.95, "cao": 0.94}, ..., "V041": {"doc": "loi thay the", "speed": 1.1, "cao": 1.12, "quat": 1} }
  cao > 1 = giong cao, nho tuoi hon (Kokoro khong co giong tre em); muc V### ghi de len muc cua vai. Model (~340 MB) tu tai ve ~/kokoro/ lan dau.
  Khong co uv: python -m pip install kokoro-onnx soundfile scipy (Python 3.10 - 3.13) roi chay python tools/tao_voice_kokoro.py ...
"""
import argparse, json, os, re, urllib.request
from fractions import Fraction
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly
ap = argparse.ArgumentParser(); ap.add_argument("--voice-txt", required=True); ap.add_argument("--cast", required=True); ap.add_argument("--out", required=True); ap.add_argument("--redo", default="")
ap.add_argument("--model", default=os.path.expanduser("~/kokoro")); a = ap.parse_args()
cast = json.load(open(a.cast, encoding="utf-8")); os.makedirs(a.out, exist_ok=True); redo = set(filter(None, a.redo.split(",")))
khoi = re.findall(r"^=== (V\d+) \| ([\w-]+) ===\n(.+?)\s*(?=^===|\Z)", open(a.voice_txt, encoding="utf-8").read(), re.S | re.M); assert khoi, "khong doc duoc khoi nao"
assert not {g for _, g, _ in khoi} - set(cast), "cast.json thieu vai"
os.makedirs(a.model, exist_ok=True)
for t in ("kokoro-v1.0.onnx", "voices-v1.0.bin"):
    m = f"{a.model}/{t}"
    if not os.path.exists(m): print("tai", t, flush=True); urllib.request.urlretrieve("https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/" + t, m + ".tai"); os.replace(m + ".tai", m)
k = Kokoro(f"{a.model}/kokoro-v1.0.onnx", f"{a.model}/voices-v1.0.bin")
for i, vai, loi in khoi:
    f = f"{a.out}/{i}.wav"
    if os.path.exists(f) and i not in redo: continue
    c = {**cast[vai], **cast.get(i, {})}; r = c.get("cao", 1)
    y, sr = k.create(c.get("doc", loi), voice=c["voice"], speed=c.get("speed", 1) / r, lang="en-us")
    q = Fraction(r).limit_denominator(50); y = resample_poly(y, q.denominator, q.numerator)   # nen thoi gian r lan -> cao do + am sac len r lan
    if c.get("quat"): y = np.tanh(y / np.abs(y).max() * 2.6)
    y *= (0.16 if c.get('quat') else 0.09) / np.sqrt(np.mean(y[np.abs(y) > 0.02 * np.abs(y).max()] ** 2)); sf.write(f, y / max(1, np.abs(y).max() / 0.95), sr)   # can do to giua cac vai, cau quat to hon 5 dB
    print(i, vai, f"{len(y) / sr:.1f}s", flush=True)
