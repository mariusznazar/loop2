"""Breaks one thing in the built game of the working copy at a time, runs a test, restores the file."""

import subprocess
from pathlib import Path

ROOT = Path(".runs/review-fix/head")
DIST = ROOT / "dist/browser"

BREAKS = [
    ("none", "sim/run.js", "", "", "tests/sim/camp-lantern.test.mjs"),
    ("camp-any-action", "sim/camp-landing.js", 'const carrier = action.kind === "lanternCampfire"',
     "const carrier = true", "tests/sim/camp-lantern.test.mjs"),
    ("making-minutes", "sim/data/items.js", None, None, "tests/sim/lantern.test.mjs"),
    ("event-item", "sim/burning-pieces.js", "wentOut.push(piece.kind)", 'wentOut.push("flint")',
     "tests/sim/lantern-burning.test.mjs"),
    ("gender", "view/chronicle-entries.js", 'feminine: "zgas\u0142a"', 'feminine: "zgas\u0142"',
     "tests/view/lantern-words.test.mjs"),
    ("camp-wears-other", "sim/burning-pieces.js", "kind === needsInBackpack", 'kind === "flint"',
     "tests/sim/camp-lantern.test.mjs"),
    ("legs-depth", "sim/data/worn-things.js", "depths: [1, 2]", "depths: [1]", "tests/mage-sprites.test.mjs"),
]

for name, path, old, new, test in BREAKS:
    file = DIST / path
    saved = file.read_bytes()
    text = saved.decode("utf-8")
    if old is None:
        at = text.index("minutes: 10", text.index("    lantern: {"))
        broken = text[:at] + "minutes: 11" + text[at + 11:]
    else:
        assert old in text, name
        broken = text.replace(old, new, 1)
    try:
        file.write_bytes(broken.encode("utf-8"))
        done = subprocess.run(["node", "--max-old-space-size=2048", "--test", "--test-reporter=tap", test],
                              cwd=ROOT, capture_output=True, timeout=600)
    finally:
        file.write_bytes(saved)
    out = done.stdout.decode("utf-8", "replace").splitlines()
    print(name, "exit", done.returncode, flush=True)
    for line in out:
        if line.startswith("not ok"):
            print("   ", line.encode("ascii", "replace").decode())
