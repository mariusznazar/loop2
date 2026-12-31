"""Breaks one line of the built game at a time in a copy and runs the test file that is to see it.

Usage: python review-fix-mutants.py <copy of dist and tests>
"""
import re
import subprocess
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
copy = Path(sys.argv[1]).resolve()
P, J = "journey-paths", "journey"
CASES = [
    ("none", P, "", "", 0, "journey-paths"),
    ("none", J, "", "", 0, "journey-run"),
    ("none", J, "", "", 0, "journey-beside"),
    ("37:7", P, "if (sameHex(goal, CAMP))", "if (false)", 0, "journey-paths"),
    ("41:5 false", P, "from.q + from.r === goal.q + goal.r", "false", 0, "journey-paths"),
    ("41:5 minus", P, "from.q + from.r === goal", "from.q - from.r === goal", 0, "journey-paths"),
    ("41:25", P, "goal.q + goal.r", "goal.q - goal.r", 0, "journey-paths"),
    ("44:5", P, "hexDistance(from, CAMP) + hexDistance(CAMP, goal) ===\n            hexDistance(from, goal)", "true", 0, "journey-paths"),
    ("105:24", J, "{ ...state.stoppedLoops }", "{}", 0, "journey-beside"),
    ("194:7", J, "if (mapRunEnded(journey))\n", "if (false)\n", 0, "journey-run"),
    ("213:17", J, "id === journey.character.id", "true", 0, "journey-run"),
    ("226:13", J, '[{ kind: "journeyEnded" }, ...setOff.events]', "[]", 0, "journey-run"),
    ("377:7", J, "character.id, character, false)", "character.id, character, true)", 0, "journey-run"),
    ("396:17", J, "id === journey.character.id", "true", 1, "journey-run"),
]
for name, module, old, new, nth, test in CASES:
    path = copy / "dist/browser/sim" / f"{module}.js"
    whole = path.read_bytes()
    text = whole.decode("utf-8").replace("\r\n", "\n")
    if old:
        places = [m.start() for m in re.finditer(re.escape(old), text)]
        at = places[nth]
        path.write_bytes((text[:at] + new + text[at + len(old):]).encode("utf-8"))
    try:
        run = subprocess.run(
            ["node", "--test", "--test-reporter=tap", f"tests/sim/{test}.test.mjs"],
            cwd=copy, capture_output=True, text=True, encoding="utf-8", timeout=120,
        )
    finally:
        path.write_bytes(whole)
    failed = re.findall(r"^\s*not ok \d+ - (.*)$", run.stdout, re.M)
    print(name, test, "exit", run.returncode, "|", "; ".join(f[:70] for f in failed))
