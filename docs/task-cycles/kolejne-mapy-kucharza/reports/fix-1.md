# Fix of the findings of the review of the whole change

**Status:** done

Commit `34b069924` on `task/kolejne-mapy-kucharza-s14`. No product code and no instrument code changed: an entry, a skill and tests only. The crash of the instrument and `dishes.test.mjs` are the commits `e0bcc883e` and `18096810c`, reported in `executor-14.md`.

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 5 | 5 |
| `.claude/skills/loop2-balance/SKILL.md` | 8 | 4 |
| `.agents/skills/loop2-balance/SKILL.md` (the same bytes) | 8 | 4 |
| `tests/balance/meat-stock.test.mjs` | 4 | 2 |
| `tests/sim/carried-versions.test.mjs` | 14 | 0 |
| `tests/sim/fed-map.test.mjs` | 5 | 1 |
| `tests/sim/hut-and-wreck-maps.test.mjs` | 1 | 1 |
| `tests/view/scene-landscape.test.mjs` | 23 | 0 |

## Findings

1. **D-1352 and the skill say less than the instrument does: fixed.** D-1352 has a second paragraph: the runs of the supplier of a fed attempt bring carcasses out for the meat of the list and, whatever the list asks, for the meat the program of its candidate takes, up to the fill target. The last sentence of the first paragraph now begins "Save for the supplier of a fed attempt". The bullet "Meat" of both skill copies says the same. The two cases of `meat-stock.test.mjs` about the supplier carry a `decision:` line for the new sentence.
   *Verification* now reads `none`, so the "violates" example is gone and not narrowed: every sentence has a test with a `decision:` line, and the template gives such a decision no pair of examples. The old statement "No invariant and no test checks any part" was already false.
2. **Only the wolf's carcass counts: fixed in the words, not in the code.** D-1352 and the skill now say that meat counts as the carcasses of the one kind that gives the fewest pieces; the *Rationale* and the skill say that a map whose creatures leave only the bear's carcass gives no meat.
   Rejected: counting either carcass in the code. It needs a second way of counting in every comparison of stocks, for a case no map has. Cost if wrong: a later cook's map with bears alone gives no meat until the rule is widened.
3. **Layout of those fed: fixed.** A new case in `scene-landscape.test.mjs`: a rock at column 282 stands in the place of the residents (their hut ends at 295) and not in that of the lynxes (they end at 237). The test is seen failing with the place counted for all groups together, and with the place counted without the background.
4. **The check of the mark off the tile of those fed: fixed.** The case in `fed-map.test.mjs` now has two resources, one with the mark. The mutant `some` to `every` in `map-checks.ts` fails it.
5. **The version 52 save: fixed.** A new case in `carried-versions.test.mjs`: the carried game has the same three solved maps, and neither „pemikan” nor „polewka ziołowa” in its Understanding or its chest. Seen failing with `slopeHut` put among the solved maps of the document. The half about the dishes was not seen failing.
6. **Comment in a test: fixed.** "two maps of the cook".

## Foundation entry

D-1352, changed, mark `the cycle's`.

- In English: meat in a stock is counted as carcasses of the kind that gives the fewest pieces, and the supplier of a fed attempt brings carcasses out also for what its candidate's own program takes.
- Po polsku: mięso do zapasu liczy się w tuszach tego rodzaju, który daje najmniej kawałków, a wyprawy na mapę zaopatrującą przynoszą tusze także na to, co bierze program mapy zaopatrywanej.
- The plan's row 13 reads "the carcasses it is dressed from" and "a list that asks for no meat … keeps its runs". The new words narrow the first and add an exception to the second, so the human is to see them at the merge.

## Checks

| Command | Exit code |
|---|---|
| `npm test -- tests/balance/meat-stock.test.mjs`, 10 pass | 0 |
| `npm test -- tests/sim/hut-and-wreck-maps.test.mjs`, 12 pass | 0 |
| `npm test -- tests/sim/fed-map.test.mjs`, 9 pass; with the mutant: 1 fails | 0; 1 |
| `carried-versions.test.mjs`, 109 pass; first form of the new case: 1 failed, it read a field that is null; with the changed document: 1 fails | 0; 1; 1 |
| `scene-landscape.test.mjs`, 28 pass; first form of the new case: 1 failed, the rock also broke rule 3; with each of the two breaks: the new case fails | 0; 1; 1 |
| `npm test -- tests/quality/test_function_and_file_size.py` through the queue, before the last edits of two test cases | 0 |
| `foundation_check.py`: 0 errors; `check_instructions.py`: 0 errors, 0 warnings | 0 |
| `eslint` on the changed tests other than `hut-and-wreck-maps`, `prettier --check` on the changed tests | 0 |

The last runs of `carried-versions` and `scene-landscape` were made with `node scripts/test-node-file.mjs` on the build `npm test` had made. The full suite was not run; it is CI's.

Own-work check: the requirement most likely missed is that the new case of finding 3 holds the background too. It did not at first: with the background left out of the place the case still passed, since the rock at column 275 reached the last resident in perspective. The rock moved to column 282 and the case fails then.

**Other places that state what changed:** searched "carcass" in the `.md` files and `balance/`, `D-1352` in the whole repository. The head comments of `balance/stock.mjs` and `balance/character.mjs` stay true. Changed: the two skill copies and the `decision:` lines. No code was taken over.

**Reaches beyond the dispatch:** `plan.md` row 13 and Slice 3, `executor-3.md`, `executor-17-probe-52.mjs`, for what each finding had been checked with.

**Working copies:** scripts in `.runs/wt-14/.runs/executor-14/`; see `executor-14.md` for their removal.

**Defects left uncorrected:** none met.

**Unread material:** the changed test files were read in the passages concerned and not whole, save `meat-stock.test.mjs`. Examples of decisions of the-way (`elements/decisions/examples.md`) were not read.

**Searches not found or unclear:** none.
