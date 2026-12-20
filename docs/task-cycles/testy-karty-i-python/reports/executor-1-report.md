# Executor 1 report — Slice 1, one test for each behaviour of the login card

**Status:** done

**Commit:** `ee8e94f8` on `task/testy-karty-i-python` (base `5e34af60`).

**Files changed:** `tests/view/account-screen.test.mjs` (+34 / −312 lines, net −278 in the final tree).

## What was done

The ten tests of the page that tested the same behaviour as a test of the card were removed. Their line numbers were 661, 708, 775, 898, 967, 1003, 1034, 1669, 1704 and 1868 in the worktree. Before each went, its checks were compared with its pair in the section "the login card". Where the card test lacked a check that the card alone can show, it was moved into the card test. The card tests keep their names.

### Per pair: what the page test held that the card test lacked

| # | Page test removed | Check missing from the card test | Where it went |
|---|---|---|---|
| 1 | a sent login waits with the whole card locked … | the refusal leaves the game unbuilt | split: the card hands no account on after a refusal, now `assert.deepEqual(entered, [])` in "a sent login locks the whole card …"; the page building no game stays in a page test (below) |
| 2 | a lost connection on registration … | none | none |
| 3 | a registration the server would refuse … | none (the card test has all three cases) | none |
| 4 | a request waits with its field and every button … | a second send of the waiting request sends nothing | "a request checks its address first and waits …": `sendForm` again, `held.calls.length === 1` |
| 5 | a well-formed address gets the one sentence of the reset … | none | none |
| 6 | a refusal or a lost connection on a request … | the field is enabled and the button reads „Wyślij odnośnik” after the refusal; the next send removes the warning while it waits | "a refusal or a lost connection on a request stands as the warning …": three assertions added |
| 7 | „Wróć do logowania” brings back „Zaloguj się” … | no warning survives a second visit (the card test had only the sentence) | "nothing typed and no sentence survives …": a refused send and a typed address are added before leaving, `shownMessages` checked; the return to „Zaloguj się”, the empty fields and the focus were already in the card test of „Nie pamiętam hasła” (line 6153 of the base) |
| 8 | a sent form waits with its fields and „Anuluj” locked … | the form stays after the locked „Anuluj” is pressed | "a sent „Ustaw nowe hasło” waits …": `headingTexts` equals `["Ustaw nowe hasło"]`; the token read from the fragment goes to a page test (below) |
| 9 | a password the server would refuse … | none | none |
| 10 | a failure that is no change and no refused link … | the form stays; no automatic resend before the player sends again | "a failure that is no change …": `headingTexts` and `held.calls` equal `[]` added; the token goes to the page test (below) |

### Checks that only the page can show

No existing page test tests either behaviour, so each is kept alone in a new small test of the page:

1. `a login the server refuses leaves the page on the card with no game` (in the section "the forms", before "registration problems follow the server's rules"). It holds `gameShown(root) === false` and the one form „Zaloguj się”; the `decision:` line is the sentence of D-96 "The browser constructs the game only after the server confirms the session …". The break it catches is a page that builds the game after a refused login.
2. `the form of a reset link sends the token the page read from the address with both passwords` (in the section "the form for a password-reset link", after the test of the form shown at once). It holds the request `setPassword` with `RESET_TOKEN` and both passwords; the `decision:` line is D-224. The break it catches is a page that sends a token other than the one in its address fragment.

These two tests are additions of the slice beyond the ten removals; both are named so that no search for the names of the ten finds them.

### Changing an existing test (`guidelines/testing.md`)

- Removal of the ten page tests: the cause lies in the requirement. Point 1 of the task (To do) names each pair as the same behaviour tested twice, and keeps the test of the card. Source: `.runs/task-cycles/testy-karty-i-python/task.md`, "To do" point 1.
- No assertion was weakened. Every check of a removed test is either held by its card test (with the additions above) or in one of the two page tests. The `decision:` lines of the removed tests are held by the card tests, which carry the same sentences; `foundation_check` reports 0 errors.
- The tests "a refused link, whatever its reason, clears the fragment first and then checks the session: …" and "„Anuluj” clears the fragment first and opens the page as usual …" stand untouched (point 2 of the task).

