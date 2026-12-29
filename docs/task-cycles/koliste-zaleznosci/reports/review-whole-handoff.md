# Handoff — review of the whole change

- Delegation: the user handed this cycle to the orchestrator. You did not make this change.
- Worktree: . — branch task/koliste-zaleznosci.
- Method: .the-way/task-cycle/review/SKILL.md, the review of the whole change.
- Range: 5758819d9..0aa61ca9f.
- Frozen task (read whole): .runs/task-cycles/koliste-zaleznosci/task.md. No spec, no plan, no slices.
- Author's report: .runs/task-cycles/koliste-zaleznosci/reports/author-report.md (and the files of reports/ it names). Do not read cycle.md or other files of the record.
- Trust boundary: the change touches files of the simulation's boundary (saved-game.ts, carried-*.ts), import lines only as the author states; check crafted input there is handled as before.
- Irreversible operation: none.
- You select your own foundation and guidelines.
- Known, not the change's: on the base, D-1023 stands twice and foundation_check.py reports 22 errors; main has since fixed it (PR 295) and the orchestrator merges main later.
- Decision number D-1040 was given to avoid a clash with a parallel session.
- The full progression measurements on GitHub (before and after) are the orchestrator's and still running; do not order them.
- D-94: run StrykerJS only if you find that the change alters a rule of the game.
- Working-copy directory: .runs/review-whole/. Report: .runs/task-cycles/koliste-zaleznosci/reports/review-whole-report.md (input of task-cycle/remarks_check.py).

## Rules of this computer (binding)
Before every test run and build check that at least 5 GB of memory is free. Tests in 2 processes. tests/quality, npm ci and larger test batches, sweeps and builds always in the background through the queue: python .runs/heavy/heavy.py -- <command>. Wait with a loop that checks for the result, not a fixed sleep. Do not run the whole gate (npm test). Break code on purpose only with the one test meant to catch it. No browser is needed.

## Working copies (word for word)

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
removal on the directory the shell stands in.
