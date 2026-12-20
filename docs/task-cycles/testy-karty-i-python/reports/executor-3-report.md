# Report — executor of Slice 3 (the tests of the login card in their own file)

**Status:** done

## Commit and files

- Commit `7c55ae5f` (base 4964fcf5): `test: :recycle: move the 27 tests of the login card out of tests/view/account-screen.test.mjs into tests/view/login-card.test.mjs`
- `tests/view/account-screen.test.mjs`: about 1181 lines removed, a few import lines changed (the section "the login card", 5304 to the end, left whole; header comment no longer says it holds the card).
- `tests/view/login-card.test.mjs`: new, 1187 lines; first import is `./page-document.mjs`, then `./page-setup.mjs`.
- `tests/view/page-setup.mjs`: +21 lines, seven shared constants and a helper exported (below).

## What moved where

- Moved whole, in order, the 27 tests of the section, with the helpers only they use: `GAME_NAME`, `GAME_SENTENCE`, `STORED_PASSWORD`, `OTHER_PASSWORD`, `POSITIVE_NOTICE`, `WARNING_NOTICE`, `LOGIN_REFUSED`, `EMAIL_FIELD`, `NEW_PASSWORD_REPEATED`, `REGISTERED`, `submitIn`, `labelTexts`, `headingTexts`, `switchState`, `SWITCH_ON_*`, `shownMessages`, `openCard`, `resetLink`, `waitingLogin`, and from the top part of the old file, used by the card tests alone: `RESET_SENTENCE`, `REQUEST_REFUSED`, `REQUESTED`, `KEEPING_FAILURES`, `fieldMessage`.
- Needed by both files, moved into `tests/view/page-setup.mjs` and exported: `ADDRESS_SENTENCE`, `INVALID_LINK`, `RESET_TOKEN`, `RESET_LINK`, `NEW_PASSWORD`, `CHANGED`, `waitingCalls`. No helper copied.
- `createAccountCard`, `creditsIn` and `lockOf` are no longer used by `account-screen.test.mjs`; their imports left it.
- Count: `grep -o "test("`: 127 before in `account-screen.test.mjs`; after 100 + 27 = 127. Both files pass 100 and 27 tests.

## The `decision:` lines (59 lines in the section before)

I read each of the 27 tests against the sentences its lines quote. 58 lines stay: the test asserts something whose break goes against the quoted sentence. One line removed:

- test "a well-formed address gets the one sentence under the form in a status, ..." — `decision: D-44 "A form's server refusal and loss of connection appear as one sentence below the form in `warning`"`. The test checks the reset note after a success, with no refusal; it only asserts `shownAlerts` is empty. The sentence stays held by the tests "a sent login locks ..." (refusal as one alert in the form), "a lost connection on a registration ..." and "a refusal or a lost connection on a request ...".

Lines I considered and kept (borderline):
- D-275 at the first test: its *Verification* names "„Nie pamiętam hasła” a button standing under the login form, outside it", which the test asserts.
- D-224 at the reset-link opening test: it asserts that opening sends nothing (`held.calls` empty), so a send of the token at opening fails it; the token's sending is also held by "a sent „Ustaw nowe hasło” ...".
- D-160 at "a change and a refused link ...": the test checks the card ends `refused` for the blocked-account answer; the sentence shown to the player is the page's and is not asserted here.
- D-381 at "a sign-in and a registration hand the account on ...": the test asserts the registration form locked (six controls) while it waits.
- D-96 and D-225 at "every field keeps its label ...": the test asserts the set of fields in each state.

No decision was left held by nothing: the removed D-44 line leaves D-44 held by three other tests. Nothing for the foundation step to give a decision.

## Checks (commands and exit codes)

- `npm test -- tests/view/login-card.test.mjs` — exit 0 (27 pass)
- `npm test -- tests/view/account-screen.test.mjs` — exit 0 (100 pass)
- `python -B .the-way/elements/common/foundation_check.py` — exit 0 (0 errors), run after `git add` of the new file
- `npm test -- tests/quality/test_quality_invariants.py` — exit 0 (8 tests OK)
- extra: `npm test -- tests/view/memory-limit.test.mjs` — exit 0; `npm test -- tests/quality/test_node_test_selection.py` — exit 0
- `npx prettier --check tests/view/*.mjs` clean; `npx eslint` on the three files clean.
- Not run: the full gate (`npm test` without argument), by the rule of the cycle. The invariant `function-and-file-size` (`tests/quality/test_function_and_file_size.py`) was not run; `account-screen.test.mjs` is still over the file threshold and `login-card.test.mjs` (1187 lines) is a new file of that size — whether D-425's exceptions or threshold cover test files I did not read; the reviewer should check it.
- No test failed for me, so no measure on the base was needed.

## Own-work check (WAY-164)

Requirement most likely missed: "no test is lost". Check: counted `test(` before (127) and after (100 + 27) and ran both files (100 + 27 pass). A second risk, a card test left depending on the old file: ran the card file alone, exit 0, and `eslint` `no-undef` finds nothing.

## Walkthrough

The change alters no behaviour a user sees: it moves tests and test helpers only.

## Other places that state what changed

Searched (rg -U, over files git lists, without `.the-way`) for `account-screen` and `login card`/`createAccountCard`.
- Changed: header comment of `tests/view/account-screen.test.mjs` (no longer says it holds the card).
- Named, outside my *Change*: `tests/invariants/test_icon_credits.py:22` says "That the login card and Siedziba draw it is held by D-27 and by `tests/view/account-screen.test.mjs` and `tests/view/headquarters-screen.test.mjs`" — the card's credits are now held by `tests/view/login-card.test.mjs` ("the folded credits stand last in all four states ..."), so the comment is stale.
- Named, no change needed: `tests/view/login-card-focus.test.mjs:3,101` and `tests/view/password-reset.test.mjs:4` mention `account-screen.test.mjs` as a sibling style reference only; `tests/view/memory-limit.test.mjs:139` keeps `account-screen.test.mjs` as its precondition file, which still exists.
- `guidelines/testing.md` "Where in code" lists `tests/view/` as a directory, so no file entry is stale.
- Code taken over: none merged beyond the shared constants above; no repeat found (the moved helpers had no copy elsewhere; the seven shared ones had one copy and now have one).

## Reaches beyond the dispatch

- `decisions.md` D-275 read whole (by heading) to judge a line of the first test; D-264, D-268, D-82 read whole as named.
- `guidelines/testing.md` and `guidelines/coding.md` read whole. `src/browser/AGENTS.md` not read (the slice does not touch `src/browser/`).

## Working copies

`.runs/executor-3/` held scripts and the cut halves of the file; removed before return.

## Choices

- Shared constants went into `page-setup.mjs` (the handoff's rule), not into the card file; the cost if wrong is an import line.
- I wrote a new one-line comment on `ADDRESS_SENTENCE` in `page-setup.mjs`, without a decision number.
- Prettier moved a few lines of the imports; I sorted the import list of `account-screen.test.mjs` case-insensitively as before.

## Unread material

- `.runs/task-cycles/testy-karty-i-python/task.md:32-32` and `:35-35` — not opened (their text is carried by the handoff section, which binds; I found no need for more).
- `foundations/decisions.md` — D-264, D-268, D-82 read whole; the decisions quoted by the `decision:` lines (D-96, D-259, D-260, D-261, D-381, D-514, D-44, D-222, D-224, D-225, D-160, D-98, D-27) I judged against the sentence quoted on each line, not against each whole entry, except D-275.
- `src/browser/AGENTS.md` — not read (not touched).

## Searches not found or unclear

- none
