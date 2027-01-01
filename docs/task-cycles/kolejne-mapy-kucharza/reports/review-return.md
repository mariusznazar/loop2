PASS e12b95b2c2367ca273c8b9ce23d72e3ac4e0cc70

# Review of the return step

Range: 9f0751928..e12b95b2c, one commit (03eba5b9b) and its merge, 26 lines added and 26 removed, all in
*Verification* fields of `foundations/decisions.md`. No binding sentence changed.

## Blocking findings

none

## Minor findings

1. **Two parts are named unchecked only because a test lacks a line `decision:`.**
   - `foundations/decisions.md`, D-1351: "No invariant and no test checks which recipe each of the two maps
     gives". `tests/sim/hut-and-wreck-maps.test.mjs` holds exactly that, under D-1006. With the two recipes
     swapped in `src/browser/sim/data/map-rows-cook.ts`, four of its cases fail.
   - D-136, a dish brought from home keeps those on a map fed: exercised in part by the solved run of
     „Pustkowie — rozbity wóz” in `tests/balance/craftwork.test.mjs`, which has no line of D-136. I read this
     test and did not run it.
   - Why it matters: an agent reads that no run of the tests guards the recipes and compares by hand. The
     wording follows the template ("A test counts only by its line `decision:`"), so the entry is correct.
   - Smallest fix, for D-1351: one comment line in that test quoting "„Zbocze — chata” gives the recipe of
     „pemikan” …", then the part and its pair leave *Verification*. The author named this (concerns 1 and 2)
     and had no right to edit tests.
2. **"the cook's second map" for „Las — wykrot” can now be read in two ways.** D-1090 (`foundations/decisions.md:7034`),
   D-1330 (`:7066`) and the comment at `src/browser/sim/data/maps.ts:882`. In the data „Zbocze — chata” and
   „Pustkowie — rozbity wóz” now stand before it, and „Las — rozstaje” opens „Zbocze — chata”. The name of the
   map stands beside the words each time, so nobody picks the wrong map. The author named it and left it.

## Declined to judge

- D-376: the condition „Działanie potrawy” asks for at most 240 minutes while „pemikan” works 480. The
  sentence matches the code, this range does not touch it, and the task does not ask for a change. The
  author's report passes it to the request.

## What I checked by reading

For each part the range takes out of the unchecked list I opened the test with its line `decision:`.

| Entry | Part no longer named unchecked | Held by |
|---|---|---|
| D-1090 | no food and no herb on the tile, sticks may, the draw there is lost | `tests/sim/hut-and-wreck-maps.test.mjs`, seeds 1 to 200 |
| D-1350 | 120 and 120 minutes, three residents; two dishes cooked | `tests/sim/hut-and-wreck-maps.test.mjs`; `tests/balance/craftwork.test.mjs` |
| D-1351 | openers, places in the order of the data | `tests/sim/hut-and-wreck-maps.test.mjs` |
| D-387 | base times five, ranks beside it unmultiplied | `tests/sim/dish-effect.test.mjs` |
| D-1023 | numbers of both dishes, no return when chilled, starving or in a fight, work at the camp | `tests/sim/dish-effect.test.mjs`, `tests/sim/dishes-data.test.mjs` |
| D-1006 | which map gives which recipe, by hand and not in a loop | `tests/sim/hut-and-wreck-maps.test.mjs` |
| D-1092 | what „Pustkowie — rozbity wóz” lets in and keeps out | `tests/sim/hut-and-wreck-maps.test.mjs`, `tests/sim/kept-out-items.test.mjs` |
| D-1027 | the two lines and the two explanations | `tests/view/broth-and-pemmican.test.mjs` |
| D-1097 | own backgrounds of a group and their two states | `tests/view/fed-pictures.test.mjs`, `tests/view/scene-fed.test.mjs` |

- The parts still named unchecked are so: one dish does not suffice (the line of D-1350 in `craftwork.test.mjs`
  quotes that sentence but asserts only that both dishes are fed), which frame of the hut is lit, and the
  number of the broth following the data (see the probe below).
- No part that had a test or a pair before lost both. The pairs that stay concern unchecked parts only. The
  example of D-1027 reckons right: three times 0.05 adds 0.1.
- D-1352 is unchanged in this range; each of its sentences has a line in `tests/balance/meat-stock.test.mjs`.
- The fields follow the template: no description of a test, no path, no count.
- No walk is due: no behaviour changes.

## Checks run

In a worktree of the head commit, after `npm ci` and `node scripts/build.mjs`, through the queue with 5 GB free asked.

| Command | Exit code |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree) | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree) | 0, 0 errors, 0 warnings |
| `node scripts/test-node-file.mjs tests/sim/hut-and-wreck-maps.test.mjs` | 0 |
| same, `tests/sim/dish-effect.test.mjs` | 0 |
| same, `tests/sim/dishes-data.test.mjs` | 0 |
| same, `tests/view/broth-and-pemmican.test.mjs` | 0 |
| same, `tests/view/fed-pictures.test.mjs` | 0 |
| same, `tests/view/scene-fed.test.mjs` | 0 |
| same, `tests/sim/kept-out-items.test.mjs` | 0 |
| Probe: `teaches` of the two maps swapped in `map-rows-cook.ts`, then `hut-and-wreck-maps.test.mjs` | 1, as it should: four cases fail |
| Probe: „0,2” written as text in the health sentence of `body-row.ts`, then `broth-and-pemmican.test.mjs` | 0: the part is indeed unchecked, as D-1027 says |

Not run: `tests/balance/craftwork.test.mjs` and `tests/balance/meat-stock.test.mjs`, read only, since this
range changes neither them nor what they test. The full suite is CI's. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md`, the passages on *Verification*: the form of the changed fields.
- The eleven decisions D-136, D-387, D-1006, D-1023, D-1027, D-1090, D-1092, D-1097, D-1350, D-1351, D-1352:
  the binding sentences behind the fields. Of their *Rationale* and *Rejected* I read only what the diff shows.
- The tests above, and `src/browser/view/body-row.ts` and `map-rows-cook.ts` in part, for the probes.
- `review-whole-findings.md` and `return-handoff.md` in `reports/`: what was open and what the step was asked.

## Working copies

`.runs/review-return/wt`, a worktree of the head
commit that held the probes. Removed, with its directory `.runs/review-return`.

## Unread material

none of what the handoff names.

## Searches not found or unclear

none
