# Handoff — executor of slice 33 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`. Base of your slice: `28547726`; the head now: `28547726a337aa0b24b387a998f923d0fa24c103`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it. Your variant, in the words of its table: "a slice, or the retry of a slice".
- Boundary: slice 33 alone, as its section below gives it. Commit on the task branch, files by path. Do not start another slice.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- Answers of the start of the cycle: trust boundary — yes for the task (none for this slice); irreversible operation — no.

## Your section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 33 — The tests of the program editor and the repair pick follow the catalog

- **Goal:** Three view test files fail since the items of this change were added, on the base of slice 21 too, and this slice makes them pass with the items of the data in the order of the data, each case checking what it checked: in `tests/view/gear-editor.test.mjs` the case of the items „Załóż” takes, in `tests/view/program-editor.test.mjs` the cases of a known resource the map lacks, of a second item with a recipe and a healing, and of the pick of the target of „Wytwórz” and „Opatrz”, and in `tests/view/repair-pick.test.mjs` the case of „Uderz” with no price at its cell. A case of these files that fails besides them is named with its result on the base.
- **Change:** `tests/view/gear-editor.test.mjs` · `tests/view/program-editor.test.mjs` · `tests/view/repair-pick.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md` · `foundations/part_map.md:3-32` browser-view · `tests/view/program-editor.test.mjs:1-60` · `tests/view/program-editor.test.mjs:700-800`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/gear-editor.test.mjs` · `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/repair-pick.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 30

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- browser-view: `foundations/part_map.md:3-32`

Files:

- `guidelines/styleguide-browser-view.md` (whole)
- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `tests/view/program-editor.test.mjs:1-60`
- `tests/view/program-editor.test.mjs:700-800`

## State at the dispatch

- Every item, rule and screen of the catalog is made. On your base the cases your section names fail; the tests of the simulation are repaired.

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run the focused checks of your section and what your method needs.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.
- Dependencies are installed in the worktree.

## Working copies

Your directory for working copies is `.runs/executor-33/` of the worktree. The rule, word for word:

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

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-33-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, your commits, a one-line check result and the path of the report.
