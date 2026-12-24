# Handoff — author, second part

You make the whole change as the one author, under the delegation of the human who started this task cycle. Method: read `.the-way/task-cycle/change/SKILL.md` whole and take the row "the whole change as the one author". For the foundation step read `.the-way/task-cycle/skill/foundation_step.md` whole. You have no skill tool: read every method by its path.

## Where

- Worktree (your root, work only here): `the task's worktree`
- Branch `task/szybsze-sprawdzenia`, base `9f486ffc63369bba87bce949ba6515ad59b9a77b` (`main` with the merge of pull request 250, which made the first part of the task; do not redo it)
- Frozen task: `.runs/task-cycles/szybsze-sprawdzenia/task.md` — read it whole. No spec, no plan.
- Your directory for working copies: `.runs/author/`
- Your report: `.runs/task-cycles/szybsze-sprawdzenia/reports/author-report.md`; the cycle's scripts read it (`task-cycle/remarks_check.py`), so writing that file is required.
- `cycle.md` and other agents' files in the record directory are not yours to read.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in."

## What this part owes

Work in this order: *To do* 5 (the previews' tests), then 3, then 4 and 6; write the code and the tests first. The whole part goes in one request.

*To do* 3, 4, 5, 6 and the rest of 7 (the "Timing" section of both copies of the `loop2-balance` skill, and any description the change makes untrue), and *Settlements to record* row 3. *To do* 1, 2 and rows 1, 2 are made.

- *To do* 3: on GitHub the slowest part is part 1, `tests/invariants` alone (7 to 8.5 min from machine start); the task asks for at most 7 min for the whole wait, so the processes must pay there too. Its acceptance (locally at least 2 times shorter) is measured later by the orchestrator, on a signal of the human; make the measurement possible with one command each, before and after, and name both commands in the report.
- *To do* 4: the proof that the result is identical is a pair of full `progression` measurements that the orchestrator runs later on a signal of the human; do not run them. Prove it yourself with small focused cases, and give in the report the exact command of the full measurement (with `--out` and `--jobs`) to run on the base and on your head.
- *To do* 4 also: the "Timing" section needs the time of a full measurement and its conditions, which does not exist until that measurement. Leave that number for after it, and say in the report the exact place to fill.
- *To do* 6: confirm the cause by running StrykerJS itself before mending. The run is heavy: through the shared queue, with `--concurrency 2` or less. The acceptance run is one small function of `src/browser/sim/` with the project's settings.

Out of scope: `src/`, the content of existing tests other than the three guarded ones of the task, and speeding StrykerJS up.

## What to read

- Product: `AGENTS.md`, `guidelines/coding.md` and the coding guidelines of the kinds of files you change, `guidelines/testing.md`.
- `foundations/decisions.md`: D-77, D-83, D-94, D-199, D-390, D-405, D-406, D-429, D-448, D-483, D-562, D-950, and what they link that bears on your change.
- `foundations/invariants.md`: gate-parts, focused-test-execution, node-test-selection, mutation-test-selection, gate-docker-start-waits-once, and those of the balance instrument.
- `foundations/part_map.md`: the parts your files belong to.

Numbers of new decisions: D-951 to D-969 only.

## Commits

Commit by path, never `git add -A` or `.`; messages in English in the repository's style. One commit or more per item. Do not push.

## The computer is nearly out of memory

- Before every run of tests or a build, check free RAM in PowerShell: `[math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB,1)`. Run only at 5 GB or more.
- At most 2 processes of Node tests and Python tests at once (`node --test --test-concurrency=2`, `--jobs 2`), whatever default you give the new setting: set it to 2 or less in your own runs.
- Memory-heavy commands (tests of `tests/quality`, typecheck, build, `npm ci`, larger batches, StrykerJS) go in the background through the queue all loop2 sessions share: `python .runs/heavy/heavy.py -- <command> [args...]`. A single light test file and the browser do not.
- Never the full gate locally, no whole suite of `tests/invariants` as a measurement, no time measurement of the invariant tests, no full `progression` measurement.

## Questions

Return questions to the orchestrator; never ask the human.
