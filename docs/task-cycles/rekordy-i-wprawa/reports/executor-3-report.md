# Executor report: slice 3 (the kept documents and the tests that read them)

**Status:** done with concerns

**Worktree:** `.runs/wt-slice-3`, branch `slice/rekordy-3`
**Base:** `0c5b56a1c`
**Commit:** `8dcf6f0d5` test: :white_check_mark: hold the records of characters and journeys in the kept documents (not pushed)

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/sim/saved-game-fixture.mjs` | 14 | 0 |
| `tests/sim/carried-fields-fixture.mjs` | 8 | 0 |
| `tests/sim/saved-game-journey.test.mjs` | 10 | 2 |
| `tests/sim/team.test.mjs` | 6 | 0 |

`tests/sim/saved-game-documents.mjs` was read and not changed: it needed no new number.

### What changed

- `saved-game-fixture.mjs`: every character of `DOCUMENT` (ids 1 to 4) and of `HEADQUARTERS` (id 1) gets `farthest` and `farthestReturn`. Values: Ala 7/3, Ola 2/0, Ewa 0/0, Ula 9/4 (id 4 is the journey's character), HEADQUARTERS Ala 7/3. Ala and Ula both have the two records above 0 and different from each other. `JOURNEY` gets `practiceFrom: 3` and `farthestBefore: 6` (above 0, below the character's present 9; `practiceFrom` is not above `farthestBefore`; the character's `farthest` 9 is not below `farthestBefore` 6 or the journey's `farthest` 5). The comment above them is on the same lines.
- `team.test.mjs`: the three created characters in the expectation of `created(...)` get `farthest: 0` and `farthestReturn: 0`. Nothing else in the file changed.
- `saved-game-journey.test.mjs`: two tests set the journey's `farthest` (40 and 500 in the loaded cases) above the fixture character's 9. The strict load requires the character's `farthest` to be no lower than the journey's, so the two edits also set the team character (`id === 4`) `farthest`: to 40 in the test of the tile not revealed, and to `Math.max(farthest, 9)` in the loop of the farthest tile. The expected outcomes are unchanged. The refused values are tested against the journey alone, as before.
- `carried-fields-fixture.mjs`: `game.journey.practiceFrom` and `game.journey.farthestBefore` are listed as skipped with a new reason constant `JOURNEY_BOUND`. The character records `farthest` and `farthestReturn` need no row: the table treats them as carried, and the test passes without one.

No expectation was changed beyond the new numbers. No test was skipped, weakened or removed.

## Checks

Memory at the start: 14.86 GB free. Every test ran through the shared queue `python <the shared queue script> -- <command>`, with `--test-concurrency=2`.

| Check | Command | Result |
|---|---|---|
| Dependencies | `npm ci` (via queue) | exit 0 |
| Build | `npm run build` (via queue) | exit 0 |
| Batch 1, before any edit (the base) | `node --test --test-concurrency=2` on the 23 named files | exit 1: 512 tests, 432 pass, 80 fail |
| Batch 1, after the fixture and journey-test edits, before the skip row | same | exit 1: 512 tests, 511 pass, 1 fail: `every field of a full document of the current version is carried or listed as skipped`, with `game.journey.practiceFrom` and `game.journey.farthestBefore` neither carried nor skipped |
| Batch 1, final | same, after the skip row | **exit 0: 512 tests, 512 pass, 0 fail** |
| Batch 2 | `node --test --test-concurrency=2` on `tests/sim/carried-fields.test.mjs`, `tests/sim/carried-fields-26.test.mjs` to `carried-fields-52.test.mjs`, `tests/sim/carried-sweep-1.test.mjs` to `carried-sweep-4.test.mjs` | exit 0: 33 tests, 33 pass |
| Extra files the handoff named | `tests/sim/carried-combat-set.test.mjs`, `carried-decisions.test.mjs`, `carried-trees.test.mjs`, `carried-outings.test.mjs`, `tests/view/page-carried-save.test.mjs`, `tests/view/page-restore.test.mjs` | exit 0: 69 tests, 69 pass; no expectation changed |
| Types | `npm run typecheck` (via queue) | exit 0 |
| Lint | `npx eslint` on the four changed files | exit 0 |
| Format | `npx prettier --check` on the four changed files | exit 0 |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | exit 1, 8 errors; none in the four changed files (see below) |

The logs are in `.runs/wt-slice-3/.runs/executor-3/` (ignored by git).

Not run, as the limits of the user require: the full suite, and the whole directories `tests/sim` and `tests/view`. `tests/sim/closed-outings.test.mjs` was not run; the handoff puts it in Slice 8.

### Own-work check

- Requirement: the fixture must hold a character with both records above 0 and different, and a journey with `practiceFrom` above 0, so that a mix-up of the fields shows. Check: the values above, read against the batch 1 and batch 2 runs. Result: all pass. I did not break the reader on purpose to see a test fail; this slice changes only test files, so the fail-first check was the base run (80 fails).

### Foundation check: 8 errors

- `tests/sim/carried-journey.test.mjs:79,103,362`, `tests/sim/carried-versions.test.mjs:1446`, `tests/sim/closed-outings.test.mjs:303`: the quotation stands in no binding sentence of `D-546`.
- `tests/sim/journey-beside.test.mjs:195`, `tests/sim/journey-run.test.mjs:511`: the quotation stands in no binding sentence of `D-200`.
- `foundations/invariants.md:1652`: `journey-practice` reads `test` and no test cites it.

None of these is in a file this slice changed. I did not run the check on the base `0c5b56a1c` to prove they were there before, so this is unverified. The handoff allows only errors Slice 1 left, and I cannot confirm these are those.

## Concerns for the orchestrator

1. **Save version not raised.** `SAVED_GAME_VERSION` is 53 (`src/browser/sim/saved-game.ts:153`). Slice 2 (`453f14629`) added two required `Character` fields and two `GameJourney` fields without raising it. `guidelines/coding-saved-game.md` says a change of the game state shape raises the version, unless no save of the current version exists anywhere. The fixture comment says no version 53 save exists on any server yet. Version 53 is already on `origin/main` (`cecfa9a1c`), and I cannot see from here whether any server holds it. I did not raise the version, because the handoff does not ask for it. Question: should Slice 2 or a later slice raise it to 54, or is 53 still unreleased?
2. **The foundation errors** above: not checked on the base.

## Unread material

- `foundations/decisions.md` D-206, D-213 and D-1531 (the ranges in the handoff), and `foundations/invariants.md` `save-version` and `saved-game-reader`: not read. I worked from the handoff's copied passages and the Slice 2 diff.
- `src/browser/sim/saved-game.ts:857-918` and `:2300-2345`, and `src/browser/sim/types.ts:940-970` and `:1063-1110`: read only through the Slice 2 diff (`git show 453f14629`), not whole.
- `guidelines/coding.md`, `guidelines/coding-saved-game.md`, `guidelines/testing.md`: read whole.
- `tests/sim/carried-fields.test.mjs` and `tests/sim/carried-version-groups.test.mjs`: not read whole; they ran.

## Searches not found or unclear

- Places outside the slice that state the character's fields or the journey's numbers (the search of section 1): not done in full. The slice changes test files only, and no product text was changed, so this search is for the orchestrator.
- The fixture comment "No saved game state of version 53 exists on any server yet" (`tests/sim/saved-game-fixture.mjs`, above `DOCUMENT`): I could not verify it. See concern 1.

## Walk

Not needed: the slice alters no behaviour a user sees; it changes test fixtures and expectations only.

## Working copies

No working copy was made besides the slice worktree itself and its `node_modules`, installed by `npm ci` in that worktree. Nothing was removed.
