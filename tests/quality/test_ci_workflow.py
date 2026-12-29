"""The workflow that runs the one command of tests, divided into its parts, on every pull request
into `main` and where it is ordered by hand, `.github/workflows/tests.yml` (D-413, D-950, D-412).

The workflow is read as text, like those of `tests/deploy/`: no test reaches GitHub.
"""

import itertools
import json
import re
import unittest

from gate_fixture import ROOT, gate_parts

WORKFLOW = ROOT / ".github/workflows/tests.yml"
SET_UP_COMMANDS = (
    "git symbolic-ref refs/remotes/origin/HEAD refs/remotes/origin/main",
    "npm ci",
    "python -m venv .runs/quality-venv",
    ".runs/quality-venv/bin/python -m pip install --require-hashes -r requirements-quality.txt",
)
ONE_COMMAND = 'npm test -- --part "$PART"'
ACTIONS = {"actions/checkout", "actions/setup-python", "actions/setup-node"}
# The name of the job of the result: `tests`, which the repository requires before a merge, on a
# pull request alone.
RESULT_NAME = "${{ github.event_name == 'pull_request' && 'tests' || 'tests-manual' }}"


def code_lines():
    text = WORKFLOW.read_text(encoding="utf-8")
    return [re.sub(r"(^|\s)#.*$", "", line) for line in text.splitlines()]


def code():
    return "\n".join(code_lines())


def job(name):
    """The lines of one job, without the line of its name."""
    lines = code_lines()
    start = lines.index(f"  {name}:") + 1
    end = start
    while end < len(lines) and not re.match(r"^ {0,2}\S", lines[end]):
        end += 1
    return lines[start:end]


def steps(name="part"):
    """The steps of a job as dictionaries: `uses`, `run` and the entries of `with` and of `env`."""
    lines = job(name)
    start = lines.index("    steps:") + 1
    found = []
    for line in lines[start:]:
        if re.match(r"^      - ", line):
            found.append({"with": {}, "env": {}})
            line = "        " + line[8:]
        if not line.strip() or not found:
            continue
        key = re.match(r"^        (\w[\w-]*):\s*(.*)$", line)
        entry = re.match(r"^          (\w[\w-]*):\s*(.*)$", line)
        if key and key.group(1) in ("with", "env"):
            group = key.group(1)
        elif key:
            found[-1][key.group(1)] = key.group(2)
        elif entry:
            found[-1][group][entry.group(1)] = entry.group(2)
    return found


