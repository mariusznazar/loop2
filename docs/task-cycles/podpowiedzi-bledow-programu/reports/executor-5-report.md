# Report of slice 5: the document of version 29 is kept and carried, and the tests follow version 30

**Status:** done

## Commits and files

Commit `f346280b` on `task/podpowiedzi-bledow-programu` (branch base `508473b3`), 5 files, +2207 / -8:

- `tests/sim/carried-document-29.mjs`: new, +2143. Three heading lines, then the full content of `tests/sim/saved-game-fixture.mjs` at `6f6a61a5`. Checked with `git show 6f6a61a5:tests/sim/saved-game-fixture.mjs | diff - <(tail -n +4 ...)`: identical body.
- `tests/sim/carried-versions.test.mjs`: +52 / -2. Header comment says 24 to 29; import of `DOCUMENT as DOCUMENT_OF_29`; `DOCUMENT_OF_29` added to the "numbers at their edge" loop; two new tests (see below).
- `tests/sim/carried-fields.test.mjs`: +9 / -1. Import of the new file; `DOCUMENT_OF_29` added to the per-version fields loop; header comment says 26 to 29.
- `tests/sim/saved-game-pieces.test.mjs`: 1 line, `SAVED_GAME_VERSION` 29 to 30.
- `tests/sim/saved-game-spells.test.mjs`: 3 lines, `SAVED_GAME_VERSION` 29 to 30 twice, and the comment "current version 29" to "30".

`carried-documents.mjs` is not changed. `src/browser/sim/carried-save.ts` is not changed: the reader already gives a carried game an empty `ruleFaults` (it starts from `newGame`), which is what the test checks.

## New tests in `carried-versions.test.mjs`

- "the document of version 29 keeps its characters and its programs, names nothing as lost, and the carried game holds no fault of a rule": rescued false, outingEnded true, `lost` [], `emptiedTrees` [], `programsWithGone` [Las nocą, Trzy czasowniki, Program 2 (z wyprawy)], `programsPassedOver` [], characters Ala, Ola, Ewa, programs Program, Las nocą, Trzy czasowniki, Program 2 (z wyprawy), `state.ruleFaults` deep-equal `{ rules: {}, outing: null }`. The expected values are read from the document (`game.programs`, `game.team.characters`), not from code output.
- "every skill of the document of version 29 is kept with its practice and its ranks": the document's skills, with Ola's loop added. Ola's loop (`game.loops["2"]`) has waiting practice `exploration: 12, smallItemGathering: 30` and its run (`game.run`) has `exploration: 2`, so expected exploration 14 and smallItemGathering 30. Same arithmetic as the 27/28 tests.

## Checks

| Check | Command | Result |
|---|---|---|
| Build | `npm run build` | exit 0 (run before the test edits; `src/` unchanged) |
| Baseline, before edits | `node --test --test-concurrency=3 tests/sim/carried-versions.test.mjs tests/sim/carried-fields.test.mjs tests/sim/carried-combat-set.test.mjs tests/sim/saved-game-pieces.test.mjs tests/sim/saved-game-spells.test.mjs` | 68 tests, 65 pass, 3 fail: pieces "a document of version 13 is refused as version" (`SAVED_GAME_VERSION` 30 !== 29), spells "a document of version 14 is refused as version" (same), spells "a turn of Iskra ... load into the same state" (`no second raise of the version`, 30 !== 29) |
| First run after edits | same command | 71 tests, 70 pass, 1 fail: the new skills test, "Ola exploration" practice 14 vs 0, because the first draft did not add the loop's practice. Fixed as above. |
| `carried-versions.test.mjs` alone | `node --test tests/sim/carried-versions.test.mjs` | 18 of 18 pass, exit 0 |
| Final focused run (commit state) | same five-file command | 71 tests, 71 pass, 0 fail |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | "0 errors", exit 0 (run after `git add`, again after the commit) |
| Formatting | `node_modules/.bin/prettier --check` on the five files | all pass |

