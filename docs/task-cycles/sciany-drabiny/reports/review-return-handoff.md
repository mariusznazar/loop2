# Handoff — reviewer of the return step (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (do not change it): the task's worktree, branch task/sciany-drabiny. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/review/SKILL.md`, read whole; you made none of this change. What you review: the commits of the return step, range 0ed0dc3000e1cb6e549a7b9351c6fb2df07f2add..5710141582cd86e1b13dbf8c38a41c98ff0f9889 (confirm `git rev-parse HEAD`), against the task and the foundation entries the return step writes or corrects, as section 2 of the method gives for the return step's commits.
- The return step's method and report: `.the-way/task-cycle/skill/return_step.md` and `reports/return-report.md` (in `.runs/task-cycles/sciany-drabiny/`): its table of entries compared and what it corrected, the reworded pairs of examples word for word. The frozen task: `.runs/task-cycles/sciany-drabiny/task.md`. The task's *Decisions in play* and rows of *Settlements to record* and the reports `reports/foundation-report.md`, `foundation-report-2.md` say what the foundation step wrote.
- The changes: the *Verification* of D-290, D-363, D-380, D-484, D-318, D-367, D-64 and D-369 in `foundations/decisions.md` (and *Relations* of D-369), the parameter `capacity` of `pieceList` in `src/browser/sim/saved-game.ts`, the comment of `recordLine` in `src/browser/view/map-lines.ts`, the names and comments of `tests/sim/judging.test.mjs` and `tests/sim/trip.test.mjs`. Check each *Verification* claim against the tests and the code, that no binding sentence changed, that a pair of examples left only names a part no test holds, and that a changed decision is read whole by you where you judge it.
- No run of the product's full gate, nor of every test file of a directory. Focused runs, `foundation_check.py`, `check_instructions.py` and the type check are allowed. Put no file into the session's scratch directory or the system's temporary directory.
- Your directory for working copies: `.runs/review-return/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/review-return-report.md`; the report file is the input of the cycle's scripts, so write it as a file; its first line is `PASS <sha>` or `FAIL <sha>`. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Working copies (copied word for word)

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

## What to return

As the method gives: the report's first line, findings with grades, the checks you ran with command and exit code, **Unread material**, **Searches not found or unclear** (each `none` where nothing), working copies and the report's path.
