# Author report: the return step

- **Status:** `done`; the concern below is answered, see „−26 for Zbocze — grań” at the end
- **Commits:** `da4175483`, `571cf5559` (not pushed)

## Concern for the human: Zbocze — grań no longer needs clothing

At −22 °C the best program **without** „kaftan ze skóry” solves Zbocze — grań in 500 of 500 map runs, as the one with it does. The coat only shortens the median from 579 to 540 game minutes. „Otul” gives 0.1 °C a minute and the air now takes 0.08736, so a bare body stays warm. The task names this map as one of the first to check for it ("grań ubrania"). The full measurement does not show it: it asks only whether a map is solvable and harder than its opener.

I found it in this step and it was missing from my first report. I corrected the comment that claimed the opposite and **did not change the map**: that alters the game after the review, on a list the human accepted.

Measured on 500 seeds, with the character built for each map:

| Zbocze — grań at | Without the coat | With the coat | With the opener's character (Zbocze 81.6 %) |
|---|---|---|---|
| −22 °C (now) | 100 % (P36) | 100 % (P39) | 47.4 %, harder |
| −26 °C | 50 % (P38) | 100 % (P39) | 31.8 %, harder |

Grań II (−28) and III (−31) still ask for the coat: 44 % and 20.8 % without it, 99 % and 93.4 % with it. Both stay the same with grań at −26 and both still pass.

**Question:** leave grań at −22, or set it to −26?
- **Leave it:** no work. The player meets the need for clothing one map later, on grań II.
- **−26 (I recommend it):** grań asks for clothing again. It stays inside the range the task gives the ridge (−22 to −31) and milder than grań II. By the formula it is the first whole degree where the air takes more than „Otul” gives (−24: 0.09504, −26: 0.10304; −25 was not measured, 0.099 by the formula). Cost: one number in `maps.ts`, the tests that hold it, the comment above the row, a short review and a new full measurement, since grań stands before other maps.

Full tables: `reports/wall-of-clothing.md` (−22) and `reports/wall-of-clothing-at-26.md` (−26).

## Return step: where each settlement went

