FAIL bb366ff5ee2f638d87b518aaf0a95fb46dbda720

# Review of the whole change: Potrawy kucharza

Range `origin/main...HEAD`, merge base `aa9dd939`. One blocking finding, 10 Minor, 1 outside the task. The rest of the change does what the task asks: the cooking, the embers, the dishes, the camp, the tree, the saved game version 41 and both reconciliations hold together.

`origin/main` has moved since the handoff to `e78eadf3c` (PR 292). The three-dot diff is not touched by that, but a two-dot comparison, such as `change_file_sizes.py`, shows main's own files (`guidelines/testing.md`, `judging-whole-take`, `whole-take`) as if the change had removed them.

## Blocking finding

### F1. Important. The explanation of temperature drops both the warm meal and the brew (slice 18, commit `0a2dfa687`)

- **Place:** `src/browser/view/body-row.ts:388-403`, `mealSentence` and its comment.
- **What is wrong:** `mealSentence` leaves the meal out where `coolingTakenAway(worn, meal, dish) === coolingTakenAway(worn, null, dish)`, so it counts the brew when it decides that the meal slows nothing. D-450, which this change writes to, leaves the meal out only "Where the worn clothing alone takes away the cap of D-58". The brew is left out where clothing and meal reach the cap without it. With clothing of 45 to 69 % a warm meal and the brew each hide the other, and the player reads nothing of either. D-450 also says the sentence of the warm meal "stays last", so in this case it has to stand.
- **What the player sees:** the body cools by 70 % less instead of the 45 % of the clothing, and the explanation gives only the clothing as the reason. Ordinary play reaches it: fur tunic 40 with fibre hat 8, or leather tunic 26, leggings 12 and hat 8, and a character with „Ciepły posiłek” that eats „Gorący wywar z mchu” at a burning campfire, which starts both at once.
- **Evidence:** `node .runs/task-cycles/potrawy-kucharza/reports/review-whole-explain.mjs`, exit 0. Clothing 45, 50 and 69 with meal and brew: taken 70, brew told false, meal told false. The same clothing with the meal alone: meal told true. Clothing 40 and 44 with both: meal told true. The text printed at 45: "… temperatura spada tu o 0,0072 °C na minutę w tym, co postać ma na sobie, a ognisko podnosi ją o 0,5 °C na minutę, najwyżej do 37 °C."
- **Why no test saw it:** `tests/view/body-row-dish.test.mjs` tries the two together only with a tunic of 20 %.
- **What would settle it:** judge the meal against the clothing alone, as before the change (`coolingTakenAway(worn, meal) === coolingTakenAway(worn, null)`), correct the comment, and add a case with clothing of 45 %, a warm meal and the brew.

## Minor findings, within the task

1. **No test holds which actions use up the try on the embers.** `src/browser/sim/camp-minutes.ts:248-250` and `src/browser/sim/cooking.ts:96-97`. The code is right by reading. Five faults put in by hand each leave all 291 tests of the cooking, the campfire and the camp green: at the camp, a pot started on the embers leaves the try; a cooking on a burning campfire uses it; any action started while the fire is out uses it; on a map, any action started while the fire is out uses it; a pot on the embers leaves it. Reproduce with `reports/review-whole-mutants.mjs`, run from the root of a built copy. D-1024's *Verification* says no test checks it, so this is no gap of WAY-419. Cases to add: a pot on embers on both sides, a cooking on a burning fire at the camp, and an eating while the embers glow.
2. **Two tests promise an attack that never happens.** `tests/sim/cooking-run.test.mjs`, "a cooking an attack breaks loses no piece …" and "a cooking an attack breaks on embers has used them …" set `current: null` by hand. I ran a real attack (`reports/review-whole-attack-probe.mjs`, copied into `tests/sim/` of a working copy): the behaviour is right. The cooking ends, the 3 berries stay, no soup, no practice, the generator of cooking unmoved, used embers stay used.
3. **A comment now stands over the wrong type.** `src/browser/sim/data/items.ts`, about lines 27-37: `DishNeed` and its comment were put between the comment on the numbers of a piece and `PieceNumberName`, which that comment describes.
4. **Decision numbers in comments that do not carry the statement.** `src/browser/sim/program.ts:460` cites D-1023 for "0 where none works", which D-376 states (slice 11 M1, still open). `src/browser/sim/cooking.ts` (`cookingPieces`) and `src/browser/sim/data/actions.ts` cite D-1023 for the pot taking three times the price, which D-1026 states. `src/browser/sim/types.ts`, `WorkingDish`, cites D-1024, the fire of a cooking, for a working dish, which is D-1023.
5. **The line „zupa {n} min” of the body row may break inside.** `src/browser/view/body-row.ts`, `dishLine`: plain spaces, and `.value-cell-dish` has `overflow-wrap: anywhere`. The camp's line joins the same words with no-break spaces.
6. **The comment of `CampCharacter` is out of date.** `src/browser/sim/types.ts:987-990` says that the entry keeps the values the character left the camp with; the dish is lost there (D-1005).
7. **`LOWEST_READ.dishBelow` has no test** (slice 11 M2, still open). `src/browser/sim/rule-conditions.ts:57`; `NUMBERED` in `tests/sim/condition-contradictions.test.mjs` lacks `dishBelow`.
8. **The `invariant: program-closed-lists` line claims more than the file checks** (slice 4 M-1, still open). `tests/sim/cooking-start.test.mjs`, and now also `tests/sim/camp-cooking-pick.test.mjs`.
9. **The comment over `ITEM_ICONS` does not describe the list** (slice 5 M1, still open). `tests/view/icons.test.mjs:261-268` names no dishes.
10. **For the return step: entries that the change has outrun.** The *Verification* of D-1023 to D-1027, D-376, D-450, D-1004, D-290 and D-988 still says that no test checks parts which tests now check (slice 4 M-2, slice 11 M3), and others of the changed entries need the same look. D-487 lists where a thing comes from without „Ugotuj”, which `knowledge-facts.ts` now prints.

