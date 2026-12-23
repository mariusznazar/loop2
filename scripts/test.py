"""Run the complete gate, or exactly one Node or Python test file (D-77).

A run gives the Python tests one state file of `docker_gate`, so that a test that needs Docker
starts Docker Desktop when no daemon answers, and the directories that run at the same time
start it and await it once.
"""

import importlib.util
import os
from pathlib import Path
import subprocess
import sys
import unittest

import docker_gate

ROOT = Path(__file__).resolve().parents[1]
NODE_TESTS = [
    "tests/*.test.mjs",
    "tests/sim/*.test.mjs",
    "tests/view/*.test.mjs",
    "tests/balance/*.test.mjs",
]
BROWSER_TESTS = ROOT / "tests" / "browser"
# The installer leaves a browser that already stands as it is, and `--no-remove` leaves the
# browsers other programs of this computer keep in the same place. The tests open no window, so the
# browser with a window is not downloaded.
INSTALL_BROWSER = [
    "node_modules/playwright-core/cli.js",
    "install",
    "--only-shell",
    "--no-remove",
    "chromium",
]


def command(*arguments):
    return subprocess.run(arguments, cwd=ROOT, check=False).returncode


def build():
    return command("node", os.environ["npm_execpath"], "run", "build")


def install_browser():
    """Download the Chromium of the pinned playwright-core where it is missing."""
    code = command("node", *INSTALL_BROWSER)
    if code:
        print(
            "The browser of the browser tests could not be downloaded, so they did not run.",
            file=sys.stderr,
        )
    return code


def browser_tests():
    """Run the browser tests, one file at a time, so that one browser stands at a time."""
    files = sorted(BROWSER_TESTS.glob("*.test.mjs"))
    if not files:
        return 0
    return install_browser() or command(
        "node", "--test", "--test-concurrency=1", *(str(path) for path in files)
    )


def python_file(path):
    # Keep both repository imports and helpers beside the selected module available.
    sys.path[:0] = [str(path.parent), str(ROOT)]
    spec = importlib.util.spec_from_file_location(path.stem, path)
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    try:
        spec.loader.exec_module(module)
        suite = unittest.TestLoader().loadTestsFromModule(module)
        result = unittest.TextTestRunner().run(suite)
    except SystemExit:
        print("The selected Python file exited before producing a test result.", file=sys.stderr)
        return 1
    if result.testsRun <= len(result.skipped):
        print("No test executed in the selected file.", file=sys.stderr)
        return 1
    return 0 if result.wasSuccessful() else 1


def main(arguments):
    if not arguments:
        stages = [
            build,
            lambda: command("node", "--test", *NODE_TESTS),
            browser_tests,
            # The directories of tests run at the same time (D-406).
            lambda: command(sys.executable, "-B", ".the-way/gate/run_tests.py"),
            lambda: command(sys.executable, "-B", ".the-way/elements/common/foundation_check.py"),
            # Its exit code is 1 for an error and 0 for warnings alone (D-405).
            lambda: command(
                sys.executable, "-B", ".the-way/instruction-files/check_instructions.py"
            ),
        ]
        for stage in stages:
            code = stage()
            if code:
                return code
        return 0
    if len(arguments) != 1:
        print("Expected exactly one test file, or no argument for the full gate.", file=sys.stderr)
        return 2
    path = Path(arguments[0]).resolve()
    if not path.is_file():
        print("The selected test file does not exist.", file=sys.stderr)
        return 2
    if path.name.endswith(".test.mjs"):
        code = build()
        if not code and path.parent == BROWSER_TESTS:
            code = install_browser()
        return code or command("node", "scripts/test-node-file.mjs", str(path))
    if path.name.startswith("test_") and path.suffix == ".py":
        return python_file(path)
    print("Expected a *.test.mjs or test_*.py test file.", file=sys.stderr)
    return 2


if __name__ == "__main__":
    with docker_gate.shared_state():
        status = main(sys.argv[1:])
    sys.exit(status)
