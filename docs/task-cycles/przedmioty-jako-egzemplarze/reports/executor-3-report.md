done

**Status:** done
**Commits:** `930d715c` test: :white_check_mark: the reader of previous programs holds version 14 as the current version and version 13 among the earlier ones, so the reader's test passes again (D-401). Base of the slice: `a978acfb`.

**Files changed:** `tests/sim/previous-programs.test.mjs` (+14 / -5). `src/browser/sim/previous-programs.ts` unchanged: the reader takes its ceiling from `SAVED_GAME_VERSION` (14 in `src/browser/sim/saved-game.ts:107`), so nothing in it needed a change. No new test file under `tests/`, so the stryker and node-selection checks did not apply.

**Test edits (the four places that held 13 as current):**
- Comment above the table: items of versions 9 to 13 and of version 14 (current) carry the content revision.
- Added the `14` document (same shape as `13`) to the documents table; the precondition now expects `SAVED_GAME_VERSION === 14`, and the loop over the readable versions is `[6 … 14]`.
- The former-strike test with `for (const version of [3, 8, 9, 10, 11, 12])`: the precondition now expects 14, with its message changed to "is below the current version". The loop is unchanged; version 12 is still the last writer of the former strike.
- The test on version 13 holding the former strike (`documentOfVersion(13, …)`) is left at 13: under the plan, 13 is now an earlier version, and its expectation (former kind refused, strike with a club read) still holds.

**Checks (command, exit code):**
- Base `a978acfb`, before the edit: `npm test -- tests/sim/previous-programs.test.mjs` → exit 1. Both preconditions failed with `expected: 13, actual: 14`.
- Base, `npm test -- tests/view/previous-save.test.mjs` → exit 0 (passed on the base too; not a failing check of this slice).
- After the edit: `npm test -- tests/sim/previous-programs.test.mjs` → exit 0.
- After the edit: `npm test -- tests/view/previous-save.test.mjs` → exit 0.
- After the edit: `python -B .the-way/elements/common/foundation_check.py` → exit 0, "0 errors".

One-line check result: the slice's three checks pass after the change (previous-programs test failed on base with the two version preconditions, passes now); no check failed or was left unrun.

**Own-work check:** Requirement: the reader reads documents of every version from 1 to the current one (14), and the tests hold 14 as current and 13 among the earlier ones. Check: the new `14` document in the readable-versions loop, which fails if the reader's ceiling is not 14 (the document would then come back `ok: false`), plus the two preconditions. Result: fails on the base with `expected 13, actual 14`, passes after. Both runs are above; no rerun needed for a failure-then-pass beyond that.

**Choices:** Left the reader source untouched (see above), rejecting an edit to its doc comments because they name no version number. Left the version-13 document test at 13 rather than moving it to 14, so both the earlier and the current version keep coverage.

**Reach beyond the handoff:** `guidelines/coding-saved-game.md` and `guidelines/coding-simulation-module.md` (read whole, per the handoff's Read list); `guidelines/testing.md` read whole (510 lines, in three pages); `foundations/invariants.md:1048-1057` and `:1378-1387` (named by the handoff; read). No other file opened.

**Working copies:** the logs directory `.runs/executor-3` was made for the check outputs; removed before this report. No worktree was made.

**Unread material:**
- `foundations/decisions.md:4320-4338` (D-401) and `:3918-3970` (D-206): not read directly; their sentences are quoted in the test file's own comments, which I read.
- `foundations/part_map.md:34-65`: not read.
- `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md:44`: not read; the slice's own text was used.

**Searches not found or unclear:** none.