- row 1 (what sets a map's temperature) → D-1029, `the cycle's` because of the pair of examples I added
- row 2 (the formula and times of cooling) → D-387
- row 3 (20 °C and warmer does not cool) → D-58
- row 4 (snow at 0 °C or colder) → `guidelines/styleguide-browser-view.md`, the rule of falling snow

The pair of D-1029, word for word:
- complies: a new map deep in the forest given nearly the temperature of the maps beside it, a little lower since it stands in a blizzard at night, and made harder by its wolves
- violates: a forest map given the temperature of the ridge so that it measures harder than the map that opens it; two maps of one region, one hour and one weather far apart in temperature

No new decision, invariant, glossary term, environment fact or part-map change: the change rests on no outside source, uses no new word and its files stay in their parts.

## What this step corrected

- **D-1029, *Verification*:** it described its test, which the template forbids. It now names the unchecked parts alone.
- **D-388, *Rationale* and *Rejected*:** two ways I had tried by measuring stood as weighed ways. They are now the product's own measurement in *Rationale*, and *Rejected* says that what was weighed for the sticks of Las — głębiej is unknown.
- **`src/browser/sim/data/maps.ts`, above `slopeRidge`:** the comment said „Otul” alone does not hold a bare body warm there. False since this change.
- **Seven test comments** that named Las where the test runs on Skraj lasu: `body-row-cells` (3), `body-row-explanation` (2), `body-row-dish` (1), `breastplate-words` (1). They include the two the review of the fix added.

## Parts and their checks:

| Part | Held by |
|---|---|
| D-58: cools by more, the further below 20 °C; temperature in the map's data | `tests/sim/body.test.mjs`, `cooling.test.mjs`, `data.test.mjs` |
| D-58: 20 °C or warmer does not cool at all | `tests/sim/cooling.test.mjs` |
| D-387: the formula of cooling | `tests/sim/cooling.test.mjs`, `body.test.mjs` |
| D-387: how long a bare body lasts at 10, 0, −10, −25 °C | `tests/sim/cooling.test.mjs` (250, 83, 41, 20 minutes) |
| D-388: air of both maps, sticks 0.7 and 0.6 | `tests/sim/data.test.mjs` |
| D-398: air of Skraj lasu | `tests/sim/data.test.mjs`, invariant `first-map-balance` |
| D-509: bluish frame where the map cools the body, plain where it does not | `tests/view/body-row-cells.test.mjs`, `body-row.test.mjs`, `body-row-otulina.test.mjs` |
| D-1029: the picture shows what happens in the game, for snow | `tests/sim/map-landscapes.test.mjs` |
| D-1029: temperature fits place, hour and weather, not difficulty; differences can be explained; one region close; order forest, open slope, pass, ridge | unchecked, named in *Verification* |

D-333 changed only in an example of its *Verification* (53 minutes); its binding text is as it was.

## Files

- `foundations/decisions.md` +7 −4
- `src/browser/sim/data/maps.ts` +5 −4 (comment alone)
- `tests/view/body-row-cells.test.mjs` +4 −4
- `tests/view/body-row-dish.test.mjs` +2 −2
- `tests/view/body-row-explanation.test.mjs` +2 −2
- `tests/view/breastplate-words.test.mjs` +1 −1

## Checks

| Command | Exit | Result |
|---|---|---|
| `node scripts/build.mjs` · `npm run typecheck` | 0 | clean |
| `npx prettier --check` · `npx eslint` on the five code files | 0 | clean |
| `node --test` on body-row-cells, body-row-dish, body-row-explanation, breastplate-words, data, map-landscapes, cooling | 0 | 132 pass, 0 fail |
| `python -B -m unittest tests/quality/test_function_and_file_size.py` | 0 | 2 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| `node balance/cli.mjs progression --maps slopeRidge,slopeRidge2,slopeRidge3 --thing-program slopeRidgeTunic --holder-programs slopeRidgeWarmTunic`, at −22 and at −26 | 0, 0 | the tables above; under a minute each |

Not run: the full gate `npm test`, left to CI by the human's rule. No check ran longer than 15 minutes.

**Walk:** none; this step alters no behaviour a user sees, only comments and foundation text.

**Reaches beyond the dispatch:** the two measurements. The return step asks for none; I ran them because the comment above `slopeRidge` contradicted the formula. For the second I set `slopeRidge` to −26 in this worktree's `maps.ts`, then put the file back and rebuilt; the commit holds −22. While it ran, about half a minute, the worktree and its `dist/` held −26. Both runs wrote their results to the shared store `.runs/pomiary/saved`.

**Working copies:** none made. Plain logs and helper scripts stay in `.runs/author/`, which git ignores.

**Other places that state what changed:** searched `foundations/`, `guidelines/`, `src`, `tests`, `balance`, the skills and the README for the old temperatures, the old bound, snow at 7 °C, the names of the changed maps and the wall of clothing. Found and changed: the places under "What this step corrected". Named only: `tests/sim/reference-programs.mjs:1404` and D-542 (*Rationale*) call clothing what Zbocze — grań asks for. They hold at −26, and at −22 only in that the coat makes the run shorter; they wait for the answer above.

**Defects left uncorrected:** the concern above. No other.

**Unread material:** the scan of all decisions for words of temperature was read filtered by those words, not whole.

**Searches not found or unclear:** none

## Choices

- **Eighteen decisions keep their old `tests:` description** (D-18, D-57, D-59, D-60, D-61, D-122, D-135, D-141, D-212, D-249, D-337, D-341, D-346, D-369, D-377, D-378, D-441, D-515). This change moved their tests to another map or another minute, not what the tests check. Rejected: removing the descriptions, which would mean comparing 18 entries with tests outside the task. Cost if wrong: those descriptions go in a later change.

## „−26 for Zbocze — grań”

- **Commit:** `571cf5559` (not pushed)
- **Decided by:** the day's coordinator on the human's behalf; **not confirmed by the human**, whose accepted list says −22.

**Changed:** `src/browser/sim/data/maps.ts` +5 −6: the temperature of `slopeRidge`, −22 to −26, and the comment above it, which again says that „Otul” alone does not hold a bare body warm there. A body with nothing worn now lasts 19 game minutes without fire, not 22. `reports/temperatures.md` has the new row; the table in `reports/author-report.md` still shows −22, as it stood then.

**The coordinator's condition holds.** In the −26 measurement the program with „kaftan ze skóry” took its whole stock from maps that stand before Zbocze — grań, and solved 100 % of map runs.

**Nothing else had to change:**
- No test pins the temperature of this map, so none was altered, and none would fail if the number moved. I added none: D-449 leaves such a number free where no decision names it.
- No foundation entry, guideline or skill names −22 for it. D-1029 holds: the ridge stays colder than the pass (−16 to −19), and −26 is milder than grań II (−28).
- `tests/sim/reference-programs.mjs` and D-542 say that this map asks for clothing. That is true again, so neither was touched.

| Command | Exit | Result |
|---|---|---|
| `node scripts/build.mjs` · `npm run typecheck` | 0 | clean |
| `npx prettier --check` · `npx eslint` on `maps.ts` | 0 | clean |
| `node --test` on the 17 files that name the map or test maps and cooling | 0 | 336 pass, 0 fail |
| `python -B -m unittest tests/quality/test_function_and_file_size.py` | 0 | pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

**Not run:** the full gate (left to CI) and any measurement, as told. The −26 table covers only grań, II and III. Every map after them in the data's order may shift a little through the practice and stock, so the full measurement on GitHub has to run on this commit. `reports/measurement-full.md` is of the −22 state. The new number was not seen in the browser.

## The fix of the return step

- **Status:** `done`
- **Commit:** `f289e2c7b` (not pushed), `foundations/decisions.md` +1 −1

**Finding 1 (Important): fixed.** D-388, *Rationale*, now says 95% at −9 °C with the sticks of Las, in place of 94.2%. The finding is right: in `reports/progression-runs.md`, run a3 (94.2 %) still had the three beaten attacks run a1 had set, and run o1 (95 %, median 651) is the one at −9 °C with the map's own two. I took the number from a3 without following the settings carried over from a1. I compared the paragraph's other shares with the record again: 95.6 (r1), 92.2 (a4), 93.6 (Las), 95.6 at a streak of 600 (o2), 95.2 with a third beaten attack (a1). All agree. The conclusion stands.

The same mix-up is in `reports/author-report.md:167`, "94.2 to 95 against 93.6" for temperature alone: read it as 95. I left that report as it was.

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `git grep` for 94.2 % in foundations, src, tests, guidelines, .claude | 1 | no hit left |

Not run: tests, build and measurement; only a number in the prose of a decision changed.

**Defects left uncorrected:** the Minor findings of the review, by the coordinator's instruction; I was not given them and did not read them. I met no other defect.
