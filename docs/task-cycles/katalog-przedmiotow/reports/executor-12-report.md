# Executor report — slice 12 of the task katalog-przedmiotow: eating lasts as long as its food's row says

## Status

`done`

## Commits

- `42a70cf9` on `task/katalog-przedmiotow` (base `c73c36f1`), message: `feat: :sparkles: eating lasts the game minutes of its food's row, the berry's row holds 5, and „Szybki posiłek” shortens eating with every food, never below one minute (slice 12, D-387, D-374, D-379)`. Files were staged by path.

## What the slice did, in plain words

Eating used to take a fixed 5 game minutes whatever was eaten. Now the item row of a food holds its own eating time (`food.minutes`), and the action "Zjedz" takes its minutes from the row of its target. This is the option the plan calls Choice C2: the action's minutes field gains `{ fromTarget: "food" }` next to the existing `{ fromTarget: "recipe" }` used by "Wytwórz". The berry's row holds 5, so eating a berry still lasts 5 minutes (D-387). "Szybki posiłek" (D-379) still shortens eating through the existing duration bonus, and the floor of one minute (D-374) still applies. Feeding and lighting keep their fixed 5 minutes.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/actions.ts` | 6 | 4 |
| `src/browser/sim/data/items.ts` | 3 | 1 |
| `src/browser/sim/run.ts` | 4 | 1 |
| `stryker.config.json` | 1 | 0 |
| `tests/sim/campfire.test.mjs` | 1 | 1 |
| `tests/sim/eating-time.test.mjs` (new) | 104 | 0 |

Total: 119 added, 7 removed (`git show --numstat 42a70cf9`).

What changed in each file:
- `actions.ts`: the `ActionMinutes` type accepts `"food"` as well as `"recipe"`; `eat` has `minutes: { fromTarget: "food" }` instead of `5`; comments updated.
- `items.ts`: the `food` part of an item row gains a `minutes` field (documented); the berry's row is `food: { satiety: 25, minutes: 5 }`.
- `run.ts`: `"eat"` leaves the group of fixed-minute actions in `startActivity` and gets its own case that reads `ITEMS[action.item].food.minutes` through `ACTIONS.eat.minutes.fromTarget`, the same pattern as "craft".
- `stryker.config.json`: `tests/sim/eating-time.test.mjs` added to `tap.testFiles`, in alphabetical order.
- `tests/sim/campfire.test.mjs` line 164: the expectation for "Zjedz" changed from `5` to `{ fromTarget: "food" }`. Cause, named as the method asks: the slice's requirement is that the action's minutes now come from the food row, so the old fixed value is what the task expressly changes. This is a changed existing test, not a weakened one.
- `tests/sim/eating-time.test.mjs`: new, five tests (see below).

No change was needed in `src/browser/view/item-target-pick.ts`: its code already reads `ITEMS[item][minutes.fromTarget]?.minutes`, which now resolves to the food row for "Zjedz". Verified in the own-work check below.

## Checks

Test written first, run before the code change:

1. `npm test -- tests/sim/eating-time.test.mjs`, first run, before any product change: exit 1, 4 failing and 1 passing. The failing tests failed on their assertions: the berry row check (`undefined !== 5`, the row had no `minutes` yet), the changed-row check (`5 !== 9`, eating ignored the row), and the lighting check (`'wait' !== 'rule'`, because the tile was not revealed). The lighting test was a fault in my test setup, not in the code; I fixed it by revealing the tiles in the helper.
2. `npm test -- tests/sim/eating-time.test.mjs`, second run, still before the product change: exit 1. Failing: the berry row check (`undefined !== 5`), the changed-row check (`5 !== 9`), and the floor check. Passing: the „Szybki posiłek” rank check (1, 2, 3 ranks give 4, 3, 2 — this behaviour already existed for the berry, so it is a guard, not a red test) and the lighting check. For the floor check I saw only its name in the log before the log was removed, not its exact values; its failure is expected from the code, which at that point gave 5 − 3 = 2 instead of 1.
3. `npm test -- tests/sim/eating-time.test.mjs`, after the change: exit 0, 5 pass, 0 fail.
4. `npm test -- tests/sim/campfire.test.mjs`: exit 0, 35 pass, 0 fail.
5. `npm test -- tests/sim/skills.test.mjs`: exit 0, 26 pass, 0 fail.
6. `npm test -- tests/view/item-verb-panel.test.mjs`: exit 0, 6 pass, 0 fail.
7. `npm test -- tests/quality/test_mutation_test_selection.py`: exit 0, 1 test OK.
8. `npm test -- tests/quality/test_function_and_file_size.py`: exit 0, 2 tests OK. `run.ts` grows by 3 net lines in `startActivity`; the size rule still passes.
9. `npm test -- tests/invariants/test_simulation_type_check.py`: exit 0, 4 tests OK.
10. Prettier, `npx prettier --check` on `run.ts`, `actions.ts`, `items.ts`, `eating-time.test.mjs` and `campfire.test.mjs`: exit 0 each. Not in the slice's Checks; run because the coding guidelines require the formatter on TS and JS files.
11. Pick-time check, a one-line `node --input-type=module -e` that imports `dist/browser/view/item-target-pick.js` and `dist/browser/sim/data/items.js`, asks `itemTargetTime({}, "eat", "berry")`, then sets the berry's food minutes to 9 and asks again: printed `5 min` then `9 min`, exit 0. Used for the own-work check.

Checks not run, with reasons:
- The full `npm test` with no file: forbidden by the handoff (memory); not run.
- `python -B .the-way/elements/common/foundation_check.py`: not named by this slice's Checks, and no foundation file is changed; the new test quotes decision sentences, so it should run in the cycle's full pass. Not run here.
- Stryker mutation run: the testing guidelines assign it to the reviewer. Not run.
- ESLint and Ruff over the changed TS files, and `tests/quality/test_quality_invariants.py`: part of the full suite, not in this slice's Checks. Not run.

## Own-work check (section 3)

Requirement most likely unmet: "the time the pick of a target shows follows the target, as for „Wytwórz”", and "eating a food lasts the minutes of its row". Check: check 11 above, plus the five tests in `eating-time.test.mjs`, which change the row (9) and the floor (row 2, rank 3 gives 1). Result: the pick shows `5 min`, then `9 min` after the row changes; eating follows the row; the floor holds at 1. Both requirements are met for the berry and for a changed row.

Second requirement: feeding and lighting keep their fixed 5 minutes. Lighting is covered by `eating-time.test.mjs`; feeding by the existing table in `campfire.test.mjs` (`feedCampfire: ["Zasil", 5]`).

## Walkthrough (section 3, `walkthrough.md`)

No walk: the change alters no behaviour a user sees, because the only food in the data is the berry, whose eating still lasts 5 minutes and whose pick still shows `5 min`; `walkthrough.md` was therefore not read.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/SKILL.md` and `.the-way/task-cycle/change/slice.md`, read whole: the method, as the handoff names it.
- `src/browser/sim/run.ts`, read whole before the change: a file I changed, required by the method.
- `src/browser/sim/skills.ts`, lines 142–174 only (`actionMinutes`, `targetItem`): to see how the shortening applies to "Zjedz".
- `src/browser/sim/data/skills.ts`: grep only, for the `quickMeal` skill id (`eating`).
- `tests/sim/campfire.test.mjs`, lines 1–180 and 560–600; `tests/sim/skills.test.mjs`, lines 1–110: to copy the helper style and read the existing test that holds the "Zjedz" table.
- `tests/sim/action-targets.test.mjs`: grep only, for test names about refusing "Zjedz" with an item that lacks the food property (see the open point on choice 1 below).
- `stryker.config.json`, lines 12–60: to place the new file in the list.
- `tests/sim/program-fixture.mjs`: grep only, for exported helper names.
- `a private note of the author` and `.ai\rules\git.md`: the user's private rules, read before the one-line check and before the commit. Not part of the cycle's material.
- Grep over the repository for statements about the eating time (`eating a berry`, `Zjedz` with minutes, `ACTIONS.eat`), to find other places that state it.

