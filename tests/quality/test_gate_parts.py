"""The parts of the gate, `npm test -- --part <name>`: together they are the whole gate, and one
that would check nothing fails (D-77)."""

import json
import os
import subprocess
import unittest
import zlib

from gate_fixture import PASSES, ROOT, GateFixture, gate_parts

# Enough small Node test files for every part that takes Node tests to hold some.
NODE_FILES = 30
# A Node test that passes once as many such tests run at the same time as `count` says.
MEETS = """\
import assert from "node:assert/strict";
import {{ readdirSync, writeFileSync }} from "node:fs";
import {{ basename }} from "node:path";
import test from "node:test";
import {{ setTimeout }} from "node:timers/promises";

test("meets the others", async () => {{
  writeFileSync(`${{basename(import.meta.url)}}.here`, "");
  const deadline = Date.now() + 30_000;
  while (readdirSync(".").filter((name) => name.endsWith(".here")).length < {count}) {{
    assert.ok(Date.now() < deadline, "the others did not begin");
    await setTimeout(50);
  }}
}});
"""


class GateParts(unittest.TestCase):
    def setUp(self):
        self.gate = GateFixture(self)

    def run_part(self, name, timeout=60):
        return self.gate.run("--part", name, timeout=timeout)

    def part_with(self, content):
        """The name of the one part that runs the tests of a new directory with this one file,
        beside a directory whose tests pass, and what its run gave."""
        self.gate.use_real_python_runner()
        self.gate.write("tests/another/test_passes.py", PASSES)
        self.gate.write("tests/new/test_new.py", content)
        self.gate.track_files()
        name = next(name for name, part in gate_parts().items() if part.rest)
        return self.run_part(name)

    def test_the_parts_together_run_every_test_file_and_both_checks_once(self):
        # invariant: gate-parts
        # decision: D-77 "The parts together are the full gate"
        # Breaking it: give a share of the Node tests to no part, take the browser tests or a check
        # out of the part that holds the rest, or let that part name its directories in a list.
        present = {
            path.relative_to(ROOT).as_posix() for path in (ROOT / "tests").rglob("*.test.mjs")
        }
        listed = subprocess.run(
            ["git", "ls-files", "-z", "--", "test_*.py", "**/test_*.py"],
            cwd=ROOT,
            capture_output=True,
            check=True,
        )
        python = {name for name in listed.stdout.decode().split("\0") if (ROOT / name).is_file()}
        self.assertTrue(present and python, "no tests found")
        # A file and a directory that no one wrote into any list.
        present |= {"tests/sim/new-file.test.mjs", "tests/view/new-file.test.mjs"}
        python |= {"tests/quality/test_new_file.py", "tests/new_directory/test_new_file.py"}
        self.gate.use_real_python_runner()
        present.add("tests/passing.test.mjs")
        for name in present:
            self.gate.write(
                name,
                'import test from "node:test";\n'
                'import { appendFileSync } from "node:fs";\n'
                f'test("runs", () => appendFileSync({json.dumps(name + ".ran")}, "x"));\n',
            )
        for name in python:
            self.gate.write(
                name,
                "import unittest\n"
                "class Case(unittest.TestCase):\n"
                "    def test_runs(self):\n"
                f"        with open({name + '.ran'!r}, 'a') as ran: ran.write('x')\n",
            )
        self.gate.track_files()
        named = []
        for name in gate_parts():
            result = self.run_part(name, timeout=300)
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
            files = [
                line.removeprefix("test file: ")
                for line in result.stdout.splitlines()
                if line.startswith("test file: ")
            ]
            self.assertTrue(files, f"part {name} names no test file")
            named += files
        runs = {
            name: (self.gate.root / (name + ".ran")).read_text(encoding="utf-8")
            if (self.gate.root / (name + ".ran")).exists()
            else ""
            for name in present | python
        }
        self.assertEqual({name: ran for name, ran in runs.items() if ran != "x"}, {})
        self.assertEqual(sorted(named), sorted(present | python))
        self.assertEqual(
            self.gate.stages_run(), ["browser-install", "foundation-stage", "instructions-stage"]
        )

    def test_a_new_node_test_file_moves_no_other_to_another_part(self):
        # Breaking it: deal the files out by their places in the list of names, so that a new file
        # moves each one after it and can bring the longest ones together on one machine.
        for number in range(NODE_FILES):
            self.gate.node_test(f"tests/file-{number}.test.mjs")
        self.gate.track_files()
        parts = gate_parts()
        name = max(parts, key=lambda name: len(parts[name].node_shares))

        def held():
            result = self.run_part(name)
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
            return {line for line in result.stdout.splitlines() if line.startswith("test file: ")}

        before = held()
        self.assertGreater(len(before), 1, "precondition: the part holds several Node test files")
        # Its name stands before every other.
        self.gate.node_test("tests/a-new.test.mjs")
        self.assertEqual(held() - {"test file: tests/a-new.test.mjs"}, before)

    def test_a_part_with_no_test_file_fails(self):
        # decision: D-77 "A part whose name is none of the parts, or that holds no test file, fails"
        # Breaking it: let a part with nothing to run end as the empty list of stages does, with 0.
        self.gate.track_files()
        for name in gate_parts():
            with self.subTest(part=name):
                result = self.run_part(name)
                self.assertEqual(result.returncode, 1, result.stdout + result.stderr)
                self.assertIn("holds no test file", result.stderr)
        self.assertEqual(self.gate.stages_run(), [])

    def test_a_name_that_is_no_part_fails_and_runs_nothing(self):
        # decision: D-77 "A part whose name is none of the parts, or that holds no test file, fails"
        # Breaking it: take an unknown name for the whole gate or for an empty part.
        self.gate.node_test("tests/passing.test.mjs")
        self.gate.track_files()
        for arguments in (("--part", "none"), ("--part", ""), ("--part",), ("--part", "1", "2")):
            with self.subTest(arguments=arguments):
                result = self.gate.run(*arguments)
                self.assertEqual(result.returncode, 2, result.stdout + result.stderr)
        self.assertFalse((self.gate.root / "built").exists())
        self.assertEqual(self.gate.stages_run(), [])

    def test_a_part_runs_its_stages_in_the_order_of_the_gate_and_ends_at_the_first_that_fails(self):
        # decision: D-405 "A part of the full gate (D-77) runs the stages it holds in the same order and ends at the first that fails"
        # Breaking it: run the checks before the tests of a part, or go on after a stage that failed.
        fails = PASSES.replace("pass\n", 'self.fail("no")\n')
        result = self.part_with(fails)
        self.assertEqual(result.returncode, 1, result.stdout + result.stderr)
        self.assertIn("== tests/another", result.stdout)
        self.assertEqual(self.gate.stages_run(), [])
        self.gate.make_stage_exit("foundation-stage", 3)
        result = self.part_with(PASSES)
        self.assertEqual(result.returncode, 3, result.stdout + result.stderr)
        self.assertEqual(self.gate.stages_run(), ["foundation-stage"])

    def test_a_part_builds_the_game_before_its_node_tests_and_fails_where_one_of_them_fails(self):
        # decision: D-405 "A part of the full gate (D-77) runs the stages it holds in the same order and ends at the first that fails, and builds the game only where it holds Node tests or browser tests"
        # Breaking it: run the Node tests of a part without the build, or let the part go on and pass
        # whatever they gave.
        node = [f"tests/file-{number}.test.mjs" for number in range(NODE_FILES)]
        browser = "tests/browser/page.test.mjs"
        names = [*node, browser]
        parts = [name for name, part in gate_parts().items() if part.node_shares or part.rest]
        rest = [name for name, part in gate_parts().items() if part.rest]
        for name in names:
            self.gate.node_test(name)
        self.gate.track_files()
        for part in parts:
            with self.subTest(part=part, tests="pass"):
                (self.gate.root / "built").unlink(missing_ok=True)
                result = self.run_part(part)
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertEqual([n for n in names if not (self.gate.root / (n + ".ran")).exists()], [])
        for failing, run, stages in ((node, parts, []), ([browser], rest, ["browser-install"])):
            for name in names:
                self.gate.node_test(name)
            for name in failing:
                self.gate.write(
                    name,
                    'import test from "node:test"; test("fails", () => { throw new Error("no"); });',
                )
            (self.gate.root / "stages-run").unlink(missing_ok=True)
            for part in run:
                with self.subTest(part=part, fail=failing):
                    result = self.run_part(part)
                    self.assertNotEqual(result.returncode, 0, result.stdout + result.stderr)
            self.assertEqual(self.gate.stages_run(), stages)

    def test_a_part_runs_a_node_test_file_on_every_processor(self):
        # Breaking it: leave the number of files at once to Node.js, which keeps one processor idle,
        # a fourth of a machine of GitHub.
        parts = gate_parts()
        shares = sum(len(part.node_shares) for part in parts.values())
        name = max(parts, key=lambda name: len(parts[name].node_shares))
        count = os.cpu_count()
        numbers = (
            number
            for number in range(1000 * count)
            if zlib.crc32(f"tests/meets-{number}.test.mjs".encode()) % shares
            in parts[name].node_shares
        )
        for _ in range(count):
            self.gate.write(f"tests/meets-{next(numbers)}.test.mjs", MEETS.format(count=count))
        self.gate.track_files()
        result = self.run_part(name, timeout=120)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)

    def test_a_part_runs_its_directories_of_python_tests_one_after_another(self):
        # decision: D-406 "A part of the full gate (D-77) runs its directories of Python tests one after another and starts none after one that fails"
        # Breaking it: start the directories of a part at the same time, or go on after one that
        # failed: the second directory then begins.
        self.gate.write(
            "tests/another/test_first.py",
            PASSES.replace("pass\n", 'import time; time.sleep(2); self.fail("no")\n'),
        )
        result = self.part_with(PASSES.replace("pass\n", 'open("second-began", "w").close()\n'))
        self.assertEqual(result.returncode, 1, result.stdout + result.stderr)
        self.assertIn("== tests/another", result.stdout)
        self.assertFalse((self.gate.root / "second-began").exists())

    def test_a_directory_whose_tests_end_with_no_result_fails_the_part(self):
        # A test that ends the process with 0 gives no result, and the exit code alone hides it.
        # Breaking it: take the exit code of the runner for the whole answer.
        result = self.part_with("import os\nos._exit(0)\n")
        self.assertEqual(result.returncode, 1, result.stdout + result.stderr)
        self.assertIn("ended with no result", result.stderr)
        self.assertEqual(self.gate.stages_run(), [])


if __name__ == "__main__":
    unittest.main()
