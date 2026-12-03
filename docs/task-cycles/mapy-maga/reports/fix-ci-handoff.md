# Handoff — fix of the red CI run, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`, HEAD `9f0f3aa0`, from which your fix's range runs.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "the fix of a review's findings", the findings being the red CI run's. Read it whole; read a file it names only when the step or variant that names it comes.
- The findings: `.runs/task-cycles/mapy-maga/reports/ci-findings.md`. Fix both failures: the change added the map Pustkowie, which Las opens, and the end-of-run window's tests do not expect its button. No assertion is weakened, no case removed.
- Look for other tests that carry the same stale expectation and that the CI could not show: tests of the Python directories that list the game's maps, the maps a map opens, or the texts of the buttons „Otwarte: …” (search `tests/` by the names of the maps and by the texts), and run each such file with `npm test -- <file>`.
- The task: `.runs/task-cycles/mapy-maga/task.md` (*To do* 1 and 2); guidelines `guidelines/coding.md`, `guidelines/testing.md`.

## Answers of the two questions at start

- Trust boundary: yes in the task; this fix should touch no boundary file.
- Irreversible operation: no.

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/fix-ci/`.
- Report: `.runs/task-cycles/mapy-maga/reports/fix-ci-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, with each check's command and exit code, the result of each failing test on your base, the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return your status, your commits, a one-line check result and the report's path. Finish or stop any background work of your own before you return.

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

## A rule of this session

Never run `npm test` without a file, or a whole directory of tests: the full gate runs in CI on the request, and the human's day advisor gives its signal. A focused test runs with `npm test -- <one file>`.
