"""Reel 1 with the user's real voice-over: scenes aligned to the audio's pauses, hook, synthesized music + sfx.
python3 reels/build_voiced.py <voice.wav> [out_dir]"""
import sys, os, copy, wave, subprocess, math
import numpy as np
from engine import render
from reels import REELS

VOICE = sys.argv[1]
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "out", "01_invisible_shield_for_your_photos")
LEAD, TAIL = 0.5, 0.6
BOUNDS = [10.25, 20.33, 31.4, 43.4, 51.96]   # scene ends, in voice time (centres of the sentence pauses)


def voice_len(p):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]))


def synth(total, path, sr=44100):
    n = int(total * sr); t = np.arange(n) / sr; rng = np.random.RandomState(1)
    chords = [[110, 130.8, 164.8, 220], [87.3, 110, 130.8, 174.6], [130.8, 164.8, 196, 261.6], [98, 123.5, 146.8, 196]]
    pad = np.zeros(n); bar = 8.0
    for i, ch in enumerate(chords * int(total / (bar * 4) + 2)):
        a, b = int(i * bar * sr), min(n, int((i + 1) * bar * sr))
        if a >= n: break
        seg = np.arange(b - a) / sr
        env = np.minimum(1, seg / 1.5) * np.minimum(1, (bar - seg) / 1.5 + .01)
        for f in ch:
            for det in (-0.7, 0.7):
                pad[a:b] += np.sin(2 * np.pi * (f + det) * seg) * env * (.5 if f < 200 else .25)
                pad[a:b] += np.sin(2 * np.pi * 2 * (f + det) * seg) * env * .08
    pad *= .5 + .5 * (.6 + .4 * np.sin(2 * np.pi * t / 8))
    pad /= np.abs(pad).max() + 1e-9
    beat = 60 / 96; kick = np.zeros(n); hat = np.zeros(n)
    for k in range(int(total / beat) + 1):
        a = int((k * beat + LEAD) * sr); L = int(.28 * sr)
        if a + L >= n: break
        tt = np.arange(L) / sr
        kick[a:a + L] += np.sin(2 * np.pi * (50 * tt + 70 * (1 - np.exp(-tt * 25)) / 25 * 0 + 70 * (1 - np.exp(-tt * 25)) / 25 * 0)) * np.exp(-tt * 14) if False else np.sin(2 * np.pi * (45 * tt + 3.2 * (1 - np.exp(-40 * tt)) )) * np.exp(-tt * 12)
        h = int((k * beat + beat / 2 + LEAD) * sr); HL = int(.05 * sr)
        if h + HL < n: hat[h:h + HL] += rng.randn(HL) * np.exp(-np.arange(HL) / sr * 90) * .25
    # melody-ish plucks on beats of bar
    pl = np.zeros(n); notes = [440, 523.3, 659.3, 523.3, 392, 493.9, 587.3, 493.9]
    for k in range(int(total / (beat * 2)) + 1):
        a = int((k * beat * 2 + LEAD) * sr); L = int(.7 * sr)
        if a + L >= n: break
        tt = np.arange(L) / sr; f = notes[(k // 4 % 2) * 4 + k % 4]
        pl[a:a + L] += np.sin(2 * np.pi * f * tt) * np.exp(-tt * 5) * .5
    music = .55 * pad + .30 * kick + .5 * hat + .22 * pl
    fade = np.minimum(1, t / 2.0) * np.minimum(1, (total - t) / 2.5)
    music = music / (np.abs(music).max() + 1e-9) * .5 * fade
    # sfx: riser into the glitch hit at t=1.2+LEAD? hit aligned to video 1.2s, whoosh at 2.5s
    sfx = np.zeros(n)
    def add(at, sig): 
        a = int(at * sr); sfx[a:a + len(sig)] += sig[:max(0, n - a)]
    L = int(1.2 * sr); tt = np.arange(L) / sr
    add(0.0, rng.randn(L) * (tt / 1.2) ** 3 * .25 * np.sin(2 * np.pi * (200 + 1500 * tt / 1.2) * tt + 1) * 0 + rng.randn(L) * (tt / 1.2) ** 3 * .2)
    L = int(1.0 * sr); tt = np.arange(L) / sr
    add(1.2, np.sin(2 * np.pi * 55 * tt) * np.exp(-tt * 4) * .9 + rng.randn(L) * np.exp(-tt * 18) * .5)
    L = int(.7 * sr); tt = np.arange(L) / sr
    add(2.5, rng.randn(L) * np.sin(np.pi * tt / .7) * .22)
    sfx *= .8
    stereo = np.stack([music, music], 1); sx = np.stack([sfx, sfx], 1)
    for nm, arr in (("music", stereo), ("sfx", sx)):
        with wave.open(path.replace("X", nm), "wb") as w:
            w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(arr, -1, 1) * 32767).astype("<i2").tobytes())


def main():
    vl = voice_len(VOICE); total = LEAD + vl + TAIL
    r = copy.deepcopy(REELS[0]); ends = [LEAD + b for b in BOUNDS] + [total]; start = 0
    for s, e in zip(r["scenes"], ends):
        s["fixed"] = round(e - start, 3); start = e
    r["scenes"][0]["vis"] = "hook"
    os.makedirs(OUT, exist_ok=True)
    silent = os.path.join(OUT, "_silent.mp4"); render(r, silent)
    synth(total, os.path.join(OUT, "_X.wav"))
    final = os.path.join(OUT, "reel_voiced.mp4")
    fc = ("[1:a]loudnorm=I=-16:TP=-1.5,adelay=500|500,apad,asplit[v][vs];"
          "[2:a]volume=0.28[m];[m][vs]sidechaincompress=threshold=0.015:ratio=8:attack=15:release=500[md];"
          "[3:a]volume=0.9[fx];[v][md][fx]amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.95[a]")
    subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-i", silent, "-i", VOICE, "-i", os.path.join(OUT, "_music.wav"), "-i", os.path.join(OUT, "_sfx.wav"),
                           "-filter_complex", fc, "-map", "0:v", "-map", "[a]", "-t", f"{total:.2f}", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", final])
    for f in ("_silent.mp4", "_music.wav", "_sfx.wav"): os.remove(os.path.join(OUT, f)) if os.path.exists(os.path.join(OUT, f)) else None
    print(final, f"{total:.1f}s", [s["fixed"] for s in r["scenes"]])


main()
