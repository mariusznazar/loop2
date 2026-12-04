# Handoff — executor of slice 32 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`. Base of your slice: `c9a49db0`; the head now: `c9a49db001620212c2a3acdc95f1d5e220cf2744`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it. Your variant, in the words of its table: "a slice, or the retry of a slice".
- Boundary: slice 32 alone, as its section below gives it. Commit on the task branch, files by path. Do not start another slice.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- Answers of the start of the cycle: trust boundary — yes for the task (none for this slice); irreversible operation — no.

## Your section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 32 — The tests of the gear in the simulation follow the catalog

- **Goal:** Besides them below, two cases of `tests/sim/combat.test.mjs` (the targets of the strike without the knives and the spear), one of `tests/sim/pressure.test.mjs` (the targets of „Ucisk” without the poultice) and one of `tests/sim/actions.test.mjs` (the targets of „Napraw” as the club alone) fail since earlier slices added items and weapons, and this slice makes them pass with the lists of the data. Three tests of the simulation fail since the items of this change were added, on the base of slice 21 too, and this slice makes them pass with the items of the data, each case checking what it checked: in `tests/sim/gear-state.test.mjs` the case of what fits the main hand and that nothing fits the other slots (every slot now has an item that fits it; where the case holds a clause on a slot nothing fits, it keeps it on data made for the case, with `tests/sim/unfitted-fixture.mjs`), in `tests/sim/gear-wear.test.mjs` the case of the targets of „Załóż”, and in `tests/sim/gear-combat-wear.test.mjs` the case of the gear and the backpack the turns of „Załóż” leave.
- **Change:** `tests/sim/gear-state.test.mjs` · `tests/sim/gear-wear.test.mjs` · `tests/sim/gear-combat-wear.test.mjs` · `tests/sim/combat.test.mjs` · `tests/sim/pressure.test.mjs` · `tests/sim/actions.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `foundations/part_map.md:34-65` simulation · `tests/sim/unfitted-fixture.mjs`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/gear-state.test.mjs` · `npm test -- tests/sim/gear-wear.test.mjs` · `npm test -- tests/sim/gear-combat-wear.test.mjs` · `npm test -- tests/sim/combat.test.mjs` · `npm test -- tests/sim/pressure.test.mjs` · `npm test -- tests/sim/actions.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 30

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- simulation: `foundations/part_map.md:34-65`

Files:

- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `tests/sim/unfitted-fixture.mjs` (whole)

## State at the dispatch

- Every item, rule and screen of the catalog is made (slices 1–30). On your base the cases your section names fail; `tests/view/gear-editor.test.mjs`, `program-editor.test.mjs` and `repair-pick.test.mjs` belong to the next slice.

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run the focused checks of your section and what your method needs.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.
- Dependencies are installed in the worktree.

## Working copies

Your directory for working copies is `.runs/executor-32/` of the worktree. The rule, word for word:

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

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-32-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, your commits, a one-line check result and the path of the report.
