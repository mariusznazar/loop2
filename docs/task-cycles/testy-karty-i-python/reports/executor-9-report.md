# Report — executor of Slice 9 (the screens by address in their own file)

**Status:** done

## Commit

- Slice commit: see `git log -1` on branch task/testy-karty-i-python (message begins "test: :recycle: move the 23 tests of the screens by address ...", base 7322612e). Amended once, before return, to say "five" decision lines instead of "four".

## Files changed

- `tests/view/account-screen.test.mjs`: 1714 lines to 376 (only the screen Programy stays: 8 tests; header comment and imports rewritten for it).
- `tests/view/page-screens-by-address.test.mjs`: new, 1344 lines, 23 tests: the clock-tick test on the headquarters plaque, the whole section "the screens by address" (15 tests), and the tests from "the page's sentence above the first screen ..." to "browserAddress goes to a fragment ...".
- `tests/view/page-setup.mjs`: +12 lines: `reloadedAt` and `RUN_ADDRESS` (both files use them), exported.

Helpers that only the moved tests use moved with them (`renewing`, `plaqueOf`, `explanationOf`, `EXPLANATION_*`, `watchWrites`, `barItems`, `returnItem`, `clockTextOf`, `goBack`, `goForward`, `withStillClock`, `fullGame`). No helper is copied. Neither new file re-exports the other.

## Test count

`test(` occurrences: 31 before in account-screen; 8 + 23 = 31 after (both by `^test(` and by `test(`). No test lost.

## Decision lines

About sixty lines judged one by one against "a break of the code against the sentence fails the test". Taken away (the test only stands on the sentence; each decision is still held by other tests, found by the exact sentence in other test files):

1. D-218 in "a clock tick rewrites the time ..." (the „pokolenie 2” label is data of the renewing fixture); held by `character-screen`, `headquarters-screen`, `team-lines` tests.
2. D-212 in "a reload at #/postac/1 ..." (the save's map run is data); held by `saved-game`, `end-question`, `end-window-game`, `page-saved-game`, `scene-picture` tests.
3. D-212 in "a reload at each of the eight addresses ..." (fullGame is data); same holders.
4. D-160 in "after an emailed link ..." (the case answers a refused link, not a blocked account); held by `http`, `email-confirmation`, `login-card`, `page-emailed-links` tests.
5. D-280 (the bar's „Wróć do przejścia” sentence) in the same test (the `returnItem` assertion is a precondition that the save holds a run); held by `menu-bar`, `menu-bar-look`, `page-around-card`, `screen-address`, `screen-registry` tests.

Decisions left held by nothing after the slice: none, so none to name for the foundation step. The decision lines of the Programy tests that stay were not part of the slice's range and were left as they are.

## Checks (command, exit code)

- `npm test -- tests/view/page-screens-by-address.test.mjs`: 0 (23 pass)
- `npm test -- tests/view/account-screen.test.mjs`: 0 (8 pass)
- `python -B .the-way/elements/common/foundation_check.py`: 0 (0 errors)
- `npm test -- tests/quality/test_quality_invariants.py`: 0 (8 pass)
- `npx eslint` on the three files: 0 (first run failed: `newWithCharacter` not imported, `reloadedAt` not exported; fixed before the commit); `npx prettier --write` on `tests/view/*.mjs`: only my files changed.
- Not run: the full gate, by the handoff.

## Own-work check (WAY-164)

Requirement most likely missed: "no test is lost" and "every removed decision line stays held". Check: counted `test(` before and after (31 / 31), ran both files (23 + 8 pass), and grepped the exact sentence of each of the four removed decisions in other test files (all have holders). Showed: met.

## Walkthrough

The change alters no behaviour a user sees: tests and a test-helper module only.

## Reaches beyond the dispatch

none (I read `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `guidelines/testing.md`, `guidelines/coding.md` as named; `src/browser/AGENTS.md` not needed, nothing in `src/browser/` changed).

## Other places that state what changed

Searched the repository (without `.the-way`) for `account-screen.test` and `page-screens-by-address`. Found, none changed:
- `tests/view/memory-limit.test.mjs:139` asserts the file `tests/view/account-screen.test.mjs` exists; it still does.
- `tests/invariants/test_icon_credits.py:22` says the login card and Siedziba credits are held by `tests/view/account-screen.test.mjs` and `headquarters-screen.test.mjs`; this was already stale before this slice (outside my *Change*), named for the orchestrator.
- `tests/view/login-card-focus.test.mjs:3,101` and `tests/view/password-reset.test.mjs:4` mention "account-screen" as the model of their method; generic, not changed.
Taken-over code: none repeated; the helpers moved, not copied.

## Unread material

none. (Foundation entries D-264, D-268, D-82 and `tests/view/page-document.mjs` named in *Read* were not opened: the slice made no change that depends on their text beyond keeping the first import of `page-document.mjs`, as the existing files do.)

## Searches not found or unclear

none

## Working copies

`.runs/executor-9/` held a split script and check logs; removed.

## Choices

- Header comments of the two files rewritten to say what each now holds. Rejected: leaving the old header on account-screen (it named the plaque and the screens by address that left).
- `reloadedAt` and `RUN_ADDRESS` go to `page-setup.mjs` because the Programy tests that stay and the moved tests both use them.
