# Handoff: fix of the findings of the review of correction 1

The person who requested this cycle delegated intermediate choices to the orchestrator; nothing here is that person's approval.

- Worktree (your root): ``, branch `task/podpowiedzi-bledow-programu`, head 581a45c1.
- Method: `.the-way/task-cycle/change/SKILL.md` and `.the-way/task-cycle/review/fix.md`, as a fix. Read `guidelines/coding.md`, `guidelines/coding-content-data.md` and, for the test list, the invariant `mutation-test-selection`.
- Findings: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/correction-1-findings.md` (C1, C2, C3). This is the one fix of this round: each gate check you touch must pass when you return.
- C1: the look D-811 gives stays; reword D-811 or relate it to D-47 only by the method of `.the-way/elements/decisions/skill/SKILL.md`, read as a file, and only where the word needs it. Leave the invariant and its test alone. Check in the browser that the focused row keeps its focus ring while set apart (the reviewer's probe `reports/review-correction-1-focus.test.mjs` shows how).
- C3: the texts on the screen do not change.
- Before you return, run the whole of `tests/quality` and `tests/invariants` through the queue `python a place in the main checkout -- <command>` (they are the parts of the gate the earlier agents skipped); a failure that is also on the base 6f6a61a5 or that needs a tool this computer lacks is reported, not fixed.
- Frozen task: `.runs/task-cycles/podpowiedzi-bledow-programu/task.md`.
- Every file you write takes its full path under the worktree.
- Your working-copy directory: `.runs/fix-correction-1/`; leave `.runs/measure/` alone.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/fix-correction-1-report.md`.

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
