# Handoff: review of the whole change — zasada-psucia-kodu

The person who requested this cycle delegated intermediate choices to the orchestrator. Never
label an answer as that person's approval. You did not make this change. Read-only on the branch.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."

- Worktree (your root): `the task's worktree`. Range: `aa9dd939f637ae0971ecff8e305572c20b257370..3aea79d59`.
- Method: `.the-way/task-cycle/review/SKILL.md`.
- Frozen task, read whole: `.runs/task-cycles/zasada-psucia-kodu/task.md`. No spec, no plan, no slices.
- Author's report: `.runs/task-cycles/zasada-psucia-kodu/reports/author-report.md` (with `author-breaks.py`, `author-breaks.txt` beside it). `cycle.md` and other record files are not yours to read.
- Your directory for working copies: `.runs/review-whole/`. Report: `.runs/task-cycles/zasada-psucia-kodu/reports/review-whole-report.md` — it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required.
- Trust boundary: no. Irreversible operation: no. Select your own foundation entries and guidelines.
- Contested point, the author's evidence only: task "Decisions in play" says D-73 stays unchanged, while the change makes D-94 `narrows D-73` and D-73 still lists its departures. Judge it yourself.
- Choice of the cycle, settled by the day's advisor to whom the human directed the cycle's questions (not the human's own decision): the old sentence on moved or weakened tests is removed, and the request will name that a weakened test is then left to the review itself.
- This change alters the rule of the mutation tool itself. Apply to this review the rule as the change states it in `guidelines/testing.md`: the change alters no game rule in `simulation`, only tests, so judge yourself whether a run is called for.

## This computer (binding)

Several sessions work at once. Before each test run or build check that at least 5 GB of memory is free. Tests always in 2 processes (mutation tool: `--concurrency 2`). Larger batches and `tests/quality` go in the background through `python .runs/heavy/heavy.py -- <command>`; never `--free 10`. Wait by completion notification or a loop, not a fixed sleep. No full gate locally (`npm test` without argument): CI runs it. No browser needed. `node_modules` is installed in the worktree.
