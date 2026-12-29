"""Hand mutants of the review of 2bfeea32b..6d22fcfca.

Run from the root of a built checkout of 6d22fcfca; each built file is restored after its mutant.
usage: python review-gaps-mutants.py
"""
import subprocess

SET = ["waited-things"]
WAIT = ["waiting-loop", "waiting-minutes", "waiting-report", "catch-up"]
GEAR = ["loop", "gear-acts", "gear-transfer"]
CARRIED = ["carried-versions", "carried-fields-39"]
OLD_KEPT = '    const kept = whole(ownField(raw, "wear")) ?? whole(0);'
SHORT = "if (short?.chest === chest && short.character === character)"

CASES = [
    ("clean", None, None, None, SET + WAIT + GEAR + CARRIED + ["carried-save"]),
    ("set cut by the first character", "waited-things",
     "find(({ id }) => id === characterId)", "find(() => true)", SET),
    ("breastplate carried with a new one's insulation", "carried-team", OLD_KEPT,
     OLD_KEPT + ' if (kept?.kind === "breastplate") kept.numbers.insulation = 10;', CARRIED),
    ("iron pickaxe carried with no wear", "carried-team", OLD_KEPT,
     OLD_KEPT + ' if (kept?.kind === "ironPickaxe") kept.wear = 0;', CARRIED),
    ("memory of the check never hits", "waiting-loop", SHORT, "if (false)", WAIT),
    ("memory hits whatever the character", "waiting-loop", SHORT,
     "if (short?.chest === chest)", WAIT),
    ("memory hits for another character alone", "waiting-loop", SHORT,
     "if (short?.chest === chest && short.character !== character)", WAIT),
    ("completion takes the gear", "loop",
     "const merged = teamAtRunEnd(team, characterId, run.character, false)",
     "const merged = teamAtRunEnd(team, characterId, run.character, true)", GEAR),
    ("every loop read as waiting", "carried-closing",
     'return ownField(loop, "run") === null', "return true", ["carried-save"]),
]

for name, module, old, new, tests in CASES:
    path = module and f"dist/browser/sim/{module}.js"
    if path:
        original = open(path, "rb").read()
        text = original.decode("utf-8")
        assert text.count(old) == 1, (name, text.count(old))
        open(path, "wb").write(text.replace(old, new).encode("utf-8"))
    try:
        done = subprocess.run(
            ["node", "--test", "--test-concurrency=2", "--test-reporter=tap",
             *(f"tests/sim/{test}.test.mjs" for test in tests)],
            capture_output=True, encoding="utf-8", errors="replace")
    finally:
        if path:
            open(path, "wb").write(original)
    lines = done.stdout.splitlines()
    print(f"{name}: exit {done.returncode},",
          ", ".join(l[2:] for l in lines if l.startswith(("# pass", "# fail"))), flush=True)
    for line in lines:
        if line.startswith("not ok"):
            print("   ", line.encode("ascii", "replace").decode()[:150], flush=True)
