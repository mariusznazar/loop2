PASS f289e2c7bc9abc8c8fe419c6e077daabe0c5ca52

Range read: `git diff da4175483 f289e2c7b` (two commits, 2 files). No blocking finding.

## The finding of the findings file

1. **Fixed** (`f289e2c7b`). D-388, *Rationale*, gives 95% at −9 °C with the sticks of Las, the share of run o1, which had the map's own two beaten attacks. The other shares are unchanged and agree with `reports/progression-runs.md`. `git grep 94.2` finds nothing in `foundations`, `src` and `tests`.

## The later change `571cf5559`: Zbocze — grań at −26 °C

It keeps to the task and the foundation.

- **The task:** *To do* 4 gives the ridge −22 to −31 °C. The answer to question 5 says to correct a map first by its temperature, within what fits the place, and only then by another number. So the way chosen is the one the task sets. This settles the doubt my report on the return step raised against −26, where I had not weighed that answer.
- **D-1029:** the number stays in the bounds of the place, colder than the pass (−16 to −19), milder than grań II (−28, in a blizzard) and grań III (−31, at night). A higher place at dawn explains it to the player. The purpose of the map made the human's side look at it, but it did not take the temperature out of its place.
- **The condition of the coordinator holds:** „kaftan ze skóry” takes two wolf hides. Wolves attack on the maps before, and the craftsman, who makes it, is met at the entrance of Zbocze, the map that opens grań (row 14 against row 15 of the data). In `wall-of-clothing-at-26.md` the program with the coat took its whole stock from maps up to Zbocze.
- **The wall is back:** a bare body loses 0.10304 °C a minute against 0.1 of „Otul”, and in the coat 0.0762. Without the coat 50 % of map runs are solved, with it 100 %. So nobody is refused entry for lack of it (D-448). The map is harder than Zbocze: 31.8 % against 81.6 %.
- **Texts:** the comment above `slopeRidge` is true again, and with it `maps.ts:585` and `:618`, `reference-programs.mjs:1404`, the comment of `map-catalog.test.mjs` and D-542. My Minor finding 2 on the return step is gone. No place names −22 °C for this map any more. No test pins the number, which D-449 allows.

## New findings

**Critical, Important:** none.

**Minor:** none new. Minor 1 of my report on the return step stays: the measurement in D-388 has no date.

**Out of the task's scope:** none.

## Still open, not findings

1. **The human's word on −26 °C.** The list the human accepted says −22. The coordinator chose −26 on the human's behalf, and the human has not confirmed it. The request has to say so.
2. **The full measurement on this map data.** `measurement-full.md` is of −22 °C. The acceptance criterion, every map "yes" twice in the last measurement of all maps, is met only when the run on `571cf5559` ends well. That run holds for this head too, since `f289e2c7b` changes only a decision. The maps after grań in the data's order may shift through practice and stock. The request takes its tables from that run, with grań at −26 °C and 19 minutes without fire.

**Changed invariant tests:** none.

**Declined to judge:** whether −26 °C is the number the human wants.

## Checks

Run in a worktree of `f289e2c7b`, the installs, builds and tests through the queue `heavy.py` with 5 GB kept free.

| Command | Result |
|---|---|
| `npm ci`, `npm run build` | exit 0, exit 0 |
| `node --test --test-concurrency=2` on the 12 files of `tests/sim` and `tests/view` that name the map, with cooling, map-landscapes, map-card and scene-frost-contrast | 281 pass, 0 fail, exit 0 |
| `npx prettier --check` and `npx eslint` of `src/browser/sim/data/maps.ts` | exit 0, exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors, exit 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn, exit 0 |
| `mapCooling` and `minutesWithoutFire` of the built game on `slopeRidge`, by `node --input-type=module -e` | 0.10304 °C a minute, 19 minutes |

Not run: any measurement, as the dispatch says; the full gate `npm test`, by the human's rule, left to CI. No check took more than 15 minutes.

**Reaches beyond the dispatch:** none

**Working copies:** a worktree at `.runs\review-whole\ret2`, removed with `git worktree remove --force` and `git worktree prune`; the directory `.runs\review-whole` is removed too.

**Unread material:** none

**Searches not found or unclear:** none
