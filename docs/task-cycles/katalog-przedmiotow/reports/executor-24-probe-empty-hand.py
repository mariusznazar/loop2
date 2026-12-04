"""Probe of slice 24: breaks, then restores, the lines of wear of a character with an empty main hand.

Run from the root of the worktree:
    python -B .runs/task-cycles/katalog-przedmiotow/reports/executor-24-probe-empty-hand.py break
    npm test -- tests/view/wearable-words.test.mjs
    npm test -- tests/view/character-gear.test.mjs
    python -B .runs/task-cycles/katalog-przedmiotow/reports/executor-24-probe-empty-hand.py restore
"""

import sys

PATH = "src/browser/view/character-gear.tsx"
PLAIN = "  const wearLines = slotsOf(WEAR_LINE_PLACES).flatMap((slot) => {\n"
BROKEN = (
    "  const wearLines = slotsOf(character.gear.mainHand === null ? [] : "
    "WEAR_LINE_PLACES).flatMap((slot) => {\n"
)

old, new = (PLAIN, BROKEN) if sys.argv[1] == "break" else (BROKEN, PLAIN)
with open(PATH, "rb") as source:
    data = source.read().decode("utf-8")
assert data.count(old) == 1
with open(PATH, "wb") as source:
    source.write(data.replace(old, new).encode("utf-8"))
