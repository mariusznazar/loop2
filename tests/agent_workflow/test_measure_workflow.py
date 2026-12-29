"""The workflow that counts a measurement of the progression of the maps on GitHub, ordered by hand,
`.github/workflows/measure-progression.yml` (D-1023).

No real run is possible here, so the file is read as text and the script of its step is run as the
step runs it, with `npm` replaced by a stand-in that keeps the arguments it got and writes the
result file as the instrument does. Git and the script are real.
"""

import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import textwrap
import unittest

ROOT = Path(__file__).resolve().parents[2]
WORKFLOW = ROOT / ".github/workflows/measure-progression.yml"

# Runs the script of the step with the call of `npm` turned into a call of the stand-in.
HARNESS = """\
import runpy
import subprocess
import sys

real = subprocess.Popen


class Popen(real):
    def __init__(self, args, *rest, **options):
        if args[0] == "npm":
            args = [sys.executable, sys.argv[2], *args[1:]]
        super().__init__(args, *rest, **options)


subprocess.Popen = Popen
runpy.run_path(sys.argv[1], run_name="__main__")
"""

STAND_IN = """\
import json
import os
import sys
from pathlib import Path

Path(os.environ["CALL"]).write_text(json.dumps(sys.argv[1:]))
sys.stderr.write("balance: counting on 4 threads\\n")
if os.environ["FAILS"] == "1":
    sys.stderr.write("balance: no such map\\n")
    sys.exit(3)
Path(sys.argv[sys.argv.index("--out") + 1]).write_bytes(b"| table |\\n")
"""


def code_lines():
    text = WORKFLOW.read_text(encoding="utf-8")
    return [re.sub(r"(^|\s)#.*$", "", line) for line in text.splitlines()]


def code():
    return "\n".join(code_lines())


def script():
    """The script of the step that measures, as the shell of the step would get it."""
    lines = WORKFLOW.read_text(encoding="utf-8").splitlines()
    start = lines.index("        run: |") + 1
    end = start
    while end < len(lines) and (not lines[end] or lines[end].startswith(" " * 10)):
        end += 1
    return textwrap.dedent("\n".join(lines[start:end])) + "\n"


class Step:
    """One run of the script of the step with the text `flags` in the field."""

    def __init__(self, case, flags, fails=False):
        temporary = tempfile.TemporaryDirectory(prefix="loop2-measure-")
        case.addCleanup(temporary.cleanup)
        folder = Path(temporary.name)
        for name, text in (("step.py", script()), ("harness.py", HARNESS), ("npm.py", STAND_IN)):
            (folder / name).write_text(text, encoding="utf-8")
        call = folder / "call.json"
        environment = dict(
            os.environ,
            FLAGS=flags,
            RUNNER_TEMP=str(folder),
            CALL=str(call),
            FAILS="1" if fails else "0",
        )
        self.run = subprocess.run(
            [sys.executable, "-B", "harness.py", "step.py", str(folder / "npm.py")],
            cwd=folder,
            env=dict(environment, GIT_DIR=git("rev-parse", "--absolute-git-dir")),
            capture_output=True,
            text=True,
            check=False,
        )
        self.arguments = json.loads(call.read_text()) if call.exists() else None
        self.folder = folder / "measurement"

    def flags_given(self):
        """The arguments after `progression`, without the result file the step names itself."""
        head = ["run", "--silent", "balance", "--", "progression"]
        assert self.arguments[: len(head)] == head, self.arguments
        out = self.arguments.index("--out")
        return self.arguments[len(head) : out] + self.arguments[out + 2 :]


def git(*arguments):
    return subprocess.check_output(["git", *arguments], cwd=ROOT, text=True).strip()


