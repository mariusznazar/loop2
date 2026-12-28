"""Breaks one thing in the built game at a time, runs the test that should catch it, restores."""

import subprocess
from pathlib import Path

ROOT = Path("the task worktree")
DIST = ROOT / "dist/browser"


def run(name, path, old, new, test, pattern=None):
    file = DIST / path
    saved = file.read_bytes()
    text = saved.decode("utf-8")
    assert old in text, (name, "break point not found")
    args = ["node", "--max-old-space-size=2048", "--test"]
    if pattern:
        args.append("--test-name-pattern=" + pattern)
    try:
        file.write_bytes(text.replace(old, new, 1).encode("utf-8"))
        done = subprocess.run([*args, test], cwd=ROOT, capture_output=True, timeout=600)
    finally:
        file.write_bytes(saved)
    out = done.stdout.decode("utf-8", "replace")
    counts = [line for line in out.splitlines() if line.startswith(("# pass", "# fail", "ℹ pass", "ℹ fail"))]
    print(name.ljust(20), "exit", done.returncode, " ".join(c[2:] for c in counts))


run(
    "cook-placement",
    "sim/data/worn-things.js",
    "depths: [1, 2]",
    "depths: [1]",
    "tests/mage-sprites.test.mjs",
    "layer of the cook leaves",
)
