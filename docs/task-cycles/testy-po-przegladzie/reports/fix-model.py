import json, pathlib, random, sys, itertools
sys.path.insert(0, "scripts")
import test as gate  # scripts/test.py
runs = json.loads(pathlib.Path(".runs/task-cycles/testy-po-przegladzie/reports/fix-seconds.json").read_text())
files = gate.node_files(range(gate.NODE_SHARES))
A, B = runs["52573259825"], runs["52570330065"]
NEW = "tests/view/entry-warnings.test.mjs"
WALL = {"52573259825": (349.2, 761.7), "52570330065": (304.5, 688.2)}
def overhead(run):
    s = runs[run]
    return (sum(WALL[run]) * 3 - sum(s.values())) / len(s)
def wall(names, sec, ov, workers=3):
    free = [0.0] * workers
    for n in names:
        free[free.index(min(free))] += sec.get(n, 1.0) + ov
    return max(free)
def main_list(run):
    return sorted(runs[run], key=lambda n: files.index(n) if n in files else -1)
for run in runs:
    names = main_list(run)
    ov = overhead(run)
    print(run, "overhead", round(ov, 2), "model old split part2", round(wall([f for i, f in enumerate(names) if i % 3 == 2], runs[run], ov)),
          "part3", round(wall([f for i, f in enumerate(names) if i % 3 != 2], runs[run], ov)), "measured", WALL[run])
T = {**B, **A}
OV = overhead("52573259825")
SETUP = 85
FIXED = [269, 193, 0, 216]
def jobs(names, n, owner, sec=T):
    out = []
    for p in range(4):
        part = [f for i, f in enumerate(names) if owner[i % n] == p]
        w = wall(part, sec, OV) if part else 0
        out.append(SETUP + FIXED[p] + (3 if part and p != 3 else 0) + w)
    return out
