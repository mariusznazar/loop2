exec(open(".runs/task-cycles/testy-po-przegladzie/reports/fix-model.py").read())
T = {f: sum(v) / len(v) for f in set(A) | set(B) for v in [[r[f] for r in (A, B) if f in r]]}
SETUP, FIXED = 80, [238, 188, 0, 248]
OV = (overhead("52573259825") + overhead("52570330065")) / 2
assert gate.NODE_SHARES == 10
seen = []
for p, (name, part) in enumerate(gate.PARTS.items()):
    names = gate.node_files(part.node_shares); seen += names
    s = sum(T.get(f, 1.0) for f in names); w = wall(names, T, OV)
    build = 3 if p != 3 else 0
    print(name, len(names), round(s), round((s + OV * len(names)) / 3), round(w), "job", SETUP, FIXED[p], build, round(SETUP + FIXED[p] + build + w))
assert sorted(seen) == files and len(seen) == len(set(seen))
print("all", len(seen))
# the same split against each run alone
for run, (S, F) in {"52573259825": (85, [268, 196, 0, 216]), "52570330065": (72, [207, 181, 0, 280])}.items():
    print(run, [round(S + F[p] + (3 if p != 3 else 0) + wall(gate.node_files(part.node_shares), runs[run], overhead(run))) for p, part in enumerate(gate.PARTS.values())])
