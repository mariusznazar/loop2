import re, subprocess, sys
base, head = sys.argv[1], sys.argv[2]
files = subprocess.run(["git", "diff", "--name-only", base, head, "--", "tests", "balance", "scripts", "src/browser/view", "src/browser/sim/gear.ts", "src/browser/sim/judging.ts", "src/browser/sim/loop.ts", "src/browser/sim/pick-reading.ts", "src/browser/sim/programs.ts", "src/browser/sim/saved-game.ts"], capture_output=True, text=True, check=True).stdout.split()
pat = re.compile(r'^import\b[\s\S]*?from\s+"[^"]+";\s*$', re.M)
bad = 0
for f in files:
    def body(rev):
        r = subprocess.run(["git", "show", f"{rev}:{f}"], capture_output=True, text=True, encoding="utf-8")
        return [l.rstrip() for l in pat.sub("", r.stdout).splitlines() if l.strip()] if r.returncode == 0 else None
    a, b = body(base), body(head)
    if a != b:
        bad += 1
        print("DIFF", f)
print("files", len(files), "differing", bad)
