"""The reviewer's breaks, one at a time, each against the test file meant to catch it."""
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
PROBE = HERE.parents[1] / ".runs/task-cycles/obraz-obozu/reports/review-return-probe.py"
space = {"__file__": str(PROBE)}
exec(PROBE.read_text(encoding="utf-8").split("only = sys.argv")[0], space)
cases = space["CASES"]
cases["O band of the tutorial with a click alone"] = (
    "src/browser/view/camp.tsx", '      aria-hidden="true"\n',
    '      aria-hidden="true"\n      onClick={() => window.location.assign("#/siedziba")}\n')
TESTS = {"K": "camp-view", "L": "camp-view", "A": "camp-view", "N": "camp-view",
         "F": "camp-canvas", "W": "waiting-character", "C": "tutorial-picture",
         "O": "tutorial-picture"}
ROOT = HERE / "mut"


def run(*command):
    return subprocess.run(command, cwd=ROOT, capture_output=True, encoding="utf-8",
                          errors="replace")


for name, (path, old, new) in cases.items():
    if name[0] not in TESTS:
        continue
    file = ROOT / path
    text = file.read_bytes()
    nl = b"\r\n" if b"\r\n" in text else b"\n"
    a, b = (s.encode("utf-8").replace(b"\n", nl) for s in (old, new))
    assert text.count(a) == 1, (name, text.count(a))
    file.write_bytes(text.replace(a, b))
    try:
        build = run("node", "scripts/build.mjs")
        out = run("node", "--test", f"tests/view/{TESTS[name[0]]}.test.mjs")
    finally:
        file.write_bytes(text)
    lines = sorted({line.strip() for line in out.stdout.splitlines()
                    if line.lstrip().startswith("✖") or line.startswith(("ℹ pass", "ℹ fail"))})
    print("==", name, "| build", build.returncode, "| test", out.returncode)
    print("\n".join(lines), flush=True)
