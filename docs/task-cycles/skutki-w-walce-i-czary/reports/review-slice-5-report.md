PASS a9e5d1371496cb6e7dd17def13b89de3b22351b4

# Review of slice 5, range eab91645..a9e5d137

The only product change is `SAVED_GAME_VERSION` 27 -> 28 (`src/browser/sim/saved-game.ts:109`). No shape changed and no former name was added, as the Goal asks.

## Findings

### Critical
None.

### Important
None.

### Minor

1. **Version 27 has no field-by-field case.** `tests/sim/carried-fields.test.mjs:340` checks only version 26 beside the current one.
   - Why it matters: `guidelines/coding-saved-game.md`, "Wersja podnoszona razem z kształtem", says each version from 24 has its fields checked in that file, and that the review checks this pair. Without the case, a reader that stops carrying a version-27 field, after the later slices change the shape, fails no test there.
   - Why it does not block: at this commit the games of versions 27 and 28 are the same value (probe: deep equality true), and the current version's case covers every field of that shape. The version-26 case, rewritten for 27 in a scratch copy, passes. The plan gives the case to slice 9 of this cycle.
   - What remains: the case must exist before the review of the whole change; missing there, it would be a missed requirement.
   - Versions 24 and 25 have no such case either. That gap is older than this range and out of scope.

2. **The version-27 test leaves two parts of the report unasserted.** `tests/sim/carried-versions.test.mjs:156-186` does not check `programsWithGone` or `keptProgram`; the cases for 24, 25 and 26 check both.
   - Why it matters: `programsWithGone` is named to the player in the notice. For version 27 it is ["Las nocą", "Trzy czasowniki", "Program 2 (z wyprawy)"], the same gone parts that version 26 names, so the Goal is met. A change of that list for version 27 alone would go unseen.
   - Evidence: the report printed by the probe, beside the assertions of the test. `keptProgram` is "Program 2 (z wyprawy)", covered indirectly through the program names.

## Counts

Blocking 0 · Minor 2 · out of scope 1 (the missing field cases of versions 24 and 25, named under Minor 1).

## What was verified

- `DOCUMENT_OF_27` against `DOCUMENT` of `tests/sim/saved-game-fixture.mjs` at eab91645: `cmp` of the two literals after the first line, 1563 lines, identical. It is written out whole, not built from the fixture.
- The carrying: Ala, Ola and Ewa, the four program names, every skill of the document with its practice and ranks; `lost`, `emptiedTrees` and `programsPassedOver` empty. Ola's 14 and 30 come from her loop, as the test's comment says.
- The expected skills in the new test come from the document and from hand-written numbers, not from the reader. The executor's red run before the raise (`rescued` true) agrees with `carried-save.ts:792`, where `rescued` is `version === SAVED_GAME_VERSION`.
- Trust boundary: 15 hostile values at each of the 1896 places of the version-27 document, 28440 documents: no exception, no carried game refused by the load. Since the load refuses version 27 by its number, this exercises the reader; the load's own sweep for the current version is in the suites run below.
- Crafted versions on that document: 27 is refused by the load as `version` and carried with `rescued` false; "27", "28", 27.5, NaN, null, [28] and 2^53 are `shape` and not readable; 29 is `version` and not readable; 23 and -28 are `version` and too old.
- Changed tests: the literals moved 27 -> 28 and 27 joined the refused versions; no assertion was weakened. The files of `save-version` and `saved-game-reader` changed: `carried-versions`, `saved-game`, `saved-game-pieces`, `saved-game-spells`. `saved-game.test.mjs` is outside the plan's *Change* list, but the Goal ("the literals of the version in the tests follow") covers it.
- Search repeated for the old value and `SAVED_GAME_VERSION`: no stale statement left. "Before version 27" in `carried-save.ts:80,130` and `carried-notice.ts:17` stays true. The view tests read the constant.
- No reserved choice, no code made for a test, no screenshot among the commits. The executor's walk agrees with the change: an older save is now carried with a notice and its outings end, which D-206 accepts. I did not repeat the walk.

## Declined to judge

- The 16 errors of the foundation check about quotations of decisions: none names a file of this range, and the slice changes no foundation entry.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/carried-versions.test.mjs` | 0 | 11 pass |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | 82 pass |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | 0 | 25 pass |
| `npm test -- tests/sim/saved-game-spells.test.mjs` | 0 | 16 pass |
| `npm test -- tests/sim/carried-fields.test.mjs` | 0 | 3 pass |
| `npm test -- tests/sim/carried-save.test.mjs` | 0 | 49 pass |
| scratch probe: carrying, hostile sweep, crafted versions | 0 | as above |
| scratch copy of the version-26 field case, rewritten for 27 | 0 | 1 pass |
| `npx prettier --check` on `saved-game.ts` and the `carried-*` and `saved-game*` test files | 0 | |
| `npx eslint` on `saved-game.ts` and the changed test files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 1 | 16 errors, none in a `saved-game` or `carried` file; not run on the base |

Not run: the full suite (the cycle's own run), `tests/view`, the browser walk. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/carried-save.ts`, whole: the code whose answer the raised constant changes.
- `src/browser/sim/completed-understanding.ts:1-80`: what enters a carried game.
- `tests/sim/carried-fields.test.mjs`, in parts: finding 1.

## Working copies

`.runs/worktrees/skutki-w-walce-i-czary-fundament/.runs/review-slice-5/` (two extracts, the probe, the scratch test, logs): removed. The test commands rebuilt the ignored `dist/` of that worktree. `git status` there is clean.

## Unread material

- `src/browser/sim/saved-game.ts`: read to about line 830 and lines 1820-1910; the range changes one constant in it.
- `tests/sim/carried-documents.mjs`: lines 1-60 and the start of the added document; the rest compared by `cmp`. The named passage at 3055-3110 was not read.

## Searches not found or unclear

none
