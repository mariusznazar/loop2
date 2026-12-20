import re, subprocess, sys
base, head = sys.argv[1], sys.argv[2]
skip = {"src/browser/sim/types.ts", "src/browser/sim/loop.ts", "src/browser/sim/safe-moment.ts"}
files = subprocess.run(["git", "diff", "-M", "--name-only", base, head], capture_output=True, text=True, check=True).stdout.split()
pat = re.compile(r'^import\b[\s\S]*?from\s+"[^"]+";\s*$', re.M)
code = [f for f in files if f.endswith((".ts", ".tsx", ".mjs", ".js")) and f not in skip]
other = [f for f in files if f not in code and f not in skip]
bad = 0
for f in code:
    def body(rev):
        r = subprocess.run(["git", "show", f"{rev}:{f}"], capture_output=True, text=True, encoding="utf-8")
        return [l.rstrip() for l in pat.sub("", r.stdout).splitlines() if l.strip()] if r.returncode == 0 else None
    if body(base) != body(head):
        bad += 1
        print("DIFF", f)
print("code files", len(code), "differing", bad)
print("other files", other)
print("tests/balance/scripts", [f for f in files if f.startswith(("tests/", "balance/", "scripts/"))])
