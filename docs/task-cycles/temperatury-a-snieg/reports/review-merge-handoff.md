# Handoff: review of the reconciliation with the target branch

You review a merge in a the-way task cycle; you made none of it.

- **Worktree (work from its root):** `the task's worktree`, branch `task/temperatury-a-snieg`.
- **Method:** `.the-way/task-cycle/review/SKILL.md`, the review of the reconciliation with the target branch.
- **Range:** the merge commit `93798ceb0` (first parent `f289e2c7b`, the reviewed head of the task; second parent `090605bd1`, `origin/main`). It merged without conflicts. Both sides changed `foundations/decisions.md`, `tests/sim/judging-record.test.mjs` and `tests/sim/loop.test.mjs`.
- **Question:** do the two sides still hold together? Main brought the end of the import cycles of the simulation (functions moved into new files, a new test `tests/sim/import-cycles.test.mjs`). The task changed how a body cools and the maps' temperatures.
- **Foundation entries in play:** D-58, D-387, D-388, D-1029, and whatever entries of the decision log main brought in that name the parts the task touches.
- **Guidelines:** `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/testing.md`.
- **Checks to run:** `tests/sim/import-cycles.test.mjs`, the two test files both sides changed, `tests/sim/cooling.test.mjs`, `tests/sim/body.test.mjs`, `tests/sim/data.test.mjs`, the typecheck, `foundation_check.py`.
- **Report path:** `.runs/task-cycles/temperatury-a-snieg/reports/review-merge-report.md`, a file the cycle's scripts read. **Your directory for working copies:** `.runs/review-merge/`.

## How to run things (from the human, word for word)

„przed każdymi testami i budowaniem sprawdź, że wolne jest co najmniej 5 GB, testy w 2 procesach, na wynik czekaj pętlą, nie stałym sleep, a tests/quality, npm ci i większe paczki testów, także u podagentów, zawsze w tle przez wspólną kolejkę: python .runs/heavy/heavy.py -- <polecenie>, psucie kodu na próbę uruchamiaj tylko z testem, który ma je wykryć, pełnej bramki lokalnie nie uruchamiaj, wystarczy CI na PR”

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

