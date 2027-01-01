# Report — slice 7 (executor)

**Status:** done with concerns

Concerns: (1) I widened one check of the test of the fields of older versions (see Choices); (2) some places outside my *Change* now state old things (see Other places).

## Commits and files

Base `680ec3bee03b7b1b0b930ac598b0f48df1a29296`, commit `be2294c9c41fe0c2425b926d0c1855eb2b4940c4` on `task/pierwsza-podroz-s7`. Not pushed, not merged.

| File | + | - |
|---|---|---|
| `src/browser/sim/carried-save.ts` | 31 | 15 |
| `tests/sim/carried-document-50.mjs` (new) | 4250 | 0 |
| `tests/sim/carried-fields-50.test.mjs` (new) | 8 | 0 |
| `tests/sim/carried-fields-fixture.mjs` | 17 | 5 |
| `tests/sim/carried-journey.test.mjs` | 74 | 1 |
| `tests/sim/carried-versions.test.mjs` | 26 | 3 |
| `tests/sim/saved-game.test.mjs` | 11 | 3 |

What changed: the carried game takes `journeyPace` from the document where the data hold it, else „1×” (one helper `carriedPace` now serves `pace` too). The Understanding gets „Idź — obóz” through `withWayToCamp` where the carried solved maps open the journeys, added last, so it counts as not seen on Wiedza. Journeys in older saves end as before. Version 50 got its frozen document (`WITH_JOURNEY` at `095ad10f2`, equal to the object by `isDeepStrictEqual` before Prettier), its file of the test of the fields, its row in the test of the versions and a test in `carried-versions.test.mjs`. No new comparison of `version`, so `GROUPS_FROM` is unchanged. The stale comments of `saved-game.test.mjs` that called 50 current now say 51 (the coordinator's note from slice 8 too). `journey.farthest` and `journey.ruleFaults` are listed as skipped, as slice 6 added them to the shape.

## Checks

All `npm test -- tests/sim/<file>.test.mjs` unless said, `LOOP2_INVARIANT_PROCESSES=2`.

Failing runs first:
- `carried-journey` before the code: exit 1 (the pace test and the „Idź — obóz” test failed), later exit 0, 14/14.
- The tests that already passed on the code, seen failing under a temporary break of `carried-save.ts` (`journeyReturned` only for the current version, `lastSeed` read from the document): `carried-fields-50` exit 1, `carried-versions` exit 1 (the version 50 case only), `carried-journey` exit 1 (the version 50 journey case only). The break was removed with `git checkout --` of the file, which restored the staged version.
- `carried-fields-50` on the committed reader, before the fixture edit: exit 1, `game.journey.copy.deletedName` and `game.journey.deathSettlement` reported; after the edit exit 0.
- `foundation_check.py`: exit 1 once (a `decision:` quote of D-118 did not begin a sentence); I removed that line (the D-548 line holds the same behaviour), then exit 0, 0 errors.

Green:
- `saved-game` 0 (110/110); `carried-fields-50` 0; `carried-fields` 0; `carried-fields-versions` 0; `carried-version-groups` 0; `carried-versions` 0 (104/104); `carried-save` 0 (55/55); `carried-journey` 0.
- `carried-fields-26`, `-47`, `-49`: 0.
- `tests/quality/test_function_and_file_size.py` through `heavy.py`: 0. `carried-save.ts` is 738 lines of the 800 limit.
- ESLint on the changed files: 0. Prettier `--check` on the changed files: 0.

Not run: `carried-fields-27` to `-46` and `-48`, the `carried-sweep-*` files and the full suite (CI's run). No check ran longer than 15 minutes.

Own-work check: the requirement most at risk was "whoever has the map solved holds the action after the load of an older save", since a map can be solved by `solvedMaps` or by a character's `completedMaps`. The new test in `carried-journey.test.mjs` covers both ways for versions 49, 50 and a rescued 51, a game without the map, and a game that already holds the action; it passes.

## Walk

The slice changes what a player sees after a load (the action on the lists, the journey's pace), and the plan leaves the walks to Slice 25. Left to it: To do 1 „Kto ma tę mapę już rozwiązaną, poznaje ją przy wczytaniu gry” and To do 14 „Starszy zapis dostaje tempo «1×»”. I ran no browser and no walk case.

## Reaches beyond the dispatch

- `slice.md`, `walkthrough.md` of `make-change`: named by the method.
- `journey-opening.ts`, `completed-understanding.ts`, `map-recipe.ts`, part of `reset-scope.ts`: to find the rule the *Goal* names.
- `carried-fields-fixture.mjs` helpers, `carried-version-groups.test.mjs`, `carried-fields-versions.test.mjs`, `carried-documents.mjs` (head), `carried-document-49.mjs` (head): pattern of a version that stops being current.
- `git show 442ee1383` (slice 6) and the fixture at `095ad10f2`: the source of the version 50 document.

## Working copies

`.runs/slice-7/.runs/executor-7/` under the task's worktree (the version 50 fixture from git, the generator script, test outputs). Removed.

## Other places that state what changed

Searched the tracked files (without `.the-way`) for "up to / to version 49", "checks that carrying adds", "checks when „Idź", "checks the switch of the pace", "version 50" / "wersji 50", "current version alone". Changed inside my *Change*: the header of `carried-versions.test.mjs`, the comments of `saved-game.test.mjs`, the comments of `carried-fields-fixture.mjs`, the header of `carried-journey.test.mjs`. Named only, all outside my *Change*:

- `foundations/decisions.md:4676` (D-548, *Verification*): "No invariant and no test checks that carrying adds „Idź — obóz”" — `carried-journey.test.mjs` now does, with a `decision:` line quoting D-548.
- `foundations/decisions.md:9353` (D-118, *Verification*): "No invariant and no test checks when „Idź — obóz” is known" — now partly checked, for a carried game.
- `foundations/decisions.md:6483` (D-130, *Verification*): "No invariant and no test checks … where its pace is kept" — `carried-journey.test.mjs` now has a `decision:` line quoting D-130 on the kept pace.
- `guidelines/testing.md:184-199`: "wersje do 49 podróży nie mają" and the full documents with a journey read "tylko dla bieżącej wersji" — version 50 held journeys, and its file of the fields now also accepts a journey field that the journey documents hold.
- `tests/sim/saved-game-spells.test.mjs:261`: "the current version 50" — stale since slice 6 raised it to 51.

Repeats: the line that reads `pace` against its list would have been repeated for `journeyPace`; merged into `carriedPace` in `carried-save.ts`.

## Choices

- **Frozen version 50 holds the journey** (`WITH_JOURNEY`, not `DOCUMENT` as for 49), because a version 50 save could hold one. Rejected: `DOCUMENT` alone, with no test holding that a version 50 journey field is read. Cost if wrong: 4250 lines of test data to regenerate.
- **The widened check** in `checkFieldsOfVersion`: a `game.journey.*` field of a frozen document that does not change its outcome now passes where the journey documents of the current version hold it, as a field passes where a full document holds it. The reader compares no version where it reads a journey, and the current version's test proves each such field carried or skipped. Documents of versions up to 49 hold no journey, so their verdicts are unchanged. Rejected: carrying the journey documents under every older version (test time grows with each version); editing the frozen document to give the two `null` fields values (it would no longer be the document of its version).
- `journeyPace` is read from any version, not behind a version comparison, as `pace` is. Cost if wrong: a crafted older document with `journeyPace: 2` keeps it; no new group of versions otherwise.
- „Idź — obóz” is added after `completedUnderstanding`, not given to it: no data reveals anything by holding that action.

## Plan and code

No mismatch beyond this: `SAVED_GAME_VERSION` was already 51 from slice 6, as the plan's choice of the next number expects.

**Unread material:** `foundations/invariants.md` and `decisions.md` only by the ranges given. `carried-document-49.mjs` and the long test files I changed were read by passages (search), not whole. `tests/sim/carried-fields-49.test.mjs` read whole.

**Searches not found or unclear:** none.
