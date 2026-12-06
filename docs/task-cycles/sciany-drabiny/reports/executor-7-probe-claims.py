"""Own-work probe of the return step: breaks one thing in the built game, runs test files and lists the cases
that fail, so that each part a Verification clause calls held is seen to turn a case red, and the part it calls
unheld (a gathering with the item of the back worn) turns none red. Run from the repository's root after
`npm run build`: python .runs/task-cycles/sciany-drabiny/reports/executor-7-probe-claims.py  (the build is restored file by file)."""

import re
import subprocess

MUTATIONS = [
    (
        "the height ignores the item worn on the back",
        "dist/browser/sim/character.js",
        "return character.traits.carryingCapacity + raise;",
        "return character.traits.carryingCapacity;",
        ["traits", "loot", "trip", "judging", "saved-game"],
    ),
    (
        "a gathering stops at the carrying capacity, the item worn or not",
        "dist/browser/sim/gathering.js",
        "backpackCap(character)",
        "character.traits.carryingCapacity",
        ["gather", "discovery", "trip", "loot", "traits", "judging", "drop"],
    ),
]


def run(name):
    done = subprocess.run(
        ["node", "scripts/test-node-file.mjs", f"tests/sim/{name}.test.mjs"],
        capture_output=True,
        encoding="utf-8",
        check=False,
    )
    lines = done.stdout.split("\n")
    failed = sorted({re.sub(r" \([0-9.]+ms\)$", "", line) for line in lines if line.startswith("✖ ")} - {"✖ failing tests:"})
    return done.returncode, failed


with open(".runs/task-cycles/sciany-drabiny/reports/executor-7-probe-claims.log", "w", encoding="utf-8", newline="") as log:
    for label, path, old, new, files in MUTATIONS:
        before = {name: run(name) for name in files}
        with open(path, encoding="utf-8", newline="") as source:
            text = source.read()
        count = text.count(old)
        assert count >= 1, label
        try:
            with open(path, "w", encoding="utf-8", newline="") as target:
                target.write(text.replace(old, new))
            log.write(f"\n## {label} ({path}, {count} places)\n")
            for name in files:
                code, failed = run(name)
                added = [line for line in failed if line not in before[name][1]]
                log.write(f"{name}: exit {before[name][0]} before, {code} broken, {len(added)} cases turned red\n")
                for line in added:
                    log.write(f"  {line}\n")
        finally:
            with open(path, "w", encoding="utf-8", newline="") as target:
                target.write(text)
print("done")
