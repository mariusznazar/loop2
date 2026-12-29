# Handoff — review of the return step and of the merge of the target branch (review-change)

## Delegation
The person who requested this cycle delegated intermediate choices to the orchestrator. Ask the orchestrator in your return. You are read-only on the tracked files; you made none of this.

## What you review
Worktree (your working root): `the worktree of the task`. Method: `.the-way/task-cycle/review/SKILL.md`, read whole.
1. **The return step**: range `0b374c7a8..26d390ef9`, against the task and the entries it writes or corrects (D-469, D-476).
2. **The merge with the target branch**: the merge commit at HEAD (`git log -1`), which brought `origin/main` (PR 302, the large map view; PR 303, tests ordered by hand) into the task branch with no conflict; `foundations/decisions.md` was changed by both sides. The question: do the two sides still hold together? The entries the merge brought in that bear on the parts the change touches: D-1100 and the others `git diff f3b324a5b..origin/main -- foundations/` shows.

- Frozen task: `.runs/task-cycles/latarenka-na-uzycia/task.md`. Report of the return step: `.runs/task-cycles/latarenka-na-uzycia/reports/return-report.md`.
- Trust boundary: the merge changes no reader of saved games unless you find otherwise.

## Resource rules (shared computer; binding)
Before every test run or build check at least 5 GB of free memory. Tests in 2 processes. Wait with a loop or the notification, never a fixed sleep. Larger batches of tests, `tests/quality` and `npm ci` only in the background through `python .runs/heavy/heavy.py of the main checkout -- <command>`. Do not run the full gate (`npm test`); CI does. Run only the checks the two questions need.

## Working copies
Your directory: `.runs/review-return/`.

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

## Records not yours
`cycle.md` and other files of `.runs/task-cycles/latarenka-na-uzycia/` besides those named here are not yours to read.

## Report
Write your full report to `.runs/task-cycles/latarenka-na-uzycia/reports/review-return-report.md` (input of the cycle's scripts, so writing that file is required). Return only the first line (`PASS <sha>` / `FAIL <sha>` / `questions`), a one-line check result and the report path.
