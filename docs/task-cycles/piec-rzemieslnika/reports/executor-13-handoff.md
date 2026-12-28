# Handoff: executor of slice 13

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice 9a928f82c6c49d999ec02ed3d9626205cb2f9087
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-13-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-13/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 13 — the skill „Praca przy piecu” and its three branches with a number

- **Goal:** Names used in every slice: the furnace, „piec”, is `furnace`, its data `FURNACE`; „miecz” is the item `sword`; the skill „Praca przy piecu” is `furnaceWork`; the actions are „Idź — piec” `walkToFurnace`, „Rozpal — piec” `lightFurnace`, „Dołóż do pieca” `feedFurnace`, „Rozdmuchaj — piec” `rekindleFurnace` and „Przekuj” `reforge`; the conditions „Czas palenia pieca” `furnaceLeftBelow` and „Piec tutaj” `awayFromFurnace`; the map „Zbocze — stary piec” is `slopeFurnace`. The skill `furnaceWork`, „Praca przy piecu”, stands after „Wydobycie” and before the spell trees, among the predispositions of the craftsman alone, grown by „Rozpal — piec”, „Dołóż do pieca”, „Wytwórz — miecz”, „Rozdmuchaj — piec” and „Przekuj — miecz”; no other skill grows by any of them. The maker's level bonus of a sword comes from it. The branches stand in the new `data/branches-of-furnace.ts`: „Wprawne kucie” `deftForging` (costs 1, 1, 2; level 1), „Oszczędny ogień” `thriftyFire` (1, 1; level 1) and „Hartowanie” `tempering` (1, 2; level 4); slices 15 and 16 add „Żar pod popiołem” and „Przekucie”, which bring the tree to 14 points against the 9 its levels give. Starting numbers: „Wprawne kucie” takes 4 minutes a rank off the making of the sword and off „Przekuj”; „Oszczędny ogień” adds 5 minutes a rank to each piece of fuel; „Hartowanie” adds 5 blows a rank; the curve of the skill is the nine amounts of „Wydobycie”: 4, 10, 20, 32, 50, 72, 100, 132, 170. „Oszczędny ogień” has an effect of its own kind, so that the campfire's branch does not reach the furnace nor this one the campfire; the 60 minutes of a lighting stay. „Hartowanie” raises the blows of a sword at its making, by the function that raises a piece's number for its own tree. The tree enters the Understanding with „Rozpal — piec”, and `rekindleFurnace` and `reforge` come with the tree. First failing test: a sword made by a craftsman of level 4 with two ranks of „Hartowanie”, and a fuel of a furnace with two ranks of „Oszczędny ogień”. Left failing by slice 7 until this slice: one test each of `tests/sim/action-targets.test.mjs` and `tests/sim/repertoire.test.mjs`, where `craft` stays open while no skill grows „Wytwórz — Miecz”. The tests of slice 10 expect „Rozdmuchaj — piec” and „Przekuj” to be revealed by the first lighting: this slice moves the reveal to the tree (D-998) and those expectations with it.
- **Change:** `src/browser/sim/data/skills.ts` · `src/browser/sim/data/branches-of-furnace.ts` · `src/browser/sim/data/branch-effects.ts` · `src/browser/sim/data/archetypes.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/furnace.ts` · `src/browser/sim/skills.ts` · `tests/sim/furnace-tree.test.mjs` · `tests/sim/tiers.test.mjs` · `tests/sim/data.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/coding-content-data.md` · `docs/task-cycles/piec-rzemieslnika/task.md:32-37` To do, item 6 · `foundations/decisions.md:9097-9127` D-120 · `foundations/decisions.md:8655-8674` D-479 · `foundations/decisions.md:8732-8747` D-493 · `foundations/decisions.md:8765-8782` D-495 · `foundations/decisions.md:8784-8801` D-496 · `foundations/decisions.md:8900-8913` D-770 · `src/browser/sim/data/branches-of-extraction.ts` · `tests/sim/data.test.mjs:1959-2250` the skills, the trees and their branches · Foundation entries, rows 3, 6, 17, 20 and 21
- **Model:** same — the numbers of the whole tree
- **Risk:** none
- **Checks:** `npm test -- tests/sim/furnace-tree.test.mjs` · `npm test -- tests/sim/tiers.test.mjs` · `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/sim/archetypes.test.mjs` · `npm test -- tests/sim/tree-entry.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/furnace-discovery.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/sim/action-targets.test.mjs` · `npm test -- tests/sim/repertoire.test.mjs`
- **Depends on:** Slice 12 · Foundation entries, rows 3, 6, 17, 20 and 21

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 3 — Wszystko, co robi się przy piecu, uczy tylko pracy przy piecu; zmienia D-479.

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — new: the skill „Praca przy piecu” — its tree, the effects of its five branches, the embers and „Przekucie” — entry D-995
- Foundation entries, row 6 — D-479 — everything done at a furnace grows „Praca przy piecu” alone, the sword included — D-479
- Foundation entries, row 17 — D-472 — the draw of the sword's numbers and the bonus of the maker's level from „Praca przy piecu” — D-472
- Foundation entries, row 20 — D-495 — the curve of the new skill — D-495
- Foundation entries, row 21 — D-496 — the levels of the five new branches — D-496

## Current ranges of the foundation entries (they hold over the ranges above)

- D-120: `foundations/decisions.md:9093-9124`
- D-479: `foundations/decisions.md:8621-8645`
- D-493: `foundations/decisions.md:8702-8718`
- D-495: `foundations/decisions.md:8735-8755`
- D-496: `foundations/decisions.md:8756-8778`
- D-770: `foundations/decisions.md:8876-8890`
- D-998: `foundations/decisions.md:9536-9550`
- `tests/sim/data.test.mjs:1959-2250` is now about lines 2084-2380

## Running things on this computer

Memory is short. Before any tests or build check that at least 5 GB is free; run tests in 6 processes where at least 10 GB is free, else in 2. `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>` (`--free 10` for 6 processes). Wait for a result by a loop, not by a fixed sleep. Never run the full gate (`npm test` with no file named) locally. One browser at a time, headless, with at least 6 GB free.

Where your section leaves the walk through the running product to slice 27, make no walk. Where your slice changes what a user sees and leaves no part of that walk to a later slice, make it as `.the-way/task-cycle/change/walkthrough.md` gives.

## Working copies (copied word for word)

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
