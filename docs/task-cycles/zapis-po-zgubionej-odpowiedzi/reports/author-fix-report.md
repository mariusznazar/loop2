# Report of the fix — Minor findings of the review of the whole change

- **Status:** done
- **Commit:** `224bec13` (range from `a0b5012279017dcfa0b053a894336ee456aa50c4`)

| File | + | - |
|---|---|---|
| `src/browser/account-api.ts` | 5 | 0 |
| `src/browser/view/accounts-entry.ts` | 6 | 9 |
| `src/browser/view/app.ts` | 1 | 1 |
| `src/browser/view/game-saver.ts` | 19 | 13 |
| `src/browser/view/page-game-acts.ts` | 1 | 6 |
| `src/browser/view/page-swap-acts.ts` | 6 | 2 |
| `tests/http.test.mjs` | 1 | 1 |

## Findings

1. **The test for "no session" repeated — fixed.** `signedOut` now stands once, in `src/browser/account-api.ts`, beside `AccountFailure`. `game-saver.ts`, `accounts-entry.ts`, `page-game-acts.ts`, `page-swap-acts.ts` and `app.ts` import it from there; the copies are gone and nothing re-exports it. `grep -rn "status === 401" src` finds it and one other line, `src/browser/account-api.ts:556`: that one reads the status of a raw reply, before a failure is made, so it is no repeat of this function. Shown by faults put in and taken out:
   - the function never true: `npm test -- tests/view/accounts-screen.test.mjs` exit 1 (2 tests), `npm test -- tests/view/page-session-and-forms.test.mjs` exit 1;
   - the saver not asking it: `npm test -- tests/view/game-saver.test.mjs` exit 1, "a fetch to compare answered that there is no session goes to the page's callback, the memory kept".
   - With the first fault `tests/view/own-save-page.test.mjs` still exits 0: it has no case of a 401 at the fetch to compare, which the saver's test holds.
2. **The module comment of the saver — fixed.** It now names an exception on the save's answer, the comparison included. Read against `brokenOff` and D-208.
3. **The comment in `tests/http.test.mjs` — fixed.** It now says that the other save's time is that of no save sent there.

None contested.

## Checks

Exit 0 on the fixed code: `npm test -- <file>` for `tests/account-api.test.mjs`, `tests/http.test.mjs`, `tests/view/` `game-saver`, `own-save-page`, `accounts-screen`, `page-saved-game`, `page-restore`, `page-reset-scope`, `page-session-and-forms`, `standing-still` (`.test.mjs`), and `tests/quality/test_function_and_file_size.py`; `npx eslint src tests`; `npx prettier --check src tests`; `python -B .the-way/elements/common/foundation_check.py` (0 errors).

Not run: the full `npm test`, by the handoff; CI runs it. No walk: a fix makes none, and nothing a player sees changed.

## Other

- **Other places that state what changed:** searched `signedOut` and `status === 401` in `src` and `tests`, and 401 in `guidelines/coding-browser-module.md`; its sentences on the missing session stay true. `guidelines/coding-browser-api-client.md`, read whole, needs no change.
- **Defects left uncorrected:** none
- **Working copies:** `.runs/author/` in the worktree, removed.
- **Unread material:** none
- **Searches not found or unclear:** none
- **Choice:** the function went to the client's module, as the finding proposes. Rejected: a file of its own, one more file for one line.
