import re, sys
def table(path):
    lines = open(path, encoding="utf-8").read().split("\n")
    i = next(k for k, l in enumerate(lines) if l.startswith("| Map | Best share"))
    rows = {}
    for l in lines[i + 2:]:
        if not l.startswith("|"):
            break
        c = [x.strip() for x in l.strip("|").split("|")]
        rows[c[0]] = c[1:]
    best = {}
    for l in lines[:i]:
        if l.startswith("| ") and "| P" in l:
            c = [x.strip() for x in l.strip("|").split("|")]
            share = float(c[2].rstrip(" %")) if c[2].endswith("%") else None
            if share is not None and (c[0] not in best or share > best[c[0]][1]):
                best[c[0]] = (c[1], share, c[3])
    under = [l for l in lines[i:] if l and not l.startswith("|")]
    return rows, best, under
a, ab, au = table(sys.argv[1])
b, bb, bu = table(sys.argv[2])
print("maps", len(a), len(b))
print("map | crafting best (program, share, minutes) -> this | can/harder")
for m in b:
    x, y = bb.get(m), ab.get(m)
    print(f"{m} | {x} -> {y} | {b[m][1]}/{b[m][-1]} -> {a[m][1]}/{a[m][-1]} | opener+char {b[m][-2]} -> {a[m][-2]}")
print(au)
