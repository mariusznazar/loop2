# Author fix report: review of the whole change

**Status:** done

## Commits

- `1930389db` fix: :bug: agree the two records of a journey fight, and close the review's findings (pushed)

## Findings

| Finding | Outcome | How | Check that shows it |
|---|---|---|---|
| I1, D-142 says of every attack what holds for maps | fixed | D-142 now says „An attack of a map run uses …” and „two continuing map runs on one seed …”; the `decision:` lines in `encounters.test.mjs`, `data.test.mjs` and `map-card.test.mjs` follow | `foundation_check.py`: 0 errors |
| I2, „no words of that distance” unchecked | fixed | the journey case of `combat-line.test.mjs` asserts the line equals that of the same fight on a map with 99/99; that of `opponent-row.test.mjs` asserts the row's text equals that on a map; both cite the D-1264 sentence | words added to the line and to the row in a copy of the build: each file 1 failed |
| M1, load does not compare the fight going on with `lastCombat` | fixed for the distance | `journeyOf` refuses a fight going on whose `lastCombat`, with no result yet, has another distance; one case added to the refusal test; `guidelines/coding-saved-game.md` says it | new check switched off in a copy of the build: the refusal test fails; the review's probe: „distance loaded: false” |
| M2, the test's comment and name tell the history | fixed | both now state the rule only | read |

Left as on the base, not part of the finding's field: a crafted save whose two records name different creatures or minutes still loads (the review's probe: „creature loaded: true”). The reviewer named a comparison of the whole record as the better form; it changes what the load refuses for map runs too, so I kept the fix to the distance.

## Files changed

- `foundations/decisions.md`
- `guidelines/coding-saved-game.md`
- `src/browser/sim/saved-game.ts`
- `tests/sim/data.test.mjs`, `encounters.test.mjs`, `journey-attacks.test.mjs`, `map-card.test.mjs`, `saved-game-journey.test.mjs`
- `tests/view/combat-line.test.mjs`, `opponent-row.test.mjs`

## Checks

- `npm run build`: exit 0. `eslint` on the changed files: exit 0. `prettier --write` on the changed code and tests: nothing changed.
- `node --test --test-concurrency=2` through the shared queue on `combat-line`, `opponent-row`, `journey-attacks`, `saved-game-journey`, `encounters`, `data`, `map-card`, `carried-fields`: exit 0, 218 of 218.
- Broken code, each with only its test: the three breaks named above, each 1 failed.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors. `tracked_private_paths_check.py tracked-file-private-paths`: 0 listed.
- CI on `1930389db`: run 53138397040, success in all jobs.
- Not run locally: the whole suite and the gate, by the handoff's rule. No command ran longer than 15 minutes.

## Own-work check

Each finding against its check, as in the table above. The all-maps comparison was not repeated: the fix changes no code of a run, only the load of a journey.

## Reaches beyond the dispatch

none

## Working copies

`.runs/author/` (build log, test log, a broken copy of the build and of the tests): removed.

## Other places that state what changed

Searched the tree for the two D-142 sentences: the three test files, changed. `guidelines/coding-saved-game.md` and the comment of `journeyOf`, changed for the new check. Not merged: `origin/main`, as the dispatch says; the conflict in the two copies of `loop2-play/SKILL.md` that my first report names stands.

## Unread material

none

## Searches not found or unclear

none
