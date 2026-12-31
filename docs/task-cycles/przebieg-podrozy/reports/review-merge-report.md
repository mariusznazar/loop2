PASS c918c152efafd046a7ee466cb77cb082ac22aa89

# Review: the merge of the target branch (parents `7930d9bb3` and `396d8ab68`)

The two sides hold together. No blocking finding.

## Findings

- **Critical:** none.
- **Important:** none.
- **Minor:** none.

## What was judged

- **The resolution in `src/browser/sim/game.ts`, `passMinutes`.** Against git's own merge of the two parents, the merge commit differs in this file alone, at the conflict. `map && withRecipe(...)` keeps PR 330's call for a map run. A journey passes `map` as null, so `given` is null and `shown` falls to the discovery of the minute, as before the merge. A return to the camp, which sets `completion`, gives no recipe (D-1006), and its comment says so.
- **`firstDefenceTurn` in `combat.ts`,** changed by both sides: the wider type of the run (task) and the parameter `repertoire` (PR 330) stand together. Both callers pass `reach.repertoire` of a map run. That repertoire is made with the place's suppressed skills (`characterReach`), as `programOf` made it before. A journey has no caller.
- **The carcass.** `wantedFromLoot` reads the frozen „Wynieś” that `finishMinute` hands on, as before. `carcassNotBrought` and `leftOnMap` need a map identifier and are reached only from the faults of rules, which `faultSearchOf` keeps off a journey. `lentTo` gives the journey no fault entries and `givenBack` puts the map run's back; `rejudgedFaults` there works on the map run, with PR 330's `inSightAtOnce` in place.
- **PR 330's own files** (`dressing.ts`, `map-loot.ts`, `map-recipe.ts`, `fault-marks.ts`, `rule-faults.ts`, `loot.ts`, `run-readouts.ts`, `status-row.ts`) are the same in the merge as on `main`. No caller of the moved `isCarcass`, or of the old `withRecipe` in `understanding.ts`, is left.
- **Foundation and guidelines.** D-71, D-200, D-1010, D-1160 and D-1166 agree with the merged code where the merge reaches them. The table of `guidelines/coding-simulation-module.md` holds the rows of both sides.
- **Trust boundary, the saved game.** Main is at version 48, the merge at 49; PR 330 changed no file of the saved game and no shape it holds. The named tests of the saved game and of the carried version 48 pass.
- **Changed invariant tests:** none in the merge.

## Declined to judge

None.

## Checks run

| Check | Exit | Result |
|---|---|---|
| `npm run -s typecheck`, `npm run -s build` | 0 | the build's exit was read through a pipe, so its proof is the typecheck and the tests run on its output |
| `node --test --test-reporter=tap --test-concurrency=2` on 31 named files (below), 322 s | not read (pipe) | 722 tests, 722 pass, 0 fail, 0 skipped |
| `node review-merge-probe.mjs <root>` on the merge and on `7930d9bb3` | 0 | 240 journeys, 49 399 states: the same digest `d123b084…934f` on both |
| `npx eslint` on `game`, `combat`, `understanding`, `map-recipe`, `dressing`, `journey` | 0 | |
| `npx prettier --check` on the same without `journey`, and `rule-signs.test.mjs` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `git diff` of the merge against `git merge-tree` of its parents | - | `game.ts` alone differs |

Test files: `tests/sim/` journey-run, journey-beside, journey-paths, journey-tiles-run, camp-walk, carcass-runs, carcass-discovery, dressing, dressing-tree, loot, places, strong-back, map-recipe, discovery, encounters, rule-faults, rule-signs, fault-marks, import-cycles, simulation-inputs, simulation-randomness, surroundings, saved-game, saved-game-dish, carried-versions, carried-fields-48, gear-combat, program-closed-lists; `tests/view/` chronicle-loot, rule-fault-words, tutorial-window.

**The probe** (`reports/review-merge-probe.mjs`) plays three programs on 40 worlds each, with a full and with a nearly empty Understanding: 139 returns, 101 deaths, 435 discoveries, and „Opraw” of a carcass brought from the camp in all 80 journeys of its program. So PR 330 changes no journey among them. The digest reads states as JSON, which leaves out the two maps of the world (revealed tiles, pieces taken); a difference there would show only through what the character does and carries.

**Not run:** the whole suite and the directories `tests/sim`, `tests/view`, `tests/quality`, as the handoff orders; CI runs them. The comparison of map runs between main and the merge (author: 4380 runs, 0 differ) was not repeated and is taken from the author's report.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-1006 in `foundations/decisions.md`: the rule the resolved conflict serves.
- `src/browser/sim/journey.ts`, `fault-marks.ts`, `understanding.ts`, `run.ts`: the callers of what the merge joins.

## Working copies

`.runs/review-merge/` held `parent`, a git worktree of `7930d9bb3` (removed with `git worktree remove --force` and `prune`), and the probe, moved to `reports/`. The directory was removed. `parent` had no `.the-way` and no `node_modules` of its own: it was compiled with the compiler of the reviewed worktree. The build in the reviewed worktree rewrote its ignored `dist/`.

## Unread material

`guidelines/coding.md` and `guidelines/testing.md`, which the handoff does not name, were not read. Of the task branch's diff only the part up to `extraction.ts` in the simulation was read, beside the files named above, since it was reviewed before the merge.

## Searches not found or unclear

None.
