"""Breaks the built game of the scratch worktree one way at a time, runs the tests, puts the file back."""
import subprocess, os
T = ["action-coverage","doing-movements","gathering-movements","scene-props","fight-coverage","scene-gathering","scene-picture","scene-timeline","scene-movement","icons"]
T = [t for t in T if os.path.exists(f"tests/view/{t}.test.mjs")]
D = "dist/browser/sim/data/"
CASES = [
 ("ALLOWED two resources share a movement", D+"movements-gathering.js", None, None),
 ("ALLOWED eat shows the movement of wrap", D+"movements-doings.js", 'eat: { movements: "', 'wrap'),
 ("explore only bends", D+"movements-doings.js", 'explore: { movements: "explore" }', 'explore: { movements: "bend" }'),
 ("walkToCampfire stands at the edge", D+"movements-doings.js", 'walkToCampfire: { movements: { way: "run", place: "run" } }', 'walkToCampfire: { movements: { way: "run", place: "stand" } }'),
 ("moss gathered at the place of the sticks", D+"scene.js", "mageAt: 32,", "mageAt: 42,"),
 ("dust of eight frames", D+"scene.js", "frames: 7", "frames: 8"),
]
import re
for name, p, a, b in CASES:
    s = open(p, encoding="utf-8", newline="").read()
    if a is None:
        rows = re.findall(r'(\w+): \{\s*movements: "(\w+)"', s)
        print("rows", rows)
        if len(rows) < 2: print("NOT APPLIED", name); continue
        new = re.sub(r'(%s: \{\s*movements: )"\w+"' % rows[1][0], r'\1"%s"' % rows[0][1], s)
    elif b == "wrap": new = re.sub(r'(\beat: \{\s*movements: )"\w+"', r'\1"wrap"', s)
    else: new = s.replace(a, b, 1)
    if new == s: print("NOT APPLIED", name); continue
    try:
        open(p, "w", encoding="utf-8", newline="").write(new)
        r = subprocess.run(["node","--test","--test-concurrency=2",*[f"tests/view/{t}.test.mjs" for t in T]], capture_output=True, text=True, encoding="utf-8")
    finally:
        open(p, "w", encoding="utf-8", newline="").write(s)
    fails = sorted({l for l in r.stdout.splitlines() if l.startswith("\u2716") and "failing" not in l})
    print(name, "| exit", r.returncode)
    for l in fails: print("   ", l.encode("ascii", "replace").decode())
