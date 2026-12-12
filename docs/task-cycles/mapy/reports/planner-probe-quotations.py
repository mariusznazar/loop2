import re, sys, subprocess, collections
root = sys.argv[1]
task = open(root + "/.runs/task-cycles/mapy/task.md", encoding="utf-8").read()
norm = lambda s: re.sub(r"\s+", " ", s).strip()
def section(a, b):
    s = task.index(a); e = task.index(b); return task[s:e]
whole = section("### Wpisy rzutowane, które zadanie realizuje i zapisuje", "### Wpisy rzutowane, które zadanie realizuje w części")
part = section("### Wpisy rzutowane, które zadanie realizuje w części", "### Obecne decyzje bez zmiany")
def entries(txt):
    res = {}
    for it in re.split(r"\n- „", txt)[1:]:
        title = it.split("”")[0]
        m = re.match(r"(D-\d+)", title)
        key = m.group(1) if m else title
        q = "\n".join(l.strip()[1:].strip() for l in it.splitlines() if l.strip().startswith(">"))
        res[key] = norm(q)
    return res
W = entries(whole); P = entries(part)
files = subprocess.run(["git", "-C", root, "ls-files", "tests"], capture_output=True, text=True, encoding="utf-8").stdout.split()
pat = re.compile(r'decision: (D-\d+) "(.*?)"\s*$')
out = collections.defaultdict(list)
for f in files:
    try: lines = open(root + "/" + f, encoding="utf-8").read().splitlines()
    except Exception: continue
    for i, l in enumerate(lines, 1):
        m = pat.search(l)
        if not m: continue
        d, q = m.group(1), norm(m.group(2))
        if d in W and q not in W[d]:
            out[f].append(f"{i} {d} whole")
        elif d in P and q not in P[d]:
            out[f].append(f"{i} {d} part")
with open(root + "/.runs/planner/quotes.txt", "w", encoding="utf-8") as h:
    for f in sorted(out, key=lambda k: -len(out[k])):
        h.write(f"{f} {len(out[f])}: " + "; ".join(out[f]) + "\n")
print(sum(len(v) for v in out.values()), len(out))
