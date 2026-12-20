# Report of executor 6 (Slice 6)

**Status:** done

**Commit:** 98af8443 "test: :recycle: move the 7 tests of the page around the card out of tests/view/account-screen.test.mjs into tests/view/page-around-card.test.mjs, and the helpers both files use into tests/view/page-setup.mjs"

## Files changed
- `tests/view/account-screen.test.mjs`: 7 tests and the helpers moved out; imports adjusted (unused `accountButton`, `cardOf`, `signedOutPage`, `withEdgeSolved` removed, moved helpers imported from page-setup).
- `tests/view/page-setup.mjs`: +112 lines: helpers both files need, now exported: `OUTDATED`, `VERSION`, `SAVED_MS`, `newWithCharacter`, `withCharacter`, `passing`, `plain`, `saveOf`, `submission`, `argsOf`, `expiredPage`, `faultInLoad`, `loggingOutPage` (and imports of `createCharacter`, `newGame`, `send`, `SAVED_GAME_VERSION`, `withEdgeSolved`). No helper is copied.
- `tests/view/page-around-card.test.mjs`: new, 7 tests; imports `page-document.mjs` first, then `page-setup.mjs`. Local to it: `pageParts`, `partsShown`, `waitingText`.

## Count
`test(` occurrences: 71 in account-screen before; 64 + 7 = 71 after.

## Decision lines
Kept on six tests. Removed one line: `D-156` on the test "the page's sentence stays in the card through a press of the switch..." — the confirmation sentence there is prepared data, the test stands on it and does not hold it; D-156 is still held by `tests/view/page-emailed-links.test.mjs` and `tests/view/email-confirmation.test.mjs`. No decision was left held by nothing, so nothing for the foundation step.

## Checks (command, exit code)
- `npm test -- tests/view/page-around-card.test.mjs` — 0 (7 pass)
- `npm test -- tests/view/account-screen.test.mjs` — 0 (64 pass)
- `python -B .the-way/elements/common/foundation_check.py` — 0 (0 errors), run after `git add` of the new file and after the D-156 line removal
- `npm test -- tests/quality/test_quality_invariants.py` — 0 (8 tests OK)
- `npx prettier --write` and `npx eslint` on the three files — clean (prettier reformatted page-setup.mjs only).
No failing check; so no measure on the base.

## Own-work check (WAY-164)
Requirement most likely missed: no test lost or weakened. Check: count 71 = 64 + 7; bodies moved by text slicing, not retyped; both files pass whole. Showed: all pass.

## Behaviour a user sees
Alters none: tests and test helpers only.

## Other places that state what changed
Searched the repository (outside `.the-way`) for "page around the card" with any whitespace and for `page-emailed-links`: no file besides the moved tests names the section or lists the test files. Changed: none. Named: none.
Code taken over: moved helpers were single definitions used by moved and remaining tests; no copy remains in account-screen.

## Unread material
`foundations/decisions.md` D-264, D-268, D-82 and `guidelines/coding.md` were not opened by me; I read `guidelines/testing.md` whole, the method files whole, the moved section and every helper I moved. `task.md` not opened (the handoff carries no passage of it).

## Searches not found or unclear
none

## Reaches beyond the dispatch
Grep for `decision: D-156` in tests and a read of D-156's *Verification* line, to find other holders of D-156.

## Working copies
`.runs/executor-6/` holds my two scripts (`move.py`, `unused.py`), in the ignored `.runs/`; no worktree or clone made.

## Choices
- Moved the shared helpers into page-setup rather than importing from account-screen (a test file importing another would run its tests). Cost if wrong: later slices place helpers differently.
- `OLDER_VERSION` stays in account-screen (only it uses it).
