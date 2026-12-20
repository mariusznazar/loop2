# Report of executor 7 (slice 7, the saved game state of the page in its own file)

**Status:** done

## Commit and files

- Commit `9ae0a593` on `task/testy-karty-i-python` (base 98af8443).
- `tests/view/page-saved-game.test.mjs` new, 1298 lines added.
- `tests/view/account-screen.test.mjs` 1369 lines changed, nearly all removed (45 tests stay).
- `tests/view/page-setup.mjs` 121 lines changed (imports widened, 14 shared names added and exported).

## What moved

- 19 tests moved whole into `page-saved-game.test.mjs`: the whole section "the saved game state" (11 tests), the death test "a game minute that ends the map run in a death is saved at once, settled" with its helper `lastMinute`, and the 7 tests from "a failed or uncertain answer for the saved game state …" to "a save that finds no session while the logout's request is under way …". The section's own helpers (`markedSubmission`, `LOAD_FAILED`, `EXPIRED`, `DAMAGED`, `OTHER_ACCOUNT`, `loopingAla`, `hidePage`, `pageNotices`, `changedCopy`, `knowingSticks`, `ACTS`) moved with them.
- Shared with the tests left in `account-screen.test.mjs`, so moved into `page-setup.mjs` and exported (no copy): `CONFLICT`, `OTHER_VERSION`, `OLDER_VERSION`, `ended`, `saveLine`, `twoPrograms`, `pausedRun`, `inputLabelled`, `buttonLabelled`, `eatingPoint`, `listLabelled`, `pickOn`, `solvedAla`, `programsScreenOf`. `programsScreenOf` came from the other side (it stood in the Programy section of `account-screen.test.mjs`, the moved `ACTS` uses it). Each was found by counting each top-level name's uses in the moved and the staying text, then reading the hits.
- The header comment of `account-screen.test.mjs` no longer claims the saved game state and now lists the decisions of the tests it keeps (D-243..D-246 from its section comments, and the D-280..D-286 it had). The new file's header names the decisions its tests quote.
- Both tests with `invariant: expired-session-unsaved-progress` moved with the line (2 in the old file, 2 in the new).

## Decision lines

67 `decision:` lines stood in the moved ranges; 5 removed, 62 kept. I judged each by asking whether a break of the code against the sentence fails the test, reading the test body.

Removed, each because the test only stands on the sentence, and the same sentence is held by other tests (full text matched in the files named):
- D-07 "The browser computes the whole game …" at the catch-up test "a loaded game catches its earning loop up once …": a general sentence of architecture; the test asserts the catch-up result and the save, which no break of that sentence alone would change (held in `tests/account-api.test.mjs`).
- D-246 "After being away the player reads a report on Siedziba …" at the two catch-up tests: they assert the report's data in the saved state (`awayReport` length and minutes), not what the player reads in the headquarters (held in `tests/sim/catch-up.test.mjs` and others, 31 places).
- D-248 "A game that came from no save holds none, and a game from a save holds the moment of that save" at "the document kept for the same account holds the moment of its reading …": its assertions do not change if a game from no save held a stamp (held in `tests/sim/saved-game.test.mjs`, `tests/view/game-saver.test.mjs`).
- D-200 "The player buys a branch rank with „Kup” … the rank acts from that character's next map run" at "each act of the player that changes the game state is saved at once …": the case buying a rank is one row of the list of acts of D-207; the test asserts the save, not the rank's later action (held in `tests/sim/death.test.mjs`, `tests/sim/loop.test.mjs` and others).

Kept where the test asserts the sentence's main claim, including the grey cases I weighed: D-212 at the 401 test (asserts the loaded run stands paused, "Wznów" shown), D-245 and D-243 in the acts test (a stop and a start act at once on the click, the second click starts the earning loop), D-156 at the refused-save test (asserts "Adres e-mail potwierdzony." above the game), D-259 at four tests (assert the card shows the one form „Zaloguj się”). The several D-96 lines at one test that quote one sentence at several lengths I did not touch (not part of the judgement asked).

