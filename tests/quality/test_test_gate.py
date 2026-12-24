"""The file selection of D-77 runs one real test file and refuses an empty run; the whole run
runs the directories of Python tests at the same time (D-406)."""

import json
import subprocess
import sys
import unittest

from gate_fixture import ROOT, GateFixture

# A test of one directory that passes only once the test of the other has begun: the two
# directories run at the same time or the first one fails after its wait.
MEETS = """\
import time
import unittest
from pathlib import Path


class Meets(unittest.TestCase):

    def test_the_other_directory_runs_at_the_same_time(self):
        Path({mine}).write_text("here")
        deadline = time.monotonic() + 20
        while not Path({theirs}).exists():
            self.assertLess(time.monotonic(), deadline, "the other directory did not begin")
            time.sleep(0.05)
"""


class TestGate(unittest.TestCase):
    def setUp(self):
        self.gate = GateFixture(self)

    def assert_focused(self):
        self.assertFalse((self.gate.root / "python-stage").exists())
        self.assertFalse((self.gate.root / "foundation-stage").exists())
        self.assertFalse((self.gate.root / "instructions-stage").exists())

    def test_python_selection_imports_sibling_helper_without_build_or_neighbours(self):
        # decision: D-77 "`npm test` without arguments runs the full gate; `npm test -- <test file>` accepts exactly one test file and runs only it, building the game first for Node but not for Python, without other tests, the foundation check or the check of the instruction files"
        self.gate.write("tests/cases/helper.py", "VALUE = 42\n")
        self.gate.write(
            "tests/cases/test_selected.py",
            "import unittest\n"
            "from helper import VALUE\n"
            "class Case(unittest.TestCase):\n"
            "    def test_value(self): self.assertEqual(VALUE, 42)\n",
        )
        self.gate.write("tests/cases/test_other.py", 'raise RuntimeError("not selected")\n')
        self.gate.write("tests/cases/nested/__init__.py", "")
        self.gate.write("tests/cases/nested/test_selected.py", 'raise RuntimeError("nested")\n')
        result = self.gate.run("tests/cases/test_selected.py")
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn("Ran 1 test", result.stderr)
        self.assertFalse((self.gate.root / "built").exists())
        self.assert_focused()

    def test_node_selection_builds_then_runs_only_the_selected_file(self):
        # decision: D-77 "`npm test` without arguments runs the full gate; `npm test -- <test file>` accepts exactly one test file and runs only it, building the game first for Node but not for Python, without other tests, the foundation check or the check of the instruction files"
        self.gate.node_test("tests/selected.test.mjs")
        self.gate.write("tests/other.test.mjs", 'throw new Error("not selected");\n')
        result = self.gate.run("tests/selected.test.mjs")
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertTrue((self.gate.root / "tests/selected.test.mjs.ran").exists())
        self.assert_focused()

    def test_the_whole_gate_runs_its_stages_in_their_order(self):
        # decision: D-77 "`npm test` without arguments runs the full gate"
        # decision: D-405 "The full gate runs its stages one after another: the build, the Node tests, the browser tests, the directories of Python tests, the foundation check and the check of the instruction files, in this order, and ends at the first stage that fails"
        # Breaking it: move the check of the instruction files before the foundation check, or the
        # browser tests before the Node tests.
        self.gate.node_test("tests/passing.test.mjs")
        self.gate.write(
            "tests/browser/page.test.mjs",
            'import test from "node:test";\n'
            'import { appendFileSync, existsSync } from "node:fs";\n'
            'import assert from "node:assert/strict";\n'
            'test("after the Node tests", () => {\n'
            '  assert.ok(existsSync("tests/passing.test.mjs.ran"));\n'
            '  appendFileSync("stages-run", "browser-tests\\n");\n'
            "});\n",
        )
        result = self.gate.run()
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertEqual((self.gate.root / "built").read_text(encoding="utf-8"), "yes")
        self.assertEqual(
            self.gate.stages_run(),
            [
                "browser-install",
                "browser-tests",
                "python-stage",
                "foundation-stage",
                "instructions-stage",
            ],
        )

    def test_a_browser_test_that_fails_stops_the_gate(self):
        # decision: D-405 "The full gate runs its stages one after another: the build, the Node tests, the browser tests, the directories of Python tests, the foundation check and the check of the instruction files, in this order, and ends at the first stage that fails"
        # Breaking it: let the gate go on after the browser tests whatever they gave.
        self.gate.write(
            "tests/browser/fail.test.mjs",
            'import test from "node:test"; test("fails", () => { throw new Error("no"); });\n',
        )
        result = self.gate.run()
        self.assertNotEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertEqual(self.gate.stages_run(), ["browser-install"])

    def test_a_browser_that_cannot_be_downloaded_fails_the_run_with_one_sentence(self):
        # decision: D-690 "Where the browser cannot be downloaded, the run fails with one sentence that says so and skips nothing."
        # Breaking it: go on to the tests, or skip them, whatever the installer gave.
        self.gate.node_test("tests/browser/page.test.mjs")
        self.gate.make_stage_exit("browser-install", 1)
        for arguments in ((), ("tests/browser/page.test.mjs",)):
            with self.subTest(arguments=arguments):
                result = self.gate.run(*arguments)
                self.assertEqual(result.returncode, 1, result.stdout + result.stderr)
                self.assertIn("could not be downloaded", result.stderr)
                self.assertFalse((self.gate.root / "tests/browser/page.test.mjs.ran").exists())
        self.assertEqual(self.gate.stages_run(), ["browser-install", "browser-install"])

    def test_the_browser_is_downloaded_only_for_a_run_with_a_browser_test(self):
        # decision: D-690 "The run of the tests that needs the browser downloads it where it is missing, a run of one file too"
        # Breaking it: download the browser at every run, or only at the run of the whole gate.
        self.gate.node_test("tests/passing.test.mjs")
        for arguments in ((), ("tests/passing.test.mjs",)):
            result = self.gate.run(*arguments)
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertFalse((self.gate.root / "browser-install").exists())
        self.gate.node_test("tests/browser/page.test.mjs")
        result = self.gate.run("tests/browser/page.test.mjs")
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertTrue((self.gate.root / "tests/browser/page.test.mjs.ran").exists())
        self.assertEqual(
            (self.gate.root / "browser-install").read_text(encoding="utf-8"),
            "install --only-shell --no-remove chromium",
        )

    def test_the_files_of_browser_tests_run_one_after_another(self):
        # One browser stands at a time: guidelines/testing.md, the recipe of the level browser test.
        # Breaking it: run the files of the browser tests as `node --test` does by itself.
        for name in ("one", "two"):
            self.gate.write(
                f"tests/browser/{name}.test.mjs",
                'import test from "node:test";\n'
                'import { mkdirSync, rmdirSync } from "node:fs";\n'
                'import { setTimeout } from "node:timers/promises";\n'
                'test("alone", async () => {\n'
                '  mkdirSync("browser-open");\n'
                "  await setTimeout(1500);\n"
                '  rmdirSync("browser-open");\n'
                "});\n",
            )
        result = self.gate.run()
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)

    def test_an_error_of_the_check_of_the_instruction_files_stops_the_gate(self):
        # decision: D-405 "The check of the instruction files stops the gate where it reports an error, and does not where it reports only warnings"
        # Breaking it: let the gate ignore the exit code of its last stage.
        self.gate.make_stage_exit("instructions-stage", 1)
        result = self.gate.run()
        self.assertEqual(result.returncode, 1, result.stdout + result.stderr)
        self.assertEqual(self.gate.stages_run()[-1], "instructions-stage")

    def test_a_stage_that_fails_before_the_check_of_the_instruction_files_stops_the_gate(self):
        # decision: D-405 "The full gate runs its stages one after another: the build, the Node tests, the browser tests, the directories of Python tests, the foundation check and the check of the instruction files, in this order, and ends at the first stage that fails"
        # Breaking it: run the check of the instruction files whatever the stage before it did.
        self.gate.make_stage_exit("foundation-stage", 3)
        result = self.gate.run()
        self.assertEqual(result.returncode, 3, result.stdout + result.stderr)
        self.assertEqual(self.gate.stages_run(), ["python-stage", "foundation-stage"])

    def test_the_check_of_the_instruction_files_ends_with_0_on_a_warning_and_1_on_an_error(self):
        # decision: D-405 "The check of the instruction files stops the gate where it reports an error, and does not where it reports only warnings"
        # The gate takes the exit code of the check and reads nothing of its output, so what stops
        # it is what the check of the pinned process ends with: 0 for a folder whose one file
        # names a path that is not there, 1 for one whose file names an `@` import with a mark
        # right after its path.
        check = ROOT / ".the-way/instruction-files/check_instructions.py"
        for text, code, level in (
            ("See `docs/missing.md`.\n", 0, "WARN"),
            ("Read @docs/guide.md.\n", 1, "ERROR"),
        ):
            with self.subTest(level=level):
                folder = self.gate.root / f"instructions-{level.lower()}"
                self.gate.write(f"{folder.name}/AGENTS.md", text)
                result = subprocess.run(
                    [sys.executable, "-B", str(check), str(folder)],
                    capture_output=True,
                    text=True,
                    encoding="utf-8",
                    check=False,
                    timeout=60,
                )
                self.assertEqual(result.returncode, code, result.stdout + result.stderr)
                self.assertIn(level, result.stdout)

    def test_the_whole_gate_runs_the_directories_of_python_tests_at_the_same_time(self):
        # decision: D-406 "The full gate runs the directories of Python tests at the same time"
        # Breaking it: give the pool of `python_tests` one thread and the first directory waits for
        # a directory that does not begin until it ends, so it fails after its wait.
        self.gate.use_real_python_runner()
        for mine, theirs in (("one", "two"), ("two", "one")):
            self.gate.write(
                f"tests/{mine}/test_meets.py",
                MEETS.format(
                    mine=json.dumps(str(self.gate.root / f"{mine}.here")),
                    theirs=json.dumps(str(self.gate.root / f"{theirs}.here")),
                ),
            )
        self.gate.track_files()
        result = self.gate.run(timeout=120)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)

    def test_empty_or_skipped_only_files_fail(self):
        # invariant: focused-test-execution
        # Removing either runner's executed-test check must turn this assertion red.
        cases = {
            "tests/empty.test.mjs": "",
            "tests/suite.test.mjs": 'import { describe } from "node:test"; describe("empty", () => {});',
            "tests/skipped.test.mjs": 'import test from "node:test"; test.skip("skip", () => {});',
            "tests/test_empty.py": "",
            "tests/test_skipped.py": "import unittest\nclass Case(unittest.TestCase):\n"
            '    @unittest.skip("skip")\n'
            "    def test_skip(self): pass\n",
        }
        for name, content in cases.items():
            with self.subTest(name=name):
                self.gate.write(name, content)
                result = self.gate.run(name)
                self.assertNotEqual(result.returncode, 0, result.stdout + result.stderr)

    def test_python_exit_during_import_or_collection_fails(self):
        # invariant: focused-test-execution
        # A successful process exit before unittest returns is not a test result.
        cases = {
            "tests/test_import_exit_zero.py": "raise SystemExit(0)\n",
            "tests/test_import_exit_none.py": "raise SystemExit()\n",
            "tests/test_collect_exit_zero.py": "def load_tests(loader, tests, pattern): raise SystemExit(0)\n",
            "tests/test_collect_exit_none.py": "def load_tests(loader, tests, pattern): raise SystemExit()\n",
        }
        for name, content in cases.items():
            with self.subTest(name=name):
                self.gate.write(name, content)
                result = self.gate.run(name)
                self.assertNotEqual(result.returncode, 0, result.stdout + result.stderr)

    def test_missing_or_non_test_file_fails_before_building(self):
        # invariant: focused-test-execution
        self.gate.write("tests/helper.mjs", 'throw new Error("must not execute");\n')
        self.gate.write("tests/helper.py", 'raise RuntimeError("must not execute")\n')
        for name in (
            "tests/missing.test.mjs",
            "tests/test_missing.py",
            "tests/helper.mjs",
            "tests/helper.py",
            "tests",
            "tests/*.test.mjs",
        ):
            with self.subTest(name=name):
                result = self.gate.run(name)
                self.assertNotEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertFalse((self.gate.root / "built").exists())
        self.assert_focused()

    def test_more_than_one_file_is_rejected(self):
        # decision: D-77 "`npm test` without arguments runs the full gate; `npm test -- <test file>` accepts exactly one test file"
        self.gate.node_test("tests/one.test.mjs")
        self.gate.node_test("tests/two.test.mjs")
        result = self.gate.run("tests/one.test.mjs", "tests/two.test.mjs")
        self.assertNotEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertFalse((self.gate.root / "built").exists())

    def test_failed_tests_and_import_errors_fail_the_selection(self):
        # decision: D-77 "`npm test` without arguments runs the full gate; `npm test -- <test file>` accepts exactly one test file and runs only it"
        cases = {
            "tests/fail.test.mjs": 'import test from "node:test"; test("fails", () => { throw new Error("failed"); });',
            "tests/import.test.mjs": 'import "./absent.mjs";',
            "tests/test_fail.py": "import unittest\nclass Case(unittest.TestCase):\n"
            '    def test_failure(self): self.fail("failed")\n',
            "tests/test_import.py": "import absent_module\n",
        }
        for name, content in cases.items():
            with self.subTest(name=name):
                self.gate.write(name, content)
                result = self.gate.run(name)
                self.assertNotEqual(result.returncode, 0, result.stdout + result.stderr)


if __name__ == "__main__":
    unittest.main()
