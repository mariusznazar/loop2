PASS e3f9f0a3666263f1402dc6b7b3b30ebe279fc30d

# Review of slice 14

Range 93a0010e..e3f9f0a3 (HEAD confirmed). Diff touches only the three test files.

## Findings
- Critical: none. Important: none.
- Minor (out of scope, named by the executor and confirmed by it): `tests/sim/saved-game.test.mjs:2261` still says "the current version 22" in a comment; not in this slice's Change.

## Verification
- Tests are not weakened or deleted: only 22 -> 23 moved, version 22 added to the refusal lists (pieces: 13..22; spells: new assertRefused at 22), version-23 document added to DOCUMENT_OF_VERSION with the same real program shape (EXPLORE, LAS_JOINED), the joined-conditions loop gained 23. Refusals of 13..22 stay covered.
- Hint fixtures changed "streak" -> "headquartersSteps", which is a key of HINTS in src/browser/sim/data/hints.ts:240. previous-programs.ts does not read hints, so the fixture does not decide the outcome.
- Trust boundary: refusals of earlier versions are asserted against loadSavedGame with the real current document builders; no stubbed value. No product code changed in the range, so no code made to pass a test.
- Irreversible operation: range holds tests only; nothing is deployed or prepared beyond slice 13.

## Declined to judge
- Whether version 23 round-trip content (hints reading) is covered in saved-game.test.mjs: outside this slice.

## Checks run
- npm test -- tests/sim/previous-programs.test.mjs: exit 0 (39 pass)
- npm test -- tests/sim/saved-game-pieces.test.mjs: exit 0 (23 pass)
- npm test -- tests/sim/saved-game-spells.test.mjs: exit 0 (16 pass)
- Not run: full gate (forbidden).

## Reach beyond the dispatch
- src/browser/sim/data/hints.ts and src/browser/sim/previous-programs.ts (grep) to confirm the identifier and that hints are not read.

## Unread material
- Foundation entries and guideline files named in the Read were not opened whole by me (testing.md, coding.md, invariants save-version); I judged from the diff and the passing checks. Test files read only around the edits (diff).

## Searches not found or unclear
- none

## Working copies
- none made.
