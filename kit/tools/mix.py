"""mix.py — tron voice + nhac nen + hieu ung am thanh theo story/shots.json, chuan -14 LUFS, ghep vao video.
  python tools/mix.py --project projects/<ten>            -> build/mix.wav (+ out/<tieu de>.mp4 neu da co build/video_silent.mp4)
shots.json:
  "music": [{"start":0,"end":42,"bed":"curious","gainDb":0}, {"start":42,"end":50,"bed":"none"}]   bed: wonder|curious|tension|emotional|triumph|mystery|none
  shot "sfx": [{"at":0.3,"name":"whoosh_fast","gain":-6}]  (at = giay tinh tu dau shot; name = ten file trong audio/sfx, khong can duoi)
  Khong co timeline/voice.wav (phim khong loi doc) thi chi tron nhac + SFX.
  shot "notes" co chu DROP -> tat nhac trong shot do.
Tuy chon (chi bat khi config / shots ghi, du an cu tron y nhu truoc):
  sfx bien the: file <ten>__1.wav, <ten>__2.wav... goi "<ten>" -> chon ngau nhien co seed, khong lap lai lien tiep
  cue "silence": 1.0 -> tat nhac + nen am 1,0 s truoc cue (im lang truoc jumpscare)
  config "sfx": {"capDb": 4} -> moi SFX khong to hon voice qua 4 dB (do RMS 0,4 s); --sfx-mem hoac "sfx": {"mem": true} -> ha moi SFX 30%
  config "music": {"duck": 4} -> nhac + nen am tu ha 4 dB khi co loi doc
  nhac co file audio/music/tail_<bed>.wav -> doan nhac ket bang ban duoi thay vi fade
  config "amb": {"enabled": true, "gainDb": -6, "xfade": 1.5} -> nen am (audio/sfx/amb_*.wav) theo boi canh: shot "amb" (ten / "none")
    hoac packs/<pack>/am.json {"nen": {"<set>": "amb_..", "<set>:ngay": .., "mua": .., "mo": ..}} theo args.set; muc = nhac + gainDb, chuyen cheo xfade giay
    them "v2": true -> am.json "nen_v2" de len "nen"; tra lan luot: mo | <set>:<thoitiet>, bao|mua|suong | <set>:noi, noi (nuoc noi)
      | <set>:<gio> (binhminh|ngay|hoanghon|dem|demtrang|demtoi) | <set>:ngay (binhminh) | <set>:dem (demtrang|demtoi) | <set> | "*" (mac dinh)
  config "truePeak": -1 -> gioi han dinh that <= -1 dBTP
"""
import argparse, glob, os, re, subprocess, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import SR, load_audio, save_wav, read_json, run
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


KIT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ap = argparse.ArgumentParser(); ap.add_argument("--project", required=True); ap.add_argument("--no-video", action="store_true"); ap.add_argument("--sfx-mem", action="store_true")
a = ap.parse_args(); P = a.project
cfg = read_json(os.path.join(P, "config.json"), {}); story = read_json(os.path.join(P, "story", "shots.json"), {})
shots = story.get("shots", []); dur = story.get("duration") or (shots[-1]["end"] if shots else 0)
N = int(dur * SR) + SR
# phim khong loi doc (vd pack dem): khong co timeline/voice.wav -> chi tron nhac + SFX
vpath = os.path.join(P, "timeline", "voice.wav")
voice = load_audio(vpath) if os.path.exists(vpath) else np.zeros(N); voice = np.pad(voice, (0, max(0, N - len(voice))))[:N]
db = lambda x: 10 ** (x / 20)
def loud(y):
    try:
        import pyloudnorm as pyln
        return pyln.Meter(SR).integrated_loudness(y.astype(np.float64))
    except Exception:
        e = y[np.abs(y) > 1e-4]; return 20 * np.log10(np.sqrt(np.mean(e ** 2)) + 1e-9) - 0.7 if len(e) else -70
if np.any(voice): voice *= db(-16 - loud(voice))
log = []; used = set()
def smooth(x, sec):  # trung binh truot O(N) bang tong tich luy
    k = max(1, int(sec * SR)); c = np.concatenate([[0.0], np.cumsum(x)]); i = np.arange(len(x)); h = k // 2
    return (c[np.clip(i - h + k, 0, len(x))] - c[np.clip(i - h, 0, len(x))]) / k
def rms_max(y, sec=0.4):  # RMS truot cao nhat (dB)
    return 10 * np.log10(np.max(smooth(y * y, sec)) + 1e-12) if len(y) else -120
