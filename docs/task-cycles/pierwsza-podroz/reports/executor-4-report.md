# Report — slice 4 (executor)

**Status:** done

## Commits and files

Base 5772af3a2b009d5b5c69ca685955e2439bc66077, branch of the slice's worktree; not pushed, not merged.

- e387a090a7dff16270059a9bd5a4619eba43ddc0 feat: open the journeys with the solving of Las — głębiej
- 3743f16be03fa7fa8c936d955fbb649558097bbc docs: say how the way to the camp stays out of a new game (a comment only)
- 8b6669e53838acfe0bc78b3ac4311eb8bfa5fcfb docs: say how „Idź — obóz” comes though no revealing event brings it (comments only; sent back by the orchestrator)

| File | Added | Removed |
|---|---|---|
| src/browser/sim/data/lands.ts | 18 | 1 |
| src/browser/sim/journey-opening.ts (new) | 27 | 0 |
| src/browser/sim/map-recipe.ts | 27 | 14 |
| src/browser/sim/reset-scope.ts | 5 | 2 |
| src/browser/sim/understanding.ts | 24 | 7 |
| tests/sim/journey-opening.test.mjs (new) | 226 | 0 |
| src/browser/sim/data/actions.ts (outside my *Change*, sent back) | 3 | 2 |
| tests/sim/data.test.mjs (outside my *Change*, sent back) | 2 | 1 |

## What later slices can use

- `journey-opening.ts`: `journeysOpen(solvedMaps)`, `withWayToCamp(understanding, solvedMaps)` (returns the same object where nothing is to add; for Slice 7), `WAY_TO_CAMP`.
- `data/lands.ts`: `LANDS[id].name`, `landTemperatures(id)` („0 do −9 °C”, „−13 do −22 °C”, „37 °C”), `JOURNEY.openedBy`.
- `understanding.ts`: `SUPPRESSED_IN_LAND` (for Slice 15), optional `Reach.suppressedReason`, set by `reachOf` where the shown run is a journey.

## Checks

