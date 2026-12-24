# Handoff: review of the merge of the target branch

- Worktree (your root): ``, branch `task/podpowiedzi-bledow-programu`, head 0f3a5934.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it. Read-only. This is the review of the reconciliation with the target branch: commit 0f3a5934, parents 9d5f56ba (the task) and 7f8cd661 (`origin/main`). Git merged without a conflict; `saved-game.ts`, `stryker.config.json` and `tests/sim/data.test.mjs` were merged by Git from both sides.
- The question: do the two sides still hold together? The task: `.runs/task-cycles/podpowiedzi-bledow-programu/task.md`; its change is `git diff 6f6a61a5..9d5f56ba`. What main brought: `git diff 6f6a61a5..7f8cd661` (landscapes, hours and weather of maps, movements of doings and of gathering, small screen fixes, tests split between machines in CI). Read the foundation entries the merge brought that bear on the parts the task touches (the program editor, the run screen, the game state and its save, the tutorial). Check among others: the save version and what main added to the saved state; new tests of main against the task's marks and advice (layout, phone, reduced motion); the mutation-test list; the size limits of files both sides changed.
- Run the affected checks on the head, you being the agent that runs them: `npm ci` through the queue if the merge changed the lock file, `npm run build`, `npm run typecheck`, `tests/quality` and `tests/invariants` whole, and the Node tests of the areas both sides touch, `tests/browser/screen-layout.test.mjs` among them. Heavy commands through `python a place in the main checkout -- <command>`; the tests of `tests/sim` in groups of at most 3 processes, all of them, since the merge changes the simulation.
- Trust boundary: yes, `saved-game.ts`. Irreversible operation: no.
- Your working-copy directory: `.runs/review-merge/`; leave `.runs/measure/` alone.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/review-merge-report.md`.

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