## Checks (command and exit code)

| Check | Result |
|---|---|
| `npm test -- tests/view/account-screen.test.mjs` | exit 0; 127 tests, 127 pass, about 42 s |
| a search of the file for each of the ten names of the page tests (`grep -cF 'test("<name>'`) | 0 matches for each of the ten; one match each for the two tests of point 2 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, "0 errors" |
| `npm test -- tests/quality/test_quality_invariants.py` | exit 0; 8 tests OK, about 59 s |
| `npx prettier --check tests/view/account-screen.test.mjs` | exit 0 |
| `npx eslint tests/view/account-screen.test.mjs` | exit 0, no output |

No failing check; no test needed a measure on the slice's base. No check ran longer than 15 minutes. The full gate was not run (it is the cycle's).

## Own-work check (WAY-164)

- **Requirement most likely missed:** "each check a test of the page holds that its test of the card lacks moves into the card test, or stays in a page test where only the page can show it". The risk was dropping a check silently.
- **Check:** each of the ten removed tests was compared assertion by assertion with its card test (the table above); the result is the list of additions. The two checks that only the page can show were searched for in the page tests (`"setPassword"`, `RESET_TOKEN`, `invalid-credentials`, `gameShown`) and none tested them, so each got a test of its own.
- **What it showed:** seven added assertions in six card tests and two new page tests. The additions pass on the current code. They were not seen failing, since they only move checks that passed before; a mutation (a warning kept at the return to the form, the form closed after a locked „Anuluj”) was reasoned, not run.

## Walk through the running product

The change alters no behaviour a user sees: it changes tests only.

## Other places that state what changed

- Searched: the removed test names, as phrases with any whitespace between words (`git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U`), the file `tests/view/account-screen.test.mjs` itself, and the repository's mentions of the file. Found: only the file's own test names and the D-96 quotation in `foundations/decisions.md:3096`, which is the sentence the tests quote and does not name a test. Mentions of the file name in `tests/invariants/test_icon_credits.py:22`, `tests/view/login-card-focus.test.mjs:3`, `tests/view/memory-limit.test.mjs:139` and `tests/view/password-reset.test.mjs:4` name the file, not a removed test.
- The Trust boundaries row for `src/browser/view/password-reset.ts` in `guidelines/testing.md` does not name the two tests of the pair (the row the task context describes no longer lists them); nothing to change.
- The header comment of `tests/view/account-screen.test.mjs` (lines 1–5) still describes the file as the page holding the login card; unchanged, since the slice does not split the file.
- Code taken over from other code: none.

## Choices

- The two page tests that keep the checks only the page can show are new tests, not an edit of an existing page test, because none tests that behaviour; the alternative, adding the token check to the test of the form shown at once ("with a reset token in the address …"), would have contradicted its name "asking nothing". Cost if wrong: two small extra tests that a reviewer may fold into another.
- The names of the card tests were not changed even where an addition goes slightly beyond their name (e.g. "sends nothing twice" in the request test); renaming would have moved names the plan's later slices may cite.

## Unread material

- `foundations/decisions.md` D-264, D-268 and D-82 whole entries and `tests/view/page-document.mjs`: not read; the slice changes no harness code and the removed tests used it unchanged. D-82 is quoted in `guidelines/testing.md`, which was read whole.
- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: not read; the change alters no screen.
- `tests/view/account-screen.test.mjs`: read the ranges 1–470, 655–1075, 1525–1925, 5955–6125 and 6560–7037; the rest not read.

## Searches not found or unclear

none

## Working copies

`.runs/executor-1/` held the editing script and the check logs; it was removed before the return. No other working copy was made.