class MeasureProgressionWorkflow(unittest.TestCase):
    def test_it_starts_by_hand_alone_with_one_text_field_and_cancels_no_run(self):
        # decision: D-1023 "The progression measurement of the balance instrument can be ordered by hand on GitHub"
        # Breaking it: add a trigger such as `push` or `pull_request`, or a group of concurrency
        # that cancels a running measurement.
        match = re.search(r"^on:\s*\n((?:[ \t]+.*\n?|\n)+)", code(), re.MULTILINE)
        self.assertIsNotNone(match, "no `on:` block")
        block = match.group(1)
        self.assertEqual(re.findall(r"(?m)^  (\w[\w-]*):", block), ["workflow_dispatch"])
        self.assertEqual(re.findall(r"(?m)^      (\w[\w-]*):", block), ["flags"])
        self.assertIn("        type: string", block.splitlines())
        self.assertNotIn("concurrency", code())

    def test_one_linux_machine_counts_the_whole_measurement_within_six_hours(self):
        # decision: D-1023 "One machine counts a whole measurement, and its result comes back as a file"
        # Breaking it: divide the measurement between jobs or a matrix, or raise or drop the limit.
        jobs = code().split("\njobs:")[1]
        self.assertEqual(re.findall(r"(?m)^  (\w[\w-]*):\s*$", jobs), ["progression"])
        self.assertNotIn("matrix", jobs)
        self.assertRegex(jobs, r"(?m)^    runs-on: ubuntu-[\d.]+\s*$")
        self.assertRegex(jobs, r"(?m)^    timeout-minutes: 360\s*$")

    def test_the_folder_of_the_result_is_given_back_for_download(self):
        # decision: D-1023 "One machine counts a whole measurement, and its result comes back as a file"
        # Breaking it: drop the upload, or upload another folder than the step writes into.
        self.assertRegex(
            code(),
            r"(?m)^      - uses: actions/upload-artifact@[0-9a-f]{40}\s*\n"
            r"        with:\s*\n"
            r"          name: progression\s*\n"
            r"          path: \$\{\{ runner\.temp \}\}/measurement\s*\n"
            r"          if-no-files-found: error\s*$",
        )

    def test_the_token_reads_no_secret_is_named_and_no_script_holds_an_expression(self):
        # invariant: measurement-workflow-input
        # Breaking it: widen `permissions`, name a secret, or paste `inputs.flags` into a script.
        text = code()
        self.assertRegex(text, r"(?m)^permissions:\s*\n  contents:\s*read\s*$")
        self.assertEqual(len(re.findall(r"(?m)^\s*permissions:", text)), 1)
        self.assertNotIn("secrets", text)
        self.assertNotIn("write-all", text)
        self.assertEqual(
            [line.strip() for line in code_lines() if "${{" in line],
            ["FLAGS: ${{ inputs.flags }}", "path: ${{ runner.temp }}/measurement"],
        )

    def test_the_actions_stand_at_commits_and_the_checkout_keeps_no_credential(self):
        uses = re.findall(r"(?m)^\s*- uses:\s*(\S+)", code())
        self.assertEqual(len(uses), 3)
        for action in uses:
            self.assertRegex(action, r"^[\w./-]+@[0-9a-f]{40}$")
        self.assertIn("          persist-credentials: false", code_lines())

    def test_it_ships_nothing_to_a_server(self):
        # invariant: account-server-typecheck
        # Breaking it: add a step, an action, a container or an environment of GitHub, or let the
        # script of the step start another program than `git rev-parse` and the instrument. The
        # invariant's check leaves this file out of the deployment routes on the strength of this
        # test and of the one of the token above.
        text = code()
        self.assertEqual(re.findall(r"(?m)^\s*(?:- )?run:\s*(.*)$", text), ["npm ci", "|"])
        self.assertEqual(
            [a.split("@")[0] for a in re.findall(r"(?m)^\s*(?:- )?uses:\s*(\S+)", text)],
            ["actions/checkout", "actions/setup-node", "actions/upload-artifact"],
        )
        self.assertNotRegex(text, r"(?m)^\s*(environment|container|services):")
        step = script()
        self.assertEqual(
            re.findall(r"(?m)^(?:from \S+ )?import (\S+)$", step),
            ["os", "shlex", "subprocess", "sys", "time", "Path"],
        )
        self.assertEqual(set(re.findall(r"\bos\.(\w+)", step)), {"environ"})
        self.assertEqual(
            re.findall(r"\bsubprocess\.(\w+)", step), ["check_output", "Popen", "PIPE"]
        )
        self.assertIn('head = ["git", "rev-parse", "HEAD"]\n', step)
        self.assertIn(
            'command = ["npm", "run", "--silent", "balance", "--", "progression", *words]\n', step
        )

    def test_an_empty_field_is_the_quick_measurement_of_every_map_on_four_threads(self):
        self.assertEqual(Step(self, "").flags_given(), ["--jobs", "4"])

    def test_typed_jobs_replace_the_four_threads(self):
        self.assertEqual(Step(self, "--full --jobs 2").flags_given(), ["--full", "--jobs", "2"])

    def test_the_text_of_the_field_reaches_the_instrument_as_arguments_and_runs_nothing(self):
        # invariant: measurement-workflow-input
        # Breaking it: put the text into a command of a shell, so that `&` of the text starts another.
        step = Step(self, '--maps "a b" $(id) & echo x > gone')
        self.assertEqual(
            step.flags_given(),
            ["--maps", "a b", "$(id)", "&", "echo", "x", ">", "gone", "--jobs", "4"],
        )
        self.assertFalse((step.folder.parent / "gone").exists())

    def test_the_flags_of_the_result_file_and_of_saved_results_start_no_measurement(self):
        # invariant: measurement-workflow-input
        # Breaking it: drop the refusal of `--out` or of `--saved`, or compare the whole word only.
        cases = {
            "--out .runs/x.md": "--out",
            "--full --out=x": "--out",
            '"--out" x': "--out",
            "--saved .runs/saved": "--saved",
            "--saved=x": "--saved",
        }
        for flags, named in cases.items():
            with self.subTest(flags=flags):
                step = Step(self, flags)
                self.assertNotEqual(step.run.returncode, 0)
                self.assertIn(f"{named} is refused", step.run.stderr)
                self.assertIsNone(step.arguments)

    def test_text_with_an_open_quotation_mark_is_refused_with_a_sentence(self):
        step = Step(self, '--maps "forest')
        self.assertNotEqual(step.run.returncode, 0)
        self.assertIn("The flags cannot be read", step.run.stderr)
        self.assertNotIn("Traceback", step.run.stderr)
        self.assertIsNone(step.arguments)

    def test_the_result_stands_untouched_beside_the_commit_flags_time_and_standard_error(self):
        step = Step(self, "--full")
        self.assertEqual(step.run.returncode, 0, step.run.stderr)
        commit = git("rev-parse", "HEAD")
        result = step.folder / f"progression-{commit[:8]}.txt"
        self.assertEqual(result.read_bytes(), b"| table |\n")
        about = (step.folder / "measurement.txt").read_text(encoding="utf-8")
        self.assertIn(f"commit: {commit}\n", about)
        self.assertIn("flags: --full --jobs 4\n", about)
        self.assertRegex(about, r"(?m)^time of the command: \d+ s$")
        self.assertIn("balance: counting on 4 threads", about)

    def test_a_failure_of_the_instrument_fails_the_step_with_its_message_in_the_log(self):
        step = Step(self, "--maps nowhere", fails=True)
        self.assertEqual(step.run.returncode, 3)
        self.assertIn("balance: no such map", step.run.stderr)


if __name__ == "__main__":
    unittest.main()