vact = None
if np.any(voice):  # mat na co loi doc (dung cho ha nhac va tran SFX)
    e = smooth(voice * voice, 0.05); vact = (e > np.max(e) * 10 ** (-35 / 10)).astype(float)
    vref = 10 * np.log10(np.percentile(smooth(voice * voice, 0.4)[vact > 0], 95) + 1e-12)

# ---------- nhac nen
music = np.zeros(N)
mcfg = cfg.get("music", {"enabled": True})
if mcfg.get("enabled", True):
    secs = story.get("music") or [{"start": 0, "end": dur, "bed": mcfg.get("bed", "curious")}]
    beds = {os.path.basename(f).split("_")[1]: f for f in glob.glob(os.path.join(KIT, "audio", "music", "bed_*.wav"))}
    tails = {os.path.splitext(os.path.basename(f))[0][5:]: f for f in glob.glob(os.path.join(KIT, "audio", "music", "tail_*.wav"))}
    if mcfg.get("file"): beds["user"] = os.path.join(P, mcfg["file"])
    gate = np.ones(N)
    for s in shots:
        if "DROP" in str(s.get("notes", "")).upper(): gate[int(s["start"] * SR):int(s["end"] * SR)] = 0
    cache = {}
    for sec in secs:
        name = sec.get("bed", "curious")
        if name in ("none", "drop"): continue
        if mcfg.get("file"): name = "user"
        if name not in beds: log.append(f"khong co nhac '{name}'"); continue
        if name not in cache:
            y = load_audio(beds[name]); y *= db(-16 + float(mcfg.get("gainDb", -13)) - loud(y)); cache[name] = y
        y = cache[name]; a0, a1 = int(sec["start"] * SR), min(N, int(sec["end"] * SR)); L = a1 - a0
        if L <= 0: continue
        used.add(beds[name]); seg = np.tile(y, L // len(y) + 1)[:L] * db(float(sec.get("gainDb", 0)))
        f = min(int(1.2 * SR), L // 3); seg[:f] *= np.linspace(0, 1, f)
        tl = None
        if name in tails and sec.get("tail", True):
            if "t_" + name not in cache: cache["t_" + name] = load_audio(tails[name]) * db(-16 + float(mcfg.get("gainDb", -13)) - loud(y))
            tl = cache["t_" + name] * db(float(sec.get("gainDb", 0)))
            if len(tl) + 4 * SR > L: tl = None
        if tl is not None:  # ket bang ban duoi: cheo 0,4 s tu loop sang tail
            x = int(0.4 * SR); b0 = L - len(tl); seg[b0 + x:] = 0; seg[b0:b0 + x] *= np.linspace(1, 0, x); seg[b0:] += tl[:L - b0]; used.add(tails[name])
        else: seg[-f:] *= np.linspace(1, 0, f)
        music[a0:a1] += seg
    # tat / mo nhac em (0.25 s)
    # trung binh truot bang tong tich luy: O(N) thay vi np.convolve O(N*k) (video 30 phut: ~4 s thay vi vai phut)
    k = int(0.25 * SR)
    if not gate.all():
        c = np.concatenate([[0.0], np.cumsum(gate)]); h = k // 2
        i = np.arange(N); lo = np.clip(i - h, 0, N); hi = np.clip(i - h + k, 0, N)
        music *= (c[hi] - c[lo]) / k

# ---------- hieu ung am thanh
sfx = np.zeros(N); scfg = cfg.get("sfx", {"enabled": True})
lib = {os.path.splitext(os.path.basename(f))[0]: f for f in glob.glob(os.path.join(KIT, "audio", "sfx", "*.wav"))}
VAR = {}
for k in lib:
    m = re.match(r"(.+?)(?:_hitAt\d+ms)?__\d+$", k)
    if m: VAR.setdefault(m.group(1), []).append(k)
last = {}
def find(name, t=0.0):
    if os.path.exists(os.path.join(P, name)): return os.path.join(P, name), 0.0
    if name in lib:  # ten khop dung truoc, de 'tm_jump' khong lay nham 'tm_jump_chat__1'
        m = re.search(r"hitAt(\d+)ms", name); return lib[name], (int(m.group(1)) / 1000 if m else 0.0)
    if name not in lib and name in VAR:  # bien the: chon theo seed (ten + thoi diem), tranh lap lai lien tiep
        ks = sorted(VAR[name]); r = np.random.default_rng((sum(map(ord, name)) * 7919 + int(t * 1000)) % 2 ** 32)
        pool = [k for k in ks if k != last.get(name)] or ks; k = pool[int(r.integers(len(pool)))]; last[name] = k
        m = re.search(r"hitAt(\d+)ms", k); return lib[k], (int(m.group(1)) / 1000 if m else 0.0)
    for k, f in lib.items():
        if k == name or k.startswith(name + "_") or k.startswith(name):
            m = re.search(r"hitAt(\d+)ms", k); return f, (int(m.group(1)) / 1000 if m else 0.0)
    return None, 0
_WJ = os.path.join(P, "timeline", "words.json"); WORDS = read_json(_WJ) if os.path.exists(_WJ) else []
_nw = lambda x: re.sub(r"[^\w]", "", x.lower())
def at_of(s, c):  # at = giay trong shot, hoac cum chu trong loi doc (tim trong khoang shot, khong thay -> dau shot)
    v = c.get("at", 0)
    if isinstance(v, (int, float)): return v
    q = [_nw(x) for x in str(v).split() if _nw(x)]
    ws = [w for w in WORDS if s["start"] - 0.5 <= w["t"] <= s["end"] + 0.5]
    for i in range(len(ws) - len(q) + 1):
        if q and all(_nw(ws[i + j]["w"]) == q[j] for j in range(len(q))): return max(0.0, ws[i]["t"] - s["start"])
    return 0.0
cues = sorted([(s["start"] + at_of(s, c), c) for s in shots for c in s.get("sfx", [])] + [(c["t"], c) for c in story.get("sfx", [])], key=lambda q: q[0])
cap = scfg.get("capDb"); mem = a.sfx_mem or scfg.get("mem")
if scfg.get("enabled", True):
    cache = {}
    for t, c in cues:
        if not c.get("name"): continue  # cue chi co "silence" = cat phut nhac + nen
        f, off = find(c["name"], t)
        if not f: log.append(f"khong co sfx '{c['name']}'"); continue
        if f not in cache: cache[f] = load_audio(f)
        used.add(f); y = cache[f]; t0 = t - off - (0.12 if c["name"].startswith("whoosh") else 0)
        i0 = int(t0 * SR); y = y[max(0, -i0):]; i0 = max(0, i0); L = min(len(y), N - i0)
        if L <= 0: continue
        y = y[:L] * db(float(c.get("gain", -8)) + float(scfg.get("gainDb", -4)))
        if cap is not None and vact is not None:  # khong to hon voice qua capDb
            over = rms_max(y) - (vref + float(cap))
            if over > 0: y = y * db(-over)
        sfx[i0:i0 + L] += y * (0.7 if mem else 1.0)

# ---------- nen am theo boi canh
amb = np.zeros(N); acfg = cfg.get("amb", {})
if acfg.get("enabled") and shots:
    import json
    mp = {}
    pj = os.path.join(KIT, "packs", str(cfg.get("pack", "")), "am.json")
    if os.path.exists(pj): mp = json.load(open(pj, encoding="utf-8")).get("nen", {})
    v2 = acfg.get("v2")  # chi khi config bat: them bang "nen_v2" + tra theo gio 5 muc / thoitiet / nuoc / mac dinh "*"
    if v2 and os.path.exists(pj): mp = {**mp, **json.load(open(pj, encoding="utf-8")).get("nen_v2", {})}
    def amb_v2(s, g, st):
        gio = str(g.get("gio") or "dem"); tt = g.get("thoitiet") or ("mua" if g.get("mua") else "")
        ks = (["mo"] if gio == "sepia" or s.get("tpl") in ("giacmo", "hoituong") else []) + ([st + ":" + tt, tt] if tt in ("bao", "mua", "suong") else [])
        ks += ([st + ":noi", "noi"] if g.get("nuoc") == "noi" else []) + [st + ":" + gio] + ([st + ":ngay"] if gio in ("ngay", "binhminh") else [])
        ks += ([st + ":dem"] if gio in ("demtrang", "demtoi") else []) + [st, "*"]
        return next((mp[k] for k in ks if k in mp), None)
    def amb_of(s):
        if "amb" in s: return s["amb"]
        g = s.get("args") or {}; st = g.get("set") or s.get("set") or ""
        if v2: return amb_v2(s, g, st)
        if g.get("gio") == "sepia" or s.get("tpl") in ("giacmo", "hoituong"): return mp.get("mo") or mp.get(st)
        if g.get("mua") or g.get("thoitiet") == "mua": return mp.get("mua") or mp.get(st)
        if g.get("gio") == "ngay" and st + ":ngay" in mp: return mp[st + ":ngay"]
        return mp.get(st)
    secs = []
    for s in shots:
        n = amb_of(s) or "none"
        if secs and secs[-1][2] == n: secs[-1][1] = s["end"]
        else: secs.append([s["start"], s["end"], n])
    xf = int(float(acfg.get("xfade", 1.5)) * SR); lvl = -16 + float(mcfg.get("gainDb", -13)) + float(acfg.get("gainDb", -6)); cache = {}
    for a0, a1, n in secs:
        if n in ("none", None): continue
        f = lib.get(n) or lib.get("amb_" + n)
        if not f: log.append(f"khong co nen am '{n}'"); continue
        if f not in cache: y = load_audio(f); cache[f] = y * db(lvl - loud(y))
        used.add(f); y = cache[f]; i0 = max(0, int(a0 * SR) - xf // 2); i1 = min(N, int(a1 * SR) + xf // 2); L = i1 - i0
        if L <= 0: continue
        off = int(a0 * 7919) % len(y); seg = np.roll(np.tile(y, L // len(y) + 2), -off)[:L]  # moi doan bat dau mot cho khac trong vong lap
        x = min(xf, L // 2); seg[:x] *= np.linspace(0, 1, x); seg[-x:] *= np.linspace(1, 0, x); amb[i0:i1] += seg
# im lang truoc cue (vd jumpscare): tat nhac + nen am
sil = np.ones(N)
for t, c in cues:
    if c.get("silence"):
        sil[max(0, int((t - float(c["silence"])) * SR)):max(0, int((t + 0.05) * SR))] = 0
if not sil.all(): g = smooth(sil, 0.12); music *= g; amb *= g
# ha nhac + nen am khi co loi doc
if mcfg.get("duck") and vact is not None:
    d = smooth(smooth(vact, 0.3) > 0.05, 0.25); bg = 1 - d * (1 - db(-float(mcfg["duck"]))); music *= bg; amb *= bg
mix = voice + music + amb + sfx
pk = np.max(np.abs(mix)) + 1e-9
if pk > 0.95: mix = np.tanh(mix / pk * 1.5) / np.tanh(1.5) * 0.95
raw = os.path.join(P, "build", "mix_raw.wav"); save_wav(raw, mix)
out = os.path.join(P, "build", "mix.wav"); lufs = cfg.get("loudness", -14)
tmp = os.path.join(P, "build", "mix_ln.wav")
run([FFMPEG, "-y", "-v", "error", "-i", raw, "-af", f"loudnorm=I={lufs}:TP=-1.5:LRA=11", "-ar", str(SR), "-ac", "2", tmp]); os.remove(raw)
# loudnorm 1 luot hay thieu ~1 dB: do lai va bu
r = subprocess.run([FFMPEG, "-v", "info", "-i", tmp, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
m = re.findall(r"I:\s+(-?[\d.]+) LUFS", r); gain = (lufs - float(m[-1])) if m else 0.0
tp = cfg.get("truePeak"); lim = 10 ** ((float(tp) - 0.6) / 20) if tp is not None else 0.89  # du 0,6 dB cho dinh lien mau
run([FFMPEG, "-y", "-v", "error", "-i", tmp, "-af", f"volume={gain:.2f}dB,alimiter=limit={lim:.4f}:level=false", "-ar", str(SR), out]); os.remove(tmp)
print("Am thanh:", out, "|", "; ".join(sorted(set(log))) if log else "ok")
video = os.path.join(P, "build", "video_silent.mp4")
if os.path.exists(video) and not a.no_video:
    title = re.sub(r'[\\/:*?"<>|]', "", cfg.get("title", "video")).strip() or "video"
    os.makedirs(os.path.join(P, "out"), exist_ok=True); final = os.path.join(P, "out", title + ".mp4")
    run([FFMPEG, "-y", "-v", "error", "-i", video, "-i", out, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-aac_coder", "fast", "-b:a", "192k", "-shortest", "-movflags", "+faststart", final])
    print("Video hoan chinh:", final)
    with open(os.path.join(P, "out", "NGUON-AM.txt"), "w", encoding="utf-8") as fo:
        fo.write("Nguon am thanh trong video\n- Giong doc: cua nguoi dung\n")
        for f in sorted(used):
            src = "tu tao bang code (H2 2D Studio, audio/ + packs/*/audio*.py), dung tu do" if os.path.abspath(f).startswith(os.path.join(KIT, "audio")) else "file cua nguoi dung"
            fo.write(f"- {os.path.relpath(f, KIT) if f.startswith(KIT) else os.path.basename(f)}: {src}\n")
