"""Mutates the text of tests.yml in memory and says which test of test_ci_workflow.py fails."""
import io, sys, unittest
from pathlib import Path
sys.path.insert(0, "tests/quality")
import test_ci_workflow as t
real = t.WORKFLOW.read_text(encoding="utf-8")
class Fake:
    text = real
    def read_text(self, encoding=None): return self.text
t.WORKFLOW = Fake()
N = "    name: ${{ github.event_name == 'pull_request' && 'tests' || 'tests-manual' }}\n"
D = "  workflow_dispatch:\n"
CASES = {
 "unchanged": (None, None),
 "job named tests always": (N, "    name: tests\n"),
 "names swapped": (N, N.replace("==", "!=")),
 "name line dropped": (N, ""),
 "dispatch dropped": (D, ""),
 "dispatch with a field": (D, D + "    inputs:\n      flags:\n        type: string\n"),
 "dispatch with flow inputs": (D, "  workflow_dispatch: {inputs: {a: {type: string}}}\n"),
 "push added": (D, D + "  push:\n"),
 "pull_request_target added": (D, D + "  pull_request_target:\n"),
 "branch changed": ("branches: [main]", "branches: [main, dev]"),
 "checkout ref": ("          fetch-depth: 0\n", "          fetch-depth: 0\n          ref: main\n"),
 "part skipped by hand": ("  part:\n", "  part:\n    if: github.event_name == 'pull_request'\n"),
 "write token": ("contents: read", "contents: write"),
 "merge main step": ("      - run: npm ci\n", "      - run: git merge origin/main\n      - run: npm ci\n"),
}
for name, (old, new) in CASES.items():
    if old is not None: assert real.count(old) >= 1, name
    Fake.text = real if old is None else real.replace(old, new, 1)
    r = unittest.TextTestRunner(stream=io.StringIO()).run(unittest.defaultTestLoader.loadTestsFromTestCase(t.TestsWorkflow))
    print(name, "->", r.testsRun, "run,", [x[0]._testMethodName[:70] for x in r.failures + r.errors])
