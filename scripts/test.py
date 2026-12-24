"""Run the complete gate, one of its parts, or exactly one Node or Python test file (D-77).

The parts split the gate between machines, so that a pull request waits for the longest part and
not for the sum (D-950). A test file belongs to a part by where it stands, never by a list of
files, so a new one enters a part by itself.

A run gives the Python tests one state file of `docker_gate`, so that a test that needs Docker
starts Docker Desktop when no daemon answers, and the directories that run at the same time
start it and await it once.
"""

import fnmatch
import importlib.util
import os
from pathlib import Path, PurePosixPath
import subprocess
import sys
from typing import NamedTuple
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
PYTHON_RUNNER = ".the-way/gate/run_tests.py"
# The Node test files, in the order of their names, are dealt one by one to this many shares.
NODE_SHARES = 3


class Part(NamedTuple):
    """What one machine runs of the gate. The part with `rest` takes the browser tests, the two
    checks of the pinned process and every directory of Python tests no part names, so that what
    is added later is left out of no part."""

    node_shares: tuple = ()
    python_directories: tuple = ()
    rest: bool = False


# Weighed so that the parts end at about the same time. The directory of invariants takes about as
# long as all the Node tests, so it stands alone.
PARTS = {
    "1": Part(python_directories=("tests/invariants",)),
    "2": Part(node_shares=(2,), python_directories=("tests/quality",)),
    "3": Part(node_shares=(0, 1)),
    "4": Part(rest=True),
}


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


def foundation_check():
    return command(sys.executable, "-B", ".the-way/elements/common/foundation_check.py")


def instructions_check():
    """Its exit code is 1 for an error and 0 for warnings alone (D-405)."""
    return command(sys.executable, "-B", ".the-way/instruction-files/check_instructions.py")


def run_stages(stages):
    for stage in stages:
        code = stage()
        if code:
            return code
    return 0


def gate_stages(node, browser, python, checks):
    """The stages in the order of D-405. The whole gate and each part take theirs from here, so
    that a stage added later cannot enter the whole gate and be left out of the parts."""
    stages = [build] if node or browser else []
    if node:
        stages.append(lambda: command("node", "--test", *node))
    if browser:
        stages.append(browser_tests)
    stages += python
    if checks:
        stages += [foundation_check, instructions_check]
    return stages


def whole_gate():
    # Given no directory, the runner runs them all at the same time (D-406).
    python = [lambda: command(sys.executable, "-B", PYTHON_RUNNER)]
    return run_stages(gate_stages(NODE_TESTS, browser=True, python=python, checks=True))


def node_files(shares):
    """The Node test files of the given shares of all those the whole gate runs."""
    files = sorted(
        {path.relative_to(ROOT).as_posix() for pattern in NODE_TESTS for path in ROOT.glob(pattern)}
    )
    return [name for index, name in enumerate(files) if index % NODE_SHARES in shares]


def python_files(part):
    """The Python test files of the part by directory. The rule of what is one, a file git tracks
    and the disk holds, is that of the runner, which finds the directories of the whole gate."""
    listed = subprocess.run(["git", "ls-files", "-z"], cwd=ROOT, capture_output=True, check=True)
    named = {directory for other in PARTS.values() for directory in other.python_directories}
    found = {}
    for name in sorted(listed.stdout.decode("utf-8").split("\0")):
        path = PurePosixPath(name)
        directory = str(path.parent)
        mine = directory in part.python_directories or (part.rest and directory not in named)
        if mine and fnmatch.fnmatchcase(path.name, "test_*.py") and (ROOT / name).is_file():
            found.setdefault(directory, []).append(name)
    return found


def python_directory(directory):
    """Run the tests of one directory. The runner given a directory leaves its exit code as the
    only answer, and a test that ends the process with 0 would pass unseen, so the report has to
    end with OK, as the runner itself asks of each directory of a whole run."""
    done = subprocess.run(
        [sys.executable, "-B", PYTHON_RUNNER, directory],
        cwd=ROOT,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        check=False,
    )
    sys.stdout.buffer.write(f"== {directory}\n".encode() + done.stdout)
    sys.stdout.flush()
    if done.returncode:
        return done.returncode
    if not done.stdout.rstrip().rpartition(b"\n")[2].startswith(b"OK"):
        print(f"The tests of {directory} ended with no result.", file=sys.stderr)
        return 1
    return 0


def run_part(part):
    """Run the stages of the gate the part holds, in their order, after naming its test files."""
    node = node_files(part.node_shares)
    browser = sorted(BROWSER_TESTS.glob("*.test.mjs")) if part.rest else []
    python = python_files(part)
    files = node + [path.relative_to(ROOT).as_posix() for path in browser]
    files += [name for names in python.values() for name in names]
    if not files:
        print("The selected part holds no test file.", file=sys.stderr)
        return 1
    print(*(f"test file: {name}" for name in files), sep="\n", flush=True)
    directories = [lambda directory=directory: python_directory(directory) for directory in python]
    return run_stages(gate_stages(node, browser, directories, checks=part.rest))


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
        return whole_gate()
    if len(arguments) == 2 and arguments[0] == "--part":
        if arguments[1] in PARTS:
            return run_part(PARTS[arguments[1]])
        print(f"Expected a part of the gate: {', '.join(PARTS)}.", file=sys.stderr)
        return 2
    if len(arguments) != 1:
        print(
            "Expected exactly one test file, --part and one part, or no argument for the full gate.",
            file=sys.stderr,
        )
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
