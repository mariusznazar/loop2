# Executor report — Slice 15: the saved game is raised to version 51

**Status:** done with concerns. One case of `tests/sim/saved-game-fight.test.mjs` still fails, for a
reason the fixture cannot repair: line 148 asserts `DOCUMENT.version` is the literal 50. The file is
not in this slice's *Change* and not in its list of tests left to Slice 16, so it goes back to the
orchestrator (the slice's *Goal*). The fix is `50` to `51` on that line.

## Commits and files

`1e530a7af0852ed0ab24f72c00a32a49b7ce27a2` on `task/mapa-z-miesem`, on the base `7dca09160`.

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/saved-game.ts` | 1 | 1 |
| `tests/sim/carried-document-50.mjs` (new) | 2497 | 0 |
| `tests/sim/carried-fields-50.test.mjs` (new) | 8 | 0 |
| `tests/sim/saved-game-dish.test.mjs` | 5 | 3 |
| `tests/sim/saved-game-fixture.mjs` | 25 | 7 |

`tests/sim/saved-game-fed.test.mjs` needed no change: its seven cases pass by the fixture.
Version: `main` held 50, so this takes 51. No new field, no new comparison in the reader, so
`carried-save.ts` and `GROUPS_FROM` are unchanged.

## Checks

| Command | Result |
|---|---|
| `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | both `05c7b272` |
| base: `npm test -- tests/sim/saved-game-fed.test.mjs` | exit 1, 8 pass, 7 fail (`shape`) |
| written first: `npm test -- tests/sim/carried-fields-50.test.mjs` with a stub `{ version: 50, game: {} }` | **exit 0**: it did not fail, see below |
| written first: `npm test -- tests/sim/saved-game-dish.test.mjs` (the working stew, version 51, code at 50) | exit 1, 3 pass, 12 fail |
| `npm test -- tests/sim/carried-fields-50.test.mjs` with the real document | exit 0 |
| `npm run build` | exit 0 |
| `heavy.py -- node --test --test-concurrency=2` on the 17 test files of *Checks*, first run | exit 1, 154 pass, 2 fail (`carried-journey`, `saved-game-fight`) |
| the same after the fixture was corrected | exit 1, 156 tests, 155 pass, 1 fail (`saved-game-fight`, `51 !== 50`) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `npm run typecheck`; `npx eslint` on the five files | exit 0; exit 0 |
| `node .runs/executor-15/probe.mjs` (own-work check) | exit 0 |

The 17 files ran in one `node --test` on the build, not as one `npm test --` each.

- **The test of the fields of 50, seen failing on a deliberate break.** Written first against an
  empty stub it passed, so it was broken for a moment instead: `carried-save.ts` made to take the
  skipped field `paused` from a version 50 document. `npm test -- tests/sim/carried-fields-50.test.mjs`
  exit 1 with the break, exit 0 after `git checkout --` of the file.
- **`carried-journey` in the first run** (`20 !== 19`): passes on the base (merge-2 report lists no
  failure of it), so it was the fault of my first placement of the stew, in the map run's backpack,
  whose things that test counts. Corrected in the fixture, below.
- **`saved-game-fight` on the base:** fails too (1 failure in the merge-2 report, not rerun here). Its
  load assertion is no longer reached, because the literal at line 148 fails first; that assertion is
  therefore unchecked for version 51 in this file.
- **Not run:** the whole set and `tests/quality`; the other files that import the changed fixture and
  are not in *Checks* (`carried-functions`, `carried-waiting-loop`, `carried-sweep-*`, `journey-size`,
  `saved-game-waiting`) and the five left to Slice 16 (`carried-versions`, `saved-game-pieces`,
  `saved-game-spells`, `carried-save`, `saved-game`). Whether the fixture's new rules, known recipe
  and solved map change any of them is unchecked.

## Own-work check

Requirement: a game saved at 50 is carried whole, nothing lost, programs with `walkToWanderers` and
`fedSatietyBelow` as they are. Probe (`reports/executor-15-probe.mjs`, run from `.runs/executor-15/`,
its imports are relative to that place): `DOCUMENT_OF_50`, alone and with `JOURNEY` added, is refused
by the load as `version`, carried by the reader, and the carried game loads again; `lost` is empty; the
journey ends as a return (`journeyReturned: true`). Programs, functions and solved maps differ in no
value (a first string comparison said "not same", from key order alone). The only difference found in
the Understanding is that `flint` and `lantern` are added to its items, which the document holds as
pieces; that is the reader's existing rule, not something this slice changed.

## Walk

The change alters what a user sees: a game saved at 50 now loads through the reader, with its report.
The walk is left to Slice 17 (merge-2 report); nothing was walked here.

## Choices

- **`DOCUMENT_OF_50` holds no journey.** It is `DOCUMENT` of `cfd1bea36` copied whole, as the pattern
  is. Probe: with `JOURNEY` added, the fields test fails on `game.journey.copy.deletedName` and
  `game.journey.deathSettlement`, both empty there and held by no full document without a journey, so
  it would take a hand-edited document. The reader compares no version between 50 and 51, and
  `carried-fields.test.mjs` walks the journey documents for 51. Rejected: a journey with those two
  filled in. Cost if wrong: a later reader rule that treats a journey of 50 differently would not be
  caught by `carried-fields-50`. The header of the file says this.
- **The stew with a count of 1 lies in the backpack of the result of the run's last combat**, not in the
  map run's backpack, because `carried-journey.test.mjs` (outside *Change*) counts 19 things there.
  Every other backpack has `stew: 0`. Rejected: changing that test's literals. Cost if wrong: no
  document of the current version holds a stew in a backpack that the reader carries to the chest.
- The working stew is the dish of the third character's camp entry; the run's berry soup stays. The
  recipe is `stew` in `understanding.items`; two stews in the chest; two new rules (17, 18) in the
  program „Trzy czasowniki”: „Nakarm — mięso” and cooking the stew in the pot; `forestUprooted` in
  `solvedMaps`.

## Other places that state what changed

Searched the tracked files (without `.the-way` and the carried documents) for `version 50`,
`version: 50`, `VERSION = 50` and `three dishes`, whitespace including line breaks.

- Changed: the fixture's comment and the two `version` values, the count of items in the comment of
  `SEEN` (8 to 9), the comment and the title in `saved-game-dish.test.mjs`.
- Named only, outside *Change* (Slice 16): `tests/sim/saved-game-spells.test.mjs:261` („current version
  50”), `tests/sim/saved-game.test.mjs:114` („the three dishes”), and the places the merge-2 report
  lists for Slice 16.
- Named only, needs a slice: `tests/sim/saved-game-fight.test.mjs:148`.
- Named only: `guidelines/testing.md`, about line 189, says the journey documents are walked only for
  the current version „bo wersje do 49 podróży nie mają”. Still literally true, but 50 is now a carried
  version with journeys, so the reason no longer covers all carried versions.
- Code taken over: `carried-fields-50.test.mjs` and `carried-document-50.mjs` repeat the shape of the
  files of version 49, which the guideline asks for; nothing merged.

## Reaches beyond the dispatch

- `reports/merge-2-report.md` (the handoff names it) and the head of `executor-14-report.md`, seen
  while listing the reports.
- `tests/sim/carried-fields-fixture.mjs`, `carried-journey.test.mjs`, `saved-game-documents.mjs`,
  `carried-document-49.mjs`, `scripts/test.py`: to place the fixture's changes and run the checks.

## Working copies

No worktree. `.runs/executor-15/` held a generator script, an edit script, the probe and logs; it is
removed. The probe is kept as `reports/executor-15-probe.mjs`.

## Unread material

`foundations/decisions.md` D-206 and D-549, the invariants and the part map were read as named;
`src/browser/sim/carried-save.ts` only at the named ranges and the lines with `version`.
`.runs/task-cycles/mapa-z-miesem/task.md` was read at lines 45-75. `guidelines/coding.md`,
`coding-saved-game.md` and `testing.md` were read whole (`testing.md` after the commit).
`saved-game.ts`, which was changed at one line, was not read whole, and neither was the fixture
(read in ranges).

## Searches not found or unclear

None.
