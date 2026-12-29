"""Search the assignment of Node shares to the four parts that minimises the longest part."""
import itertools
import pathlib
import random

exec(pathlib.Path(".runs/task-cycles/testy-po-przegladzie/reports/executor-16-plan_split.py").read_text(encoding="utf-8").split("for n in (2")[0])

# Seconds of the test step of run 52538937475 that are not Node tests; part 2 is its
# `tests/quality` alone and part 1 gets 3 s of build where it gets Node tests.
FIXED = [249, 163, 0, 197]
SETUP = [76, 68, 84, 57]


def jobs(walls):
    out = []
    for part, wall_ in enumerate(walls):
        build = 3 if wall_ and part != 3 else 0
        out.append(SETUP[part] + FIXED[part] + build + wall_)
    return out


def shares_of(names, n):
    return [[f for i, f in enumerate(names) if i % n == s] for s in range(n)]


def evaluate(names, n, owner):
    lists = [[f for i, f in enumerate(names) if owner[i % n] == p] for p in range(4)]
    return jobs([wall(x) if x else 0 for x in lists])


best = {}
for n in range(3, 11):
    own_work = [work(x) for x in shares_of(files, n)]
    ranked = []
    for owner in itertools.product(range(4), repeat=n):
        rough = [0.0] * 4
        for s, p in enumerate(owner):
            rough[p] += own_work[s] / 3
        bound = max(SETUP[p] + FIXED[p] + rough[p] for p in range(4))
        ranked.append((bound, owner))
    ranked.sort()
    top = min((max(evaluate(files, n, o)), o) for _, o in ranked[:300])
    best[n] = top
    print(f"n={n} max {top[0]:.0f} owner {top[1]} jobs {[round(x) for x in evaluate(files, n, top[1])]}")


def robust(n, owner, trials=200):
    """The longest part after new files enter the names at random places."""
    random.seed(1)
    results = []
    for _ in range(trials):
        names = list(files)
        for k in range(10):
            names.insert(random.randrange(len(names) + 1), f"new{k}")
        results.append(max(evaluate(names, n, owner)))
    results.sort()
    return results[len(results) // 2], results[int(len(results) * 0.9)], results[-1]


for n, (_, owner) in best.items():
    print(f"n={n} after 10 new files: median, 90th, worst {[round(x) for x in robust(n, owner)]}")
print("today", [round(x) for x in evaluate(files, 3, (2, 2, 1))], [round(x) for x in robust(3, (2, 2, 1))])


def constrained(label, keep):
    for n in range(3, 11):
        own_work = [work(x) for x in shares_of(files, n)]
        ranked = []
        for owner in itertools.product(range(4), repeat=n):
            if not keep(owner):
                continue
            rough = [0.0] * 4
            for s, p in enumerate(owner):
                rough[p] += own_work[s] / 3
            ranked.append((max(SETUP[p] + FIXED[p] + rough[p] for p in range(4)), owner))
        ranked.sort()
        if ranked:
            top = min((max(evaluate(files, n, o)), o) for _, o in ranked[:300])
            jobs_ = [round(x) for x in evaluate(files, n, top[1])]
            print(f"{label} n={n} max {top[0]:.0f} owner {top[1]} jobs {jobs_}")


constrained("part1-alone", lambda o: 0 not in o)
constrained("first-three", lambda o: {0, 1, 2} <= set(o[:3]))

owner = (1, 0, 2, 2, 3, 3, 1)
for p in range(4):
    names = [f for i, f in enumerate(files) if owner[i % 7] == p]
    c = sum(seconds.get(n, 0) for n in names if n.startswith("tests/sim/carried-"))
    w = wall(names)
    print(f"CHOSEN part {p + 1}: files {len(names)} test s {sum(seconds.get(n, 0) for n in names):.0f} "
          f"overhead {OVERHEAD * len(names):.0f} work/3 {work(names) / 3:.0f} wall {w:.0f} carried {c:.0f}")
print("node wall model today: share 2", round(wall([f for i, f in enumerate(files) if i % 3 == 2])),
      "shares 0,1", round(wall([f for i, f in enumerate(files) if i % 3 != 2])))

print("ROBUST chosen", [round(x) for x in robust(7, owner)], "today", [round(x) for x in robust(3, (2, 2, 1))])
