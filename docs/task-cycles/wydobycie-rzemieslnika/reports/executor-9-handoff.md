# Handoff — executor of slice 9

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice 9 of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-9/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-9-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.

## Your section of the plan, word for word

### Slice 9 — the skill „Wydobycie” and its tree

- **Goal:** The skill „Wydobycie”, a predisposition of the craftsman alone, grows by „Odłup” and „Rozłup” and has the thresholds 4, 10, 20, 32, 50, 72, 100, 132, 170. Its five branches stand in the new file `src/browser/sim/data/branches-of-extraction.ts`, which `skills.ts` spreads as it spreads the branches of making: „Pewny cios”, +5 in 100 to the chance for a rank, prices 1, 1, 2, from level 1; „Szybki cios”, 2 minutes less for a rank for both actions, 1, 1, from level 1; „Lekka ręka”, 2 pickaxe uses less an attempt for a rank, 1, 2, from level 3; „Rozłupanie”, opens „Rozłup”, 2, from level 4; „Bogata żyła”, 1 ore more from a hit, 3, from level 6. The whole tree costs 14 and the nine levels give 9 points. The next rank is told in end values with units the game has: „teraz 70 % → po kupnie 75 %”, 15 min → 13 min, 10 użyć → 8 użyć, 1 szt. → 2 szt.; „Rozłupanie” shows its price alone. The effects of chance, uses and amount are new kinds of effect that slice 11 reads. The tests that list all actions of slice 8 hold them here too. First failing test: the thresholds, prices and levels of the tree. Tests left failing: `tests/view/character-skills.test.mjs` and `tests/view/knowledge-trees.test.mjs`, where they break, until slice 19. The tree enters with the revealed ore, which no map lays before slice 20; slices 19 and 20 test and walk its screens (task, To do, item 4). From slice 8: „Rozłup” has an interim `revealedBy` (`tileHolds` ore, as „Odłup”) in `src/browser/sim/data/actions.ts`, since the skill did not exist; it is replaced by the tree of the skill (`treeDiscovered`, `extraction`). The assertion of `tests/sim/data.test.mjs` „drop right after patrol” follows the new places of the actions.
- **Change:** `src/browser/sim/data/branches-of-extraction.ts` · `src/browser/sim/data/branch-effects.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/data/archetypes.ts` · `tests/sim/data.test.mjs` · `tests/sim/tiers.test.mjs` · `tests/sim/archetypes.test.mjs` · `tests/sim/former-names.test.mjs` · `tests/sim/saved-game-fixture.mjs` · `guidelines/coding-content-data.md` · `src/browser/sim/data/actions.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `foundations/decisions.md:8642-8710` D-199 · `foundations/decisions.md:8830-8852` D-479 · `foundations/decisions.md:8943-8962` D-495 · `foundations/decisions.md:8964-8981` D-496 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:50-60` To do, item 4 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:63-63` To do, item 4, the next rank · `tests/sim/tree-entry.test.mjs` · `tests/sim/program-closed-lists.test.mjs` · `tests/sim/data.test.mjs:731-810` the actions · `tests/sim/data.test.mjs:953-1031` the groups · `tests/sim/data.test.mjs:1752-1956` the skills · `foundations/invariants.md:236-245` content-identifiers · Foundation entries, rows 2, 23, 24 and 34
- **Model:** same — raised by the orchestrator at the plan's review: its reading stands near the size limit and it shapes data or saved state that later slices build on
- **Risk:** none
- **Checks:** `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/tiers.test.mjs` · `npm test -- tests/sim/archetypes.test.mjs` · `npm test -- tests/sim/former-names.test.mjs` · `npm test -- tests/sim/tree-entry.test.mjs` · `npm test -- tests/sim/program-closed-lists.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 6 and 8 · Foundation entries, rows 2, 23, 24 and 34

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — new: the tree „Wydobycie”, its branches, effects and prices, and what „Rozłup” gives and asks — D-954
- Foundation entries, row 23 — D-495 — the twenty-second skill and its curve — D-495
- Foundation entries, row 24 — D-496 — the tiers of the new tree’s branches — D-496
- Foundation entries, row 34 — D-479 — what grows by the making of the pickaxe and of the whetstone, and the number of skills — D-479

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-199: foundations/decisions.md:8600-8668
- D-479: foundations/decisions.md:8788-8809
- D-495: foundations/decisions.md:8900-8917
- D-496: foundations/decisions.md:8919-8938
- content-identifiers: foundations/invariants.md:236-245

Ranges of code and test files are as of the base commit; earlier slices may have moved them, so find a passage by the name the section gives.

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

## Rules of the human for this cycle

- Never remove `node_modules`, or any directory you did not make; never touch `.runs/worktrees/martwa-strefa-proba` or `.runs/worktrees/pakowanie-proba`.
- Before any test or build, at least 5 GB of memory must be free; at most 2 test processes at once; `tests/quality`, `npm ci` and larger test batches always in the background through `python .runs/heavy/heavy.py -- <command>`; no full gate locally.
- Do not read `cycle.md` or other agents' files in the record directory, save those this handoff names.
- Heavy runs of the balance instrument and of the cycle's trial script count as test batches: run them through the same queue, in the background, at most 2 worker processes at once per run.
- One browser at a time, headless, only with at least 6 GB of memory free.