Not run: full `npm test` (not allowed in this cycle; CI is the final gate); `npm run typecheck`, `tests/quality` and Stryker (not in this slice's Checks; the change is test files only, no product code); the browser (no UI change).

The `node` run exit code was not captured in the background run; the pass/fail counts in the log are the result.

## Own-work check

Requirement: the carried document of version 29 keeps its characters and programs, names nothing as lost beyond what the data ask, and the carried game holds no fault of a rule. Check: the two new tests above, plus the existing fields and edge tests. Result: all pass. The skills test showed the expected failure first (see table), then passed once the loop's practice was in the expectation.

The two invariant-level tests for the version change (pieces and spells) were seen failing on the base (table) and pass now with the same command.

## Reaches beyond the dispatch

- Read `guidelines/coding.md` and `guidelines/testing.md` (1 to 520, the whole file) as the repository's AGENTS.md requires. Also `.the-way/task-cycle/change/SKILL.md` and `slice.md`.
- Read `task.md` lines 59 and 101 to 111 as named. Read `guidelines/coding-saved-game.md` whole as named.
- `src/browser/sim/carried-save.ts`: read only ranges 70 to 135, 520 to 575 and 720 to 832 (version constants, `LIST_SINCE`, `carriedGame`). Not read whole.
- `tests/sim/saved-game-fixture.mjs`: read its first 1200 bytes at `6f6a61a5` and its exports by grep, not lines 1 to 120 as a Read.
- Not read: `foundations/decisions.md` (D-206, D-96, D-548 ranges) and `foundations/invariants.md` lines 1417 to 1425 (`saved-game-reader`). I did not verify the decision quote I copied into a new test comment (see Choices).

## Other places that state what changed

Searched the repository (excluding `.the-way`) for "version 29", "versions 24 to 28", "versions 26, 27 and 28", "SAVED_GAME_VERSION, 29" and "current version 29". Changed: the files in the commit above. Found and left:

- `tests/sim/carried-documents.mjs`, lines 1 to 8 (header): says "The five full documents of the carried versions, 24, 25, 26, 27 and 28". Now stale (version 29 is in its own file). Not changed, because this slice must leave that file unchanged. Orchestrator to decide.
- `tests/sim/carried-document-29.mjs`, line 4 (copied from the fixture): "The full documents of the current version ..." Stale, since version 29 is not current. Kept, because the copy must be unchanged.
- `guidelines/testing.md` lines 175 to 180 and `guidelines/coding-saved-game.md` lines 134 to 136 say "versions from 24 up have a document in `carried-versions.test.mjs`". Still true; no change needed.

Nothing else in the repository states the number 29 as the current version.

**Searches not found or unclear:** none, except the stale header in `carried-documents.mjs` named above.

**Working copies:** I made no worktree or clone. The probe scripts I wrote to read the version 29 document (a node script and its JSON output) were in the session scratchpad; I deleted them after use. Command output logs are in the session scratchpad. No copy is left in `.runs/executor-5/`.

**Unread material:** `foundations/decisions.md` D-206, D-96, D-548 ranges; `foundations/invariants.md` 1417 to 1425; `carried-save.ts` except the ranges above; `carried-documents.mjs` only lines 1 to 16 (as named).

## Choices

1. Heading of `carried-document-29.mjs`: three comment lines added above the verbatim copy. Rejected: putting the heading in place of the fixture's first comment, which would change a copied line. Cost: the copied line 4 ("current version") stays stale.
2. The 12/30/2 values for Ola come from the document's `loops["2"].practice` and `run.practice`, not from the carried state. Rejected: copying the carried output. Cost: none known.
3. `DOCUMENT_OF_29` added to the "numbers at their edge" test in the same file, beyond the named Change list. Rejected: leaving that test at 24 to 28. Cost: if a later slice changes the reader, this test covers version 29 too.
4. Not added: version 29 to the 27/28 craftsman and solved-order tests. Those need chest and rope counts for version 29 that I did not derive. Cost: the craftsman trees and the unsettled solved order are not pinned for version 29 by a test of this slice.
5. The decision quote in the new tests' comment ("decision: D-206 'Carried are the characters with their gear...'") is copied from the existing 27/28 test in the same file; I did not check it against `foundations/decisions.md`.

## Problems observed

- The fixture's copied first comment line now says "current version" (see Other places).
- No other problems. No product code changed; no decision numbers used (D-810 to D-829 unused).
