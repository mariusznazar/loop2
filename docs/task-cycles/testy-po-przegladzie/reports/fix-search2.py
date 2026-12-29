exec(open(".runs/task-cycles/testy-po-przegladzie/reports/fix-model.py").read())
T = {f: sum(v) / len(v) for f in set(A) | set(B) for v in [[r[f] for r in (A, B) if f in r]]}
SETUP, FIXED = 80, [238, 188, 0, 248]
OV = (overhead("52573259825") + overhead("52570330065")) / 2
def valid(o):
    return all(any(o[i] == p for i in range(3)) for p in (0, 1, 2) if p in o) and 2 in o
def rnd(x): return [round(v) for v in x]
print("overhead", round(OV, 2))
print("current", rnd(jobs(files, 7, (1, 0, 2, 2, 3, 3, 1), T)))
def robust(n, owner, trials=200):
    random.seed(1)
    res = []
    for _ in range(trials):
        names = list(files)
        for k in range(10):
            names.insert(random.randrange(len(names) + 1), f"new{k}")
        res.append(max(jobs(names, n, owner, T)))
    res.sort()
    return rnd([res[trials // 2], res[int(trials * .9)], res[-1]])
print("current robust", robust(7, (1, 0, 2, 2, 3, 3, 1)))
for n in range(3, 11):
    share = [sum(T.get(f, 1.0) + OV for i, f in enumerate(files) if i % n == s) / 3 for s in range(n)]
    ranked = []
    for o in itertools.product(range(4), repeat=n):
        if not valid(o): continue
        rough = [SETUP + FIXED[p] + sum(share[s] for s in range(n) if o[s] == p) for p in range(4)]
        ranked.append((max(rough), o))
    ranked.sort()
    best = min((max(jobs(files, n, o, T)), o) for _, o in ranked[:300])
    print(n, round(best[0]), best[1], rnd(jobs(files, n, best[1], T)), "robust", robust(n, best[1], 100))
