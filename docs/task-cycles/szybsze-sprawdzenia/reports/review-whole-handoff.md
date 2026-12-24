# Handoff — review of the whole change, second part

You review the whole change as an agent that made none of it. Method: read `.the-way/task-cycle/review/SKILL.md` whole. You have no skill tool: read every method by its path.

- Worktree (your root): `the task's worktree`
- Range: `9f486ffc63369bba87bce949ba6515ad59b9a77b..a4485859` (the head of the branch)
- Frozen task, read whole: `.runs/task-cycles/szybsze-sprawdzenia/task.md`
- Author's report: `.runs/task-cycles/szybsze-sprawdzenia/reports/author-report.md`, with the author's scripts beside it
- No spec, no plan. Select the foundation and guidelines yourself, by the parts of the change.
- Your report: `.runs/task-cycles/szybsze-sprawdzenia/reports/review-whole-report.md`; the cycle's scripts read it (`task-cycle/remarks_check.py`), so writing that file is required.
- Your directory for working copies: `.runs/review-whole/`
- `cycle.md` and other files of the record directory not named here are not yours to read.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in."

## Scope

This request owes *To do* 3, 4, 5, 6, the rest of 7 and *Settlements to record* row 3; *To do* 1, 2 and rows 1, 2 were merged before (pull request 250). The timed acceptance criteria and the full `progression` pair are measured later by the orchestrator, on a signal of the human; the time of the full measurement in the "Timing" section is filled in after it, and is not a finding before then. `src/` is out of scope.

## The computer is nearly out of memory

Check free RAM before every test or build (PowerShell: `[math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB,1)`), run only at 5 GB or more; at most 2 processes of Node and Python tests at once (`--test-concurrency=2`, `--jobs 2`, `LOOP2_INVARIANT_PROCESSES=2`). Never the full gate, a whole suite of `tests/invariants` or a progression over every map. Tests of `tests/quality`, `npm ci`, StrykerJS and larger batches go in the background through the shared queue `python .runs/heavy/heavy.py -- <command> [args...]`; `npm run build` and `typecheck` go outside it. Return questions to the orchestrator; never ask the human.
