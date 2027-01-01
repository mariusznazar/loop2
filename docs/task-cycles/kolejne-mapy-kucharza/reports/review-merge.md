PASS 971dc630a993d478d81ca1e9d64e9370c707fdbc

Reviewed: the reconciliation with the target branch, c9e3e560c..971dc630a (origin/main 5e4e7628a, PR 336 and 337).

## Findings

- Critical: none.
- Important: none.
- Minor: none.

## Do the two sides hold together

- **Landscape of a land (D-622, D-1490).** Main shows Pustkowie in a journey as the first map of kind `wasteland` in the data. The task adds `wastelandWreck` of that kind. In `src/browser/sim/data/maps.ts` `wasteland` (line 442) stands before `COOK_ROWS` (line 661), so the first map stays `wasteland` and a journey does not take the wagon's layout. `LANDS[land].shownAs` names the map outright, and the merged test in `tests/sim/land-bounds.test.mjs` holds the two together. The same order keeps the still pictures of D-551. `slopeHut` belongs to no land.
- **Bounds of a land (D-1161).** `wastelandWreck` (-15 degrees, berry alone) is within Pustkowie's bounds; `land-bounds.test.mjs` passes.
- **Scene.** Main's stage now builds one place per land, each with its own things and light. The task's background pictures come through `SCENE_FED.backgrounds` in `scene-pictures.ts` and `stage-light.ts`, which every place reads alike; `fedOf` returns nothing on a journey. A map run passes one map, so the hut and the wagon are drawn as before the merge. No use of the removed `SCENE_FED.log` is left.
- **Saved game.** Main stays at version 52 and adds no field: `outing.ts` and `journeyStanding` restate what was there. Version 53 therefore still stands for the task's change alone, and the kept document of version 52 is still right.
- **Recipes and discoveries (D-118, D-128, D-1006).** Main rewrote `withRecipe` around the list of what the journeys teach; the dish named by `teaches` passes through it unchanged, so „pemikan” and „polewka ziołowa” are still given. No use of the removed `notRevealedYet` or `withWayToCamp` is left.
- **Dish effects.** `minuteBeforePick` computes the return of health for a map run and a journey alike; the merge does not touch it.
- **Balance instrument.** Main changes no file of `balance/`.
- **Foundation.** The new identifiers D-1490 and D-1491 do not meet D-1350 to D-1352; no identifier is doubled. `decisions.md` and the styleguide hold both sides and no conflict mark.

Foundation entries the merge brought in or changed that bear on the task's parts: D-622, D-551, D-552, D-1490, D-1491 (scene backgrounds); D-128 (recipes and discoveries). Brought in without bearing on them: D-532 (memories the view draws from), D-21 (pace of a journey), D-164 (a program changed during a journey), D-310 (reasons in a journey).

## Declined to judge

- The content of PR 336 and 337 on its own, such as the look of the passage at a border: reviewed in those requests, outside this task.

## Checks

Run in a worktree of 971dc630a with its own `npm ci`:

- `npm run typecheck`: exit 0. `npm run build`: built.
- `node --test --test-concurrency=4` on 30 named files: exit 0, 712 tests, 712 passed, 442 s. In `tests/sim/`: land-bounds, data, layout, layout-kept, hut-and-wreck-maps, journey-opening, journey-tiles, camp-walk, saved-game, saved-game-fed, carried-journey, carried-versions, carried-save, carried-fields-52, dish-effect. In `tests/view/`: journey-body, journey-picks, journey-scene-host, journey-scene, scene-passage, scene-stage-weather, scene-fed, fed-pictures, scene-pictures, scene-landscape, end-window-lines, broth-and-pemmican, region-strips, and the helper layout-rules.mjs, which holds no test. In `tests/balance/`: craftwork.
- `python -B .the-way/elements/common/foundation_check.py` in the reviewed worktree: 0 errors, exit 0.
- A first run of the same view and sim files in the reviewed worktree failed at import, since it holds no `dist`; it says nothing of the change.

Not run:

- The full tests: CI's. When I looked, no CI run was listed for 971dc630a and no open request for the branch, so they are unverified on this commit.
- The scene in a real browser after the merge: judged from the code and the tests of the scene alone.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-118, D-1471, D-1161, D-1097, D-1090, D-1350, D-1351, to compare the task's rules with what main brought.
- `git diff 62b15e56e..c9e3e560c` for `src/browser/sim`, `src/browser/view` and `foundations/`, to see the task's side.

## Working copies

- `.runs/review-merge/wt`, a worktree of 971dc630a: removed, with its directory `.runs/review-merge`.

## Unread material

- The guideline files were not read whole; of the styleguide and the coding guidelines I read the lines the merge changed. D-551, D-552 and D-128 were read in the lines the merge changed and in part beyond them.

## Searches not found or unclear

none
