"""Seconds of the tests of each Node test file in the logs of parts, by share."""
import re, sys, zlib, collections, pathlib
root = pathlib.Path("the task's worktree")
RUNS = {"r3": ["r3p1","r3p2","r3p3","r3p4"], "r4": ["r4p1","r4p2","r4p3","r4p4"], "r1": ["r1p1", "r1p2", "r1p3", "r1p4"], "r2": ["r2p1", "r2p2", "r2p3", "r2p4"],
  "53205": ["164760763205", "164760763457", "164760763384", "164760763778"],
  "53197": ["164735501034", "164735501239", "164735501273", "164735501232"],
  "53181": ["164685823533", "164685824077", "164685823927", "164685823824"]}
LINE = re.compile(r"^\S+Z ([✔✖﹣▶]) (.*?) \(([\d.]+)ms\)")
share = lambda n: zlib.crc32(n.encode()) % 40
tab = {}
for run, logs in RUNS.items():
    for part, log in enumerate(logs, 1):
        text = (root / ".runs/author/logs" / f"{log}.log").read_text(encoding="utf-8", errors="replace").splitlines()
        files = [l.split("test file: ")[1] for l in text if "test file: " in l]
        files = [f for f in files if f.endswith(".mjs") and "/browser/" not in f]
        src = {f: (root / f).read_text(encoding="utf-8") for f in files}
        at = 0; sums = collections.Counter(); lost = 0; total = 0
        for l in text:
            if "ℹ tests" in l: break
            m = LINE.match(l)
            if not m: continue
            name = m[2]; ms = float(m[3]) / 1000; total += ms
            hit = [i for i in range(len(files)) if name in src[files[i]] or name.replace('"', '\\"') in src[files[i]]]
            if hit:
                after = [i for i in hit if i >= at]
                at = (after or hit)[0]
            else: lost += ms
            sums[files[at]] += ms
        stage = [float(l.split("duration_ms ")[1]) / 1000 for l in text if "ℹ duration_ms" in l][0]
        print(run, part, f"stage {stage:.0f} sum {total:.0f} ratio {total/stage:.2f} unnamed {lost:.0f}")
        for f, s in sums.items(): tab.setdefault(f, {})[run] = s
by = collections.defaultdict(lambda: collections.Counter())
for f, r in tab.items():
    for run, s in r.items(): by[share(f)][run] += s
if len(sys.argv) > 1:
    for s in sorted(by): print(s, {k: round(v) for k, v in by[s].items()}, [(f.split("/")[-1][:-9], round(sum(r.values()) / len(r))) for f, r in tab.items() if share(f) == s and sum(r.values()) / len(r) > 15])
