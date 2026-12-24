# Handoff — author

You make the whole change as the one author, under the delegation of the human who started this task cycle. Method: read `.the-way/task-cycle/change/SKILL.md` whole and take the row "the whole change as the one author". For the foundation step read `.the-way/task-cycle/skill/foundation_step.md` whole. You have no skill tool: read every method by its path.

## Where

- Worktree (your root, work only here): `.runs/worktrees/testy-na-kilku-maszynach`
- Branch `task/testy-na-kilku-maszynach`, base `6f6a61a55630a9040c569eef856aa2a69e2d89d0`
- Frozen task: `.runs/task-cycles/testy-na-kilku-maszynach/task.md` — read it whole. No spec, no plan.
- Your directory for working copies: `.runs/author/`
- Your report: `.runs/task-cycles/testy-na-kilku-maszynach/reports/author-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing that file is required.
- `cycle.md` and other agents' files in the record directory are not yours to read. Do not run the product's gate.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in."

## This request is the first part of the task

The human asked: put the split of the tests on GitHub in its own request, before the rest. Your change is:

- *To do* 1 and 2 of the task;
- *Settlements to record* rows 1 and 2;
- the parts of *To do* 7 that this split makes true: `README.md` (the two paragraphs named there) and `guidelines/testing.md`, section "Test files in the gate".

*To do* 3, 4, 5, 6, the rest of 7 and settlement row 3 come in a later request: do not do them. Build the selection of a part so that the later change (files of `tests/invariants/` in several processes, D-406) fits in without reshaping it. The wish behind this request is that every other change waits less, so balance the parts by time. Timing of the last full CI run is in the task, *Context*: the directory `tests/invariants` alone took 351 s. Whether this first request already needs to divide that directory between machines is your judgment; the acceptance limit of 7 minutes holds for the whole task, not for this request. Name in the report the time you expect for each part and why.

Acceptance criterion on test counts: the orchestrator compares, on GitHub, the parts with one full unsplit `npm test` (number of tests, of skipped tests, list of files). It will add and later remove a temporary workflow file of its own for that; you add none. So that the comparison is possible, say in the report where in the log of a part its test count, skip count and files can be read; if a log does not name the files a part ran, make the part print them.

Guarded tests you may change in content: `tests/quality/test_ci_workflow.py`, `tests/quality/test_test_gate.py`, `tests/quality/gate_fixture.py`. No other existing test changes in content; new cases may be added.

Trust boundary: `.github/workflows/tests.yml`. Keep the event `pull_request`, a token that only reads, no secret, no text of the request in a command, actions at commits, and no step that lets a red run pass.

## What to read

- Product: `AGENTS.md`, `guidelines/coding.md`, `guidelines/coding-python-script.md`, `guidelines/testing.md` (whole).
- `foundations/decisions.md`: D-77, D-83, D-94, D-390, D-405, D-406, D-413, D-690, and what they link that bears on your change.
- `foundations/invariants.md`: focused-test-execution, node-test-selection, mutation-test-selection, gate-docker-start-waits-once.
- `foundations/part_map.md`: parts build-tools, agent-workflow, test-helpers.
- Code: `scripts/test.py`, `scripts/docker_gate.py`, `scripts/test-node-file.mjs`, `package.json`, `.github/workflows/tests.yml`, the three guarded tests, `.the-way/gate/run_tests.py` (pinned, must not change).

Numbers of new decisions: D-950 to D-969 only.

## Commits

Commit by path (`git add <paths>`), never `git add -A` or `.`; messages in English in the repository's style (type, gitmoji code, text); end each with no attribution lines beyond what the repository's commits carry. Do not push.

## The computer is nearly out of memory

- Before every run of tests or a build, check free RAM in PowerShell: `[math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB,1)`. Run only at 5 GB or more; otherwise wait and check again.
- At most 2 processes of Node tests and Python tests at once: `node --test --test-concurrency=2` for several files, `--jobs 2` for the Python runner, no other test run beside one that is running.
- Never run the full gate locally (`npm test` without a part or file, and no part of it that amounts to a whole suite). Focused runs only; CI on the request is the gate.
- No time measurement of the invariant tests and no `progression` measurement.
- `npm ci` in the worktree is needed before Node runs.

## Questions

Return questions to the orchestrator; never ask the human.
