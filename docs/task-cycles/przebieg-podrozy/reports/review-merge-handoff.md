# Handoff: review of the merge of the target branch

You made none of this change. Method: `.the-way/task-cycle/review/SKILL.md`, read whole.

- **Worktree:** `the task's worktree`.
- **What to review:** the merge commit `c918c152e` (parents `7930d9bb3`, the task branch, and
  `396d8ab68`, `origin/main` with PR 330). **Do the two sides still hold together?** The task branch
  lets a character go on a journey, which runs the minute of a map run on the world of a journey.
  PR 330 gathered the rules of the carcass, the defence turn and the map recipe (`dressing.ts`,
  `map-loot.ts`, `map-recipe.ts`, `combat.ts`, `fault-marks.ts`, `rule-faults.ts`, `run-readouts.ts`,
  `game.ts`, `loot.ts`, `understanding.ts`, `view/status-row.ts`). One file conflicted, `game.ts`.
- PR 330 brought no entry of the foundation; it added rows to `guidelines/coding-simulation-module.md`.
  Entries of the foundation that bear on the parts the change touches and may matter to the merge:
  D-71, D-200, D-1010, D-1160, D-1166.
- **Frozen task:** `.runs/task-cycles/przebieg-podrozy/task.md`.
- **Report of the merge:** `.runs/task-cycles/przebieg-podrozy/reports/author-merge-report.md`.
- **Report path:** `.runs/task-cycles/przebieg-podrozy/reports/review-merge-report.md`, written as a file.
- Your directory: `.runs/review-merge/`.
- **Trust boundary: yes** (the saved game, version 49); **irreversible operation: no.**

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

Do not run `git submodule deinit` in a working copy: it changes the configuration every worktree shares.

## Limits on this computer (binding)

The whole suite runs on GitHub on the request. Do not run it, `tests/sim`, `tests/view` or the full
gate locally; run only the test files that concern a point you check. Check 5 GB of free memory before
a test run or build; tests in 2 processes; `tests/quality`, `npm ci` and larger batches through
`python .runs/heavy/heavy.py -- <command>` in the background; wait with a loop.
