"""Break the product by hand, one change at a time, run test files on each break, restore."""
import json
import os
import subprocess
import sys
import time
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
root = Path(__file__).resolve().parents[2]
spec = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
sim = "src/browser/sim/"
only = sys.argv[2:]

for label, file, old, new, tests in spec["breaks"]:
    if only and label.split()[0] not in only:
        continue
    path = root / sim / file
    original = path.read_bytes()
    text = original.decode("utf-8")
    if "\r\n" in text:
        old, new = old.replace("\n", "\r\n"), new.replace("\n", "\r\n")
    if text.count(old) != 1:
        print(f"=== {label}: pattern found {text.count(old)} times, skipped", flush=True)
        continue
    try:
        path.write_bytes(text.replace(old, new).encode("utf-8"))
        build = subprocess.run(
            ["node", "scripts/build.mjs"], cwd=root, capture_output=True, text=True, encoding="utf-8"
        )
        if build.returncode:
            print(f"=== {label}: build failed\n{build.stdout}{build.stderr}", flush=True)
            continue
        start = time.time()
        run = subprocess.run(
            ["node", "--test", "--test-concurrency=2", "--test-reporter=tap", *([] if os.environ.get("SWEEP") else ["--test-skip-pattern=no value a document can hold"]), *tests],
            cwd=root,
            capture_output=True,
            text=True,
            encoding="utf-8",
        )
        failed = [line.strip() for line in run.stdout.splitlines() if line.strip().startswith("not ok")]
        print(f"=== {label}: exit {run.returncode}, {len(failed)} failing, {round(time.time() - start)} s", flush=True)
        for line in failed[:12]:
            print("   ", line[:220], flush=True)
    finally:
        path.write_bytes(original)
