# Report: executor of slice 3, task samouczek

**Status:** done

**Commit:** `785639ae` on `task/samouczek`, base `6a64482a`.

## Files changed

| File | Added | Removed |
|---|---|---|
| `guidelines/testing.md` | 2 | 2 |
| `tests/sim/previous-programs.test.mjs` | 15 | 5 |
| `tests/sim/saved-game-pieces.test.mjs` | 4 | 4 |
| `tests/sim/saved-game-spells.test.mjs` | 9 | 3 |

What changed, file by file:

- `tests/sim/previous-programs.test.mjs`: `DOCUMENT_OF_VERSION` gains key 18, a version-18 document whose game holds `hints: { shown: ["streak"], restored: false }` beside the programs (the reader ignores the hints). The precondition now expects `SAVED_GAME_VERSION` 18, the read loop runs over versions 6 to 18, and the comments on the readable versions now say 9 to 17 and 18 as current. The comment on the version-16 wording names both raises (to 17 and to 18).
- `tests/sim/saved-game-pieces.test.mjs`: the precondition expects 18, the refusal loop covers versions 13 to 17, and the comment says version 17 is one before the current version 18.
- `tests/sim/saved-game-spells.test.mjs`: the precondition and the "no second raise of the version" assertion expect 18. The version-14 test gains one refusal case, `version: 17`. Choice: I added the case to that test and left its name as it is, because the handoff names this file's list of earlier versions; a separate test named for 17 was the other way, and I did not take it. Cost: the test name `a document of version 14 ...` now covers 14, 15 and 17.
- `guidelines/testing.md`: in the row of `src/browser/sim/saved-game.ts`, "od wersji 18 także przypadek „the document of version 17 is refused as version, whatever its game holds”" follows the version-16 case. A sentence after the weapon-wear sentence names the crafted hints: the entries `hints …` of the `CRAFTED` table in `tests/sim/saved-game.test.mjs`, for example „hints with a hint twice”. Choice: I named the table entries rather than a test title, because those cases sit in the table iterated by "a crafted document of the current version is refused whole as shape". In the row of `src/browser/sim/previous-programs.ts`, "od 1 do 18, a 18 jest bieżącą".

## Checks

| Check | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/previous-programs.test.mjs` | 0 | 37 of 37 pass |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | 0 | 23 of 23 pass |
| `npm test -- tests/sim/saved-game-spells.test.mjs` | 0 | 16 of 16 pass |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | 65 of 65 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 2 errors, see below |

The foundation check reports two errors, both outside this slice's files: `tests/view/body-row.test.mjs:553` and `tests/view/shared-controls.test.mjs:899`, each "the quotation stands in no binding sentence of `D-337`". I ran the check on the base commit with my changes stashed, and the same two errors appear there, so they are not this slice's. I did not correct them.

Not run: the full gate, which the handoff forbids to me.

**Failing run first, for the three test files.** With the three test files restored to their state at the base, and the code at version 18, the runs failed on the version assertion as expected:
- previous-programs: exit 1, 36 pass and 1 fail.
- saved-game-pieces: exit 1, 22 pass and 1 fail.
- saved-game-spells: exit 1, 14 pass and 2 fail.

The logs sit in `.runs\executor-3\` (`base-*.log`).

## Own-work check

- Requirement: every test that pinned version 17 holds 18, and each case keeps its check, name and comment.
- Check: the four focused runs above, plus a search of `tests/`, `guidelines/`, `src/`, `scripts/` and `balance/` for `SAVED_GAME_VERSION, 17`, `1 do 17`, `current version 17` and `wersji 17` as current. Nothing is left.
- Result: all four pass, and the failing-first runs fail where they should.

## Reach beyond the dispatch

- `tests/sim/previous-programs.test.mjs`: read whole (1 to 1575), not 1 to 140. The changed points sit across the file, and the method asks for changed files to be read whole.
- `guidelines/testing.md`: read whole (509 lines), for the same reason.
- `tests/sim/saved-game-pieces.test.mjs` and `tests/sim/saved-game-spells.test.mjs`: read whole, the pieces file in two parts.
- `tests/sim/saved-game.test.mjs`: not read whole. I searched it for `hints` and for the version-17 case, and read the ranges 1845 to 1950, 2045 to 2060, 2619 to 2645, 4370 to 4440 and 4980 to 5012, to name the cases correctly.
- The foundation entries D-206, D-401, save-version and previous-save-programs-reader: printed by line range through `sed` in the shell, not opened with Read.

## Unread material

- `foundations/part_map.md:34-66` (simulation): not read.
- `.runs/task-cycles/samouczek/task.md:35`: not read; I used the copy in the handoff.
- `walkthrough.md`: not read, because this slice changes no behaviour a user sees.

## Other places that state what changed

- `guidelines/testing.md`, the row of `src/browser/sim/saved-game.ts`: changed (version 18 case and hints sentence).
- `guidelines/testing.md`, the row of `src/browser/sim/previous-programs.ts`: changed ("od 1 do 18").
- `tests/sim/previous-programs.test.mjs`, `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs`: changed, as above.
- Left as they are: the decision records in `foundations/` (they hold the history), and the version-16 and version-17 comments in `tests/sim/saved-game.test.mjs`, which describe earlier documents.

## Searches not found or unclear

None.

## Working copies

No worktree or clone was made. Logs of the runs are in `.runs\executor-3\` (`pp.log`, `saved-game-*.log`, `base-*.log`, `foundation*.log`). They are outputs, kept there for the cycle.
