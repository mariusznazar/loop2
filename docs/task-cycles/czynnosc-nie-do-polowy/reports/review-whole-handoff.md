# Handoff: reviewer of the whole change

You act on the delegation of the person who requested this task cycle. You made none of this change. Your method: `.the-way/task-cycle/review/SKILL.md`. Read-only: you change no tracked file.

- Worktree (work from its root): `the task's worktree`, branch `task/czynnosc-nie-do-polowy`.
- Range to review: `090605bd1..fe91478d3` (the whole change).
- Frozen task, read it whole: `.runs/task-cycles/czynnosc-nie-do-polowy/task.md`. No spec, no plan.
- Author's report: `.runs/task-cycles/czynnosc-nie-do-polowy/reports/author-report.md`; the comparison script, its results and the list of `sweep` commands stand beside it.
- Your directory for working copies: `.runs/review-whole/`. Report: `.runs/task-cycles/czynnosc-nie-do-polowy/reports/review-whole-report.md`; it is the input of the cycle's scripts, so write it as a file.
- Other files of the record directory are not yours to read.
- You select your own foundation and guidelines by the parts of the change.

## Answers of the start
- Trust boundary: yes. `src/browser/sim/saved-game.ts` and `program-check.ts` take in a saved game: check crafted input there.
- Irreversible operation: no.

## Settled by the orchestrator
- The full measurement before the change is GitHub run 52549859050 and is not counted again (the human's instruction). The one after is ordered on GitHub on `fe91478d3`; the orchestrator compares them.
- `main` has moved since the base (other tasks changed map temperatures). The orchestrator merges it once, after your review. Review the range above, not `main`.

## Limits of this computer (binding)
- At least 5 GB of memory free before every test run and build; tests in 2 processes at most.
- `tests/quality`, `npm ci` and larger batches of tests run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. Wait with a loop that checks for the result, never a fixed sleep.
- Break code on purpose only with the test that is to detect it. Do not run the full gate (`npm test`): CI on the request is the gate.
- At most one browser, with at least 6 GB free, headless.

## Working copies
An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

## Return
The report's first line, one line of check results, the report's path. Questions go to the orchestrator.
