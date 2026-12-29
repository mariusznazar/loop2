"""Estimate node wall time per part from per-file test seconds of the CI logs of one run."""
import importlib.util
import pathlib
import subprocess
import sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))
import importlib
per_file = importlib.import_module("executor-16-per_file")

per_file.root = pathlib.Path(".")
seconds = {}
for log in (".runs/orch/ci/part2.log", ".runs/orch/ci/part3.log"):
    _, total, *_ = per_file.attribute(log)
    seconds.update(total)
sys.path.insert(0, "scripts")
spec = importlib.util.spec_from_file_location("gate", "scripts/test.py")
gate = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gate)
files = gate.node_files(range(gate.NODE_SHARES))
print("files", len(files), "without a time", [f for f in files if f not in seconds])
carried = sum(v for f, v in seconds.items() if f.startswith("tests/sim/carried-"))
print("carried sum", round(carried), "of", round(sum(seconds.values())))
for f, v in sorted(seconds.items()):
    if f.startswith("tests/sim/carried-"):
        print(f"  {v:7.1f} {f}")
OVERHEAD = 0.47


def work(names):
    return sum(seconds.get(n, 0) + OVERHEAD for n in names)


def wall(names, workers=3):
    """Node deals the files in order to the first worker free."""
    free = [0.0] * workers
    for name in names:
        free[free.index(min(free))] += seconds.get(name, 0) + OVERHEAD
    return max(free)


for n in (2, 3, 4, 5, 6, 7, 8):
    for s in range(n):
        names = [f for i, f in enumerate(files) if i % n == s]
        print(f"deal {n} share {s}: files {len(names)} work {work(names):6.0f} wall {wall(names):5.0f}")