## The findings of the slice reviews and the facts left open, graded

| Item | Now |
|---|---|
| Slice 4 M-1, M-2 | open, Minor 8 and Minor 10 |
| Slice 5 M1 | open, Minor 9 |
| Slice 7 M1 | closed: `scene-pictures.test.mjs` passes |
| Slice 7 M2, the bail of the pot on dark grounds | Minor, no change asked: the human chose the drawings |
| Slice 10, 1 and 2 | closed: the comment of `carriedCamp` and `guidelines/coding-saved-game.md` now say it |
| Slice 11 M1, M2, M3 | open, Minor 4, 7 and 10 |
| D-487 without „Ugotuj” | Minor 10 |
| Plain spaces in the body row | Minor 5 |
| Card of sending with a cooking rule at a mage and a craftsman | right by the probe of `review-merge-report.md` and by reading; not walked |
| Hint „obóz też tego używa” for ingredients of a cooking | held by the new cases in `waited-things.test.mjs`, six rows; not walked |
| A cooking broken off by a fight | right by my probe with a real attack; its look in the scene stays unseen |
| „tu nie płonie ognisko” beside „teraz — ta czynność trwa” | outside the task, below |
| Balance sweeps | the two extra tallies at 0 are expected, no finding |

## Outside the task

- **Minor.** A running cooking shows „tu nie płonie ognisko” beside „teraz — ta czynność trwa” after the fire goes out (`executor-22-report.md`). The row answers whether the rule could start now. That is how the row reads for every action, so a change of it belongs to a task of its own.

## The slices with no review of their own, and the second reconciliation

- **Foundation entries, 1, 2, 3, 6, 8, 9, 12 to 17, 19 to 25b:** judged by the diff, their tests and their reports. No blocking finding. Slice 1 is a pure move and its sweep proof fits it. The walks left out in slices 2, 3 and 9 are covered by later slices. Slice 15's walk was made by slice 16. Slice 25a's window was seen by slice 25b.
- **Slice 18:** F1.
- **Second reconciliation (`e29fa9ab2`, `b1f31b229`, `bb366ff5e`):** the numbers D-1023 to D-1027 agree between the log, the code and the tests, apart from Minor 4. D-1028 agrees with `camp-lines.ts`. D-244 agrees with `waited-things.ts`: the makers count both cookings only for a character that can cook, and the camp's use counts their ingredients. A waiting character cooks, eats and spends embers as any other. Version 41 refuses 40, and the document of version 40 is carried with nothing lost.
- **Changed tests:** the expectations changed only by what the task adds. I found none weakened. The deleted `archetype-note.test.mjs` tested the sentence that the task removes.
- **Changed invariant tests:** `save-version` and `saved-game-reader` (`carried-versions`, `carried-fields-fixture`, new `carried-fields-40`), `program-closed-lists`, `simulation-inputs`, `former-identifiers` (`former-names`), `content-identifiers`, `icon-credits`. `icon-credits` gained three facts it rests on.

## Declined to judge

- Whether the numbers of the dishes and prices are well balanced: starting values, measured at the end of the project.
- The looks of the pot and the ladle: chosen by the human.
- Wolves and entrances of maps, which kept a fight during a cooking from being walked: outside the task.

## Parts neither checked nor named

none

## Checks the product gives this review

