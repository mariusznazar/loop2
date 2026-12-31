PASS 96c0f3845b1aae93c9f131e2f5602d3a93f29c6b

Review of the second fix, `e0f4c0c8c..96c0f3845`: one file, `tests/browser/rule-row-heights.test.mjs`, +27 lines.

## Finding of the findings file

**N1. The clause of D-1371 „in a map run also where the rule names none” has no test that holds it: fixed.** The new test „a row is as high with its reason as with the reason taken away”, one for each layout, measures every row with a reason, takes the reason out of the page and measures again. With the selector `.rule-act:where(.in-run .rule-list-row:not(.rule-use) *) > .rule-line` deleted and the game built again, the break that passed unseen in the review before, the test of the computer layout now fails: „Idź — Jagoda, Włókno i Kamień”, „Zaklnij ciepłem — Nogawice z włókna” and „Zaklnij płomykiem — Kamienny nóż” are 74 px high beside a reason and 62 px without it. On the head it passes. The test refuses an empty set of rows, and its expected value is measured, not computed by the code it tests. It was not contested.

## New findings in the fix

- Critical: none
- Important: none
- Minor: none
- Out of scope: none

The Minor finding N2 of the review before (a growing „Wykonano” may make a row of a long action one line higher in the computer layout) is not in this findings file and stands as it was.

**Declined to judge**

- The new computer pictures of the mark „!” that the fix report names: they are no part of the range and were not opened.

## Checks run

In a copy of `96c0f3845`, with `npm ci` through `heavy.py` and `node scripts/build.mjs`:

| Check | Result |
|---|---|
| `git status --short`, `git rev-parse HEAD` of the reviewed worktree | at the start clean, at the end seven changed files not committed (below); head `96c0f3845b1aae93c9f131e2f5602d3a93f29c6b` both times |
| `git diff --check e0f4c0c8c..96c0f3845` | clean |
| `node --test tests/browser/rule-row-heights.test.mjs` | exit 0, 10 pass |
| Trial break: the selector of the finding deleted | exit 1, 1 fail: the new test, computer layout |
| Trial break: no room kept for a reason at all | exit 1, 1 fail: the test of the three moments, computer layout |
| Trial break: `.rule-reason` with `white-space: normal` | exit 1, 4 fail: both tests of the heights, both layouts |
| `npx eslint` and `npx prettier --check` on the file | exit 0, exit 0 |
| `test_function_and_file_size.py` through `heavy.py` | 2 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |

Not run: `npm test` and the other suites; the handoff leaves the gate to CI, and only this test file changed.

Memory before the runs 12.7 GB free; one headless browser at a time. No command ran over 15 minutes.

Uncommitted work in the reviewed worktree: at the end of the review `foundations/decisions.md` (a relation of D-1373), `rule-row-heights.test.mjs`, `rule-row-states.mjs` and four files of `tests/view` stood changed there, written at about 14:18 while my checks ran. I did not make these changes; my trial breaks were made in my own copy alone. They are not in the range and were not reviewed: this PASS holds for the commit `96c0f3845` only. Every check above but the state of the worktree ran on a copy of that commit, except `git diff --check`, which reads commits.

Reaches beyond the dispatch: none.

Working copies: `.runs/review-whole/head`, removed with its directory `.runs/review-whole/`.

**Unread material:** none

**Searches not found or unclear:** none