- Failing run first, with an empty `journey-opening.ts` and a stub `landTemperatures`: `npm test -- tests/sim/journey-opening.test.mjs` exit 1, 6 of 8 failed on assertions. The two that passed are the negative cases (another map, earning loop).
- After the code, the same command: exit 1, 7 of 8. The failure was in the test itself, which called `savedGame` without `withSaveTime`; corrected.
- `npm test -- tests/sim/<file>.test.mjs`, each exit 0: journey-opening (8), map-recipe (7), reset-scope (13), suppression-reasons (10), completed-understanding (25), content-identifiers (7), journey-run (21), import-cycles (3). journey-opening run again after the comment commit: 8 pass.
- After 8b6669e53: `npm test -- tests/sim/data.test.mjs` exit 0 (94 pass); `npx prettier --check` and `npx eslint` on actions.ts and data.test.mjs exit 0; foundation check 0 errors.
- `npm run typecheck` exit 0.
- `npx eslint` on the six files exit 0; `npx prettier --write` / `--check` on them clean.
- `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors. It warns that `design-token-contrast` (foundations/invariants.md:508) changed its sentence while no citing file changed. This slice touches neither; not checked on the base.
- `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` exit 0.
- Not run: other test files and the whole gate (handoff limits); no browser and no walk (left to Slice 25). Existing tests that play „Las — głębiej” by hand to its end without „Idź — obóz” in the Understanding would now see one more discovery; I did not search the balance or view tests by running them, CI does.

No check ran longer than 15 minutes. No long measurement left.

## Own-work check

- Requirement most likely unmet: the journey reason reaches what the player sees, not only a hand-built reach. Check: a journey stepped into Martwa strefa, read through `journeyShown` with `ruleSigns` and `actionOutsideReason`; both give „wygaszone w tej krainie”. The pick cells of `view/rule-picks.ts` still use the map constant (Slice 15).
- „no file of the view names that map”: `rg -ln forestDeep src/browser/view` found nothing.
- „no earning loop or camp does”: the loop case is a test; for the camp, by reading: `withRecipe` is called only from `passMinutes` in game.ts. No camp test.

## Walk

The slice alters behaviour a user sees (a discovery at the solving of the map, the reason text on a journey). The walk is left to Slice 25 by the plan.

## Choices (way rejected; cost if wrong)

- The temperatures are a function over the bounds (`landTemperatures`), not a written string per land; rejected: a string that can drift from the bounds. Cost: one function to replace with a field.
- The map that opens the journeys is `JOURNEY.openedBy`; rejected: a separate constant. Cost: a rename.
- `withRecipe` gives the way to the camp too and keeps its name, as the plan names it; rejected: a second function or a rename, which needs game.ts outside my *Change*. Cost: the name says less than it does.
- `withRecipe` reads the map's id from the run (`Partial<Pick<MapRun, "mapId">>`); rejected: comparing the map data object with `MAPS[...]`. Cost: small type change.
- The journey reason is an optional field of `Reach` set in `reachOf`; rejected: a new parameter of `characterReach`. Cost: a caller that builds a reach by hand for a journey (`characterReach`) gets the map words.
- A reset of „Odkrycia” adds the action whenever the map stays solved, whether or not it was held before (D-118: whoever has the map solved holds it).

## Other places that state what changed

Searched: `rg -U` over git's files without `.the-way` for "revealed by nothing", `notRevealedYet`, "nothing reveals", "no recipe", "recipe a map", `withRecipe`, `map-recipe.ts`, "Idź — obóz" near reveal/odkry, "journeys (are) open", `journey-paths.ts` (for lists of modules), and "wygaszone" in tests and src.

Changed, in my *Change*: the header of map-recipe.ts and the doc of `withRecipe`; the doc of `newUnderstanding` and of the order of causes in understanding.ts.

Changed outside my *Change*, sent back by the orchestrator: the doc of `notRevealedYet` in src/browser/sim/data/actions.ts and the comment in tests/sim/data.test.mjs that said nothing reveals „Idź — obóz”. Words made them true, so the field keeps its name and nothing is dropped.

Named only, all outside my *Change*:

- guidelines/coding-simulation-module.md, table "Files of this kind" (line 84 area) — `src/browser/sim/journey-opening.ts` is not listed (`copy`).
- src/browser/sim/game.ts:850 — comment "A journey goes over no map, so it gives no recipe"; still true, silent about the way to the camp.
- src/browser/view/rule-picks.ts:122, 229, 340 — `suppressedOnMap` for every run (Slice 15).
- tests/sim/journey-run.test.mjs:355, 367 — expects „wygaszone na tej mapie” for a journey's rules judged through a hand-built `characterReach`; passes, but is not what the player of a journey reads.
- src/browser/sim/fault-marks.ts `reachFor` — uses `characterReach`; if Slice 3's marks of a journey show a reason text from it, it would read the map words. Not checked, Slice 3 is not in this base.

No repeat of code was taken over.

## Reaches beyond the dispatch

- plan.md, the sections of Slices 7, 20 and 24 and a grep for the names of my modules: to see what the later slices expect of the new exports.
- task.md: none beyond the passages given.
- D-195 (decisions.md:8681): whether a tree must enter with the added action.
- data/actions.ts, data/maps.ts (rows of forestDeep), data/skills.ts, program.ts, fault-marks.ts, run-readouts.ts, outing.ts, types.ts, rule-picks.ts, status-row.ts and several tests, in parts: to place the reason and the discovery.
- D-425 and tests/quality/eslint-size-rules.mjs: the rule of size, since understanding.ts is long.

## Working copies

One edit script, `the system temporary folder`, stood in the session's scratch directory, against the handoff's rule for working copies (it belonged under `.runs/executor-4/`); removed. Short-lived test logs `.runs-*.log` stood in the slice's worktree root and were removed. The worktree is clean. `node_modules` untouched.

## Unread material

In the send-back, src/browser/sim/data/actions.ts (989 lines) and tests/sim/data.test.mjs (3579 lines) were not read whole: I read the doc of the type's fields and the row of `walkToCamp` in the first, the test of the D-121 table in the second, and a search of both for `notRevealedYet`, `walkToCamp` and „yet”. Everything else the dispatch names: none.

## Searches not found or unclear

none
