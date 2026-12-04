# Handoff — executor of slice 31 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`. Base of your slice: `bf3eee46`; the head now: `bf3eee46d112988d60a0589def7d5fdb1424fada`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it. Your variant, in the words of its table: "a slice, or the retry of a slice".
- Boundary: slice 31 alone, as its section below gives it. Commit on the task branch, files by path. Do not start another slice.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- Answers of the start of the cycle: trust boundary — yes for the task (none for this slice); irreversible operation — no.

## Your section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 31 — Every changed file in the format and lint of the repository

- **Goal:** Every file the change adds or changes since `81bfa931` passes the repository's formatters and linters as the gate runs them, Prettier for TypeScript and JavaScript and Ruff for Python, with no change of what any test checks and no change but layout and what a linter asks. At slice 16 the nine files of *Change* stood unformatted; a further file of the range that a check names is formatted too and reported. The files `tests/sim/catalog-food-fire.test.mjs`, `tests/sim/catalog-maps.test.mjs`, `tests/view/chronicle.test.mjs` and `tests/view/program-editor.test.mjs` stood unformatted at slice 21.
- **Change:** `tests/sim/actions.test.mjs` · `tests/sim/catalog-food-fire.test.mjs` · `tests/sim/catalog-maps.test.mjs` · `tests/sim/data.test.mjs` · `tests/sim/saved-game.test.mjs` · `tests/sim/tree-entry.test.mjs` · `tests/view/chronicle.test.mjs` · `tests/view/icons.test.mjs` · `tests/view/program-editor.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/quality/test_quality_invariants.py` · `npx prettier --check` on every TypeScript and JavaScript file of the range · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 30

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

none

Files:

- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)

## State at the dispatch

- Every other slice is made. At your base, `npx prettier --check` over the 104 TypeScript and JavaScript files of the range `81bfa931..HEAD` names three files: `tests/sim/catalog-food-fire.test.mjs`, `tests/sim/catalog-maps.test.mjs` and `tests/view/chronicle.test.mjs`. The other files of your *Change* need nothing unless a check names them.
- Let the formatter rewrite the files; do not reformat by hand, and do not read a file whole to format it. After formatting, run each test file you changed.

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run the focused checks of your section and what your method needs.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.
- Dependencies are installed in the worktree.

## Working copies

Your directory for working copies is `.runs/executor-31/` of the worktree. The rule, word for word:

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

## Report

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-31-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, your commits, a one-line check result and the path of the report.