class TestsWorkflow(unittest.TestCase):
    def test_it_runs_on_a_pull_request_into_main_and_by_hand_and_on_nothing_else(self):
        # decision: D-413 "The workflow starts on no event but `pull_request` into `main` and `workflow_dispatch` with no field, never on `pull_request_target`"
        # decision: D-413 "On every pull request into `main`, GitHub Actions runs the one command of tests"
        # decision: D-413 "The same tests can also be ordered by hand on a branch, with or without a pull request"
        # Breaking it: add a trigger, such as `pull_request_target` or `push`, aim the pull
        # request at another branch, drop the start by hand or give it a field.
        text = code()
        match = re.search(r"^on:\s*\n((?:[ \t]+.*\n?|\n)+)", text, re.MULTILINE)
        self.assertIsNotNone(match, "no `on:` block")
        self.assertEqual(
            [line.rstrip() for line in match.group(1).splitlines() if line.strip()],
            ["  pull_request:", "    branches: [main]", "  workflow_dispatch:"],
        )
        self.assertNotIn("pull_request_target", text)

    def test_the_token_reads_and_the_job_holds_no_secret(self):
        # decision: D-413 "The workflow starts on no event but `pull_request` into `main` and `workflow_dispatch` with no field, never on `pull_request_target`, and its token only reads and it holds no secret"
        # Breaking it: widen `permissions` or name a secret.
        text = code()
        self.assertRegex(text, r"(?m)^permissions:\s*\n  contents:\s*read\s*$")
        self.assertEqual(len(re.findall(r"(?m)^\s*permissions:", text)), 1)
        self.assertNotIn("secrets", text)
        self.assertNotIn("write", text)

    def test_the_text_of_the_request_reaches_no_command(self):
        # decision: D-413 "No text of the request stands in a command"
        # Breaking it: put an expression of the request, such as its title, inside a command.
        expressions = [line.strip() for line in code_lines() if "${{" in line]
        self.assertEqual(
            expressions,
            [
                "group: tests-${{ github.ref }}",
                "PART: ${{ matrix.part }}",
                f"name: {RESULT_NAME}",
                "if: ${{ always() }}",
                "PARTS_RESULT: ${{ needs.part.result }}",
            ],
        )
        for step in steps() + steps("tests"):
            self.assertNotIn("${{", step.get("run", ""))

    def test_the_one_command_of_tests_is_the_last_step_and_no_checking_command_stands_beside_it(
        self,
    ):
        # decision: D-413 "On every pull request into `main`, GitHub Actions runs the one command of tests on Linux machines, divided between them as D-950 gives, and gives its result in a job named `tests`, a name that stays as it is, and no other checking command stands beside it"
        # decision: D-413 "The steps before the one command only set the machine up"
        # decision: D-412 "The CI of the repository and the one command of tests add no scanner of secrets"
        # Breaking it: add a step that runs a linter or a scanner of secrets, a job with such a step,
        # or an action that is none of the three the file uses.
        commands = [step["run"] for step in steps() if "run" in step]
        self.assertEqual(commands[-1], ONE_COMMAND)
        self.assertEqual(commands.count(ONE_COMMAND), 1)
        self.assertEqual(commands[:-1], list(SET_UP_COMMANDS))
        self.assertEqual(steps()[-1].get("run"), ONE_COMMAND)
        self.assertEqual(
            re.findall(r"(?m)^  (\w[\w-]*):\s*$", code().split("\njobs:")[1]), ["part", "tests"]
        )
        used = {step["uses"].split("@")[0] for step in steps() if "uses" in step}
        self.assertEqual(used, ACTIONS)

    def test_no_step_and_not_the_job_lets_the_run_pass_when_it_fails(self):
        # decision: D-413 "No text of the request stands in a command, and no step or job lets a failing run pass"
        # Breaking it: put `continue-on-error: true` on the step of `npm test` or on a job, or put a
        # condition on a part or on a step of it.
        self.assertNotIn("continue-on-error", code())
        self.assertEqual(re.findall(r"(?m)^\s*(?:- )?if:.*$", code()), ["    if: ${{ always() }}"])

    def test_the_machines_run_every_part_of_the_gate_once_and_are_at_most_four(self):
        # decision: D-950 "GitHub Actions runs the one command of tests, on a pull request and where it is ordered by hand (D-413), on several standard machines at the same time, at most 4 for one run, each running one part of `npm test` (D-77)"
        # Breaking it: drop a part from the matrix, by its list or by `exclude`, or add a part to
        # `scripts/test.py` alone.
        lines = [line for line in job("part") if line.strip()]
        start = lines.index("    strategy:") + 1
        strategy = itertools.takewhile(lambda line: line.startswith("      "), lines[start:])
        self.assertEqual(
            list(strategy),
            [
                "      fail-fast: false",
                "      matrix:",
                f"        part: {json.dumps(list(gate_parts()))}",
            ],
        )
        self.assertLessEqual(len(gate_parts()), 4)
        self.assertEqual(steps()[-1]["env"], {"PART": "${{ matrix.part }}"})

    def test_a_part_that_fails_stops_no_other_and_a_new_push_cancels_the_run_before_it(self):
        # Breaking it: drop `fail-fast: false`, whose default cancels the other parts, or
        # `cancel-in-progress`.
        self.assertIn("      fail-fast: false", job("part"))
        self.assertIn("  cancel-in-progress: true", code_lines())

    def test_the_job_tests_passes_only_where_every_part_ran_and_passed_and_is_never_skipped(self):
        # decision: D-950 "The job of the result runs after the parts and passes only where every part ran and passed: it fails where a part failed, was skipped or was canceled, and is itself never skipped"
        # Breaking it: compare the result with `failure` alone, so that a skipped or canceled part
        # passes, or drop `always()`, so that a failed part skips this job.
        self.assertIn("    needs: part", job("tests"))
        self.assertIn("    if: ${{ always() }}", job("tests"))
        self.assertEqual(
            steps("tests"),
            [
                {
                    "with": {},
                    "env": {"PARTS_RESULT": "${{ needs.part.result }}"},
                    "run": 'test "$PARTS_RESULT" = success',
                }
            ],
        )

    def test_the_actions_stand_at_the_commits_of_their_releases(self):
        # decision: D-413 "The actions stand at the commits of their releases"
        # Breaking it: name an action by a tag.
        for step in steps():
            if "uses" in step:
                self.assertRegex(step["uses"], r"^[\w./-]+@[0-9a-f]{40}$")

    def test_the_checkout_takes_the_submodule_at_its_gitlink_and_the_whole_history(self):
        # decision: D-413 "A job that runs the one command has `.the-way` at the commit the gitlink of the repository records and never moves it to a branch of the-way, the whole history of the branch it tests and of `main`"
        # decision: D-413 "That run does what the run of a pull request does, tests the pushed state of the branch without joining `main`"
        # Breaking it: drop `submodules: true` or `fetch-depth: 0`, move the submodule to a branch,
        # or give the checkout a `ref`.
        checkout = [s for s in steps() if s.get("uses", "").startswith("actions/checkout@")]
        self.assertEqual(len(checkout), 1)
        # No `ref`: a run by hand takes the branch as pushed.
        self.assertEqual(
            checkout[0]["with"],
            {"fetch-depth": "0", "submodules": "true", "persist-credentials": "false"},
        )
        self.assertNotIn("--remote", code())
        self.assertNotIn("git submodule", code())

    def test_origin_head_names_main_after_the_checkout_and_before_the_tests(self):
        # decision: D-413 "A job that runs the one command has `.the-way` at the commit the gitlink of the repository records and never moves it to a branch of the-way, the whole history of the branch it tests and of `main`, `refs/remotes/origin/HEAD` naming `main` before the one command runs"
        # Breaking it: set `origin/HEAD` after `npm test`, or not at all.
        order = [step.get("uses", "").split("@")[0] or step.get("run") for step in steps()]
        head = order.index("git symbolic-ref refs/remotes/origin/HEAD refs/remotes/origin/main")
        self.assertEqual(order.index("actions/checkout") + 1, head)
        self.assertLess(head, order.index(ONE_COMMAND))

    def test_python_is_the_version_the_pinned_process_declares(self):
        # decision: D-413 "A job that runs the one command has `.the-way` at the commit the gitlink of the repository records and never moves it to a branch of the-way, the whole history of the branch it tests and of `main`, `refs/remotes/origin/HEAD` naming `main` before the one command runs, the Python that `.the-way/.python-version` declares"
        # Breaking it: name a version in the file.
        setup = [s for s in steps() if s.get("uses", "").startswith("actions/setup-python@")]
        self.assertEqual(len(setup), 1)
        self.assertEqual(setup[0]["with"], {"python-version-file": ".the-way/.python-version"})
        self.assertTrue((ROOT / ".the-way/.python-version").is_file())

    def test_node_is_the_release_package_json_asks_for(self):
        # decision: D-413 "A job that runs the one command has `.the-way` at the commit the gitlink of the repository records and never moves it to a branch of the-way, the whole history of the branch it tests and of `main`, `refs/remotes/origin/HEAD` naming `main` before the one command runs, the Python that `.the-way/.python-version` declares, the Node.js release that `engines` of `package.json` asks for"
        # Breaking it: name a version in the file or lose `engines` from `package.json`.
        setup = [s for s in steps() if s.get("uses", "").startswith("actions/setup-node@")]
        self.assertEqual(len(setup), 1)
        self.assertEqual(setup[0]["with"], {"node-version-file": "package.json"})
        package = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))
        self.assertIn("node", package["engines"])

    def test_the_result_is_named_tests_on_a_pull_request_alone_and_each_job_is_bounded(self):
        # decision: D-413 "On every pull request into `main`, GitHub Actions runs the one command of tests on Linux machines, divided between them as D-950 gives, and gives its result in a job named `tests`, a name that stays as it is"
        # decision: D-413 "That run does what the run of a pull request does, tests the pushed state of the branch without joining `main`, and gives its result under another name than `tests`, so it stands neither for the required check `tests` nor for the full gate before a merge (D-77)"
        # decision: D-413 "A job that runs the one command has `.the-way` at the commit the gitlink of the repository records and never moves it to a branch of the-way, the whole history of the branch it tests and of `main`, `refs/remotes/origin/HEAD` naming `main` before the one command runs, the Python that `.the-way/.python-version` declares, the Node.js release that `engines` of `package.json` asks for, and a time limit"
        # Breaking it: name the job `tests` on a run by hand too, rename it on a pull request, give
        # a part a name, run a job on Windows or drop a time limit.
        self.assertIn(f"    name: {RESULT_NAME}", job("tests"))
        self.assertEqual([line for line in job("part") if line.startswith("    name:")], [])
        for name in ("part", "tests"):
            text = "\n".join(job(name))
            self.assertRegex(text, r"(?m)^    runs-on: ubuntu-[\d.]+\s*$")
            self.assertRegex(text, r"(?m)^    timeout-minutes: \d+\s*$")


if __name__ == "__main__":
    unittest.main()
