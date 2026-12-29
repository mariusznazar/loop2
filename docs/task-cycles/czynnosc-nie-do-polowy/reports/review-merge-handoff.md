# Handoff: reviewer of the merge of the target branch

You made none of this change. Method: `.the-way/task-cycle/review/SKILL.md`. Read-only.

- Worktree: `the task's worktree`, head: the merge commit (`git rev-parse HEAD`), its first parent `8efc3ff6e`, its second `origin/main` (PR 297, 298, 299).
- Question: do the two sides still hold together? One conflict was resolved, a doc comment in `src/browser/sim/cooking.ts`. Look at the merge's result against both parents, for the parts the task changed (`simulation`, and the import lines of `browser-view`): a new action, condition or name that main brought and that our places, lists, tables, comments or guidelines now answer wrongly or state falsely.
- Task: `.runs/task-cycles/czynnosc-nie-do-polowy/task.md`. Foundation entries main brought that bear on the parts: select them from `git diff 090605bd1 origin/main -- foundations guidelines` (they concern map temperatures, the game's own icons with a `plate` field on actions, and test recipes).
- Trust boundary: yes, `saved-game.ts`. Irreversible operation: no.
- Already run on the merged tree: type checks of the simulation and the browser, `test_new_mechanic_entries.py`, the camp, cook, waited-things, content-identifiers and saved-game-moves tests (216 pass), both the-way checks. CI on the request runs everything.
- Report: `.runs/task-cycles/czynnosc-nie-do-polowy/reports/review-merge-report.md`, first line `PASS <sha>` or `FAIL <sha>`; write it as a file.
- Your directory for working copies: `.runs/review-merge/`.
- Limits of this computer: 5 GB free before any test or build, 2 processes, no full gate, larger batches through `python .runs/heavy/heavy.py -- <command>` in the background.

## Working copies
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

## Return
The report's first line, one line of checks, the report's path.
