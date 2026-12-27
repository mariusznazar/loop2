# Handoff — the review of the whole change, task nieobecnosc-razem

The person who requested this cycle delegated the intermediate choices to the orchestrator. Never present an answer as that person's approval.

- Worktree (work from its root, never cd to the main checkout): the task's worktree
- Method: .the-way/task-cycle/review/SKILL.md (read it whole). No skill tool: read methods as files. You made none of this change.
- Range: 7f5d665880ca9d8818600aa72b07c5dc7f5e9719..306f1e11 on task/nieobecnosc-razem
- Frozen task (read whole): .runs/task-cycles/nieobecnosc-razem/task.md. No spec, no plan, one author without slices.
- The author's report: .runs/task-cycles/nieobecnosc-razem/reports/author-report.md, with the scripts and outputs beside it that it names. The other files of the record directory are not yours to read.
- Cycle answers: no trust boundary touched; no irreversible operation; no open design choice (the way of computing was the author's). Another cycle (the furnace task) runs in parallel: the change must keep the saved game's shape and SAVED_GAME_VERSION, not tidy types.ts, saved-game.ts or run.ts, and change in invariants.md only catch-up-state.
- You select the foundation entries and guidelines yourself, by the parts of the change.
- The request will quote the author's measurement tables; say where a claim of them is unsupported by the scripts. Re-running the whole measurement is not needed; a spot check is enough, and only when the queue of heavy.py is empty.
- Directory for your working copies: .runs/review-whole/
- Report path: .runs/task-cycles/nieobecnosc-razem/reports/review-whole-report.md. That file is an input of the cycle's script task-cycle/remarks_check.py, so write it as a file.

## This computer (the human's rules for this cycle)

- Before every test run or build check that at least 5 GB of memory is free. Run tests in 6 processes when at least 10 GB is free (then use heavy.py --free 10), otherwise in 2.
- tests/quality, npm ci, mutation testing and larger batches of tests always run in the background through the shared queue: python .runs/heavy/heavy.py [--free 10] -- <command>. Wait for the result with a loop that checks for it, not with a fixed sleep.
- Do not run the full gate (the whole `npm test`) locally; CI on the pull request covers it.
- One browser at a time, headless, with at least 6 GB free.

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
