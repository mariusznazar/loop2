"""List decisions with a `tests:` description whose quoting tests changed in the whole change."""
import re, subprocess, sys
sys.stdout.reconfigure(encoding="utf-8")
B, H = "a4ce2d949de5629a41ea07c4f17fba260478d573", "97645e4979c19ef3f67f126031c668fc560ee869"
git = lambda *a: subprocess.run(["git", *a], capture_output=True, encoding="utf-8").stdout
def entries(rev):
    return {m[1]: m[0] for m in re.finditer(r"^### (D-\d+) .*?(?=^##)", git("show", f"{rev}:foundations/decisions.md") + "\n##", re.M | re.S)}
old, new = entries(B), entries(H)
desc = {k for k, v in new.items() if re.search(r"\btests:", v.split("**Verification:**")[-1].split("**Origin")[0])}
changed = {k for k in new if old.get(k) != new[k]}
print("changed", len(changed), "still with tests:", sorted(changed & desc))
def blocks(rev, f):
    t = git("show", f"{rev}:{f}")
    out = {}
    for m in re.finditer(r"^(?:// decision:.*\n)*test\(.*?^\}?\);?$", t, re.M | re.S):
        b = m[0]; title = re.search(r'test\(\s*("[^"]*"|`[^`]*`)', b)
        out[title[1] if title else b[:60]] = b
    return out
seen = {}
for f in git("diff", "--name-only", "--diff-filter=M", B, H, "--", "tests").split():
    o, n = blocks(B, f), blocks(H, f)
    for t, b in n.items():
        if o.get(t) == b: continue
        for d in set(re.findall(r"decision: (D-\d+)", b)) & desc:
            seen.setdefault(d, []).append((f, t, "same title" if t in o else "NEW/RENAMED"))
print(len(seen), "touched by block")
for d, l in sorted(seen.items()):
    print(d)
    for x in l: print("   ", *x)
