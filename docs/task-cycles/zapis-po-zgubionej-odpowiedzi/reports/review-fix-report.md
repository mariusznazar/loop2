PASS 224bec1333e490b9e76236a0615a3b720af676ae

Review of the fix of the three Minor findings, range `a0b50122..224bec13`, one commit. `git rev-parse HEAD` is the head given.

## Findings of the findings file

1. **The test for "no session" repeated: fixed.** `signedOut` stands once, exported from `src/browser/account-api.ts:103`. The saver, the accounts entry, the page, the logout and the swaps import it from there; both copies and the inline test are gone, and nothing re-exports it. The other 401 in that file, line 556, reads the status of a raw reply before a failure exists, so it is no repeat. The condition is the same as before in every caller.
2. **The module comment of the saver: fixed.** It now names an exception on the save's answer, the comparison included, and agrees with `brokenOff` and D-208.
3. **The comment in `tests/http.test.mjs`: fixed.** "Its save time that of no save sent here" is true: 200 against 124 to 127.

None was contested.

## New findings in the fix

- **Critical, Important, Minor:** none.
- **Out of scope:** none.

The fix changes no behaviour, no test's expectation and no foundation entry. `src/browser/account-api.ts` is the exemplar of its kind; the new function reads a failure the client returned, keeps no state and touches no DOM, so it stays within the rules of `guidelines/coding-browser-api-client.md`. No place was found that still states what the fix altered: the sentence on 401 in `guidelines/coding-browser-module.md` names no file for the test and stays true.

## Declined to judge

Nothing set aside.

## Checks

In a worktree of the head, each exit 0:

- `npm test -- <file>`: `tests/view/game-saver.test.mjs` (44 tests), `accounts-screen` (26), `page-session-and-forms` (18), `own-save-page` (6), `page-restore` (8), `tests/http.test.mjs` (98), `tests/quality/test_function_and_file_size.py`.
- `npx eslint src tests/http.test.mjs`; `npx prettier --check src tests/http.test.mjs`.

In the reviewed worktree: `python -B .the-way/elements/common/foundation_check.py`, 0 errors; `python -B .the-way/instruction-files/check_instructions.py`, 0 errors, 0 warnings.

Not run: the full `npm test`, by the handoff. The faults the fix report names were not repeated: they are the author's claim. Nothing ran longer than 15 minutes.

## Reaches beyond the dispatch

- `guidelines/coding-browser-api-client.md`: rules and first examples, since the fix touches the client's file.
- A search for `signedOut` and 401 in `src`, `tests`, `guidelines` and `foundations`: the repeats and the places that state the rule.

## Working copies

`.runs/review-whole/fix`, a worktree of the head with `.the-way` and `npm ci`: removed, with its directory.

## Unread material

The end of `guidelines/coding-browser-api-client.md`, from the middle of its example on the test server, was not read. The findings file, the fix report and the diff were read whole.

## Searches not found or unclear

none