Mutation testing: **run**, once, under the narrower rule of the handoff. StrykerJS 10.0.0, 2 processes, through the queue, 1 min 22 s with its warm-up, exit 0 (`reports/review-whole-stryker.json`). 307 mutants: 234 detected (one by timeout), 56 survived, 17 not covered.

- **Of value:** the group in Minor 1, which I then tried again by hand against 291 tests.
- **With no change of behaviour, or not reachable:** the full-chest refusal (`camp-pick.ts:236-239`), the second question of who may cook, `<=` for `<` in the draw, `kind === "eat"` in `run.ts:362`, the wake-up saving of `camp-minutes.ts:238`. Also `cooking.ts:120`, pieces gone at the end on a map.
- **`cooking.ts:101`:** no test has two campfires with embers on one map when a cooking starts.
- **Old code inside the ranges, held by tests outside the seven files:** feeding and crafting a campfire, breaking pieces, the minutes of a warm meal, burning sticks.
- **Not covered by the run:** the data files, the reader of saved games, `body.ts` beyond `satietyFallOf` (the counts to cold and hunger), `activity-start.ts`, `walk-targets.ts`, `waited-things.ts`, `camp-state.ts`, the eating last of a dish in `camp-pick.ts`, the counts of the report, and all of `src/browser/view/`.

## Checks run

| Check | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 errors, 0 warnings |
| `python -B .the-way/task-cycle/change_file_sizes.py origin/main HEAD` | 0; `run.ts` 922 to 830, `program.ts` 1044 to 988, `body-row.ts` 390 to 471, `camp-pick.ts` 391 to 475 |
| `npm ci`, `npm run build` in a working copy of the head | 0, 0; the output of `sim` and `view` equals the worktree's `dist/` |
| `python -B -m unittest tests.quality.test_function_and_file_size` | 0, 2 tests |
| `node --test --test-concurrency=2` on 37 files of `tests/sim`, 19 of `tests/view` and `tests/balance/dishes-unmeasured.test.mjs` | 0, 1199 pass, 4 min 26 s |
| `npx prettier --check` on the changed code, JSON and CSS files | 0 |
| `npx eslint` on the changed `.ts`, `.tsx` and `.mjs` files | 0 |
| StrykerJS, as above | 0 |
| Five faults by hand, 291 tests each | baseline 0; each fault 0, which is Minor 1 |
| Probe of the explanation | 0, shows F1 |
| Probe of a real attack | 0. Its first run had the cooking end in the same minute as the attack, a fault of my input; the second is the one reported |

**Not run:** `npm test`, forbidden on this computer, with CI on the pull request as the gate; the rest of `tests/sim`, `tests/view` and `tests/balance`, `tests/invariants` and `tests/quality`, `saved-game.test.mjs` among them, whose changes I judged by reading; a walk in a browser, since the slices walked the screens and F1 shows in the function that writes the text. No check took more than 15 minutes.

## Reaches beyond the dispatch

- `review-merge-report.md`, `merge2-report.md` and the executors' reports, named by the handoff, to grade what they left open.
- `scripts/stryker/parallel-tap-runner.mjs`, `heavy.py` and `tests/quality/test_function_and_file_size.py`, to run the checks.

## Working copies

`.runs/review-whole/` held a worktree of the head (`head/`, with its own `.the-way` and `node_modules`), logs and probes. The worktree and the directory were removed. The faults by hand were made only in the `dist/` of that copy. Nothing the product tracks was changed. Four inputs stay in `reports/`: `review-whole-explain.mjs`, `review-whole-mutants.mjs`, `review-whole-attack-probe.mjs`, `review-whole-stryker.json`.

## Unread material

110 decisions of my index read whole (binding text), by the sections of the body, gathering and campfire, discovery, the program, and the named decisions of the camp, skills, saved game, body row, chronicle, card and scene. 438 listed by heading alone. Of these I did not read decisions that bear on the edges: D-71, D-179, D-195, D-246, D-310, D-446, D-503, D-775, D-791, D-991, D-995, D-1018 and D-1021.

Guideline files not read whole: `guidelines/styleguide-browser-view.md` (its headings, the lines found by search and the changed line), the end of `guidelines/coding-browser-module.md`, and the tables of files in `coding-browser-module.md`, `coding-simulation-module.md` and `coding-content-data.md`. Read whole: `coding.md`, `testing.md`, `coding-saved-game.md`, `src/browser/AGENTS.md`.

`plan.md` was read for its table and slices 1 to 9; of the executors' reports I read the parts on own checks, walks, concerns and other places. `tests/sim/carried-document-40.mjs` and the fixtures of the current document were not read line by line; their tests ran, apart from `saved-game.test.mjs`. The invariants were read by name and at those the change touches.

## Searches not found or unclear

- Whether the row of a running action should still show why it could not start now: no decision I read says it.
