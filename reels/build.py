"""python3 reels/build.py [slug-prefix ...] [--preview]  ->  reels/out/<slug>/{reel.mp4,script.md}"""
import os, sys, copy
from multiprocessing import Pool
from engine import render, scene_dur, WPM
from reels import REELS

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out")


def ts(x): return f"{int(x // 60):02d}:{x % 60:04.1f}"


def write_script(r, d):
    t = 0; rows = []
    for i, s in enumerate(r["scenes"], 1):
        dur = scene_dur(s["vo"]); rows.append(f"| {i} | {ts(t)}-{ts(t + dur)} | {s['vis']} | {s['vo']} |"); t += dur
    caption = f"{r['title']}\n\nComment \"{r['kw']}\" and I'll send you the resources. Follow for more hidden AI research.\n\n{r['hashtags']}"
    open(os.path.join(d, "script.md"), "w").write(
        f"# {r['title']}\n\nLength: {ts(t)} | Pace: ~{WPM*60:.0f} words/min | CTA keyword: **{r['kw']}**\n\n"
        f"## Voice-over (record this, one take is fine - captions on screen follow the same pacing)\n\n"
        f"| # | Time | Visual | Say this |\n|---|---|---|---|\n" + "\n".join(rows) +
        f"\n\n## Accuracy note\n{r['note']}\n\n## Sources to link / verify before posting\n{r['sources']}\n\n"
        f"## Post caption\n```\n{caption}\n```\n")


def job(args):
    r, preview = args
    d = os.path.join(OUT, r["slug"]); os.makedirs(d, exist_ok=True)
    write_script(r, d)
    total = render(copy.deepcopy(r), os.path.join(d, "reel_preview.mp4" if preview else "reel.mp4"), max_seconds=8 if preview else None)
    return r["slug"], total


if __name__ == "__main__":
    pre = "--preview" in sys.argv; sel = [a for a in sys.argv[1:] if not a.startswith("--")]
    todo = [r for r in REELS if not sel or any(r["slug"].startswith(s) for s in sel)]
    with Pool(min(len(todo), os.cpu_count() or 2)) as p:
        for slug, total in p.imap_unordered(job, [(r, pre) for r in todo]):
            print(f"{slug}: {total:.1f}s")
