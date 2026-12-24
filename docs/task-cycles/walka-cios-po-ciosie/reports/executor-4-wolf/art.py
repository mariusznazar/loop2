"""Frames of the wolf as dicts {(x, y): colour}, from its own sheets."""
import subprocess, os
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SK = ".claude/skills/loop2-scene-art/"
W, H = 64, 32
KEYS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
# One key a colour, the same in every printed grid.
PAL = ("1b191d 262329 2c2930 332f38 37333a 38343a 443e42 443f45 443e47 5a5254 5b535a 726864 83735f 7b7274 "
       "968a80 f0a828 ab9a81 a79c94 b9ad9d cdbea3 e6dbc5 f7f1e2 fbf7ea 4a4450 524b4f 5a1f27 8e2f39 c05a5c").split()
NAME = dict(zip(PAL, KEYS))
def run(*a):
    r = subprocess.run(["node", *a], cwd=ROOT, capture_output=True, text=True)
    if r.returncode: raise SystemExit(r.stderr + r.stdout)
    return r.stdout + r.stderr
def load(sheet, i):
    out = f".runs/executor-4/g-{sheet}-{i}.txt"
    run(SK + "grid.mjs", "to-grid", f"assets/sprites/wolf-{sheet}.png", out, "--at", f"{i*W},0", "--size", "64x32")
    head, body = open(os.path.join(ROOT, out)).read().replace("\r", "").split("---\n")
    pal = {l.split()[0]: l.split()[1][1:] for l in head.split("\n") if l.strip()}
    return {(x, y): NAME[pal[c] ] for y, row in enumerate(body.rstrip("\n").split("\n")) for x, c in enumerate(row) if c != "."}
def show(f):
    print("   " + "".join(str(x // 10) for x in range(W))); print("   " + "".join(str(x % 10) for x in range(W)))
    for y in range(H): print(f"{y:2} " + "".join(f.get((x, y), ".") for x in range(W)))
