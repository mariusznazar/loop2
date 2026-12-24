"""The tests of `tests/invariants` run in several processes at once, 4 unless a setting of the
environment gives another number, and those that need Docker in one (D-951)."""

import os
import re
import unittest

from gate_fixture import PASSES, ROOT, GateFixture

SETTING = "LOOP2_INVARIANT_PROCESSES"
# The file of the product's invariants that takes longest by far.
LONGEST = "local_start_access"

# A test that passes only once the tests of the other files, `others` of them, have begun as well.
MEETS = """\
import time
import unittest
from pathlib import Path


class Case(unittest.TestCase):
    def test_the_others_run_at_the_same_time(self):
        Path(__file__ + ".here").touch()
        deadline = time.monotonic() + 40
        while len(list(Path(__file__).parent.glob("*.here"))) < {others} + 1:
            self.assertLess(time.monotonic(), deadline, "the others did not begin")
            time.sleep(0.05)
"""

# A test that writes how many tests of its directory, itself among them, run at its time. Each writes
# a file of its own, since two processes that append to one file at a time may lose a line on Windows.
COUNTS = """\
import time
import unittest
from pathlib import Path


class Case(unittest.TestCase):
    def test_counts(self):
        here = Path(__file__ + ".open")
        here.touch()
        time.sleep(1)
        Path(__file__ + ".count").write_text(str(len(list(here.parent.glob("*.open")))))
        here.unlink()
"""

# A test that asks for Docker as those of the product do and fails where another such test runs.
DOCKER = """\
import time
import unittest
from pathlib import Path


def require_daemon():
    Path("docker-in-use").mkdir()


class Case(unittest.TestCase):
    def test_alone(self):
        require_daemon()
        time.sleep(1)
        Path("docker-in-use").rmdir()
"""


