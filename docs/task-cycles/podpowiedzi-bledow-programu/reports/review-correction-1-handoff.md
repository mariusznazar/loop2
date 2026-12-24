# Handoff: review of correction 1

The decisions on the request were written by the day advisor, an AI session, in the name of the person who requested the cycle, who has not confirmed them.

- Worktree (your root): ``, branch `task/podpowiedzi-bledow-programu`.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it. Read-only. This is the review of a correction: range `7764ccdf..581a45c1`, with the remarks in place of a findings file: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/correction-1-remarks.md`.
- The findings the remarks name: `reports/review-whole-fix-report.md`. The correction's report: `reports/correction-1-report.md` (its walk script stands beside it). The whole change you may consult starts at 6f6a61a5; the frozen task is `task.md` beside `reports/`.
- Remark 7 is yours as well, an incomplete reading of the earlier review of the whole change: read each of these decisions of `foundations/decisions.md` whole (binding sentences, rationale, rejected ways) and judge the change 6f6a61a5..581a45c1 against each: D-39, D-93, D-206, D-213, D-279, D-280, D-288, D-296, D-306, D-308, D-310, D-396, D-482, D-499, D-500, D-525, D-528. A break of one of them is a finding of this review, graded as ever, saying which part of the range holds it.
- Trust boundary: none in this range. Irreversible operation: no.
- Your working-copy directory: `.runs/review-correction-1/`; leave `.runs/measure/` alone.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/review-correction-1-report.md`.

## Working copies (word for word from the cycle's skill)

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


## Limits of this cycle, set by the person who requested it

- Work only in this worktree. Other worktrees and the main checkout: read only.
- Node tests in the background, at most 3 processes at once (`node --test --test-concurrency=3 <files>`). Do not run the full gate (`npm test`) locally; CI on the request is the final gate.
- Heavy commands (tests/quality, typecheck, build, npm ci, larger batches of tests) run through the machine-wide queue, in the background: `python a place in the main checkout -- <command>`; it waits for its turn and 5 GB free and returns the command's exit code. A single test file and the browser do not go through it.
- A browser: one at a time, only when at least 6 GB of memory are free, headless.
- Tasks 11 and 8 of project 3 run in parallel in other sessions (new actions, new creature effects, the save version). Do not prepare for their code; take the save version from `main` as it is now.
- New decisions of this task get numbers D-810 to D-829.
- Never `git stash`.

A question of yours comes back to the orchestrator as your return status; do not ask the human.
Do not read `cycle.md` or the other files of `.runs/task-cycles/podpowiedzi-bledow-programu/` that this handoff does not name.
The report file you write is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it at the path given.
