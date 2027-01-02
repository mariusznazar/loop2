"""Run the complete gate, one of its parts, or exactly one Node or Python test file (D-77).

The parts split the gate between machines, so that a pull request waits for the longest part and
not for the sum (D-950). A test file belongs to a part by where it stands, never by a list of
files, so a new one enters a part by itself.

The tests of the invariants, the longest directory, run in several processes at once (D-951): 4, or
as many as the environment variable LOOP2_INVARIANT_PROCESSES says, 1 for one test after another.
`npm test -- --part 1` runs them after that part's share of the Node tests.

A run gives the Python tests one state file of `docker_gate`, so that a test that needs Docker
starts Docker Desktop when no daemon answers, and the directories that run at the same time
start it and await it once.
"""

from collections import Counter
import concurrent.futures
from concurrent.futures.process import BrokenProcessPool
from contextlib import redirect_stderr, redirect_stdout
import fnmatch
import importlib.util
import io
import multiprocessing
import os
from pathlib import Path, PurePosixPath
import subprocess
import sys
import time
from typing import NamedTuple
import unittest
import zlib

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
INVARIANTS = "tests/invariants"
# Small, because several sessions often work on one computer at the same time, and each process may
# build a copy of the game for its tests, which takes memory.
INVARIANT_PROCESSES = 4
PROCESSES_VARIABLE = "LOOP2_INVARIANT_PROCESSES"
# A test that needs a Docker daemon asks for it by this call (D-390).
DOCKER_CALL = "require_daemon"
# The file of the invariants that takes longest by far, over two thirds of the whole wait of 4
# processes: it starts first, or the run would wait for it alone at the end.
LONGEST_INVARIANTS = "tests/invariants/test_local_start_access.py"
# How a test ends other than by passing, in the words and the order of the last line of `unittest`,
# each with the name of its list in a result.
ENDS = {
    "failures": "failures",
    "errors": "errors",
    "skipped": "skipped",
    "expected failures": "expectedFailures",
    "unexpected successes": "unexpectedSuccesses",
}
# Each Node test file falls to one of this many shares by the checksum of its name alone, so a new
# file moves no other one to another machine, which could bring the longest ones together again.
NODE_SHARES = 40


class Part(NamedTuple):
    """What one machine runs of the gate. The part with `rest` takes the browser tests, the two
    checks of the pinned process and every directory of Python tests no part names, so that what
    is added later is left out of no part."""

    node_shares: tuple = ()
    python_directories: tuple = ()
    rest: bool = False


