# Handoff: fix of the findings of the review of the whole change

The person who requested this cycle delegated intermediate choices to the orchestrator; nothing here is that person's approval.

- Worktree (your root): `the task's worktree`, branch `task/podpowiedzi-bledow-programu`, head 85bbb507.
- Method: `.the-way/task-cycle/change/SKILL.md` and `.the-way/task-cycle/review/fix.md`, as a fix.
- Findings: `reports/whole-findings.md` under `.runs/task-cycles/podpowiedzi-bledow-programu/`. Fix W1 and each Minor one. One you hold wrong, or that no change within the task can fix, you answer with evidence and name under **Defects left uncorrected**.
- W1: its failing test first, a case at the failing distance in the layout test in the real browser (`tests/browser/screen-layout.test.mjs`); the reviewer's probe `reports/review-whole-probe.test.mjs` shows the case. Walk it in Chromium at 360 x 740 and 1280 x 720, headless, one browser, only when at least 6 GB of memory are free.
- m7 writes the decision log: only by the method of `.the-way/elements/decisions/skill/SKILL.md`, read as a file.
- m3: the task gives the words („oba połączone „i””); you may add round brackets around a condition that is a list joined with „lub”, as the row writes it (D-288), without changing those words.
- Frozen task: `.runs/task-cycles/podpowiedzi-bledow-programu/task.md`.
- Every file you write takes its full path under the worktree.
- Your working-copy directory: `.runs/fix-whole/`; leave `.runs/measure/` alone.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/fix-whole-report.md`.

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
- Heavy commands (tests/quality, typecheck, build, npm ci, larger batches of tests) run through the machine-wide queue, in the background: `python the heavy-command queue script of the main checkout -- <command>`; it waits for its turn and 5 GB free and returns the command's exit code. A single test file and the browser do not go through it.
- A browser: one at a time, only when at least 6 GB of memory are free, headless.
- Tasks 11 and 8 of project 3 run in parallel in other sessions (new actions, new creature effects, the save version). Do not prepare for their code; take the save version from `main` as it is now.
- New decisions of this task get numbers D-810 to D-829.
- Never `git stash`.

A question of yours comes back to the orchestrator as your return status; do not ask the human.
Do not read `cycle.md` or the other files of `.runs/task-cycles/podpowiedzi-bledow-programu/` that this handoff does not name.
The report file you write is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it at the path given.