**A decision line on a helper, left in place:** `// decision: D-206 "The browser marks the first save after every refused load …"` stands at the helper `markedSubmission` in the new file, not at a test. The two tests that use it ("a refused save starts a new game …" and "a conflict drops the game …") assert the marked save and so hold that sentence, but carry D-206 lines for other sentences. I did not move the line onto them, since that is a new hold, not a move. The sentence is also held by `tests/view/game-saver.test.mjs` and `tests/view/refused-load-mark.test.mjs`. For the foundation step: decide whether the line goes to those two tests.

No decision was left held by nothing after the removals: each removed sentence has another test quoting it (above), so no line was kept for the foundation step on that ground. D-247 has no other holder in tests (only the two catch-up tests I kept), noted for the step's information.

## Checks (command, exit code)

- `npm test -- tests/view/page-saved-game.test.mjs` exit 0 (19 pass).
- `npm test -- tests/view/account-screen.test.mjs` exit 0 (45 pass).
- `python -B .the-way/elements/common/foundation_check.py` exit 0 ("0 errors"), run after `git add`.
- `npm test -- tests/quality/test_quality_invariants.py` exit 0 (8 tests OK).
- Also: `npx prettier --write` on the three files, `npx eslint` on the three files exit 0; `npm test -- tests/quality/test_node_test_selection.py` exit 0; `npm test -- tests/quality/test_function_and_file_size.py` exit 0.
- No failing test on the slice, so no measurement on the base. No full gate run (not allowed to).
- Time of the longest check: under 1 minute each; none ran over 15 minutes.

## Own-work check (WAY-164)

Requirement most likely missed: "no test is lost", and "no helper is copied". Check: a script counted `test(` lines and compared the sorted test titles of `HEAD:tests/view/account-screen.test.mjs` with the two files now: 64 in the old file, 45 + 19 = 64 now, titles equal as a sorted list. A search for each of the 14 shared names showed one definition each, all in `page-setup.mjs`. The decision lines: 193 before, 188 now, the five removed ones the only difference; the two invariant lines 2 and 2. Result: passed.

## Walkthrough

The change alters no behaviour a user sees: it moves tests and test helpers only.

## Other places that state what changed

Searched the repository (not `.the-way`) for `account-screen` and `account-screen\.test`. Found, left untouched (they name the file as the kind of test or as one that exists, none names a moved test):
- `tests/view/memory-limit.test.mjs:139` asserts `tests/view/account-screen.test.mjs` is a test file; still true.
- `tests/view/password-reset.test.mjs:4`, `tests/view/login-card-focus.test.mjs:3`, `tests/invariants/test_icon_credits.py:22` mention the file in comments (as the method of the older tests; not about the moved tests). The last one is outside my *Change*.
- `foundations/` and `guidelines/` have no mention of `account-screen`; the invariant `expired-session-unsaved-progress` names no file. Foundation step: the part map lists files by pattern, and the foundation check passed with the new file.
Repeated code: none taken over; the shared helpers were moved, not copied.

## Reaches beyond the dispatch

None. I read `guidelines/coding.md` and `guidelines/testing.md` whole, and D-425 (selectively, by heading) to see the limit on a test file: none for tests, and 200 lines for a function, which the moved functions keep as they were.

## Working copies

`.runs/executor-7/` (scripts `analyze.py`, `move.py`, logs) in this worktree: removed before returning. One empty directory I made by mistake at `.runs\executor-7` (the main checkout, from a command with an absolute path) I removed at once.

## Unread material

`foundations/decisions.md` D-264, D-268, D-82 and `foundations/invariants.md` expired-session-unsaved-progress were not read whole: the move changes no test assertion, and I read only D-425 and the invariant's sentence. The task passages of the handoff were read in the copy the handoff carries, not the task file. `tests/view/page-document.mjs` was read for its imports only through the old files' use of it.

## Searches not found or unclear

- The plan's ranges for the "section on earning loops and the report" are by headings; the death test stands inside the section of the character's row (before the clock-tick test), so "between the section on earning loops and the report" is not literally true. I took the test by its name, as the plan's sentence also names it.
- The handoff names about fifty `decision:` lines; I counted 67 in the moved text (D-96 repeated at several lengths).

## Choices

- Removal of five decision lines as above; cost if wrong: a decision loses a hold in one test, but each has other holders.
- The header comment of `account-screen.test.mjs` was rewritten to describe what stays (a small change beyond the pure move, needed because the old text named the saved game state).
