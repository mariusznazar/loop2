# Slice 16 — report

- **Status:** done

## Files and commits

Commit `aa20af45392f2b908fdb5a3ef1da02eb02709f1e` on task/kucharz (base e8d34c52). No product code changed.

| File | Added | Removed |
|---|---|---|
| `tests/sim/saved-game.test.mjs` | 15 | 6 |
| `tests/sim/saved-game-pieces.test.mjs` | 56 | 2 |
| `tests/sim/saved-game-spells.test.mjs` | 8 | 3 |
| `tests/sim/saved-game-camp.test.mjs` | 3 | 1 |

What the change holds:

- Version 38 where the tests named 37; version 37 refused as `version` (the server's save, the list of other versions, its own entry of `DOCUMENT_OF_VERSION`, and held over the documents of the pieces and spells tests).
- A new test of the lantern: at chest, map run backpack and combat result backpack it loads at `wear` 359 of 360 and is refused as `shape` at `wear` 360 and with no number.
- Camp: the stop `energy` loads as it stands; the same stop with a foreign key is refused as `shape`. The unknown kind of stop was already held by "a stop of no kind". The `withCamp` helper no longer overwrites the version with 37.
- Two tests that failed on the base of the slice because Slice 15 added the lantern to the fixture: the count of the map run's backpack is 19 instead of 18 (the document holds one lantern more), and `withCarrierCount` writes `lantern: 0` (a backpack holds every item of the data). The cause lies in the data, not in the code under test.
- The document with the lantern, the action `lanternCampfire` and the stop `energy` is the fixture of Slice 15, which the existing load test holds whole.

## Checks

On the base (before the edit), each `npm test -- <file>` through `heavy.py`:

| File | Exit | Tests, failed |
|---|---|---|
| `saved-game.test.mjs` | 1 | 95, 2 (backpack count 19 != 18; combat result's backpack refused as `shape`) |
| `saved-game-pieces.test.mjs` | 1 | 27, 1 (version 37) |
| `saved-game-spells.test.mjs` | 1 | 16, 2 (version 37) |
| `saved-game-camp.test.mjs` | 1 | 16, 6 (`withCamp` wrote version 37) |

These failures are the ones this slice's Goal repairs.

After:

- `npm test -- tests/sim/saved-game.test.mjs` — exit 0, 96 of 96
- `npm test -- tests/sim/saved-game-pieces.test.mjs` — exit 0, 28 of 28
- `npm test -- tests/sim/saved-game-spells.test.mjs` — exit 0, 16 of 16
- `npm test -- tests/sim/saved-game-camp.test.mjs` — exit 0, 16 of 16 (run again after the breaks, exit 0)
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors
- Not run: the full gate (CI's, as the common handoff gives).

Failing runs of the invariant tests (`save-version`): each break of `src/browser/sim/saved-game.ts` below was made alone, run, and the file restored (probe: `reports/slice-16-break.py`, run once through `heavy.py` with `NODE_OPTIONS=--max-old-space-size=2048`; `git status` showed only the test files afterwards).

| Break | `npm test --` file | Exit | What failed |
|---|---|---|---|
| the strict load admits version 37 | `saved-game.test.mjs` | 1 | 3 tests: server's save, other versions, document of version 37 |
| `wear >= wearLimit` became `wear > wearLimit` | `saved-game-pieces.test.mjs` | 1 | 5 tests, the lantern's at "a wear at its minutes, at the chest" |
| a lantern's missing number admitted | `saved-game-pieces.test.mjs` | 1 | 5 tests, the lantern's among them (the break also drops the exact-keys check of `numbers`) |
| the stop `energy` no longer checks its keys | `saved-game-camp.test.mjs` | 1 | the refusal test of the camp |

For the second lantern break the lantern test's own message for "no number" was not read; the failure of the test was.

## Own-work check

Requirement most at risk: the lantern refusals could be vacuous (refused for another reason, such as a count that disagrees). Check: the same placement with `lantern(360, 359)` must load into the state it describes, at each of the three places, and the two breaks above must fail the test. Both showed so.

## Walk

The slice changes tests only and alters no behaviour a user sees.

## Choices

- The lantern test stands in the pieces test file and covers the three places a lantern can stand in; a gear slot takes none. Rejected: the chest alone. Cost if wrong: a few lines of test.
- The message "no second raise of the version" in the spells test kept, its number alone changed. It tells of an earlier change and reads oddly now; not rewritten.

## Reach beyond the dispatch

- `src/browser/sim/saved-game.ts` `piece()` and the version check, and the lantern's row in `src/browser/sim/data/items.ts`: to write the breaks and the lantern's numbers.
- The sentences of D-1016, D-469, D-471 and D-1004 that name the lantern or the stop: for the source of the expected values.

## Working copies

`.runs/executor-16/` (scripts and logs) — removed. The probe script is kept as `reports/slice-16-break.py`.

## Other places that state what changed

Searched: `SAVED_GAME_VERSION, <n>`, "current version <n>", "<n> is the current" over tests, src, guidelines, foundations, scripts, balance and .claude, and `(version|wersj…)\s+37` over every tracked file outside `.the-way` (carried documents and the decision log left out). Changed in the four files of the Change. The two hits left are right as they are: the refusal message for version 37 in the spells test, and `tests/sim/saved-game-fixture.mjs:73`, which says what version 37 brought.

## Unread material

None of the passages of *Read* left unread; of `tests/sim/saved-game.test.mjs` only the named ranges and the places found by search were read.

## Searches not found or unclear

None.

## Problems observed

The base of this slice had 11 failing tests across its four files; all four files pass now.
