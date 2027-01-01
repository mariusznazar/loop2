# Report — slice 6 (executor)

**Status:** done

## Files and commit

Commit `442ee13835adcbb85c1005be8995b8eba8a28653` on `task/pierwsza-podroz-s6`, not pushed.

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/saved-game.ts` | 61 | 17 |
| `tests/sim/saved-game-dish.test.mjs` | 1 | 1 |
| `tests/sim/saved-game-documents.mjs` | 3 | 3 |
| `tests/sim/saved-game-fight.test.mjs` | 1 | 1 |
| `tests/sim/saved-game-fixture.mjs` | 12 | 3 |
| `tests/sim/saved-game-journey.test.mjs` | 137 | 2 |

The version is 51. The load now refuses: a pace that is no journey pace (1, 2); a `farthest` that is no whole number from 0 or lies below the distance of the character's tile; a journey mark with a reason other than `contradictory` or `covered`, at a rule its copy does not hold, below 15 000 ms in an ended journey, or with a non-null `outing`. The writer needed no change, since it spreads the state.

## Checks

Each test ran as `LOOP2_INVARIANT_PROCESSES=2 npm test -- tests/sim/<file>.test.mjs`.

- Failing run first: `saved-game-journey` exit 1 (37 pass, 3 fail), with version 51 and the new keys read through unchecked. The failures were assertions "pace 0", "farthest 1" and "reason notBrought", in the three new refusal tests. This is also the failing run of the `save-version` tests.
- Passing runs, all exit 0: `saved-game-journey` 40, `saved-game-dish` 15, `saved-game-fight` 7, `saved-game-camp` 16, `fault-marks` 18, `fault-marks-kept` 18, `outing` 21, `journey-run` 21, `journey-faults` 7.
- `npx prettier --check` and `npx eslint` on `src/browser/sim/saved-game.ts` and `tests/sim/saved-game-*.mjs`: exit 0 on the final code (an earlier ESLint run found one unnecessary type assertion, which I fixed).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- Not run: `saved-game.test.mjs` and the reader tests (announced for Slice 7), `saved-game-pieces` and `saved-game-spells` (Slice 8), the other importers of the fixture (not in *Checks*), the full suite, the quality tests.
- No command ran over 15 minutes, and no long measurement is left to the orchestrator.

## Own-work check

Requirement: D-386, the load admits every state the game makes, here with the new `farthest` and marks. A one-off script took journeys with covering and contradicting programs, with and without practised skills, saved and loaded states every 7 minutes, edited the program, discarded the edits, ran on, settled the death and restarted.

- Result: 2232 states loaded, 1582 of them with marks. No returned journey was among them; the new test covers one minute by minute.
- Two earlier runs of the script failed through faults of the script itself: it called `discardCopyChanges` with nothing to discard (exit 1), then saved a death before `settleJourneyDeath` (exit 1, refused by the existing `deathSettlement` check). After fixing both, the final run passed.

## Walk

No screen changes. The player-visible effect is that the saved game keeps the journey pace, the farthest tile and the marks across a reload. The plan leaves the walks to Slice 25.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The entry loop is shared (`faultEntries`) by the map-run faults and the journey faults | A copy for the journey | One function is split again |
| A journey's `outing` must be null, as its type comment says | Reading it like the map run's | A later task that names an outing for a journey loosens one line and raises the version |
| `farthest` has no upper bound | Bounding it by the revealed world: the task asks for none | A damaged save shows a large „Najdalej” |
| `DOCUMENT` holds `journeyPace: 2`, so that it differs from the default Slice 7 gives | 1 | none |

Changed test expectations, all caused by the requirement: the version 50 to 51 in `saved-game-dish` and `saved-game-fight`; in `saved-game-journey`, the character moved to (40, -7) now has `farthest: 40`, and the hand-ended journey now has no counting mark.

The number becomes 52 when main is joined (plan, *Choices*).

## Reach beyond the dispatch

- `src/browser/sim/rule-faults.ts`, `fault-marks.ts`, `outing.ts`, parts of `game.ts` and the diff of commit `801a7c7ef`: to learn which marks and `farthest` values the game makes.
- D-425 and `function-and-file-size`: `saved-game.ts` is a listed exception to the file limit, so no move was made first.
- D-1475: which reasons a journey can give.
- `tests/sim/journey-fixture.mjs`, `fault-marks-fixture.mjs`, `journey-faults.test.mjs`, `journey-size.test.mjs`: fixtures for the new tests, and the effect of the larger `JOURNEY` fixture.

## Working copies

`.runs/slice-6/.runs/executor-6/` (logs and the probe script) is removed. `dist/` was patched once to trace a refusal and then rebuilt with `node scripts/build.mjs`.

## Other places that state what changed

Searched for the version number (50 and 51 beside "version" and "wersja"), `SAVED_GAME_VERSION, 50`, and the importers of the two fixtures.

- Changed, inside *Change*: the comment over `DOCUMENT` in `tests/sim/saved-game-fixture.mjs`, and the comment over `JOURNEY_DOCUMENTS` in `tests/sim/saved-game-documents.mjs` (it said no earlier version holds a journey, and 50 does).
- Named only, outside *Change*:
  - `foundations/decisions.md`, D-130, *Verification*: "No invariant and no test checks ... where its pace is kept". The new test of the pace in `saved-game-journey.test.mjs` now checks it and carries a `decision: D-130` line. The foundation check passes, but the sentence is out of date.
  - `guidelines/coding-saved-game.md`, "Odmowa zamiast wyjątku": the list of fields that must agree does not name `farthest` against the character's tile.
  - `tests/sim/saved-game-spells.test.mjs:261,264,767` and `saved-game-pieces.test.mjs:284` hold 50 (Slice 8).
  - `tests/sim/saved-game.test.mjs` holds 50 as current (Slice 7).

## Unread material

- `src/browser/sim/types.ts`: read the lines 1060–1300 and the diff of Slice 3, not lines 1080 onward as a separate whole.
- `task.md` and `plan.md`: only the passages of the slice, the section of Slice 7 and *Choices*.

## Searches not found or unclear

none