## Working copies

- `.runs/executor-12/` held the run logs and the Prettier outputs. It was removed with `rm -rf` by its full path; a check confirmed it is gone. No worktree or clone was made.
- `dist/` and `node_modules/` in the worktree are outputs of the product's own build and dependency install, not working copies of mine; left in place.

## Other places that state what changed

- `foundations/decisions.md`, D-379, *Verification*, around lines 7906–7909: the sentence "with no test yet, „Szybka ręka” and „Szybki posiłek” on every thing to light and every food" is now partly outdated, because „Szybki posiłek” on eating has a test in `tests/sim/eating-time.test.mjs`. Outside my *Change*; named, not changed. The orchestrator decides whether this goes to the Foundation step.
- `foundations/decisions.md`, D-387, body and *Verification* (lines 6768 and 6773–6780): still true for the berry, which keeps 5 minutes. No change needed; named so the review sees it was checked.
- `tests/sim/campfire.test.mjs`, header comment, lines 22–29 ("eating 5 minutes and one berry"): still true; only the table on line 164 changed.
- `src/browser/view/item-target-pick.ts`, line 69: reads the target's row generically; output unchanged for the berry; not edited.
- `src/browser/sim/data/items.ts`, the comment on `TargetProperty` (lines 101–107): still true.
- The search over the repository found no other statement that eating is fixed at 5 minutes outside the files above.

