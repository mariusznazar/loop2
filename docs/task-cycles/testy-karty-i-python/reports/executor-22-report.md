# Executor 22 report

**Status:** done

Commit: the last commit on task/testy-karty-i-python ("test: :recycle: pass the traits, skills, backpack, gear, wear and pieces of newMapRun as one options object ...").

## Files changed
9 files in tests/sim/ (actions, combat-spells, counter, deeper-branches, eating-time, gear-combat-wear, gear-combat, gear-state, judging; `.test.mjs`): 41 added, 45 removed. Each call of `newMapRun` with more than four arguments (11 calls) now passes the one options object; a positional `undefined` became a missing field. No expectation changed. Prettier reformatted actions and eating-time.

## Checks
- `npm test -- tests/sim/<file>.test.mjs` for each of the nine files: exit 0 each.
- `npm test -- tests/quality/test_quality_invariants.py`: exit 0 (8 tests OK).
- `npx prettier --write` on the nine files: exit 0.
- Not run: full gate (by rule), foundation check (no decision line touched).

## Own-work check (WAY-164)
Requirement most likely missed: each call keeps the values it passed (a wrong field mapping, e.g. the `wear` counts in actions.test.mjs, or `backpack` against `backpackPieces`). Check: compared each call with the old positional order traits, skills, backpack, gear, wear, backpackPieces, gearPieces (run.ts:451-466) and ran the nine files with unchanged expectations. All pass; mappings match.

## Other places that state what changed
Searched `newMapRun(` in tests/sim: the other files hold calls of four arguments or fewer, outside this slice's Change. No call with more than four arguments is left in the nine files. Nothing else states the positional form.

## Unread material
none

## Searches not found or unclear
none

## Reaches beyond the dispatch
none

## Working copies
none made.

## Walk
Alters no behaviour a user sees: only the call shape in tests changed.