class InvariantProcesses(unittest.TestCase):
    def setUp(self):
        self.gate = GateFixture(self)

    def run_with(self, files, processes=None, arguments=("--part", "1")):
        """The run of the part that holds the invariants, or of `arguments`, with these test files
        of the invariants by name and the setting at `processes`, or not set."""
        for name, content in files.items():
            self.gate.write(f"tests/invariants/test_{name}.py", content)
        self.gate.track_files()
        environment = {name: value for name, value in os.environ.items() if name != SETTING}
        if processes is not None:
            environment[SETTING] = processes
        return self.gate.run(*arguments, environment=environment, timeout=120)

    def assert_passed(self, result):
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)

    def assert_failed(self, result):
        self.assertEqual(result.returncode, 1, result.stdout + result.stderr)

    def open_at_once(self):
        counts = (self.gate.root / "tests/invariants").glob("*.count")
        return [int(count.read_text()) for count in counts]

    def test_the_whole_gate_and_the_part_run_the_files_at_the_same_time_with_no_setting(self):
        # decision: D-951 "`npm test` runs the test files of `tests/invariants` in several processes at the same time, 4 by default"
        # Breaking it: run the files in fewer than 4 processes unless the setting is given, or split
        # them in the part and not in the whole gate.
        self.gate.node_test("tests/passing.test.mjs")
        files = {f"meets{n}": MEETS.format(others=3) for n in range(4)}
        for arguments in ((), ("--part", "1")):
            with self.subTest(arguments=arguments):
                self.assert_passed(self.run_with(files, arguments=arguments))
                for mark in (self.gate.root / "tests/invariants").glob("*.here"):
                    mark.unlink()

    def test_no_more_than_four_files_run_at_once_with_no_setting(self):
        # decision: D-951 "`npm test` runs the test files of `tests/invariants` in several processes at the same time, 4 by default"
        # Breaking it: take the number of processors for the default.
        self.assert_passed(self.run_with({f"file{n}": COUNTS for n in range(7)}))
        self.assertEqual(len(self.open_at_once()), 7)
        self.assertLessEqual(max(self.open_at_once()), 4)

    def test_the_setting_gives_the_number_of_processes_and_1_runs_one_file_after_another(self):
        # decision: D-951 "The environment variable `LOOP2_INVARIANT_PROCESSES` gives another number, and 1 runs one test after another"
        # Breaking it: read no setting, or let it only lower the default.
        self.assert_passed(self.run_with({f"file{n}": COUNTS for n in range(3)}, processes="1"))
        self.assertEqual(self.open_at_once(), [1, 1, 1])
        for number in range(3):
            (self.gate.root / f"tests/invariants/test_file{number}.py").unlink()
        self.assert_passed(
            self.run_with({f"meets{n}": MEETS.format(others=4) for n in range(5)}, processes="5")
        )

    def test_a_setting_that_is_no_number_of_processes_stops_the_run_before_any_test(self):
        # Breaking it: fall back to the default in silence, so that a slip of the pen goes unseen.
        for value in ("0", "-1", "two", "1.5"):
            with self.subTest(value=value):
                result = self.run_with({"counts": COUNTS}, processes=value)
                self.assertEqual(result.returncode, 2, result.stdout + result.stderr)
                self.assertIn(SETTING, result.stderr)
        self.assertEqual(self.open_at_once(), [])

    def test_the_files_that_need_docker_never_run_beside_each_other(self):
        # decision: D-951 "The test files that need a Docker daemon run in one of the processes, one after another."
        # Breaking it: hand these files out one by one as the others.
        files = {name: DOCKER for name in ("a", "b", "c")} | {"d": PASSES}
        self.assert_passed(self.run_with(files))

    def test_the_longest_file_starts_first_beside_the_files_that_need_docker(self):
        # Breaking it: hand the files out in the order of their names, so that the run ends with one
        # process busy on the longest file and the others idle.
        # In one process the report gives the files in the order they were started.
        files = {"a": PASSES, LONGEST: PASSES, "b": PASSES, "needs_docker": DOCKER}
        result = self.run_with(files, processes="1")
        self.assert_passed(result)
        started = re.findall(r"(?m)^tests/invariants/test_(\w+)\.py: ", result.stdout)
        self.assertEqual(started, ["needs_docker", LONGEST, "a", "b"])
        # A new name of the file would leave the rule without its file.
        self.assertTrue((ROOT / f"tests/invariants/test_{LONGEST}.py").is_file())

    def test_the_last_line_counts_the_ends_other_than_passing_as_unittest_does(self):
        # Breaking it: close with a bare OK, so that a test expected to fail counts as one that passed.
        expected = PASSES.replace("    def", "    @unittest.expectedFailure\n    def")
        files = {
            "expected": expected.replace("pass\n", 'self.fail("known")\n'),
            "expected_too": expected.replace("pass\n", 'self.fail("known")\n'),
            "skips": PASSES.replace("pass\n", 'self.skipTest("no daemon")\n'),
        }
        result = self.run_with(files)
        self.assert_passed(result)
        self.assertIn("\nOK (skipped=1, expected failures=2)\n", result.stdout)
        files = {
            "expected": PASSES.replace("pass\n", 'self.fail("the reason")\n'),
            "expected_too": expected,
            "errs": PASSES.replace("pass\n", 'raise ValueError("odd")\n'),
        }
        result = self.run_with(files)
        self.assert_failed(result)
        self.assertIn(
            "\nFAILED (failures=1, errors=1, skipped=1, unexpected successes=1)\n", result.stdout
        )

    def test_a_file_that_fails_fails_the_run_and_shows_its_report_beside_the_count_of_all_tests(
        self,
    ):
        # Breaking it: take the answer of the last file for the whole, or lose what a test said.
        files = {
            "passes": PASSES,
            "fails": PASSES.replace("pass\n", 'self.fail("the reason")\n'),
            "skips": PASSES.replace("pass\n", 'self.skipTest("what stays unchecked")\n'),
        }
        result = self.run_with(files)
        self.assert_failed(result)
        self.assertIn("the reason", result.stdout)
        self.assertRegex(result.stdout, r"skipped: \S*test_passes: what stays unchecked")
        # One line of the count, that of the directory, beside the one of the file that failed.
        self.assertEqual(re.findall(r"(?m)^Ran (\d+) tests? in", result.stdout)[-1], "3")

    def test_a_file_that_gives_no_result_fails_the_run(self):
        # Each ends its process with 0, which must not pass for a result.
        # Breaking it: let the exit of a test file end the gate, or drop a process that died.
        exits = "def load_tests(loader, tests, pattern): raise SystemExit(0)\n"
        cases = {"exits": exits, "dies": "import os\nos._exit(0)\n", "holds no test": ""}
        for name, content in cases.items():
            with self.subTest(case=name):
                self.assert_failed(self.run_with({"case": content}))

    def test_what_the_tests_of_a_process_made_is_removed_when_the_process_ends(self):
        # The copy of the game a process builds is removed by a function kept for its exit.
        # Breaking it: end the processes by force, so that each leaves its copy on the disk.
        content = (
            "import atexit\nfrom pathlib import Path\n"
            'Path("copy").mkdir()\natexit.register(Path("copy").rmdir)\n' + PASSES
        )
        self.assert_passed(self.run_with({"copies": content}))
        self.assertFalse((self.gate.root / "copy").exists())


if __name__ == "__main__":
    unittest.main()
