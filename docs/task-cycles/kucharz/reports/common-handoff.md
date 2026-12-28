# Common part of every handoff of this cycle

The person who requested this cycle (Mariusz) delegated intermediate choices to the orchestrator. Your questions go to the orchestrator: return them; never ask a human.

Task worktree: the task worktree (branch task/kucharz). The-way lies there in `.the-way/`. Frozen task: `docs/task-cycles/kucharz/task.md`. Base commit: e3bcef95 (main with the work at the camp, PR 284, and the craftsman's furnace, PR 283). The other files of `docs/task-cycles/kucharz/` are not yours to read unless your handoff names them.

Trust boundary: yes — saved game state entering through `src/browser/sim/saved-game.ts`, `carried-*.ts`, `document-checks.ts`, `program-check.ts`, and new files under `assets/sprites/**` and `assets/icons/**`. Irreversible operation: none.

## Running commands on this computer (binding, set by the human)

- Before every test run and every build check that at least 5 GB of memory is free.
- Run `tests/quality`, `npm ci` and any larger batch of tests always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Until further notice: run tests in 2 processes with the default threshold of heavy.py (5 GB); do NOT use `heavy.py --free 10` (another program holds 9 GB and the queue would stall).
- Wait for a result with a loop that checks for it, never with a fixed sleep.
- Do not run the full gate (`npm test`) locally; CI on the pull request is the gate.
- A script that breaks code to check that a test catches it runs one at a time, through the queue, with a memory limit.
- A browser: one at a time, only with at least 6 GB free, headless.
- Another Claude session (branch task/rzeczy-z-pieca) works in this repository at the same time: never write into its worktree.

## Working copies (copied from the cycle's skill, word for word)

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


## The report file

The report file at the path your handoff names is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it, the case a general note against report files leaves open.
