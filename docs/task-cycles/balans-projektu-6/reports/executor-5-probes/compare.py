W = ".runs/measure/"
F = ".runs/pomiary/full/"

def parse(path):
    lines = open(path, encoding="utf-8").read().splitlines()
    rows, second, stocks, extra = [], {}, {}, {}
    table = None
    for line in lines:
        if line.startswith("| Map | Program"):
            table = 1
        elif line.startswith("| Map | Best share"):
            table = 2
        elif line.startswith("| ---"):
            pass
        elif line.startswith("|"):
            cells = [c.strip() for c in line.strip("|").split("|")]
            if table == 1:
                rows.append((cells[0], cells[1], line))
            else:
                second[cells[0]] = (cells, line)
        elif line.startswith("Each map was measured"):
            head, rest = line.split(" (", 1)
            for part in rest.rstrip(").").split("; "):
                name, value = part.split(": ", 1)
                stocks[name] = value
            extra["head"] = head
        elif line.startswith("Every rule"):
            extra["rules"] = line
        elif line.startswith("Worn enchanted"):
            extra["worn"] = line
        elif line.startswith("Measured with"):
            extra[line.split(":")[0]] = line
    return rows, second, stocks, extra

quick = parse(W + "M6/progression-4836552c.txt")
groups = [parse(F + f"progression-4836552c-{i}.txt") for i in range(1, 5)]
names = [n for g in groups for n in g[1]]
print("quick maps", len(quick[1]), "group maps", len(names), "distinct", len(set(names)), "same set", set(names) == set(quick[1]))
print("maps per group", [len(g[1]) for g in groups])
full_rows, full_second, full_stocks = {}, {}, {}
for g in groups:
    for m, p, line in g[0]:
        full_rows[(m, p)] = line
    full_second.update(g[1])
    full_stocks.update(g[2])
diffs = []
for m, p, line in quick[0]:
    if full_rows.get((m, p)) != line:
        diffs.append(("best", m, line, full_rows.get((m, p))))
for m, (c, line) in quick[1].items():
    if full_second[m][1] != line:
        diffs.append(("second", m, line, full_second[m][1]))
for m, v in quick[2].items():
    if full_stocks.get(m) != v:
        diffs.append(("stock", m, v, full_stocks.get(m)))
print("compared: best rows", len(quick[0]), "second", len(quick[1]), "stocks quick", len(quick[2]), "full", len(full_stocks))
print("differences", len(diffs))
for d in diffs:
    print(d)
print("stock sentence heads equal", all(g[3]["head"] == quick[3]["head"] for g in groups))
for g in groups:
    print(g[3]["rules"])
print(quick[3]["rules"])

def worn(x):
    line = x[3].get("worn")
    return set(line.split(": ", 1)[1].rstrip(".").split("; ")) if line else set()
full_worn = set().union(*[worn(g) for g in groups])
print("worn only quick", worn(quick) - full_worn, "only full", full_worn - worn(quick))
for k in quick[3]:
    if k.startswith("Measured"):
        print("QUICK:", quick[3][k])
        for i, g in enumerate(groups, 1):
            print("  group", i, g[3].get(k))

def pct(s):
    return float(s.split()[0])

def margins(second):
    return {m: round((pct(c[4]) - pct(c[5])) * 5) for m, (c, line) in second.items() if c[5].endswith("%")}

new = margins(quick[1])
old_parsed = parse(F + "progression-03cca193.txt")
old = margins(old_parsed[1])
m8 = margins(parse(W + "M8/progression-4836552c.txt")[1])
print("CLOSE: map | margin 1-500 | margin 501-1000 | diff | 03cca193")
for m, v in new.items():
    if v < 20:
        print(m, "|", v, "|", m8.get(m), "|", abs(v - m8[m]) if m in m8 else None, "|", old.get(m))
print("M8 maps with margin >= 20 on 1-500:", [(m, new[m], m8[m]) for m in m8 if new[m] >= 20])
print("FALLEN by half or more")
for m, v in new.items():
    if m in old and v <= old[m] / 2:
        print(m, "| from", old[m], "to", v, "(before under 20)" if old[m] < 20 else "")
print("old maps", len(old), "not in new", [m for m in old if m not in new])