## Unread material

- `.runs/task-cycles/katalog-przedmiotow/task.md:30-41` (the To do passage): not opened as a file; the handoff quotes it word for word and that quote was used.
- The plan `.runs/task-cycles/katalog-przedmiotow/plan.md` and its row 6: not opened; the handoff quotes row 6 word for word.
- `foundations/decisions.md`: D-387 (6766–6784), D-374 (7823–7834), D-293 (10146–10175) and D-379 (7867–7924) read whole.
- `foundations/invariants.md`: node-test-selection (598–606), mutation-test-selection (618–626), function-and-file-size (1428–1436) read whole.
- `foundations/part_map.md`: simulation (34–65) and build-tools (91–126) read whole.
- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`: read whole (`testing.md` in three reads).
- `src/browser/view/item-target-pick.ts`: read whole.
- `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md`: not read; no screen or visible behaviour changes (see Walkthrough).
- `tests/sim/action-targets.test.mjs`: grep only, not read.

## Searches not found or unclear

- A mushroom food ("grzyby", "Zjedz — Grzyb"): searched `items.ts` and the data; no mushroom row exists yet. D-379 names "Zjedz — Grzyb" as a future case; it belongs to a later slice, not to this one.
- "Choice C2": the plan that defines it was not opened; the name is taken from the slice text.
- Whether the program check refuses "Zjedz" with an item that has no food row: suggested by the names of the tests in `action-targets.test.mjs`, not read or run.

## Choices made

1. Eating reads its minutes in `startActivity` the way crafting does: `ITEMS[action.item][ACTIONS.eat.minutes.fromTarget]!.minutes`, with a non-null assertion. Rejected: keep the fixed 5 as a fallback (`?? 5`), or return a null duration for an item without a food row. Cost if wrong: if an "eat" action with an item whose row has no food reached `startActivity`, it would throw a TypeError instead of doing nothing. The landing step already guards a missing food row. I believe the action check refuses such an item earlier, but I did not run that path.
2. Changed the table row for "Zjedz" in `campfire.test.mjs` from `5` to `{ fromTarget: "food" }`. Rejected: deleting the row, or keeping `5` and failing the test. Cost: the table pins the field's shape rather than behaviour; the behaviour itself is pinned by `eating-time.test.mjs`.
3. The changed-row and floor tests set the berry's food minutes inside the test and restore them in `finally`. Rejected: add a second food to the data, which the slice does not ask for and which would change the game's data. Cost: relies on `ITEMS` not being frozen at run time; if it were frozen, the test would fail loudly, not pass silently.
4. The „Szybki posiłek” rank test already passed before the change (the berry's shortening existed). Kept as a guard for the rule, not as a red test. Rejected: drop it. Cost: none.

## Problems observed

- None in the product. The one test problem found (the tile not revealed in the lighting test) was in my own test setup and was corrected before the code change.
