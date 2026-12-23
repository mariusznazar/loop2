# Executor, slice 18: the one entry of the reader of old saved games

**Status:** done with concerns (the reaches outside the slice's *Change*, and the length of the new test, below)

## Commits

- `4c9e2c5b` feat: give each loss of the old save reader its kind and its count
- `8798bd59` test: share the full saved documents and the hostile values between tests
- `93f12a5f` feat: carry an old saved game state into a new game through one entry
- `d728b055` fix: rename a type of the program reader that bore the name of a host global

## Files (added, removed)

```
1	0	foundations/part_map.md
20	13	src/browser/sim/carried-outings.ts
17	12	src/browser/sim/carried-programs.ts
794	0	src/browser/sim/carried-save.ts
58	24	src/browser/sim/carried-team.ts
1	0	stryker.config.json
9	3	tests/sim/carried-outings.test.mjs
768	0	tests/sim/carried-save.test.mjs
72	13	tests/sim/carried-team.test.mjs
2059	0	tests/sim/saved-game-fixture.mjs
10	2051	tests/sim/saved-game.test.mjs
```

The entry is `carriedSave(saved, nowMs, source?)`, which answers `{kind: "tooOld"}`, `{kind: "notReadable"}` or `{kind: "carried", state, report}`. The report is `{rescued, outingEnded, emptiedTrees, lost: {kind, name, of?, count}[], programsWithGone, keptProgram}`.

## Checks

On the final code:

| Command | Exit code |
| --- | --- |
| `npm test -- tests/sim/carried-save.test.mjs` (34 cases, about 65 s) | 0 |
| `npm test -- tests/sim/carried-team.test.mjs` | 0 |
| `npm test -- tests/sim/carried-outings.test.mjs` | 0 |
| `npm test -- tests/sim/carried-programs.test.mjs` | 0 |
| `npm test -- tests/sim/closed-outings.test.mjs` | 0 |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1, 39 errors, none in a file of this change |

`npx prettier` and `npx eslint` were clean on the changed files. After the last run of these two only the rename in `carried-programs.ts` followed: `npm test -- tests/sim/saved-game.test.mjs`, exit 0, and `tests/sim/purity.test.mjs` and `tests/quality/test_node_test_selection.py`, exit 0, which were run before the last wording edits too.

Failing runs:

- The invariant's test, `npm test -- tests/sim/carried-save.test.mjs`: exit 1 with the type check of a character's number taken out of `teamBesideOutings` ("Cannot convert object to primitive value" at `game.run.character.id`); exit 0 with it restored. The first run of the test found this same fault in my code, exit 1, before I had written the check.
- The same first run failed the case of the Understanding, by an error of the test: it used a tree the archetype does not hold. The test was corrected, not the code.
- `tests/invariants/test_simulation_isolation.py`: exit 1 twice. `carried-save.ts` had a parameter named `document`, now `saved`; `carried-programs.ts` had a type `Element`, there since `cd177436`, now `ProgramElement`.
- `foundation_check.py`: two quotations of the new test did not begin a sentence of D-206 and D-546; corrected.

The cases of the new test, the sweep aside, were written after the code, not before it. To see that they can fail I broke the built `carried-save.js` in 25 single places, running all cases but the sweep: 16 breaks failed a case and 9 did not. I added or widened cases for those 9, after which all 25 failed one. No Stryker run was made.

Not run: the whole gate (`npm test` with no file) and `progression`, both forbidden by the dispatch.

## Own-work check

- First case (current-version document keeps characters and programs, reports the outing ended): passes.
- Bounds 23, 24, 26, 27, no whole version, a game that is no plain object: passes.
- Carrying never throws and the load takes each game: the sweep covers both full documents, and the run and team places of a run ended in a death and in a completion not settled. It skips the tiles after the first of a map, which have the shape of the first. This narrows "every place" and is my choice for time; the entry never reads a tile.
- The document stays unchanged: compared for the full document, and again after each sweep.
- The throw at the last gate has no test: no document found reaches it, which is what the invariant says.
- Trust boundary: nothing done here is irreversible, and nothing is written to storage.

## Walk

None: the change alters no behaviour a user sees, as no page code calls the entry yet.

## Reaches beyond the dispatch

Read: D-96, D-425, D-545, D-548, D-549 in `foundations/decisions.md`, the glossary's "carrying", the earlier units of the reader and their tests, and `gear.ts`, `trip.ts`, `resurrection.ts`, `programs.ts`, `pieces.ts`, for the interfaces the entry joins.

Changed outside the slice's *Change*:

- `src/browser/sim/carried-team.ts`, `src/browser/sim/carried-outings.ts` and their two tests: each loss has a `kind` and, where it is more than one, a `count`, without which the report could not order by kind or give amounts. Also named now: skills and completed maps nobody can read, and gone items and pieces without data in the chest. `outingEnd` is exported.
- `src/browser/sim/carried-programs.ts`: `namesWithGone` is exported, for the kept copy, and `Element` is renamed.
- `tests/sim/saved-game.test.mjs` and the new `tests/sim/saved-game-fixture.mjs`: the full documents, the hostile values and their helpers moved, unchanged but for `export`. Importing the test file would have run its tests, and a copy would have repeated about 2,000 lines.

## Choices

- Gear held by both a character and its outing is taken off the character before the team is read. Rejected: removing duplicates afterwards, which cannot tell a second item from the same one and names an unknown item twice.
- A character both on the manual run and in a loop, which only a damaged document has, stands by its loop; the run's gear goes to the chest. If wrong, the gear is in the chest instead of on the character.
- `solvedMapRun` that is not `false` gives no resurrection use back. If wrong, one use is missing; the reverse would give one for nothing.
- A death that takes the gear and the backpack names neither as lost, since the game's rule took them, not the carrying.
- A copy with an unreadable base counts as changed and is kept. If wrong, the player has one program too many.
- Choices of programs and hints that no longer apply go in silence.
- The state and the loops given to `closedOutings` hold only the fields it reads, through commented casts. If it starts to read another field, the compiler will not say so.
- `lastSeed` is the new game's.

Remainders, not named to the player: an outing whose owner cannot be identified gives its gear to the chest while its character may still hold the same gear; `changedSlots` nobody can read counts as no slot changed.

## Concerns

- The new test takes about 65 s, nearly all of it the sweep. No case of it runs in parallel.
- `src/browser/sim/carried-save.ts` has 794 lines. The size test passes, but the next addition will need a split.

## Working copies

`.runs/executor-18`, removed.

**Other places that state what changed:** changed: `foundations/part_map.md` (trust boundary of the simulation) and `stryker.config.json`. Searched `guidelines` and `foundations` for `previous-programs`; only named, outside my *Change*: `guidelines/testing.md:195` and its list of rules, which name `previous-programs.ts` and `previous-save-programs-reader` where `saved-game-reader` now stands; `guidelines/coding.md:373`, the same file; `guidelines/coding-saved-game.md`, whose table of files lacks the reader's. Repeat, only named: `withPieceCounts` in `carried-outings.ts` resembles `goodsOf` in `carried-save.ts`; the first adds the pieces to the counts, the second also replaces the counts of kinds kept piece by piece.

**Unread material:** none.

**Searches not found or unclear:** the handoff's place for "simulation" was found as a section of the part map and not under the range given.

## Problems observed outside the change

`foundation_check.py` reports `tests/sim/carried-trees.test.mjs:69`, a quotation that does not begin a sentence of D-545, from an earlier slice, and quotations of D-96, D-206 and D-402 in `tests/view/page-saved-game.test.mjs` and `tests/view/saved-game-controls.test.mjs`. I left them.

# Fix of review 18, finding 1

**Status:** done

**Commit:** `98cb893a` fix: name no loss for a list a saved game of version 24 never had

Files (added, removed): `src/browser/sim/carried-save.ts` 18, 5; `tests/sim/carried-save.test.mjs` 41, 0; `tests/sim/saved-game-version-24.json` 2006, 0 (new).

**Cause:** `discovered` took a list that is absent for one nobody can read, whatever the document's version. The reader now gets the version, and `LIST_SINCE` in `carried-save.ts` gives the version a later list came with (`archetypes`: 25). Only an absent list of an older document is passed over; one that is there in an unreadable shape, or absent from version 25 on, is still named.

**Every part against version 24:** I compared `saved-game.ts`, `types.ts` and the data lists of today with the commit before `0b7b33d4`, the last of version 24. Four fields came after it:

| Field | Read by the reader |
| --- | --- |
| `understanding.archetypes` | yes, the finding; fixed |
| `discovery.archetypes` | no, a carried game has no held discovery |
| `hasNatureEnergy` of a map run | no |
| `figure` of a map run | no |

Version 26 only lets a program hold gone parts, which an older document lacks without a missing field. Items, gear slots, team, chest, resurrection, solved maps, programs, choices, hints and seen counts have the same fields in both. So nothing else is named as lost for its age.

**Test:** the fixture holds the two full documents of version 24 from `tests/sim/saved-game.test.mjs` at `0b7b33d4^`, evaluated and written as JSON with no change of value. One case carries both and wants an empty `lost`. A second case wants „Wiedza” named for: the list absent in version 25, the list present but unreadable in 24, another list absent in 24, and the whole Understanding absent in 24.

| Command | Exit code |
| --- | --- |
| `npm test -- tests/sim/carried-save.test.mjs`, new cases, code not yet fixed | 1, only the first new case fails |
| `npm test -- tests/sim/carried-save.test.mjs`, fixed (36 cases, 97 s) | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 |
| `npx eslint` and `npx prettier --check` on the changed files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1, 39 errors, none in a file of this change |

Not run: the whole gate and `progression`, forbidden by the dispatch; the tests of the other units of the reader, whose code this fix does not touch.

**Choice:** the documents are frozen, about 2,000 lines, rather than made from today's fixture by taking the four fields out. The second way is shorter, but would follow the current shape at the next version and hide the same fault again.

**Defects left uncorrected:** the Minor findings 2 to 5 of review 18, as told.

**Other places that state what changed:** none.

**Unread material:** none. **Searches not found or unclear:** none.

**Working copies:** `.runs/executor-18`, removed.