# Weighed by the times of runs on GitHub, so that the parts end at about the same time: a part with
# less of the Python tests takes shares with more of the work of the Node tests. What is evened out is
# the sum of the work of a part, not the number of the longest files in it. One machine of GitHub may
# take near twice the time of another for the same Node tests, so compare the slowest runs of each
# part. Weigh anew when one part takes clearly longer than the others.
PARTS = {
    "1": Part(node_shares=(2, 19, 21, 23, 27, 28, 33), python_directories=(INVARIANTS,)),
    "2": Part(
        node_shares=(3, 4, 6, 7, 8, 9, 10, 14, 16, 17, 22, 26, 30, 34),
        python_directories=("tests/quality",),
    ),
    "3": Part(node_shares=(5, 13, 15, 20, 24, 25, 29, 31, 32, 37, 38)),
    "4": Part(node_shares=(0, 1, 11, 12, 18, 35, 36, 39), rest=True),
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
    return run_stages(gate_stages(NODE_TESTS, browser=True, python=[python_tests], checks=True))


def node_files(shares):
    """The Node test files of the given shares of all those the whole gate runs."""

    def share(name):
        return zlib.crc32(name.encode()) % NODE_SHARES

    files = sorted(
        {path.relative_to(ROOT).as_posix() for pattern in NODE_TESTS for path in ROOT.glob(pattern)}
    )
    return [name for name in files if share(name) in shares]


def python_files():
    """The Python test files of the gate by directory: those git tracks and the disk holds, the
    rule by which the runner finds its directories too."""
    listed = subprocess.run(["git", "ls-files", "-z"], cwd=ROOT, capture_output=True, check=True)
    found = {}
    for name in sorted(listed.stdout.decode("utf-8").split("\0")):
        path = PurePosixPath(name)
        if fnmatch.fnmatchcase(path.name, "test_*.py") and (ROOT / name).is_file():
            found.setdefault(str(path.parent), []).append(name)
    return found


def part_python_files(part):
    """The Python test files of the part by directory."""
    named = {directory for other in PARTS.values() for directory in other.python_directories}
    return {
        directory: names
        for directory, names in python_files().items()
        if directory in part.python_directories or (part.rest and directory not in named)
    }


def python_tests():
    """Run every directory of Python tests, all at the same time (D-406), each to its end."""
    directories = python_files()
    if not directories:
        print("No directory holds a test_*.py file git tracks.", file=sys.stderr)
        return 1
    with concurrent.futures.ThreadPoolExecutor(len(directories)) as pool:
        codes = list(pool.map(python_directory, directories, directories.values()))
    failed = [directory for directory, code in zip(directories, codes, strict=True) if code]
    if failed:
        print(f"Directories of Python tests that failed: {', '.join(failed)}.", file=sys.stderr)
    return 1 if failed else 0


def invariant_processes():
    """How many processes the tests of the invariants run in, or None where the setting is no
    whole number of at least 1."""
    text = os.environ.get(PROCESSES_VARIABLE, "")
    if not text:
        return INVARIANT_PROCESSES
    return int(text) if text.isascii() and text.isdigit() and int(text) else None


def run_test_files(names):
    """Run Python test files one after another in this process, a process of the pool. Gives the
    report, whether all passed, the number of tests run and, by the names `unittest` gives them, how
    many of them ended other than by passing."""
    if str(ROOT) not in sys.path:
        sys.path.insert(0, str(ROOT))
    report, passed, ran, ends = "", True, 0, Counter()
    for name in names:
        path = ROOT / name
        started = time.monotonic()
        output = io.TextIOWrapper(
            io.BytesIO(), encoding="utf-8", errors="backslashreplace", write_through=True
        )
        with redirect_stdout(output), redirect_stderr(output):
            try:
                suite = unittest.TestLoader().discover(str(path.parent), pattern=path.name)
                result = unittest.TextTestRunner(stream=output).run(suite)
            except SystemExit:
                result = None
        count = result.testsRun if result else 0
        report += f"{name}: {count} tests, {time.monotonic() - started:.1f} s\n"
        if result is None:
            report += "It exited before producing a test result.\n"
        for test, reason in result.skipped if result else ():
            report += f"skipped: {test.id()}: {reason}\n"
        if result:
            ends += Counter({end: len(getattr(result, kept)) for end, kept in ENDS.items()})
        if result is None or not result.wasSuccessful():
            report += output.buffer.getvalue().decode("utf-8")
            passed = False
        ran += count
    return report, passed, ran, ends


def split_directory(directory, names):
    """Run the test files of one directory in several processes, each taking the next file as it
    ends one, so that no list of times is kept. The files whose tests need Docker go to one process
    together, first, so that they never run beside each other, and the longest file goes next."""
    docker = [n for n in names if DOCKER_CALL in (ROOT / n).read_text(encoding="utf-8")]
    others = sorted(set(names) - set(docker), key=lambda n: (n != LONGEST_INVARIANTS, n))
    groups = ([docker] if docker else []) + [[name] for name in others]
    processes = min(invariant_processes(), len(groups))
    started = time.monotonic()
    report, passed = f"== {directory}, processes: {processes}\n", True
    ran, ends = 0, Counter()
    # A new process and not a copy of this one, on every system: this one has threads.
    context = multiprocessing.get_context("spawn")
    with concurrent.futures.ProcessPoolExecutor(processes, mp_context=context) as pool:
        pending = {pool.submit(run_test_files, group): group for group in groups}
        for done in concurrent.futures.as_completed(pending):
            try:
                text, good, count, other = done.result()
            except BrokenProcessPool:
                text = f"No result, since a process died: {', '.join(pending[done])}\n"
                good, count, other = False, 0, Counter()
            report, passed = report + text, passed and good
            ran, ends = ran + count, ends + other
    passed = passed and ran > 0
    # The closing lines of `unittest`, by which the tests of every directory are counted.
    report += f"\nRan {ran} tests in {time.monotonic() - started:.3f}s\n\n"
    counts = ", ".join(f"{name}={ends[name]}" for name in ENDS if ends[name])
    report += ("OK" if passed else "FAILED") + (f" ({counts})" if counts else "") + "\n"
    sys.stdout.buffer.write(report.encode())
    sys.stdout.flush()
    return 0 if passed else 1


def python_directory(directory, names):
    """Run the tests of one directory, of which `names` are the files. The runner given a directory
    leaves its exit code as the only answer, and a test that ends the process with 0 would pass
    unseen, so the report has to end with OK."""
    if directory == INVARIANTS:
        return split_directory(directory, names)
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
    python = part_python_files(part)
    files = node + [path.relative_to(ROOT).as_posix() for path in browser]
    files += [name for names in python.values() for name in names]
    if not files:
        print("The selected part holds no test file.", file=sys.stderr)
        return 1
    print(*(f"test file: {name}" for name in files), sep="\n", flush=True)
    directories = [lambda item=item: python_directory(*item) for item in python.items()]
    if node:
        # Left to itself, Node leaves one processor idle, a fourth of a machine of GitHub.
        node = [f"--test-concurrency={os.cpu_count()}", *node]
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
    if invariant_processes() is None:
        print(f"Expected a whole number of at least 1 in {PROCESSES_VARIABLE}.", file=sys.stderr)
        return 2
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
