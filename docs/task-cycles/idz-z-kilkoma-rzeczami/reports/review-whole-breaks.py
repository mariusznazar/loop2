import subprocess, sys, time
H = ".runs/review-whole/head/"
S, V = "src/browser/sim/", "src/browser/view/"
T, F, W = "tests/sim/walk-things.test.mjs", "tests/view/walk-fields.test.mjs", "tests/sim/walk-target.test.mjs"
B = [
 ("goal: every->some", S+"walk-targets.ts", "resources.every((resource)", "resources.some((resource)", W),
 ("load: repeat allowed", S+"variable-check.ts", "new Set(names).size !== names.length", "false", T),
 ("load: empty list taken", S+"variable-check.ts", "besides.length > 0 &&", "besides.length >= 0 &&", T),
 ("load: four things taken", S+"variable-check.ts", "besides.length < MOST_WALK_THINGS", "besides.length <= MOST_WALK_THINGS", T),
 ("reader: four things kept", S+"carried-programs.ts", "list.length >= MOST_WALK_THINGS", "list.length > MOST_WALK_THINGS", T),
 ("reader: mark of further thing lost", S+"carried-programs.ts", 'thingVariable: ownField(each, "thingVariable"),', "", T),
 ("walkTo keeps repeats", S+"walk-things.ts", "things.findIndex((other) => sameWalkThing(thing, other)) === at", "true", T),
 ("use: gone before misfit lost", S+"function-variables.ts", 'passedOver.find((part) => !("misfit" in part)) ?? passedOver[0]', "passedOver[0]", T),
 ("gone name: first thing alone", S+"carried-elements.ts", "...(several ? besides : [])", "...(several ? [] : [])", T),
 ("pick: on list before robi to", V+"rule-picks.ts", "taught ?? (beside.includes(id) ? PICK_REASONS.onList : lacked)", "(beside.includes(id) ? PICK_REASONS.onList : null) ?? taught ?? lacked", F),
 ("pick: on list after map reason", V+"rule-picks.ts", "taught ?? (beside.includes(id) ? PICK_REASONS.onList : lacked)", "taught ?? lacked ?? (beside.includes(id) ? PICK_REASONS.onList : null)", F),
 ("fields: no focus after cross", V+"walk-fields.tsx", "focusMarked.current = true;\n    const neighbour", "const neighbour", F),
 ("fields: cross at one thing", V+"walk-fields.tsx", "{several && thing !== null ? (", "{thing !== null ? (", F),
]
for name, path, old, new, test in B:
    raw = open(H+path, encoding="utf-8", newline="").read()
    o = old if old in raw else old.replace("\n", "\r\n")
    if raw.count(o) < 1: print("NOT FOUND", name, flush=True); continue
    open(H+path, "w", encoding="utf-8", newline="").write(raw.replace(o, new, 1))
    try:
        b = subprocess.run("npm run -s build", shell=True, cwd=H, capture_output=True, text=True, encoding="utf-8", errors="replace")
        r = subprocess.run(["node", "--test", test], cwd=H, capture_output=True, text=True, encoding="utf-8", errors="replace")
        bad = [l for l in r.stdout.splitlines() if l.startswith("✖") and "failing tests" not in l]
        print(("CAUGHT  " if r.returncode else "SURVIVED"), name, "| build", b.returncode, "|", len(bad)//2 or len(bad), "|", (bad or [""])[0][:110], flush=True)
    finally:
        open(H+path, "w", encoding="utf-8", newline="").write(raw)
