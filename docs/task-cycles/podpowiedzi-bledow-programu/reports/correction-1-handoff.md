# Handoff: correction 1 after the blocked request

The decisions on the request were written by the day advisor, an AI session, in the name of the person who requested the cycle, who has not confirmed them; they bind this correction.

- Worktree (your root): ``, branch `task/podpowiedzi-bledow-programu`, head 7764ccdf.
- Method: `.the-way/task-cycle/change/SKILL.md`, a correction; the remarks stand in place of a findings file.
- Remarks: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/correction-1-remarks.md`. The findings F1, F2, F3 they name stand in `reports/review-whole-fix-report.md`.
- Your part: remarks 1, 2, 3 and 5. Remarks 4, 6 and 7 are not yours.
- Remark 1: take back the change of `nextShared` that holds the advice (commit cc175d1a, with what only it needed: the report of the panel, its test file), keeping the other fixes; add a case that compares the condition in the text of the step with that of the marked rule. The smaller flaw that returns stays.
- Remark 3: the rationale of D-93 in `foundations/decisions.md`, by the method of `.the-way/elements/decisions/skill/SKILL.md` read as a file.
- Remark 2: run `npx eslint` and `npx prettier --check` on every code file the branch changes against 6f6a61a5, and fix what they report.
- Also in your correction, the two Minor findings of the report that touch what you edit: f1 (the wrong citation of D-811 in the layout test).
- Remark 5, after the fixes, in the running game (`.claude/skills/loop2-play/SKILL.md`), headless Chromium, one browser, only when at least 6 GB of memory are free (wait with a bounded wait, never lower it): (a) a program with three rules of one condition at the start of a group, then another with three at the end: close the editing each time and read the advice; (b) drag a rule so that three neighbours share a condition and see that no advice appears; (c) with a mark standing, buy a branch that lifts the limit it names and see the mark go after the map run ends; also the mark going after another character takes the program; (d) the first case on Programy at 360 px. A made game state is allowed. Give each case its verdict or the reason it stayed unchecked. Fix a fault of this change that the walk finds, its failing test first; name one outside the task without fixing it.
- Frozen task: `.runs/task-cycles/podpowiedzi-bledow-programu/task.md`.
- Every file you write takes its full path under the worktree.
- Your working-copy directory: `.runs/correction-1/`; leave `.runs/measure/` alone.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/correction-1-report.md`.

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
