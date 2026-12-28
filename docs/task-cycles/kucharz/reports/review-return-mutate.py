"""Break the built game in the working copy one way at a time and list the tests that fail."""
import re
import subprocess
import sys

COPY = ".runs/review-return/wt"
SIM = COPY + "/dist/browser/sim/"
D541 = [
    "tests/sim/archetype-meeting.test.mjs",
    "tests/sim/archetypes.test.mjs",
    "tests/sim/craftsman-run.test.mjs",
    "tests/view/archetype-band.test.mjs",
]
BURN = ["tests/sim/lantern-burning.test.mjs"]
FIGHT = """                minute,
                character: lamps.character,
                streak: run.streak + 1,"""
START = "archetypes: Object.keys(ARCHETYPES).filter((id) => ARCHETYPES[id].revealedBy === undefined),"
CASES = [
    ("control", None, None, None, D541 + BURN + ["tests/sim/lantern-fire.test.mjs", "tests/sim/lantern.test.mjs", "tests/view/camp-lines.test.mjs", "tests/view/lantern-scene.test.mjs"]),
    ("new game knows no archetype", "understanding.js", START, "archetypes: [],", D541),
    ("new game knows the cook too", "understanding.js", START, 'archetypes: ["elementalMage", "cook"],', D541),
    ("lantern stands still in a fight", "run.js", FIGHT, FIGHT.replace("lamps.character", "run.character"), BURN),
    ("lantern stands still at death", "run.js", "    if (lived.death) {\n        const cause = lived.death;\n        return {\n            run: {\n                ...run,\n                minute,\n                character,",
     "    if (lived.death) {\n        const cause = lived.death;\n        return {\n            run: {\n                ...run,\n                minute,\n                character: wornMinute(run.character),", BURN),
    ("lantern burns after the action lands", "run.js",
     "run: { ...run, minute, ...landed.left, streak },",
     "run: { ...run, minute, ...landed.left, character: burnedLanterns(landed.left.character).character, streak },", BURN),
]

for name, module, old, new, files in CASES:
    original = None
    if module:
        with open(SIM + module, encoding="utf-8", newline="") as handle:
            original = handle.read()
        text = original.replace("\r\n", "\n")
        if text.count(old) != 1:
            sys.exit(f"{name}: pattern found {text.count(old)} times")
        with open(SIM + module, "w", encoding="utf-8", newline="") as handle:
            handle.write(text.replace(old, new))
    try:
        done = subprocess.run(
            ["node", "--max-old-space-size=2048", "--test", "--test-concurrency=2", "--test-reporter=tap", *files],
            cwd=COPY, capture_output=True, encoding="utf-8",
        )
    finally:
        if original is not None:
            with open(SIM + module, "w", encoding="utf-8", newline="") as handle:
                handle.write(original)
    failed = re.findall(r"(?m)^\s*not ok \d+ - (.*)$", done.stdout)
    passed = len(re.findall(r"(?m)^\s*ok \d+ - ", done.stdout))
    print(f"== {name}: exit {done.returncode}, ok {passed}, not ok {len(failed)}")
    for title in failed:
        print("   ", title[:150].encode("ascii", "replace").decode())
